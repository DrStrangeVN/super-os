# super-os

**Unified Control Plane, 1-Click CLI (`super`) & Master Router (`/super`) governing Trí's complete 12-hub `super-*` ecosystem.**

## Install

```bash
git clone https://github.com/DrStrangeVN/super-os.git ~/Projects/super-os
cd ~/Projects/super-os
bash scripts/install.sh
```

## 1-Click Chat Macros
Type short triggers like `/super upgrade T-Mix` (`/super nâng cấp T-Mix`), `/super audit`, `/super ui`, `/super test`, `/super fix`, `/super ship`, `/super launch`, or `/super research` and `super-os` automatically expands the full multi-hub workflow defined in `skills/super-os/companions/command-macros.md`.

## CLI Commands Installed (`super` · `super-os`)

```bash
super                               # 1-screen cheatsheet of all 12 hubs
super macros                        # Print all 8 built-in 1-click chat macro workflows
super status                        # Git status, engine counts & symlink check across all 12 hubs
super doctor                        # Run doctor.sh across every super-* repository
super update [--sync]               # Update all 12 hubs cleanly
super schedule install --hour 8 --minute 30 --sync  # Install daily macOS LaunchAgent
super schedule status               # Inspect LaunchAgent state & last sync log
super audit-all                     # Run super-sec-audit across all 12 super-* repos
super clean-dupes [--dry-run]       # Clean broken skill symlinks / backup dirs
super route "<task>"                # Route any request to the right hub + run sub-recommender
```
