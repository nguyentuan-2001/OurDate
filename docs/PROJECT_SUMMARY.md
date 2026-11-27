# Tóm tắt toàn bộ dự án — từ lúc bắt đầu đến nay (cập nhật 2026-11-26)

> File này tóm tắt lại **toàn bộ hành trình dự án từ Milestone 0 đến nay**
> (không chỉ một phiên chat gần nhất), để một phiên Claude Code khác (hoặc
> chính chủ dự án) đọc lại nhanh mà không cần lục lại toàn bộ lịch sử chat
> hay đọc hết `PROGRESS.md` (hơn 1000 dòng). **`PROGRESS.md` vẫn là nguồn
> trạng thái chính thức** — file này chỉ là bản tường thuật dễ đọc hơn,
> tổng hợp lại các quyết định và sự kiện quan trọng nhất. Nếu hai file mâu
> thuẫn, tin theo `PROGRESS.md`.

## 1. Our Date là gì

Ứng dụng di động (Expo + React Native + TypeScript, Expo Router) dành cho
**hai người yêu nhau** lên kế hoạch hẹn hò cùng nhau: tìm địa điểm, tạo
lịch trình (có AI hỗ trợ ở Milestone 6), lưu địa chỉ riêng tư/sở thích,
xem khoảng cách/thời gian di chuyển, lưu kỷ niệm. Giao diện hoàn toàn
tiếng Việt. Backend dùng Supabase (Postgres + Auth + RLS). Vì chỉ phục vụ
2 người dùng ban đầu, toàn bộ quyết định kỹ thuật ưu tiên **đơn giản, rẻ/
miễn phí, dễ bảo trì** hơn là mở rộng quy mô (CLAUDE.md mục 1).

## 2. Chủ đề xuyên suốt quan trọng nhất: không có thẻ thanh toán

Khoảng giữa Milestone 4, phát hiện ra **chủ dự án không có thẻ tín dụng/
ghi nợ** — trong khi Google Cloud (nền tảng cho Google Maps Platform:
Places API, Maps SDK, Routes API) bắt buộc phải liên kết thẻ thanh toán để
bật BẤT KỲ API nào, kể cả khi vẫn nằm trong hạn mức miễn phí hàng tháng.
Đây là ràng buộc cứng của Google, không phải vấn đề kỹ thuật có thể lách
qua.

Hệ quả: toàn bộ phần bản đồ/địa điểm/định tuyến ban đầu định dùng Google
phải đổi sang giải pháp **OpenStreetMap, hoàn toàn miễn phí, không cần
thẻ**, chia làm 3 lần pivot riêng biệt (mỗi lần đều hỏi xác nhận chủ dự án
qua `AskUserQuestion` trước khi đổi):

| # | Việc cần làm | Dự định ban đầu | Đã đổi sang | Milestone | Mã lỗi |
|---|---|---|---|---|---|
| 1 | Tìm địa điểm | Google Places API | **Nominatim** (nominatim.openstreetmap.org) | M4 | BUG-012 |
| 2 | Hiển thị bản đồ | `react-native-maps` (bắt buộc Google Maps SDK trên Android) | **WebView + Leaflet.js** + tile OpenStreetMap công khai | M5 | BUG-013 |
| 3 | Khoảng cách/thời gian di chuyển | Google Routes API | **OSRM** (Open Source Routing Machine, máy chủ demo công khai) | M5 | BUG-014 |

Điểm chung cả 3 lần đổi:

- Không cần tài khoản, không cần API key bí mật, không cần billing.
- Đánh đổi dữ liệu thật: OSM không có rating/review/giờ mở cửa chuẩn hoá
  cho mọi địa điểm như Google — app hiển thị "không có dữ liệu" thay vì
  bịa (đúng CLAUDE.md mục 7). OSRM (pivot #3) chỉ thực sự tính tuyến cho
  **ô tô** (đã xác minh bằng curl: gọi 3 profile driving/walking/cycling
  cùng toạ độ trả về y hệt số liệu) — xe máy/đi bộ dùng ước tính có ghi
  chú rõ (`isEstimate: true` + `note`), phương tiện công cộng báo lỗi rõ
  ràng thay vì bịa số liệu.
- Vì không cần giấu secret key, cả 3 dịch vụ đều **gọi trực tiếp từ app**
  (client), không qua Supabase Edge Function. Một Edge Function
  (`places-search`) từng deploy thử rồi xoá đi vì Nominatim chặn IP server
  của Supabase (lỗi 403) trong khi gọi trực tiếp từ điện thoại thì không
  sao — bài học này áp dụng luôn cho pivot #3 (không thử Edge Function
  nữa, làm trực tiếp từ đầu).

