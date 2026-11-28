---
description: Yuehulian trong Vibe Seller — tải về và cài đặt (Windows / macOS), tạo tài khoản team, cần điền gì khi liên kết, một tài khoản mỗi máy, tự đăng nhập, Windows và macOS cộng WSL, và thông tin đăng nhập được lưu ở đâu.
---

# Yuehulian: Hướng dẫn cài đặt

Yuehulian (YueHuLian / 悦互联) là trình duyệt anti-detect của Trung Quốc dành cho
người bán thương mại điện tử ([trang chính thức](https://kj.chinafic.com/)). Khi
gian hàng được liên kết, Vibe Seller tự mở và đăng nhập client Yuehulian
và dùng nó để mở gian hàng của bạn cho các tác vụ; bạn không cần
thao tác client bằng tay.

**Backend Yuehulian hỗ trợ Windows và macOS, cộng WSL.** Trên Linux
thuần tùy chọn không xuất hiện trong dropdown "Backend trình duyệt" — client
Yuehulian không có bản Linux.

Không dùng Yuehulian? Bỏ qua trang này. Vibe Seller cũng hỗ trợ các trình duyệt khác; xem [Trình duyệt](browsers.md).

## Tải về và cài đặt

1. Mở trang Yuehulian <https://kj.chinafic.com/>, vào phần tải client
   trên trang chủ, và cài client cho hệ thống của bạn:
   - **Windows**: tải client Windows và chạy trình cài đặt.
   - **macOS**: tải client Mac và kéo "悦互联.app" vào thư mục
     Applications — hoặc bất cứ đâu; Vibe Seller đều tìm thấy
     nó. Nếu macOS hỏi ở lần khởi chạy đầu có mở ứng dụng
     "được tải từ internet" không, nhấp **Open** (nó chỉ hỏi
     một lần).
2. Khởi chạy và đăng nhập client Yuehulian bằng tay ít nhất một lần, để
   bạn xác nhận tài khoản hoạt động và danh sách gian hàng hiện ra. Vibe
   Seller sau đó sẽ tự khởi chạy và tự đăng nhập client này (xem
   "Tự đăng nhập" bên dưới).

Tạo gian hàng và chạy tác vụ trên Mac (giống hệt Windows):

![Tạo gian hàng trên Mac: chọn Yuehulian, tài khoản team, và gian hàng từ danh sách](images/yuehulian_mac_store_form.png)

![Tác vụ đang chạy trong trình duyệt gian hàng Yuehulian](images/yuehulian_mac_task.png)

## Tạo tài khoản team

Yuehulian dùng **đăng nhập team**: tên team + sub-account + mật khẩu.

1. Đăng ký tài khoản doanh nghiệp trên <https://kj.chinafic.com/>.
2. Trong console / admin, tạo sub-account cho người vận hành dưới
   quản lý team (thành viên) và cấp quyền theo gian hàng —
   Yuehulian hỗ trợ phân quyền theo vai trò, kiểm soát đăng nhập thiết bị, và
   cộng tác nhiều người.
3. Ghi lại ba thứ: **tên team**, **tên đăng nhập sub-account**, và
   **mật khẩu của sub-account đó**. Đó là "đăng nhập team" bạn nhập
   trong Vibe Seller.

## Cần điền gì khi liên kết

Khi tạo gian hàng, chọn "**Yuehulian**" làm backend trình duyệt và
liên kết trong cùng form, giống như Ziniao:

1. Nhấp "**+**" cạnh hàng tài khoản và điền ba trường, rồi
   lưu:

| Trường | Là gì |
|---|---|
| Tên team | Mã định danh team Yuehulian của bạn |
| Đăng nhập sub-account | Tên đăng nhập của sub-account dưới team đó |
| Mật khẩu | Mật khẩu của sub-account đó |

2. Sau khi lưu, Vibe Seller đăng nhập client bằng thông tin team này và
   tải các gian hàng dưới tài khoản.
3. Chọn gian hàng cho liên kết này dưới "**Chọn gian hàng...**" và
   nhấn "**Tạo**".

Mật khẩu được mã hóa trên máy này và API không bao giờ trả nó về
frontend (xem "Thông tin đăng nhập được lưu ở đâu" bên dưới).

## Một tài khoản mỗi máy

Không giống Ziniao, một máy tại một thời điểm chỉ đăng nhập được đúng một tài khoản
Yuehulian, nên hàng tài khoản **chỉ có
"+"** — không có sửa hay xóa. Nhấp "+" và nhập tài khoản mới
sẽ **ghi đè** tài khoản hiện tại.

Nếu máy này đã có gian hàng Yuehulian được liên kết, thêm tài khoản mới
bị từ chối với:

> 悦互联一台机器只支持一个账号，请先在设置页面删除所有悦互联店铺，再添加新账号。
> (Yuehulian chỉ hỗ trợ một tài khoản mỗi máy — hãy xóa mọi gian hàng
> Yuehulian trong Cài đặt trước, rồi thêm tài khoản mới.)

Để chuyển sang tài khoản Yuehulian khác: xóa mọi gian hàng Yuehulian
dưới `Cài đặt → Gian hàng` trước, rồi nhấp "+" để thêm tài khoản mới và
liên kết lại các gian hàng. Mọi gian hàng Yuehulian trên một máy chia sẻ một
tài khoản này.

## Tự đăng nhập

Nếu client đã thoát hoặc phiên hết hạn, Vibe Seller đăng nhập
lại bằng thông tin team đã lưu, nên tác vụ không bao giờ bị kẹt ở "chưa
đăng nhập". Bạn không phải đăng nhập client Yuehulian bằng tay mỗi
lần — chỉ cần cấu hình thông tin team một lần.

## Hai trình duyệt phối hợp

Giống gian hàng Ziniao, tác vụ của gian hàng Yuehulian cũng được cấp một trình duyệt Chrome
phụ cho các trang logistics / nước ngoài mà Yuehulian không mở được. Xem
[hai trình duyệt phối hợp](store-and-aux-browser.md).

## Đóng Yuehulian khi tác vụ đang chạy

Không cần làm gì bằng tay. Lần tiếp theo tác vụ dùng trình duyệt, Vibe Seller mở lại client Yuehulian, đăng nhập và mở lại gian hàng. Client bị đóng cưỡng ép thường vẫn đánh dấu gian hàng là đang mở (nút của nó ghi Đã mở); khi đó Vibe Seller đóng nó bằng lệnh "close browser" của chính client trước, rồi mở lại.

Tương tự, nếu bạn tự mở gian hàng trong client Yuehulian, tác vụ cần trình duyệt của gian hàng đó sẽ đóng nó và mở lại (để Vibe Seller điều khiển được). Tác vụ không dùng trình duyệt thì để yên.

## Trạng thái / lỗi thường gặp

| Thông báo UI | Ý nghĩa / cần làm gì |
|---|---|
| Chưa đăng nhập — đăng nhập client 悦互联, rồi Làm mới | Chưa cấu hình thông tin team, hoặc tự đăng nhập không có tác dụng. Kiểm tra tên team / sub-account / mật khẩu trong "+", và client đăng nhập được bằng tay. |
| Không khởi động được client 悦互联 — mở thủ công (hoặc kiểm tra đã cài chưa), rồi Làm mới | Vibe Seller không tìm thấy / khởi chạy được client. Mở client Yuehulian thủ công, hoặc xác nhận đã cài theo "Tải về và cài đặt". |
| Không thấy gian hàng nào cho tài khoản này | Sub-account này chưa có gian hàng, hoặc không có quyền gian hàng. Xác nhận trong admin Yuehulian rằng sub-account nhìn thấy gian hàng. |
| Yuehulian chỉ hỗ trợ một tài khoản mỗi máy… | Xem "Một tài khoản mỗi máy" ở trên. |
| Nền tảng không được hỗ trợ | Backend Yuehulian chỉ có trên Windows, macOS hoặc WSL. |

## Thông tin đăng nhập được lưu ở đâu

Thông tin đăng nhập team (tên team / sub-account / mật khẩu) được lưu trong
`~/.vibe-seller/data/vibe_seller.db` (SQLite) cục bộ. Mật khẩu được mã hóa,
với key dẫn xuất từ bản cài của máy này, và chỉ được giải mã trong
bộ nhớ ngay lúc tự đăng nhập; API không bao giờ trả nó về
frontend. Vì một máy có đúng một tài khoản Yuehulian,
thông tin này ở cấp máy và được chia sẻ bởi mọi gian hàng Yuehulian. Chi
tiết mã hóa xem trong [hướng dẫn developer](dev-guide.md).
