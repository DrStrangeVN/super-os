---
name: super-os
description: Unified Control Plane & Master Router (/super or /super-os) governing Trí's complete 12-hub super-* AI suite (super-ceo, super-office, super-dev, super-auto, super-sec, super-ui, super-visual, super-video, super-edit, super-crawl, super-rea).
---

# super-os (`/super` Master Entry)

Trí's single control plane for ALL **12 `super-*` hubs** plus automated macOS `LaunchAgent` upstream syncing, fleet-wide security sweeps, and symlink hygiene. Never guess which hub owns a task — run `super route` first.

## Rule 0 — Route & Manage in 1 Command

```bash
super route "<nhiệm vụ bất kỳ>"
super status
super doctor
super schedule status
```

1. Match Trí's request via `super route` to the winning hub(s).
2. Read the winning hub's `SKILL.md` (in `~/.agents/skills/<hub>/SKILL.md`) and follow its Rule 0.
3. For multi-stage deliverables (e.g., Launch Campaign = `super-crawl` -> `super-ceo` -> `super-office` -> `super-visual` -> `super-edit`), hand outputs cleanly between hubs.

## Fleet CLI (`super` / `super-os`)
- `super status` — inspect git status, SHAs, engine counts & symlinks across all 12 hubs
- `super doctor [--hub <id>]` — verify every hub's `doctor.sh`, self-tests & binaries
- `super update [--sync] [--hub <id>]` — pull repos & resync vendored upstream engines
- `super schedule install|status|run|uninstall` — manage daily macOS `LaunchAgent` (`com.drstrange.super-os-sync`)
- `super audit-all [--fail-on-high]` — run `super-sec-audit` across all 12 `super-*` repositories
- `super clean-dupes [--dry-run]` — remove broken skill symlinks and stale backup dirs

## The Complete 12-Hub Map

| Hub | Domain | Quick Trigger / CLI |
|---|---|---|
| **`super-os`** | Control Plane, Scheduler & Fleet Manager | `super status`, `super doctor`, `super schedule`, `super route` |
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
