---
description: Gian hàng và trình duyệt — gian hàng là gì, cách tạo, cách chọn giữa Ziniao và Chrome, và cách trình duyệt của gian hàng giữ đăng nhập. Thiết lập và lỗi Ziniao có trang riêng.
---

# Gian hàng & Trình duyệt

Gian hàng là đơn vị công việc nhỏ nhất của Vibe Seller: **một shop trên một nền tảng**. Mỗi gian hàng mang theo trình duyệt riêng, bộ nhớ riêng và liên kết hộp thư riêng — AI làm việc trong gian hàng A không thấy bất cứ thứ gì của gian hàng B, và không bao giờ dùng chung đăng nhập giữa chúng.

Dùng Ziniao? Đọc [Ziniao: Thiết lập & lỗi thường gặp](ziniao.vi.md) trước. Dùng Yuehulian? Đọc [Yuehulian: Hướng dẫn thiết lập](yuehulian.vi.md) trước.

## Những gì thuộc về một gian hàng

| Thuộc về gian hàng | Ghi chú |
|---|---|
| Trình duyệt | Một backend (Ziniao, Yuehulian hoặc Chrome) cộng một browser profile riêng; đăng nhập được giữ qua các tác vụ. Gian hàng Ziniao / Yuehulian còn có thêm trình duyệt Chrome phụ |
| Bộ nhớ gian hàng | Các file chỉ thuộc gian hàng này — ghi chú vận hành, logistics, catalog sản phẩm... — xem và sửa được trên trang **Tri thức** |
| Email đã liên kết | Các hộp thư bạn đã thêm, gắn với gian hàng này trong `Cài đặt → Gian hàng → Email đã liên kết` |
| Ủy quyền quảng cáo | Amazon Ads được ủy quyền theo từng gian hàng; ủy quyền của gian hàng này không bao giờ bị gian hàng khác dùng lại |
| Nền tảng / quốc gia | Bạn không điền khi tạo gian hàng. Hệ thống học chúng từ các tác vụ của gian hàng và hiển thị — trước lúc đó thẻ ghi "Chưa học được nền tảng nào" |

## Tạo gian hàng

Nhấp "**+ Gian hàng mới**" trong thanh bên trái của trang chủ. Nhập "**Tên gian hàng**" trước — không có kiểm tra trùng khi tạo, nhưng tên này là cách thanh bên, thẻ gian hàng và danh sách tác vụ nhận diện gian hàng, nên chọn tên dễ phân biệt. Sau đó chọn một trong các tùy chọn dưới "**Browser Backend**":

- "**Chrome**" — không cần phần mềm thêm. Để chạy qua proxy, tick "**Dùng proxy**" và điền "**Máy chủ proxy**" (vd `http://127.0.0.1:7890`) và "**Bỏ qua proxy**" (vd `.amazon.com,.google.com`); gợi ý ghi "Định tuyến lưu lượng trình duyệt qua proxy". Proxy cần đăng nhập viết dạng `http://user:password@host:port`; `socks5://host:port` cũng được. Không điền proxy thì trình duyệt theo proxy hệ thống của máy này.
- "**Ziniao (Browser Backend)**" — liên kết phía Ziniao ngay trong form: nhấp "**+**" để mở "**Thêm tài khoản Ziniao**", điền "**Công ty**", "**Tên đăng nhập**" và "**Mật khẩu**" rồi lưu. Sau đó chọn tài khoản trong "**Chọn tài khoản Ziniao...**" — các profile của tài khoản đó tự tải ("Đang tải hồ sơ gian hàng...") — và chọn profile gian hàng này dùng trong "**Chọn hồ sơ gian hàng...**". Lần đầu dùng Ziniao? Phía quản trị phải bật một lần — xem [Ziniao: Thiết lập & lỗi thường gặp](ziniao.vi.md).
- "**Yuehulian (Browser Backend)**" — chỉ Windows. Liên kết trong cùng form: nhấp "**+**", điền "**Tên nhóm**", "**Đăng nhập tài khoản phụ**" và "**Mật khẩu**" rồi lưu; Vibe Seller đăng nhập client bằng nó và tự tải các gian hàng, rồi chọn gian hàng này trong "**Chọn một gian hàng...**". Yuehulian chỉ giữ một tài khoản mỗi máy (hàng tài khoản có một dấu "+" duy nhất; điền lại sẽ ghi đè). Tải xuống, tạo tài khoản nhóm, đổi tài khoản và các lỗi: [Yuehulian: Hướng dẫn thiết lập](yuehulian.vi.md).

![Form gian hàng mới](images/setup_store_en.png)

![Demo: liên kết gian hàng](images/setup_store_en.gif)

