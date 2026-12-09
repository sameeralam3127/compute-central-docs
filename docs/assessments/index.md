---
title: "Track Assessments and DevOps Knowledge Checks"
icon: lucide/check-circle-2
description: Test your understanding across Linux, Docker, Kubernetes, AWS, Terraform, Ansible, CI/CD, Monitoring, SRE, Security, and AI Engineering with interactive quizzes.
tags:
  - Assessments
  - Quizzes
  - Interview Prep
---

# Track Assessments & Knowledge Checks

Use these interactive checkpoints to verify your mental model after finishing a track — or to spot gaps before an interview. Every question links back to the guide that explains the underlying mechanism.

## Foundations (Linux, Networking, Git, Shell)

!!! quiz "1. Shell quoting and word splitting"
    A deploy script runs `rm -rf "$TARGET_DIR/"*` when `TARGET_DIR` is empty (`""`). What actually executes?

    - [ ] `rm` refuses to run because `TARGET_DIR` is empty
    - [x] It expands to `rm -rf /*` and attempts to wipe every top-level directory
    - [ ] Only files inside the current directory are removed

    Empty double-quoted `"$TARGET_DIR/"` becomes `"/"`, so `"$TARGET_DIR/"*` expands to `/*`. Always guard critical paths with `${TARGET_DIR:?}` or `set -u`. Test this in [Bash Fundamentals](../foundations/shell-scripting/01-bash-fundamentals.md#how-bash-turns-a-line-into-arguments).

!!! quiz "2. Linux directory traversal permissions"
    A file `/home/alice/site/index.html` has mode `0644` (`r--` for others), but `/home/alice` has mode `0700` (`drwx------`). Can `www-data` read `index.html`?

    - [ ] Yes, because `index.html` grants read permission to others
    - [x] No, because `www-data` lacks execute (`x`) traversal permission on `/home/alice`
    - [ ] Only if `index.html` has the sticky bit set

    Accessing any file requires execute (`x`) permission on every parent directory in the path. Try different combinations in [Filesystem and Permissions](../foundations/linux/01-filesystem-and-permissions.md).

## Docker & Linux Containers

!!! quiz "3. PID 1 and container shutdown"
    Your container takes 10 seconds to stop on `docker stop` and then exits with code `137`. Why?

    - [ ] `docker stop` always sends `SIGKILL` first
    - [x] Your app ran as PID 1 without handling `SIGTERM`, or was wrapped in a shell that didn't forward signals, so Docker waited 10s and sent `SIGKILL`
    - [ ] Exit code `137` always means an out-of-memory kill

    `137` is `128 + 9` (`SIGKILL`) — either an OOM kill or a grace-period timeout after `SIGTERM` was ignored. Run with `--init` or exec-form `CMD`. See [Production Troubleshooting](../docker/24-production-troubleshooting.md).

!!! quiz "4. Multi-stage Dockerfiles"
    Why do production Dockerfiles separate a `builder` stage from the final runtime stage?

    - [ ] Docker Hub rejects single-stage images
    - [x] It strips compilers, SDKs, and build caches out of the final image, cutting size and CVE attack surface
    - [ ] Multi-stage builds skip layer caching so builds are always clean

    See [Dockerfiles](../docker/17-dockerfiles.md) and [Image and Supply Chain Security](../kubernetes/security/05-image-and-supply-chain-security.md).

## Kubernetes & OpenShift

!!! quiz "5. ConfigMap live updates vs `subPath`"
    You update a ConfigMap mounted into a Pod. Which consumption method updates inside the running container without restarting the Pod?

    - [ ] Environment variable via `envFrom`
    - [ ] Volume mount using `subPath`
    - [x] Plain directory `volumeMount` (without `subPath`)

    Kubelet atomically refreshes directory mounts via symlink swaps, while `env`/`envFrom` and `subPath` bind mounts stay frozen at container start. See [ConfigMaps in Depth](../kubernetes/configuration-and-packaging/01-configmaps-in-depth.md).

!!! quiz "6. `RollingUpdate` fenceposts"
    A Deployment has `replicas: 10`, `maxSurge: "25%"`, and `maxUnavailable: "25%"`. How many extra Pods can exist above 10, and how many Pods can be unavailable?

    - [ ] 2 surge, 3 unavailable
    - [x] 3 surge, 2 unavailable
    - [ ] 2 surge, 2 unavailable

    Kubernetes rounds `maxSurge` **up** (`ceil(2.5) = 3`) and `maxUnavailable` **down** (`floor(2.5) = 2`). Verify any combination with the [RollingUpdate Calculator](../kubernetes/workloads-and-scheduling/01-deployment-strategies.md#rollingupdate-tuned).

## Cloud (AWS) & Terraform

!!! quiz "7. Terraform state and drift"
    Someone edits a Security Group rule directly in the AWS Console after Terraform created it. What happens on the next `terraform plan`?

    - [ ] Terraform fails because console edits lock the state file
    - [x] Terraform refreshes state against the live AWS API, detects the drift, and plans to revert the Security Group back to match your `.tf` code
    - [ ] Terraform automatically rewrites your `.tf` files to match the console

    See [State and Remote Backends](../terraform/state-and-backends.md) and [Network and Security Groups](../terraform/aws-web-app/03-network-and-security.md).

!!! quiz "8. IAM least privilege for CI/CD on AWS"
    What is the recommended way for GitHub Actions to authenticate to AWS to run Terraform?

    - [ ] Store long-lived `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` secrets in GitHub
    - [x] Configure an AWS IAM OIDC identity provider so GitHub Actions assumes a short-lived IAM role per workflow run
    - [ ] Attach `AdministratorAccess` to an EC2 self-hosted runner

    OIDC federation eliminates static long-lived keys. See [Bootstrap State, Registry, and CI Access](../terraform/aws-web-app/01-bootstrap.md) and [IAM](../cloud/aws/02-iam.md).

## Ansible Automation

!!! quiz "9. Variable precedence"
    A variable `http_port` is set to `80` in `roles/nginx/defaults/main.yml`, `8080` in `group_vars/web.yml`, and `9090` via `-e http_port=9090`. Which value does the task receive?

    - [ ] `80`
    - [ ] `8080`
    - [x] `9090`

    Extra vars (`-e`) hold rank 1 (highest) in Ansible's 22-level precedence hierarchy; role `defaults/` sits near the bottom (rank 21). Test any combination in [Variable Precedence](../ansible/variables-and-data/02-variable-precedence.md).

## CI/CD & Code Quality

!!! quiz "10. Quality gates on legacy repositories"
    You enable SonarQube on a 10-year-old codebase with 4,000 existing issues. How do you enforce quality without freezing every pull request?

    - [ ] Set `ignore_errors: true` on the SonarQube CI step
    - [x] Gate on the **New Code** period ("Clean as You Code") so pull requests fail only on newly introduced bugs, hotspots, or missing coverage
    - [ ] Disable all maintainability rules permanently

    See [Quality Gates and Profiles](../cicd/code-quality/quality-gates.md).

## Monitoring, SRE & Security

!!! quiz "11. SLO burn-rate alerting vs threshold alerting"
    Why do SRE teams alert on **error-budget burn rate** rather than raw CPU spikes?

    - [ ] Burn-rate alerts don't require Prometheus
    - [x] Burn rate ties paging directly to user-facing symptom impact and how fast the error budget is being consumed, cutting false-positive pages
    - [ ] CPU metrics cannot be scraped in Kubernetes

    See [Alerting on SLOs](../sre/02-alerting-on-slos.md) and [SLIs, SLOs, and Error Budgets](../sre/01-slis-slos-and-error-budgets.md).

!!! quiz "12. Software supply chain security"
    What problem does signing container images with Sigstore Cosign and verifying them in an admission controller solve?

    - [ ] It compresses container layers to speed up pulls
    - [x] It proves an image was built by your trusted pipeline and hasn't been tampered with before entering the cluster
    - [ ] It replaces Kubernetes RBAC

    See [Software Supply Chain Security](../security/03-software-supply-chain-security.md).

## AI Engineering

!!! quiz "13. Evaluating LLM agents reliably"
    Why shouldn't you rely solely on "vibes" or a single prompt pass when shipping an incident-triage agent?

    - [ ] LLMs cannot call tools more than once
    - [x] Tool-calling trajectories are non-deterministic; you need task-level eval datasets checking tool selection, guardrail adherence, and grounded outputs across runs
    - [ ] Evaluations replace all runtime observability

    See [AI Model Evaluation](../ai-guide/ai-evaluation.md) and [Lab 7: Evaluate Your Agent](../ai-guide/agent-labs/07-evaluating-your-agent.md).
