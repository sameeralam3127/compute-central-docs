---
title: "Kubernetes Cheat Sheet and Quick Reference"
icon: lucide/gauge
description: All-in-one Kubernetes cheat sheet — kubectl commands, YAML skeletons, RBAC templates, symptom-to-fix troubleshooting, and resource unit converter.
tags:
  - Kubernetes
  - Quick Reference
---

# Kubernetes Quick Reference

No prose, no "why" — just commands, clean YAML skeletons, RBAC rules, symptom lookup tables, and the resource-unit converter on one searchable page. For explanations, see [Core Concepts](../core-concepts/index.md), [Troubleshooting](../troubleshooting/index.md), and [Interview Preparation](../interview-prep/index.md).

## `kubectl` Commands

### Cluster Info

```bash
kubectl cluster-info
kubectl version
kubectl get nodes
kubectl get nodes -o wide
kubectl describe node <node-name>
kubectl top nodes
kubectl get --raw /healthz
kubectl get --raw /readyz
```

### Working with Resources

```bash
# Get
kubectl get pods                          # current namespace
kubectl get pods -A                       # all namespaces
kubectl get pods -n <namespace>
kubectl get pods -o wide                  # + node, IP
kubectl get pods --show-labels
kubectl get pods -l app=nginx
kubectl get all -n <namespace>

# Describe
kubectl describe pod <name>
kubectl describe deployment <name>
kubectl describe svc <name>

# Apply / create
kubectl apply -f manifest.yaml
kubectl apply -f directory/
kubectl create deployment nginx --image=nginx:1.27.1 --replicas=3
kubectl create namespace <name>

# Edit / scale
kubectl edit deployment <name>
kubectl scale deployment <name> --replicas=5
kubectl set image deployment/<name> <container>=<image>:<tag>
kubectl set resources deployment <name> --requests=cpu=250m,memory=256Mi --limits=cpu=500m,memory=512Mi

# Delete
kubectl delete pod <name>
kubectl delete -f manifest.yaml
kubectl delete deployment <name>
kubectl delete pods -l app=nginx
```

| Flag | Purpose |
|---|---|
| `--dry-run=client` | Validate/render locally without sending to the API server |
| `--dry-run=server` | Validate against the live API server without persisting |
| `-o yaml` / `-o json` | Full object output |
| `-o wide` | Extra columns (node, IP) |
| `-o jsonpath='{...}'` | Extract specific fields |
| `--field-selector` | Filter by a field, e.g. `status.phase!=Running` |
| `-w` | Watch for changes |

### Debugging

```bash
# Logs
kubectl logs <pod>
kubectl logs <pod> -f                     # follow
kubectl logs <pod> --previous             # last crashed container
kubectl logs <pod> -c <container>
kubectl logs -l app=nginx --tail=100

# Exec
kubectl exec <pod> -- <command>
kubectl exec -it <pod> -- /bin/bash
kubectl exec <pod> -c <container> -- env

# Port-forward
kubectl port-forward pod/<pod> 8080:80
kubectl port-forward service/<service> 8080:80

# Copy files
kubectl cp <pod>:/path/to/file ./local-file
kubectl cp ./local-file <pod>:/path/to/file

# Ephemeral debug container (v1.25+ stable)
kubectl debug <pod> -it --image=busybox:1.36.1 --target=<container>
kubectl debug <pod> -it --image=nicolaka/netshoot --profile=netadmin   # tcpdump, iptables
kubectl debug <pod> -it --copy-to=<pod>-debug --container=<container> -- sh   # crash-looping pod
kubectl debug node/<node> -it --image=busybox:1.36.1                     # node shell; host fs at /host
kubectl run debug --rm -it --image=nicolaka/netshoot -- bash

# Events
kubectl events --for pod/<pod>                        # events for one object, oldest first
kubectl events -A --types=Warning                     # only warnings, cluster-wide
kubectl get events -A --sort-by=.metadata.creationTimestamp
kubectl get events -w

# Which pods back a Service
kubectl get endpointslices -l kubernetes.io/service-name=<service>
```

