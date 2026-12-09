---
title: "DevOps, Kubernetes, Cloud & SRE Engineering Guides"
description: Learn Linux, networking, Docker, Kubernetes, AWS, Terraform, Ansible, CI/CD, SRE, and security through practical, lab-tested infrastructure guides.
hide:
  - navigation
  - toc
---

<section class="cc-hero">
  <div class="cc-hero-copy">
    <p class="cc-eyebrow">DevOps · SRE · Platform engineering</p>
    <h1>DevOps, Cloud &amp; SRE Guides</h1>
    <p class="cc-hero-lead">Practical, lab-tested guides for the infrastructure you actually run — <strong>Linux, networking, containers, Kubernetes, cloud, automation, CI/CD, reliability, and security</strong>, explained from first principles all the way to production.</p>
    <div class="cc-hero-actions">
      <a class="md-button md-button--primary" href="foundations/">Start with the foundations <span aria-hidden="true">→</span></a>
      <a class="md-button" href="tools/">Interactive tools &amp; labs</a>
      <a class="md-button" href="assessments/">Skill checks</a>
    </div>
    <ul class="cc-hero-points">
      <li>Free to read · browser progress tracking</li>
      <li>15 interactive simulators &amp; 35+ labs</li>
      <li>Updated September 2026</li>
    </ul>
  </div>
  <div class="cc-terminal" data-cc-terminal>
    <div class="cc-terminal-bar" aria-hidden="true">
      <span class="cc-dot cc-dot-r"></span><span class="cc-dot cc-dot-y"></span><span class="cc-dot cc-dot-g"></span>
      <span class="cc-terminal-title">~/compute-central</span>
    </div>
    <pre class="cc-terminal-body"><code data-cc-terminal-body><span class="cc-t-line cc-t-cmd"><span class="cc-t-prompt">$ </span>docker compose up -d</span><span class="cc-t-line cc-t-out">✔ Container caddylab-db-1  Healthy</span><span class="cc-t-line cc-t-out">✔ Container caddylab-api-1  Started</span><span class="cc-t-line cc-t-out">✔ Container caddylab-caddy-1  Started</span><span class="cc-t-line cc-t-cmd"><span class="cc-t-prompt">$ </span>curl -s localhost/api/todos | jq length</span><span class="cc-t-line cc-t-out cc-t-ok">3</span></code></pre>
    <div class="cc-terminal-foot">
      <div class="cc-terminal-tabs" role="tablist" aria-label="Example commands from the guides" data-cc-terminal-tabs hidden></div>
      <a class="cc-terminal-link" href="docker/14-caddy-web-app-lab/" data-cc-terminal-link>Open the Docker guide →</a>
    </div>
  </div>
</section>

<div class="cc-stats" markdown>

<div class="cc-stat" markdown>
**0**{: .cc-stat-number data-count="370" data-suffix="+" }
<span>Guides and lab-tested chapters</span>
</div>

<div class="cc-stat" markdown>
**0**{: .cc-stat-number data-count="11" }
<span>Learning tracks, foundations to production</span>
</div>

<div class="cc-stat" markdown>
**0**{: .cc-stat-number data-count="35" data-suffix="+" }
<span>Hands-on labs, projects, and case studies</span>
</div>

<div class="cc-stat" markdown>
**2016**
<span>Notes and lessons collected since</span>
</div>

</div>

<div class="cc-progress-dashboard" data-cc-progress-dashboard data-cc-total-lessons="360" hidden>
  <div>
    <strong>Your Learning Progress</strong><br>
    <span data-cc-progress-summary>Loading your browser progress…</span>
  </div>
  <button type="button" class="cc-progress-reset" data-cc-progress-reset hidden>Reset progress</button>
</div>

## Learning tracks

Pick a track, or filter by what you're working on. Every track stands on its own.

