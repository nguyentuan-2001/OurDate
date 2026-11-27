# Our Date — Hướng dẫn cài đặt

Tài liệu này dành cho người chưa quen lập trình app. Làm theo đúng thứ tự.

## Bước 1 — Cài công cụ trên máy tính (đã hoàn thành)

Máy tính đang dùng để phát triển đã có sẵn:

- Node.js v22.22.3
- npm v10.9.8
- Git v2.53.0

Không cần cài lại các mục này.

## Bước 2 — Cài đặt thư viện của dự án

Mở terminal tại thư mục dự án (`d:\Game\OurDate`) và chạy:

```bash
npm install
```

Chỉ cần chạy lại lệnh này khi có người báo "đã thêm thư viện mới".

## Bước 3 — Cài Expo Go trên điện thoại

- **Android:** vào Google Play, tìm "Expo Go", cài đặt.
- **iPhone:** vào App Store, tìm "Expo Go", cài đặt.

Không cần tạo tài khoản Expo để dùng Expo Go ở bước xem thử này.

## Bước 4 — Chạy app

Trên máy tính:

```bash
npm run start
```

Terminal sẽ hiện một mã QR.

- **Android:** mở Expo Go → chọn "Scan QR code" → quét mã QR.
- **iPhone:** mở app Camera có sẵn của máy → quét mã QR → chạm vào thông báo
  để mở bằng Expo Go.

Điện thoại và máy tính cần ở cùng mạng Wi-Fi. Nếu không quét được (ví dụ
mạng công ty/mạng khách chặn, hoặc router chặn thiết bị thấy nhau), chạy:

```bash
npm run dev
```

(lệnh này đã cấu hình sẵn `expo start --tunnel ngrok`) rồi quét lại mã QR
mới hiện ra — cách này chậm hơn `npm run start` một chút nhưng không cần
điện thoại và máy tính cùng mạng.

## Bước 5 — Những gì bạn sẽ thấy ở Milestone 1

- 5 tab: Trang chủ, AI Date, Khám phá, Lịch hẹn, Kỷ niệm.
- Toàn bộ địa điểm/lịch trình hiển thị là **dữ liệu mẫu** (có ghi nhãn rõ
  trong app) — chưa phải địa điểm hay lịch trình thật.
- Nút "Tạo lịch trình" ở tab AI Date hiện thông báo "Sắp ra mắt" vì bộ lập
  lịch trình thật sẽ được nối ở Milestone 6.

## Những thứ CHƯA cần chuẩn bị ở Milestone 1

Bạn **chưa cần** tạo các tài khoản dưới đây. Khi đến đúng milestone, Claude
sẽ hướng dẫn cụ thể từng bước:

| Dịch vụ | Cần ở Milestone | Việc bạn cần làm khi đến lúc |
| --- | --- | --- |
| Supabase (database + đăng nhập) | Milestone 2 | Tạo project miễn phí tại supabase.com, cung cấp Project URL và anon/publishable key |
| ~~Google Cloud (Places/Routes API)~~ | ~~Milestone 4-5~~ | **Không còn cần nữa** — đã đổi sang OpenStreetMap/OSRM (miễn phí, không cần thẻ). Xem mục bên dưới. |
| Nhà cung cấp AI (ví dụ OpenAI) | Milestone 6 | Chọn provider, tạo API key, đặt giới hạn chi phí |
| Apple Developer | Khi cần build thử trên iPhone qua TestFlight hoặc phát hành | Đăng ký tài khoản Apple Developer |

Không có bước nào trong danh sách trên phát sinh chi phí nếu bạn chưa thực
hiện — ứng dụng Milestone 1 chạy hoàn toàn miễn phí bằng Expo Go.

## Milestone 4 — Khám phá địa điểm: đổi từ Google Places sang OpenStreetMap

**Cập nhật 2026-11-18**: Ban đầu dự định dùng Google Places API (xem lịch
sử bên dưới), nhưng Google bắt buộc phải có thẻ tín dụng/ghi nợ để bật
billing, và chủ dự án hiện không có thẻ. Đã xác nhận với chủ dự án qua
AskUserQuestion: **chuyển sang OpenStreetMap, dùng dịch vụ Nominatim**
(nominatim.openstreetmap.org) — miễn phí hoàn toàn, không cần tài khoản,
không cần thẻ, không cần API key.

Đánh đổi đã xác nhận: dữ liệu địa điểm từ OpenStreetMap ít chi tiết hơn
Google — không có rating/review/giờ mở cửa chuẩn hoá cho mọi địa điểm
(một số nơi có tag `opening_hours` nhưng không phải lúc nào cũng có).
Ứng dụng sẽ hiển thị "không có dữ liệu" cho các trường còn thiếu, không
bịa ra số liệu.

**Không cần bạn làm gì thêm cho mục này** — Claude tự gọi được Nominatim
công khai để test, không cần key/billing/tài khoản nào từ bạn.

