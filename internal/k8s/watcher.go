package k8s

import (
	"context"
	"strings"
	"sync/atomic"
	"time"

	corev1 "k8s.io/api/core/v1"
	metav1 "k8s.io/apimachinery/pkg/apis/meta/v1"
	"k8s.io/apimachinery/pkg/labels"
	"k8s.io/client-go/informers"
	"k8s.io/client-go/kubernetes"
	"k8s.io/client-go/tools/cache"
)

type PodView struct {
	UID               string          `json:"uid"`
	Name              string          `json:"name"`
	Namespace         string          `json:"namespace"`
	Node              string          `json:"node"`
	Phase             string          `json:"phase"`
	Ready             bool            `json:"ready"`
	RestartCount      int32           `json:"restartCount"`
	Reason            string          `json:"reason"`
	ContainerCount    int             `json:"containerCount"`
	ResourceSource    string          `json:"resourceSource"`
	CPUMillis         int64           `json:"cpuMillis"`
	MemMiB            int64           `json:"memMib"`
	CreatedAt         string          `json:"createdAt"`
	Controller        *ControllerView `json:"controller"`
	DeletionTimestamp string          `json:"deletionTimestamp"`
}

type ControllerView struct {
	APIVersion string `json:"apiVersion"`
	Kind       string `json:"kind"`
	Name       string `json:"name"`
	UID        string `json:"uid"`
}

type Event struct {
	Type string   `json:"type"` // added | updated | deleted | snapshot
	Pod  *PodView `json:"pod,omitempty"`
	UID  string   `json:"uid,omitempty"`
}

type Watcher struct {
	clientset kubernetes.Interface
	factories []informers.SharedInformerFactory
	stopCh    chan struct{}
	out       chan Event
	options   WatchOptions
	usage     atomic.Pointer[usageSnapshot]
}

func NewWatcher(cs kubernetes.Interface) *Watcher {
	return NewWatcherWithOptions(cs, WatchOptions{})
}

func NewWatcherWithOptions(cs kubernetes.Interface, options WatchOptions) *Watcher {
	return &Watcher{
		clientset: cs,
		stopCh:    make(chan struct{}),
		out:       make(chan Event, 256),
		options:   options,
	}
}

func (w *Watcher) Events() <-chan Event { return w.out }

func (w *Watcher) Start(ctx context.Context) error {
	w.factories = w.buildFactories()
	for _, factory := range w.factories {
		podInformer := factory.Core().V1().Pods().Informer()
		if err := w.addPodEventHandler(podInformer); err != nil {
			return err
		}
	}

	for _, factory := range w.factories {
		factory.Start(w.stopCh)
	}
	for _, factory := range w.factories {
		if !cache.WaitForCacheSync(ctx.Done(), factory.Core().V1().Pods().Informer().HasSynced) {
			return context.Canceled
		}
	}
	return nil
}

func (w *Watcher) buildFactories() []informers.SharedInformerFactory {
	namespaces := w.options.Namespaces
	if len(namespaces) == 0 {
		return []informers.SharedInformerFactory{w.newFactory("")}
	}

	factories := make([]informers.SharedInformerFactory, 0, len(namespaces))
	for _, namespace := range namespaces {
		factories = append(factories, w.newFactory(namespace))
	}
	return factories
}

func (w *Watcher) newFactory(namespace string) informers.SharedInformerFactory {
	options := []informers.SharedInformerOption{}
	if namespace != "" {
		options = append(options, informers.WithNamespace(namespace))
	}
	if w.options.LabelSelector != "" {
		options = append(options, informers.WithTweakListOptions(func(opts *metav1.ListOptions) {
			opts.LabelSelector = w.options.LabelSelector
		}))
	}
	return informers.NewSharedInformerFactoryWithOptions(w.clientset, 30*time.Second, options...)
}

func (w *Watcher) addPodEventHandler(podInformer cache.SharedIndexInformer) error {
	_, err := podInformer.AddEventHandler(cache.ResourceEventHandlerFuncs{
		AddFunc: func(obj interface{}) {
			if p, ok := obj.(*corev1.Pod); ok {
				v := w.view(p)
				w.send(Event{Type: "added", Pod: &v})
			}
		},
		UpdateFunc: func(_, obj interface{}) {
			if p, ok := obj.(*corev1.Pod); ok {
				v := w.view(p)
				w.send(Event{Type: "updated", Pod: &v})
			}
		},
		DeleteFunc: func(obj interface{}) {
			p, ok := obj.(*corev1.Pod)
			if !ok {
				if t, ok2 := obj.(cache.DeletedFinalStateUnknown); ok2 {
					p, _ = t.Obj.(*corev1.Pod)
				}
			}
			if p != nil {
				w.send(Event{Type: "deleted", UID: string(p.UID)})
			}
		},
	})
	return err
}