<div class="cc-filter" role="toolbar" aria-label="Filter learning tracks" data-cc-filter hidden>
  <button type="button" class="cc-chip" data-cc-value="all" aria-pressed="true">All</button>
  <button type="button" class="cc-chip" data-cc-value="foundations" aria-pressed="false">Foundations</button>
  <button type="button" class="cc-chip" data-cc-value="containers" aria-pressed="false">Containers</button>
  <button type="button" class="cc-chip" data-cc-value="cloud" aria-pressed="false">Cloud</button>
  <button type="button" class="cc-chip" data-cc-value="automation" aria-pressed="false">Automation</button>
  <button type="button" class="cc-chip" data-cc-value="delivery" aria-pressed="false">Delivery</button>
  <button type="button" class="cc-chip" data-cc-value="operations" aria-pressed="false">Operations</button>
  <button type="button" class="cc-chip" data-cc-value="security" aria-pressed="false">Security</button>
  <button type="button" class="cc-chip" data-cc-value="ai" aria-pressed="false">AI</button>
  <span class="cc-filter-count" data-cc-count aria-live="polite">11 tracks</span>
</div>

<div class="cc-card-grid" data-cc-reveal markdown>

<a class="cc-card" href="foundations/" data-cc-tags="foundations automation" data-cc-track="foundations" data-cc-total="37">
  <span class="cc-card-icon">:lucide-graduation-cap:</span>
  <strong>DevOps Foundations</strong>
  <span class="cc-card-desc">Linux administration, shell scripting, networking from TCP to TLS, Git workflows, and Python automation.</span>
  <span class="cc-card-meta">5 tracks · 38 pages</span>
</a>

<a class="cc-card" href="docker/" data-cc-tags="containers" data-cc-track="docker" data-cc-total="26">
  <span class="cc-card-icon">:lucide-container:</span>
  <strong>Docker and Linux Containers</strong>
  <span class="cc-card-desc">From namespaces and cgroups to images, networking, storage, Compose, Podman, and production troubleshooting.</span>
  <span class="cc-card-meta">25 chapters + quick reference</span>
</a>

<a class="cc-card" href="kubernetes/" data-cc-tags="containers operations" data-cc-track="kubernetes" data-cc-total="114">
  <span class="cc-card-icon">:lucide-ship-wheel:</span>
  <strong>Kubernetes and OpenShift</strong>
  <span class="cc-card-desc">Core objects, networking and Gateway API, security, GitOps, AI workloads, labs, case studies, and interview prep.</span>
  <span class="cc-card-meta">18 sections · 115 pages</span>
</a>

<a class="cc-card" href="cloud/" data-cc-tags="cloud operations" data-cc-track="cloud" data-cc-total="12">
  <span class="cc-card-icon">:fontawesome-brands-aws:</span>
  <strong>Cloud Engineering on AWS</strong>
  <span class="cc-card-desc">Accounts and IAM, VPC networking, EC2, load balancing, S3, ECS and EKS, databases, CloudWatch, security, and cost.</span>
  <span class="cc-card-meta">12 guides</span>
</a>

<a class="cc-card" href="terraform/" data-cc-tags="automation cloud" data-cc-track="terraform" data-cc-total="16">
  <span class="cc-card-icon">:lucide-layers:</span>
  <strong>Terraform</strong>
  <span class="cc-card-desc">Infrastructure as code from a first project to remote state, modules, environments, testing, CI/CD, and a full AWS web app build.</span>
  <span class="cc-card-meta">8 guides + 8-step AWS project</span>
</a>

<a class="cc-card" href="ansible/" data-cc-tags="automation" data-cc-track="ansible" data-cc-total="99">
  <span class="cc-card-icon">:lucide-workflow:</span>
  <strong>Ansible Automation</strong>
  <span class="cc-card-desc">Playbooks, roles, collections, custom modules, Vault, Molecule, and real deployment case studies.</span>
  <span class="cc-card-meta">16 sections · 100 pages</span>
</a>

<a class="cc-card" href="cicd/" data-cc-tags="delivery security" data-cc-track="cicd" data-cc-total="14">
  <span class="cc-card-icon">:lucide-infinity:</span>
  <strong>CI/CD Pipelines and Code Quality</strong>
  <span class="cc-card-desc">GitHub Actions, GitLab CI, Jenkins, and ArgoCD, plus SonarQube quality gates and scanners that keep every change clean.</span>
  <span class="cc-card-meta">15 guides</span>
</a>