Mật khẩu Ziniao được mã hóa trước khi lưu, và chỉ quản trị viên lấy lại được qua "**Sửa tài khoản Ziniao**". Thông tin đăng nhập nằm ở đâu, ai xem được, và xử lý thế nào với "Không đọc được mật khẩu đã lưu trên máy này…": [Nơi lưu thông tin đăng nhập](ziniao.vi.md#thông-tin-đăng-nhập-được-lưu-ở-đâu).

Sau đó nhấp "**Tạo**". Từ đây, trình duyệt của gian hàng tự mở khi AI chạy tác vụ cho nó — bạn không bao giờ phải khởi động nó.

## Sửa và xóa gian hàng

`Cài đặt → Gian hàng` hiển thị một thẻ mỗi gian hàng, mỗi thẻ có **Sửa** và **Xóa**.

- **Sửa** chỉ đổi được tên gian hàng (và proxy của gian hàng Chrome). Browser backend và Ziniao profile đã liên kết được đánh dấu "không thể thay đổi" — để đổi backend, tạo lại gian hàng. Đổi tên trùng với gian hàng khác sẽ bị từ chối, và không đổi tên được khi gian hàng đang có phiên trình duyệt sống.
- **Xóa** cảnh báo: "Thao tác này sẽ xóa vĩnh viễn gian hàng *<tên gian hàng của bạn>*. Các tác vụ và sự kiện được giữ lại nhưng không còn liên kết gian hàng này." Checkbox "**Xóa cả tệp cục bộ**" mặc định tắt: tick vào thì file tri thức của gian hàng và thư mục browser profile của nó cũng bị xóa — đó là nơi chứa đăng nhập.
- Khi gian hàng còn tác vụ đang chạy, đổi tên và xóa đều bị từ chối. Hãy để tác vụ xong hoặc dừng chúng trước.

## Chọn trình duyệt

Hỗ trợ những trình duyệt nào, link tải chính thức + tài khoản nhóm của từng cái,
cách chọn, và thiết kế "trình duyệt gian hàng + trình duyệt phụ" đều
nằm trong chương [Trình duyệt](browsers.vi.md):

- [Các trình duyệt được hỗ trợ](browsers.vi.md#các-trình-duyệt-được-hỗ-trợ)
- [Chọn browser backend nào?](browsers.vi.md#backend-trình-duyệt-nào)
- [Trình duyệt gian hàng và trình duyệt phụ](store-and-aux-browser.vi.md)

## Đăng nhập được giữ lại

Trình duyệt của gian hàng không phải cửa sổ incognito mới mỗi tác vụ:

- **Gian hàng Chrome** mỗi cái có một profile persistent: cookie, localStorage và phiên đăng nhập giữ qua các tác vụ. Lần đầu AI gặp seller center hiện slider hoặc kiểm tra SMS, bạn đăng nhập thủ công một lần trong cửa sổ trình duyệt đó; sau đó AI làm việc với phiên đã có sẵn.
- **Gian hàng Ziniao** giữ đăng nhập trong chính Ziniao profile — Vibe Seller yêu cầu Ziniao mở profile đó, nên việc đăng nhập thủ công một lần diễn ra trong Ziniao.
- Trình duyệt Chrome phụ của gian hàng Ziniao / Yuehulian cũng giữ profile persistent riêng — xem [Trình duyệt gian hàng và trình duyệt phụ](store-and-aux-browser.vi.md).

## Chạy nhiều gian hàng cùng lúc

Tác vụ của các gian hàng khác nhau mặc định chạy song song, mỗi cái trong phiên trình duyệt riêng; nhiều tác vụ trên một gian hàng mở cạnh nhau trong các tab riêng. Hai trường hợp phải xếp hàng: tác vụ trên **cùng nền tảng nhưng khác quốc gia** (Ziniao phải mở lại phiên để đổi quốc gia), và lịch trình bạn đặt "từng gian hàng một". Ziniao thêm một giới hạn cứng: một máy chỉ kết nối được một tài khoản Ziniao tại một thời điểm — khởi động gian hàng liên kết tài khoản thứ hai sẽ lỗi với thông báo yêu cầu dừng phiên trình duyệt của gian hàng đầu tiên trước. Các Ziniao profile khác nhau *dưới cùng một tài khoản* chạy song song bình thường. Cơ chế và xử lý sự cố nằm trong [Ziniao concurrency](ziniao-concurrency.md).

Yuehulian chặt hơn: một máy chỉ hỗ trợ một tài khoản Yuehulian — tài khoản thứ hai thậm chí không thêm được. Để đổi tài khoản, xóa mọi gian hàng Yuehulian trong `Cài đặt → Gian hàng` trước, rồi thêm cái mới. Mọi gian hàng Yuehulian dùng chung đăng nhập duy nhất này, nên không có xung đột tài khoản lúc chạy. Xem [Yuehulian: một tài khoản mỗi máy](yuehulian.vi.md#một-tài-khoản-mỗi-máy).

---

## Ziniao: thiết lập và lỗi thường gặp

Ziniao cần thiết lập quản trị một lần — tài khoản BOSS bật developer mode và tick WebDriver login cho tài khoản phụ. Điền gì khi liên kết, hai lỗi thường gặp ("无权限通过 webdriver 登录", "检测到您在新终端登录"), bước `ziniao_webdriver.bat` trên WSL và nơi lưu thông tin đăng nhập đều có trang riêng:

**[Ziniao: Thiết lập & lỗi thường gặp →](ziniao.vi.md)**
