---
title: "Ansible Cheat Sheet and Quick Reference"
icon: lucide/zap
description: "All-in-one Ansible quick reference — CLI commands, YAML syntax and gotchas, 22-level variable precedence, ansible.cfg starter, and module cheat sheet."
tags:
  - Ansible
  - Quick Reference
---

# Ansible Quick Reference

No prose, no "why" — just the commands, syntax, and lookup tables on one searchable page. Every section links back to its full concept guide.

## CLI Commands

### `ansible` (ad-hoc)

```bash
ansible <pattern> -m <module> -a "<args>"
ansible web -m ping
ansible web -m command -a "uptime"
ansible web -m package -a "name=nginx state=present" -b
```

### `ansible-playbook`

| Flag | Purpose |
|---|---|
| `--check` | Dry run — no changes made |
| `--diff` | Show before/after content diffs |
| `--limit <pattern>` | Restrict to a host subset |
| `--tags <tags>` / `--skip-tags <tags>` | Run/skip a subset of tagged tasks |
| `--start-at-task "<name>"` | Resume from a specific task |
| `-e "<var=val>"` / `-e @file.yml` | Extra vars — highest precedence |
| `--syntax-check` | Validate structure only, no connection |
| `--list-tasks` / `--list-hosts` / `--list-tags` | Inspect without running |
| `-f N` / `--forks N` | Parallelism ceiling |
| `-vvv` / `-vvvv` | Verbose / very verbose (shows raw SSH commands) |
| `-b` / `--become` | Escalate privilege |
| `-K` / `--ask-become-pass` | Prompt for the become password |

### `ansible-doc`

```bash
ansible-doc -l                       # list all modules
ansible-doc ansible.builtin.copy     # full docs for one module
ansible-doc -s ansible.builtin.copy  # just a YAML snippet
```

### `ansible-vault`

```bash
ansible-vault create secrets.yml
ansible-vault edit secrets.yml
ansible-vault encrypt secrets.yml
ansible-vault decrypt secrets.yml
ansible-vault view secrets.yml
ansible-vault encrypt_string 'secretvalue' --name 'db_password'
ansible-vault rekey secrets.yml
```

### `ansible-galaxy`

```bash
ansible-galaxy role init myrole
ansible-galaxy collection init my_namespace.my_collection
ansible-galaxy collection install -r requirements.yml
ansible-galaxy collection build
ansible-galaxy collection publish my_namespace-my_collection-1.0.0.tar.gz
```

### `ansible-inventory`

```bash
ansible-inventory --graph
ansible-inventory --host web01
ansible-inventory --list
```

### `ansible-config`

```bash
ansible-config dump --only-changed
ansible-config view
```

### `ansible-dev-tools`

```bash
adt --version                                   # show every bundled tool's version
ansible-creator init collection ns.name
ade install -e .[test] --venv .venv             # editable local collection install
ansible-navigator run site.yml --mode stdout
ansible-sign project gpg-sign .
ansible-sign project gpg-verify .
```

Full explanations: [ansible-dev-tools](../production-engineering/08-ansible-dev-tools.md) · [Troubleshooting](../troubleshooting/index.md)

---

## YAML Syntax and Gotchas

```yaml
# Mapping
key: value

# List
items:
  - one
  - two

# Nested mapping
web:
  hosts:
    web01:
      ansible_host: 10.0.1.10

# List of mappings
users:
  - { name: deploy, groups: sudo }
  - { name: appuser, groups: docker }

# Literal block scalar — preserves newlines exactly
motd: |
  Line one.
  Line two.

# Folded block scalar — joins lines with spaces
description: >
  This becomes
  one single line.

# Anchor and alias — reuse a block
defaults: &defaults
  retries: 3
  timeout: 30

web_settings:
  <<: *defaults
  port: 80
```

### Quoting and Type Gotchas ("Norway Problem")

| Written | Parses as |
|---|---|
| `yes` / `no` / `on` / `off` | Boolean (not the string!) |
| `NO` (country code, unquoted) | Boolean `false` |
| `123` | Integer |
| `"123"` | String |
| `http://host:80` (unquoted, in some contexts) | Can break on the colon |

Quote any value where the literal string matters: `state: "no"` if you actually mean the string `"no"`.

Full explanations: [YAML Essentials](../getting-started/07-yaml-essentials.md) · [YAML → Python Mental Model](../getting-started/08-yaml-to-python-mental-model.md)

---

## Variable Precedence

Highest at the top. This is the full documented order.

| Rank | Source | File / Location |
|---|---|---|
| 1 (highest) | Extra vars | `-e key=value` / `-e @file.yml` |
| 2 | Include params | `vars:` on `include_tasks` / `include_role` |
| 3 | Role params | `vars:` on a role under `roles:` or `import_role` |
| 4 | `set_fact` / registered vars | Set at run time |
| 5 | `include_vars` | Loaded at run time |
| 6 | Task vars | `vars:` on a task |
| 7 | Block vars | `vars:` on a block |
| 8 | Role vars | `roles/<role>/vars/main.yml` |
| 9 | Play `vars_files` | Files listed on the play |
| 10 | Play `vars_prompt` | Prompted at start |
| 11 | Play vars | `vars:` on a play |
| 12 | Facts / cached `set_fact` | Gathered from the host |
| 13 | Playbook `host_vars/*` | Next to the playbook |
| 14 | Inventory `host_vars/*` | Next to the inventory |
| 15 | Inventory file host vars | Inline on the host line |
| 16 | Playbook `group_vars/*` | Next to the playbook |
| 17 | Inventory `group_vars/*` | Next to the inventory |
| 18 | Playbook `group_vars/all` | Next to the playbook |
| 19 | Inventory `group_vars/all` | Next to the inventory |
| 20 | Inventory file group vars | `[group:vars]` |
| 21 | Role defaults | `roles/<role>/defaults/main.yml` |
| 22 (lowest) | Command-line options (not variables) | `-u`, `--private-key` |

