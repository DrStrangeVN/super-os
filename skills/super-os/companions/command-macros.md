# super-os Built-in 1-Click & Natural-Language Macros (19 Workflows)

Trí không cần nhớ đúng từ khoá máy móc — chỉ cần gõ `/super <câu tiếng Việt tự nhiên>` hoặc bất kỳ cụm ngắn nào bên dưới, agent **luôn chạy `super route "<nguyên văn câu của Trí>"`** để:
1. Nhận diện đúng macro/ý định (1 hoặc nhiều hub phối hợp).
2. Tự gọi sub-recommender của các repo liên quan và trả về đúng `SKILL.md` / playbook / engine cần đọc.
3. Thực thi trọn vẹn các bước mà không hỏi lại quy trình.

---

## Nhóm 1 — App, Code, Giao diện & Bảo mật

### 1. `/super upgrade <app>` · `/super nâng cấp <app>`
- **Hub chain:** `super-dev` → `super-crawl` → `super-ceo` → `super-rea` → `super-ui` → `super-sec` → `super-auto`
- **Viết tự nhiên cũng hiểu:** `"nâng cấp lại app T-Mix cho xịn hơn"`, `"cải thiện app, soi đối thủ và bổ sung tính năng mới luôn"`
1. **Đánh giá hiện trạng (`super-dev` + `super-sec`):** Chạy `super-dev-inspect <repo>` + `super-sec-audit <repo> --fix-hints` để chốt stack, nợ kỹ thuật, UI/T-App và lỗ hổng bảo mật.
2. **Rà soát đối thủ & khai thác review (`super-crawl` + `super-ceo` + `super-rea`):** Quét tính năng/pricing/changelog đối thủ thực tế qua `super-crawl`; đào review/khiếu nại người dùng (App Store RSS, GitHub, Reddit, HN, Product Hunt) qua `super-rea` (`replica-entrepreneur` / `replica-recon`); lập Feature Parity + Gap Matrix qua `super-ceo` (`competitor-market-intel`).
3. **Tự đề xuất & triển khai nâng cấp (`super-dev` + `super-ui`):** Đề xuất các tính năng đắt giá nhất dựa trên bằng chứng đối thủ, đồng thời triển khai ngay vào codebase kèm sửa concurrency, hiệu năng, bảo mật và giao diện Tahoe 26 Liquid Glass / HIG.
4. **Build, Verify Live & Đối chiếu (`super-auto` + `super-sec`):** Build, chạy unit/E2E test, test live UI qua `super-auto` (Peekaboo macOS / Playwright), quét lại `super-sec-audit`, và xuất báo cáo Before vs. After + mức độ bắt kịp/vượt đối thủ.

### 2. `/super audit <app>` · `/super kiểm tra <app>`
- **Hub chain:** `super-sec` → `super-dev` → `super-ui`
- **Viết tự nhiên cũng hiểu:** `"kiểm tra xem repo này có lộ api key hay lỗ hổng bảo mật nào không"`, `"rà soát toàn bộ code app giúp tôi"`
1. Chạy `super-dev-inspect <repo>` và `super-sec-audit <repo> --fix-hints`.
2. Kiểm tra kiến trúc, concurrency, Supabase RLS/auth, và UI accessibility (chỉ đọc, không tự sửa).
3. Xuất danh sách phân cấp `CRITICAL / HIGH / MEDIUM` kèm `file:line`.

### 3. `/super ui <app>` · `/super giao diện <app>`
- **Hub chain:** `super-ui` → `super-visual` → `super-dev` → `super-auto`
- **Viết tự nhiên cũng hiểu:** `"app T-Mix trên thanh menu bar bị đen thui chỉnh lại giao diện cho rõ đẹp hơn"`
1. Chọn design system chuẩn qua `super-ui-recommend` (Tahoe 26 Liquid Glass, Cupertino iOS, Linear, Swiss Editorial).
2. Chỉnh App Icon / MenuBar template icon (`super-visual`) nếu cần.
3. Áp token màu/contrast/spacing (`super-dev`) và chụp screenshot app chạy thật (`super-auto`) đối chiếu.

