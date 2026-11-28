---
description: Tích hợp email — kết nối hộp thư trong Vibe Seller để AI đọc, phân loại và trả lời mail. Cách lấy mã ủy quyền 163/QQ hay app password Gmail, từng bước.
---

# Tích hợp Email

Kết nối hộp thư chăm sóc khách hàng với Vibe Seller và AI có thể mở
hộp thư khi chạy tác vụ, phân loại thư theo cách bạn muốn, và
soạn và gửi trả lời — không còn copy-paste giữa các cửa sổ.
Nếu bạn không muốn AI gửi từ một hộp thư, tắt
quyền gửi email của hộp thư đó.

Mọi thứ chạy trên IMAP / SMTP chuẩn. **Bạn không bao giờ gõ mật khẩu email
thật** — 163 và QQ Mail dùng *mã ủy quyền*, Gmail dùng
*app password*. Mỗi mục nhà cung cấp bên dưới chỉ chính xác cách lấy.

Mỗi tích hợp được cấu hình ở đâu và chúng phân chia ra sao: xem
[Tổng quan tích hợp](integrations.md).

## Bạn cần gì

- Một hộp thư bạn dùng (163 / 126 / yeah.net, QQ Mail và Gmail đều
  được hỗ trợ);
- **Mã ủy quyền** của nó (hoặc app password Gmail) — một mục ngắn
  cho mỗi nhà cung cấp bên dưới;