Chi tiết đầy đủ: `PROGRESS.md` mục 10 (BUG-012/013/014) và mục 12 (Quyết
định kỹ thuật). `docs/API_INTEGRATION_SPEC.md` (mục 6, 7) và
`docs/SETUP.md` đã cập nhật ghi chú đầy đủ về các pivot này — **đừng tự ý
quay lại dùng Google Maps Platform cho bất kỳ phần nào** trừ khi chủ dự án
xác nhận đã có thẻ và muốn đổi lại.

## 3. Hành trình theo từng Milestone

### M0 — Audit repository và kế hoạch (DONE, 2026-11-09)

Repo trống ban đầu, chỉ có `OUR_DATE_BLUEPRINT.md`. Đã khởi tạo Git repo,
scaffold Expo SDK 58 (template `default`, TypeScript, Expo Router, React
19.3, RN 0.88), viết tài liệu dự án (`README.md`, `docs/PRODUCT_SPEC.md`,
`docs/TECHNICAL_ARCHITECTURE.md`, `docs/SETUP.md`).

### M1 — Khởi tạo app và design system (DONE, 2026-11-09, làm lại UI 2026-11-16)

Dựng 5 tab (Trang chủ/AI Date/Khám phá/Lịch hẹn/Kỷ niệm) + màn Itinerary,
design tokens, UI components dùng chung (Button/Input/Card/Chip/...). Dữ
liệu toàn bộ là mock, ghi nhãn rõ.

**2026-11-16**: chủ dự án tự cung cấp 6 file mockup HTML (Tailwind) + ảnh
tổng hợp chi tiết hơn nhiều so với `docs/UI_DESIGN_SPEC.md` → đã viết lại
toàn bộ 5 màn hình + màn Itinerary theo đúng mockup, đổi lại bảng màu
khớp chính xác, thêm 2 minh hoạ SVG (chibi). Giữ nguyên tab bar tiếng Việt
dù mockup dùng tiếng Anh (đúng quy tắc CLAUDE.md, tự quyết không cần hỏi
lại). Chưa xác nhận được hình ảnh trực quan qua trình duyệt vì màn hình
nằm sau cổng đăng nhập — chủ dự án cần tự xem trên thiết bị thật.

### M2 — Authentication và Couple (gần như DONE, M2-008 DEFERRED)

- Đăng ký/đăng nhập/đăng xuất qua Supabase Auth thật — **chủ dự án tự
  đăng ký bằng email thật trên thiết bị của mình và xác nhận thành công**
  (2026-11-11).
- Tạo Couple, tạo mã mời có hạn dùng (RPC `create_couple_invitation`,
  dùng `pgcrypto` để hash token), tham gia Couple bằng mã mời (RPC
  `accept_couple_invitation`, có khoá dòng `FOR UPDATE` tránh race
  condition). Toàn bộ đã test thật bằng 2 tài khoản thật qua Supabase (tự
  động hoá qua Playwright, không phải 2 thiết bị vật lý).
- **Lỗi thật phát hiện khi chạy thật**: `pgcrypto` không nằm trong
  `search_path` mặc định của Supabase (nằm ở schema `extensions`, không
  phải `public`) → lỗi runtime `gen_random_bytes does not exist`. Chỉ phát
  hiện được khi chạy thật, không bắt được bằng lint/typecheck. Đã sửa
  bằng `search_path = public, extensions`.
- **M2-008 (test 2 thiết bị thật) — DEFERRED**: chủ dự án chưa đủ thiết
  bị. Không chặn các milestone khác. Có dữ liệu test vô hại trong Supabase
  thật (Couple "TEST - Playwright E2E", 2 tài khoản mailinator) — chủ dự
  án có thể tự xoá qua Table Editor nếu muốn.

### M3 — Địa chỉ riêng tư và sở thích (DONE, 2026-11-18)