### 4. `/super test <app>` · `/super kiểm thử <app>`
- **Hub chain:** `super-auto` → `super-dev`
- **Viết tự nhiên cũng hiểu:** `"test live xem app có lỗi console hay giao diện đang chạy bị hỏng không"`
1. Chạy unit/integration tests có sẵn của repo.
2. Với macOS app: dùng Peekaboo kiểm tra cửa sổ, MenuBarExtra, dark/light mode.
3. Với Web/Electron: dùng Playwright / Chrome DevTools soi console, network và memory leak.

### 5. `/super fix <app> <lỗi>` · `/super sửa <app> <lỗi>`
- **Hub chain:** `super-dev` → `super-auto`
- **Viết tự nhiên cũng hiểu:** `"tối ưu lại app T-App chạy đang bị lag với kiểm tra xem có rò rỉ bộ nhớ không"`
1. Tái hiện lỗi, đọc log/crash trace tìm root cause (`systematic-debugging`).
2. Vá tối thiểu đúng điểm gốc và viết regression test.
3. Build lại và test live xác nhận hết lỗi.

### 6. `/super build <mô tả>` · `/super xây <mô tả>`
- **Hub chain:** `super-dev` → `super-ui` → `super-sec`
- **Viết tự nhiên cũng hiểu:** `"làm web mới quản lý kho"`, `"tạo app mới trên macOS"`, `"viết tool CLI sync dữ liệu"`
1. Chốt stack & kiến trúc qua `super-dev-recommend` + `super-ui-recommend`.
2. Code hoàn chỉnh, viết test và áp UI sạch (`super-ui`).
3. Quét `super-sec-audit` + verify build/test sạch.

### 7. `/super rust <mô tả>` · `/super viết app bằng rust <mô tả>`
- **Hub chain:** `super-rust` → `super-ui` → `super-sec` → `super-auto`
- **Viết tự nhiên cũng hiểu:** `"viết app desktop macOS bằng Rust có hiệu ứng Liquid Glass"`, `"dùng Rust làm backend Axum API"`, `"viết tool CLI bằng Rust"`
1. Chọn stack tối ưu qua `super-rust-recommend` (Tauri v2, GPUI Liquid Glass, Dioxus, Leptos, Axum, Workers-rs, CLI/TUI) và dựng khung bằng `super-rust-scaffold`.
2. Code Rust an toàn theo chuẩn 265 rules (`leonardomso-rust` + Microsoft Guidelines) và đồng bộ UI với `super-ui`.
3. Chạy cổng kiểm định Rust (`cargo fmt`, `cargo clippy -- -D warnings`, `cargo nextest`, `cargo audit`, `super-sec-audit`) và test chạy thật (`super-auto`).

### 8. `/super rustify <đường dẫn app>` · `/super chuyển sang rust <app>`
- **Hub chain:** `super-rust` → `super-dev` → `super-ui` → `super-sec` → `super-auto`
- **Viết tự nhiên cũng hiểu:** `"chuyển app Electron này sang Rust cho nhẹ RAM"`, `"viết lại web/backend Python/TS sang Rust"`, `"chuyển đổi nhanh dự án sang Rust với rust-anything"`
1. Quét dự án gốc bằng `super-rust-inspect <repo>` để chọn đúng tầng chuyển đổi: Tầng 1 (bọc Tauri v2 / tách lõi NAPI-RS, PyO3, WASM), Tầng 2 (`rust-anything` port từng phần + `rewrite-rs`), hoặc Tầng 3 (`google-migrate-rust` 100% Safe Rust + SIMD/PGO).
2. Ghi nhận hành vi gốc (`record`/golden tests), port từng module và đối chiếu 1-1 (`diff` & `gate`).
3. Chạy đầy đủ kiểm định build/clippy/test/audit, benchmark tốc độ & RAM trước/sau rồi kiểm thử live (`super-auto`).

