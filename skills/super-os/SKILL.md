---
name: super-os
description: Unified Control Plane & Master Router (/super or /super-os) governing Trí's complete 12-hub super-* AI suite (super-ceo, super-office, super-dev, super-auto, super-sec, super-ui, super-visual, super-video, super-edit, super-crawl, super-rea).
---

# super-os (`/super` Master Entry)

Trí's single control plane for ALL **12 `super-*` hubs**. Trí normally writes natural Vietnamese or short `/super ...` commands without memorizing exact engine names — `super-os` must analyze the intent, resolve the right Primary + Chain skill repos, and execute the full workflow automatically.

## Rule 0 — Always Analyze & Resolve Skill Repos First

```bash
super route "<nguyên văn câu yêu cầu của Trí>"
```

1. **Always Run `super route`:** On ANY `/super <câu tự nhiên hoặc macro>` request, run `super route "<raw request>"` (or read `companions/command-macros.md` if CLI is unavailable). It automatically detects any of the **15 macros** (`upgrade`, `audit`, `ui`, `test`, `fix`, `build`, `ship`, `auto`, `doc`, `design`, `video`, `edit`, `launch`, `research`, `re`), picks Primary + Chain hubs, runs sub-recommenders, and lists exact files + steps.
2. **Load Only Resolved Repos:** Read ONLY the returned `SKILL.md` (`~/.agents/skills/<hub>/SKILL.md`), playbook/preset, and `engineRefs` — never bulk-load unrelated engines.
3. **Execute All Steps End-to-End:** Follow the returned `Ordered Execution Steps` across chained hubs without asking Trí to repeat instructions.

## 15 Built-in Macros & Natural-Language Intents

| Short Trigger | Natural Vietnamese Examples | Primary → Chain Hubs |
|---|---|---|
| `upgrade` · `nâng cấp` | "nâng cấp app T-Mix", "cải thiện app & soi đối thủ" | `super-dev` → `super-crawl`, `super-ceo`, `super-rea`, `super-ui`, `super-sec`, `super-auto` |
| `audit` · `kiểm tra` | "kiểm tra lộ api key hay lỗ hổng bảo mật" | `super-sec` → `super-dev`, `super-ui` |
| `ui` · `giao diện` | "menu bar bị đen thui chỉnh lại giao diện" | `super-ui` → `super-visual`, `super-dev`, `super-auto` |
| `test` · `kiểm thử` | "test live app đang chạy / lỗi console" | `super-auto` → `super-dev` |
| `fix` · `sửa` | "app bị lag, crash, rò rỉ bộ nhớ" | `super-dev` → `super-auto` |
| `build` · `xây` | "tạo app mới, làm web mới, viết tool" | `super-dev` → `super-ui`, `super-sec` |
| `ship` · `release` | "đóng gói dmg, ký mã, deploy production" | `super-sec` → `super-dev`, `super-office`, `super-auto` |
| `auto` · `tự động hóa` | "viết bot telegram, n8n, mcp server" | `super-auto` → `super-dev` |
| `doc` · `tài liệu` | "soạn hợp đồng VN, file excel, làm slide" | `super-office` → `super-ceo` |
| `design` · `thiết kế` | "app icon, sơ đồ, logo, thumbnail" | `super-visual` → `super-ui` |
| `video` · `tạo video` | "tạo video giới thiệu từ đầu bằng code" | `super-video` → `super-visual`, `super-edit` |
| `edit` · `cắt video` | "cắt khoảng lặng, gắn vietsub, xuất capcut" | `super-edit` → `super-visual` |
| `launch` · `ra mắt` | "kế hoạch bán hàng tiktok shop, ltv cac" | `super-ceo` → `super-crawl`, `super-office`, `super-visual` |
| `research` · `nghiên cứu` | "cào comment tiktok đối thủ, phân tích thị trường" | `super-crawl` → `super-ceo` |
| `re` · `dịch ngược` | "mổ file binary, unpack asar, soi api ẩn" | `super-rea` → `super-sec` |

## Fleet CLI (`super` / `super-os`)
- `super route "<câu tiếng Việt>"` — analyze natural language, detect macro + chain hubs, resolve exact files & steps (`--json`, `--no-run`)
- `super macros` — print all 15 macros + natural Vietnamese examples
- `super status` · `super doctor` · `super update [--sync]` — inspect, test & update all 12 hubs
- `super schedule install|status|run|uninstall` — manage daily macOS `LaunchAgent` (`com.drstrange.super-os-sync`)
- `super audit-all` · `super clean-dupes [--dry-run]` — fleet SAST sweep & symlink cleanup
