# super-os Built-in 1-Click Command Macros

Khi Trí gõ bất kỳ câu ngắn nào bên dưới trong AI Chat (`/super <macro> <target>`), agent PHẢI tự động đọc file này và chạy trọn vẹn đúng pipeline tương ứng — không cần Trí gõ lại từng bước.

---

## 1. `/super upgrade <app>` · `/super nâng cấp <app>`
**Pipeline nâng cấp T-App 4 bước trọn gói:**
- **Hub chain:** `super-dev` → `super-sec` → `super-ui` → `super-auto`
1. **Inspect & Security Scan:** Chạy `super-dev-inspect <repo>` và `super-sec-audit <repo> --fix-hints` để chốt danh sách nợ kỹ thuật, secret/SAST findings và thiếu sót CI/lockfile.
2. **T-App & UI Standards Check:** Đối chiếu chuẩn `super-dev` (Lane 5 SwiftUI / Swift 6 Concurrency hoặc Lane 6 Electron IPC) và `super-ui` (Tahoe 26 Liquid Glass, dark/light contrast, MenuBarExtra template icon).
3. **Patch, Rebuild & Live Verify:** Sửa code, build lại app, chạy unit test và kiểm tra app đang chạy thật (`super-auto` Peekaboo UI capture cho macOS app hoặc Playwright/Chrome DevTools cho Web/Electron).
4. **Report:** Trả bảng tóm tắt diff, kết quả build/test (`exit code`), trạng thái `super-sec-audit`, và danh sách đề xuất nâng cấp tiếp theo.

## 2. `/super audit <app>` · `/super kiểm tra <app>`
**Khám tổng thể chỉ đọc (không tự sửa code trừ khi Trí yêu cầu):**
- **Hub chain:** `super-dev` + `super-sec` + `super-ui`
1. Chạy `super-dev-inspect <repo>` và `super-sec-audit <repo> --fix-hints`.
2. Rà kiến trúc, Swift 6 concurrency / Electron IPC, memory leak, RLS/auth, và lỗ hổng UI/accessibility.
3. Chốt báo cáo phân loại `CRITICAL / HIGH / MEDIUM` kèm đường dẫn `file:line` và phương án xử lý ưu tiên.

## 3. `/super ui <app>` · `/super giao diện <app>`
**Chuẩn hoá giao diện & bộ nhận diện T-App:**
- **Hub chain:** `super-ui` → `super-visual` → `super-dev` → `super-auto`
1. Dùng `super-ui-recommend` chọn hệ chuẩn (macOS Tahoe 26 Inset Workspace / Liquid Glass, Cupertino iOS, Linear hoặc Swiss Editorial).
2. Dùng `super-visual` chỉnh App Icon / MenuBar template icon / SVG brand nếu cần.
3. Áp token màu/spacing/dark-light theme vào code (`super-dev`) và chụp screenshot app chạy thật qua Peekaboo/Playwright (`super-auto`) để kiểm tra thị giác.

## 4. `/super test <app>`
**Kiểm thử runtime sống & E2E QA:**
- **Hub chain:** `super-auto` + `super-dev`
1. Chạy bộ unit/integration test hiện có của repo.
2. Với macOS app đang mở: dùng `super-auto` (Lane 4 Peekaboo) thao tác UI, kiểm tra dark/light mode, layout tràn/tối đen, MenuBarExtra popover.
3. Với Web/Electron app: dùng Playwright/Chrome DevTools kiểm tra console error, failed network requests, LCP và heap memory leak.

## 5. `/super fix <app> <lỗi>` · `/super sửa <app> <lỗi>`
**Truy vết nguyên nhân gốc và vá triệt để:**
- **Hub chain:** `super-dev` → `super-auto`
1. Theo quy trình `systematic-debugging` của `super-dev`: tái hiện lỗi trước, đọc log/crash report, tìm root cause trước khi đụng code.
2. Viết patch tối thiểu đúng điểm gốc + thêm test hồi quy (`regression test`).
3. Build lại và chạy kiểm tra thực tế lần cuối xác nhận lỗi đã hết hẳn.

## 6. `/super ship <app>` · `/super release <app>`
**Cổng kiểm tra trước khi phát hành / phát tán build:**
- **Hub chain:** `super-sec` → `super-dev` → `super-office` → `super-auto`
1. Chạy `super-sec-audit <repo> --fail-on-high` (bắt buộc `CRITICAL=0, HIGH=0`).
2. Kiểm tra release build, `codesign` / notarization (macOS/DMG), environment variables và rollback plan (`super-dev`).
3. Soạn changelog / release notes sạch (`super-office`) và chạy smoke test bản release.

## 7. `/super launch <sản phẩm>` · `/super ra mắt <sản phẩm>`
**Chuỗi triển khai Go-To-Market đa kênh:**
- **Hub chain:** `super-crawl` → `super-ceo` → `super-office` → `super-visual` → `super-edit` / `super-video`
1. Cào dữ liệu đối thủ & insight thị trường (`super-crawl`).
2. Chốt positioning, pricing/unit economics, chiến dịch & content calendar (`super-ceo`).
3. Chuẩn bị deck/hợp đồng/brief (`super-office`), key visual & thumbnail (`super-visual`), và video launch (`super-edit` / `super-video`).

## 8. `/super research <chủ đề>` · `/super nghiên cứu <chủ đề>`
**Thu thập dữ liệu & tổng hợp kỹ thuật/thị trường có nguồn kiểm chứng:**
- **Hub chain:** `super-crawl` + (`super-ceo` / `super-dev` / `super-rea`)
1. Cào trực tiếp nguồn web, docs, mạng xã hội qua `super-crawl` hoặc đọc mã nguồn/binary bằng `super-dev` / `super-rea`.
2. Tổng hợp số liệu, so sánh phương án rõ ràng và gắn nhãn `[VERIFIED]` / `[LIKELY]` / `[GUESS]` cho từng kết luận quan trọng.
