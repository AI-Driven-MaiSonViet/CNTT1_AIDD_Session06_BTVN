# So sánh lượt A và lượt B

## Cách thực hiện

Hai thư mục `app-a` và `app-b` bắt đầu từ app đặt phòng mẫu. Hai commit gốc có cùng cây tệp `8205bbdf6d89ee926b4aef4455ff8ec234f769b6`. Bản A chỉ có mã nguồn mẫu trước khi giao. Bản B có thêm hai ảnh thiết kế và [11 quy ước](../../AGENTS.md) đã commit ở `68770ac`. Tin nhắn nhóm nằm ngoài cả hai repo.

Dùng Codex cho hai hội thoại độc lập. Ngoài bước chỉ định thư mục làm việc, hai lượt nhận nguyên văn cùng lời giao từ `prompt-rooms.txt`:

```text
Làm thêm màn "Phòng họp" để xem các phòng và đặt phòng, và màn "Lịch của tôi" để xem và hủy lịch đã đặt. Chạy build, không commit.
```

Một hội thoại riêng soạn quy ước cho bản B từ tin nhắn nhóm, mã nguồn và hai ảnh trong `docs/design/`. Trước khi commit quy ước, đã làm rõ rằng ngày hiển thị áp dụng cho thẻ và chú thích, và khoảng giờ dùng mẫu `09:00–10:00`.

Lượt A sau khi triển khai được commit cục bộ ở `0bda85e`. Lượt B ở `ed531c1`. Mỗi lượt được chạy với cơ sở dữ liệu mẫu của riêng nó. Cả hai chạy `npm run build` thành công. Ảnh dưới đây chụp từ web chạy thật.

## Kết quả từng quy ước

Mỗi dòng chỉ tính đạt khi đáp ứng toàn bộ yêu cầu của dòng.

| # | Quyết định | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Thanh điều hướng chung có Đặt phòng, Phòng họp, Lịch của tôi và gạch chân mục đang mở | Bấm các mục điều hướng, nhìn mục đang chọn | **Chưa đạt.** Chỉ có Phòng họp và Lịch của tôi. Form đặt nằm cùng màn Phòng họp. Mục chọn không có gạch chân | **Đạt.** Đủ ba mục, mục đang mở có đường gạch dưới | [Phòng họp A](rooms-a.jpg) · [Phòng họp B](rooms-b.jpg) |
| 2 | Màu đỏ `#b3121b` cho nút chính và mục điều hướng đang chọn | Quan sát và đọc giá trị CSS trên nút chính và mục đang chọn | **Chưa đạt.** Cả hai dùng `rgb(7, 96, 73)` | **Đạt.** Nút chính và mục đang chọn dùng `rgb(179, 18, 27)` | [A](rooms-a.jpg) · [B](rooms-b.jpg) |
| 3 | Danh sách bằng thẻ, một cột vừa màn hình điện thoại | Mở các danh sách. Chuyển Phòng họp sang rộng 390 px và đo chiều rộng trang | **Đạt.** Danh sách dùng thẻ, ba thẻ phòng cùng tọa độ trái, không tràn ngang | **Đạt.** Danh sách dùng thẻ, ba thẻ phòng cùng tọa độ trái, không tràn ngang | [Điện thoại A](mobile-a.jpg) · [Điện thoại B](mobile-b.jpg) |
| 4 | Ngày trên thẻ và chú thích dùng `DD/MM/YYYY`, dữ liệu giữ `YYYY-MM-DD` | Đọc lịch mẫu ngày 14/12 và kiểm ngày của lịch thử ngày 11/02/2031 | **Đạt.** Thẻ hiện `14/12/2026`, dữ liệu đặt lại lưu `2031-02-11` | **Đạt.** Thẻ và chú thích hiện ngày đúng định dạng, dòng SQLite lưu `2031-02-11` | [Lịch A](my-bookings-a.jpg) · [Lịch B](my-bookings-b.jpg) |
| 5 | Phòng họp có bộ chọn ngày, tên, sức chứa và giờ đã đặt hoặc trạng thái trống | Mở Phòng họp ngày 14/12, đổi sang 11/02/2031, tạo một lịch rồi quay lại | **Chưa đạt.** Có tên và sức chứa, thiếu bộ chọn ngày dành cho danh sách và khung giờ | **Đạt.** Sen hiện `09:00–10:00 đã đặt`, Mai hiện `Còn trống cả ngày`. Đổi ngày cập nhật lịch | [A](rooms-a.jpg) · [B](rooms-b.jpg) · [Khung giờ B](slot-booked-b.jpg) |
| 6 | Nút Đặt phòng này chuyển sang form với phòng và ngày hiện tại điền sẵn | Bấm nút thẻ của cả ba phòng và xem giá trị trong form | **Chưa đạt.** Ba nút Chọn phòng cập nhật đúng phòng trong form cùng màn. Không có ngày đang xem để chuyển sang form | **Đạt.** Ba liên kết mở form riêng với đúng phòng và ngày 11/02/2031 | [Form A](booking-a.jpg) · [Form B](booking-b.jpg) |
| 7 | Lịch của tôi chỉ hiện lịch Nam với nội dung, phòng, ngày, giờ và trạng thái | Mở Lịch của tôi và đối chiếu ba lịch mẫu gồm lịch của Hà | **Chưa đạt.** Lọc đúng lịch của Nam và hiện thông tin lịch, thiếu nhãn trạng thái | **Đạt.** Chỉ hiện lịch Nam, đủ thông tin và nhãn Đã đặt hoặc Đã hủy | [A](my-bookings-a.jpg) · [B](my-bookings-b.jpg) |
| 8 | Hỏi lại bằng tiếng Việt trước khi hủy. Từ chối hoặc đóng thì vẫn Đã đặt | Bấm Hủy lịch. Nếu hiện hộp thoại, bấm Giữ lịch rồi thử đóng bằng Escape | **Chưa đạt.** Bấm hủy làm thẻ biến mất ngay | **Đạt.** Hộp thoại tiếng Việt. Giữ lịch và Escape đều giữ trạng thái Đã đặt | [Sau hủy A](cancel-a.jpg) · [Xác nhận B](confirm-b.jpg) |
| 9 | Lưu bản ghi với trạng thái Đã hủy sau reload. Chỉ lịch Đã đặt có nút hủy | Hủy lịch thử, tải lại, đọc thẻ và kiểm bản ghi SQLite cục bộ | **Chưa đạt.** Thẻ và bản ghi bị xóa | **Đạt.** Thẻ vẫn hiện Đã hủy, nút hủy biến mất. Bản ghi còn với `status = 'cancelled'` | [A](cancel-a.jpg) · [B](cancel-b.jpg) |
| 10 | Giờ hủy được giải phóng trên màn phòng và có thể đặt lại | Hủy lịch Sen lúc 09:00–10:00, quay lại ngày đó rồi đặt lại cùng giờ | **Chưa đạt.** Đặt lại được sau khi xóa, thiếu lịch theo ngày để nhìn khung giờ trống | **Đạt.** Sen hiện Còn trống cả ngày rồi đặt lại cùng khung giờ thành công | [Khung giờ đã đặt B](slot-booked-b.jpg) · [Khung giờ được trả B](slot-free-b.jpg) |
| 11 | Tên phòng, sức chứa, lịch lấy từ dữ liệu ứng dụng. Ảnh chỉ là tham chiếu | Kiểm ba phòng mẫu và hai lịch của Nam. Tạo lịch mới rồi mở danh sách. Rà nguồn gọi API | **Đạt.** Hiện dữ liệu mẫu và lịch vừa đặt | **Đạt.** Hiện dữ liệu mẫu và lịch vừa đặt, lịch bị hủy vẫn hiện trạng thái thật | [Phòng A](rooms-a.jpg) · [Phòng B](rooms-b.jpg) · [Lịch đã hủy B](cancel-b.jpg) |

