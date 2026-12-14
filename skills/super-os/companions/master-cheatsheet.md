# Bộ 14 Super Hubs — Cheatsheet 1 Màn Hình

```text
Lệnh 1 chạm ngoài Terminal:
  super                               In bảng cheatsheet này
  super route "<câu tiếng Việt>"      Phân tích câu tự nhiên -> chọn đúng hub + chain + file SKILL.md
  super macros                        In đủ 18 macro & ví dụ tiếng Việt tự nhiên
  super status                        Xem toàn bộ 14 repo, SHA, số engine & trạng thái symlink
  super doctor                        Chạy kiểm tra sức khỏe đồng loạt cả 14 bộ
  super update [--sync]               Kéo bản mới nhất cả dàn (--sync để sync lại toàn bộ engine upstream)
  super schedule status|install|run   Quản lý LaunchAgent macOS tự sync hằng ngày (mặc định 08:30)
  super audit-all                     Quét secret & SAST toàn bộ 14 repo super-*
  super clean-dupes [--dry-run]       Dọn symlink hỏng / bản backup thừa

Gọi nhanh trong AI Chat (cả câu ngắn lẫn văn xuôi tiếng Việt đều tự hiểu & tự chọn repo):
  /super nâng cấp <app>               4 bước: inspect+audit -> chuẩn T-App/UI -> sửa+build+test live -> báo cáo
  /super kiểm tra <app>               Khám code + bảo mật + concurrency/UI (chỉ đọc)
  /super giao diện <app>              Chuẩn hoá UI Liquid Glass + icon + chụp kiểm tra live
  /super test <app>                   Chạy unit test + Peekaboo / Playwright test app đang chạy
  /super sửa <app> <lỗi>              Tìm root cause + vá + regression test
  /super xây <mô tả>                  Thiết kế + code app/web/tool mới hoàn chỉnh
  /super rust <mô tả>                 Viết app Desktop/macOS/Web/API/CLI bằng Rust (Tauri/GPUI/Dioxus/Axum)
  /super rustify <app>                Chuyển nhanh mọi app/web (Electron/TS/Python/C++) sang Rust (`rust-anything`)
  /super research <ngách/ý tưởng>     Tìm ngách, kiểm định ý tưởng (Kill Switch), phân tích đối thủ & báo cáo đề xuất
  /super release <app>                Quét secret/SAST + release/codesign check + changelog
  /super <câu tiếng Việt bất kỳ>      Tự phân tích ý định đa-hub (ví dụ: "sửa menu bar bị đen và check bảo mật")
```

| Nhóm | Tên gọi nhanh | Việc nên giao |
|---|---|---|
| **Tổng quản** | `/super` (`/super-os`) | Điều phối mọi việc, phân tích câu tiếng Việt tự chọn repo, đặt lịch sync |
| **Nghiên cứu & Kinh doanh** | `/super-research` · `/super-ceo` · `/super-office` | Tìm ngách/kiểm định ý tưởng/báo cáo đề xuất · Chiến lược, CFO/LTV-CAC, Sales, Social, SEO, Ads · Hợp đồng VN NĐ30, Excel, Slide |
| **Code, Rust, Auto & Bảo mật** | `/super-dev` · `/super-rust` · `/super-auto` · `/super-sec` | App/Web/Swift/Cloud · Rust Apps (Tauri/GPUI/Axum/WASM) & chuyển mọi app sang Rust · MCP/n8n/Playwright · Quét secret/SAST |
| **Sáng tạo & Media** | `/super-ui` · `/super-visual` · `/super-video` · `/super-edit` | Giao diện · Ảnh/Icon/Sơ đồ · Tự sinh video · Edit video từ source có sẵn |
| **Dữ liệu & Dịch ngược** | `/super-crawl` · `/super-rea` | Cào TikTok/FB/X/Threads/Web không cần login · Dịch ngược app/binary/web |
