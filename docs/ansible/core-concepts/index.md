---
title: "Ansible Core Concepts: Inventory, Modules, Variables"
icon: lucide/layers
description: "The everyday Ansible building blocks — inventory, ad-hoc commands, playbooks, modules, variables, conditionals, loops, handlers, tags, and check mode."
tags:
  - Ansible
  - Core Concepts
---

# Ansible Core Concepts

The everyday building blocks of Ansible automation. If [Getting Started](../getting-started/index.md) got you a working SSH connection, a passing playbook, and the YAML mental model, this section explains how inventories, ad-hoc commands, modules, conditionals, loops, handlers, tags, and check mode work together idempotently.

## What You'll Be Able to Do

- Structure static inventories into host groups and target subsets cleanly with patterns and tags
- Write idempotent plays using FQCN modules (`ansible.builtin.*`), `when:` conditionals, `loop:`, and `notify:` handlers
- Preview changes safely before touching production using `--check` and `--diff`

## Read in this order

1. [Inventory](01-inventory.md) — which hosts, grouped how
2. [Ad-Hoc Commands](02-ad-hoc-commands.md) — one module, no file, run right now
3. [Playbooks, Plays, and Tasks](03-playbooks-plays-tasks.md) — the structure everything else builds on
4. [Modules](04-modules.md) — the actual unit of work, and its idempotent contract
5. [Conditionals](06-conditionals.md) — `when:`
6. [Loops](07-loops.md) — `loop:`
7. [Handlers](08-handlers.md) — `notify:` and "restart, but only if something changed"
8. [Tags](09-tags.md) — running part of a playbook on purpose
9. [Check Mode and Diff Mode](10-check-mode-and-diff-mode.md) — `--check` / `--diff`
10. [Idempotency](11-idempotency.md) — the mental model everything above is in service of

## Or jump straight to a reference

- [Command vs. Shell vs. Raw vs. Script](../modules/01-command-vs-shell-vs-raw-vs-script.md)
- [Variable Types and Sources](../variables-and-data/01-variable-types-and-sources.md) · [Variable Precedence](../variables-and-data/02-variable-precedence.md)
- [Quick Reference: CLI Cheat Sheet](../quick-reference/index.md#cli-commands) · [Track Assessments](../../assessments/index.md)

## Next

Once these are solid, continue to [Variables & Data](../variables-and-data/index.md) or [Modules](../modules/index.md), depending on what you need next.