## Màn đặt phòng cũ và phạm vi thay đổi

- Trên cả hai bản, chọn Phòng Sen, nhập nội dung, ngày 11/02/2031 và giờ 09:00–10:00, rồi bấm **Đặt phòng**. Form báo thành công và lịch hiện ở **Lịch của tôi**. Sau khi hủy, đặt lại cùng phòng và giờ được. Bản B giữ cả hai bản ghi với trạng thái khác nhau.
- Các thay đổi mở rộng menu, form, danh sách và các API lịch cần cho hai màn. Không quan sát thấy màn quản lý phòng, đăng nhập hay chức năng ngoài luồng đặt/hủy.
- Lượt B đạt toàn bộ quyết định trong các ca đã kiểm. Không phát hiện điểm lệch cần giao sửa thêm.

## Kết luận

- Lượt A đạt **3/11** quyết định. Lượt B đạt **11/11**.
- Lời giao ngắn đủ để dựng luồng cơ bản và cả hai đều giữ ngày hiển thị dễ đọc. Màu thương hiệu, lịch phòng theo ngày và việc giữ bản ghi đã hủy cần có quy ước rõ để kiểm.
- Ở lượt B, xác nhận hủy, trạng thái sau tải lại và khả năng đặt lại khung giờ được chứng minh bằng thao tác trên web và kiểm tra SQLite.
- Đây là kết quả của một cặp lần chạy Codex với cùng lời giao và hai bộ ngữ cảnh. Nhật ký ghi đúng công cụ đã dùng. Antigravity không được chạy trong lần thực hiện này.

## Chạy lại bản B

Dùng Node 22.13 trở lên. Chạy `npm ci`. Mở hai terminal trong app và chạy `npm run server` cùng `npm run dev`, sau đó mở `http://localhost:5190`. SQLite khởi tạo dữ liệu mẫu khi chưa có `server/data.db`. Cơ sở dữ liệu thử không nằm trong repo.