Nếu sau này muốn chuyển lại dùng Google Places (ví dụ khi có thẻ, hoặc
cần dữ liệu rating/review đầy đủ hơn), hướng dẫn cũ vẫn còn dùng được:

<details>
<summary>Hướng dẫn Google Cloud (lưu lại phòng khi cần dùng sau)</summary>

1. Vào https://console.cloud.google.com, tạo project mới (hoặc dùng
   project có sẵn).
2. Vào **Billing** → liên kết một tài khoản thanh toán (cần thẻ).
3. Vào **Billing → Budgets & alerts**, tạo ngân sách (ví dụ 5-10
   USD/tháng) kèm cảnh báo email khi gần đạt mức đó.
4. Vào **APIs & Services → Library**, tìm và bật **"Places API (New)"**.
5. Vào **APIs & Services → Credentials**, tạo **API key** mới.
6. Giới hạn API key: **"Restrict key"** → chỉ cho phép **Places API
   (New)**; **Application restrictions** chọn **None** (key chạy ở
   server, không phải trình duyệt/app).
7. Đặt key vào `.env` (`GOOGLE_MAPS_SERVER_API_KEY=...`), không gửi qua
   chat.

</details>

## Milestone 4 — cập nhật: gọi OpenStreetMap trực tiếp từ app

**Cập nhật 2026-11-18**: Ban đầu định gọi OpenStreetMap (Nominatim) qua
một Edge Function trên Supabase (đã deploy thử). Nhưng test thật phát
hiện Nominatim từ chối request đến từ hạ tầng server của Supabase (lỗi
403) — họ chặn IP cloud/datacenter theo chính sách chống lạm dụng, dù
cùng request đó chạy bình thường từ máy khác.

**Đã sửa**: app gọi thẳng Nominatim từ điện thoại (không qua server
nữa) — an toàn vì Nominatim không cần API key bí mật nào để bảo vệ.
Edge Function đã deploy có thể xoá đi (không còn dùng) qua Supabase
Dashboard → Edge Functions → xoá function "places-search" nếu muốn dọn
dẹp, không bắt buộc.

**Không cần bạn làm gì thêm** cho mục này.

## Milestone 5 — Khoảng cách/thời gian di chuyển: đổi từ Google Routes sang OSRM

**Cập nhật 2026-11-26**: Kế hoạch gốc dùng Google Routes API để tính
khoảng cách/thời gian di chuyển — gặp lại đúng vấn đề billing ở trên.
Đã xác nhận với chủ dự án qua AskUserQuestion: **chuyển sang OSRM (Open
Source Routing Machine)**, máy chủ demo công khai
`router.project-osrm.org` — miễn phí, không cần tài khoản/API key.

Hạn chế đã xác nhận bằng cách gọi thử thật: máy chủ demo công khai này
chỉ thực sự tính tuyến cho **ô tô**. Vì vậy ứng dụng xử lý như sau:

- **Ô tô**: số liệu thật từ OSRM.
- **Xe máy**: dùng số liệu tuyến ô tô làm **ước tính**, có ghi chú rõ
  trong app (không coi là số liệu chính xác cho xe máy).
- **Đi bộ**: tự tính bằng khoảng cách tuyến ô tô chia cho tốc độ đi bộ
  trung bình (5 km/h) — cũng là ước tính, có ghi chú rõ.
- **Phương tiện công cộng**: chưa hỗ trợ, app báo lỗi rõ ràng thay vì
  bịa số liệu.

**Không cần bạn làm gì thêm cho mục này.**

## Hướng dẫn cài đặt cho hai người (bạn và người yêu)

Our Date được thiết kế cho **hai người dùng chung một "không gian"** (gọi
là Couple trong app). Mỗi người cần làm các bước sau **trên điện thoại
của chính mình**:

### Người 1 (bạn — người tạo không gian)

1.  Cài Expo Go, quét mã QR từ máy tính đang chạy `npm run dev` (xem Bước
    3-4 ở trên).
2.  Mở app → bấm **"Đăng ký"** → dùng email thật của bạn (không dùng
    chung email với người yêu) → kiểm tra email để xác nhận tài khoản.
3.  Sau khi đăng nhập, app sẽ hỏi **"Tạo không gian của chúng ta"** hoặc
    **"Tôi có mã mời"** — chọn **Tạo không gian**, đặt tên tuỳ ý (ví dụ
    tên hai bạn).
4.  Ở màn Trang chủ, bấm **"Chia sẻ mã mời"** → gửi mã đó cho người yêu
    (qua Zalo/Messenger/tin nhắn...). Mã có hạn dùng 7 ngày.

### Người 2 (người yêu — người tham gia)

1.  Cũng cần cài Expo Go và quét **cùng mã QR** từ máy tính của Người 1
    (hai người dùng chung một bản app đang chạy thử, không cần cài đặt gì
    khác trên máy tính).
2.  Mở app → bấm **"Đăng ký"** → dùng email **khác** với email của Người
    1 → kiểm tra email để xác nhận tài khoản.
3.  Sau khi đăng nhập, chọn **"Tôi có mã mời"** → dán mã mời Người 1 vừa
    gửi → bấm xác nhận.
