---
name: super-os
description: Unified Control Plane & Master Router (/super or /super-os) governing Trí's complete 12-hub super-* AI suite (super-ceo, super-office, super-dev, super-auto, super-sec, super-ui, super-visual, super-video, super-edit, super-crawl, super-rea).
---

# super-os (`/super` Master Entry)

Trí's single control plane for ALL **12 `super-*` hubs** plus built-in 1-click workflow macros, macOS `LaunchAgent` syncing, fleet security sweeps, and symlink hygiene. Never guess which hub owns a task — run `super route` or execute the matching macro below directly.

## Rule 0 — Route or Expand Built-in Macro First

```bash
super route "<nhiệm vụ bất kỳ>"
super macros
super status
super doctor
```

1. **Macro Match:** If Trí's message invokes any Built-in 1-Click Macro below (e.g. `/super upgrade <app>`, `/super nâng cấp <app>`, `/super audit <app>`, `/super ui <app>`, `/super test <app>`, `/super fix <app> <bug>`, `/super ship <app>`, `/super launch <product>`, `/super research <topic>`), immediately read `companions/command-macros.md` and execute every step of that macro automatically without asking Trí to repeat details.
2. **General Route:** Otherwise match via `super route` to the winning hub(s), read the winning hub's `SKILL.md` (`~/.agents/skills/<hub>/SKILL.md`), and follow its Rule 0.
3. **Multi-Stage Chain:** Pass outputs cleanly between hubs when chaining deliverables.

## Built-in 1-Click Macros (Short Triggers)

| Trigger (EN / VN) | Auto-Executed Workflow (`companions/command-macros.md`) |
|---|---|
| `/super upgrade <app>` · `nâng cấp <app>` | 4-step T-App upgrade: inspect+audit -> T-App/Liquid Glass check -> patch/build/live test -> report |
| `/super audit <app>` · `kiểm tra <app>` | Read-only inspect, secret/SAST scan, concurrency/RLS/UI health report |
| `/super ui <app>` · `giao diện <app>` | `super-ui` Tahoe 26 Liquid Glass + `super-visual` icons + code apply + live screenshot check |
| `/super test <app>` | Unit tests + live UI check (Peekaboo macOS or Playwright/DevTools Web/Electron) |
| `/super fix <app> <lỗi>` · `sửa <app>` | Root-cause debug -> minimal fix -> regression test -> live re-verify |
| `/super ship <app>` · `release <app>` | `super-sec-audit --fail-on-high` + release/codesign check + changelog + smoke test |
| `/super launch <sp>` · `ra mắt <sp>` | GTM chain: `super-crawl` -> `super-ceo` -> `super-office` -> `super-visual` -> `super-edit`/`video` |
| `/super research <chủ đề>` · `nghiên cứu` | Multi-source crawl + technical/market synthesis tagged `[VERIFIED]`/`[LIKELY]` |

## Fleet CLI (`super` / `super-os`)
- `super macros` — print the full 1-click chat macro cheat table (`command-macros.md`)
- `super status` — inspect git status, SHAs, engine counts & symlinks across all 12 hubs
- `super doctor [--hub <id>]` — verify every hub's `doctor.sh`, self-tests & binaries
- `super update [--sync] [--hub <id>]` — pull repos & resync vendored upstream engines
- `super schedule install|status|run|uninstall` — manage daily macOS `LaunchAgent` (`com.drstrange.super-os-sync`)
- `super audit-all [--fail-on-high]` — run `super-sec-audit` across all 12 `super-*` repositories
- `super clean-dupes [--dry-run]` — remove broken skill symlinks and stale backup dirs

## The Complete 12-Hub Map

| Hub | Domain | Quick Trigger / CLI |
|---|---|---|
| **`super-os`** | Control Plane, Macros & Scheduler | `super macros`, `super status`, `super doctor`, `super schedule`, `super route` |
| **`super-ceo`** | CEO, Business, OKR/KPI, CFO, Sales, Marketing, SEO/GEO, ASO, Social, VN Market | `super-ceo-recommend`, `super-ceo-calc`, `super-ceo-context`, `super-ceo-sprint` |
| **`super-office`** | Word, Excel P&L, Slides, PDF/OCR, VN NĐ30 & Contracts, Google Workspace | `super-office-recommend` |
| **`super-dev`** | Full-Stack Web, Backend/DB/RLS, Cloudflare, SwiftUI macOS/iOS T-Apps, Electron, TDD | `super-dev-recommend`, `super-dev-inspect` |
| **`super-auto`** | MCP Servers, Skills, Playwright, Chrome DevTools, n8n Bots, macOS Peekaboo | `super-auto-recommend`, `super-auto-scaffold` |
| **`super-sec`** | Secret/SAST Audit, OWASP, Cloud/API/RLS Hardening, AI/LLM Security, Pentest | `super-sec-audit`, `super-sec-recommend` |
| **`super-ui`** | Minimalist UI/UX (iOS/macOS Tahoe/Liquid Glass, Linear, Swiss Editorial) | `super-ui-recommend` |
| **`super-visual`** | Diagrams, macOS App Icons, SVG Brand, Product Photos, Thumbnails, CMYK Print | `super-visual-recommend` |
| **`super-video`** | Generative Video from Scratch (HyperFrames, Remotion, Veo/Flow, Manim) | `/super-video` |
| **`super-edit`** | Source-First Video Post-Production (`probe-source`, jumpcut, `.ass` subs, CapCut/FCPXML) | `super-edit-probe`, `super-edit-recommend` |
| **`super-crawl`** | Zero-Login 26-Platform Social/Web Intel, Comments & OSINT | `super-crawl` |
| **`super-rea`** | Reverse Engineering (Mach-O, Electron ASAR, APK/IPA, Web JS Bundles, Game) | `/super-rea` |
