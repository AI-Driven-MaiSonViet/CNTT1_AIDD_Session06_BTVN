# Quy ước cho ứng dụng đặt phòng họp

1. Dùng thanh điều hướng chung cho ba màn **Đặt phòng**, **Phòng họp** và **Lịch của tôi**. Gạch chân mục tương ứng với màn đang mở.
2. Dùng màu đỏ `#b3121b` cho nút chính và mục điều hướng đang chọn.
3. Trình bày các danh sách bằng thẻ. Trên điện thoại, xếp thẻ thành một cột vừa với chiều rộng màn hình.
4. Hiển thị ngày trên thẻ và chú thích theo dạng `DD/MM/YYYY` (ví dụ `14/12/2026`). Khi đọc hoặc ghi dữ liệu, giữ dạng `YYYY-MM-DD`.
5. Trên màn **Phòng họp**, cho phép chọn ngày. Mỗi thẻ hiển thị tên phòng, sức chứa và các khung giờ đã đặt của ngày đó (ví dụ 09:00–10:00). Hiện **Còn trống cả ngày** nếu phòng không có lịch còn hiệu lực trong ngày.
6. Nút **Đặt phòng này** mở màn **Đặt phòng** với phòng và ngày đang xem được điền sẵn.
7. Trên màn **Lịch của tôi**, chỉ hiện lịch của Nam. Mỗi thẻ hiển thị nội dung, tên phòng, ngày, giờ bắt đầu, giờ kết thúc và trạng thái **Đã đặt** hoặc **Đã hủy**.
8. Khi bấm **Hủy lịch**, hiện xác nhận bằng tiếng Việt trước khi đổi trạng thái. Đóng hoặc từ chối xác nhận thì lịch vẫn ở trạng thái **Đã đặt**.
9. Sau khi xác nhận, lưu trạng thái **Đã hủy** cho bản ghi. Khi tải lại trang, lịch vẫn có thẻ **Đã hủy** và nút **Hủy lịch** chỉ xuất hiện trên thẻ **Đã đặt**.
10. Sau khi hủy, khung giờ đó được giải phóng trên màn **Phòng họp** và có thể đặt lại nếu không trùng lịch còn hiệu lực.
11. Lấy tên phòng, sức chứa và thông tin lịch trên các thẻ từ dữ liệu ứng dụng. Chỉ dùng hai ảnh trong `docs/design` làm tham chiếu giao diện.
