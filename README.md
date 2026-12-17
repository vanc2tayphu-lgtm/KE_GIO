# Kê giờ giáo viên

## Chế độ Supabase — năm học 2026–2027

### Thống kê toàn trường

Quản lý mở **Thống kê toàn trường**, chọn tháng rồi chọn **Cả tháng** hoặc một tuần. Dùng **Làm mới** để lấy số liệu mới nhất. Bảng chỉ cộng tiết trong các tuần dạy đã lưu, theo tháng bắt đầu tuần. Hồ sơ Admin không tính vào thống kê. Hồ sơ đã xóa đăng nhập vẫn được tính nếu có dữ liệu trong kỳ. Số thừa và thiếu được bù trừ trong kỳ của từng người trước khi cộng toàn trường. Xem trước và tải PDF dùng cùng bản A4, Excel giữ ô trống cho hồ sơ chưa lưu. Khi chạy cục bộ, phục vụ thư mục dist sau khi build để có đủ thư viện và phông chữ PDF.

### Quản lý tài khoản

Chạy migration 20261217000400 sau các migration trước khi thiết lập dự án mới. Chỉ hồ sơ Admin liên kết đúng UID, có mã TP999 và cờ manager mới gọi được chức năng quản trị. Trong mục **Quản lý tài khoản**, tìm theo mã, tên hoặc môn. Dùng **Cấp tài khoản mới** với mã TP có 3–8 chữ số. Nếu đã có hồ sơ, dùng **Cấp lại tài khoản** để giữ liên kết với bảng kê. Đặt lại mật khẩu không hiển thị mật khẩu cũ. Xóa yêu cầu nhập lại mã và xóa tài khoản Auth vĩnh viễn, giữ hồ sơ và lịch sử kê giờ. Không cấp lại hồ sơ cho người khác. Nhật ký trong kg_private.account_events không chứa mật khẩu. Khi đặt lại mật khẩu, phiên cũ mất khả năng làm mới nhưng token đã cấp có thể còn hiệu lực tới khi hết hạn.

Giáo viên có thể giữ mật khẩu ban đầu hoặc tự đổi trong ứng dụng. Mật khẩu mới tối thiểu 4 ký tự, quản lý tối thiểu 10. Với 4–7 ký tự, website dùng PBKDF2 theo mã đăng nhập và URL dự án trước khi gọi Auth. Đổi mật khẩu ngắn qua website để giữ cùng cách chuyển đổi. Bản SQL 20261217000300 áp dụng sau 20261217000200. Không cấp quyền quản lý cho người còn sử dụng mật khẩu chung.

Nguồn triển khai là public/. Không mở index.html ở thư mục gốc để thử Supabase.

1. Chạy `npm ci`, `npm run seed`, `npm test`. Kiểm tra danh sách 63 dòng trong `supabase/seed.private.sql` với danh sách chính thức, kể cả tài khoản quản trị cũ. Đây là dữ liệu từ mã nguồn, chưa xác nhận còn công tác. Không đưa file này lên Git hoặc máy chủ web.
2. Trên dự án Supabase đích, chạy một lần SQL trong `supabase/migrations/20261217000100_ke_gio.sql` rồi chạy `supabase/seed.private.sql` trong SQL Editor. Tệp seed bỏ qua mã đã tồn tại. Không chạy lại migration trên cơ sở dữ liệu đã tạo bảng.
3. Giáo viên đăng nhập bằng mã TP và mật khẩu. Ví dụ TP105 ứng với hồ sơ 100001, định danh Auth nội bộ là tp105@kegio.tayphu.invalid. Không gửi thư tới định danh này. Quên mật khẩu cần quản trị viên hỗ trợ. Không dùng lại mật khẩu cũ trong Apps Script.

   Chạy `node scripts/provision.js TP105 --check` để đối chiếu mã trước khi cấp. Công cụ chỉ dành cho dự án uttqgyywczlxplcukayr. Cấp riêng từng người bằng `node scripts/provision.js TP105` với SUPABASE_SECRET_KEY và KG_INITIAL_PASSWORD riêng cho từng tài khoản trong môi trường quản trị cục bộ. Không đưa hai biến này vào frontend, Git hoặc build. Xóa biến khỏi phiên sau khi dùng. Công cụ không sửa tài khoản có sẵn và không cấp quyền quản lý.

   Nếu tạo thủ công trong Authentication, dùng đúng định danh nội bộ, xác nhận tài khoản trực tiếp. Chỉ liên kết UID đã xác minh do quản trị viên tạo, không tin tài khoản tự đăng ký theo địa chỉ. Thay hai giá trị mẫu bên dưới và kiểm tra đúng một dòng trả về. Chỉ đặt manager=true cho người được phép đọc toàn bộ hồ sơ, kể cả thông tin hệ số lương.