**Four rules:** `-e` always wins · run-time values (`set_fact`, `register`, `include_vars`) beat file-based vars except role/include params · host beats group beats `all` · role `vars/` beats inventory, role `defaults/` loses to everything.

**Verify, don't guess:** `ansible-inventory --host <name>` for inventory-side values; a `debug: var=<name>` task for what a task actually sees.

Full explanation & interactive checker: [Variable Precedence](../variables-and-data/02-variable-precedence.md)

---

## `ansible.cfg` Starter

### Search Order (Highest to Lowest)

1. `ANSIBLE_CONFIG` env var
2. `./ansible.cfg`
3. `~/.ansible.cfg`
4. `/etc/ansible/ansible.cfg`

CLI flag > environment variable (`ANSIBLE_*`) > `ansible.cfg` value > built-in default.

### A Practical Starting Point

```ini
[defaults]
inventory = inventories/dev          ; safe default; pass production with -i
remote_user = deploy
forks = 20
interpreter_python = auto_silent
callback_result_format = yaml
host_key_checking = True
force_handlers = True
retry_files_enabled = False

[ssh_connection]
pipelining = True
ssh_args = -o ControlMaster=auto -o ControlPersist=60s -o StrictHostKeyChecking=accept-new
control_path_dir = ~/.ansible/cp

[privilege_escalation]
become_method = sudo                 ; opt in per play/task with become: true
```

```bash
ansible-config dump --only-changed   # see what's actually in effect
```

Full explanations: [ansible.cfg](../production-engineering/02-ansible-cfg.md) · [Performance](../production-engineering/05-performance.md)

---

## Module Cheat Sheet

| Need to... | Module |
|---|---|
| Install/remove a package (any distro) | `ansible.builtin.package` |
| Install/remove a package (Debian-specific features) | `ansible.builtin.apt` |
| Install/remove a package (RHEL-specific features) | `ansible.builtin.dnf` |
| Start/stop/restart/enable a service | `ansible.builtin.service` (or `systemd_service`) |
| Copy a static file | `ansible.builtin.copy` |
| Render a Jinja2 template to a file | `ansible.builtin.template` |
| Set file permissions/ownership, create a directory or symlink | `ansible.builtin.file` |
| Check whether a file/path exists, and its metadata | `ansible.builtin.stat` |
| Ensure one line exists/is correct in a file | `ansible.builtin.lineinfile` |
| Ensure a marked block exists in a file | `ansible.builtin.blockinfile` |
| Regex-replace content in a file | `ansible.builtin.replace` |
| Create/remove a user | `ansible.builtin.user` |
| Create/remove a group | `ansible.builtin.group` |
| Manage an SSH authorized key | `ansible.posix.authorized_key` (needs the `ansible.posix` collection) |
| Schedule a cron job | `ansible.builtin.cron` |
| Run a command with no shell | `ansible.builtin.command` |
| Run a command needing pipes/redirects | `ansible.builtin.shell` |
| Bootstrap a host with no Python | `ansible.builtin.raw` |
| Call an HTTP API | `ansible.builtin.uri` |
| Download a file over HTTP | `ansible.builtin.get_url` |
| Extract an archive | `ansible.builtin.unarchive` |
| Clone/update a git repository | `ansible.builtin.git` |
| Print a variable/message for debugging | `ansible.builtin.debug` |
| Assert a condition, failing the play if false | `ansible.builtin.assert` |
| Fail deliberately with a message | `ansible.builtin.fail` |
| Set a runtime variable | `ansible.builtin.set_fact` |
| Include a static task file | `ansible.builtin.import_tasks` |
| Include a dynamic task file | `ansible.builtin.include_tasks` |
| Wait for a port, file, or host to come back | `ansible.builtin.wait_for` / `wait_for_connection` |
| Reboot and wait for the host to return | `ansible.builtin.reboot` |
| Mount a filesystem and persist it in fstab | `ansible.posix.mount` |
| Set a kernel parameter | `ansible.posix.sysctl` |
| Manage firewalld rules | `ansible.posix.firewalld` |
| Manage ufw rules | `community.general.ufw` |
| Check a background (async) job | `ansible.builtin.async_status` |
| Validate a role's inputs | `ansible.builtin.validate_argument_spec` |
| Include a role dynamically | `ansible.builtin.include_role` |

Full decision trees: [Command vs. Shell vs. Raw vs. Script](../modules/01-command-vs-shell-vs-raw-vs-script.md) · [Module Decision Trees](../modules/02-module-decision-trees.md)