<a class="cc-card" href="monitoring-tools/" data-cc-tags="operations" data-cc-track="monitoring-tools" data-cc-total="11">
  <span class="cc-card-icon">:lucide-activity:</span>
  <strong>Monitoring and Observability</strong>
  <span class="cc-card-desc">A complete local lab with Prometheus, Grafana, Alertmanager, Loki and Grafana Alloy, OpenTelemetry, and synthetic checks.</span>
  <span class="cc-card-meta">12 guides</span>
</a>

<a class="cc-card" href="sre/" data-cc-tags="operations" data-cc-track="sre" data-cc-total="7">
  <span class="cc-card-icon">:lucide-life-buoy:</span>
  <strong>Site Reliability Engineering</strong>
  <span class="cc-card-desc">SLOs and error budgets, burn-rate alerting, incident response, postmortems, on-call, toil, and capacity planning.</span>
  <span class="cc-card-meta">7 guides</span>
</a>

<a class="cc-card" href="security/" data-cc-tags="security delivery" data-cc-track="security" data-cc-total="6">
  <span class="cc-card-icon">:lucide-shield-check:</span>
  <strong>Security and DevSecOps</strong>
  <span class="cc-card-desc">Threat modeling, Vault, supply chain security with Sigstore, scanning, zero trust identity, and hardening.</span>
  <span class="cc-card-meta">6 guides</span>
</a>

<a class="cc-card" href="ai-guide/" data-cc-tags="ai" data-cc-track="ai-guide" data-cc-total="18">
  <span class="cc-card-icon">:lucide-brain:</span>
  <strong>AI Engineering</strong>
  <span class="cc-card-desc">LLM fundamentals, RAG, tools, MCP and A2A protocols, observability, evaluation, and 12 hands-on agent labs.</span>
  <span class="cc-card-meta">6 guides + 12 agent labs</span>
</a>

</div>

## The path through this site

Most readers move left to right — but jump in wherever your work is today.

<ol class="cc-journey" data-cc-reveal>
  <li><a href="foundations/"><span class="cc-step">1</span><span class="cc-journey-text"><strong>Foundations</strong><small>Linux, networking, Git, scripting</small></span></a></li>
  <li><a href="docker/"><span class="cc-step">2</span><span class="cc-journey-text"><strong>Containers</strong><small>How Docker really works</small></span></a></li>
  <li><a href="kubernetes/"><span class="cc-step">3</span><span class="cc-journey-text"><strong>Kubernetes</strong><small>Orchestrate workloads</small></span></a></li>
  <li><a href="cloud/"><span class="cc-step">4</span><span class="cc-journey-text"><strong>Cloud &amp; IaC</strong><small>AWS, Terraform, Ansible</small></span></a></li>
  <li><a href="cicd/"><span class="cc-step">5</span><span class="cc-journey-text"><strong>Delivery</strong><small>CI/CD and code quality</small></span></a></li>
  <li><a href="sre/"><span class="cc-step">6</span><span class="cc-journey-text"><strong>Reliability</strong><small>Observability and SRE</small></span></a></li>
  <li><a href="security/"><span class="cc-step">7</span><span class="cc-journey-text"><strong>Security</strong><small>DevSecOps and zero trust</small></span></a></li>
</ol>

## What's new

<div class="cc-news" data-cc-reveal markdown>

<a class="cc-news-item" href="tools/">
  <span class="cc-badge">Portal</span>
  <span class="cc-news-text"><strong>Interactive Tools &amp; Labs Hub</strong><span>All 15 interactive calculators and simulators plus 35+ hands-on labs and outage postmortems in one filterable directory.</span></span>
</a>

<a class="cc-news-item" href="assessments/">
  <span class="cc-badge">Portal</span>
  <span class="cc-news-text"><strong>Track Assessments &amp; Skill Checks</strong><span>Interactive end-of-track quizzes across all 11 learning tracks, plus browser-saved lesson completion progress.</span></span>
</a>

<a class="cc-news-item" href="kubernetes/case-studies/07-real-world-outages-and-lessons/">
  <span class="cc-badge">New</span>
  <span class="cc-news-text"><strong>Real outages, real fixes</strong><span>Eleven Kubernetes postmortems and nine automation outages, each with what to check in your own setup.</span></span>
