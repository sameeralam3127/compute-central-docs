---
title: "Ansible Modules Reference and Decision Guide"
icon: lucide/package
description: "Ansible module reference and decision guides: command vs shell vs raw vs script, module decision trees, and built-in categories."
tags:
  - Ansible
  - Modules
---

# Ansible Modules Reference

If [Core Concepts: Modules](../core-concepts/04-modules.md) explained the check-then-act contract and FQCNs, this section is the practical decision guide: choosing idempotent native modules over shell scripts, picking the right file/service/API module, and navigating official collections.

## Quick Module Selection Rules

- **Prefer native modules over `shell`/`command`:** Built-in modules check state first and report accurate `changed` status; `command` and `shell` run blindly unless guarded by `creates:`, `removes:`, or `changed_when:`.
- **Use `uri` for APIs instead of shelling out to `curl`:** Convert any `curl` command with the interactive converter in [URI and API Automation](04-uri-and-api-automation.md) (also listed in the [Tools & Labs Hub](../../tools/index.md)).

## Read in this order

1. [Command vs. Shell vs. Raw vs. Script](01-command-vs-shell-vs-raw-vs-script.md) — the comparison every Ansible engineer needs memorized
2. [Module Decision Trees](02-module-decision-trees.md) — copy vs. template, import vs. include, and more, as flowcharts
3. [File, Package, Service, and User Modules](03-file-package-service-user-modules.md)
4. [URI and API Automation](04-uri-and-api-automation.md)
5. [Collections Catalog](05-collections-catalog.md) — beyond `ansible.builtin`: cloud, network, database, and container modules by domain

## Next

Continue to [Playbook Engineering](../playbook-engineering/index.md).