### 7. `/super ship <app>` · `/super release <app>`
- **Hub chain:** `super-sec` → `super-dev` → `super-office` → `super-auto`
- **Viết tự nhiên cũng hiểu:** `"đóng gói release xuất dmg ký mã rồi deploy production"`
1. Chạy `super-sec-audit <repo> --fail-on-high` (`CRITICAL=0, HIGH=0`).
2. Kiểm tra release build, `codesign`/notarize, env vars (`super-dev`), và chạy `super-dev-store-check <repo>` nếu là app lên Store.
3. Viết changelog/release notes (`super-office`) và smoke test bản release (`super-auto`).

### 8. `/super store-check <app>` · `/super check store <app>` · `/super preflight <app>`
- **Hub chain:** `super-dev` → `super-sec` → `super-ui` → `super-ceo` → `super-auto`
- **Viết tự nhiên cũng hiểu:** `"kiểm tra app trước khi lên App Store và Google Play"`, `"check chuẩn app store và google play"`, `"app bị từ chối App Store sửa thế nào"`
1. **Cổng Quét Tĩnh & Bảo Mật (`super-dev` + `super-sec`):** Chạy `super-dev-store-check <repo> --fail-on blocker`, `super-sec-audit <repo> --fail-on-high` và `app-store-compliance-guard.sh` kiểm tra `Info.plist`, `PrivacyInfo.xcprivacy`, `targetSdk >= 36`, Play Billing `>= 8`, `AD_ID`, `Restore Purchases`, `Sign in with Apple`, AI consent & deadline 2026–2027.
2. **Cổng Thiết Bị Thật & Console (`super-dev` Lane 7):** Khởi tạo/kiểm tra `.app-review-readiness.json` và `REVIEW-NOTES.md` (`--init-readiness`), xác minh tài khoản demo (tắt 2FA), backend production, Privacy Labels / Data Safety khớp mọi SDK, xóa tài khoản thật + Web URL HTTP 200, 2 mã SHA-1 (Play), Nghị định 147 VN & 12 testers × 14 ngày.
3. **Listing, Paywall & Xác Minh Live (`super-ui` + `super-ceo` + `super-auto`):** Soát screenshot/adaptive layout (`super-ui`), ASO & paywall sạch không dark pattern (`super-ceo`), test luồng thật + quay video walkthrough (`super-auto`) tới khi ra `CLEAR`.

---

## Nhóm 2 — Tự động hoá, Văn phòng & Thiết kế

### 8. `/super auto <tác vụ>` · `/super tự động hóa <tác vụ>`
- **Hub chain:** `super-auto` → `super-dev`
- **Viết tự nhiên cũng hiểu:** `"viết bot telegram gắn n8n tự động báo cáo doanh thu mỗi sáng"`, `"tạo mcp server"`
1. Route qua `super-auto-recommend` và sinh khung bằng `super-auto-scaffold` nếu phù hợp.
2. Nối trigger, retry, xử lý lỗi và tách secrets an toàn.
3. Test chạy thử cục bộ / webhook / `launchd`.

### 9. `/super doc <tài liệu>` · `/super tài liệu <tài liệu>`
- **Hub chain:** `super-office` → `super-ceo`
- **Viết tự nhiên cũng hiểu:** `"soạn giúp tôi hợp đồng cộng tác viên chuẩn luật Việt Nam và file excel tính hoa hồng"`
1. Route chuẩn tài liệu qua `super-office-recommend`.
2. Sinh `.docx` (NĐ 30/2020, hợp đồng), `.xlsx` (công thức đầy đủ), `.pptx` hoặc OCR sạch.
3. Kiểm tra công thức, điều khoản pháp lý và bố cục trước khi bàn giao.

### 10. `/super design <asset>` · `/super thiết kế <asset>`
- **Hub chain:** `super-visual` → `super-ui`
- **Viết tự nhiên cũng hiểu:** `"làm app icon mới"`, `"vẽ sơ đồ kiến trúc hệ thống"`, `"làm thumbnail YouTube"`
1. Chọn preset qua `super-visual-recommend`.
2. Tạo SVG / D2 / Mermaid / `.iconset` / ảnh sản phẩm hoặc bản in CMYK đúng chuẩn kích thước.
3. Đồng bộ palette với `super-ui` nếu asset gắn vào app.

---

## Nhóm 3 — Video, Kinh doanh, Dữ liệu & Dịch ngược