4.  Xong — cả hai điện thoại giờ cùng xem một dữ liệu chung (lịch trình,
    sở thích...), mỗi người đăng nhập tài khoản riêng của mình.

### Lưu ý khi test trên 2 điện thoại thật

- Nếu hai điện thoại **cùng Wi-Fi** với máy tính: `npm run start` là đủ,
  cả hai quét chung 1 mã QR.
- Nếu một trong hai điện thoại ở mạng khác (4G, Wi-Fi khác...): dùng
  `npm run dev` (chế độ tunnel) — cách này chạy được bất kể mạng nào,
  nhưng tải chậm hơn một chút lúc mở app lần đầu.
- Khi dùng tính năng tìm địa điểm gần đây hoặc lập lịch trình, mỗi điện
  thoại cần tự cấp quyền vị trí khi được hỏi (quyền vị trí là riêng theo
  từng máy, không dùng chung được).
- Địa chỉ riêng tư (mục Cài đặt → Địa chỉ riêng tư) chỉ hiện cho đúng
  người đã nhập — người yêu sẽ không tự xem được, đây là thiết kế bảo vệ
  quyền riêng tư, không phải lỗi.

## Build bản APK Android (từ lần thứ 2 trở đi)

**Cập nhật 2026-11-27**: Lần đầu Claude đã làm sẵn các bước cấu hình một
lần — tạo tài khoản Expo miễn phí (`tuan2k1tv`), tạo project EAS
(`@tuan2k1tv/our-date`), và tạo file `eas.json` + các cấu hình liên quan
trong `app.json` (package Android, project ID). **Các bước đó không cần
làm lại.** Từ lần sau, mỗi khi muốn có một bản APK mới (sau khi code có
thay đổi), chỉ cần lặp lại quy trình ngắn gọn dưới đây.

### Khi nào cần build lại

- Khi đã thử qua Expo Go (`npm run dev`) thấy ổn và muốn có bản cài đặt
  thật, độc lập, không cần mở Expo Go mỗi lần.
- Khi muốn gửi bản cài đặt cho người yêu dùng mà không cần họ cài Expo Go
  hay quét QR từ máy tính.

Không cần build lại chỉ để xem một thay đổi nhỏ về giao diện/logic khi
vẫn đang phát triển — cứ dùng Expo Go (`npm run dev`) cho nhanh và miễn
phí không giới hạn; chỉ build thật khi cần một bản "đóng gói" hoàn chỉnh.

### Các bước

1.  Mở terminal tại `d:\Game\OurDate`.
2.  Kiểm tra đã đăng nhập Expo chưa:

    ```bash
    npx eas-cli whoami
    ```

    Nếu báo chưa đăng nhập, chạy `npx eas-cli login` và đăng nhập lại
    (phiên đăng nhập có thể hết hạn sau thời gian dài không dùng).
3.  Chạy lệnh build:

    ```bash
    npx eas-cli build --platform android --profile preview
    ```

4.  Đợi: thường 15-30 phút (gói miễn phí xếp hàng chờ ưu tiên thấp). Có
    thể đóng terminal, build vẫn chạy trên máy chủ của Expo — xem tiến
    trình tại `https://expo.dev/accounts/tuan2k1tv/projects/our-date`
    (nhớ chọn đúng tài khoản **tuan2k1tv**, không phải
    **tuan2k1tvs-team** — đây là 2 tài khoản khác nhau).
5.  Khi xong, trang build hiện mã QR và link tải file `.apk`. Tải file đó
    trên điện thoại Android và cài đè lên bản cũ (không cần gỡ bản cũ
    trước — dữ liệu không mất vì vẫn dùng chung một project Supabase).

### Giới hạn cần nhớ

- Gói Expo miễn phí cho **15 lượt build Android/tháng**. Mỗi lần chạy lệnh
  ở bước 3 tính là 1 lượt, kể cả khi build lỗi giữa chừng. Xem số lượt đã
  dùng trong tháng ở trang "Usage" trên expo.dev (sidebar bên trái, tài
  khoản `tuan2k1tv`).
- Nếu hết lượt miễn phí trong tháng, phải đợi sang tháng sau hoặc nâng
  cấp gói trả phí — **không tự nâng cấp/bật thanh toán nếu chưa hỏi chủ
  dự án** (CLAUDE.md mục 8, 9).
- Muốn build cho iOS sau này cần thêm tài khoản Apple Developer (phí hàng
  năm) — chưa làm, cần hỏi và xác nhận trước khi tiến hành (M8-010).

## Xử lý sự cố thường gặp

- **"Could not connect to development server"**: kiểm tra điện thoại và máy
  tính cùng Wi-Fi, hoặc dùng `npx expo start --tunnel`.
- **Mã QR quét xong không mở được app**: đóng Expo Go, mở lại, quét lại.
- **Màn hình trắng/đứng yên**: trên terminal, nhấn phím `r` để tải lại
  (reload) ứng dụng.