### Rollout Management

```bash
kubectl rollout status deployment/<name>
kubectl rollout history deployment/<name>
kubectl rollout undo deployment/<name>
kubectl rollout undo deployment/<name> --to-revision=2
kubectl rollout restart deployment/<name>
kubectl rollout pause deployment/<name>
kubectl rollout resume deployment/<name>
```

### Contexts and Namespaces

```bash
kubectl config get-contexts
kubectl config current-context
kubectl config use-context <context-name>
kubectl config set-context --current --namespace=<namespace>
kubectl config view --minify
```

### Resource Usage and Autoscaling

```bash
kubectl top pods
kubectl top pods -n <namespace> --sort-by=memory
kubectl top pods --all-namespaces --sort-by=cpu
kubectl autoscale deployment <name> --min=2 --max=10 --cpu-percent=70
kubectl get hpa
```

### Useful One-Liners

```bash
# Pods sorted by restart count
kubectl get pods --sort-by='.status.containerStatuses[0].restartCount'

# Pods not Running
kubectl get pods --field-selector=status.phase!=Running -A

# Delete all evicted pods
kubectl get pods -A -o json | jq -r '.items[] | select(.status.reason=="Evicted") | "kubectl delete pod \(.metadata.name) -n \(.metadata.namespace)"' | sh

# Every image running in the cluster
kubectl get pods -A -o jsonpath="{.items[*].spec.containers[*].image}" | tr -s '[[:space:]]' '\n' | sort -u

# Custom columns
kubectl get pods -o custom-columns=NAME:.metadata.name,STATUS:.status.phase,NODE:.spec.nodeName
```

---

## YAML Skeletons

### Pod

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: myapp
  labels:
    app: myapp
spec:
  containers:
    - name: myapp
      image: myapp:1.4.2
      ports:
        - containerPort: 8080
      resources:
        requests:
          cpu: "250m"
          memory: "256Mi"
        limits:
          cpu: "500m"
          memory: "512Mi"
      readinessProbe:
        httpGet:
          path: /ready
          port: 8080
        initialDelaySeconds: 5
      livenessProbe:
        httpGet:
          path: /healthz
          port: 8080
        initialDelaySeconds: 15
```

### Deployment

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: myapp
spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  selector:
    matchLabels:
      app: myapp
  template:
    metadata:
      labels:
        app: myapp
    spec:
      containers:
        - name: myapp
          image: myapp:1.4.2
          ports:
            - containerPort: 8080
```

### Service

```yaml
apiVersion: v1
kind: Service
metadata:
  name: myapp
spec:
  type: ClusterIP
  selector:
    app: myapp
  ports:
    - protocol: TCP
      port: 80
      targetPort: 8080
```

### ConfigMap

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: myapp-config
data:
  LOG_LEVEL: "info"
  DATABASE_URL: "postgres://db:5432/app"
```

### Secret

```yaml
apiVersion: v1
kind: Secret
metadata:
  name: myapp-secret
type: Opaque
stringData:
  DB_PASSWORD: change-me
```

### Gateway API HTTPRoute

The successor to Ingress for new clusters (needs Gateway API CRDs and a controller):

```yaml
apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute
metadata:
  name: myapp
spec:
  parentRefs:
    - name: public                  # a Gateway the platform team runs
      namespace: gateway-infra
  hostnames:
    - myapp.example.com
  rules:
    - matches:
        - path:
            type: PathPrefix
            value: /
      backendRefs:
        - name: myapp
          port: 80
```

### Ingress

Still supported; the annotation below is ingress-nginx-specific (that controller is retired — see [Gateway API](../networking/07-gateway-api.md)).

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: myapp
  annotations:
    nginx.ingress.kubernetes.io/rewrite-target: /
spec:
  ingressClassName: nginx
  rules:
    - host: myapp.example.com
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: myapp
                port:
                  number: 80
```

### PersistentVolumeClaim

```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: myapp-data
spec:
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 10Gi
  storageClassName: standard
```

### PodDisruptionBudget