</a>

<a class="cc-news-item" href="sre/">
  <span class="cc-badge">New</span>
  <span class="cc-news-text"><strong>SRE practices</strong><span>SLOs, tested burn-rate alerts, incident response, postmortems, and load testing with k6.</span></span>
</a>

</div>

## Learning paths by role

Follow a curated role track from start to finish, or mark guides completed as you go.

=== ":lucide-user-plus: Junior DevOps Engineer"

    1. [Linux for DevOps](foundations/linux/index.md) and [Networking](foundations/networking/index.md)
    2. [Git Workflows](foundations/git/index.md) and [Shell Scripting](foundations/shell-scripting/index.md)
    3. [Docker and Linux Containers](docker/index.md) (finish with the [Caddy Web App Lab](docker/14-caddy-web-app-lab.md))
    4. [CI/CD Pipelines](cicd/index.md) and [Track Assessments](assessments/index.md)

=== ":lucide-ship-wheel: Kubernetes & Platform Engineer"

    1. [Kubernetes Getting Started](kubernetes/getting-started/index.md) → [Core Concepts](kubernetes/core-concepts/index.md)
    2. [Workloads & Scheduling](kubernetes/workloads-and-scheduling/index.md), [Networking & Gateway API](kubernetes/networking/index.md), and [Security & RBAC](kubernetes/security/index.md)
    3. [CI/CD & GitOps](kubernetes/cicd-and-gitops/index.md) and [Production Engineering](kubernetes/production-engineering/index.md)
    4. Practice with [Local Cluster Labs](kubernetes/labs/index.md) and [Real Outages](kubernetes/case-studies/07-real-world-outages-and-lessons.md)

=== ":lucide-life-buoy: Site Reliability Engineer (SRE)"

    1. [Linux Performance Troubleshooting](foundations/linux/07-performance-troubleshooting.md) and [Network Troubleshooting](foundations/networking/05-network-troubleshooting-toolkit.md)
    2. [Monitoring & Observability Lab](monitoring-tools/overview.md) (Prometheus, Grafana, Loki, Alertmanager)
    3. [SLIs, SLOs & Error Budgets](sre/01-slis-slos-and-error-budgets.md) → [Burn-Rate Alerting](sre/02-alerting-on-slos.md) → [Incident Response](sre/03-incident-response.md)
    4. [Kubernetes Troubleshooting](kubernetes/troubleshooting/index.md) and [Load Testing](sre/07-capacity-planning-and-load-testing.md)

=== ":lucide-cloud: Cloud & IaC Engineer"

    1. [AWS Accounts & IAM](cloud/aws/01-accounts-cli-and-organizations.md) → [VPC Networking](cloud/aws/03-vpc-networking.md) → [ECS & EKS](cloud/aws/07-containers-ecs-and-eks.md)
    2. [Terraform Fundamentals](terraform/overview.md) → [State & Modules](terraform/modules.md) → [Web App on AWS Project](terraform/aws-web-app/index.md)
    3. [Ansible Production Engineering](ansible/production-engineering/index.md) and [Secrets Management With Vault](security/02-secrets-management-with-vault.md)

=== ":lucide-brain: AI Platform Engineer"

    1. [AI Engineering Guide](ai-guide/index.md) → [LLM Fundamentals](ai-guide/llm-fundamentals.md) → [AI Agents](ai-guide/ai-agents.md)
    2. [12 AI Agent Labs](ai-guide/agent-labs/index.md) (MCP server/client, evals, prompt injection, A2A)
    3. [AI Observability](ai-guide/ai-observability.md) and [AI Evaluation](ai-guide/ai-evaluation.md)
    4. [GPUs & vLLM on Kubernetes](kubernetes/ai-workloads/index.md)

## Learning paths by goal

Pick the goal closest to yours — each tab is a short, ordered route through the material.

=== ":lucide-graduation-cap: Build strong foundations"

    Start with [Linux for DevOps](foundations/linux/index.md) and [Networking](foundations/networking/index.md), then [Git](foundations/git/index.md), [Shell Scripting](foundations/shell-scripting/index.md), and [Python Automation](foundations/python/index.md).

