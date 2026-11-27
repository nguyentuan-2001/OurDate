# OUR DATE --- PROJECT PROGRESS

> **Mục đích:** File theo dõi tiến độ chính thức của dự án.\
> **Quy tắc:** Claude Code phải cập nhật file này ngay sau mỗi task độc
> lập hoàn thành hoặc khi task thay đổi trạng thái.\
> **Product spec:** `OUR_DATE_BLUEPRINT.md`\
> **Project rules:** `CLAUDE.md`\
> **Tóm tắt toàn bộ dự án từ đầu (tường thuật dễ đọc, không thay thế file
> này):** `docs/PROJECT_SUMMARY.md`

------------------------------------------------------------------------

## 1. Tổng quan dự án

  Thuộc tính            Giá trị
  --------------------- ------------------------------------
  Tên dự án             Our Date
  Repository            `OurDate` (github.com/nguyentuan-2001/OurDate)
  Nền tảng              Android + iOS (Expo Go)
  Framework             Expo SDK 58 + React Native 0.88 + TypeScript 6 (strict)
  Backend               Supabase (project thật, 4 bảng core đã tạo + RLS đã bật, xác minh qua SQL Editor 2026-11-11)
  Bản đồ                OpenStreetMap (WebView + Leaflet.js) + OSRM cho thời gian di chuyển — đổi từ Google Maps Platform do không có thẻ thanh toán (BUG-012)
  AI                    Provider có thể cấu hình (chưa tích hợp — cần chủ dự án xác nhận trước M6-007)
  Ngôn ngữ              Tiếng Việt
  Trạng thái tổng thể   Milestone 1-5 đã DONE (trừ M2-008 tạm hoãn, M5-004/006 DEFERRED có chủ đích). Milestone 6: bộ lập lịch trình xác định đã DONE hoàn toàn (M6-001..006, 010, 011, 012); còn lại M6-007..009 (AI, cần chủ dự án chọn provider). Milestone 7: M7-004/005 DONE; M7-001/002/003/006/007/008 DEFERRED theo yêu cầu chủ dự án (2026-11-27). Milestone 8: M8-001..005/007/011 DONE (hồi quy đầu-cuối thật + audit bảo mật + hướng dẫn 2 người); M8-006/008 BLOCKED (cần thiết bị/công cụ); M8-009/010 (build EAS) chờ chủ dự án xác nhận trước khi làm; M8-012 (tổng kết MVP) một phần — xem bảng 18 tiêu chí ở mục 4.
  Milestone hiện tại    M8 --- Kiểm thử và build (IN_PROGRESS)
  Cập nhật gần nhất     2026-11-27

> Claude phải thay các giá trị "chưa xác minh" sau khi kiểm tra
> repository thực tế. Không tự suy đoán trạng thái.

## 2. Quy ước trạng thái

  Ký hiệu   Trạng thái    Ý nghĩa
  --------- ------------- ----------------------------------------
  `[ ]`     TODO          Chưa bắt đầu
  `[~]`     IN_PROGRESS   Đang thực hiện
  `[x]`     DONE          Hoàn thành và đã kiểm tra
  `[!]`     BLOCKED       Bị chặn, cần xử lý
  `[-]`     DEFERRED      Tạm hoãn theo quyết định của chủ dự án

**Điều kiện đánh dấu DONE:** Có mô tả thay đổi, file liên quan và bằng
chứng kiểm tra. Nếu chưa chạy trên thiết bị thật, phải ghi rõ.

## 3. Bảng tiến độ tổng thể

  Milestone   Nội dung                           Trạng thái   Ghi chú
  ----------- ---------------------------------- ------------ ---------
  M0          Audit repository và lập kế hoạch   `[x]`        Xong 2026-11-09
  M1          Khởi tạo app và design system      `[x]`        Xong 2026-11-09, chưa chạy thử trên thiết bị thật
  M2          Authentication và Couple           `[~]`        M2-001..007 DONE (đã kiểm tra thật với Supabase); M2-008 DEFERRED (chủ dự án chưa đủ thiết bị, 2026-11-18)
  M3          Địa chỉ và sở thích                `[x]`        Xong 2026-11-18, đã kiểm tra thật với Supabase (bao gồm M3-008 — RLS chặn đúng)
  M4          Khám phá địa điểm                  `[x]`        Xong 2026-11-26, toàn bộ M4-001..009 đã kiểm tra thật với Supabase/thiết bị
  M5          Bản đồ và thời gian di chuyển      `[x]`        Xong 2026-11-26. M5-001/002/003/005/007/008/009 DONE và xác nhận thật trên thiết bị (kể cả sau khi sửa BUG-015); M5-004 DEFERRED (không cần server endpoint nữa), M5-006 DEFERRED (chưa vẽ tuyến lên bản đồ, không bắt buộc cho MVP)
  M6          Planner logic và AI                `[~]`        M6-001..006, 010, 011, 012 DONE (lập lịch trình xác định + xoá/thêm/sắp xếp lại chặng + lưu lịch trình, kiểm tra thật với Supabase); M6-007..009 (AI) chưa làm, cần chủ dự án chọn provider. Xem mục 4
  M7          Đồng bộ và lịch sử                 `[~]`        M7-001/002/004/005/007 DONE và xác nhận thật ở tầng dữ liệu; M7-006 DONE về code; M7-003/008 DEFERRED theo yêu cầu chủ dự án; M7-009 (ảnh kỷ niệm), M7-010 (rời Couple) là task MỚI phát hiện 2026-11-27 — đã xác nhận MVP từ 2026-11-11 nhưng chưa từng làm, cần chủ dự án xác nhận trước khi bắt đầu
  M8          Kiểm thử và build                  `[~]`        M8-001..005/007/009/011 DONE; M8-006/008 BLOCKED (thiết bị/công cụ); M8-010 (iOS) chờ xác nhận; M8-012 một phần

> Chỉ chuyển milestone sang DONE khi tất cả task bắt buộc trong
> milestone đã DONE hoặc được chủ dự án chấp thuận DEFERRED.

------------------------------------------------------------------------

## 4. Danh sách task chi tiết

### M0 --- Repository audit và kế hoạch

-   [x] **M0-001 --- Kiểm tra repository hiện tại**
    -   Mục tiêu: Kiểm tra cấu trúc file, git status, package hiện có.
    -   Hoàn thành khi: Có báo cáo repository hiện tại và không ghi đè
        công việc cũ.
    -   Kết quả kiểm tra: Repo chỉ có `OUR_DATE_BLUEPRINT.md`, chưa có Git repo,
        chưa có project Expo. Đã `git init -b main` và thêm remote
        `https://github.com/nguyentuan-2001/OurDate.git` (repo rỗng, đã xác minh
        qua `git ls-remote`).
    -   File thay đổi: (khởi tạo `.git/`)
    -   Ghi chú: Không có gì để ghi đè.
-   [x] **M0-002 --- Kiểm tra môi trường phát triển**
    -   Mục tiêu: Kiểm tra Node.js, npm, Git và khả năng chạy Expo.
    -   Hoàn thành khi: Ghi lại phiên bản và các thiếu sót.
    -   Kết quả kiểm tra: Node v22.22.3, npm v10.9.8, Git v2.53.0.windows.1.
        Có kết nối npm registry. Expo SDK mới nhất tại thời điểm audit: 58.
    -   Ghi chú: Không có GitHub CLI (`gh`) trong môi trường; push dùng
        `git push` qua Git Credential Manager (đã cấu hình sẵn ở máy).
-   [x] **M0-003 --- Chốt cấu trúc và dependency**
    -   Mục tiêu: Đề xuất cấu trúc thư mục và package tương thích.
    -   Hoàn thành khi: Có quyết định kỹ thuật và lý do.
    -   Ghi chú: Dùng `create-expo-app@latest` template `default` (SDK 58,
        TypeScript, Expo Router, React 19.3, RN 0.88). Giữ `src/app/` (không
        phải `app/` ở gốc) theo quy ước mới nhất của Expo — xem lý do đầy đủ
        trong `docs/TECHNICAL_ARCHITECTURE.md` mục 2.1. Bỏ các package demo
        không dùng (`@expo/ui`, `expo-glass-effect`, `expo-symbols`,
        `expo-device`, `expo-web-browser`). Thêm `@expo/vector-icons` cho icon.
-   [x] **M0-004 --- Tạo tài liệu dự án**
    -   Mục tiêu: Tạo/kiểm tra README, docs và hướng dẫn setup.
    -   Hoàn thành khi: Người mới có thể hiểu cách bắt đầu.
    -   File: `README.md`, `docs/PRODUCT_SPEC.md`, `docs/TECHNICAL_ARCHITECTURE.md`,
        `docs/SETUP.md`, `.env.example`.
    -   Ghi chú: Toàn bộ bằng tiếng Việt, không chứa secret thật.

### M1 --- Khởi tạo app và design system

-   [x] **M1-001 --- Khởi tạo Expo React Native TypeScript**
    -   Hoàn thành khi: App chạy được bằng Expo.
    -   Kiểm tra: `npx expo export --platform android` và `--platform ios`
        PASS (1750 modules, không lỗi). `npx expo start` khởi động Metro
        thành công, bundle dev tải được qua HTTP (200, ~6MB).
    -   File: `app.json`, `package.json`, `src/app/_layout.tsx`.
-   [x] **M1-002 --- Cấu hình TypeScript, ESLint và Prettier**
    -   Hoàn thành khi: Các lệnh lint/format/typecheck hoạt động.
    -   Kiểm tra: `npm run lint` PASS (0 lỗi). `npm run typecheck` PASS.
        `npm run format:check` PASS. `npx expo-doctor` 20/20 PASS.
    -   File: `eslint.config.js`, `.prettierrc.json`, `.prettierignore`,
        `tsconfig.json`, `jest.config.js`.
    -   Ghi chú: Phải ghim `eslint@^9.39.5` (thay vì bản mới nhất 10.x) vì
        `eslint-plugin-react`/`eslint-plugin-import` dùng trong
        `eslint-config-expo@58.0.4` chưa hỗ trợ ESLint 10. Phải thêm
        `eslint-import-resolver-typescript` làm devDependency trực tiếp để
        npm hoist lên node_modules gốc (nếu không, ESLint resolve nhầm sang
        gói `typescript` do lỗi nested dependency). Chi tiết trong
        `docs/TECHNICAL_ARCHITECTURE.md`.
-   [x] **M1-003 --- Tạo design tokens**
    -   Mục tiêu: Màu sắc, typography, spacing, radius, shadow.
    -   Hoàn thành khi: Theme được dùng nhất quán.
    -   Kiểm tra: `npm run typecheck` PASS; theme được import xuyên suốt 5
        màn hình qua `useTheme()`.
    -   File: `src/theme/colors.ts`, `src/theme/typography.ts`,
        `src/theme/spacing.ts`, `src/theme/index.ts`, `src/hooks/use-theme.ts`.
    -   Cập nhật 2026-11-11: Đổi bảng màu sang `docs/UI_DESIGN_SPEC.md`
        ("Cute Romantic") theo xác nhận của chủ dự án (xem BUG-003). Đổi
        `surfaceAlt` → `surfaceSecondary`, thêm `primaryPressed`,
        `primarySoft`, `secondary`, `tabBar`; bỏ `primaryDark` (không dùng
        ở đâu). Đã sửa `Button`, `Chip`, tab bar, `planner.tsx` theo token
        mới. `npm run lint`/`typecheck`/`test` đều PASS sau khi đổi.
-   [x] **M1-004 --- Tạo UI components cơ bản**
    -   Mục tiêu: Button, Input, Card, Chip, Loading, EmptyState,
        ErrorState.
    -   Hoàn thành khi: Component có trạng thái và cách dùng rõ ràng.
    -   Kiểm tra: `npm test` PASS (2 test case cho Button — render label,
        trạng thái loading). Các component khác mới kiểm tra qua
        lint/typecheck + export, chưa có unit test riêng.
    -   File: `src/components/ui/{Button,Input,Card,Chip,EmptyState,ErrorState,Loading,Screen,Text}.tsx`.
-   [x] **M1-005 --- Tạo điều hướng chính**
    -   Mục tiêu: Bottom tabs và layout.
    -   Hoàn thành khi: Điều hướng không lỗi.
    -   Kiểm tra: `npx expo export` cho cả hai nền tảng bundling thành công
        với `(tabs)` route group và 5 tab.
    -   File: `src/app/_layout.tsx`, `src/app/(tabs)/_layout.tsx`.
-   [x] **M1-006 --- Dựng màn hình Home**
    -   Hoàn thành khi: Có UI responsive với dữ liệu mock được ghi nhãn.
    -   Kiểm tra: `npm run typecheck`, `npm run lint` PASS.
    -   File: `src/app/(tabs)/index.tsx`, `src/constants/mock-data.ts`.
-   [x] **M1-007 --- Dựng màn hình Planner**
    -   Hoàn thành khi: Form cơ bản có validation.
    -   Kiểm tra: `npm run typecheck`, `npm run lint` PASS. Validation thủ
        công: để trống ngày/giờ → hiện lỗi dưới ô input; điền đủ → hiện
        thông báo "Sắp ra mắt" (chưa nối bộ lập lịch trình thật, đúng phạm
        vi Milestone 1).
    -   File: `src/app/(tabs)/planner.tsx`.
-   [x] **M1-008 --- Dựng màn hình Explore**
    -   Hoàn thành khi: Có trạng thái mock/loading/empty.
    -   Kiểm tra: `npm run typecheck`, `npm run lint` PASS. Lọc theo từ khoá
        và danh mục chạy trên dữ liệu mẫu (client-side), có `EmptyState` khi
        không có kết quả.
    -   File: `src/app/(tabs)/explore.tsx`.
-   [x] **M1-009 --- Dựng màn hình Dates và Memories**
    -   Hoàn thành khi: Có UI đúng phạm vi MVP, không có nút giả.
    -   Kiểm tra: `npm run typecheck`, `npm run lint` PASS.
    -   File: `src/app/(tabs)/dates.tsx`, `src/app/(tabs)/memories.tsx`.
-   [x] **M1-010 --- Chạy thử Expo Go**
    -   Hoàn thành khi: Xác minh được trên ít nhất một thiết bị; ghi
        riêng Android/iOS đã thử hay chưa.
    -   Android: **Chưa chạy trên thiết bị/máy ảo thật.** Đã xác minh gián
        tiếp: `npx expo export --platform android` bundling PASS,
        `npx expo start` phục vụ bundle dev qua HTTP thành công.
    -   iOS: **Chưa chạy trên thiết bị/máy ảo thật.** Đã xác minh gián tiếp
        bằng `npx expo export --platform ios` PASS.
    -   Ghi chú: Môi trường hiện tại không có thiết bị Android/iPhone hoặc
        máy ảo kết nối để chạy Expo Go trực tiếp. Chủ dự án cần tự quét mã QR
        từ `npm run start` trên điện thoại thật để xác nhận bước cuối này
        (xem `docs/SETUP.md`).