- Trước khi làm, hỏi chủ dự án qua AskUserQuestion về việc có cần mã hoá
  tầng ứng dụng cho địa chỉ riêng tư không (BUG-002) → chủ dự án chọn
  **"Chỉ dùng RLS"**.
- Bảng `private_places` thiết kế **owner-only** (không có `couple_id`) —
  người yêu không đọc được địa chỉ của nhau dù cùng Couple, ưu tiên an
  toàn riêng tư (BUG-011, tự quyết theo CLAUDE.md mục 8, không hỏi lại vì
  an toàn hơn).
- `couple_preferences` (bán kính tìm kiếm, phương tiện mặc định, ngân
  sách, sở thích/điều cần tránh) — dùng chung cho cả Couple.
- **Kiểm tra quyền riêng tư thật (M3-008)**: tạo tài khoản test thứ 3
  hoàn toàn không liên quan, thử đọc trực tiếp qua REST API Supabase →
  **0 dòng cả hai bảng, RLS chặn đúng**.

### M4 — Khám phá địa điểm (DONE toàn bộ, 2026-11-18 → 2026-11-26)

- Tìm địa điểm thật qua Nominatim (xem pivot #1 ở mục 2), debounce 600ms,
  4 danh mục (Café/Nhà hàng/Chụp ảnh/Vui chơi).
- Lưu địa điểm yêu thích thật (bảng `saved_places`, RLS theo couple, có 4
  cột snapshot để không phải gọi lại Nominatim khi hiển thị danh sách).
- Màn hình chi tiết địa điểm: địa chỉ, giờ mở cửa, số điện thoại (bấm gọi
  qua `Linking`), nút lưu yêu thích, nút "Mở trong Google Maps" (link
  thường, không cần API key).
- **Đã xác nhận thật trên điện thoại Android** qua Expo Go: kết quả tìm
  kiếm thật (AHA Cafe, Trang Cafe...), RLS chặn đúng khi test chéo tài
  khoản.

### M5 — Bản đồ và thời gian di chuyển (DONE phần bắt buộc, 2026-11-26)

- **Bản đồ**: WebView + Leaflet.js + tile OpenStreetMap (xem pivot #2 ở
  mục 2). Đã xác nhận hiển thị đúng trên thiết bị thật.
- **Khoảng cách/thời gian di chuyển**: gọi OSRM thật (xem pivot #3 ở mục
  2), cache 10 phút, giới hạn khoảng cách tối đa 100km. Nối vào thẻ
  "Khoảng cách từ vị trí của bạn" ở màn chi tiết địa điểm.
- **Deferred có chủ đích** (không chặn MVP): M5-004 (server-side route
  endpoint, không cần nữa), M5-006 (vẽ tuyến đường/polyline lên bản đồ,
  mới hiển thị dạng chữ).
- **Bug thật phát hiện khi kiểm tra trên thiết bị (BUG-015) — đã sửa và
  xác nhận lại**: chủ dự án báo "đã hiện khoảng cách nhưng thời gian hiển
  thị hơi lâu". Hỏi lại bằng AskUserQuestion để làm rõ → xác định là độ
  trễ hiển thị (cả khoảng cách lẫn thời gian đều chậm), không phải số
  liệu sai. **Nguyên nhân thật**: `useCurrentLocation()` được gọi độc lập
  ở cả tab Khám phá và màn chi tiết địa điểm — mỗi lần mở màn hình mới lại
  tự xin GPS từ đầu (luôn mất vài giây), dù tab Khám phá vừa lấy xong vị
  trí trước đó. **Đã sửa**: chuyển thành `CurrentLocationProvider` (React
  Context) dùng chung một lần cho cả phiên, mount ở `_layout.tsx` chỉ khi
  đã đăng nhập + đã ghép Couple. **Chủ dự án đã xác nhận lại trên thiết bị
  thật — nhanh hơn.**

### M6, M7, M8 — Chưa bắt đầu

- M6 (Planner logic và AI): cần chủ dự án xác nhận chọn provider AI trước
  khi bắt đầu (có thể phát sinh chi phí).
- M7 (Đồng bộ và lịch sử), M8 (Kiểm thử và build): chưa tới.

## 4. Sự cố môi trường dev (Windows) đã gặp và cách xử lý

Các vấn đề về máy phát triển của chủ dự án, không phải lỗi code:

1. **Git Bash (MINGW64) giới hạn cứng `ulimit -n` = 3200 file mở cùng
   lúc** → Metro bundler crash `EMFILE: too many open files` khi project
   đủ lớn. **Fix: dùng PowerShell thay vì Git Bash** để chạy dev server.
2. **PowerShell mặc định chặn file `.ps1`** (execution policy) → lệnh
   `npm`/`npx` trơn lỗi `UnauthorizedAccess`. **Fix: gọi `npm.cmd`/
   `npx.cmd` thẳng.**
3. **`expo start --tunnel` cần đăng nhập Expo** hoặc dùng `--tunnel ngrok`
   tường minh; `@expo/ngrok` tự cài global bị lỗi lặp lại. **Fix: cài
   `@expo/ngrok` làm devDependency local** (`npm.cmd install --save-dev
   @expo/ngrok@4.1.0`).
4. Đã gộp quy trình đã xác nhận hoạt động thành **`npm run dev`** (chạy
   `expo start --tunnel ngrok`, đã thêm vào `package.json`) — dùng khi
   `npm run start` không quét được QR (ví dụ mạng chặn thiết bị thấy
   nhau).
5. Supabase free-tier project tự tạm dừng (pause) sau một thời gian không
   hoạt động — không phải lỗi, chỉ cần bấm "Resume project" trên
   Dashboard, không mất dữ liệu. Đã gặp 2 lần.

## 5. Danh sách lỗi/mâu thuẫn quan trọng đã xử lý (tóm tắt từ `PROGRESS.md` mục 10)

| Mã | Tóm tắt | Mức độ | Trạng thái |
|---|---|---|---|
| BUG-001 | Tên bảng/cột migration khác `DATABASE_SCHEMA.md` | Nghiêm trọng | Đã sửa, theo DATABASE_SCHEMA.md |
| BUG-002 | `DATABASE_SCHEMA.md` yêu cầu mã hoá địa chỉ, blueprint chỉ cần RLS | Nghiêm trọng | Đã xác nhận — chỉ dùng RLS |
| BUG-003 | Bảng màu UI_DESIGN_SPEC.md khác bảng màu đã code | Trung bình | Đã đổi theo UI_DESIGN_SPEC.md (rồi đổi tiếp theo mockup thật ở M1-011) |
| BUG-004 | Memories/rời-couple là MVP hay sau-MVP | Trung bình | Đã xác nhận — đưa vào MVP |
| BUG-005 | Đơn vị bán kính km vs mét | Nhỏ | Đã sửa — DB mét, UI km |
| BUG-006 | Transport mode UPPERCASE vs lowercase | Nhỏ | Đã sửa — dùng UPPERCASE |
| BUG-007 | Thiếu cột `avoid_preferences` | Nhỏ | Đã thêm cột |
| BUG-008 | File UI_DESIGN_SPEC.md trùng | Nhỏ | Đã xoá bản trùng |
| BUG-009 | Tên endpoint backend không khớp giữa blueprint/API spec | Nhỏ | Vẫn mở, chưa cần xử lý |
| BUG-010 | Vệt đen ở đáy màn hình khi chuyển tab | Thấp | Không phải lỗi — khung bundling bình thường của Expo Go |
| BUG-011 | `private_places` owner-only hay couple-wide | Trung bình | Đã chọn owner-only (an toàn hơn) |
| **BUG-012** | **Google Maps Platform cần thẻ thanh toán, chủ dự án không có** | **Nghiêm trọng** | **Đổi Places API → Nominatim** |
| **BUG-013** | **`react-native-maps` trên Android cần Google Maps SDK** | **Nghiêm trọng** | **Đổi → WebView + Leaflet.js** |
| **BUG-014** | **Google Routes API cũng cần billing; OSRM demo chỉ tính tuyến ô tô** | **Trung bình** | **Dùng ước tính có ghi chú cho xe máy/đi bộ** |
| BUG-015 | Khoảng cách/thời gian hiển thị chậm (xin GPS lại mỗi màn hình) | Trung bình | Đã sửa bằng `CurrentLocationProvider` dùng chung, đã xác nhận lại trên thiết bị thật |

## 6. Trạng thái kiểm tra hiện tại

- `npx tsc --noEmit` — PASS. `npx expo lint` — PASS (0 lỗi). `npm test`
  (Jest) — PASS (14/14 test smoke cho toàn bộ màn hình chính).
- Đã kiểm tra thật trên thiết bị Android qua Expo Go (tunnel ngrok): đăng
  ký/đăng nhập thật, tạo/tham gia Couple thật (qua tự động hoá + thật),
  địa chỉ riêng tư/sở thích (RLS test chéo tài khoản), tìm kiếm địa điểm
  thật, lưu yêu thích thật, bản đồ OpenStreetMap, khoảng cách/thời gian
  di chuyển.
- **Chưa kiểm tra trên iOS thật** (chỉ có thiết bị Android để test).
- M2-008 (luồng Couple trên 2 thiết bị thật) vẫn **DEFERRED** — chưa đủ
  thiết bị, không chặn các milestone khác.

## 7. Trạng thái Git

Repository: `github.com/nguyentuan-2001/OurDate`, nhánh `main`, private.
Lịch sử commit chính (mới nhất trước):

```
4ff8f1e Milestone 5: khoang cach/thoi gian di chuyen qua OSRM + sua loi GPS cham
9a9a827 Milestone 5: ban do that qua OpenStreetMap (M5-001/002/008)
abc64f5 Milestone 4 hoan thanh: man hinh chi tiet dia diem (M4-006)
d26202d Milestone 4: hoan thanh luu dia diem yeu thich + cache tim kiem
a212ca0 Milestone 4: tim dia diem that qua OpenStreetMap
2af956a Milestone 3: dia chi rieng tu + cau hinh so thich cua Couple
1c1b8a5 Milestone 1 UI theo mockup that + Milestone 2: tao/moi/tham gia Couple
400f6dc Milestone 2: tich hop tai lieu dac ta moi + auth hoat dong that
```

Tất cả đã push lên `main`, không có gì pending tại thời điểm viết file này
(ngoại trừ chính file này và cập nhật con trỏ trong `PROGRESS.md`, nếu
chưa commit).

## 8. Việc tiếp theo (đúng theo `PROGRESS.md` mục 13)

1. M5-006 (DEFERRED, không bắt buộc) — vẽ tuyến đường lên bản đồ nếu chủ
   dự án muốn.
2. M2-008 (DEFERRED) — test luồng Couple trên 2 thiết bị thật khi có đủ
   thiết bị.
3. **Milestone 6 — Planner logic và AI**: milestone tiếp theo. Cần chủ dự
   án xác nhận chọn provider AI (ví dụ OpenAI) trước khi bắt đầu — đây là
   dịch vụ có thể phát sinh chi phí, phải hỏi rõ trước khi tích hợp
   (CLAUDE.md mục 8, 9).

## 9. Lưu ý quan trọng cho phiên sau

- Đọc `CLAUDE.md` trước, rồi `PROGRESS.md` (đặc biệt mục 3 Bảng tiến độ,
  mục 10 Bug list, mục 12 Quyết định kỹ thuật) để nắm trạng thái chi tiết
  — file này chỉ là bản tóm tắt, không thay thế `PROGRESS.md`.
- **Không tự ý quay lại dùng Google Maps Platform** cho bất kỳ phần nào
  (Places/Maps/Routes) trừ khi chủ dự án xác nhận đã có thẻ thanh toán và
  muốn đổi lại — đã có 3 lần pivot vì lý do này (mục 2), đừng lặp lại việc
  code rồi mới phát hiện lại vấn đề cũ.
- Khi chủ dự án báo lỗi mơ hồ (ví dụ "hơi lâu", "bị lỗi"), nên hỏi lại
  bằng `AskUserQuestion` với 2-3 lựa chọn cụ thể để xác định đúng nguyên
  nhân trước khi sửa — tránh đoán sai và sửa nhầm chỗ (xem cách xử lý
  BUG-015 làm ví dụ).
- Môi trường dev chuẩn đã xác nhận hoạt động: PowerShell + `npm run dev`
  (không dùng Git Bash để chạy dev server).
- Chủ dự án không có nền tảng lập trình — luôn giải thích bằng tiếng Việt
  dễ hiểu, không ném thuật ngữ, mỗi lần chỉ yêu cầu đúng việc cần cho task
  hiện tại (CLAUDE.md mục 12).