=== ":lucide-container: Containers & orchestration"

    Start with the [Docker and Linux Containers course](docker/index.md), then move to [Kubernetes core concepts](kubernetes/core-concepts/index.md).

=== ":lucide-flask-conical: Practice Kubernetes locally"

    Try the [Minikube lab](kubernetes/labs/01-minikube-lab.md), the [kind lab](kubernetes/labs/02-kind-lab.md), or the [Podman lab](kubernetes/labs/04-podman-lab.md).

=== ":lucide-cloud: Run on AWS"

    Set up [accounts and IAM](cloud/aws/01-accounts-cli-and-organizations.md), design a [VPC](cloud/aws/03-vpc-networking.md), run [containers on ECS or EKS](cloud/aws/07-containers-ecs-and-eks.md), and provision it all with [Terraform](terraform/index.md).

=== ":lucide-workflow: Automate infrastructure"

    Provision with [Terraform](terraform/index.md), configure hosts with [Ansible](ansible/index.md), and glue it together with [production-ready scripts](foundations/shell-scripting/04-production-ready-scripts.md).

=== ":lucide-infinity: Improve delivery pipelines"

    Start with [branching strategies](foundations/git/03-branching-strategies.md) and the [CI/CD overview](cicd/index.md), add [SonarQube quality gates](cicd/code-quality/quality-gates.md), then wire in [Kubernetes CI/CD](kubernetes/cicd-and-gitops/01-cicd-pipelines-for-kubernetes.md).

=== ":lucide-life-buoy: Operate reliable systems"

    Stand up the [monitoring lab](monitoring-tools/overview.md), define [SLOs](sre/01-slis-slos-and-error-budgets.md), alert on [burn rate](sre/02-alerting-on-slos.md), and practice [incident response](sre/03-incident-response.md).

=== ":lucide-shield-check: Secure delivery"

    Threat model with [STRIDE](security/01-devsecops-and-threat-modeling.md), centralize [secrets with Vault](security/02-secrets-management-with-vault.md), and sign what you ship with [Sigstore](security/03-software-supply-chain-security.md).

=== ":lucide-brain: Understand AI engineering basics"

    Start with the [AI Engineering Guide](ai-guide/index.md), then [LLM fundamentals](ai-guide/llm-fundamentals.md), [AI agents](ai-guide/ai-agents.md), [AI observability](ai-guide/ai-observability.md), [AI evaluation](ai-guide/ai-evaluation.md), and the [12 hands-on Agent Labs](ai-guide/agent-labs/index.md).

## How to use this site

Start with the topic you need, then follow the examples in a local or test environment before using them in production. Most pages explain the reason behind each step, not just the command.

!!! tip "Best way to learn"
    Read the short explanation first, run the example safely, then write down what changed and why it worked.

!!! note "Production reminder"
    Always review commands, credentials, namespaces, and environment names before running anything against shared or production systems.

