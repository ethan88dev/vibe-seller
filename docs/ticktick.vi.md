---
description: Tích hợp TickTick / Dida365 — đăng ký app trên developer portal để lấy Client ID / Secret, kết nối trong năm bước, và để AI đọc ghi task và list của bạn.
---

# TickTick / Dida365

Kết nối TickTick (hoặc bản Trung Quốc Dida365) với Vibe Seller và
AI có thể tạo task trong list của bạn, cập nhật tiến độ và tra project
khi làm việc — ví dụ biến phát hiện kiểm tra thành to-do,
hoặc lên lịch các việc theo dõi từ buổi review tuần.

Kết nối dùng Open API chính thức của TickTick (OAuth2). Tất cả những gì bạn cần
là đăng ký một **app** trên developer portal của nó và copy về
Client ID và Client Secret — xem như cấp cho Vibe Seller một thẻ
ra vào. Năm phút, không cần code.

Mỗi tích hợp được cấu hình ở đâu và chúng phân chia ra sao: xem
[Tổng quan tích hợp](integrations.md).

## Bạn cần gì

- Tài khoản [Dida365](https://www.dida365.com/) (China) hoặc
  [TickTick](https://ticktick.com/) (quốc tế);
- Đăng nhập được nó một lần trong popup ủy quyền.

Hai dịch vụ có tài khoản riêng: đăng ký app trên
developer portal của phiên bản bạn thực sự dùng.

## Bước 1: Đăng ký app trên developer portal

1. Mở portal và đăng nhập:
    - Dida365 (China): [developer.dida365.com](https://developer.dida365.com/manage);
    - TickTick (quốc tế): [developer.ticktick.com](https://developer.ticktick.com/manage).
2. Nhấp **New App**. Tên nào cũng được (vd `vibe-seller`); để trống App
   Service URL và Description, rồi nhấp **Add**.

## Bước 2: Đặt redirect URI

1. Quay lại danh sách app, nhấp **Edit** cạnh app bạn vừa tạo;
2. Tìm trường **OAuth Redirect URL** và dán địa chỉ hiện
   trong Vibe Seller (ô code trong ảnh chụp tiếp theo). Nó là
   địa chỉ bạn dùng để truy cập Vibe Seller cộng
   `/api/dida365/callback` — vd
   `http://localhost:7777/api/dida365/callback`; cứ copy thứ
   trang hiển thị;
3. Nhấp **Save**.

!!! note "Đổi cổng?"
    Cổng trong địa chỉ redirect phải khớp cổng bạn thực sự
    dùng để truy cập Vibe Seller. Nếu sau này đổi, cập nhật
    trường này trên developer portal luôn.

## Bước 3: Copy thông tin xác thực và kết nối

1. Trên cùng trang Edit, copy **Client ID** và
   **Client Secret**;
2. Mở **Cài đặt → Tích hợp → Dida365 / TickTick** trong Vibe
   Seller (đó là nhãn của thẻ; bản thân trang có tiêu đề
   "TickTick / Dida365"), chọn dịch vụ của bạn (China / International)
   và dán cả hai giá trị vào các trường bước-4;
3. Nhấp **Authorize** — popup ủy quyền TickTick mở ra; đăng nhập
   và duyệt. Popup tự đóng và trạng thái thẻ
   đổi thành "Đã kết nối".

![Wizard cài đặt TickTick trong Vibe Seller](images/ticktick_wizard_en.png)

!!! note "Popup bị chặn?"
    Trang ủy quyền mở dưới dạng pop-up. Nếu trình duyệt chặn
    nó, nhấp biểu tượng chặn pop-up trên thanh địa chỉ, chọn
    "Luôn cho phép pop-up từ trang này", rồi nhấp **Authorize**
    lần nữa.

## Bước 4 (tùy chọn): Chọn project mặc định

Khi đã kết nối bạn có thể chọn **project mặc định** — task được
tạo tự động (từ đồng bộ sự kiện, chẳng hạn) rơi vào đó. Để trống
thì AI chạm được mọi project. Nhấp **Lưu** để giữ lựa chọn.

## Kiểm tra

1. Trạng thái của thẻ trong Cài đặt hiện **Đã kết nối**;
2. Thử một tác vụ: "Thêm task TickTick: đối chiếu hóa đơn tháng trước trước
   thứ Sáu";
3. Mở app hoặc trang web TickTick — nếu task ở đó, bạn đã xong.

## AI làm được gì với nó

- **Tạo task**: biến to-do bạn nói thành mục trong đúng
  list, kèm hạn và độ ưu tiên;
- **Đọc task**: tóm tắt việc còn mở trong list, kiểm tra tiến độ,
  báo cáo thay đổi;
- **Cập nhật task**: đánh dấu xong, dời ngày, thêm ghi chú.

Dữ liệu task chỉ đi giữa máy triển khai của bạn và API chính thức
của TickTick; thông tin xác thực được mã hóa trên máy của bạn.

## FAQ

<details markdown="1"><summary><b>"Authorize" lỗi redirect_uri mismatch?</b></summary>

OAuth Redirect URL trên developer portal không khớp với thứ
Vibe Seller hiển thị. Kiểm tra lại trang Edit: scheme (http/https), host
(localhost hoặc domain của bạn), cổng và path phải giống hệt nhau. Lưu và
nhấp **Authorize** lần nữa.
</details>

<details markdown="1"><summary><b>Truy cập từ xa cảnh báo hostname trần bị từ chối?</b></summary>

Developer portal TickTick chỉ chấp nhận `localhost` hoặc domain đầy đủ
(vd `host.example.com`) — hostname trần như
`http://myserver:7777` bị từ chối. Cách xử lý: mở trình duyệt trên chính máy
server, hoàn tất ủy quyền một lần tại
`http://localhost:7777`, rồi tiếp tục dùng trang từ xa; hoặc truy cập
trang qua domain đầy đủ (vd tên `*.ts.net` của Tailscale).
</details>

<details markdown="1"><summary><b>Một thời gian sau nó ngừng hoạt động?</b></summary>

Kiểm tra thẻ trong Cài đặt. Nếu nó ghi "Chưa kết nối", nhấp
**Authorize** thêm lần nữa — Client ID / Secret của bạn vẫn được lưu,
nên không cần nhập lại gì.
</details>

<details markdown="1"><summary><b>Kết nối China và quốc tế cùng lúc được không?</b></summary>

Một lúc chỉ một dịch vụ (chúng chia một slot kết nối). Để
chuyển, **Ngắt kết nối** trước rồi kết nối phiên bản kia.
</details>

<details markdown="1"><summary><b>Ngắt kết nối thế nào?</b></summary>

Nhấp **Ngắt kết nối** trên thẻ trong Cài đặt và xác nhận. AI
mất quyền truy cập ngay lập tức. App đã đăng ký trên developer portal
có thể để lại — bạn ủy quyền lại được sau.
</details>