```yaml
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: myapp
spec:
  maxUnavailable: 1
  selector:
    matchLabels:
      app: myapp
```

### HorizontalPodAutoscaler

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: myapp
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: myapp
  minReplicas: 2
  maxReplicas: 10
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70
```

### NetworkPolicy

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: myapp-allow-frontend
spec:
  podSelector:
    matchLabels:
      app: myapp
  policyTypes:
    - Ingress
  ingress:
    - from:
        - podSelector:
            matchLabels:
              app: frontend
      ports:
        - protocol: TCP
          port: 8080
```

---

## RBAC Reference

### Role (namespace-scoped)

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  namespace: production
  name: pod-reader
rules:
  - apiGroups: [""]
    resources: ["pods", "pods/log"]
    verbs: ["get", "list", "watch"]
```

### ClusterRole (cluster-scoped, can be bound namespace-scoped)

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRole
metadata:
  name: node-reader
rules:
  - apiGroups: [""]
    resources: ["nodes"]
    verbs: ["get", "list", "watch"]
```

### RoleBinding

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: read-pods
  namespace: production
subjects:
  - kind: ServiceAccount
    name: myapp-sa
    namespace: production
roleRef:
  kind: Role
  name: pod-reader
  apiGroup: rbac.authorization.k8s.io
```

### ClusterRoleBinding

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRoleBinding
metadata:
  name: read-nodes-global
subjects:
  - kind: Group
    name: sre-team
    apiGroup: rbac.authorization.k8s.io
roleRef:
  kind: ClusterRole
  name: node-reader
  apiGroup: rbac.authorization.k8s.io
```

### ServiceAccount

```yaml
apiVersion: v1
kind: ServiceAccount
metadata:
  name: myapp-sa
  namespace: production
automountServiceAccountToken: false   # set true only if the pod actually calls the API
```

### Common Verb/Resource Combos

| Need | apiGroups | resources | verbs |
|---|---|---|---|
| Read-only on pods and logs | `[""]` | `["pods", "pods/log"]` | `["get", "list", "watch"]` |
| Manage Deployments | `["apps"]` | `["deployments"]` | `["get", "list", "watch", "create", "update", "patch", "delete"]` |
| Read ConfigMaps, not Secrets | `[""]` | `["configmaps"]` | `["get", "list", "watch"]` |
| Exec into pods | `[""]` | `["pods/exec"]` | `["create"]` |
| Port-forward to pods | `[""]` | `["pods/portforward"]` | `["create"]` |
| Manage Ingress | `["networking.k8s.io"]` | `["ingresses"]` | `["get", "list", "watch", "create", "update", "delete"]` |
| Full admin, one namespace | `["*"]` | `["*"]` | `["*"]` |
| Full cluster admin | `["*"]` | `["*"]` | `["*"]` (bind via `ClusterRoleBinding`) |

### Built-in Aggregated ClusterRoles

| ClusterRole | Grants |
|---|---|
| `view` | Read-only on most namespaced resources, not Secrets |
| `edit` | Read/write on most namespaced resources, not RBAC objects |
| `admin` | `edit` plus the ability to manage Roles/RoleBindings in the namespace |
| `cluster-admin` | Unrestricted access to everything, cluster-wide |

### `kubectl auth can-i` Recipes

```bash
kubectl auth can-i create pods
kubectl auth can-i create pods -n production
kubectl auth can-i delete deployments --as=system:serviceaccount:production:myapp-sa
kubectl auth can-i '*' '*'                              # am I cluster-admin?
kubectl auth can-i --list                               # everything I can do, current context
kubectl auth can-i --list --as=system:serviceaccount:production:myapp-sa
kubectl auth whoami
```

Full explanation: [Security & RBAC interview questions](../interview-prep/04-security-and-rbac-questions.md) · [RBAC](../security/02-rbac.md)

---

## Troubleshooting Symptom Map

A fast first-command lookup. For full diagnosis, causes, and fixes, see [Troubleshooting](../troubleshooting/index.md).

### Pods