??? note ":lucide-layout-list: Browse every section"

    - **Foundations** — [Overview](foundations/index.md), [Linux](foundations/linux/index.md), [Shell Scripting](foundations/shell-scripting/index.md), [Networking](foundations/networking/index.md), [Git](foundations/git/index.md), [Python Automation](foundations/python/index.md)
    - **Docker** — [Course index](docker/index.md), [Dockerfiles](docker/17-dockerfiles.md), [Compose](docker/18-docker-compose.md), [quick reference](docker/docker.md)
    - **Kubernetes** — [Core Concepts](kubernetes/core-concepts/index.md), [labs](kubernetes/labs/05-hands-on-scenarios.md), [OpenShift](kubernetes/openshift/index.md), [troubleshooting](kubernetes/troubleshooting/index.md), [quick reference](kubernetes/quick-reference/index.md)
    - **Cloud** — [Overview](cloud/index.md), [AWS](cloud/aws/index.md), [IAM](cloud/aws/02-iam.md), [VPC networking](cloud/aws/03-vpc-networking.md), [cost optimization](cloud/aws/11-cost-optimization.md)
    - **Terraform** — [Overview](terraform/index.md), [first project](terraform/overview.md), [state and backends](terraform/state-and-backends.md), [modules](terraform/modules.md), [testing and CI/CD](terraform/testing-and-ci.md), [AWS web app project](terraform/aws-web-app/index.md), [interview questions](terraform/interview-questions.md)
    - **Ansible** — [Overview](ansible/index.md), [Getting Started](ansible/getting-started/index.md), [Core Concepts](ansible/core-concepts/index.md), [Modules](ansible/modules/index.md), [Case Studies](ansible/case-studies/index.md), [Troubleshooting](ansible/troubleshooting/index.md), [Interview Prep](ansible/interview-prep/index.md)
    - **CI/CD Pipelines** — [Overview](cicd/index.md), [GitHub Actions](cicd/github-actions.md), [GitLab CI/CD](cicd/gitlab-ci.md), [ArgoCD](cicd/argocd.md), [Jenkins](cicd/jenkins.md)
    - **Code Quality** — [Overview](cicd/code-quality/index.md), [open-source tools](cicd/code-quality/code-quality-ecosystem.md), [SonarQube installation](cicd/code-quality/installation.md), [quality gates](cicd/code-quality/quality-gates.md), [pipeline examples](cicd/code-quality/pipeline-example.md)
    - **Monitoring** — [Stack overview](monitoring-tools/index.md), [monitoring lab](monitoring-tools/overview.md), [Prometheus](monitoring-tools/prometheus.md), [Grafana](monitoring-tools/grafana.md), [Alertmanager](monitoring-tools/alertmanager.md)
    - **SRE** — [Overview](sre/index.md), [SLOs](sre/01-slis-slos-and-error-budgets.md), [alerting](sre/02-alerting-on-slos.md), [incident response](sre/03-incident-response.md), [postmortems](sre/04-postmortems.md), [on-call](sre/05-on-call.md)
    - **Security** — [Overview](security/index.md), [threat modeling](security/01-devsecops-and-threat-modeling.md), [Vault](security/02-secrets-management-with-vault.md), [supply chain](security/03-software-supply-chain-security.md), [scanning](security/04-container-and-iac-scanning.md), [zero trust](security/05-identity-and-zero-trust.md)
    - **AI Engineering** — [Guide](ai-guide/index.md), [LLM fundamentals](ai-guide/llm-fundamentals.md), [AI agents](ai-guide/ai-agents.md), [evaluation](ai-guide/ai-evaluation.md), [agent labs](ai-guide/agent-labs/index.md), [MCP server](ai-guide/agent-labs/04-build-an-mcp-server.md), [A2A](ai-guide/agent-labs/10-a2a-protocol.md)
    - **Practice & Review** — [Interactive Tools & Labs Hub](tools/index.md), [Track Assessments](assessments/index.md)

## About

<div class="cc-about" data-cc-reveal markdown>

<div class="cc-about-profile">
  <img class="cc-avatar" src="assets/sameer-avatar.jpg" alt="Sameer Alam" width="240" height="240" loading="lazy" decoding="async">
  <div class="cc-about-id">
    <strong class="cc-about-name">Sameer Alam</strong>
    <span class="cc-about-role">DevOps Engineer · SRE</span>
    <span class="cc-about-since">Writing since 2016</span>
  </div>
</div>

<div class="cc-about-body" markdown>

<p class="cc-about-lead">I build and run reliable, automated, observable, and secure systems — and write down what I learn along the way. Compute Central brings a decade of notes, experiments, and real-world lessons into one organized place.</p>

<ul class="cc-about-focus" aria-label="Focus areas">
  <li>Infrastructure design</li>
  <li>Deployment automation</li>
  <li>Monitoring</li>
  <li>Incident response</li>
  <li>Platform operations</li>
</ul>

<div class="cc-about-links" markdown>

[:fontawesome-brands-github: GitHub](https://github.com/sameeralam3127){ .cc-social } [:fontawesome-brands-medium: Medium](https://medium.com/@sameeralam3127){ .cc-social } [:lucide-archive: Blog archive](https://compute-central.blogspot.com/){ .cc-social }

</div>

</div>

</div>