### 11. `/super video <ý tưởng>` · `/super tạo video <ý tưởng>`
- **Hub chain:** `super-video` → `super-visual` → `super-edit`
- **Viết tự nhiên cũng hiểu:** `"tạo một video giới thiệu sản phẩm mới từ đầu bằng code hiệu ứng đẹp"`
1. Chọn engine trong `super-video` (HyperFrames, Muse, Remotion, Veo/Flow, Manim).
2. Chuẩn bị visual assets (`super-visual`) và render timeline.
3. Chuyển sang `super-edit` nếu cần cân LUFS audio hoặc burn phụ đề.

### 12. `/super edit <video>` · `/super cắt video <video>`
- **Hub chain:** `super-edit` → `super-visual`
- **Viết tự nhiên cũng hiểu:** `"cắt bỏ đoạn im lặng trong video quay màn hình này rồi gắn vietsub xuất sang capcut"`
1. Soi file gốc bằng `super-edit-probe` và chọn preset qua `super-edit-recommend`.
2. Xử lý jump-cut khoảng lặng, phụ đề `.ass` tiếng Việt, chuẩn âm lượng LUFS hoặc xuất CapCut/FCPXML.
3. Kiểm tra đồng bộ audio/hình ảnh sau xuất.

### 13. `/super launch <sản phẩm>` · `/super ra mắt <sản phẩm>`
- **Hub chain:** `super-ceo` → `super-crawl` → `super-office` → `super-visual` → `super-edit`
- **Viết tự nhiên cũng hiểu:** `"lên kế hoạch chiến dịch bán hàng tiktok shop và tính ltv cac quý tới"`
1. Gọi `super-ceo-recommend` (và `super-crawl` soi đối thủ nếu cần).
2. Tính unit economics / OKR / sprint (`super-ceo-calc`, `super-ceo-sprint`).
3. Phối hợp `super-office` (deck/báo giá), `super-visual` (ảnh) và `super-edit`/`super-video`.

### 14. `/super research <chủ đề>` · `/super niche <ngách>` · `/super ý tưởng <mô tả>`
- **Hub chain:** `super-research` → `super-crawl` → `super-ceo` → `super-office`
- **Viết tự nhiên cũng hiểu:** `"tìm ngách micro-saas cho seller TikTok VN và báo cáo tổng hợp đề xuất"`, `"kiểm định ý tưởng app macOS có nên làm không"`
1. Route playbook & đúng 2–3 engine qua `super-research-recommend` và khởi tạo hồ sơ 6 file bằng `super-research-brief`.
2. Kéo dữ liệu thực chiến đa nền tảng qua `super-crawl`, chấm điểm có Kill Switch bằng `super-research-score`.
3. Kiểm định trích nguồn & phản biện rủi ro qua `super-research-verify`, rồi bàn giao sang `super-ceo` / `super-office`.

### 15. `/super crawl <url/từ khóa>` · `/super cào dữ liệu <nguồn>`
- **Hub chain:** `super-crawl` → `super-research` → `super-ceo`
- **Viết tự nhiên cũng hiểu:** `"cào hết comment trên tiktok đối thủ để phân tích thị trường"`, `"osint tài khoản"`
1. Thu thập dữ liệu không cần login trên đa nền tảng qua `super-crawl`.
2. Đưa dữ liệu thô sang `super-research` (VoC / pain-point / đối thủ) và `super-ceo` (GTM).
3. Báo cáo kèm trích nguồn và gắn nhãn `[VERIFIED]` / `[LIKELY]` / `[GUESS]`.

### 16. `/super re <binary>` · `/super dịch ngược <binary>`
- **Hub chain:** `super-rea` → `super-sec`
- **Viết tự nhiên cũng hiểu:** `"mổ file binary app này xem nó gọi endpoint api ẩn nào"`, `"unpack asar"`
1. Phân tích cấu trúc binary / Mach-O / ASAR / APK / JS bundle qua `super-rea`.
2. Lần vết API ẩn, cơ chế auth hoặc symbol quan trọng.
3. Bàn giao lỗ hổng phát hiện được sang `super-sec` để xử lý hardening.
