package k8s

import (
	"context"
	"fmt"
	"net/http"
	"net/http/httptest"
	"slices"
	"testing"
	"time"

	corev1 "k8s.io/api/core/v1"
	"k8s.io/apimachinery/pkg/api/resource"
	metav1 "k8s.io/apimachinery/pkg/apis/meta/v1"
	"k8s.io/client-go/kubernetes"
	"k8s.io/client-go/kubernetes/fake"
	"k8s.io/client-go/rest"
)

func cargoPod() *corev1.Pod {
	always := corev1.ContainerRestartPolicyAlways
	return &corev1.Pod{
		ObjectMeta: metav1.ObjectMeta{Namespace: "shop", Name: "api", UID: "current", CreationTimestamp: metav1.NewTime(time.Now().Add(-time.Hour))},
		Spec: corev1.PodSpec{
			Containers: []corev1.Container{
				{Name: "app", Resources: corev1.ResourceRequirements{Requests: corev1.ResourceList{corev1.ResourceCPU: resource.MustParse("1")}, Limits: corev1.ResourceList{corev1.ResourceCPU: resource.MustParse("2"), corev1.ResourceMemory: resource.MustParse("1Gi")}}},
				{Name: "proxy", Resources: corev1.ResourceRequirements{Limits: corev1.ResourceList{corev1.ResourceCPU: resource.MustParse("125m"), corev1.ResourceMemory: resource.MustParse("256Mi")}}},
			},
			InitContainers: []corev1.Container{
				{Name: "setup", Resources: corev1.ResourceRequirements{Requests: corev1.ResourceList{corev1.ResourceCPU: resource.MustParse("10")}}},
				{Name: "logger", RestartPolicy: &always, Resources: corev1.ResourceRequirements{Requests: corev1.ResourceList{corev1.ResourceCPU: resource.MustParse("50m"), corev1.ResourceMemory: resource.MustParse("64Mi")}}},
			},
		},
	}
}

func TestWorkloadContainers(t *testing.T) {
	p := cargoPod()
	v := toView(p)
	if v.ContainerCount != 3 || v.CPUMillis != 1175 || v.MemMiB != 1344 || v.ResourceSource != "configured" {
		t.Fatalf("configured: %+v", v)
	}
	names, err := PodContainers(context.Background(), fake.NewSimpleClientset(p), "shop", "api")
	if err != nil || !slices.Equal(names, []string{"app", "proxy", "logger"}) {
		t.Fatalf("logs: %v %v", names, err)
	}
	p.Spec.Resources = &corev1.ResourceRequirements{Requests: corev1.ResourceList{corev1.ResourceMemory: resource.MustParse("4Gi")}}
	if v := toView(p); v.MemMiB != 4096 || v.CPUMillis != 1175 {
		t.Fatalf("pod budget: %+v", v)
	}
	p.Spec = corev1.PodSpec{Containers: []corev1.Container{{Name: "one"}}}
	if v := toView(p); v.ContainerCount != 1 || v.CPUMillis != 0 || v.MemMiB != 0 {
		t.Fatalf("unconfigured: %+v", v)
	}
}

func TestMeasuredUsage(t *testing.T) {
	p := cargoPod()
	for _, test := range []struct {
		name, uid          string
		age                time.Duration
		partial, forbidden bool
	}{
		{name: "complete"},
		{name: "replaced", uid: "old"},
		{name: "expired", age: 3 * time.Minute},
		{name: "partial", partial: true},
		{name: "denied", forbidden: true},
	} {
		t.Run(test.name, func(t *testing.T) {
			server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				if r.URL.Path != "/apis/metrics.k8s.io/v1beta1/namespaces/shop/pods" || r.URL.Query().Get("labelSelector") != "app=api" || r.Method != "GET" {
					t.Errorf("unexpected request %s %s", r.Method, r.URL)
				}
				if test.forbidden {
					w.WriteHeader(http.StatusForbidden)
					return
				}
				w.Header().Set("Content-Type", "application/json")
				sidecar := `,{"name":"logger","usage":{"cpu":"49m","memory":"64Mi"}}`
				if test.partial {
					sidecar = ""
				}
				fmt.Fprintf(w, `{"items":[{"metadata":{"name":"api","namespace":"shop","uid":%q},"timestamp":%q,"containers":[
				{"name":"setup","usage":{"cpu":"10","memory":"8Gi"}},
				{"name":"proxy","usage":{"cpu":"400000n","memory":"960Mi"}},
				{"name":"app","usage":{"cpu":"1950600u","memory":"3Gi"}}%s]}]}`, test.uid, time.Now().Add(-test.age).UTC().Format(time.RFC3339), sidecar)
			}))
			defer server.Close()
			client, err := kubernetes.NewForConfig(&rest.Config{Host: server.URL})
			if err != nil {
				t.Fatal(err)
			}
			w := NewWatcherWithOptions(client, WatchOptions{Namespaces: []string{"shop"}, LabelSelector: "app=api"})
			w.refreshUsage(context.Background())
			v := w.view(p)
			if test.name == "complete" {
				if v.ResourceSource != "usage" || v.CPUMillis != 2000 || v.MemMiB != 4096 || v.ContainerCount != 3 {
					t.Fatalf("bad usage: %+v", v)
				}
				pod := p.DeepCopy()
				pod.CreationTimestamp = metav1.NewTime(time.Now().Add(time.Second))
				if w.view(pod).ResourceSource != "configured" {
					t.Fatal("usage leaked across pod recreation")
				}
			} else if v.ResourceSource != "configured" || v.CPUMillis != 1175 {
				t.Fatalf("bad fallback: %+v", v)
			}
		})
	}
}
