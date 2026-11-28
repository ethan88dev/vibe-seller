---
description: Tác vụ của gian hàng dùng trình duyệt chống phát hiện (Ziniao / Yuehulian) có hai trình duyệt — trình duyệt gian hàng cho seller center, và trình duyệt Chrome phụ cho các trang mà trình duyệt chống phát hiện không mở được.
---

# Trình duyệt gian hàng & Trình duyệt phụ

Đây là thiết kế trình duyệt của Vibe Seller: tác vụ của gian hàng dùng trình duyệt chống phát hiện (Ziniao /
Yuehulian) có hai trình duyệt, mỗi cái một việc.

| | Trình duyệt gian hàng (chính — Ziniao / Yuehulian) | Trình duyệt Chrome phụ |
|---|---|---|
| Dùng cho | Seller center: listing, tồn kho, báo cáo, quảng cáo | Mọi thứ ngoài seller center: tracking hãng vận chuyển, trang nước ngoài, công cụ tìm kiếm, trang nhà cung cấp, trang sản phẩm công khai |
| Điểm mạnh | Cách ly fingerprint và IP, giữ đăng nhập của gian hàng — cách an toàn nhất vào seller center | Không giới hạn; mở được mọi trang |
| Hạn chế | Chỉ mở được một số trang; nhiều trang nước ngoài và logistics bị chặn | Không đăng nhập tài khoản seller, và **không bao giờ** dùng cho việc seller center |

Trình duyệt chống phát hiện bảo vệ tài khoản gian hàng nhưng chặn nhiều thứ; Chrome
bù đúng vào các trang nó không mở được, nên hai cái bổ sung cho nhau.
Ví dụ, một tác vụ "kiểm tra trạng thái giao hàng của các đơn gần đây"
đọc đơn hàng từ seller center trong trình duyệt gian hàng và tra
tracking trên trang hãng vận chuyển trong Chrome, rồi gộp cả hai vào một
báo cáo.

Tất cả đều tự động: trình duyệt phụ khởi động lần đầu khi cần,
mỗi gian hàng một cái (không bao giờ dùng chung giữa các gian hàng), và cookie
của các trang công khai được giữ qua các tác vụ. AI quyết định URL nào đi vào
trình duyệt nào; bạn không chọn. Để ghim một số URL vào một trình duyệt, viết
quy tắc trong `browser-routing.md` ở thư mục của gian hàng — chúng được ưu tiên
hơn mặc định.

Gian hàng Chrome là Chrome thường không có các giới hạn này, nên nó dùng
một trình duyệt duy nhất.

Hỗ trợ những trình duyệt nào và cách chọn: [Tổng quan trình duyệt](browsers.en.md).
