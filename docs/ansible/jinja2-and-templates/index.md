---
title: "Ansible Jinja2 and Templates Guide"
icon: lucide/braces
description: "Jinja2 in Ansible: expressions, filters and tests, and generating real config files with the template module — the templating half of every playbook."
tags:
  - Ansible
  - Jinja2
---

# Jinja2 & Templates

Every `{{ expression }}` and `{% control block %}` in an Ansible playbook or `.j2` template is evaluated by Jinja2 **after** YAML parsing turns the file into Python data structures. Mastering Jinja2 lets you generate environment-specific NGINX, systemd, and app configs from a single template without duplicating files.

## Core Mental Model

- **Expressions (`{{ ... }}`)** insert or transform values with filters (`| default`, `| combine`, `| to_nice_yaml`).
- **Tests (`is defined`, `is match`)** drive `when:` conditionals and template assertions.
- **Statements (`{% for %}`, `{% if %}`, `{% macro %}`)** build dynamic config files rendered remotely by `ansible.builtin.template`.

## Read in this order

1. [Jinja2 Basics](01-jinja2-basics.md) — expressions, string interpolation, and where templating actually runs
2. [Filters and Tests](02-filters-and-tests.md) — `| default`, `| join`, `is defined`, and the rest
3. [Templates for Config Generation](03-templates-for-config-generation.md) — the `template` module, `.j2` files, loops and conditionals inside a template
4. [Advanced Jinja2](04-advanced-jinja2.md) — macros, whitespace control, custom filters

## Next

Continue to [Modules](../modules/index.md).
