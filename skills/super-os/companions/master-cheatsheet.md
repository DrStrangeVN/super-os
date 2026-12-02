# Bộ 12 Super Hubs — Cheatsheet 1 Màn Hình

```text
Lệnh 1 chạm ngoài Terminal:
  super                               In bảng cheatsheet này
  super status                        Xem toàn bộ 12 repo, SHA, số engine & trạng thái symlink
  super doctor                        Chạy kiểm tra sức khỏe đồng loạt cả 12 bộ
  super update [--sync]               Kéo bản mới nhất cả dàn (--sync để sync lại toàn bộ engine upstream)
  super schedule status|install|run   Quản lý LaunchAgent macOS tự sync hằng ngày (mặc định 08:30)
  super audit-all                     Quét secret & SAST toàn bộ 12 repo super-*
  super clean-dupes [--dry-run]       Dọn symlink hỏng / bản backup thừa
  super route "<việc>"                Tự tìm bộ super đúng nhất và chạy luôn sub-recommender

Gọi trong AI Chat (chỉ cần nhớ /super nếu lười nhớ tên lẻ):
  /super <việc bất kỳ>                Tự định tuyến sang đúng 1 hoặc chuỗi nhiều bộ bên dưới
```

| Nhóm | Tên gọi nhanh | Việc nên giao |
|---|---|---|
| **Tổng quản** | `/super` (`/super-os`) | Điều phối mọi việc, đặt lịch sync hoặc kiểm tra toàn hệ thống |
| **Kinh doanh & Marketing** | `/super-ceo` · `/super-office` | Chiến lược, CFO/LTV-CAC, Sales, Social, SEO, Ads · Hợp đồng VN NĐ30, Excel, Slide |
| **Code, Auto & Bảo mật** | `/super-dev` · `/super-auto` · `/super-sec` | App/Web/Swift macOS-iOS/Cloud · MCP/n8n/Playwright/Peekaboo · Quét secret/SAST/RLS |
| **Sáng tạo & Media** | `/super-ui` · `/super-visual` · `/super-video` · `/super-edit` | Giao diện · Ảnh/Icon/Sơ đồ · Tự sinh video · Edit video từ source có sẵn |
| **Dữ liệu & Dịch ngược** | `/super-crawl` · `/super-rea` | Cào TikTok/FB/X/Threads/Web không cần login · Dịch ngược app/binary/web |
