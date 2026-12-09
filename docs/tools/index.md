---
title: "Interactive DevOps Tools, Calculators, and Hands-On Labs"
icon: lucide/wrench
description: All 15 interactive DevOps calculators and simulators plus 30+ hands-on labs, multi-step projects, and real-world outage case studies in one place.
tags:
  - Tools
  - Labs
  - Practice
hide:
  - toc
---

# Interactive Tools & Labs Hub

Every interactive simulator, calculator, and hands-on lab across Compute Central — organized in one place so you can jump straight into practicing.

<div class="cc-progress-dashboard" data-cc-progress-dashboard data-cc-always-show data-cc-total-lessons="360">
  <div>
    <strong>Your Learning Progress</strong><br>
    <span data-cc-progress-summary>Loading your browser progress…</span>
  </div>
  <button type="button" class="cc-progress-reset" data-cc-progress-reset hidden>Reset progress</button>
</div>

## Interactive Tools & Simulators (15)

Each tool models the real behavior of the underlying Linux, Git, Ansible, or Kubernetes engine and runs completely in your browser. Filter by domain:

<div class="cc-filter" role="toolbar" aria-label="Filter interactive tools" data-cc-filter data-cc-scope="#cc-tools-grid" data-cc-unit="tool" hidden>
  <button type="button" class="cc-chip" data-cc-value="all" aria-pressed="true">All</button>
  <button type="button" class="cc-chip" data-cc-value="linux" aria-pressed="false">Linux &amp; Shell</button>
  <button type="button" class="cc-chip" data-cc-value="networking" aria-pressed="false">Networking &amp; TLS</button>
  <button type="button" class="cc-chip" data-cc-value="git" aria-pressed="false">Git</button>
  <button type="button" class="cc-chip" data-cc-value="ansible" aria-pressed="false">Ansible</button>
  <button type="button" class="cc-chip" data-cc-value="kubernetes" aria-pressed="false">Kubernetes</button>
  <span class="cc-filter-count" data-cc-count aria-live="polite">15 tools</span>
</div>

<div id="cc-tools-grid" class="cc-card-grid" markdown>

<a class="cc-card" href="../foundations/shell-scripting/01-bash-fundamentals/#how-bash-turns-a-line-into-arguments" data-cc-tags="linux">
  <span class="cc-card-icon">:lucide-terminal:</span>
  <strong>Bash Argument &amp; Expansion Tracer</strong>
  <span class="cc-card-desc">See how quotes, globs, word splitting, and parameter expansions turn a shell line into exact <code>argv</code> tokens.</span>
  <span class="cc-card-meta">Shell Scripting</span>
</a>

<a class="cc-card" href="../foundations/linux/01-filesystem-and-permissions/#debugging-permission-denied" data-cc-tags="linux">
  <span class="cc-card-icon">:lucide-lock:</span>
  <strong>Linux Path Permission Walker</strong>
  <span class="cc-card-desc">Walk each directory and file mode bit for any UID/GID to see exactly why access is allowed or denied.</span>
  <span class="cc-card-meta">Linux</span>
</a>

<a class="cc-card" href="../foundations/linux/02-processes-and-signals/#reading-an-exit-status" data-cc-tags="linux">
  <span class="cc-card-icon">:lucide-activity:</span>
  <strong>Process Exit Code &amp; Signal Decoder</strong>
  <span class="cc-card-desc">Decode exit codes (126, 127, 137, 143, negative codes, wraparounds) across shells, containers, and Python.</span>
  <span class="cc-card-meta">Linux</span>
</a>

<a class="cc-card" href="../foundations/linux/03-systemd-and-journald/" data-cc-tags="linux">
  <span class="cc-card-icon">:lucide-clock:</span>
  <strong>Cron Schedule Preview &amp; Linter</strong>
  <span class="cc-card-desc">Preview next run times in local time or UTC and catch day-of-month/week OR traps, step restarts, and DST skips.</span>
  <span class="cc-card-meta">Linux &amp; Scheduling</span>
</a>

<a class="cc-card" href="../foundations/networking/01-tcp-ip-ports-and-sockets/#private-address-ranges" data-cc-tags="networking">
  <span class="cc-card-icon">:lucide-network:</span>
  <strong>CIDR Subnet &amp; Overlap Planner</strong>
  <span class="cc-card-desc">Normalize CIDR ranges, compute usable host counts, and detect overlapping VPC or Kubernetes pod subnets.</span>
  <span class="cc-card-meta">Networking</span>
</a>

<a class="cc-card" href="../foundations/networking/01-tcp-ip-ports-and-sockets/#ephemeral-ports" data-cc-tags="networking">
  <span class="cc-card-icon">:lucide-gauge:</span>
  <strong>Ephemeral Port &amp; TIME-WAIT Calculator</strong>
  <span class="cc-card-desc">Estimate socket exhaustion limits from connection rate, duration, and <code>ip_local_port_range</code>.</span>
  <span class="cc-card-meta">Networking</span>
</a>

<a class="cc-card" href="../foundations/networking/03-http-and-tls/#certificate-lifetimes-and-automation" data-cc-tags="networking">
  <span class="cc-card-icon">:lucide-shield-check:</span>
  <strong>TLS Certificate Lifetime Checker</strong>
  <span class="cc-card-desc">Paste <code>openssl x509 -dates</code> output to check remaining validity against 2026–2029 public CA lifetime rules.</span>
  <span class="cc-card-meta">Networking &amp; TLS</span>
</a>

<a class="cc-card" href="../foundations/git/04-undo-and-recovery/#read-your-own-reflog" data-cc-tags="git">
  <span class="cc-card-icon">:lucide-git-branch:</span>
  <strong>Git Reflog Rescue Helper</strong>
  <span class="cc-card-desc">Paste your <code>git reflog</code> to pinpoint the exact commit SHA before a reset, rebase, or deleted branch.</span>
  <span class="cc-card-meta">Git</span>
