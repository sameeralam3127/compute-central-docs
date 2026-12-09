---
title: "Ansible Production Engineering Guide"
icon: lucide/factory
description: "Production Ansible engineering: project layout, ansible.cfg, Vault secrets, security, performance, CI/CD linting, and Molecule testing."
tags:
  - Ansible
  - Production
---

# Ansible Production Engineering

Writing a working playbook is only the start. Production engineering covers how repositories are structured per environment, how defaults are locked down in `ansible.cfg`, how secrets stay encrypted, and how CI catches regressions before playbooks touch live servers.

## Production Readiness Pillars

| Pillar | What it prevents | Covered in |
|---|---|---|
| Repository & `ansible.cfg` | Accidental runs against prod inventory; slow SSH handshakes | [Project Layout](01-project-layout.md), [ansible.cfg](02-ansible-cfg.md) |
| Secrets & hardening | Plaintext credentials in Git and unsafe privilege escalation | [Secrets and Vault](03-secrets-and-vault.md), [Security](04-security.md) |
| Speed & linting | Multi-minute runs and broken YAML/FQCN drift in PRs | [Performance](05-performance.md), [CI/CD and Linting](06-cicd-and-linting.md) |
| Ephemeral testing | Broken roles shipping without idempotency verification | [Molecule Testing](07-molecule-testing.md), [ansible-dev-tools](08-ansible-dev-tools.md) |

## Read in this order

1. [Project Layout](01-project-layout.md)
2. [ansible.cfg](02-ansible-cfg.md)
3. [Secrets and Vault](03-secrets-and-vault.md)
4. [Security](04-security.md)
5. [Performance](05-performance.md)
6. [CI/CD and Linting](06-cicd-and-linting.md)
7. [Molecule Testing](07-molecule-testing.md)
8. [ansible-dev-tools](08-ansible-dev-tools.md) — the bundled tool suite behind most of this section

## Next

Continue to [Case Studies](../case-studies/index.md) to see this discipline applied end to end, including [Automation Outages and Guardrails](../case-studies/08-automation-outages-and-guardrails.md).