| Symptom | First command | Likely fix |
|---|---|---|
| `Pending` | `kubectl describe pod <name>` | Lower requests, add capacity, fix taint/toleration or nodeSelector — [details](../troubleshooting/pod-pending.md) |
| `ImagePullBackOff` / `ErrImagePull` | `kubectl describe pod <name>` | Fix image tag, add `imagePullSecrets` — [details](../troubleshooting/imagepullbackoff.md) |
| `CrashLoopBackOff` | `kubectl logs <name> --previous` | Fix app config, tune/add `startupProbe` — [details](../troubleshooting/crashloopbackoff.md) |
| `OOMKilled` | `kubectl top pod <name>` | Raise `resources.limits.memory` or fix the leak — [details](../troubleshooting/oomkilled.md) |
| `Init:CrashLoopBackOff` | `kubectl logs <name> -c <init-container>` | Fix the init container's command/dependency wait — [details](../troubleshooting/init-container-failures.md) |

### Networking

| Symptom | First command | Likely fix |
|---|---|---|
| Service unreachable | `kubectl get endpointslices -l kubernetes.io/service-name=<svc>` | Fix selector/label mismatch or readiness probe — [details](../troubleshooting/02-networking-and-service-problems.md#service-has-no-endpoints) |
| DNS lookup fails in pod | `kubectl get pods -n kube-system -l k8s-app=kube-dns` | Restart CoreDNS, use FQDN across namespaces — [details](../troubleshooting/02-networking-and-service-problems.md#dns-resolution-failures-inside-pods) |
| Ingress `404` | `kubectl describe ingress <name>` | Set `ingressClassName`, fix host/path rule — [details](../troubleshooting/02-networking-and-service-problems.md#ingress-returning-404-502-or-503) |
| Ingress `502`/`503` | `kubectl get endpointslices -l kubernetes.io/service-name=<backend-svc>` | Confirm backend has ready endpoints — [details](../troubleshooting/02-networking-and-service-problems.md#ingress-returning-404-502-or-503) |
| Connection times out, no error | `kubectl get networkpolicy -n <ns>` | Add matching `allow` rule — [details](../troubleshooting/02-networking-and-service-problems.md#traffic-silently-dropped-by-a-networkpolicy) |

### Storage

| Symptom | First command | Likely fix |
|---|---|---|
| PVC `Pending` | `kubectl describe pvc <name>` | Set/fix `storageClassName`, check provisioner — [details](../troubleshooting/03-storage-problems.md#pvc-stuck-in-pending) |
| `FailedMount` | `kubectl describe pod <name>` | Delete stale pod holding a `ReadWriteOnce` volume — [details](../troubleshooting/03-storage-problems.md#volume-mount-failures) |
| `EACCES` inside container | `kubectl exec <name> -- id` | Set `fsGroup`/`runAsUser` to match volume ownership — [details](../troubleshooting/03-storage-problems.md#permission-denied-inside-the-container) |

### Cluster and Nodes

| Symptom | First command | Likely fix |
|---|---|---|
| Node `NotReady` | `kubectl describe node <name>` | Restart kubelet, check CNI pod on that node — [details](../troubleshooting/04-cluster-and-node-problems.md#node-notready) |
| Pods `Evicted` | `kubectl get events -A --field-selector reason=Evicted` | Reclaim disk, set resource requests cluster-wide — [details](../troubleshooting/04-cluster-and-node-problems.md#diskpressure-and-memorypressure-evictions) |
| `kubectl` slow/timing out cluster-wide | `kubectl get --raw /healthz` | Check etcd/apiserver health — [details](../troubleshooting/04-cluster-and-node-problems.md#control-plane-component-failures) |
| Pod stuck `Terminating` | `kubectl get pod <name> -o jsonpath='{.metadata.finalizers}'` | Check node state and finalizers before `--force` — [details](../troubleshooting/04-cluster-and-node-problems.md#pods-stuck-in-terminating) |
| Node drain hangs | `kubectl get pdb -A` | A PodDisruptionBudget allows 0 disruptions — [details](../workloads-and-scheduling/01-deployment-strategies.md#poddisruptionbudgets-availability-during-maintenance) |

### Rollouts

| Symptom | First command | Likely fix |
|---|---|---|
| Rollout hanging | `kubectl rollout status deployment/<name>` | Check new pod's readiness probe, or `kubectl rollout undo` |
| Need to revert | `kubectl rollout history deployment/<name>` | `kubectl rollout undo deployment/<name> --to-revision=<n>` |

---

## Resource Units, Ports, and Lifecycle

### CPU Units

| Notation | Value |
|---|---|
| `1` | 1 vCPU / core |
| `1000m` | 1 vCPU / core (millicores) |
| `500m` | 0.5 CPU |
| `250m` | 0.25 CPU |
| `100m` | 0.1 CPU |

### Memory Units

| Suffix | Base | Example |
|---|---|---|
| `Ki` | 1024 bytes | `256Ki` |
| `Mi` | 1024 Ki | `512Mi` |
| `Gi` | 1024 Mi | `2Gi` |
| `k` | 1000 bytes | `256k` |
| `M` | 1000 k | `512M` |
| `G` | 1000 M | `2G` |

`Mi`/`Gi` (binary, 1024-based) are the conventional choice for Kubernetes manifests; `M`/`G` (decimal, 1000-based) appear but mean a slightly smaller amount for the same number: `1G` is about 7% less than `1Gi`.

Suffixes are case-sensitive, and two mistakes pass review all the time. Uppercase `K` isn't a valid suffix at all (decimal kilo is a lowercase `k`). Worse, lowercase `m` is valid everywhere: it means *milli*, so `memory: 512m` is 0.512 **bytes**, which the API accepts and the container can't start with.

<div class="cc-tool" data-cc-tool="units" markdown>
**Resource quantity converter** (needs JavaScript). Without it: `250m` CPU is a quarter of a core, `512Mi` is 536,870,912 bytes, `1G` is 1,000,000,000 bytes, and `512m` of memory is half a byte.
</div>

### Well-Known Kubernetes Ports

| Port | Component |
|---|---|
| `6443` | kube-apiserver |
| `2379-2380` | etcd client/peer |
| `10250` | kubelet API |
| `10257` | kube-controller-manager |
| `10259` | kube-scheduler |
| `10256` | kube-proxy health check |
| `30000-32767` | NodePort range |

### Common Application Ports

| Port | Service |
|---|---|
| `80` | HTTP |
| `443` | HTTPS |
| `5432` | PostgreSQL |
| `3306` | MySQL/MariaDB |
| `6379` | Redis |
| `27017` | MongoDB |
| `9090` | Prometheus |
| `3000` | Grafana (default) |

### Pod Lifecycle Phases

| Phase | Meaning |
|---|---|
| `Pending` | Accepted by the API server, not yet scheduled or still pulling images |
| `Running` | Bound to a node, at least one container running |
| `Succeeded` | All containers terminated with exit code `0` |
| `Failed` | All containers terminated, at least one with a non-zero exit code |
| `Unknown` | State can't be determined, usually a lost connection to the node |

### Container States

| State | Meaning |
|---|---|
| `Waiting` | Not running yet — pulling image, waiting on init containers |
| `Running` | Executing normally |
| `Terminated` | Finished (success or failure) — check `reason` and `exitCode` |

### Common Exit Codes

| Code | Meaning |
|---|---|
| `0` | Success |
| `1` | General application error |
| `126` | Command found but not executable |
| `127` | Command not found |
| `137` | `SIGKILL` — often OOM (128 + 9) |
| `143` | `SIGTERM` — graceful shutdown signal received (128 + 15) |

### Storage Access Modes

| Mode | Meaning |
|---|---|
| `ReadWriteOnce` (RWO) | One node, read-write |
| `ReadOnlyMany` (ROX) | Many nodes, read-only |
| `ReadWriteMany` (RWX) | Many nodes, read-write |
| `ReadWriteOncePod` (RWOP) | One *pod*, read-write (v1.29+ stable) |

---

You've reached the end of the Kubernetes guide — jump back to the [Kubernetes overview](../index.md).