</a>

<a class="cc-card" href="../ansible/variables-and-data/02-variable-precedence/#check-any-combination" data-cc-tags="ansible">
  <span class="cc-card-icon">:lucide-layers:</span>
  <strong>Ansible Variable Precedence Checker</strong>
  <span class="cc-card-desc">Tick any combination of Ansible's 22 variable sources to see which one wins and why.</span>
  <span class="cc-card-meta">Ansible</span>
</a>

<a class="cc-card" href="../ansible/advanced-execution/01-forks-serial-strategy-throttle/#stopping-a-bad-rollout" data-cc-tags="ansible">
  <span class="cc-card-icon">:lucide-workflow:</span>
  <strong>Ansible Serial Batch Planner</strong>
  <span class="cc-card-desc">Model batch sizes, <code>ansible-core</code> integer rounding, and <code>max_fail_percentage</code> stop thresholds.</span>
  <span class="cc-card-meta">Ansible</span>
</a>

<a class="cc-card" href="../ansible/modules/04-uri-and-api-automation/#curl-to-uri" data-cc-tags="ansible">
  <span class="cc-card-icon">:lucide-arrow-right-left:</span>
  <strong>curl to <code>ansible.builtin.uri</code> Converter</strong>
  <span class="cc-card-desc">Convert a <code>curl</code> command into an idempotent <code>uri</code> task with tokens moved into variables.</span>
  <span class="cc-card-meta">Ansible</span>
</a>

<a class="cc-card" href="../kubernetes/workloads-and-scheduling/01-deployment-strategies/#rollingupdate-tuned" data-cc-tags="kubernetes">
  <span class="cc-card-icon">:lucide-ship-wheel:</span>
  <strong>Kubernetes RollingUpdate Calculator</strong>
  <span class="cc-card-desc">Step through <code>maxSurge</code> and <code>maxUnavailable</code> rounding fenceposts across every rollout wave.</span>
  <span class="cc-card-meta">Kubernetes</span>
</a>

<a class="cc-card" href="../kubernetes/workloads-and-scheduling/06-autoscaling/#horizontalpodautoscaler-autoscalingv2" data-cc-tags="kubernetes">
  <span class="cc-card-icon">:lucide-trending-up:</span>
  <strong>HPA Replica &amp; Tolerance Calculator</strong>
  <span class="cc-card-desc">Compute desired replicas with the 10% tolerance band, stabilization windows, and scale-rate limits.</span>
  <span class="cc-card-meta">Kubernetes</span>
</a>

<a class="cc-card" href="../kubernetes/security/02-rbac/#reading-a-forbidden-error" data-cc-tags="kubernetes">
  <span class="cc-card-icon">:lucide-shield-alert:</span>
  <strong>RBAC Forbidden Error to YAML</strong>
  <span class="cc-card-desc">Paste a Kubernetes API <code>Forbidden</code> error to generate the least-privilege Role, binding, and <code>auth can-i</code> check.</span>
  <span class="cc-card-meta">Kubernetes</span>
</a>

<a class="cc-card" href="../kubernetes/quick-reference/#resource-units-ports-and-lifecycle" data-cc-tags="kubernetes">
  <span class="cc-card-icon">:lucide-ruler:</span>
  <strong>Resource Quantity Unit Converter</strong>
  <span class="cc-card-desc">Compare millicores, <code>Mi</code>/<code>Gi</code> vs <code>M</code>/<code>G</code>, and catch classic <code>512m</code> memory typos before deploy.</span>
  <span class="cc-card-meta">Kubernetes</span>
</a>

</div>

---

## Hands-On Labs, Projects & Outage Studies

| Track | Lab / Project | What You Build or Practice |
|---|---|---|
| **Docker** | [Web Application Lab](../docker/14-caddy-web-app-lab.md) | Caddy reverse proxy, frontend, API, and Postgres database in Compose |
| **Kubernetes** | [Local Cluster Labs](../kubernetes/labs/index.md) | Minikube, kind multi-node, Docker Desktop, Podman, and 5 multi-part scenarios |
| **Terraform** | [Web App on AWS (8 Steps)](../terraform/aws-web-app/index.md) | Remote state bootstrap, VPC, RDS, ALB + ECS, HTTPS, GitHub Actions CI/CD |
| **Monitoring** | [Full Observability Lab](../monitoring-tools/overview.md) | Local Docker Compose stack with Prometheus, Grafana, Loki, Alloy, Alertmanager, and Blackbox |
| **CI/CD** | [Java Spring Boot Pipeline](../cicd/java-github-actions.md) · [Python FastAPI Pipeline](../cicd/python-github-actions.md) | End-to-end test, lint, multi-stage Docker build, registry push, and deploy |
| **AI Engineering** | [12 AI Agent Labs](../ai-guide/agent-labs/index.md) | Tool loops, guardrails, memory, MCP server/client, incident triage, evals, A2A, LangChain, LiteLLM |
| **Foundations** | [Real Outages Behind the Fundamentals](../foundations/real-world-outages.md) | Linux, shell, DNS, TLS, and Git incidents mapped to exact guardrails |
| **Kubernetes** | [11 Real Kubernetes Outages](../kubernetes/case-studies/07-real-world-outages-and-lessons.md) | Real postmortems with concrete cluster checks |
| **Ansible** | [9 Automation Outages & Guardrails](../ansible/case-studies/08-automation-outages-and-guardrails.md) | Real fleet outages and the safety controls that stop them |
| **Skill Checks** | [Track Assessments](../assessments/index.md) | Interactive end-of-track quizzes across all 11 Compute Central tracks |