- Outlook / Hotmail **không được hỗ trợ** — xem
  [FAQ](#faq).

## NetEase Mail (163 / 126 / yeah.net)

Các bước giống nhau cho cả ba tên miền — server được
điền tự động, nên bạn chỉ xử lý mã ủy quyền.

### Bước 1: Lấy mã ủy quyền client

1. Đăng nhập [web mail](https://email.163.com/) (126: [email.126.com](https://email.126.com/),
   yeah.net tương tự), nhấp **Settings → POP/SMTP/IMAP** trên cùng;
2. Bật **dịch vụ IMAP/SMTP** (khuyến nghị IMAP — nó đồng bộ
   với web mail);
3. Nhấp "Continue" trong hộp thoại và xác minh bằng SMS (quét QR code
   hoặc gửi tin nhắn thủ công);
4. **Mã ủy quyền 16 ký tự** xuất hiện — nó chỉ hiện **một lần**,
   nên copy ngay. Một mã dùng được cho nhiều client; dùng
   "Add authorization password" khi cần mã mới.

Các bước đầy đủ có hình: trợ giúp NetEase
[How to enable client protocols](https://help.mail.163.com/faqDetail.do?code=d7a5dc8471cd0c0e8b4b8f4f8e49998b374173cfe9171305fa1ce630d7f67ac2a5feb28b66796d3b).

### Bước 2: Thêm vào Vibe Seller

Mở **Cài đặt → Email** trong Vibe Seller:

![Cài đặt → Email](images/email_tab_en.png)

Nhấp **+ Thêm Email**:

1. Gõ địa chỉ đầy đủ (vd `yourname@163.com`) — khi trường
   mất focus, server IMAP / SMTP được **tự nhận diện**
   (`imap.163.com`, `smtp.163.com`);
2. Dán mã ủy quyền 16 ký tự vào "Password/App Key";
3. Nhấp **Test Connection**. Khi nó báo "Connection successful",
   nhấp **Lưu**.

![Thêm hộp thư — server tự nhận diện](images/email_addform_en.png)

Nếu mã sai hoặc dịch vụ tắt, lỗi thật của nhà cung cấp
xuất hiện trong ô đỏ — sửa và test lại:

![Test thất bại hiện lỗi thật của nhà cung cấp](images/email_testfail_en.png)

Hộp thư giờ xuất hiện trong danh sách. Nhấp **Liên kết với gian hàng** để gắn
nó với gian hàng — chỉ hộp thư đã liên kết mới hiển thị với AI trong
tác vụ của gian hàng đó.

![Thẻ hộp thư đã lưu với liên kết gian hàng](images/email_account_en.png)
![Thẻ hộp thư đã liên kết với gian hàng](images/email_linked_en.png)

## QQ Mail

### Bước 1: Bật dịch vụ và lấy mã

1. Đăng nhập [QQ Mail trên web](https://mail.qq.com/), mở
   **Settings → Account & Security** trên cùng;
2. Tìm "POP3/IMAP/SMTP/Exchange/CardDAV service" và bật
   **IMAP/SMTP**;
3. Xác minh bằng SMS với số điện thoại đã liên kết, rồi nhấp "I have sent
   it";
4. **Mã ủy quyền 16 ký tự** hiện ra — đây, **không phải mật khẩu QQ
   của bạn**, là thứ client bên thứ ba đăng nhập. Copy và lưu nó.

Quên hoặc bị lộ? Reset trong **Settings → Account & Security →
Device management → Authorization codes** — mã cũ ngừng hoạt động
ngay lập tức. ([hướng dẫn chính thức](https://help.mail.qq.com/detail/0/1087))

!!! note "Mail doanh nghiệp (exmail)"
    Địa chỉ Tencent Exmail (`you@yourcompany.com`) dùng server khác
    (`imap.exmail.qq.com` / `smtp.exmail.qq.com`).
    Administrator phải mở IMAP/SMTP trong admin console trước, rồi
    bạn tạo mã client trong **Settings → Email Associating**
    của web mail. Nhập hai server đó thủ công khi thêm
    tài khoản. Xem
    [hướng dẫn Tencent](https://open.work.weixin.qq.com/help2/pc/19886).

### Bước 2: Thêm vào Vibe Seller

Giống NetEase: **Cài đặt → Email → + Thêm Email**, địa chỉ
`yourname@qq.com`, dán mã 16 ký tự, **Test Connection**,
lưu, liên kết với gian hàng. Server QQ cũng tự nhận diện (`imap.qq.com`,
`smtp.qq.com`).

## Gmail

Gmail dùng **app password** thay cho mật khẩu đăng nhập, và
yêu cầu 2-Step Verification trước.

### Bước 1: Bật 2-Step Verification

1. Mở [trang bảo mật Google Account](https://myaccount.google.com/security);
2. Dưới "How you sign in to Google", bắt đầu **2-Step Verification**
   và làm theo hướng dẫn
   ([hướng dẫn chính thức](https://support.google.com/mail/answer/185839)).

### Bước 2: Tạo app password

1. Khi 2-Step Verification đã bật, mở trang
   [App passwords](https://myaccount.google.com/apppasswords);
2. Chọn "Other (custom name)", đặt tên dễ nhận ra (vd
   `vibe-seller`) và nhấp **Generate**;
3. Google hiện **mật khẩu 16 ký tự** chia bốn nhóm — copy nó.
   Khi dán vào Vibe Seller, **bỏ qua dấu cách** và nhập
   thành một chuỗi liền.

([hướng dẫn chính thức](https://support.google.com/mail/answer/185833))

!!! note "Tài khoản Google Workspace (công việc / trường học)"
    Trên tài khoản Google Workspace được quản lý, administrator có thể đã
    **tắt IMAP hoặc app password**. Nếu bạn không tìm thấy trang
    "App passwords" hay tab "Forwarding and POP/IMAP", hãy hỏi
    administrator của bạn.

### Bước 3: Thêm vào Vibe Seller

**Cài đặt → Email → + Thêm Email**, địa chỉ `yourname@gmail.com`, dán
app password 16 ký tự (không dấu cách), **Test Connection**, lưu,
liên kết với gian hàng. Server tự nhận diện là `imap.gmail.com` /
`smtp.gmail.com`.

## Outlook / Hotmail: không hỗ trợ

**Hộp thư Outlook.com, Hotmail và Live không kết nối được.**
Microsoft đã loại bỏ đăng nhập mật khẩu (Basic Authentication) — những
tài khoản đó yêu cầu OAuth2, trong khi Vibe Seller kết nối bằng
mã ủy quyền / mật khẩu. Nhấp "Test Connection" với hộp thư
Outlook sẽ hiện lỗi của chính nhà cung cấp
(`Basic authentication is disabled.`); đó không phải vấn đề cấu hình.
Nếu bạn cần những thư đó, hãy forward mail Outlook sang hộp thư được hỗ trợ
trước.

## Kiểm tra

Ba kiểm tra nhanh:

1. **Test Connection** báo "Connection successful" — kiểm tra
   truy cập thư đến (IMAP);
2. Sau **Lưu**, hộp thư trong danh sách và **đã liên kết với gian hàng**;
3. Tạo tác vụ hỏi "thư mới nhất trong hộp thư này là gì?" —
   nếu AI báo các tiêu đề và người gửi gần đây, bạn đã xong.

## Tắt quyền gửi email {#turn-off-the-email-sending-permission}

Mọi hộp thư mặc định **có thể gửi**: AI đọc, phân loại, soạn và
gửi được. Nếu bạn không muốn AI gửi từ một hộp thư (chỉ đọc và
soạn chẳng hạn), tắt quyền gửi email của nó **theo từng hộp thư**:

1. Vào **Cài đặt → Email** và tìm hộp thư trong danh sách;
2. Tắt công tắc **"Quyền gửi email"** trên thẻ của nó
   (xám nghĩa là tắt);
3. Mỗi hộp thư riêng biệt: tắt cho hộp thư A thì
   hộp thư B vẫn gửi bình thường.

Để cho gửi lại, bật lại cùng công tắc.

![Công tắc "Quyền gửi email": tắt cho hộp thư trên, bật cho hộp thư dưới](images/email_allow_send_en.png)

**Kiểm tra**: tạo tác vụ nhờ AI "gửi email test từ hộp thư này
cho tôi" (đưa nó một hộp thư khác của bạn). Khi công tắc bật,
thư đến trong vài phút; khi tắt, AI báo việc gửi
từ hộp thư đó đã bị tắt và cho bạn xem bản nháp thay thế.

Thay đổi có hiệu lực ngay lập tức. Quy tắc được thực thi trên server, không
trông chờ vào AI: hộp thư đã tắt gửi không gửi được, bất kể
tác vụ nói gì.

Chỉ bạn đổi được công tắc, khi đã đăng nhập web UI: không AI trong tác vụ
nào cũng không client AI bên ngoài dùng API key làm được. **Điều này
đúng khi đăng nhập đang bật** — nếu bạn tắt đăng nhập trong Cài đặt,
server không phân biệt được web UI với request của AI không
mang credential, nên công tắc không chặn được AI cố tình
vượt qua. Giữ đăng nhập bật nếu nhiều người dùng instance này hoặc điều này
quan trọng với bạn.

## AI làm được gì với nó

- **Đọc mail**: tìm hộp thư theo tiêu đề / người gửi / thời gian, đọc
  nội dung và danh sách đính kèm. Mail đồng bộ về database cục bộ mỗi
  5 phút, và tác vụ có thể kích hoạt đồng bộ ngay;
- **Phân loại và tóm tắt**: nhóm thư theo quy tắc của bạn, trích
  ý chính, biến chuỗi thư thành bảng hoặc danh sách;
- **Gửi mail**: soạn trả lời và gửi theo chỉ dẫn. Công tắc
  "Quyền gửi email" của mỗi hộp thư mặc định bật và bạn
  tắt được theo từng hộp thư (xem
  [Tắt quyền gửi email](#turn-off-the-email-sending-permission)).
  Khi nó tắt, AI
  cho bạn xem email đã soạn để bạn tự gửi hoặc bật lại
  công tắc và yêu cầu lần nữa. Nói "cho tôi xem trước khi gửi" trong
  tác vụ giúp bạn kiểm soát.

Mail nằm trong máy triển khai của chính bạn: mật khẩu hộp thư được lưu
mã hóa, thư đồng bộ vào database cục bộ, và AI truy cập
chúng qua các công cụ được kiểm soát.

## FAQ {#faq}

<details markdown="1" id="test-connection-failed"><summary><b>"Test Connection" lỗi "LOGIN Login error or password error"?</b></summary>

Mail server từ chối đăng nhập. Hầu như luôn là một trong:

- **Sai mã ủy quyền** — hoặc bạn nhập mật khẩu đăng nhập.
  Với 163 / QQ Mail trường phải chứa mã 16 ký tự;
- **IMAP/SMTP đang tắt** — kiểm tra cài đặt web của nhà cung cấp.

Sửa và test lại — lý do chính xác hiện trong ô đỏ.
</details>

<details markdown="1" id="already-added"><summary><b>Nó báo "Hộp thư này đã được thêm"?</b></summary>

Hộp thư đã có trong danh sách. Để đổi mã ủy quyền,
xóa mục cũ trước, rồi thêm lại với mã mới.
</details>

<details markdown="1"><summary><b>QQ Mail chỉ hiện 30 ngày gần nhất?</b></summary>

QQ Mail mặc định đưa cho client bên thứ ba 30 ngày gần nhất. Trong
web mail dưới **Settings → Account & Security**, đổi tùy chọn fetch
từ "Last 30 days" thành "All".
</details>

<details markdown="1" id="servers-not-detected"><summary><b>Nếu server không tự nhận diện thì sao?</b></summary>

Tự nhận diện bao phủ các nhà cung cấp phổ biến (163 / 126 / yeah.net, QQ,
Gmail, …). Với tên miền khác nó đoán `imap.yourdomain.com`, vốn
thường sai — hãy điền server theo tài liệu của nhà cung cấp.
IMAP thường là cổng 993 (SSL); SMTP là 465 (SSL) hoặc 587.
</details>

<details markdown="1"><summary><b>AI nói không thấy thư mới?</b></summary>

Mail tự đồng bộ mỗi 5 phút — chờ chút hoặc bảo
tác vụ "đồng bộ ngay" và kiểm tra lại. Cũng đảm bảo hộp thư đã
**liên kết với gian hàng**: hộp thư chưa liên kết vô hình với
tác vụ của gian hàng đó.
</details>

<details markdown="1"><summary><b>AI nói không gửi được email?</b></summary>

Nếu AI trả lời việc gửi từ hộp thư đã bị tắt, công tắc
**"Quyền gửi email"** của hộp thư đó đã bị tắt (hộp thư khởi đầu với nó bật, nên có ai đó đã tắt nó trong
Cài đặt). Vào **Cài đặt → Email**, bật lại trên thẻ của hộp thư đó,
và bảo tác vụ gửi lại.

Nếu công tắc bật mà gửi vẫn lỗi, kiểm tra hai thứ: thẻ
hiện SMTP server (với "No SMTP" nó không gửi được), và
mã ủy quyền / app password còn hiệu lực (gửi cũng dùng nó).
</details>

<details markdown="1"><summary><b>Đổi mã hoặc gỡ hộp thư thế nào?</b></summary>

Khi mã thay đổi: **xóa** mục cũ, rồi thêm hộp thư
lại với mã mới. Xóa cũng gỡ liên kết gian hàng của nó; bản thân thư
không bị động vào.
</details>

<details markdown="1"><summary><b>Outlook / Hotmail có dùng được không?</b></summary>

Hiện tại không — xem
[Outlook / Hotmail](#outlook--hotmail-not-supported). Microsoft yêu cầu OAuth2
khi đăng nhập mật khẩu đã bị loại bỏ.
</details>
