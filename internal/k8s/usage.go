package k8s

import (
	"context"
	"encoding/json"
	"time"

	corev1 "k8s.io/api/core/v1"
	metav1 "k8s.io/apimachinery/pkg/apis/meta/v1"
	"k8s.io/apimachinery/pkg/types"
)

type usageSnapshot map[types.NamespacedName]podUsage

type podUsage struct {
	Metadata   metav1.ObjectMeta `json:"metadata"`
	Timestamp  metav1.Time       `json:"timestamp"`
	Containers []struct {
		Name  string              `json:"name"`
		Usage corev1.ResourceList `json:"usage"`
	} `json:"containers"`
}

// PollUsage shares one immutable set of samples across all browsers. The
// regular five-second snapshot delivers updates without a burst of pod events.
func (w *Watcher) PollUsage(ctx context.Context) {
	ticker := time.NewTicker(30 * time.Second)
	defer ticker.Stop()
	for {
		w.refreshUsage(ctx)
		select {
		case <-ctx.Done():
			return
		case <-w.stopCh:
			return
		case <-ticker.C:
		}
	}
}

func (w *Watcher) refreshUsage(ctx context.Context) {
	scopes := w.options.Namespaces
	if len(scopes) == 0 {
		scopes = []string{""}
	}
	next := make(usageSnapshot)
	for _, ns := range scopes {
		if ctx.Err() != nil {
			return
		}
		path := "/apis/metrics.k8s.io/v1beta1"
		if ns != "" {
			path += "/namespaces/" + ns
		}
		req := w.clientset.CoreV1().RESTClient().Get().AbsPath(path+"/pods").
			SetHeader("Accept", "application/json").Timeout(5 * time.Second)
		if w.options.LabelSelector != "" {
			req.Param("labelSelector", w.options.LabelSelector)
		}
		raw, err := req.DoRaw(ctx)
		var list struct {
			Items []podUsage `json:"items"`
		}
		if err != nil || json.Unmarshal(raw, &list) != nil {
			// The aggregated API and its list permission are optional.
			continue
		}
		for _, sample := range list.Items {
			key := types.NamespacedName{Namespace: sample.Metadata.Namespace, Name: sample.Metadata.Name}
			next[key] = sample
		}
	}
	w.usage.Store(&next)
}

func (w *Watcher) view(p *corev1.Pod) PodView {
	v := toView(p)
	samples := w.usage.Load()
	if samples == nil {
		return v
	}
	sample, ok := (*samples)[types.NamespacedName{Namespace: p.Namespace, Name: p.Name}]
	if !ok || sample.Timestamp.Before(&p.CreationTimestamp) || time.Since(sample.Timestamp.Time) > 2*time.Minute ||
		(sample.Metadata.UID != "" && sample.Metadata.UID != p.UID) {
		return v
	}

	// Never mix partial metrics and configured resources. A sidecar may
	// still be starting, or a sample may include a one-shot init container.
	var nanos, memory int64
	for _, c := range workloadContainers(p) {
		var usage corev1.ResourceList
		for _, measured := range sample.Containers {
			if measured.Name == c.Name {
				usage = measured.Usage
				break
			}
		}
		cpu, hasCPU := usage[corev1.ResourceCPU]
		mem, hasMem := usage[corev1.ResourceMemory]
		if !hasCPU || !hasMem {
			return v
		}
		nanos += cpu.ScaledValue(-9)
		memory += mem.Value()
	}
	v.CPUMillis = (nanos + 999999) / 1000000
	v.MemMiB = mib(memory)
	v.ResourceSource = "usage"
	return v
}
