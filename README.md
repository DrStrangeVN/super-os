# super-os

**Unified Control Plane, Natural-Language Multi-Repo Resolver (`super route`), 1-Click CLI (`super`) & Master Router (`/super`) governing Trí's complete 12-hub `super-*` ecosystem.**

## Install

```bash
git clone https://github.com/DrStrangeVN/super-os.git ~/Projects/super-os
cd ~/Projects/super-os
bash scripts/install.sh
```

## Natural-Language Routing & 15 Built-in Macros
Write short macros (`/super upgrade T-Mix`, `/super nâng cấp T-Mix`, `/super audit`, `/super ui`, `/super fix`, `/super ship`) OR plain Vietnamese sentences (`/super menu bar T-Mix bị đen thui chỉnh lại giao diện và kiểm tra bảo mật luôn`). `super route` analyzes intent, selects Primary + Chain hubs, invokes sub-recommenders, and outputs exact `SKILL.md` / playbook paths + ordered steps.

## CLI Commands Installed (`super` · `super-os`)

```bash
super                               # 1-screen cheatsheet of all 12 hubs
super route "<natural sentence>"    # Analyze Vietnamese/English prose -> hubs, files & steps
super macros                        # Print all 15 built-in workflows & prose examples
super status                        # Git status, engine counts & symlink check across all 12 hubs
super doctor                        # Run doctor.sh across every super-* repository
super update [--sync]               # Update all 12 hubs cleanly
super schedule install --hour 8 --minute 30 --sync  # Install daily macOS LaunchAgent
super schedule status               # Inspect LaunchAgent state & last sync log
super audit-all                     # Run super-sec-audit across all 12 super-* repos
super clean-dupes [--dry-run]       # Clean broken skill symlinks / backup dirs
```
