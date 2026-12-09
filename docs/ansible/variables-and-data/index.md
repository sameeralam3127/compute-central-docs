---
title: "Ansible Variables and Data Sources"
icon: lucide/database
description: Every Ansible variable source and how they combine — types, sources, precedence, facts, registered variables, magic variables, and set_fact/combine.
tags:
  - Ansible
  - Variables
---

# Variables & Data

"Why isn't my variable taking effect?" is the most common Ansible debugging question. Ansible resolves variables across 22 precedence levels — from role `defaults/` at the bottom to command-line extra vars (`-e`) at the top — alongside host facts, `register` outputs, and runtime `set_fact` merges.

## Key Principles

- **Put variables where the owner lives:** Role authors set `defaults/main.yml`, inventory owners set `group_vars/` and `host_vars/`, and operators override at run time with `-e`.
- **Verify precedence instead of guessing:** Test any combination interactively with the [Variable Precedence Checker](02-variable-precedence.md#check-any-combination) or inspect live host values with `ansible-inventory --host <name>`.

## Read in this order

1. [Variable Types and Sources](01-variable-types-and-sources.md)
2. [Variable Precedence](02-variable-precedence.md) — the definitive order, highest to lowest
3. [Facts](03-facts.md)
4. [Registered Variables](04-registered-variables.md)
5. [Magic Variables and Hostvars](05-magic-variables-and-hostvars.md)
6. [set_fact and combine](06-set-fact-and-combine.md)

## Related

- [Variable Precedence Cheat Sheet](../quick-reference/index.md#variable-precedence) — the 22-level table, no prose
- [Jinja2 & Templates](../jinja2-and-templates/index.md) — what you do with a variable once you have it
- [Interactive Tools & Labs Hub](../../tools/index.md) — direct access to all Ansible and DevOps simulators

## Next

Continue to [Jinja2 & Templates](../jinja2-and-templates/index.md).