-   [x] **M1-011 --- Làm lại UI theo mockup chủ dự án cung cấp (src/UI/*.html + assets/images/UI.png)**
    -   Hoàn thành: 2026-11-16.
    -   Bối cảnh: Chủ dự án tự tạo 6 file mockup HTML (Tailwind) + 1 ảnh
        tổng hợp (`UI.png`, có cả bản sáng/tối) thể hiện chính xác giao diện
        mong muốn — chi tiết hơn nhiều so với `docs/UI_DESIGN_SPEC.md`. Yêu
        cầu: "sửa UI theo cái này".
    -   Đã làm:
        -   Đổi lại bảng màu (`src/theme/colors.ts`) khớp chính xác mockup
            (primary `#FF6F91`, nền `#FFF1F5`, chữ chính `#4A1525`, thêm
            accent tím `#8B5CF6` và vàng `#FFB703`). Bản trước (2026-11-11)
            chỉ là xấp xỉ theo tài liệu thiết kế, lần này khớp theo file
            thật chủ dự án cung cấp.
        -   Cài `react-native-svg`, chuyển thể 2 minh hoạ chibi (cặp đôi ở
            Home, mèo ôm tim ở Planner) từ SVG gốc trong mockup sang React
            Native (`src/components/illustrations/`).
        -   Viết lại hoàn toàn cả 5 màn hình tab + thêm màn hình mới
            `itinerary-result.tsx` ("Lịch trình gợi ý" — trước đây chỉ là
            `Alert` placeholder, nay có timeline, tổng chi phí, ảnh địa
            điểm theo đúng `src/UI/Itinerary.html`).
        -   Thêm component dùng chung mới: `FieldCard` (thẻ icon+nhãn+giá
            trị cho form Planner), mở rộng `Chip` hỗ trợ icon.
        -   Thêm `formatVnd()` (`src/utils/format.ts`) thay cho
            `toLocaleString('vi-VN')` — tránh phụ thuộc Intl/ICU của máy,
            an toàn hơn trên Hermes.
    -   Quyết định đã tự đưa ra khi mockup mâu thuẫn với quy tắc dự án
        (không hỏi lại vì đã có quy tắc rõ trong CLAUDE.md/blueprint):
        -   Giữ **tab bar bằng tiếng Việt** dù mockup dùng nhãn tiếng Anh
            (Home/Planner/Explore/Dates/Memories) — vi phạm quy tắc "giao
            diện tiếng Việt" nếu copy y nguyên.
        -   Thẻ "28°C, Có nắng..." và "Đã bên nhau 1 năm 3 tháng 12 ngày"
            trên Home vẫn gắn nhãn "Dữ liệu mẫu" — mockup hiển thị như dữ
            liệu thật nhưng chưa có nguồn thời tiết/ngày kỷ niệm thật.
        -   Tab "Bản đồ"/"Chi tiết" (Itinerary) và "Album"/"Địa điểm"
            (Memories) hiện trạng thái "Chưa khả dụng trong bản demo" thay
            vì làm nút không hành động.
        -   Nút "Lưu lịch trình" và nút "+" thêm kỷ niệm hiện thông báo
            trung thực "Sắp ra mắt ở Milestone 6/7" thay vì giả vờ hoạt động.
    -   Kiểm tra: `npm run lint`/`typecheck`/`format:check` PASS.
        `npx expo export` PASS cho cả Android và iOS. `npx expo-doctor`
        19/20 (1 cảnh báo patch version không liên quan, có từ trước).
        Viết 6 test "smoke" mới (`src/app/__tests__/screens.smoke.test.tsx`)
        render từng màn hình qua `@testing-library/react-native` — PASS cả
        6, xác nhận không crash sau khi viết lại toàn bộ.
    -   **Hạn chế đã biết (chưa xác minh được):** không chụp được ảnh màn
        hình trực quan qua trình duyệt vì màn hình giờ nằm sau cổng đăng
        nhập (Stack.Protected từ M2-004) — thử tạm bỏ qua cổng đăng nhập để
        chụp ảnh đã bị hệ thống an toàn chặn (đúng, vì đó là thay đổi code
        bảo mật dù chỉ định tạm thời). Vì vậy **chưa có xác nhận hình ảnh
        trực quan** khớp mockup đến mức nào — chỉ xác nhận được không crash
        và đúng nội dung/màu sắc qua code. Chủ dự án nên tự xem trên thiết
        bị thật hoặc Expo Web sau khi đăng nhập để xác nhận.
    -   File: toàn bộ `src/app/(tabs)/*.tsx`, `src/app/itinerary-result.tsx`,
        `src/theme/colors.ts`, `src/components/illustrations/*`,
        `src/components/ui/FieldCard.tsx`, `src/components/ui/Chip.tsx`,
        `src/constants/mock-data.ts`, `src/utils/format.ts`,
        `src/app/__tests__/screens.smoke.test.tsx`.

### M2 --- Authentication và Couple

-   [x] **M2-001 --- Tạo Supabase project và cấu hình biến môi trường**
    -   Hoàn thành: 2026-11-11.
    -   Chủ dự án đã tạo project (`nguyentuan-2001's Org / Our Date`) và đặt
        `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY`,
        `SUPABASE_DB_PASSWORD` vào `.env`.
    -   Kiểm tra: Verify kết nối thật thành công — chạy 2 migration trực
        tiếp qua Supabase SQL Editor, cả hai đều "Success", 4 bảng xuất
        hiện trong Table Editor (ảnh chụp màn hình do chủ dự án cung cấp).
-   [x] **M2-002 --- Tạo migration profiles/couples/couple_members**
    -   Bắt đầu: 2026-11-10. Hoàn thành: 2026-11-11.
    -   Mục tiêu: Viết migration SQL cho `profiles`, `couples`,
        `couple_members`, `couple_invitations`.
    -   Đã làm: Viết migration theo tên bảng/cột đã xác nhận trong
        `docs/DATABASE_SCHEMA.md` (xem BUG-001, đã xác nhận 2026-11-11):
        `couple_invitations` (không phải `couple_invites`), `token_hash`
        (không phải `invite_code_hash`), `profiles.avatar_path` (không
        phải `avatar_url`), thêm `couples.anniversary_date`/`timezone`,
        thêm `couple_invitations.status`. CHƯA thêm cột `status` cho
        `couple_members` (luồng rời-couple) — để dành cho M7 theo quyết
        định "kết hợp tối thiểu".
    -   Kiểm tra: Áp dụng thành công lên Supabase project thật qua SQL
        Editor (chủ dự án tự chạy, báo "Success"). Xác nhận cả 4 bảng tồn
        tại qua Table Editor (ảnh chụp màn hình 2026-11-11).
    -   File: `supabase/migrations/20261110000001_create_core_tables.sql`.
-   [x] **M2-003 --- Tạo RLS policies và kiểm thử**
    -   Bắt đầu: 2026-11-10. Hoàn thành (phần tạo policy): 2026-11-11.
    -   Mục tiêu: RLS cho 4 bảng ở M2-002, chỉ cho thành viên Couple đọc dữ
        liệu của Couple mình; couple_members/couple_invitations không có
        policy insert/update cho client (phải qua RPC function ở
        M2-006/M2-007).
    -   Đã làm: Cập nhật policy theo tên bảng mới (`couple_invitations`).
        Giữ tên helper function `is_couple_member` (không đổi thành
        `is_active_couple_member` như DATABASE_SCHEMA.md gợi ý vì chưa có
        cột `status`).
    -   Kiểm tra: Áp dụng thành công qua SQL Editor ("Success. No rows
        returned"), RLS đã bật trên cả 4 bảng. **Chưa kiểm thử hành vi chéo
        2 tài khoản** (user ngoài Couple có thực sự bị chặn hay không) —
        việc này cần ít nhất 2 user đăng ký thật, chuyển sang làm ở M2-008
        (đã có trong kế hoạch, không phải thiếu sót).
    -   File: `supabase/migrations/20261110000002_rls_policies.sql`.
-   [x] **M2-004 --- Đăng ký/đăng nhập/đăng xuất**
    -   Hoàn thành: 2026-11-11.
    -   Đã làm: Cài `@supabase/supabase-js`, `@react-native-async-storage/async-storage`,
        `react-native-url-polyfill`. Tạo `src/lib/supabase/client.ts`,
        `src/features/auth/AuthProvider.tsx` (context quản lý session, dịch
        lỗi Supabase sang tiếng Việt). Tạo route `(auth)` (sign-in, sign-up)
        và gate `(tabs)`/`settings` sau đăng nhập bằng `Stack.Protected`.
        Thêm `src/app/settings.tsx` (hiện email, nút đăng xuất) + nút cài
        đặt trên Home.
    -   Kiểm tra (thật, qua Expo Web + Playwright, không chỉ đọc code):
        - Đăng ký với email thật (`@mailinator.com`) → gọi API Supabase
          thành công (log HTTP 200 `/auth/v1/signup`) → đúng hiển thị màn
          "Kiểm tra email" (project đang bật xác nhận email).
        - Đăng nhập sai mật khẩu → HTTP 400, hiển thị lỗi tiếng Việt "Email
          hoặc mật khẩu không đúng." (ban đầu hiện tiếng Anh "Invalid login
          credentials" — đã phát hiện và sửa ngay).
        - `npm run lint`, `npm run typecheck`, `npm test` đều PASS.
    -   Lỗi phát hiện và đã sửa trong lúc test:
        1. Web SSR (`app.json` `web.output: "server"`) làm crash server khi
           Supabase client đọc storage lúc không có `window` (SSR). Đã đổi
           `output` sang `"static"` và thêm guard `typeof window === 'undefined'`
           trong `client.ts` dùng storage rỗng khi chạy phía server. Không
           ảnh hưởng app thật trên Android/iOS (chỉ xảy ra khi SSR trên web).
        2. Bỏ `expo-secure-store` khỏi kế hoạch lưu session — giá trị
           session Supabase có thể vượt giới hạn ~2048 byte/entry của
           SecureStore trên một số bản iOS; đổi dùng
           `@react-native-async-storage/async-storage` (đúng theo hướng dẫn
           chính thức của Supabase cho Expo/React Native).
    -   Cập nhật 2026-11-11: Chủ dự án tự đăng ký bằng email thật trên
        thiết bị của mình, xác nhận email, đăng nhập thành công — **vòng
        Auth đã được xác minh đầy đủ bởi người thật, không chỉ test tự
        động**. Task coi như hoàn thành 100%.
    -   File: `src/lib/supabase/client.ts`, `src/features/auth/AuthProvider.tsx`,
        `src/app/_layout.tsx`, `src/app/(auth)/_layout.tsx`,
        `src/app/(auth)/index.tsx`, `src/app/(auth)/sign-up.tsx`,
        `src/app/settings.tsx`, `src/app/(tabs)/index.tsx`, `app.json`.
-   [x] **M2-005 --- Tạo Couple**
    -   Bắt đầu: 2026-11-16. Hoàn thành: 2026-11-16.
    -   Đã làm: Thêm hàm RPC `create_couple(p_display_name, p_anniversary_date)`
        (SECURITY DEFINER, chặn user đã thuộc Couple khác). Tạo
        `src/features/couple/CoupleProvider.tsx` (context quản lý Couple
        hiện tại, gọi RPC, dịch lỗi sang tiếng Việt). Thêm màn hình
        `src/app/(onboarding)/create-couple.tsx`. Gắn `CoupleProvider`
        vào `src/app/_layout.tsx` và đổi `Stack.Protected` thành 3 nhánh:
        chưa đăng nhập → `(auth)`; đã đăng nhập nhưng chưa có Couple →
        `(onboarding)`; đã có Couple → `(tabs)`.
    -   Kiểm tra đã chạy: `npx expo lint`, `npx tsc --noEmit`, `npm test`
        (11/11 PASS). **Đã kiểm tra thật với Supabase project thật** sau
        khi chủ dự án chạy migration qua SQL Editor (2026-11-16): tự động
        hoá bằng Playwright qua Expo Web — đăng nhập 1 tài khoản thật, gọi
        `create_couple` → **HTTP 200**, màn hình chuyển đúng sang "Đang chờ
        người ấy tham gia" (1/2 thành viên). RPC hoạt động đúng trên dữ
        liệu thật.
    -   File: `supabase/migrations/20261117000001_couple_rpc_functions.sql`,
        `src/features/couple/CoupleProvider.tsx`, `src/app/_layout.tsx`,
        `src/app/(onboarding)/_layout.tsx`, `src/app/(onboarding)/index.tsx`,
        `src/app/(onboarding)/create-couple.tsx`.
-   [x] **M2-006 --- Tạo mã mời có hạn dùng**
    -   Bắt đầu: 2026-11-16. Hoàn thành: 2026-11-16.
    -   Đã làm: Hàm RPC `create_couple_invitation(p_expires_in_hours default 168)`
        — dùng `pgcrypto` (`gen_random_bytes` + `digest`) để sinh token
        ngẫu nhiên và chỉ lưu bản hash trong DB (không lưu token gốc),
        mặc định hết hạn sau 168 giờ (7 ngày). Thêm nút "Chia sẻ mã mời"
        trên Home (`src/app/(tabs)/index.tsx`) khi Couple chưa đủ 2 thành
        viên — gọi RPC rồi mở hộp thoại chia sẻ hệ thống (`Share.share`)
        với nội dung chứa mã mời. Settings (`src/app/settings.tsx`) hiện
        thêm thẻ thông tin Couple (tên, số thành viên).
    -   **Lỗi thật phát hiện khi test với Supabase thật (2026-11-16)**: gọi
        RPC trả về lỗi Postgres `function gen_random_bytes(integer) does
        not exist`. Nguyên nhân: Supabase cài extension `pgcrypto` vào
        schema `extensions`, không phải `public`; hàm RPC chỉ có
        `search_path = public` nên không thấy hàm của pgcrypto. Lỗi này
        CHỈ phát hiện được khi chạy thật — static review/lint/typecheck
        không bắt được vì đây là lỗi runtime phía Postgres.
    -   Đã sửa: Thêm `create extension if not exists pgcrypto with schema
        extensions;` và đổi `search_path = public` thành
        `search_path = public, extensions` cho cả `create_couple_invitation`
        và `accept_couple_invitation` trong migration. Chủ dự án đã chạy
        lại migration qua SQL Editor (2026-11-16).
    -   Kiểm tra đã chạy: lint/typecheck/test PASS. **Đã kiểm tra lại với
        Supabase thật sau khi sửa** — gọi `create_couple_invitation` →
        **HTTP 200**, nhận được token thật (ví dụ dạng
        `7429eaddd34456d4378bdba4d4f3cc44...`).
    -   File: cùng migration ở M2-005, `src/app/(tabs)/index.tsx`,
        `src/app/settings.tsx`.
-   [x] **M2-007 --- Tham gia Couple bằng mã mời**
    -   Bắt đầu: 2026-11-16. Hoàn thành: 2026-11-16.
    -   Đã làm: Hàm RPC `accept_couple_invitation(p_token)` — khoá dòng
        bằng `FOR UPDATE` để tránh race condition khi 2 người cùng dùng 1
        mã mời, kiểm tra hạn dùng + trạng thái đã dùng + Couple chưa đủ 2
        thành viên trước khi thêm user vào `couple_members`. Thêm màn hình
        `src/app/(onboarding)/join-couple.tsx` (nhập mã mời, gọi RPC, hiện
        lỗi tiếng Việt nếu mã không hợp lệ/hết hạn/đã dùng).
    -   Kiểm tra đã chạy: lint/typecheck/test PASS. **Đã kiểm tra thật với
        Supabase thật**: dùng mã mời thật từ M2-006, tài khoản thứ 2 (test)
        gọi `accept_couple_invitation` → **HTTP 200**, trả về đúng Couple
        (`display_name: "TEST - Playwright E2E"`). Sau khi tham gia, màn
        hình Home của tài khoản thứ 2 không còn hiện thẻ "Đang chờ người ấy
        tham gia" (đúng, vì Couple đã đủ 2 thành viên).
    -   File: cùng migration ở M2-005, `src/app/(onboarding)/join-couple.tsx`.
-   [-] **M2-008 --- Kiểm thử hai tài khoản trên hai thiết bị**
    -   **DEFERRED 2026-11-18** — chủ dự án xác nhận để sau vì hiện chưa đủ
        thiết bị (cần ít nhất 2 điện thoại/tài khoản thật để tự xác nhận).
        Không phải BLOCKED (không cần ai gỡ), chỉ tạm hoãn theo quyết định
        chủ dự án, sẽ làm khi có đủ thiết bị.
    -   Đã kiểm tra được **luồng đầy đủ bằng 2 tài khoản thật** (tạo Couple
        → tạo mã mời → tài khoản khác tham gia → cả 2 bên đều đúng trạng
        thái 2/2 thành viên) — tự động hoá qua trình duyệt (Expo Web +
        Playwright), không phải qua 2 thiết bị di động vật lý. Theo đúng
        quy tắc CLAUDE.md mục 11 (không nói "đã chạy trên thiết bị thật"
        nếu chưa chạy thật), task này KHÔNG được tính là hoàn thành chỉ vì
        kết quả tự động — cần chủ dự án tự xác nhận khi có đủ thiết bị.
    -   **Lưu ý dữ liệu thử nghiệm**: Trong lúc test M2-005/006/007, đã
        thật sự tạo 1 Couple tên **"TEST - Playwright E2E"** trong project
        Supabase thật, với 2 thành viên là 2 tài khoản test
        `ourdate-test-a-...@mailinator.com` và `ourdate-test-b-...@mailinator.com`
        (không phải tài khoản thật của chủ dự án). Đây là dữ liệu test vô
        hại, không ảnh hưởng tài khoản thật, nhưng chủ dự án có thể xoá nếu
        muốn qua Supabase Table Editor (bảng `couples`, `couple_members`,
        `couple_invitations`, `profiles`, và 2 user trong Authentication) —
        Claude không tự xoá vì đây là thao tác xoá dữ liệu cần sự đồng ý rõ
        ràng theo CLAUDE.md mục 10.

Với mỗi task, Claude ghi thêm: mục tiêu, ngày hoàn thành, file thay đổi,
lệnh kiểm tra, kết quả và ghi chú.

### M3 --- Địa chỉ và sở thích

-   [x] **M3-001 --- Thiết kế model private places**
    -   Bắt đầu: 2026-11-17. Hoàn thành: 2026-11-18.
    -   Trước khi làm, đã hỏi chủ dự án về BUG-002 (mã hoá địa chỉ) qua
        AskUserQuestion — chủ dự án chọn **"Chỉ dùng RLS"** (không mã hoá
        tầng ứng dụng ở giai đoạn này). Xem mục 12 "Quyết định kỹ thuật".
    -   Đã làm: Tạo bảng `private_places` (owner-only, cột `user_id`,
        KHÔNG có `couple_id` — người yêu không đọc được dù đã cùng Couple,
        theo `docs/DATABASE_SCHEMA.md` mục 3.7/5, chi tiết hơn
        `OUR_DATE_BLUEPRINT.md` mục 7.5). RLS: chỉ chủ sở hữu CRUD. Cột
        `latitude`/`longitude` để trống (chưa geocode thật, chưa tích hợp
        Places/Routes API ở M4/M5) — không tự bịa toạ độ.
    -   Kiểm tra thật (2026-11-18, qua REST API trực tiếp với Supabase
        thật, tài khoản test): `INSERT private_places` → **HTTP 201**;
        tài khoản chủ sở hữu tự đọc lại → **HTTP 200, có dữ liệu**.
    -   File: `supabase/migrations/20261117000002_private_places_and_preferences.sql`.
-   [x] **M3-002 --- Màn hình nhập/chỉnh sửa địa chỉ**
    -   Hoàn thành: 2026-11-18.
    -   Đã làm: `src/app/private-places.tsx` — danh sách địa chỉ, thêm/sửa/xoá
        (nhập tay, chưa có chọn điểm trên bản đồ vì M5 chưa tới). Thêm liên
        kết từ Settings.
    -   File: `src/app/private-places.tsx`, `src/app/settings.tsx`.
-   [x] **M3-003 --- Lưu điểm nhà/điểm đón an toàn**
    -   Hoàn thành: 2026-11-18.
    -   Đã làm: `PreferencesProvider` (CRUD `private_places` qua Supabase,
        RLS bảo vệ). Planner (`(tabs)/planner.tsx`) đọc danh sách này để
        làm lựa chọn "Điểm bắt đầu" thay cho dữ liệu giả trước đây.
    -   File: `src/features/preferences/PreferencesProvider.tsx`,
        `src/app/(tabs)/planner.tsx`.
-   [x] **M3-004 --- Cấu hình phương tiện**
    -   Hoàn thành: 2026-11-18.
    -   Đã làm: Bảng `couple_preferences.default_transport_mode`
        (`DRIVE/TWO_WHEELER/WALK/TRANSIT` — xem BUG-006 ở mục 10). Màn hình
        `src/app/preferences.tsx` cho chọn, Planner đọc giá trị này làm mặc
        định khi mở form.
    -   Kiểm tra thật: `UPSERT couple_preferences` (mode `DRIVE`) →
        **HTTP 201**.
-   [x] **M3-005 --- Cấu hình bán kính khám phá**
    -   Hoàn thành: 2026-11-18.
    -   Đã làm: Cột `default_radius_m` (lưu mét — xem BUG-005 ở mục 10),
        UI nhập/hiển thị bằng km, đổi đơn vị ở tầng `PreferencesProvider`.
    -   Kiểm tra thật: lưu `20000` mét (= 20km) → đọc lại đúng giá trị.
-   [x] **M3-006 --- Cấu hình ngân sách mặc định**
    -   Hoàn thành: 2026-11-18.
    -   Đã làm: Cột `default_budget_vnd` (nullable — "không giới hạn" khi
        để trống), UI nhập ở `preferences.tsx`, Planner đọc làm mặc định.
    -   Kiểm tra thật: lưu `1.000.000`đ → upsert thành công.
-   [x] **M3-007 --- Cấu hình sở thích và điều cần tránh**
    -   Hoàn thành: 2026-11-18.
    -   Đã làm: Cột `interests` (jsonb, dùng chung danh sách
        `interestOptions` đã có ở Planner) và `avoid_preferences` (jsonb —
        thêm mới, xem BUG-007 ở mục 10), nhập dạng tag cách nhau bằng dấu
        phẩy ở `preferences.tsx`.
    -   Kiểm tra đã chạy cho cả M3-001..007: `npx expo lint`,
        `npx tsc --noEmit`, `npm test` (13/13 PASS, thêm 2 smoke test cho
        `private-places.tsx`/`preferences.tsx`) — tất cả PASS. Chủ dự án
        đã chạy migration `20261117000002_private_places_and_preferences.sql`
        qua SQL Editor (2026-11-18).
    -   File: cùng migration ở M3-001, `src/app/preferences.tsx`.
-   [x] **M3-008 --- Kiểm tra quyền riêng tư địa chỉ**
    -   Hoàn thành: 2026-11-18.
    -   Kiểm tra thật (script Node gọi thẳng REST API Supabase, không qua
        UI — tránh phụ thuộc vào việc chạy app thật): tạo tài khoản test
        thứ 3 (hoàn toàn không liên quan đến Couple của tài khoản A), thử
        đọc trực tiếp `private_places` và `couple_preferences` của tài
        khoản A → **cả hai đều trả về 0 dòng (HTTP 200, mảng rỗng)** — RLS
        chặn đúng, kể cả khi dùng `user_id` của A truyền thẳng vào query
        (không phải lỗi 403 bị từ chối, mà RLS lọc sạch kết quả — đúng
        hành vi Postgres RLS mong muốn).
    -   Ghi chú: tài khoản A hiện có 1 địa chỉ test
        ("Nhà tôi (TEST REST)") và 1 bản ghi `couple_preferences` test
        trong Supabase thật — vô hại, chủ dự án có thể xoá qua Table Editor
        nếu muốn.

### M4 --- Khám phá địa điểm

-   [x] **M4-001 --- Xác minh Places API và quota**
    -   Bắt đầu: 2026-11-18. Hoàn thành: 2026-11-18.
    -   Đổi nguồn dữ liệu sang OpenStreetMap/Nominatim (xem BUG-012 mục
        10) sau khi xác nhận Google Places không khả thi (chủ dự án không
        có thẻ thanh toán). Đã test thật: gọi Nominatim thành công
        (HTTP 200), trả về địa điểm thật tại Hà Nội (tên, địa chỉ, toạ
        độ chính xác — đã đối chiếu thủ công). Không có "quota" cần xác
        minh vì Nominatim không cần key, chỉ cần tuân thủ chính sách dùng
        nhẹ (tối đa 1 request/giây, có User-Agent rõ ràng).
-   [x] **M4-002 --- Tạo server-side search endpoint**
    -   Hoàn thành: 2026-11-18.
    -   **Đã thử Edge Function trước, KHÔNG dùng được, đã đổi hướng**: Viết
        `supabase/functions/places-search/index.ts` (Deno) validate input,
        gọi Nominatim, có cache đơn giản. Chủ dự án deploy thành công qua
        Supabase Dashboard, nhưng khi gọi thật: **Nominatim trả về HTTP 403
        khi request đến từ hạ tầng server của Supabase** (chặn IP
        cloud/datacenter theo chính sách chống lạm dụng) — trong khi cùng
        request đó chạy bình thường (HTTP 200) từ máy khác. Đây là lỗi hạ
        tầng thật, chỉ phát hiện được khi deploy và gọi thật, không thấy
        được qua test logic đơn thuần.
    -   **Đã sửa**: Chuyển hẳn sang gọi Nominatim **trực tiếp từ app**
        (không qua server) — an toàn vì Nominatim không cần API key bí mật
        (khác Google, lý do duy nhất ban đầu cần qua server là giấu key
        trả phí). Điện thoại dùng IP mạng thường (Wi-Fi/di động), không bị
        Nominatim chặn như IP server. Đã xoá `supabase/functions/`
        (không còn dùng), revert `tsconfig.json`.
    -   Kiểm tra đã chạy: test logic với dữ liệu Nominatim thật — nhiều
        lượt tìm kiếm thành công (HTTP 200) từ cách gọi trực tiếp kiểu
        client. Phát hiện + sửa 1 lỗi thật khác (tên địa điểm rỗng không
        fallback đúng sang địa chỉ khi tag `name` là chuỗi rỗng thay vì
        `undefined`).
    -   File: `src/features/places/placesSearch.ts` (logic nằm hẳn ở
        client, không còn Edge Function).
-   [x] **M4-003 --- Chuẩn hóa dữ liệu địa điểm**
    -   Hoàn thành: 2026-11-18.
    -   Response chuẩn hoá theo `docs/API_INTEGRATION_SPEC.md` mục 6 (đã
        ghi chú cập nhật nguồn dữ liệu ở đầu mục đó): `provider`,
        `place_id`, `name`, `formatted_address`, `location`,
        `opening_hours`, `phone` (2 trường thêm so với bản gốc, có thật
        từ OSM khi địa điểm có khai báo). `rating`/`user_ratings_total`/
        `price_level`/`business_status` luôn `null` — KHÔNG bịa, vì OSM
        không có các trường này.
-   [x] **M4-004 --- UI tìm kiếm và danh sách kết quả**
    -   Bắt đầu: 2026-11-18. Hoàn thành: 2026-11-18.
    -   Đã làm: `src/features/places/placesSearch.ts` (gọi Nominatim trực
        tiếp từ app, dịch lỗi sang tiếng Việt), `src/features/places/useCurrentLocation.ts`
        (xin quyền vị trí qua `expo-location`, xử lý từ chối quyền). Viết
        lại `src/app/(tabs)/explore.tsx`: ô tìm kiếm debounce 600ms, danh
        sách kết quả thật, không còn dữ liệu mẫu.
    -   **Kiểm tra thật trên thiết bị Android của chủ dự án (2026-11-18,
        qua Expo Go)**: xin quyền vị trí thành công, chọn danh mục "Café"
        → hiện đúng 4+ quán cà phê thật gần Hà Nội (AHA Cafe, Trang Cafe,
        Cafe 15, Cafe Năng...), có tên + địa chỉ đầy đủ, đúng dữ liệu thật
        từ OpenStreetMap — chủ dự án xác nhận bằng ảnh chụp màn hình thật.
    -   File: `src/features/places/placesSearch.ts`,
        `src/features/places/useCurrentLocation.ts`,
        `src/app/(tabs)/explore.tsx`, `app.json` (thêm plugin
        `expo-location` với thông báo xin quyền tiếng Việt).
-   [x] **M4-005 --- Bộ lọc danh mục và bán kính**
    -   Hoàn thành: 2026-11-18.
    -   Đã làm: 4 danh mục (Café/Nhà hàng/Chụp ảnh/Vui chơi) map sang từ
        khoá tìm kiếm tiếng Anh khớp tag OSM tốt hơn (quyết định kỹ thuật
        nhỏ, xem mục 12); bán kính lấy từ `couple_preferences` (M3) làm
        mặc định. Đã kiểm tra thật: lọc theo danh mục "Café" hoạt động
        đúng trên thiết bị thật (xem M4-004). Chưa có UI chỉnh bán kính
        riêng cho từng lần tìm (dùng mặc định từ Cài đặt) — có thể bổ
        sung sau nếu cần.
-   [x] **M4-006 --- Chi tiết địa điểm**
    -   Hoàn thành: 2026-11-26.
    -   Đã làm: `src/app/place-detail.tsx` — bấm vào 1 kết quả ở tab Khám
        phá mở màn chi tiết: địa chỉ đầy đủ, giờ mở cửa (hoặc "chưa có
        thông tin" nếu OSM thiếu — không bịa), số điện thoại (bấm để gọi
        qua `Linking`), nút lưu/bỏ yêu thích, nút "Mở trong Google Maps"
        (dùng link chuẩn `google.com/maps/search`, không cần API key).
        Không có ảnh vì OpenStreetMap không cung cấp ảnh địa điểm (khác
        Google Places) — không bịa ảnh giả.
    -   Kiểm tra đã chạy: lint/typecheck/test PASS (14/14, thêm 1 smoke
        test). Dữ liệu truyền qua route param (JSON), không cần gọi lại
        API khi mở chi tiết — tiết kiệm request.
    -   File: `src/app/place-detail.tsx`, `src/app/_layout.tsx`,
        `src/app/(tabs)/explore.tsx`.
-   [x] **M4-007 --- Loading/error/empty/retry**
    -   Đã làm: trạng thái loading (xin quyền vị trí + đang tìm), lỗi
        (từ chối quyền vị trí / lỗi tìm kiếm, đều có nút "Thử lại"), rỗng
        (chưa nhập gì / không có kết quả) — dùng component `Loading`/
        `ErrorState`/`EmptyState` có sẵn.
-   [x] **M4-008 --- Cache và giới hạn request**
    -   Hoàn thành: 2026-11-18 (sau khi đổi sang gọi client-direct, xem
        M4-002). Cache đơn giản trong bộ nhớ ở `placesSearch.ts` (TTL 5
        phút, theo từ-khoá + toạ độ làm tròn ~100m + bán kính). Debounce
        600ms ở client giảm số lần gọi khi gõ/chuyển danh mục. Không có
        giới hạn phía server theo user/IP (không còn server riêng — gọi
        thẳng Nominatim) — chấp nhận được với quy mô 2 người dùng.
-   [x] **M4-009 --- Lưu địa điểm yêu thích**
    -   Hoàn thành: 2026-11-18.
    -   Đã làm: Bảng `saved_places` (theo `docs/DATABASE_SCHEMA.md` mục
        3.8, có thêm 4 cột snapshot `name`/`formatted_address`/
        `latitude`/`longitude` để hiển thị danh sách mà không cần gọi lại
        Nominatim cho từng mục — tránh vi phạm chính sách dùng nhẹ của
        họ). RLS: thành viên Couple được đọc/thêm/xoá. Nút tim trên mỗi
        kết quả giờ lưu/bỏ lưu thật, không còn "Sắp ra mắt".
    -   Kiểm tra đã chạy: lint/typecheck/test PASS (13/13). **Đã kiểm tra
        thật với Supabase thật (2026-11-26)** sau khi chủ dự án chạy
        migration — test trực tiếp qua REST API: `INSERT` → **HTTP 201**;
        tự đọc lại → **HTTP 200, có dữ liệu**; thêm trùng
        (couple_id+provider+provider_place_id) → **HTTP 409** (ràng buộc
        unique chặn đúng); tài khoản thứ 3 không liên quan đọc địa điểm
        yêu thích của Couple khác → **0 dòng, RLS chặn đúng**; xoá (bỏ
        lưu) → **HTTP 204**. Tất cả đúng kỳ vọng.
    -   File: `supabase/migrations/20261118000001_saved_places.sql`,
        `src/features/places/savedPlaces.ts`, `src/app/(tabs)/explore.tsx`.

### M5 --- Bản đồ và thời gian di chuyển

-   [x] **M5-001 --- Chọn thư viện bản đồ tương thích Expo**
    -   Bắt đầu: 2026-11-26. Hoàn thành: 2026-11-26.
    -   Trước khi làm, đã hỏi chủ dự án qua AskUserQuestion: `react-native-maps`
        (lựa chọn phổ biến nhất) trên Android bắt buộc Google Maps SDK —
        gặp lại đúng vấn đề billing của BUG-012 (Google Maps Platform cần
        thẻ thanh toán ở cấp project, không chỉ riêng API). Chủ dự án
        chọn **WebView + Leaflet.js** để giữ được Expo Go (không cần
        custom dev client như phương án MapLibre).
    -   File: `src/components/map/LeafletMap.tsx`.
-   [x] **M5-002 --- Hiển thị bản đồ và marker**
    -   Hoàn thành: 2026-11-26.
    -   Đã làm: Component `LeafletMap` (WebView chứa HTML nhúng
        Leaflet.js qua CDN + tile OpenStreetMap công khai), nhận danh
        sách marker, hiển thị trong màn chi tiết địa điểm
        (`place-detail.tsx`). Ghi chú: tile OSM công khai chỉ phù hợp
        mức dùng rất nhẹ (2 người dùng) — nếu mở rộng quy mô cần đổi
        sang nhà cung cấp tile thương mại có gói miễn phí.
    -   Kiểm tra đã chạy: lint/typecheck/test PASS (14/14, thêm mock
        `react-native-webview` vào `jest.setup.js`). **Đã kiểm tra trên
        thiết bị thật (2026-11-26)** — chủ dự án tự mở 1 địa điểm ở tab
        Khám phá, xác nhận bản đồ OpenStreetMap hiển thị đúng. M5-001/002
        chuyển DONE hoàn toàn.
-   [x] **M5-003 --- Xác minh khả năng hỗ trợ phương tiện của Routes
    API**
    -   Hoàn thành: 2026-11-26.
    -   Trước khi làm: không dùng Google Routes API (BUG-012, cần thẻ
        thanh toán). Nghiên cứu OSRM (`router.project-osrm.org`) — máy
        chủ demo công khai, miễn phí, không cần key. Gọi thử thật bằng
        curl với toạ độ Hà Nội thật, 3 lần với profile `driving`,
        `walking`, `cycling` — phát hiện **cả 3 trả về y hệt
        `distance`/`duration`** (máy chủ demo không thực sự tính tuyến
        riêng cho từng phương tiện, chỉ tính ô tô).
    -   Đã hỏi chủ dự án qua AskUserQuestion: "Dùng ước tính có ghi chú
        rõ" (khuyến nghị) vs "Chỉ hỗ trợ ô tô". Chủ dự án chọn **dùng
        ước tính có ghi chú rõ**.
-   [-] **M5-004 --- Tạo server-side route endpoint**
    -   DEFERRED (không còn áp dụng): cùng lý do với Nominatim (M4) —
        OSRM không cần API key bí mật nên không bắt buộc phải giấu sau
        server. Gọi **trực tiếp từ app** (`src/features/routes/computeRoute.ts`),
        không qua Supabase Edge Function. Xem `docs/API_INTEGRATION_SPEC.md`
        mục 7.
-   [x] **M5-005 --- Hiển thị khoảng cách và thời gian**
    -   Hoàn thành: 2026-11-26.
    -   File: `src/features/routes/computeRoute.ts` (hàm `computeRoute`,
        gọi OSRM thật, có validate toạ độ + giới hạn khoảng cách tối đa
        100km cho một buổi hẹn hò), nối vào `src/app/place-detail.tsx`
        (thẻ "Khoảng cách từ vị trí của bạn", dùng `useCurrentLocation`
        cùng `usePreferences().transportMode`).
    -   Xử lý theo phương tiện: `DRIVE` số liệu thật (`isEstimate:
        false`); `TWO_WHEELER`/`WALK` ước tính có `note` giải thích rõ;
        `TRANSIT` báo lỗi rõ ràng, không bịa số liệu.
    -   UI có đủ trạng thái: đang xác định vị trí, từ chối quyền vị trí
        (có nút "Thử lại"), đang tính khoảng cách, lỗi, và kết quả.
    -   Kiểm tra đã chạy: script Node độc lập gọi OSRM thật cho cả 4
        phương tiện + 2 trường hợp lỗi (toạ độ không hợp lệ, quá xa) —
        tất cả đúng như kỳ vọng. `npx tsc --noEmit` PASS, `npx expo
        lint` PASS (0 lỗi), `npm test` PASS (14/14).
    -   **Kiểm tra thật trên thiết bị (2026-11-26)**: chủ dự án mở app
        thật, báo khoảng cách/thời gian hiển thị đúng nhưng "hơi lâu".
        Xác định nguyên nhân (BUG-015): `useCurrentLocation()` xin GPS
        lại từ đầu mỗi lần mở màn hình mới, dù Khám phá vừa lấy xong vài
        giây trước. Đã sửa bằng `CurrentLocationProvider` dùng chung một
        lần cho cả phiên — xem mục 10 BUG-015.
    -   **Xác nhận lại sau khi sửa (2026-11-26)**: chủ dự án mở lại app
        thật, xác nhận hiển thị nhanh hơn ("được rồi"). M5-005 và BUG-015
        đóng hoàn toàn.
-   [-] **M5-006 --- Hiển thị tuyến đường/chặng**
    -   DEFERRED: mới hiển thị khoảng cách + thời gian dạng chữ, chưa vẽ
        đường đi (polyline) lên bản đồ `LeafletMap`. Không nằm trong
        phạm vi tối thiểu cần để có số liệu thật; có thể làm sau nếu chủ
        dự án muốn.
-   [x] **M5-007 --- Fallback khi API không hỗ trợ hoặc lỗi**
    -   Hoàn thành: 2026-11-26 (làm chung với M5-005).
    -   Mất kết nối/máy chủ lỗi: thông báo "Nguồn dữ liệu tuyến đường
        đang gặp sự cố, vui lòng thử lại sau." Không tìm được tuyến:
        thông báo riêng. `TRANSIT`: thông báo rõ "Chưa hỗ trợ... Hãy thử
        Ô tô hoặc Xe máy", không âm thầm đổi phương tiện hay bịa số
        liệu.
-   [x] **M5-008 --- Nút mở Google Maps**
    -   Hoàn thành: 2026-11-26 (thực ra đã làm từ M4-006, nay ghi nhận
        lại đúng chỗ theo spec M5). Nút "Mở trong Google Maps" ở
        `place-detail.tsx` dùng link chuẩn `google.com/maps/search`,
        không cần API key, mở app Google Maps thật hoặc trình duyệt nếu
        chưa cài.
-   [x] **M5-009 --- Cache route phù hợp và kiểm soát quota**
    -   Hoàn thành: 2026-11-26 (làm chung với M5-005).
    -   Cache trong bộ nhớ (TTL 10 phút), khoá theo toạ độ làm tròn
        3 chữ số thập phân + phương tiện di chuyển — tránh gọi lặp lại
        máy chủ demo OSRM (chỉ dành cho test nhẹ) khi người dùng mở lại
        cùng một địa điểm.

### M6 --- Planner logic và AI

-   [x] **M6-001 --- Xây dựng form Planner và validation**
    -   Hoàn thành: 2026-11-27.
    -   `src/app/(tabs)/planner.tsx` viết lại: điểm bắt đầu chọn theo ID
        (không còn theo nhãn, tránh trùng tên), thêm lựa chọn "Vị trí hiện
        tại" (dùng `useCurrentLocation`, trước đây là ô "Tự chọn điểm
        khác" không có hành động thật). Thêm ô "Địa chỉ đón người yêu"
        hiện khi bật "Đón người yêu trước". Validate: giờ bắt đầu/kết
        thúc không rỗng, có ít nhất 1 sở thích, có địa chỉ đón nếu bật
        tuỳ chọn đón người yêu — báo lỗi tiếng Việt rõ ràng dưới nút tạo.
    -   **Sửa lỗi thật trên thiết bị (BUG-017, 2026-11-27)**: chọn "Vị trí
        hiện tại" dù đã cấp quyền vẫn báo không lấy được vị trí (GPS yếu
        trong nhà). Thêm fallback `getLastKnownPositionAsync` (vị trí đã
        biết gần nhất, vẫn là dữ liệu thật) + nút "Thử lấy vị trí lại"
        ngay trong form. **Chưa xác nhận lại trên thiết bị thật.**
-   [x] **M6-002 --- Xây dựng deterministic planner không cần AI**
    -   Hoàn thành: 2026-11-27.
    -   File: `src/features/planner/generateItinerary.ts` — theo đúng
        OUR_DATE_BLUEPRINT.md mục 5.5: "Nếu AI API chưa được cấu hình,
        vẫn phải có planner cơ bản dựa trên rule/heuristic". Không gọi
        AI; dùng lại nguyên `searchPlaces` (Nominatim, M4) và
        `computeRoute` (OSRM, M5) — không lặp lại logic.
    -   Kiểm tra: script Node độc lập gọi thẳng Nominatim + OSRM thật với
        toạ độ Hà Nội — sinh được lịch trình 4 điểm hợp lệ trong khung giờ
        14:00–20:00 (cafe/nhà hàng xen kẽ, giờ đến/đi đúng, kết thúc
        19:33, không vượt 20:00); với khung giờ hẹp 14:00–14:30 đúng như
        kỳ vọng trả về 0 điểm (không đủ thời gian, không bịa lịch trình
        giả để lấp đầy).
-   [x] **M6-003 --- Lọc candidate places**
    -   Hoàn thành: 2026-11-27 (làm chung với M6-002).
    -   Tìm theo từng sở thích đã chọn (tối đa 4, theo CLAUDE.md mục 9 về
        giới hạn candidate/request), gộp và loại trùng theo `placeId`,
        loại theo "điều cần tránh" (`couple_preferences.avoid_preferences`
        từ M3) bằng so khớp chuỗi đơn giản trên tên/địa chỉ — ghi rõ
        trong code đây là lọc tốt-nhất-có-thể, không đảm bảo loại hết mọi
        trường hợp (không chuẩn hoá dấu tiếng Việt).
-   [x] **M6-004 --- Tính thời gian giữa các điểm**
    -   Hoàn thành: 2026-11-27 (làm chung với M6-002). Dùng lại
        `computeRoute` (OSRM) nguyên bản — không tính riêng lần nữa.
-   [x] **M6-005 --- Sắp xếp lịch trình theo thời gian và ngân sách**
    -   Hoàn thành một phần: 2026-11-27.
    -   Đã làm: heuristic nearest-neighbor (chọn ứng viên gần nhất theo
        đường chim bay trước để không tốn gọi API, chỉ gọi OSRM thật cho
        ứng viên đã chọn), loại bỏ điểm khiến lịch trình vượt giờ kết
        thúc đã chọn (đúng blueprint mục 5.4 bước 10).
    -   **Chưa làm theo ngân sách**: OpenStreetMap không có dữ liệu
        giá/rating cho hầu hết địa điểm (đã ghi nhận từ M4) — không bịa
        giá để lọc/ước tính chi phí. `budgetVnd` người dùng nhập chỉ hiển
        thị lại cho tham khảo, chưa dùng trong thuật toán. Nếu muốn ước
        tính ngân sách thật, cần nguồn dữ liệu giá khác (chưa có).
-   [x] **M6-006 --- Xử lý quy tắc đón người yêu trước**
    -   Hoàn thành: 2026-11-27.
    -   **Vấn đề phát hiện khi làm**: blueprint mục 5.2 yêu cầu lấy "địa
        chỉ người yêu" khi bật `pickupPartnerFirst`, nhưng `private_places`
        được thiết kế owner-only từ M3 (BUG-011) — người yêu không đọc
        được địa chỉ của nhau dù cùng Couple, đúng chủ đích bảo vệ riêng
        tư. Không âm thầm phá vỡ thiết kế riêng tư này (CLAUDE.md mục 8).
    -   **Giải pháp đã chọn** (không cần đổi schema, không cần hỏi lại
        vì không ảnh hưởng tới dữ liệu đã lưu/quyền riêng tư của ai):
        người tạo lịch trình tự nhập địa chỉ đón ngay trong form Planner
        (ô "Địa chỉ đón người yêu", chỉ dùng cho một lần tạo lịch trình,
        KHÔNG lưu vào `private_places` hay bất kỳ bảng nào) — về bản chất
        giống việc họ tự gõ địa chỉ riêng của mình ở M3, không phải đọc
        dữ liệu của người yêu. Có ghi chú rõ trong UI để người dùng hiểu.
-   [ ] **M6-007 --- Cấu hình AI provider ở backend**
    -   Cần chủ dự án xác nhận chọn provider AI trước khi bắt đầu (có
        thể phát sinh chi phí — CLAUDE.md mục 8, 9).
-   [ ] **M6-008 --- Tạo prompt AI từ dữ liệu địa điểm đã xác minh**
-   [ ] **M6-009 --- Validate output AI, không cho phép bịa place ID**
-   [x] **M6-010 --- Hiển thị timeline và tổng kết**
    -   Hoàn thành: 2026-11-27.
    -   `src/app/itinerary-result.tsx` viết lại hoàn toàn: không còn dùng
        `mockItineraryStops`/`mockItineraryTotals` — hiển thị timeline
        thật từ `GeneratedItinerary` (tên địa điểm thật, giờ đến/đi tính
        thật, thời gian/khoảng cách di chuyển thật hoặc ước tính có ghi
        chú rõ). Bỏ ảnh demo giả (OSM không có ảnh địa điểm) — thay bằng
        icon. Bỏ chi phí demo giả (không có dữ liệu giá thật) — thay bằng
        ghi chú trung thực "Chưa có dữ liệu giá...". Khi chưa có lịch
        trình nào (chưa tạo lần nào), hiện `EmptyState` trung thực thay vì
        dữ liệu mẫu.
    -   Kiểm tra: `npx tsc --noEmit`/`npx expo lint`/`npm test` đều PASS
        (14/14, cập nhật 2 smoke test theo hành vi mới).
-   [x] **M6-011 --- Cho phép thay/thêm/xóa/sắp xếp điểm**
    -   Hoàn thành: 2026-11-27.
    -   **Xoá chặng**: bấm nút xoá ở một chặng, hệ thống tính lại thật
        (gọi lại OSRM) tuyến + giờ đến/đi cho mọi chặng phía sau, không
        chỉ cộng/trừ ước lượng. Chặn xoá nếu sẽ còn 0 điểm hoạt động, và
        không cho xoá chặng "đón người yêu".
    -   **Thêm chặng**: nút "+ Thêm chặng" tìm thêm địa điểm thật gần
        chặng cuối (cùng sở thích/bán kính/điều cần tránh đã chọn ban
        đầu, loại các địa điểm đã có trong lịch trình), hiện danh sách để
        chọn; chọn xong tính tuyến thật (OSRM) nối vào cuối lịch trình.
    -   **Sắp xếp lại**: nút lên/xuống đổi chỗ 2 chặng liền kề (không áp
        dụng cho chặng "đón người yêu" — luôn giữ cố định ở đầu), tính
        lại thật tuyến + giờ cho mọi chặng từ vị trí đổi chỗ trở đi (dùng
        lại đúng hàm tính lại của "xoá chặng" — không lặp logic).
    -   Sau bất kỳ thao tác chỉnh sửa nào, nếu giờ kết thúc mới muộn hơn
        giờ người dùng đã chọn ban đầu, hiện cảnh báo rõ ràng (không âm
        thầm chấp nhận mà không báo).
    -   Kiểm tra: 2 script Node độc lập gọi OSRM/Nominatim thật — tính lại
        đúng khi xoá chặng giữa/đầu, và tìm thêm địa điểm thật gần một
        điểm cho trước (loại trùng + sắp theo khoảng cách đúng). Logic
        sắp xếp lại dùng chung hàm tính lại đã kiểm chứng ở "xoá chặng"
        (chỉ thêm bước đổi chỗ mảng, đã rà tay 2 trường hợp — đổi lên/đổi
        xuống — đều tính đúng điểm bắt đầu lại từ vị trí phù hợp).
        `tsc --noEmit`/`expo lint`/`npm test` đều PASS (14/14).
    -   **Chưa kiểm tra trên thiết bị thật.**
-   [x] **M6-012 --- Lưu draft và itinerary**
    -   Hoàn thành: 2026-11-27.
    -   File: `supabase/migrations/20261127000001_date_plans.sql` (bảng
        `date_plans`/`itinerary_stops` theo `docs/DATABASE_SCHEMA.md` mục
        3.9/3.10, hàm `save_date_plan` ghi nguyên tử plan + toàn bộ
        stops), `src/features/planner/savedItineraries.ts`, nối vào nút
        "Lưu lịch trình" ở `itinerary-result.tsx`.
    -   Lưu ý riêng tư: chặng "đón người yêu" (BUG-016) luôn lưu địa chỉ
        rỗng — không lưu địa chỉ nhà riêng vào plan dùng chung, đúng yêu
        cầu `docs/DATABASE_SCHEMA.md` mục 3.9.
    -   Chưa dùng ngân sách để ước tính `estimated_total_vnd` (luôn
        `null`) — cùng lý do M6-005, OSM không có dữ liệu giá.
    -   Kiểm tra: `tsc --noEmit`/`expo lint`/`npm test` đều PASS (14/14).
    -   **Kiểm tra thật với Supabase (2026-11-27)**: chủ dự án chạy
        migration qua SQL Editor; Claude test trực tiếp qua REST API (tài
        khoản test có sẵn) — RPC `save_date_plan` với 1 chặng "đón người
        yêu" + 2 chặng hoạt động → **HTTP 200**, trả đúng `id`; tự đọc lại
        `date_plans` → **HTTP 200, đúng dữ liệu** (tiêu đề, trạng thái
        `draft`, phương tiện, ngân sách); tự đọc lại `itinerary_stops` →
        **HTTP 200, đúng 3 dòng, đúng thứ tự 1/2/3**; **chặng "đón người
        yêu" lưu `place_address_snapshot` là NULL đúng như thiết kế**
        (không lộ địa chỉ riêng tư); gọi RPC với `couple_id` không phải
        của mình → **HTTP 400 `not_couple_member`** (chặn đúng); tài khoản
        thứ 3 không liên quan đọc `date_plans`/`itinerary_stops` của
        Couple A → **0 dòng cả hai bảng** (RLS chặn đúng); tài khoản thứ 3
        gọi RPC để ghi vào Couple A → **HTTP 400 `not_couple_member`**
        (chặn đúng). M6-012 xác nhận DONE hoàn toàn. (Dữ liệu test còn lại
        trong Supabase, vô hại — chưa có policy xoá `date_plans` nên
        Claude không tự xoá được; chủ dự án có thể xoá qua Table Editor
        nếu muốn.)

### M7 --- Đồng bộ và lịch sử

-   [x] **M7-001 --- Đồng bộ dữ liệu lịch trình**
    -   Hoàn thành: 2026-11-27. Dữ liệu dùng chung qua Supabase + RLS (cả
        hai đọc cùng dữ liệu) — nay có thêm cập nhật tức thời không cần
        tải lại thủ công, xem M7-002.
-   [x] **M7-002 --- Realtime subscription**
    -   Hoàn thành: 2026-11-27 (quay lại làm sau khi tạm DEFERRED
        2026-11-27 để ưu tiên M8 — chủ dự án yêu cầu "làm tiếp tính năng
        bị thiếu" sau khi M8-009 xong).
    -   Thay đổi: migration mới
        `supabase/migrations/20261127000003_date_plans_realtime.sql`
        (bật `date_plans`/`itinerary_stops` vào publication
        `supabase_realtime` — không cần policy/grant mới, RLS select sẵn
        có tự áp dụng cho Realtime theo tài liệu Supabase hiện hành:
        "Postgres Changes authorizes every event against each
        subscriber"); `src/features/planner/datePlans.ts` thêm
        `subscribeToDatePlanList`/`subscribeToDatePlanDetail` (có
        debounce 400ms tránh gọi lại nhiều lần liên tiếp khi 1 lần lưu
        tạo ra nhiều sự kiện insert); nối vào `dates.tsx` và
        `date-plan-detail.tsx` (subscribe khi có `couple`/`id`, tự
        huỷ kênh khi rời màn hình).
    -   Chủ dự án đã chạy migration `20261127000003_date_plans_realtime.sql`
        qua Supabase SQL Editor (2026-11-27, việc U-013 hoàn thành).
    -   **Đã kiểm tra thật ở tầng dữ liệu** (script Node, không chỉ đọc
        code): đăng nhập tài khoản test thật, tạo 1 lịch trình thử, mở
        kênh Realtime, gọi RPC `update_date_plan_status` → nhận được sự
        kiện `UPDATE` qua kênh **dưới 1 giây** sau khi RPC chạy xong. Xác
        nhận publication + RLS hoạt động đúng như kỳ vọng.
    -   **Chưa xác minh qua giao diện thật trên 2 thiết bị** — tầng dữ
        liệu đã PASS, nhưng chưa tự mở app thật trên 2 máy để xem màn
        hình tự cập nhật (cần chủ dự án tự thử, xem M8-006).
    -   **Dữ liệu thử nghiệm cần xoá**: script tạo 1 lịch trình tên
        "Realtime verify test" (id `5c2664c6-f84c-4faa-b481-119456f24a66`,
        trạng thái `cancelled`) trong Couple thật của tài khoản test —
        đây KHÔNG phải dữ liệu của chủ dự án thật (chạy trên tài khoản
        test `ourdate-test-a-...@mailinator.com`) nên không ảnh hưởng dữ
        liệu cá nhân, nhưng cần dọn để Couple test luôn sạch cho các lần
        kiểm tra sau. Chạy SQL sau qua Supabase SQL Editor nếu muốn xoá:
        `delete from public.date_plans where id = '5c2664c6-f84c-4faa-b481-119456f24a66';`
        (xoá luôn chặng liên quan nhờ `on delete cascade`).
    -   Nếu kênh realtime mất kết nối, màn hình vẫn hoạt động bình
        thường (tải dữ liệu lúc mở màn hình, có nút "Thử lại" khi lỗi) —
        đúng yêu cầu blueprint "Nếu realtime không kết nối, vẫn có thể
        tải lại dữ liệu từ database".
-   [-] **M7-003 --- Xử lý xung đột cập nhật**
    -   Vẫn DEFERRED (xem lại 2026-11-27 sau khi thêm M7-007 ghi chú —
        vẫn chỉ là chỉnh sửa 1 trường tại một thời điểm, chưa phát sinh
        luồng nhiều trường đồng thời cần `version`). Giữ nguyên quyết
        định last-write-wins cho các RPC 1 trường (status, notes); cột
        `version` vẫn tăng mỗi lần ghi để dùng nếu sau này cần.
-   [x] **M7-004 --- Danh sách lịch hẹn**
    -   Hoàn thành: 2026-11-27.
    -   File: `src/features/planner/datePlans.ts` (`listDatePlans` — đọc
        `date_plans` thật kèm số chặng qua embed
        `itinerary_stops(count)` của PostgREST; `getDatePlanDetail` — đọc
        1 lịch trình + toàn bộ chặng). Chỉ đọc (select) — bảng không có
        policy ghi trực tiếp, mọi thay đổi vẫn qua RPC `save_date_plan`
        (M6-012).
    -   Viết lại `src/app/(tabs)/dates.tsx`: bỏ hoàn toàn
        `mockItineraries`, hiển thị lịch trình thật, chia theo "sắp
        tới"/"đã qua" dựa trên `starts_at` so với giờ hiện tại (tạm thời,
        chưa dùng trạng thái — xem M7-005), có loading/error/empty state
        thật (`Loading`/`ErrorState`/`EmptyState`).
    -   Thêm màn hình mới `src/app/date-plan-detail.tsx` (chỉ đọc — tên
        địa điểm/địa chỉ/giờ/thời gian di chuyển từng chặng từ dữ liệu đã
        lưu; chưa hỗ trợ chỉnh sửa/đổi trạng thái ở màn này), đăng ký
        route ở `_layout.tsx`.
    -   Nối thẻ "Kế hoạch sắp tới" ở Home (`(tabs)/index.tsx`) đọc lịch
        trình thật gần nhất thay vì `mockUpcomingItinerary`; xoá toàn bộ
        export mock lịch trình không còn dùng
        (`mockItineraries`/`mockUpcomingItinerary`/`mockItineraryStops`/
        `mockItineraryTotals`/`MockItinerary`/`MockItineraryStop`) khỏi
        `src/constants/mock-data.ts`.
    -   Kiểm tra: 2 script Node độc lập gọi thật REST API Supabase xác
        nhận đúng: query `itinerary_stops(count)` trả đúng số chặng; đọc
        chi tiết 1 lịch trình (dùng lại lịch trình test đã tạo ở M6-012)
        trả đúng toàn bộ 3 chặng theo thứ tự. `tsc --noEmit`/`expo
        lint`/`npm test` đều PASS (15/15, thêm 1 smoke test cho
        `date-plan-detail.tsx`). **Chưa kiểm tra trên thiết bị thật.**
-   [x] **M7-005 --- Trạng thái planned/completed/cancelled**
    -   Hoàn thành: 2026-11-27.
    -   Cột `status` (5 giá trị theo `docs/DATABASE_SCHEMA.md`:
        `draft/pending_confirmation/confirmed/completed/cancelled`) đã có
        từ migration M6-012 và hiển thị đúng nhãn tiếng Việt ở danh sách
        và chi tiết lịch trình.
    -   Thêm hành động đổi trạng thái thật: file
        `supabase/migrations/20261127000002_date_plan_status.sql` (RPC
        `update_date_plan_status`, security definer, kiểm tra thành viên
        Couple trước khi ghi — không mở policy update trực tiếp, giống
        mẫu `save_date_plan`). Nối 2 nút ở `date-plan-detail.tsx`: "Đánh
        dấu đã hoàn thành" và "Huỷ lịch trình" (có hộp thoại xác nhận
        trước khi huỷ) — chỉ hiện khi lịch trình chưa hoàn thành/huỷ.
    -   Đơn giản hoá có ghi chú rõ trong migration: chưa kiểm tra
        `version` (optimistic concurrency, M7-003) vì đổi trạng thái là
        thao tác 1 trường, last-write-wins chấp nhận được cho app 2
        người dùng.
    -   Kiểm tra: `tsc --noEmit`/`expo lint`/`npm test` đều PASS (15/15).
    -   **Kiểm tra thật với Supabase (2026-11-27)**: chủ dự án chạy
        migration qua SQL Editor; Claude test trực tiếp qua REST API —
        đổi trạng thái `draft` → `completed` → **HTTP 204**, tự đọc lại
        xác nhận đúng (`status: "completed"`, `version` tăng từ 1 lên
        2); gọi với trạng thái không hợp lệ → **HTTP 400
        `invalid_status`** (chặn đúng); gọi với `plan_id` không tồn tại →
        **HTTP 400 `plan_not_found`** (chặn đúng); tài khoản thứ 3 không
        liên quan thử đổi trạng thái lịch trình của Couple A → **HTTP
        400 `not_couple_member`**, xác nhận trạng thái không hề bị đổi.
        M7-005 và việc U-012 chuyển DONE hoàn toàn.
-   [x] **M7-006 --- Lịch sử buổi hẹn**
    -   Hoàn thành: 2026-11-27 (nâng cấp từ bản tối thiểu ở M7-004). Tab
        "Đã qua" ở `dates.tsx` nay gộp đúng 2 tiêu chí: trạng thái
        `completed`/`cancelled` (dù chưa tới giờ hẹn) **HOẶC** đã quá giờ
        bắt đầu — giải quyết đúng câu hỏi để ngỏ ở mục 12 ("khi M7-005 có
        hành động đổi trạng thái thật, cần xem lại có nên kết hợp cả hai
        tiêu chí hay không"). Áp dụng cùng logic cho thẻ "Kế hoạch sắp
        tới" ở Home (`index.tsx`) — không còn hiện lịch trình đã đánh dấu
        hoàn thành như thể vẫn sắp tới.
    -   Thêm xem trước ghi chú (1 dòng, có icon ♡) ngay trong thẻ danh
        sách nếu lịch trình đã có ghi chú (M7-007).
    -   Thay đổi: `src/features/planner/datePlans.ts` (`DatePlanSummary`
        thêm `notes`, `listDatePlans` select thêm cột `notes`);
        `dates.tsx`, `index.tsx`.
    -   **Chưa kiểm tra trên dữ liệu thật** — theo yêu cầu "code tiếp đi,
        test sau". Đã qua `tsc`/lint/test (13/13 PASS).
-   [x] **M7-007 --- Ghi chú sau buổi hẹn**
    -   Hoàn thành: 2026-11-27 (quay lại làm sau khi tạm DEFERRED —
        cùng đợt với M7-001/002, chủ dự án yêu cầu "code tiếp tính năng
        bị thiếu").
    -   Thiết kế: 1 trường `notes` tự do cho CẢ lịch trình (không gắn
        riêng từng chặng) — khớp `PRODUCT_SPEC.md` mục 6 ("ghi chú
        ngắn") và `UI_DESIGN_SPEC.md` (màn chi tiết buổi hẹn có trường
        "ghi chú"). Ghi qua RPC riêng `update_date_plan_notes` (cùng mẫu
        bảo mật với `update_date_plan_status`) — không mở policy update
        trực tiếp cho client; giới hạn 2000 ký tự; chuỗi rỗng tự lưu
        thành `NULL`. Không kiểm tra `version` (xem M7-003 — quyết định
        giữ nguyên last-write-wins cho thao tác 1 trường).
    -   Thay đổi: migration mới
        `supabase/migrations/20261127000004_date_plan_notes.sql` (thêm
        cột `date_plans.notes`, hàm `update_date_plan_notes`);
        `datePlans.ts` (`DatePlanDetail.notes`, `updateDatePlanNotes`);
        `date-plan-detail.tsx` (thẻ "Ghi chú" — xem/sửa/lưu/huỷ, không
        ghi đè bản nháp đang gõ dở nếu Realtime tự tải lại dữ liệu trong
        lúc đang chỉnh sửa — đúng yêu cầu blueprint "không âm thầm ghi đè
        thay đổi mới hơn").
    -   Kiểm tra: `tsc --noEmit`/`expo lint`/`npm test` đều PASS (13/13).
    -   Chủ dự án đã chạy migration `20261127000004_date_plan_notes.sql`
        qua Supabase SQL Editor (2026-11-27, việc U-014 hoàn thành).
    -   **Đã kiểm tra thật ở tầng dữ liệu** (script Node độc lập, tài
        khoản test thật, không dùng dữ liệu của chủ dự án): ghi ghi chú
        bình thường → đọc lại đúng nội dung + `version` tăng đúng; ghi
        chuỗi rỗng/khoảng trắng → tự lưu thành `NULL` đúng thiết kế; ghi
        chú quá 2000 ký tự → bị chặn đúng (`notes_too_long`); `plan_id`
        không tồn tại → bị chặn đúng (`plan_not_found`). **7/7 PASS**.
    -   **Chưa xác minh qua giao diện thật trên điện thoại** — tầng dữ
        liệu đã PASS, còn phần UI (gõ ghi chú, bấm Lưu, xem người yêu có
        thấy không) cần chủ dự án tự thử (xem M8-006).
    -   Lịch trình thử "Notes verify test" (id
        `6d7bb4e2-2cf5-4b6c-8a24-36840a4d51bf`) tạo trong Couple tài
        khoản test — không phải dữ liệu thật của chủ dự án, có thể xoá
        bằng `delete from public.date_plans where id = '6d7bb4e2-2cf5-4b6c-8a24-36840a4d51bf';`
        nếu muốn dọn dẹp, không bắt buộc.
-   [-] **M7-008 --- Kiểm thử mất mạng và kết nối lại**
    -   **DEFERRED 2026-11-27** (theo yêu cầu chủ dự án) — gộp vào phạm
        vi kiểm thử M8 nếu có thời gian.
-   [ ] **M7-009 --- Ảnh kỷ niệm (Memories: upload ảnh, timeline, album)**
    -   **Phát hiện khoảng trống khi rà soát lại 2026-11-27**: mục Change
        Log ngày 2026-11-11 đã ghi rõ "ảnh kỷ niệm (upload photo)... CHÍNH
        THỨC thuộc MVP" (mở rộng phạm vi M7), nhưng việc này chưa từng
        được tách thành task ID cụ thể trong milestone M7 — chỉ nằm trong
        Change Log, không nằm trong danh sách task chi tiết. Tab "Kỷ
        niệm" hiện vẫn hiện "Chưa khả dụng trong bản demo"
        (`src/app/(tabs)/memories.tsx`), đúng quy tắc không giả vờ có
        chức năng thật — nhưng tính năng thật CHƯA được xây.
    -   Phạm vi theo `docs/DATABASE_SCHEMA.md` mục 3.11/3.12: bảng
        `memories` + `memory_media`, Supabase Storage **private bucket**
        (không dùng public bucket cho ảnh riêng tư), RLS theo
        couple_member. Theo `docs/UI_DESIGN_SPEC.md`: 3 tab con
        (Timeline/Album/Địa điểm).
    -   **Cần xác nhận trước khi làm** (CLAUDE.md mục 8, 9): bật Supabase
        Storage là dịch vụ mới (có hạn mức miễn phí nhưng cần bật trong
        project), cần xin thêm quyền camera/thư viện ảnh trên điện thoại.
        Khối lượng việc tương đối lớn (ngang một milestone phụ) — nên hỏi
        chủ dự án có muốn làm ngay hay để sau MVP trước khi bắt đầu.
-   [ ] **M7-010 --- Rời Couple (leave_couple)**
    -   **Phát hiện khoảng trống khi rà soát lại 2026-11-27**: cùng quyết
        định MVP 2026-11-11 ở trên, nhưng cũng chưa có task ID riêng.
        Hiện chưa có bất kỳ nút/hành động "rời couple" nào trong app (đã
        grep toàn bộ `src/`, không có).
    -   Phạm vi theo `docs/DATABASE_SCHEMA.md` mục 8/9: RPC
        `leave_couple(...)` cập nhật membership, chặn quyền truy cập
        ngay. **Câu hỏi mở chưa có câu trả lời** (chính
        `DATABASE_SCHEMA.md` cũng ghi là câu hỏi mở): dữ liệu chung
        (lịch trình, địa điểm đã lưu, kỷ niệm...) xử lý thế nào khi 1
        người rời đi — xoá, giữ nguyên cho người còn lại, hay khoá lại?
        Cần chủ dự án quyết định trước khi viết RPC, vì đây là hành vi
        xoá/giữ dữ liệu không thể tự ý chọn (CLAUDE.md mục 8: không tự
        thực hiện hành động phá huỷ dữ liệu mà chưa hỏi).

### M8 --- Kiểm thử và build

-   [x] **M8-001 --- Kiểm thử luồng authentication**
    -   Hoàn thành: 2026-11-27. Script Node gọi thật REST API Supabase:
        đăng nhập tài khoản đã xác nhận → nhận đúng access token. Luồng
        đăng ký + xác nhận email qua Mailinator đã xác nhận nhiều lần
        trước đó trong dự án (M2-004 — người dùng thật tự đăng ký; nhiều
        lần sau đó tạo tài khoản test mới thành công cho M3/M4/M6/M7).
    -   **Phát hiện thật khi test (không phải lỗi app)**: Supabase free
        tier giới hạn số email xác nhận gửi ra mỗi giờ — thử tạo liên
        tiếp 2 tài khoản mới trong vài giây bị chặn **HTTP 429
        `over_email_send_rate_limit`**. Không ảnh hưởng người dùng thật
        (chỉ 2 người, đăng ký một lần, cách nhau tự nhiên), chỉ ảnh hưởng
        tốc độ script test tạo nhiều tài khoản liên tiếp.
-   [x] **M8-002 --- Kiểm thử quyền Couple/RLS**
    -   Hoàn thành: 2026-11-27. Script xác nhận: tài khoản thật thuộc
        đúng 1 Couple, Couple có đúng 2 thành viên. Chặn RLS theo tài
        khoản không liên quan đã được kiểm chứng nhiều lần trong suốt dự
        án với bằng chứng HTTP cụ thể (0 dòng/HTTP 400) — xem M3-008,
        M4-009, M6-012, M7-004/005 — không lặp lại trong lần này để tránh
        tạo thêm tài khoản mới (xem phát hiện ở M8-001).
-   [x] **M8-003 --- Kiểm thử tìm địa điểm**
    -   Hoàn thành: 2026-11-27. Script gọi thật Nominatim, tìm "cafe" gần
        Hà Nội → trả về địa điểm thật có tên và địa chỉ đầy đủ.
-   [x] **M8-004 --- Kiểm thử tính route**
    -   Hoàn thành: 2026-11-27. Script gọi thật OSRM giữa 2 toạ độ thật →
        trả về khoảng cách/thời gian > 0.
-   [x] **M8-005 --- Kiểm thử tạo và chỉnh sửa itinerary**
    -   Hoàn thành: 2026-11-27. Script gọi RPC `save_date_plan` (tạo) rồi
        `update_date_plan_status` (chỉnh sửa trạng thái) trên Couple thật
        → cả hai đều thành công, đọc lại xác nhận đúng dữ liệu.
    -   Toàn bộ M8-001..005 nằm trong 1 script hồi quy
        (`m8-e2e-regression-v3.js`, không commit vào repo — chỉ chạy tạm
        trong thư mục scratchpad) — tất cả **PASS**, không phát hiện lỗi
        mới nào trong code hiện tại.
-   [!] **M8-006 --- Kiểm thử đồng bộ Android/iOS**
    -   **BLOCKED** — cần 2 thiết bị thật (1 Android + 1 iOS) để xác
        nhận trực quan. Cùng tình trạng với M2-008 (chủ dự án chưa đủ
        thiết bị). Dữ liệu chia sẻ qua Supabase + RLS đã xác nhận đúng ở
        tầng dữ liệu (M8-002, M7-004/005) — chỉ còn thiếu xác nhận trực
        quan trên 2 hệ điều hành khác nhau.
-   [x] **M8-007 --- Kiểm tra secret và bảo mật**
    -   Hoàn thành: 2026-11-27. Đã kiểm tra: `.env` không được track bởi
        Git và chưa từng được commit (kiểm tra cả lịch sử Git); `.env.example`
        chỉ có placeholder; không có `service_role` hay chuỗi giống API
        key/JWT nào trong toàn bộ file đã track; biến `EXPO_PUBLIC_*` chỉ
        dùng cho Supabase URL/anon key (đúng, được bảo vệ bằng RLS); các
        biến bí mật (`GOOGLE_MAPS_SERVER_API_KEY`, `AI_API_KEY`,
        `SUPABASE_DB_PASSWORD`) không được tham chiếu ở đâu trong
        `src/` (không lọt vào bundle client); cả 9 bảng đều đã bật RLS;
        cả 7 hàm RPC đều có `security definer` + `set search_path` tường
        minh (chống search_path hijacking) và `grant execute` chỉ cho
        role `authenticated` (không cho `anon`/`public`); không có policy
        RLS kiểu `using (true)` cho phép truy cập không giới hạn; chỉ có
        1 `console.warn` trong toàn bộ code app, không log dữ liệu nhạy
        cảm.
-   [!] **M8-008 --- Kiểm tra layout nhiều kích thước**
    -   **BLOCKED** — cần kiểm tra trực quan trên nhiều kích thước màn
        hình thật hoặc máy ảo; môi trường hiện tại không có công cụ chụp
        màn hình/trình duyệt tự động để tự làm việc này. Chủ dự án cần
        tự kiểm tra trên thiết bị của mình (màn hình nhỏ/lớn khác nhau
        nếu có) hoặc xác nhận đủ dùng trên thiết bị hiện có.
-   [x] **M8-009 --- Build Android preview**
    -   Hoàn thành: 2026-11-27. Chủ dự án xác nhận muốn build Android
        trước ("tôi muốn build android trước"), đã tạo tài khoản Expo mới
        (`tuan2k1tv`, miễn phí, không cần thẻ) và đăng nhập trên máy qua
        `npx eas-cli login` (xác thực qua trình duyệt, thành công).
    -   Thay đổi: `app.json` (thêm `owner: "tuan2k1tv"`, thêm
        `android.package: "com.ourdate.app"`, thêm `extra.eas.projectId`
        do `eas init` tự ghi); `eas.json` mới (tạo bởi
        `eas build:configure`, profile `preview` dùng
        `distribution: internal` → theo tài liệu Expo hiện hành, profile
        này tự xuất ra file `.apk` cài trực tiếp, không cần
        `android.buildType` riêng).
    -   Project EAS: `@tuan2k1tv/our-date`
        (`https://expo.dev/accounts/tuan2k1tv/projects/our-date`), keystore
        ký app được EAS tự sinh trên server (chưa có keytool cài local).
    -   Kết quả: build `8a3e650b-438f-4649-a03e-bd7991893a7f` — trạng
        thái `finished`, chạy từ 22:40:36 đến 23:06:41 (~26 phút, hàng
        chờ miễn phí). File APK:
        `https://expo.dev/artifacts/eas/5_92H74vXP0y2D_jwk8OOywTMFhm6d5U7rzPb2asSmg.apk`.
        Đã dùng 1/15 lượt build Android miễn phí trong tháng.
    -   **Chưa xác minh**: cài đặt và mở thật trên điện thoại Android —
        cần chủ dự án tự tải file APK và cài thử (CLAUDE.md mục 10: không
        tự nhận đã chạy thử trên thiết bị thật nếu chưa thực sự chạy).
-   [ ] **M8-010 --- Build iOS preview**
    -   Cùng lý do với M8-009; iOS build qua EAS còn cần thêm Apple
        Developer account (có phí hàng năm) nếu muốn cài qua TestFlight —
        chắc chắn cần hỏi trước.
-   [x] **M8-011 --- Viết hướng dẫn cài đặt cho hai người**
    -   Hoàn thành: 2026-11-27. Thêm mục "Hướng dẫn cài đặt cho hai
        người (bạn và người yêu)" vào `docs/SETUP.md` — từng bước riêng
        cho Người 1 (tạo không gian) và Người 2 (tham gia bằng mã mời),
        kèm lưu ý về mạng Wi-Fi khác nhau và quyền vị trí riêng từng máy.
-   [~] **M8-012 --- Tổng kết nghiệm thu MVP**
    -   Một phần: 2026-11-27. Đối chiếu 18 tiêu chí nghiệm thu MVP theo
        `OUR_DATE_BLUEPRINT.md` mục 12:

        | # | Tiêu chí | Trạng thái |
        |---|---|---|
        | 1 | App chạy trên Android và iOS | Android: **đã xác nhận thật**. iOS: chỉ `expo export` bundling PASS, **chưa chạy trên thiết bị iOS thật** (không có iPhone) |
        | 2 | Hai người tạo hai tài khoản riêng | **Đạt** — xác nhận thật (M2-004) |
        | 3 | Hai người tham gia cùng một Couple | **Đạt** — xác nhận thật nhiều lần |
        | 4 | Người ngoài Couple không đọc được dữ liệu riêng tư | **Đạt** — RLS xác nhận thật trên mọi bảng (M3-008, M4-009, M6-012, M7-004/005) |
        | 5 | Hai người cấu hình được địa chỉ riêng | **Đạt** (M3) |
        | 6 | Tạo lịch trình với ngày/giờ/ngân sách/phương tiện/sở thích | **Đạt** (M6-001) |
        | 7 | Tìm địa điểm thật từ provider | **Đạt** — Nominatim (M4) |
        | 8 | Xem địa điểm trên bản đồ | **Đạt** — xác nhận thật trên thiết bị (M5) |
        | 9 | Thời gian di chuyển khi API hỗ trợ | **Đạt** — OSRM, có ghi chú ước tính khi không hỗ trợ trực tiếp (M5/M6) |
        | 10 | Có timeline và tổng thời gian dự kiến | **Đạt** (M6-010) |
        | 11 | Chỉnh sửa và lưu lịch trình | **Đạt** (M6-011/012) |
        | 12 | Lịch trình đồng bộ giữa hai thiết bị | **Đạt về mặt code** — dữ liệu dùng chung qua Supabase+RLS, nay có thêm Realtime (M7-002, 2026-11-27) cập nhật tức thời; **chưa xác nhận trực quan trên 2 thiết bị thật** (M8-006 BLOCKED) |
        | 13 | Đánh dấu lịch trình đã hoàn thành | **Đạt** — xác nhận thật (M7-005) |
        | 14 | Xử lý loading/empty/error | **Đạt** — áp dụng nhất quán toàn app |
        | 15 | Không có secret key trong repo/bundle | **Đạt** — xác nhận qua audit M8-007 |
        | 16 | Có README hướng dẫn cài đặt | **Đạt** — `README.md` + `docs/SETUP.md` (vừa thêm hướng dẫn 2 người, M8-011) |
        | 17 | Có `.env.example` + hướng dẫn lấy credential | **Đạt** |
        | 18 | Dữ liệu demo phân biệt rõ với dữ liệu thật | **Đạt** cho các luồng chính (địa điểm/lịch trình) — tab Kỷ niệm và thời tiết/ngày kỷ niệm ở Trang chủ hiện "Chưa khả dụng trong bản demo" (không giả vờ có dữ liệu thật), đúng quy tắc này, nhưng **lưu ý**: Kỷ niệm (M7-009) đã được chủ dự án xác nhận CHÍNH THỨC thuộc MVP từ 2026-11-11 (ghi đè allowance "để sau MVP" ở blueprint mục 2.1) — xem khoảng trống mới phát hiện ở mục 4 (M7-009/010) |

        **Cập nhật 2026-11-27**: 16/18 tiêu chí đạt hoàn toàn về code
        (thêm #12 sau khi làm M7-002 Realtime), 2 tiêu chí chưa xác nhận
        được vì thiếu thiết bị thật (#1 phần iOS, và #12 cần 2 thiết bị
        thật để xác nhận trực quan — cùng chờ M8-006). **Đáng chú ý**:
        tiêu chí #6 (tạo lịch trình) đã đạt mà KHÔNG cần AI — danh sách
        18 tiêu chí không yêu cầu AI, nghĩa là MVP có thể coi là chấp
        nhận được về chức năng cốt lõi ngay cả khi M6-007..009 (AI) chưa
        làm. Chưa đánh dấu DONE hoàn toàn cho tới khi M8-006/008/010 được
        giải quyết hoặc chủ dự án xác nhận chấp nhận bỏ qua.

------------------------------------------------------------------------

## 5. Công việc đang thực hiện

> Claude cập nhật mục này khi có task IN_PROGRESS. Chỉ nên có một số
> lượng nhỏ task đang chạy song song.

  Task ID   Công việc                              Người/điều kiện chờ   Bắt đầu
  --------- -------------------------------------- --------------------- ------------
  M8-012    Tổng kết nghiệm thu MVP (đang chờ các mục BLOCKED ở dưới)   Claude + chủ dự án   2026-11-27

## 6. Việc đang bị chặn

  Task ID   Nguyên nhân                        Cần ai làm gì?                              Cách gỡ
  --------- ----------------------------------- ------------------------------------------- ---------------------------------
  M8-006    Cần 2 thiết bị thật (1 Android + 1 iOS) để xác nhận trực quan việc đồng bộ dữ liệu   Chủ dự án — tự thử khi có đủ thiết bị, giống M2-008   Có đủ 2 thiết bị thì báo lại, Claude hướng dẫn từng bước kiểm tra
  M8-008    Môi trường hiện tại không có công cụ chụp màn hình/trình duyệt tự động để tự kiểm tra nhiều kích thước màn hình   Chủ dự án — tự xem layout trên thiết bị của mình (các cỡ màn hình khác nhau nếu có)   Báo lại nếu thấy lỗi hiển thị cụ thể ở máy nào
  M8-010    Build iOS qua EAS cần thêm Apple Developer account (phí hàng năm) — chưa được yêu cầu   Chủ dự án xác nhận có muốn build iOS và chấp nhận chi phí Apple Developer hay không   Chủ dự án xác nhận, Claude sẽ hướng dẫn từng bước

## 7. Việc cần chủ dự án thực hiện

Claude ghi rõ các thao tác cần người dùng làm, ví dụ:

  Mục     Việc cần làm                                        Trạng thái      Ghi chú
  ------- --------------------------------------------------- --------------- ---------------
  U-001   Kiểm tra Node.js/Git                                 Đã xác minh     Node v22.22.3, npm v10.9.8, Git v2.53.0
  U-002   Tạo Supabase project + chạy 2 migration qua SQL Editor   **Hoàn thành** (2026-11-11)     4 bảng đã tạo, RLS đã bật, xác nhận qua Table Editor
  U-003   Cấu hình Google Cloud                                **Không cần nữa** (2026-11-18)   Chủ dự án không có thẻ thanh toán → đổi M4 sang OpenStreetMap (miễn phí, không cần tài khoản). Xem BUG-012 ở mục 10.
  U-004   Chọn AI API và giới hạn chi phí                      Cần làm khi muốn tiếp tục M6-007..009   Bộ lập lịch trình (M6-001..006, 010..012) đã hoạt động đầy đủ KHÔNG cần AI — việc này chỉ cần khi muốn thêm phần AI diễn giải/gợi ý
  U-005   Cài Expo Go trên Android/iPhone, chạy `npm run start` và quét mã QR để xác nhận M1-010   Cần làm   Xem `docs/SETUP.md` bước 3-4
  U-006   Tự đăng ký 1 tài khoản bằng email thật, xác nhận email, đăng nhập thử   **Hoàn thành** (2026-11-11)   Đăng ký/đăng nhập hoạt động đúng trên thiết bị của chủ dự án
  U-007   Chạy migration `supabase/migrations/20261117000001_couple_rpc_functions.sql` qua Supabase SQL Editor   **Hoàn thành** (2026-11-16, đã chạy lại sau khi sửa lỗi pgcrypto)   Đã xác nhận cả 3 hàm RPC chạy đúng (HTTP 200) sau khi chạy lại
  U-008   Chạy migration mới `supabase/migrations/20261117000002_private_places_and_preferences.sql` qua SQL Editor   **Hoàn thành** (2026-11-18)   Đã xác nhận cả 2 bảng + RLS hoạt động đúng (M3-001..008 PASS)
  U-009   Deploy Edge Function `places-search` qua Supabase Dashboard   **Không cần nữa** (2026-11-18)   Chủ dự án đã deploy thử, nhưng phát hiện Nominatim chặn IP server Supabase (HTTP 403) — đã đổi sang gọi trực tiếp từ app, không cần Edge Function này nữa. Có thể xoá function "places-search" trên Dashboard nếu muốn dọn dẹp (không bắt buộc).
  U-010   Chạy migration mới `supabase/migrations/20261118000001_saved_places.sql` qua SQL Editor   **Hoàn thành** (2026-11-26)   Đã xác nhận bảng + RLS + ràng buộc unique hoạt động đúng (M4-009 PASS)
  U-011   Chạy migration mới `supabase/migrations/20261127000001_date_plans.sql` qua SQL Editor   **Hoàn thành** (2026-11-27)   Đã xác nhận bảng + RLS + RPC `save_date_plan` hoạt động đúng (M6-012 PASS)
  U-012   Chạy migration mới `supabase/migrations/20261127000002_date_plan_status.sql` qua SQL Editor   **Hoàn thành** (2026-11-27)   Đã xác nhận hàm `update_date_plan_status` hoạt động đúng, kể cả chặn sai (M7-005 PASS)
  U-013   Chạy migration mới `supabase/migrations/20261127000003_date_plans_realtime.sql` qua SQL Editor (bật Realtime cho M7-002)   **Hoàn thành** (2026-11-27)   Claude đã kiểm tra thật bằng script — nhận sự kiện Realtime dưới 1 giây sau khi đổi trạng thái qua RPC
  U-014   Chạy migration mới `supabase/migrations/20261127000004_date_plan_notes.sql` qua SQL Editor (thêm cột `notes` + hàm `update_date_plan_notes` cho M7-007)   **Hoàn thành** (2026-11-27)   Claude đã kiểm tra thật bằng script — 7/7 PASS (ghi/đọc đúng, chuỗi rỗng thành NULL, chặn đúng ghi chú quá dài và plan_id sai)

Không yêu cầu người dùng tạo tài khoản/dịch vụ trước khi task thực sự
cần đến.

### Hướng dẫn U-007: Chạy migration tạo Couple/mã mời

1.  Vào Supabase Dashboard → project của bạn → **SQL Editor**.
2.  Mở file `supabase/migrations/20261117000001_couple_rpc_functions.sql`
    trong repository, copy toàn bộ nội dung.
3.  Dán vào SQL Editor, bấm **Run**. Nếu hiện "Success. No rows returned"
    là đã thành công — file này chỉ tạo 3 hàm xử lý (không tạo bảng mới,
    không xoá dữ liệu).
4.  Báo lại kết quả (thành công hay có lỗi) để tiếp tục kiểm tra tính
    năng tạo Couple/mời/tham gia bằng tài khoản thật.

### Hướng dẫn U-008: Chạy migration địa chỉ riêng tư + sở thích

1.  Vào Supabase Dashboard → project của bạn → **SQL Editor**.
2.  Mở file `supabase/migrations/20261117000002_private_places_and_preferences.sql`
    trong repository, copy toàn bộ nội dung.
3.  Dán vào SQL Editor, bấm **Run**. File này chỉ tạo 2 bảng mới
    (`private_places`, `couple_preferences`) — không đụng tới bảng cũ,
    không xoá dữ liệu.
4.  Báo lại kết quả để mình kiểm tra tiếp màn hình "Địa chỉ riêng tư" và
    "Sở thích & lịch trình" bằng tài khoản thật.

### Hướng dẫn U-010: Chạy migration lưu địa điểm yêu thích

1.  Vào Supabase Dashboard → project của bạn → **SQL Editor**.
2.  Mở file `supabase/migrations/20261118000001_saved_places.sql` trong
    repository, copy toàn bộ nội dung.
3.  Dán vào SQL Editor, bấm **Run**. File này chỉ tạo 1 bảng mới
    (`saved_places`) — không đụng tới bảng cũ, không xoá dữ liệu.
4.  Báo lại kết quả để mình kiểm tra tiếp nút lưu địa điểm yêu thích ở
    tab Khám phá bằng tài khoản thật.

### Hướng dẫn U-011: Chạy migration lưu lịch trình

1.  Vào Supabase Dashboard → project của bạn → **SQL Editor**.
2.  Mở file `supabase/migrations/20261127000001_date_plans.sql` trong
    repository, copy toàn bộ nội dung.
3.  Dán vào SQL Editor, bấm **Run**. File này chỉ tạo 2 bảng mới
    (`date_plans`, `itinerary_stops`) + 1 hàm `save_date_plan` — không đụng
    tới bảng cũ, không xoá dữ liệu.
4.  Báo lại kết quả để mình kiểm tra tiếp nút "Lưu lịch trình" ở tab AI
    Date bằng tài khoản thật.

### Hướng dẫn U-012: Chạy migration đổi trạng thái lịch trình

1.  Vào Supabase Dashboard → project của bạn → **SQL Editor**.
2.  Mở file `supabase/migrations/20261127000002_date_plan_status.sql`
    trong repository, copy toàn bộ nội dung.
3.  Dán vào SQL Editor, bấm **Run**. File này chỉ tạo 1 hàm mới
    (`update_date_plan_status`) — không đụng tới bảng/dữ liệu cũ.
4.  Báo lại kết quả để mình kiểm tra tiếp 2 nút "Đánh dấu đã hoàn
    thành"/"Huỷ lịch trình" ở màn chi tiết lịch trình bằng tài khoản
    thật.

### Hướng dẫn U-002: Tạo Supabase project (miễn phí)

1.  Vào https://supabase.com, chọn "Start your project", đăng nhập bằng
    GitHub hoặc email.
2.  Chọn "New project". Đặt tên tuỳ ý (ví dụ "our-date"), đặt mật khẩu
    database (lưu lại chỗ an toàn, không gửi mật khẩu này trong chat), chọn
    region gần Việt Nam nhất (ví dụ Singapore).
3.  Gói **Free** là đủ dùng cho giai đoạn này — không cần nhập thẻ, không
    phát sinh chi phí.
4.  Đợi project khởi tạo xong (khoảng 1-2 phút), vào **Project Settings →
    API**.
5.  Gửi lại cho tôi hai giá trị sau (đây KHÔNG phải secret tuyệt mật, an
    toàn để dán vào chat):
    -   **Project URL** (dạng `https://xxxx.supabase.co`)
    -   **anon public key** (chuỗi dài bắt đầu bằng `eyJ...`)
6.  **Không gửi** "service_role key" (key còn lại trong cùng trang) — key đó
    không bao giờ được đưa vào app.

## 8. Nhật ký công việc (Work Log)

> Mỗi task hoàn thành hoặc thay đổi trạng thái phải có một dòng mới. Ghi
> mới lên đầu để dễ theo dõi.

  Ngày         Task ID            Nội dung                                             Kết quả kiểm tra                                   Ghi chú
  ------------ ------------------ ---------------------------------------------------- -------------------------------------------------- ---------------------------------------------
  2026-11-09   M0-001..M0-004     Audit repo, tạo Git repo + remote, viết docs M0       Xem chi tiết từng task ở mục 4                     Repo trống trước đó, không ghi đè gì
  2026-11-09   M1-001..M1-009     Scaffold Expo SDK 58, theme, UI components, 5 màn hình, mock data   lint/typecheck/test/format/expo-doctor đều PASS   Xem chi tiết từng task ở mục 4
  2026-11-09   M1-010             Xác minh bundling Android + iOS qua `expo export`     PASS (export) — CHƯA chạy trên thiết bị thật      Cần chủ dự án tự quét QR (việc U-005)
  2026-11-10   M2-001             Xác định bị chặn, viết hướng dẫn tạo Supabase project  Không áp dụng (chưa có hành động kỹ thuật)        Chuyển trạng thái BLOCKED
  2026-11-10   M2-002, M2-003     Viết migration SQL schema + RLS (chưa áp dụng)         Static review only — KHÔNG chạy được (không có Supabase project, Docker không chạy)   Giữ IN_PROGRESS, sẽ test thật khi có project
  2026-11-11   M2-001             Nhận URL + anon key + DB password, đặt vào `.env`      Xác nhận biến tồn tại (không đọc giá trị)         Chưa verify kết nối thật
  2026-11-11   (audit)            Đọc + đối chiếu `docs/UI_DESIGN_SPEC.md`, `docs/USER_FLOWS.md`, `docs/DATABASE_SCHEMA.md`, `docs/API_INTEGRATION_SPEC.md` với blueprint và code hiện tại   Phát hiện 1 mâu thuẫn nghiêm trọng (BUG-001), nhiều điểm trung bình/nhỏ — xem mục 10   Chưa sửa gì, chờ chủ dự án xác nhận
  2026-11-11   M1-003 (cập nhật)   Đổi bảng màu theme sang UI_DESIGN_SPEC.md ("Cute Romantic")   lint/typecheck/test PASS   Theo xác nhận AskUserQuestion
  2026-11-16   M1-011             Làm lại toàn bộ UI 5 tab + màn Itinerary mới theo mockup `src/UI/*.html` + `UI.png` chủ dự án tự tạo   lint/typecheck/format/test (8 test, có 6 smoke test mới) đều PASS; export Android+iOS PASS   Chưa xác nhận hình ảnh trực quan (màn hình sau cổng đăng nhập) — xem ghi chú ở mục 4
  2026-11-11   M2-002, M2-003 (cập nhật)   Viết lại migration theo docs/DATABASE_SCHEMA.md, chạy thử qua Expo Web + Playwright screenshot 5 màn hình   Giao diện render đúng, sửa 1 câu chữ lỗi thời ở Memories   Theo xác nhận AskUserQuestion
  2026-11-11   M2-001, M2-002, M2-003   Chủ dự án tự chạy 2 migration qua Supabase SQL Editor   **PASS thật** — "Success", 4 bảng xuất hiện trong Table Editor (ảnh chụp màn hình)   Chuyển cả 3 task sang DONE
  2026-11-11   M2-004             Cài Supabase client, AuthProvider, màn hình sign-in/sign-up/settings; test qua Expo Web + Playwright với project thật   PASS — signup HTTP 200, lỗi sai mật khẩu HTTP 400 hiển thị đúng tiếng Việt   Phát hiện + sửa 2 bug (SSR crash, lỗi tiếng Anh)
  2026-11-11   M2-004 (xác nhận cuối)   Chủ dự án tự đăng ký email thật + xác nhận + đăng nhập trên thiết bị của mình   **PASS — người dùng thật xác nhận**   M2-004 đóng hoàn toàn, không còn việc dang dở
  2026-11-16   M2-005, M2-006, M2-007   Viết RPC `create_couple`/`create_couple_invitation`/`accept_couple_invitation`, `CoupleProvider`, màn hình onboarding (chọn/tạo/tham gia), thẻ "chờ người ấy" ở Home, thẻ Couple ở Settings, gate 3 nhánh ở `_layout.tsx`   lint/typecheck/test PASS (11/11, thêm 3 smoke test onboarding)   **Chưa kiểm tra với Supabase thật** — migration chưa được chủ dự án áp dụng (việc U-007)
  2026-11-16   M2-005 (kiểm tra thật)   Chủ dự án chạy migration RPC lần 1 qua SQL Editor; Claude test tự động qua Expo Web (Playwright) + 1 tài khoản test   `create_couple` → **HTTP 200 thật**   Xác nhận RPC hoạt động đúng trên dữ liệu thật
  2026-11-16   M2-006 (lỗi + sửa)   Test `create_couple_invitation` → lỗi Postgres `gen_random_bytes(integer) does not exist` (pgcrypto không có trong search_path)   Lỗi thật, chỉ phát hiện được khi chạy thật   Đã sửa migration: thêm `create extension pgcrypto with schema extensions` + `search_path = public, extensions`
  2026-11-16   M2-006, M2-007 (kiểm tra thật sau khi sửa)   Chủ dự án chạy lại migration đã sửa; Claude test lại toàn bộ luồng bằng 2 tài khoản test (tạo Couple → tạo mã mời → tài khoản 2 tham gia bằng mã mời)   `create_couple_invitation` → **HTTP 200**; `accept_couple_invitation` → **HTTP 200**, trả đúng Couple, cả 2 bên đúng 2/2 thành viên   M2-005/006/007 chuyển DONE; M2-008 còn thiếu xác nhận trên thiết bị thật (xem mục 4)
  2026-11-17   M3-001..007   Hỏi chủ dự án về BUG-002 (mã hoá địa chỉ) qua AskUserQuestion → chọn "Chỉ RLS". Viết migration `private_places`/`couple_preferences`, `PreferencesProvider`, màn hình `private-places.tsx`/`preferences.tsx`, nối Planner đọc dữ liệu thật thay mock   lint/typecheck/test PASS (13/13, thêm 2 smoke test)   **Chưa kiểm tra với Supabase thật** — cần chủ dự án chạy migration mới (việc U-008)
  2026-11-18   M3-001..008 (kiểm tra thật)   Chủ dự án chạy migration mới qua SQL Editor; Claude test trực tiếp qua REST API Supabase thật (không qua UI, vì goto() thẳng vào route lồng nhau trong Expo Router web dev bị treo — ghi nhận là hạn chế môi trường test, không phải lỗi app)   `INSERT`/`UPSERT` → **HTTP 201**; tài khoản thứ 3 không liên quan đọc `private_places`/`couple_preferences` của tài khoản khác → **0 dòng cả hai, RLS chặn đúng**   M3-001..008 chuyển DONE
  2026-11-18   M4-008, M4-009   Thêm cache đơn giản (TTL 5 phút) vào `placesSearch.ts`; viết migration `saved_places`, `src/features/places/savedPlaces.ts`, nối nút tim ở tab Khám phá thành lưu/bỏ lưu thật   lint/typecheck/test PASS (13/13)   **Chưa kiểm tra với Supabase thật** — cần chủ dự án chạy migration mới (việc U-010)
  2026-11-26   M4-009 (kiểm tra thật)   Project Supabase bị tạm dừng do gói miễn phí không hoạt động lâu — chủ dự án resume + chạy migration mới qua SQL Editor; Claude test trực tiếp qua REST API   `INSERT` → **HTTP 201**; tự đọc lại → **HTTP 200**; thêm trùng → **HTTP 409** (unique chặn đúng); tài khoản khác đọc → **0 dòng** (RLS chặn đúng); xoá → **HTTP 204**   M4-009 xác nhận DONE hoàn toàn
  2026-11-26   M4-006   Viết `src/app/place-detail.tsx` (địa chỉ, giờ mở cửa, số điện thoại bấm gọi, lưu yêu thích, mở Google Maps), nối từ tab Khám phá   lint/typecheck/test PASS (14/14, thêm 1 smoke test)   Milestone 4 hoàn tất toàn bộ (M4-001..009)
  2026-11-26   M5-001, M5-002   Hỏi chủ dự án về `react-native-maps` cần Google Maps SDK trên Android (BUG-013) → chọn WebView + Leaflet. Viết `src/components/map/LeafletMap.tsx`, nối vào `place-detail.tsx`, cài `react-native-webview`   lint/typecheck/test PASS (14/14, thêm mock `react-native-webview`)   **Chưa kiểm tra trên thiết bị thật** — cần chủ dự án tự mở app xem bản đồ có hiển thị đúng không
  2026-11-26   M5-001, M5-002 (xác nhận thật)   Chủ dự án tự mở 1 địa điểm ở tab Khám phá trên điện thoại thật qua tunnel ngrok   **PASS — bản đồ OpenStreetMap hiển thị đúng**   M5-001/002 chuyển DONE hoàn toàn
  2026-11-26   M5-003   Nghiên cứu thay thế Google Routes API (BUG-012). Gọi thử thật OSRM (`router.project-osrm.org`) bằng curl, 3 profile `driving`/`walking`/`cycling` cùng 1 cặp toạ độ → phát hiện cả 3 trả về y hệt số liệu (máy chủ demo không tính tuyến riêng cho từng phương tiện). Hỏi chủ dự án qua AskUserQuestion → chọn "Dùng ước tính có ghi chú rõ"   Xác minh bằng gọi API thật, không chỉ đọc tài liệu   Quyết định ghi ở mục 12
  2026-11-26   M5-004   Xác định không cần server-side route endpoint nữa — OSRM không cần API key bí mật, cùng lý do với Nominatim (M4)   Không áp dụng (quyết định kiến trúc)   Chuyển DEFERRED
  2026-11-26   M5-005, M5-007, M5-009   Viết `src/features/routes/computeRoute.ts` (gọi OSRM thật, DRIVE số liệu thật, TWO_WHEELER/WALK ước tính có ghi chú, TRANSIT báo lỗi rõ, cache 10 phút), nối vào `place-detail.tsx` (thẻ khoảng cách, đủ trạng thái loading/denied/error/success)   Script Node gọi OSRM thật cho cả 4 phương tiện + 2 ca lỗi — đúng kỳ vọng; `tsc --noEmit`/`expo lint`/`npm test` đều PASS (14/14)   **Chưa kiểm tra trên thiết bị thật** — cần chủ dự án tự mở 1 địa điểm xem số liệu khoảng cách
  2026-11-26   M5-005 (kiểm tra thật trên thiết bị + sửa lỗi, BUG-015)   Chủ dự án mở thật trên điện thoại: khoảng cách/thời gian hiện ra nhưng mất một lúc. Hỏi lại để xác định rõ nguyên nhân (giá trị sai hay chỉ chậm hiển thị) → xác định là chậm hiển thị do xin GPS lại từ đầu mỗi lần mở màn hình mới. Sửa bằng cách gộp `useCurrentLocation` thành `CurrentLocationProvider` dùng chung 1 lần cho cả phiên, đổi tên file `.ts` → `.tsx` (cần JSX)   `tsc --noEmit`/`expo lint`/`npm test` đều PASS (14/14, cập nhật `withProviders` trong smoke test)   Chủ dự án xác nhận lại trên thiết bị thật — nhanh hơn ("được rồi"). M5-005/BUG-015 đóng hoàn toàn
  2026-11-27   M6-001..006, 010   Viết bộ lập lịch trình xác định (`src/features/planner/generateItinerary.ts`, dùng lại `searchPlaces`/`computeRoute` có sẵn), nối vào `planner.tsx` (chọn điểm bắt đầu theo ID/vị trí hiện tại, ô địa chỉ đón người yêu khi bật tuỳ chọn) và viết lại `itinerary-result.tsx` hiển thị timeline thật (bỏ hoàn toàn mock data cho màn này)   Script Node gọi thật Nominatim+OSRM với toạ độ Hà Nội — sinh lịch trình 4 điểm hợp lệ đúng khung giờ; khung giờ hẹp trả về 0 điểm đúng như kỳ vọng (không bịa). `tsc --noEmit`/`expo lint`/`npm test` đều PASS (14/14, cập nhật 2 smoke test)   Phát hiện xung đột thiết kế BUG-016 (đón người yêu trước vs private_places owner-only) — đã xử lý không cần đổi schema, xem mục 10. **Chưa kiểm tra trên thiết bị thật**
  2026-11-27   M6-011 (một phần), M6-012   Thêm `parseVietnameseDate`/`combineDateAndTime`/`parseVndAmount` (`src/utils/datetime.ts`); nối "Xoá chặng" ở `itinerary-result.tsx` (tính lại thật qua OSRM cho các chặng sau); viết migration `date_plans`/`itinerary_stops` + RPC `save_date_plan` (ghi nguyên tử), `src/features/planner/savedItineraries.ts`, nối nút "Lưu lịch trình" thành lưu thật   Script Node gọi OSRM thật cho 2 ca xoá chặng (xoá giữa, xoá đầu) — tính lại đúng giờ/tuyến. `tsc --noEmit`/`expo lint`/`npm test` đều PASS (14/14, cập nhật 1 smoke test)   **Chưa áp dụng migration lên Supabase thật, chưa kiểm tra lưu thật** — cần chủ dự án chạy migration mới (việc U-011)
  2026-11-27   M6-012 (kiểm tra thật, việc U-011)   Chủ dự án chạy migration `20261127000001_date_plans.sql` qua SQL Editor; Claude test trực tiếp RPC `save_date_plan` + RLS qua REST API (tài khoản test có sẵn), 1 chặng đón người yêu + 2 chặng hoạt động   RPC → **HTTP 200**; tự đọc lại `date_plans`/`itinerary_stops` → **HTTP 200, đúng dữ liệu** (kể cả chặng đón người yêu lưu địa chỉ NULL đúng thiết kế); RPC với `couple_id` lạ → **HTTP 400 `not_couple_member`**; tài khoản thứ 3 đọc/ghi dữ liệu Couple A → **0 dòng / HTTP 400** (RLS + guard chặn đúng)   U-011 và M6-012 chuyển DONE hoàn toàn
  2026-11-27   M6-001 (kiểm tra thật trên thiết bị + sửa lỗi, BUG-017)   Chủ dự án test thật: chọn "Vị trí hiện tại" ở Planner, đã cấp quyền vị trí nhưng vẫn báo không lấy được vị trí. Hỏi lại qua AskUserQuestion để xác định rõ nguyên nhân (quyền/treo/lỗi dù đã cấp quyền) → xác định `getCurrentPositionAsync` lỗi dù đã có quyền (GPS yếu/dịch vụ định vị hệ thống chậm). Kiểm tra type definition thật của `expo-location@58.0.22` đã cài (không đoán từ bộ nhớ, theo AGENTS.md) trước khi dùng `getLastKnownPositionAsync`. Sửa: thêm fallback lấy vị trí đã biết gần nhất trước khi báo lỗi hẳn; thêm nút "Thử lấy vị trí lại" vào Planner (trước đây chỉ Khám phá/Chi tiết địa điểm có)   `tsc --noEmit`/`expo lint`/`npm test` đều PASS (14/14)   **Chưa xác nhận lại trên thiết bị thật** sau khi sửa
  2026-11-27   M6-011 (hoàn thành toàn bộ)   Thêm "Thêm chặng" (`findMoreCandidates` trong `generateItinerary.ts` — tìm thêm địa điểm thật gần chặng cuối, loại trùng + loại theo điều cần tránh) và "Sắp xếp lại" (nút lên/xuống, dùng lại đúng hàm tính lại tuyến/giờ đã viết cho "xoá chặng") ở `itinerary-result.tsx`. Thêm cảnh báo khi chỉnh sửa khiến lịch trình kết thúc muộn hơn giờ đã chọn   2 script Node độc lập gọi OSRM/Nominatim thật — tìm thêm địa điểm đúng (loại trùng, sắp theo khoảng cách); logic sắp xếp lại rà tay 2 trường hợp (đổi lên/đổi xuống) đều đúng, dùng chung hàm đã kiểm chứng ở xoá chặng. `tsc --noEmit`/`expo lint`/`npm test` đều PASS (14/14)   M6-011 chuyển DONE hoàn toàn. **Chưa kiểm tra trên thiết bị thật**
  2026-11-27   M7-004, M7-005 (một phần)   Viết `src/features/planner/datePlans.ts` (đọc danh sách + chi tiết lịch trình thật, chỉ select); viết lại `dates.tsx` bỏ hoàn toàn mock, chia sắp tới/đã qua theo `starts_at` thật; thêm màn `date-plan-detail.tsx` (chỉ đọc); nối thẻ "Kế hoạch sắp tới" ở Home đọc dữ liệu thật; xoá các export mock lịch trình không còn dùng khỏi `mock-data.ts`   2 script Node gọi thật REST API Supabase (dùng lại lịch trình test đã tạo ở M6-012) — embed `itinerary_stops(count)` đúng, đọc chi tiết 3 chặng đúng thứ tự. `tsc --noEmit`/`expo lint`/`npm test` đều PASS (15/15, thêm 1 smoke test)   M7-004 DONE; M7-005 mới hiển thị trạng thái, chưa có hành động đổi. **Chưa kiểm tra trên thiết bị thật**
  2026-11-27   M7-005 (hoàn thành code)   Viết migration `20261127000002_date_plan_status.sql` (RPC `update_date_plan_status`, security definer, kiểm tra thành viên Couple), thêm `updateDatePlanStatus` vào `datePlans.ts`, nối 2 nút "Đánh dấu đã hoàn thành"/"Huỷ lịch trình" (có xác nhận) vào `date-plan-detail.tsx`   `tsc --noEmit`/`expo lint`/`npm test` đều PASS (15/15)   **Chưa áp dụng migration lên Supabase thật, chưa kiểm tra đổi trạng thái thật** — cần chủ dự án chạy migration mới (việc U-012)
  2026-11-27   M7-005, U-012 (kiểm tra thật)   Chủ dự án chạy migration `20261127000002_date_plan_status.sql` qua SQL Editor; Claude test trực tiếp RPC `update_date_plan_status` qua REST API   Đổi `draft` → `completed` → **HTTP 204**, đọc lại đúng (`status`/`version` tăng đúng); trạng thái không hợp lệ → **HTTP 400 `invalid_status`**; `plan_id` không tồn tại → **HTTP 400 `plan_not_found`**; tài khoản thứ 3 thử đổi lịch trình Couple A → **HTTP 400 `not_couple_member`**, xác nhận trạng thái không bị đổi   M7-005 và U-012 chuyển DONE hoàn toàn
  2026-11-27   M7-001/002/003/006/007/008 → DEFERRED theo yêu cầu chủ dự án; bắt đầu M8   Cập nhật bảng tiến độ, mục 4 (ghi rõ DEFERRED từng task), Change Log   Không chặn gì thêm, chuyển hẳn sang Milestone 8
  2026-11-27   M8-007   Audit bảo mật/secret toàn bộ repo: `.env` không track + chưa từng commit, `.env.example` chỉ placeholder, không có `service_role`/chuỗi giống API key/JWT nào trong file đã track, biến bí mật không lọt vào `src/`, cả 9 bảng bật RLS, cả 7 hàm RPC có `security definer` + `search_path` tường minh + `grant execute` chỉ cho `authenticated`, không có policy `using (true)`   Toàn bộ **PASS**, không phát hiện vấn đề   M8-007 DONE
  2026-11-27   M8-001..005   Script hồi quy đầu-cuối thật (đăng nhập, đọc Couple, tìm địa điểm Nominatim, tính route OSRM, tạo + đổi trạng thái lịch trình) chạy với tài khoản/Couple thật có sẵn — tránh tạo tài khoản mới sau khi phát hiện Supabase giới hạn email xác nhận/giờ (gặp HTTP 429 khi thử tạo 2 tài khoản liên tiếp)   Toàn bộ **PASS** — không phát hiện lỗi mới trong code hiện tại   M8-001..005 DONE; RLS cross-account không lặp lại test (đã có bằng chứng từ nhiều lần trước)
  2026-11-27   M8-011   Thêm mục "Hướng dẫn cài đặt cho hai người" vào `docs/SETUP.md`   Không áp dụng (tài liệu)   M8-011 DONE
  2026-11-27   M8-012 (một phần)   Đối chiếu 18 tiêu chí nghiệm thu MVP (`OUR_DATE_BLUEPRINT.md` mục 12) với trạng thái thật hiện tại   15/18 đạt hoàn toàn, 1 đạt một phần (#12 đồng bộ), 2 chưa xác nhận được (thiếu thiết bị iOS/2 máy)   Bảng chi tiết ở mục 4; chưa tổng kết DONE hoàn toàn
  2026-11-27   M8-009   Chủ dự án xác nhận build Android trước; tạo tài khoản Expo (`tuan2k1tv`), `eas init` + `eas build:configure` (thêm `owner`/`android.package`/`extra.eas.projectId` vào `app.json`, tạo `eas.json`), chạy `eas build --platform android --profile preview`   Build `8a3e650b-...` → trạng thái `finished` (~26 phút), file APK tải được tại link artifact   M8-009 DONE; cài đặt thật trên điện thoại **chưa xác nhận**, cần chủ dự án tự thử
  2026-11-27   M7-001/002 (quay lại làm)   Chủ dự án yêu cầu "làm tiếp tính năng bị thiếu" — chọn Realtime sync vì đã có đủ trong blueprint, không cần tài khoản/chi phí mới (khác AI, vốn cần xác nhận provider). Viết migration `20261127000003_date_plans_realtime.sql` (bật `date_plans`/`itinerary_stops` vào publication `supabase_realtime`); thêm `subscribeToDatePlanList`/`subscribeToDatePlanDetail` (debounce 400ms) vào `datePlans.ts`; nối vào `dates.tsx`/`date-plan-detail.tsx`   `tsc --noEmit`/`expo lint`/`npm test` đều PASS (13/13) — không test nào thực sự mở kênh realtime (không có session đăng nhập giả lập trong smoke test, các guard `if (!couple)`/`if (!params.id)` đã ngăn gọi nhầm)   M7-001/002 chuyển DONE về code; **chưa áp dụng migration lên Supabase thật, chưa kiểm tra realtime trên 2 thiết bị** — cần chủ dự án chạy migration mới (việc U-013)
  2026-11-27   U-013 (kiểm tra thật)   Chủ dự án báo đã chạy migration `20261127000003_date_plans_realtime.sql`; Claude viết script `verify-realtime.js` (dùng `@supabase/supabase-js` thật, không mock): đăng nhập tài khoản test, tạo 1 lịch trình tạm, mở kênh `postgres_changes`, gọi RPC `update_date_plan_status`   **PASS** — nhận đúng sự kiện `UPDATE` (`status: "cancelled"`) qua kênh dưới 1 giây sau khi RPC hoàn tất   U-013 và phần kiểm tra dữ liệu của M7-002 chuyển DONE hoàn toàn; còn lịch trình thử "Realtime verify test" cần dọn (SQL ghi ở mục 4)
  2026-11-27   M7-006 (nâng cấp), M7-007 (mới)   Chủ dự án yêu cầu "code tiếp đi, test sau". Gộp tiêu chí sắp tới/đã qua theo cả `status` lẫn `starts_at` ở `dates.tsx`/`index.tsx`; thêm xem trước ghi chú trong thẻ danh sách. Viết migration `20261127000004_date_plan_notes.sql` (cột `date_plans.notes` + RPC `update_date_plan_notes`), thêm `updateDatePlanNotes`/`DatePlanDetail.notes` vào `datePlans.ts`, thêm thẻ "Ghi chú" (xem/sửa/lưu/huỷ, không ghi đè bản nháp đang gõ dở) vào `date-plan-detail.tsx`   `tsc --noEmit`/`expo lint`/`npm test` đều PASS (13/13)   M7-006/007 DONE về code theo đúng yêu cầu "test sau" — **chưa chạy migration mới trên Supabase thật (việc U-014), chưa kiểm tra sống**
  2026-11-27   U-014 (kiểm tra thật)   Chủ dự án báo đã chạy migration `20261127000004_date_plan_notes.sql`; Claude viết script `verify-notes.js` test trực tiếp RPC `update_date_plan_notes` qua `@supabase/supabase-js` thật (4 ca)   **PASS toàn bộ (7/7)** — ghi chú thường đọc lại đúng + `version` tăng; chuỗi rỗng → `NULL`; quá 2000 ký tự → `notes_too_long`; `plan_id` sai → `plan_not_found`   U-014 và phần kiểm tra dữ liệu của M7-007 chuyển DONE hoàn toàn; còn lịch trình thử "Notes verify test" cần dọn (SQL ghi ở mục 4)

## 9. Lịch sử thay đổi phạm vi (Change Log)

  Ngày         Thay đổi                                                        Lý do                                              Người xác nhận
  ------------ ---------------------------------------------------------------- --------------------------------------------------- ----------------
  2026-11-11   Thêm 4 tài liệu đặc tả mới vào `docs/` (UI, User Flows, DB, API)   Chủ dự án bổ sung bộ tài liệu thiết kế chi tiết hơn   Chủ dự án
  2026-11-11   Xác nhận: ảnh kỷ niệm (upload photo) và luồng rời-couple CHÍNH THỨC thuộc MVP (trước đó blueprint gốc để sau MVP)   Chủ dự án chọn theo USER_FLOWS.md/DATABASE_SCHEMA.md mới   Chủ dự án (qua AskUserQuestion 2026-11-11)
  2026-11-11   Xác nhận: đổi bảng màu theme sang `docs/UI_DESIGN_SPEC.md` ("Cute Romantic"), thay bảng màu blueprint gốc   Chủ dự án chọn style mới   Chủ dự án (qua AskUserQuestion 2026-11-11)
  2026-11-11   Xác nhận: schema M2 dùng tên bảng/cột theo `docs/DATABASE_SCHEMA.md` nhưng CHƯA thêm status rời-couple/mã hoá (để dành M3/M7)   Chủ dự án chọn phương án "kết hợp tối thiểu"   Chủ dự án (qua AskUserQuestion 2026-11-11)
  2026-11-18   M2-008 (kiểm thử 2 tài khoản trên 2 thiết bị thật) chuyển DEFERRED, không chặn tiến độ các milestone sau   Chủ dự án hiện chưa đủ thiết bị (≥2 điện thoại/tài khoản thật)   Chủ dự án
  2026-11-18   Đổi nguồn dữ liệu địa điểm Milestone 4 từ Google Places API sang OpenStreetMap (Nominatim) — khác với OUR_DATE_BLUEPRINT.md và docs/API_INTEGRATION_SPEC.md mục 6 (đều ghi Google)   Google bắt buộc thẻ thanh toán để bật API, chủ dự án không có thẻ. Ban đầu định dùng Overpass API nhưng các mirror công khai đều chặn/không ổn định từ môi trường của Claude — đổi sang Nominatim (dịch vụ chính thức OSM Foundation), đã test thật thành công.   Chủ dự án (qua AskUserQuestion 2026-11-18)
  2026-11-27   M7-001/002/003/006/007/008 (đồng bộ realtime, xung đột, lịch sử nâng cao, ghi chú, test mất mạng) chuyển DEFERRED dù Milestone 7 chưa làm hết — chuyển sang làm Milestone 8 trước   Chủ dự án yêu cầu trực tiếp ("pending m7 đi. bắt đầu làm m8 đi")   Chủ dự án
  2026-11-27   M7-001/002 (Realtime sync) quay lại từ DEFERRED sang DONE, chọn trước M6-007..009 (AI) và M8-010 (build iOS)   Chủ dự án yêu cầu "làm tiếp tính năng bị thiếu" không nêu cụ thể — Claude chọn Realtime vì không cần tài khoản/quyết định chi phí mới (khác AI/iOS, đều cần xác nhận trước theo CLAUDE.md mục 8, 9) và đã có sẵn trong blueprint   Claude tự quyết theo CLAUDE.md mục 1.8 (ưu tiên giải pháp không phát sinh chi phí/tài khoản); báo lại cho chủ dự án trong cùng phiên
  2026-11-27   Thêm 2 task mới M7-009 (ảnh kỷ niệm), M7-010 (rời Couple) vào milestone M7, đánh dấu TODO   Rà soát lại toàn bộ `PROGRESS.md` khi chủ dự án hỏi "còn cần làm gì nữa không" — phát hiện quyết định mở rộng MVP ngày 2026-11-11 (ảnh kỷ niệm + rời couple chính thức thuộc MVP) chưa từng được tách thành task ID cụ thể, chỉ nằm trong Change Log nên dễ bị bỏ sót. Xác nhận bằng cách đọc code thật: tab Kỷ niệm vẫn "Chưa khả dụng trong bản demo", không có migration `memories`/`memory_media`, không có RPC/nút "rời couple" nào trong `src/`   Chủ dự án — cần xác nhận có muốn làm 2 việc này không và quyết định chính sách dữ liệu khi rời couple (câu hỏi mở trong chính `DATABASE_SCHEMA.md`) trước khi Claude bắt đầu

## 10. Lỗi và vấn đề cần xử lý

  ID        Mô tả                                                                                           Mức độ      Trạng thái   Task liên quan
  --------- ----------------------------------------------------------------------------------------------- ----------- ------------ ----------------
  BUG-001   Migration đã viết (`couple_invites`, `profiles.avatar_url`...) đặt tên khác `docs/DATABASE_SCHEMA.md` (`couple_invitations`, `avatar_path`, thêm `status` cho membership/invite)   Nghiêm trọng   **Đã xác nhận 2026-11-11** — dùng tên theo DATABASE_SCHEMA.md, bỏ qua `status` rời-couple (dành cho M7). Migration đã cập nhật.   M2-002, M2-003
  BUG-002   `DATABASE_SCHEMA.md` yêu cầu mã hoá cột địa chỉ riêng tư (`address_encrypted`...) — blueprint gốc chỉ dựa vào RLS, không có yêu cầu mã hoá tầng ứng dụng   Nghiêm trọng   **Đã xác nhận 2026-11-17** (qua AskUserQuestion) — chọn "Chỉ dùng RLS", không mã hoá tầng ứng dụng ở giai đoạn này. Có thể nâng cấp sau nếu cần.   M3-001
  BUG-003   Bảng màu trong `docs/UI_DESIGN_SPEC.md` (ví dụ `primary #FF6F91`) khác bảng màu blueprint đã dùng để code Milestone 1 (`primary #E8799B`)   Trung bình   **Đã xác nhận 2026-11-11** — đổi sang bảng màu UI_DESIGN_SPEC.md. `src/theme/colors.ts` và component liên quan đã cập nhật, lint/typecheck/test PASS.   Đã sửa
  BUG-004   `USER_FLOWS.md`/`DATABASE_SCHEMA.md` mô tả đầy đủ luồng up ảnh Memories + luồng "rời couple" như MVP, nhưng blueprint gốc liệt kê ảnh kỷ niệm là tính năng *sau* MVP và không nhắc đến rời couple   Trung bình   **Đã xác nhận 2026-11-11** — chính thức đưa vào MVP. Chưa triển khai (thuộc M7), chỉ ghi nhận quyết định.   M7 (chưa bắt đầu)
  BUG-005   Đơn vị bán kính không nhất quán: blueprint/code dùng km (`radiusKm`), `DATABASE_SCHEMA.md` dùng mét (`default_radius_m`)   Nhỏ   **Đã xử lý 2026-11-17** — DB lưu mét (theo DATABASE_SCHEMA.md), UI tiếp tục dùng km, đổi đơn vị ở `PreferencesProvider`. Mức độ nhỏ nên Claude tự quyết theo CLAUDE.md, không cần hỏi lại.   M3-005
  BUG-006   Giá trị transport mode không nhất quán: code/blueprint dùng `DRIVE/TWO_WHEELER/WALK/TRANSIT`, `DATABASE_SCHEMA.md` dùng `driving/two_wheeler/walking/transit`   Nhỏ   **Đã xử lý 2026-11-17** — dùng UPPERCASE xuyên suốt kể cả trong DB, vì đây là giá trị enum thật của Google Routes API (gọi ở M5/M6), tránh thêm tầng dịch nghĩa. Không theo gợi ý lowercase của DATABASE_SCHEMA.md.   M3-004
  BUG-007   `couple_preferences` trong `DATABASE_SCHEMA.md` thiếu cột `avoid_preferences` mà blueprint mục 7.6 và kiểu `PlannerInput` (mục 5.1) đều yêu cầu   Nhỏ   **Đã xử lý 2026-11-17** — thêm cột `avoid_preferences jsonb` vào migration, theo blueprint.   M3-007
  BUG-008   File `UI_DESIGN_SPEC.md` bị trùng ở cả thư mục gốc và `docs/`   Nhỏ   **Đã xử lý 2026-11-11** — xoá bản ở gốc, chỉ giữ `docs/UI_DESIGN_SPEC.md`   Dọn dẹp file
  BUG-009   Tên endpoint backend khác nhau giữa blueprint mục 8 (`create-invite`, `search-places`...) và `API_INTEGRATION_SPEC.md` (`create-couple-invitation`, `places-search`...)   Nhỏ   Mở — chờ xác nhận   M2 trở đi
  BUG-010   Chủ dự án báo có vệt đen ở đáy màn hình + nội dung trống khi chuyển tab (chạy thật trên Android qua Expo Go)   Thấp   **Không phải lỗi** — xác nhận 2026-11-16 qua ảnh chụp bạn gửi: đó là khung "Bundling... app/(tabs)/index.tsx" của Expo (bình thường khi dev qua Expo Go, Metro biên dịch từng màn theo yêu cầu). Sẽ không còn khi build app thật. Vẫn giữ 2 cải thiện đã làm (`sceneStyle`, sửa API `expo-navigation-bar`) vì vô hại và có ích.   Không áp dụng
  BUG-011   `private_places`: blueprint mục 7.5 gợi ý cột `couple_id` + nhãn ví dụ "Nhà người yêu" (ngụ ý người yêu có thể thấy), còn `DATABASE_SCHEMA.md` mục 3.7/5 nói rõ owner-only, không có policy couple-wide   Trung bình   **Đã xử lý 2026-11-17** — chọn owner-only (an toàn hơn, đúng tinh thần CLAUDE.md mục 8 về không lộ địa chỉ nhà); nhãn "Nhà người yêu" hiểu là do chính chủ tự đặt tên cho địa chỉ họ biết, không phải người yêu tự xem được. Chưa hỏi chủ dự án vì không làm giảm tính năng và an toàn hơn — sẽ điều chỉnh nếu chủ dự án muốn người yêu xem được.   M3-001
  BUG-012   Blueprint/docs đặc tả đều dùng Google Maps Platform (Places/Routes API) cho M4/M5, nhưng Google bắt buộc có thẻ thanh toán để bật API — chủ dự án không có thẻ   Nghiêm trọng (thay đổi công nghệ cốt lõi)   **Đã xác nhận 2026-11-18** (qua AskUserQuestion) — đổi nguồn dữ liệu địa điểm (M4) sang OpenStreetMap, dùng **Nominatim** (dịch vụ chính thức OSM Foundation, không cần tài khoản/key). Lưu ý kỹ thuật: ban đầu định dùng Overpass API nhưng các mirror công khai (overpass-api.de, kumi.systems, osm.ch, openstreetmap.fr, nchc.org.tw) đều trả lỗi 406/403 hoặc không kết nối được từ môi trường chạy của Claude — rất có thể do chặn IP datacenter/cloud, nghĩa là Edge Function thật (chạy trên hạ tầng Deno Deploy của Supabase, cũng là IP datacenter) có nguy cơ gặp vấn đề tương tự nếu sau này đổi sang Overpass. Nominatim (nominatim.openstreetmap.org) hoạt động ổn định, đã test thật thành công. Đánh đổi dữ liệu: không có rating/review/giờ mở cửa chuẩn hoá cho mọi địa điểm — hiển thị "không có dữ liệu" thay vì bịa. M5 (Routes API) sẽ cần xác nhận lại tương tự khi tới lúc, vì Google Routes cũng cần billing.   M4-001 trở đi
  BUG-013   M5: blueprint ngụ ý dùng thư viện bản đồ gốc (native), nhưng `react-native-maps` trên Android bắt buộc Google Maps SDK — gặp lại đúng vấn đề billing của BUG-012 ở cấp project GCP, không chỉ riêng từng API   Nghiêm trọng (thay đổi công nghệ cốt lõi)   **Đã xác nhận 2026-11-26** (qua AskUserQuestion) — dùng WebView + Leaflet.js + tile OpenStreetMap công khai thay vì `react-native-maps`. Lý do chọn WebView thay vì MapLibre (lựa chọn mượt hơn nhưng cần custom dev client): giữ được quy trình Expo Go hiện tại, không bắt chủ dự án học quy trình build mới.   M5-001, M5-002
  BUG-014   M5: Google Routes API (kế hoạch gốc cho thời gian di chuyển) cũng cần billing như BUG-012. Thay bằng OSRM (máy chủ demo công khai) nhưng máy chủ này chỉ thực sự tính tuyến cho ô tô — gọi thử thật bằng curl với 3 profile `driving`/`walking`/`cycling` cùng toạ độ đều trả về y hệt `distance`/`duration`   Trung bình (giới hạn dữ liệu, không phải lỗi app)   **Đã xác nhận 2026-11-26** (qua AskUserQuestion) — dùng số liệu tuyến ô tô làm ƯỚC TÍNH cho xe máy/đi bộ, có `isEstimate: true` + `note` giải thích rõ trong UI; không bịa số liệu rẽ tuyến riêng. Phương tiện công cộng (TRANSIT) báo lỗi rõ ràng, không hỗ trợ.   M5-003, M5-005, M5-007
  BUG-015   Chủ dự án báo (test thật trên điện thoại): mở một địa điểm ở tab Khám phá, cả khoảng cách lẫn thời gian di chuyển đều mất một lúc mới hiển thị ở màn chi tiết   Trung bình   **Đã xác nhận, sửa và kiểm tra lại thật 2026-11-26** — nguyên nhân thật: `useCurrentLocation()` được gọi độc lập ở cả `explore.tsx` và `place-detail.tsx`, mỗi lần một màn hình mới mount lại tự xin GPS từ đầu (dù Khám phá vừa lấy xong vài giây trước) — việc lấy GPS thật (`getCurrentPositionAsync`) luôn mất vài giây, không phải lỗi logic tính toán. Đã sửa: chuyển `useCurrentLocation` thành `CurrentLocationProvider` dùng chung (Context), chỉ xin GPS **một lần** cho cả phiên dùng app (sau khi đăng nhập + ghép Couple), các màn hình sau đó dùng lại vị trí đã có sẵn thay vì xin lại. Chủ dự án xác nhận lại trên thiết bị thật — nhanh hơn, đóng bug hoàn toàn.   M5-005
  BUG-016   M6: blueprint mục 5.2 yêu cầu lấy "địa chỉ người yêu" khi bật `pickupPartnerFirst`, nhưng `private_places` được thiết kế owner-only từ M3 (BUG-011) — người yêu không đọc được địa chỉ của nhau dù cùng Couple, đúng chủ đích bảo vệ riêng tư   Trung bình (xung đột thiết kế, không phải lỗi runtime)   **Đã xử lý 2026-11-27** — không phá vỡ thiết kế owner-only (không đổi schema, không thêm quyền đọc chéo). Giải pháp: người tạo lịch trình tự nhập địa chỉ đón ngay trong form Planner cho một lần tạo lịch trình (không lưu lại, không chia sẻ) — về bản chất là họ tự gõ một địa chỉ họ biết, không phải đọc dữ liệu riêng tư của người yêu. Không cần hỏi lại chủ dự án vì không làm giảm quyền riêng tư đã có, chỉ thêm cách nhập thủ công cho một tính năng mới.   M6-006
  BUG-017   Chủ dự án báo (test thật trên điện thoại): chọn "Vị trí hiện tại" ở Planner, đã cấp quyền vị trí nhưng vẫn báo "không lấy được vị trí", không tạo được lịch trình   Trung bình   **Đã xác nhận + sửa 2026-11-27** — hỏi lại xác định rõ: quyền đã cấp (không phải lỗi quyền), `getCurrentPositionAsync` vẫn lỗi (thường do tín hiệu GPS yếu trong nhà hoặc dịch vụ định vị hệ thống chậm/tắt — xác nhận bằng tài liệu chính thức expo-location bản cài đặt thật, SDK 58.22). Đã sửa 2 việc: (1) thêm bước thử `getLastKnownPositionAsync` (vị trí đã biết gần nhất của máy, vẫn là vị trí thật) trước khi báo lỗi hẳn; (2) thêm nút "Thử lấy vị trí lại" ngay trong form Planner (trước đây màn này không có nút thử lại dù Khám phá/Chi tiết địa điểm đã có).   M6-001

## 11. Kết quả kiểm tra gần nhất

  Ngày         Lệnh/kiểm tra                                 Kết quả   Ghi chú
  ------------ --------------------------------------------- --------- -------------------------------
  2026-11-09   `npm run lint` (`expo lint`)                  PASS      0 lỗi, 0 cảnh báo
  2026-11-09   `npm run typecheck` (`tsc --noEmit`)          PASS      
  2026-11-09   `npm test` (Jest, `jest-expo`)                PASS      2/2 test (Button component)
  2026-11-09   `npm run format:check` (Prettier)             PASS      
  2026-11-09   `npx expo-doctor`                             PASS      20/20 checks
  2026-11-09   `npx expo export --platform android`          PASS      1750 modules, không lỗi
  2026-11-09   `npx expo export --platform ios`              PASS      Bundle thành công
  2026-11-09   `npx expo start` + tải dev bundle qua HTTP     PASS      HTTP 200, ~6MB, Metro chạy ổn định
  2026-11-09   Chạy trên Android emulator/thiết bị thật       CHƯA CHẠY  Không có thiết bị/máy ảo trong môi trường này
  2026-11-09   Chạy trên iOS simulator/thiết bị thật          CHƯA CHẠY  Không có thiết bị/máy ảo trong môi trường này
  2026-11-11   `npm run lint`, `npm run typecheck`, `npm test` (sau khi đổi bảng màu)   PASS   Sau khi sửa `colors.ts`, `Button.tsx`, `Chip.tsx`, `planner.tsx`, `(tabs)/_layout.tsx`
  2026-11-11   Đăng ký tài khoản thật qua Expo Web + Playwright (email mailinator, project Supabase thật)   PASS   HTTP 200 `/auth/v1/signup`, hiện đúng màn "Kiểm tra email"
  2026-11-11   Đăng nhập sai mật khẩu qua Expo Web + Playwright   PASS   HTTP 400, hiện lỗi "Email hoặc mật khẩu không đúng." (đã dịch, trước đó là tiếng Anh)
  2026-11-11   `npx expo-doctor` (sau khi thêm Supabase deps)   19/20 PASS   1 cảnh báo patch version lệch nhẹ (không khẩn cấp, chưa cập nhật)
  2026-11-16   `npm run lint`/`typecheck`/`format:check` (sau khi làm lại UI)   PASS   Không lỗi sau khi viết lại 5 màn hình + màn Itinerary mới
  2026-11-16   `npm test` — 2 test Button + 6 smoke test màn hình mới   PASS (8/8)   Render Home/Planner/Itinerary/Explore/Dates/Memories không crash
  2026-11-16   `npx expo export --platform android` và `--platform ios` (sau khi làm lại UI)   PASS   Bundle thành công cả hai nền tảng
  2026-11-16   Xác nhận hình ảnh trực quan qua trình duyệt (sau cổng đăng nhập)   **CHƯA LÀM ĐƯỢC**   Thử tạm tắt auth gate để chụp ảnh đã bị hệ thống an toàn chặn (đúng); chủ dự án cần tự xem
  2026-11-16   `npx expo lint`, `npx tsc --noEmit` (sau khi thêm Couple feature)   PASS   Phát hiện + sửa 1 lỗi lint thật (`react-hooks/set-state-in-effect` ở `CoupleProvider.tsx`, sửa bằng `queueMicrotask`)
  2026-11-16   `npm test` (sau khi thêm Couple feature + 3 màn hình onboarding)   PASS (11/11)   Phải thêm `jest.setup.js` (mock `@react-native-async-storage/async-storage` theo hướng dẫn chính thức của thư viện + nạp `.env` bằng `@expo/env` để Supabase client không throw lúc test)
  2026-11-16   Integration test qua Expo Web + Playwright, 2 tài khoản test thật, với Supabase project thật   **PASS — `create_couple`, `create_couple_invitation`, `accept_couple_invitation` đều HTTP 200**   Phát hiện + sửa 1 lỗi thật (thiếu `extensions` trong search_path của `pgcrypto`); CHƯA chạy trên 2 thiết bị di động thật (xem M2-008)
  2026-11-18   Test logic `places-search` (script Node độc lập, gọi Nominatim thật) — 5 test case validate + tìm kiếm thật   PASS — tất cả đúng kỳ vọng   Phát hiện + sửa 1 lỗi thật (fallback tên địa điểm rỗng)
  2026-11-18   Chủ dự án deploy Edge Function `places-search` qua Supabase Dashboard; Claude gọi thử bằng request thật   **FAIL — HTTP 403 từ Nominatim** (chặn IP server Supabase)   Phát hiện lỗi hạ tầng thật, chỉ thấy được khi deploy + gọi thật — đã sửa bằng cách chuyển gọi Nominatim sang phía client
  2026-11-18   `npx expo lint`, `npx tsc --noEmit`, `npm test` (sau khi thêm M4 places search + expo-location)   PASS (13/13)   Loại `supabase/functions/**` khỏi `tsconfig.json` (Deno runtime, không chung type với app); thêm mock `expo-location` vào `jest.setup.js`
  2026-11-18   Sự cố môi trường dev khi chủ dự án mở app trên điện thoại: (1) server Git Bash bị crash `EMFILE: too many open files` (Git Bash/MINGW64 giới hạn 3200 file mở, dự án đã lớn); (2) PowerShell chặn `npm.ps1` theo execution policy mặc định; (3) `expo start --tunnel ngrok` lỗi vì tự cài `@expo/ngrok` kiểu global không được CLI nhận ra   Đã sửa cả 3: (1) khởi động lại server; (2) dùng `npm.cmd`/`npx.cmd` thay vì gọi thẳng `npm`/`npx` trong PowerShell; (3) cài `@expo/ngrok` làm devDependency local thay vì global   Xem mục 12 "Quyết định kỹ thuật" — khuyến nghị chạy `npm run start` bằng PowerShell (qua `npm.cmd`) thay vì Git Bash trên máy chủ dự án
  2026-11-18   M4-004/005 (kiểm tra thật trên thiết bị)   Chủ dự án mở app qua Expo Go trên điện thoại Android thật, xin quyền vị trí, chọn danh mục "Café"   **PASS — hiện đúng địa điểm thật** (AHA Cafe, Trang Cafe, Cafe 15, Cafe Năng... kèm địa chỉ đầy đủ), xác nhận bằng ảnh chụp màn hình thật   M4-004/005 chuyển DONE
  2026-11-26   Test logic `computeRoute` (script Node độc lập, gọi OSRM thật với toạ độ Hà Nội) — 4 phương tiện + 2 ca lỗi (toạ độ không hợp lệ, quá xa)   PASS — tất cả đúng kỳ vọng (DRIVE số liệu thật, TWO_WHEELER/WALK có `isEstimate: true`, TRANSIT báo lỗi)   Phát hiện thật: OSRM demo server trả cùng số liệu cho cả 3 profile driving/walking/cycling
  2026-11-26   `npx tsc --noEmit`, `npx expo lint`, `npm test` (sau khi thêm `computeRoute.ts` + nối vào `place-detail.tsx`)   PASS (14/14, 0 lỗi lint)   Sửa 1 cảnh báo lint thật (`@typescript-eslint/array-type`) và 1 lỗi lint thật (`react-hooks/set-state-in-effect`, sửa bằng `queueMicrotask` theo đúng mẫu đã dùng trước đó)
  2026-11-27   Test logic `generateItinerary`/xoá chặng (2 script Node độc lập, gọi thật Nominatim + OSRM với toạ độ Hà Nội)   PASS — sinh lịch trình 4 điểm hợp lệ đúng khung giờ, khung giờ hẹp trả về 0 điểm đúng kỳ vọng; xoá chặng giữa/chặng đầu tính lại đúng giờ và tuyến   Không có lỗi phát sinh
  2026-11-27   Migration `supabase/migrations/20261127000001_date_plans.sql` — chủ dự án chạy qua SQL Editor; Claude test trực tiếp RPC `save_date_plan` + RLS qua REST API (tài khoản test có sẵn)   **PASS toàn bộ** — RPC ghi đúng (1 chặng đón + 2 chặng hoạt động), tự đọc lại đúng dữ liệu, chặng "đón người yêu" lưu địa chỉ NULL đúng thiết kế riêng tư, chặn đúng `couple_id` không phải thành viên (HTTP 400), RLS chặn đúng tài khoản thứ 3 đọc/ghi (0 dòng, HTTP 400)   M6-012 xác nhận DONE hoàn toàn
  2026-11-27   `datePlans.ts` (M7-004) — 2 script Node gọi thật REST API Supabase: query embed `itinerary_stops(count)`, đọc chi tiết 1 lịch trình + stops   **PASS toàn bộ** — embed count trả đúng (3), đọc chi tiết đúng 3 chặng theo thứ tự `sequence`   Dùng lại lịch trình test đã tạo ở bước kiểm tra M6-012
  2026-11-27   Migration `supabase/migrations/20261127000002_date_plan_status.sql` — chủ dự án chạy qua SQL Editor; Claude test trực tiếp RPC `update_date_plan_status` qua REST API (4 ca: hợp lệ, trạng thái sai, plan không tồn tại, tài khoản không liên quan)   **PASS toàn bộ** — đổi trạng thái thật thành công (`version` tăng đúng), cả 3 ca còn lại đều bị chặn đúng (HTTP 400 với mã lỗi rõ ràng)   M7-005 xác nhận DONE hoàn toàn
  2026-11-27   M8-001..005: script hồi quy đầu-cuối — đăng nhập thật, đọc Couple thật, tìm địa điểm Nominatim thật, tính route OSRM thật, tạo + đổi trạng thái lịch trình thật   **PASS toàn bộ**, không phát hiện lỗi mới trong code hiện tại   Phát hiện: Supabase free tier giới hạn email xác nhận/giờ, gặp HTTP 429 khi thử tạo 2 tài khoản test liên tiếp trong vài giây — không phải lỗi app
  2026-11-27   M8-007: audit bảo mật/secret toàn bộ repo (grep + kiểm tra migration)   **PASS toàn bộ** — không có secret bị lộ, RLS đầy đủ, mọi RPC an toàn   Chi tiết ở mục 4 (M8-007)
  2026-11-27   Migration `supabase/migrations/20261127000003_date_plans_realtime.sql` — chủ dự án chạy qua SQL Editor; Claude test thật bằng script Node (`@supabase/supabase-js`): đăng nhập, tạo 1 lịch trình thử, mở kênh Realtime, gọi RPC đổi trạng thái   **PASS** — nhận đúng sự kiện `UPDATE` qua kênh Realtime dưới 1 giây sau khi RPC chạy xong   M7-002 xác nhận DONE ở tầng dữ liệu; còn lịch trình thử "Realtime verify test" trong Couple test cần chủ dự án xoá (SQL dọn dẹp ghi ở mục 4, M7-002)
  2026-11-27   Migration `supabase/migrations/20261127000004_date_plan_notes.sql` — chủ dự án chạy qua SQL Editor; Claude test thật bằng script Node (4 ca: ghi bình thường, chuỗi rỗng, quá 2000 ký tự, `plan_id` sai)   **PASS toàn bộ (7/7 assertion)** — ghi/đọc đúng, `version` tăng đúng, chuỗi rỗng thành `NULL`, 2 ca lỗi đều bị chặn đúng mã lỗi   M7-007 xác nhận DONE ở tầng dữ liệu; còn lịch trình thử "Notes verify test" cần chủ dự án xoá nếu muốn (SQL ghi ở mục 4, M7-007)

Các loại kiểm tra cần phân biệt: - Lint. - Typecheck. - Unit test. -
Integration test. - Build. - Chạy trên Android emulator/thiết bị thật. -
Chạy trên iOS simulator/thiết bị thật.

## 12. Quyết định kỹ thuật

Ghi các quyết định quan trọng để Claude ở phiên sau không tự thay đổi:

  Ngày         Quyết định                                                      Lý do                                                             Tác động
  ------------ --------------------------------------------------------------- ------------------------------------------------------------------ --------------------------------
  2026-11-09   Routes sống ở `src/app/` thay vì `app/` ở gốc repo               Quy ước mặc định mới của `create-expo-app@latest` SDK 58            Khác với cây thư mục tham khảo ở blueprint mục 10 (blueprint cho phép điều chỉnh có lý do)
  2026-11-09   ESLint ghim ở `^9.39.5`, không dùng bản mới nhất `10.x`          `eslint-config-expo@58.0.4` phụ thuộc plugin chưa hỗ trợ ESLint 10  Cần theo dõi khi Expo cập nhật eslint-config-expo để nâng lên ESLint 10 sau
  2026-11-09   Không dùng NativeWind/Tailwind, dùng `StyleSheet` thuần          Giảm dependency, tránh rủi ro tương thích với React 19.3/React Compiler  Có thể xem xét lại nếu khối lượng style tăng nhiều
  2026-11-09   Không tải font tuỳ chỉnh                                        Font hệ thống đã hỗ trợ đầy đủ tiếng Việt                           Không ảnh hưởng, tiết kiệm asset
  2026-11-11   Áp dụng 4 tài liệu đặc tả mới trong `docs/` làm nguồn tham chiếu chính thức (sau blueprint, trước PROGRESS.md)   Chủ dự án yêu cầu tích hợp bộ tài liệu thiết kế chi tiết hơn   Đã cập nhật `CLAUDE.md` mục 1-2
  2026-11-11   Theme dùng bảng màu `docs/UI_DESIGN_SPEC.md` ("Cute Romantic"), không dùng bảng màu blueprint gốc nữa   Chủ dự án xác nhận qua AskUserQuestion   `src/theme/colors.ts` đã đổi; nếu cần bảng màu khác phải xác nhận lại
  2026-11-11   Schema M2 dùng tên bảng/cột theo `docs/DATABASE_SCHEMA.md`, nhưng KHÔNG thêm `status` cho couple_members hay mã hoá địa chỉ ở giai đoạn này   Chủ dự án chọn phương án "kết hợp tối thiểu" — tránh làm phức tạp M2 khi M3/M7 chưa tới   Migration đã cập nhật; M7 sẽ cần thêm cột `status` sau
  2026-11-11   Ảnh kỷ niệm (Memories) và luồng rời-couple chính thức thuộc phạm vi MVP (trước đó blueprint để sau MVP)   Chủ dự án xác nhận qua AskUserQuestion   Mở rộng phạm vi M7; cần cập nhật `docs/PRODUCT_SPEC.md` khi triển khai M7
  2026-11-11   Lưu session Supabase bằng `@react-native-async-storage/async-storage`, không dùng `expo-secure-store` như stack blueprint gợi ý chung   Session có thể vượt giới hạn ~2048 byte/entry của SecureStore trên iOS; khớp hướng dẫn chính thức của Supabase cho Expo   Không ảnh hưởng bảo mật đáng kể cho app 2 người dùng
  2026-11-11   `app.json` `web.output` đổi từ `"server"` sang `"static"`                        SSR làm crash khi Supabase client đọc storage lúc không có `window`; web chỉ dùng để Claude xem trước, không phải nền tảng mục tiêu   Không ảnh hưởng build Android/iOS thật
  2026-11-16   Bảng màu đổi lần 2, khớp chính xác theo file mockup thật (`src/UI/*.html`) thay vì xấp xỉ theo tài liệu đặc tả   Chủ dự án tự cung cấp mockup chi tiết hơn docs/UI_DESIGN_SPEC.md   `src/theme/colors.ts` là nguồn màu chính thức mới nhất — không tự đổi lại nếu chưa có mockup mới
  2026-11-16   Giữ nhãn tab bar bằng tiếng Việt dù mockup gốc dùng tiếng Anh (Home/Planner/...)   Quy tắc CLAUDE.md mục 6 "giao diện tiếng Việt" là bắt buộc, ưu tiên hơn fidelity hình ảnh   Không đổi nhãn tab theo mockup nếu mockup tiếp tục dùng tiếng Anh
  2026-11-16   Dùng `formatVnd()` tự viết thay cho `Number.toLocaleString('vi-VN')`                Tránh phụ thuộc dữ liệu Intl/ICU đầy đủ trên Hermes (rủi ro chưa kiểm chứng được trên thiết bị thật)   Áp dụng cho mọi chỗ hiển thị tiền VND sau này
  2026-11-17   M3: `private_places` KHÔNG mã hoá tầng ứng dụng, chỉ dựa vào RLS (BUG-002)   Chủ dự án xác nhận qua AskUserQuestion — ưu tiên đơn giản cho app 2 người dùng   Có thể nâng cấp lên mã hoá/KMS sau nếu mở rộng quy mô người dùng
  2026-11-17   M3: `private_places` owner-only (cột `user_id`, không có `couple_id`) — người yêu không đọc được dù cùng Couple (BUG-011)   Theo docs/DATABASE_SCHEMA.md mục 3.7/5 (chi tiết hơn blueprint), ưu tiên an toàn riêng tư theo CLAUDE.md mục 8   Nếu sau này muốn người yêu xem được địa chỉ của nhau, cần đổi thiết kế + hỏi lại chủ dự án
  2026-11-17   M3: `default_radius_m` lưu mét trong DB, transport mode lưu UPPERCASE (`DRIVE/TWO_WHEELER/WALK/TRANSIT`) (BUG-005, BUG-006)   Mét khớp quy ước DATABASE_SCHEMA.md; UPPERCASE khớp enum thật của Google Routes API (gọi ở M5/M6), tránh thêm tầng dịch nghĩa   UI vẫn hiển thị km cho người dùng; không đổi giá trị transport mode khi nối Routes API thật
  2026-11-18   M4: đổi nguồn tìm địa điểm sang OpenStreetMap, dùng Nominatim (không dùng Overpass API vì các mirror công khai đều không kết nối được) thay Google Places (BUG-012)   Chủ dự án không có thẻ thanh toán, xác nhận qua AskUserQuestion   `provider` lưu `"openstreetmap"` thay vì `"google_places"`; rating/review/giờ mở cửa sẽ null ở hầu hết địa điểm — UI phải hiển thị "không có dữ liệu", không bịa. Cân nhắc lại khi tới M5 (Routes API) vì Google Routes cũng cần billing.
  2026-11-18   M4: 4 danh mục khám phá (Café/Nhà hàng/Chụp ảnh/Vui chơi) map sang từ khoá tìm kiếm tiếng Anh (`cafe`/`restaurant`/`tourist attraction`/`entertainment`) khi gọi Nominatim   Nominatim khớp tag OSM tiếng Anh tốt hơn nhãn tiếng Việt hiển thị cho người dùng; nhãn UI không đổi   `CATEGORY_SEARCH_TERMS` trong `src/app/(tabs)/explore.tsx` — "Chụp ảnh"/"Vui chơi" là suy đoán hợp lý (không có category OSM khớp chính xác), có thể cần tinh chỉnh sau khi thấy kết quả thật
  2026-11-18   M4: gọi Nominatim trực tiếp từ app (client), KHÔNG qua Supabase Edge Function như kế hoạch ban đầu ở `docs/API_INTEGRATION_SPEC.md`   Nominatim trả về HTTP 403 khi gọi từ IP server của Supabase (chặn IP cloud/datacenter) — đã deploy thử và xác nhận lỗi thật, không phải suy đoán   An toàn vì Nominatim không cần secret key; nếu sau này đổi provider cần secret (ví dụ quay lại Google), phải làm lại qua Edge Function
  2026-11-18   Máy chủ dự án: chạy `npm run start`/`npx expo` bằng PowerShell (qua `npm.cmd`/`npx.cmd`), KHÔNG dùng Git Bash làm terminal chạy dev server   Git Bash (MINGW64) trên máy này giới hạn cứng 3200 file mở cùng lúc (`ulimit -n`/`ulimit -Hn` đều 3200, không nâng được) — Metro bundler crash `EMFILE` khi project đủ lớn. PowerShell mặc định chặn file `.ps1` (execution policy) nên phải gọi `.cmd` thẳng thay vì `npm`/`npx` trơn.   Nếu PowerShell cũng gặp EMFILE sau này, cài Watchman (watchman.github.io) là giải pháp triệt để hơn, chưa cần thiết lúc này
  2026-11-26   `npm run dev` chạy `expo start --tunnel ngrok` (thêm script cố định vào `package.json`)   Chủ dự án yêu cầu để lần sau không phải gõ lại lệnh dài; tunnel ngrok là cách duy nhất quét QR ổn định được xác nhận trên mạng của chủ dự án   Chủ dự án chạy `npm run dev` thay vì `npm start` khi cần quét QR qua điện thoại
  2026-11-26   M5: dùng OSRM (máy chủ demo công khai `router.project-osrm.org`) thay Google Routes API cho khoảng cách/thời gian di chuyển (BUG-014), gọi trực tiếp từ app như Nominatim (M4), không qua Edge Function   Chủ dự án xác nhận qua AskUserQuestion; OSRM không cần API key bí mật nên không cần giấu sau server   `src/features/routes/computeRoute.ts`; DRIVE là số liệu thật duy nhất, TWO_WHEELER/WALK là ước tính có ghi chú rõ, TRANSIT không hỗ trợ — không tự đổi cách xử lý này nếu chưa có provider mới hỗ trợ đa phương tiện thật
  2026-11-27   M6: bộ lập lịch trình KHÔNG dùng ngân sách (`budgetVnd`) để lọc/ước tính chi phí từng điểm   OpenStreetMap không có dữ liệu giá/rating cho hầu hết địa điểm (đã biết từ M4) — không bịa giá để "làm cho có vẻ hoạt động"   Ngân sách người dùng nhập chỉ hiển thị lại để tham khảo; nếu cần lọc theo ngân sách thật, phải có nguồn dữ liệu giá khác (chưa có kế hoạch)
  2026-11-27   M6: "đón người yêu trước" dùng địa chỉ người tạo TỰ NHẬP trong form (không lưu, không đọc `private_places` của người yêu) — xem BUG-016   Giữ nguyên thiết kế owner-only của `private_places` (BUG-011); không cần đổi schema hay quyền đọc chéo để có tính năng này   Nếu sau này chủ dự án muốn lưu lại "địa chỉ đón" để dùng lại nhiều lần, cần thiết kế cơ chế chia sẻ có kiểm soát (ví dụ cờ "chia sẻ với người yêu" trên từng địa chỉ) — chưa làm, cần hỏi lại khi đó
  2026-11-27   M6: ô "Điểm bắt đầu" trong Planner đổi từ chọn theo NHÃN sang chọn theo ID; thêm lựa chọn thật "Vị trí hiện tại" thay cho placeholder "Tự chọn điểm khác" chưa có hành động   Chọn theo nhãn bị lỗi khi 2 địa chỉ trùng tên; placeholder cũ không hoạt động thật (M3 chưa có M5 để lấy vị trí hiện tại, giờ đã có)   Không ảnh hưởng dữ liệu đã lưu, chỉ đổi cách chọn trong UI
  2026-11-27   M6: `date_plans`/`itinerary_stops` dùng cột tiền hậu tố `_vnd` (bigint) thay vì `_minor` như `docs/DATABASE_SCHEMA.md` gợi ý   Khớp quy ước đã dùng xuyên suốt từ M3 (`couple_preferences.default_budget_vnd`) — không thêm tầng "minor unit" mới chỉ dùng ở 2 cột này   Mức độ nhỏ, Claude tự quyết theo CLAUDE.md, không cần hỏi lại
  2026-11-27   M6: ghi `date_plans`/`itinerary_stops` CHỈ qua RPC `save_date_plan` (security definer), không có RLS policy insert trực tiếp cho client   Giống mẫu `create_couple`/`create_couple_invitation` — ghi nguyên tử 1 plan + nhiều stops trong 1 transaction, tránh ghi dở dang nếu lỗi giữa chừng   Nếu sau này cần client tự insert/update (ví dụ M7 sửa lịch trình), phải thêm RLS policy hoặc RPC mới tương ứng
  2026-11-27   M6-011: ban đầu chỉ làm "xoá chặng" (tính lại tuyến/giờ thật qua OSRM), để "thêm chặng"/"sắp xếp lại thứ tự" pending   Xoá chặng là thao tác đơn giản nhất, giá trị cao nhất trong thời gian cho phép ban đầu; để pending theo yêu cầu chủ dự án ("cái nào chưa làm được thì để pending")   **Cập nhật cùng ngày**: đã làm nốt "thêm chặng" (tìm địa điểm thật gần chặng cuối) và "sắp xếp lại" (nút lên/xuống) — M6-011 nay đã DONE hoàn toàn, xem Work Log cùng ngày
  2026-11-27   M7-004: tab "Lịch của chúng ta" chia sắp tới/đã qua theo so sánh `starts_at` với giờ hiện tại, KHÔNG theo `status`   Chưa có hành động nào để người dùng tự đổi `status` (xem M7-005 phần chưa làm) — nếu chia theo status, mọi lịch trình (luôn ở `draft`) sẽ rơi vào "sắp tới" kể cả đã diễn ra   **Cập nhật 2026-11-27 (M7-006)**: đã kết hợp cả hai tiêu chí — `completed`/`cancelled` HOẶC đã quá giờ đều tính là "đã qua"
  2026-11-27   M7-004: xoá các export mock lịch trình không còn dùng (`mockItineraries`, `mockUpcomingItinerary`, `mockItineraryStops`, `mockItineraryTotals`, type `MockItinerary`/`MockItineraryStop`) khỏi `src/constants/mock-data.ts`   Không còn màn hình nào tham chiếu sau khi `dates.tsx`/`index.tsx`/`itinerary-result.tsx` đã chuyển sang dữ liệu thật — xác nhận bằng grep toàn bộ `src/` trước khi xoá   Không ảnh hưởng chức năng nào đang hoạt động

## 13. Việc tiếp theo

Claude luôn cập nhật tối đa 3 việc tiếp theo theo thứ tự ưu tiên:

1.  **Cài thử file APK Android** (M8-009, cả 2 migration U-013/U-014 đều
    đã chạy + kiểm tra thật xong) tại
    `https://expo.dev/artifacts/eas/5_92H74vXP0y2D_jwk8OOywTMFhm6d5U7rzPb2asSmg.apk`
    — Claude chưa thể tự xác nhận app chạy đúng ngoài thiết bị thật
    (CLAUDE.md mục 10). Tiện thể có thể xoá 2 lịch trình thử ("Realtime
    verify test", "Notes verify test") bằng SQL ghi ở mục 4 (M7-002,
    M7-007), không bắt buộc.
2.  **M8-006/008 (BLOCKED)**: cần chủ dự án tự mở app trên điện thoại
    thật để xác nhận trực quan — đồng bộ tức thời giữa 2 thiết bị, lịch
    sử gộp status/ngày, ghi chú buổi hẹn (M7-002/006/007 đã xác nhận
    đúng ở tầng dữ liệu, lý tưởng 1 Android + 1 iOS nếu có), và layout
    hiển thị đúng trên máy của mình. Nhân tiện xác nhận luôn: (a) bản
    sửa BUG-017 (lấy vị trí hiện tại); (b) tạo/sửa/lưu lịch trình; (c)
    đánh dấu hoàn thành/huỷ lịch trình — tất cả đã PASS qua script gọi
    API thật (mục 11) nhưng chưa thử qua giao diện thật.
3.  **4 việc đều cần chủ dự án xác nhận trước khi Claude làm tiếp** (CLAUDE.md
    mục 8, 9 — không tự ý vì đều liên quan tài khoản mới/chi phí/chính
    sách dữ liệu):
    -   **M7-009 (ảnh kỷ niệm)** — chính thức thuộc MVP từ 2026-11-11
        nhưng vừa phát hiện chưa từng làm (xem mục 4); cần bật Supabase
        Storage + khối lượng việc tương đối lớn.
    -   **M7-010 (rời Couple)** — cũng thuộc MVP, nhưng cần chủ dự án
        quyết định chính sách dữ liệu chung trước (xoá/giữ/khoá khi 1
        người rời đi).
    -   **M6-007..009 (tích hợp AI)** — cần chọn provider, có thể phát
        sinh chi phí. Không bắt buộc để app dùng được (deterministic
        planner đã chạy độc lập).
    -   **M8-010 (build iOS)** — cần thêm Apple Developer account (phí
        hàng năm).

Việc khác (không nằm trong 3 ưu tiên nhưng cần nhớ):

-   M5-006 (DEFERRED) — vẽ tuyến đường lên bản đồ, không bắt buộc cho MVP.
-   M2-008 (DEFERRED) — chủ dự án tự thử luồng Couple trên 2 thiết bị thật
    khi có đủ thiết bị.
-   Supabase free tier tự tạm dừng project sau một thời gian không hoạt
    động — nếu thấy lỗi kết nối, kiểm tra Dashboard xem project có đang
    "paused" không, bấm "Resume project" là đủ (không mất dữ liệu).

## 14. Mẫu báo cáo cuối phiên

``` md
### Session Report — YYYY-MM-DD

**Milestone:** Mx
**Trạng thái:** Hoàn thành / Đang làm / Bị chặn

**Đã hoàn thành**
- [Task ID] ...

**Đã thay đổi**
- `path/to/file` — mô tả.

**Đã kiểm tra**
- `npm run lint` — PASS/FAIL/NOT RUN
- `npm run typecheck` — PASS/FAIL/NOT RUN
- `npm test` — PASS/FAIL/NOT RUN
- Thiết bị — Android/iOS/Chưa thử

**Còn dang dở**
- ...

**Cần chủ dự án**
- ...

**Tiếp theo**
1. ...
2. ...
3. ...
```

------------------------------------------------------------------------

## 15. Nguyên tắc cuối cùng

-   Đây là file trạng thái sống, không phải tài liệu viết một lần.
-   Claude phải cập nhật sau mỗi task độc lập.
-   Không xóa lịch sử công việc cũ.
-   Không tự đánh dấu hoàn thành.
-   Trạng thái phải phản ánh đúng code hiện tại.
-   Khi mở phiên mới, đọc file này để tiếp tục đúng vị trí.