func (w *Watcher) Snapshot() ([]PodView, error) {
	out := make([]PodView, 0)
	for _, factory := range w.factories {
		lister := factory.Core().V1().Pods().Lister()
		pods, err := lister.List(labels.Everything())
		if err != nil {
			return nil, err
		}
		for _, p := range pods {
			out = append(out, w.view(p))
		}
	}
	return out, nil
}

func (w *Watcher) Stop() {
	select {
	case <-w.stopCh:
	default:
		close(w.stopCh)
	}
}

func (w *Watcher) send(e Event) {
	select {
	case w.out <- e:
	default:
		// drop on backpressure; snapshot will reconcile
	}
}

func toView(p *corev1.Pod) PodView {
	containers := workloadContainers(p)
	var cpu, memory int64
	for _, c := range containers {
		cpu += configured(c.Resources, corev1.ResourceCPU)
		memory += configured(c.Resources, corev1.ResourceMemory)
	}
	// Pod-level budgets take precedence independently for CPU and memory.
	if r := p.Spec.Resources; r != nil {
		if n := configured(*r, corev1.ResourceCPU); n > 0 {
			cpu = n
		}
		if n := configured(*r, corev1.ResourceMemory); n > 0 {
			memory = n
		}
	}

	ready := false
	for _, condition := range p.Status.Conditions {
		if condition.Type == corev1.PodReady {
			ready = condition.Status == corev1.ConditionTrue
			break
		}
	}
	var restarts int32
	reason := ""
	for _, cs := range p.Status.ContainerStatuses {
		restarts += cs.RestartCount
		if cs.State.Waiting != nil && cs.State.Waiting.Reason != "" {
			reason = cs.State.Waiting.Reason
		}
	}
	if reason == "" && p.Status.Reason != "" {
		reason = p.Status.Reason
	}
	phase := string(p.Status.Phase)
	// Be a bit more specific for crashloop / waiting reasons
	if strings.Contains(reason, "CrashLoopBackOff") {
		phase = "CrashLoopBackOff"
	}

	createdAt := ""
	if !p.CreationTimestamp.IsZero() {
		createdAt = p.CreationTimestamp.UTC().Format(time.RFC3339Nano)
	}
	var controller *ControllerView
	if owner := metav1.GetControllerOf(p); owner != nil {
		controller = &ControllerView{APIVersion: owner.APIVersion, Kind: owner.Kind, Name: owner.Name, UID: string(owner.UID)}
	}
	deletionTimestamp := ""
	if p.DeletionTimestamp != nil {
		deletionTimestamp = p.DeletionTimestamp.UTC().Format(time.RFC3339Nano)
	}

	return PodView{
		UID:               string(p.UID),
		Name:              p.Name,
		Namespace:         p.Namespace,
		Node:              p.Spec.NodeName,
		Phase:             phase,
		Ready:             ready,
		RestartCount:      restarts,
		Reason:            reason,
		ContainerCount:    len(containers),
		ResourceSource:    "configured",
		CPUMillis:         cpu,
		MemMiB:            mib(memory),
		CreatedAt:         createdAt,
		Controller:        controller,
		DeletionTimestamp: deletionTimestamp,
	}
}

// Count the long-lived workload, including native sidecars. One-shot init
// containers and temporary debug sessions do not travel with the workload.
func workloadContainers(p *corev1.Pod) []corev1.Container {
	containers := p.Spec.Containers[:len(p.Spec.Containers):len(p.Spec.Containers)]
	for _, c := range p.Spec.InitContainers {
		if c.RestartPolicy != nil && *c.RestartPolicy == corev1.ContainerRestartPolicyAlways {
			containers = append(containers, c)
		}
	}
	return containers
}

func configured(r corev1.ResourceRequirements, name corev1.ResourceName) int64 {
	q := r.Requests[name]
	if q.IsZero() {
		q = r.Limits[name]
	}
	if name == corev1.ResourceCPU {
		return q.MilliValue()
	}
	return q.Value()
}

func mib(bytes int64) int64 {
	const unit = 1 << 20
	return (bytes + unit - 1) / unit
}