```sql
update public.kg_teachers
set user_id = 'UID_TU_AUTHENTICATION'::uuid, manager = false
where code = 'MA_HO_SO' and user_id is null
returning code, name, manager;
```

4. Cấu hình biến môi trường build Vercel `SUPABASE_URL` dạng https://PROJECT.supabase.co và `SUPABASE_PUBLISHABLE_KEY` bắt đầu bằng sb_publishable_. Không dùng secret hoặc service_role. Build lại và phục vụ thư mục dist/. Thiếu cả hai biến sẽ dùng cấu hình công khai trong public/config.js của dự án ke-gio-tay-phu. Không chạy lại SQL tạo bảng trên dự án này. Kiểm tra dòng Supabase trên màn hình đăng nhập trước khi sử dụng.
5. Thử một giáo viên và một quản lý. Nhập, lưu, đăng nhập lại, kiểm tra thống kê tuần, tháng và Excel. Bản nháp nằm trên trình duyệt, chỉ nút lưu mới ghi lên máy chủ. Nếu hết phiên hãy đăng nhập lại trên cùng trình duyệt. Khi có xung đột, sao lưu nội dung nháp trước khi chọn bản máy chủ. Tránh lưu nháp trên máy dùng chung.

Tuần thuộc tháng bắt đầu. Lịch có 35 tuần dạy và ba tuần nghỉ/tổng kết. Giảm kiêm nhiệm hiện áp dụng cả tháng như công thức cũ. Các báo cáo dùng lần lưu mới nhất, chưa có bước phê duyệt. Không tự nhập bảng kê lịch sử, mật khẩu hay email cũ. Kiểm tra lịch, mức giảm và tổng hợp với nhà trường trước khi chốt. Dừng đường ghi Apps Script cũ sau khi chuyển chính thức.

## Tài liệu Google Sheet cũ (chỉ tham khảo)

Web app tĩnh để lập bảng kê giờ theo tháng cho giáo viên Trường THCS Tây Phú.

## Chức năng

- Chọn tháng/năm và tự hiển thị các tuần tương ứng theo khung 35 tuần năm học 2025-2026.
- Đánh dấu từng tuần: Kê giờ, Không kê giờ, Nghỉ theo khung năm học.
- Nhập số tiết thường xuyên, tiết đột xuất, tiết giảm định mức.
- Tự tính tổng tiết thực dạy, định mức còn lại, số tiết thừa/thiếu và bằng chữ.
- Lưu dữ liệu trên trình duyệt bằng `localStorage`.
- Đồng bộ tổng hợp theo tháng lên Google Sheet qua Google Apps Script Web App.
- In/xuất PDF bằng chức năng in của trình duyệt.
- Xuất bảng Excel `.xlsx`.

## Deploy Vercel

Đây là static app. Vercel deploy trực tiếp từ thư mục `public/`, không cần biến môi trường.

Thiết lập Vercel:

- Framework Preset: `Other`
- Build Command: `npm run build`
- Output Directory: `dist`

Production deploy should be rebuilt after changing Vercel project settings so the latest Framework Preset is applied.

## Tổng hợp Google Sheet

App tĩnh trên Vercel không lưu khóa Google API. Để tổng hợp cho hiệu trưởng:

1. Tạo một Google Sheet mới.
2. Vào `Extensions` -> `Apps Script`.
3. Dán toàn bộ nội dung file `google-apps-script.gs` trong repo này vào Apps Script.
4. Trong Apps Script, chọn hàm `setupAuthorization`, bấm `Run`, rồi cấp quyền gửi mail khi Google hỏi.
5. Bấm `Deploy` -> `New deployment` -> chọn loại `Web app`.
6. `Execute as`: tài khoản của bạn. `Who has access`: Anyone with the link.
7. Copy Web App URL và dán vào ô `Apps Script Web App URL` trong app.

Apps Script sẽ tạo thêm sheet `Danh sach giao vien` gồm các cột `Ma GV`, `Ho ten GV`, `Mon`, `Email`, `Ma bao mat`. Admin điền email cho từng giáo viên và có thể chỉnh môn/mã bảo mật tại đây. Khi giáo viên bấm `Lưu bảng kê`, app yêu cầu nhập `Ma bao mat` 6 số; mã đúng mới được ghi vào sheet `Tong hop ke gio`. Nếu giáo viên quên mã, dùng nút `Quên mã` để gửi mã mới về email đã đăng ký.

Sheet `Tong hop ke gio` có mỗi giáo viên một dòng. Bảng có cột `Số tt`, `Họ tên GV`, `Môn`; từ tháng 9 đến tháng 5, mỗi tháng được merge 3 cột: `Tổng`, `Thừa`, `Thiếu`.

## Ghi chú an toàn dữ liệu

File Excel mẫu ban đầu không được commit vào repo vì có sheet ẩn legacy đáng ngờ. App sử dụng dữ liệu khung tuần đã trích sạch trong `app.js`.
