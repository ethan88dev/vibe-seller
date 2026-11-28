---
description: 'Đẩy kết quả tác vụ, báo cáo và cảnh báo thẳng vào nhóm chat — cài đặt chat bot cho WeCom / DingTalk / Feishu / Slack: tạo bot, cài đặt bảo mật, test gửi và FAQ.'
---

# Chat bot (WeCom / DingTalk / Feishu / Slack)

Kết nối bot nhóm chat trong Vibe Seller và kết quả tác vụ, báo cáo và
cảnh báo đổ vào nhóm chat — không còn copy-paste. Hỗ trợ WeCom (企业微信),
DingTalk (钉钉), Feishu / Lark (飞书) và Slack.

Khi đã kết nối, nói "gửi báo cáo tuần này vào nhóm vận hành" —
trong tác vụ, hoặc như tin nhắn tiếp theo — và tin nhắn được gửi đi. Để kiểm tra
cài đặt bất cứ lúc nào, nhấn **Test**. Bot chỉ đăng chiều ra; đọc ngược
nhóm chưa được nối.

Mỗi tích hợp được cấu hình ở đâu và chúng phân chia ra sao: xem
[Tổng quan tích hợp](integrations.md).

## Bạn được gì

- Kết quả tác vụ, cảnh báo và báo cáo đăng vào nhóm. Bot WeCom
  cũng gửi được **file** (PDF, ảnh, spreadsheet, tới 20 MB).
- Không gì tự động đăng. Tin nhắn đi khi bạn nhấn
  **Test**, hoặc khi agent gửi vì bạn yêu cầu. Thông báo
  hoàn thành tác vụ vẫn chỉ xuất hiện trong web UI Vibe Seller.
- Một bot thuộc một nhóm. Để đăng vào nhiều nhóm, thêm
  nhiều bot.

Bốn nền tảng khác nhau chút ít:

| | WeCom | DingTalk | Feishu / Lark | Slack |
|---|---|---|---|---|
| Ở đâu | chỉ nhóm nội bộ | nhóm thường + external | nhóm chat | channel |
| Bảo mật | không (URL là credential) | keyword / signing / IP range | keyword / signature / IP allowlist | không (URL là credential) |
| Text | 2 KB | ~20 KB | 20 KB | 40.000 ký tự |
| Markdown | 4 KB (tập rút gọn) | ~20 KB (tiêu đề suy ra) | 20 KB (dạng card) | 12.000 ký tự |
| File | ✔ tới 20 MB | ✘ | ✘ | ✘ |
| Giới hạn tốc độ | 20 tin/phút | 20 tin/phút | 100 tin/phút | xem tài liệu Slack |

## Cần chuẩn bị gì

1. Một nhóm bạn được phép thêm bot (trang của từng nền tảng nêu
   quy tắc riêng).
2. **Webhook URL** của bot — các bước ở
   [trang nền tảng của bạn](#choose-your-platform). URL *chính là*
   credential; không bao giờ đăng nó nơi công khai.
3. Với DingTalk và Feishu: **signing secret** và/hoặc **keyword**
   nếu bạn bật các cài đặt bảo mật đó.

## Chọn nền tảng của bạn {#choose-your-platform}

Tạo bot trong nhóm trước, copy webhook URL, rồi thêm nó
trong Vibe Seller:

- [WeCom (企业微信)](chat-bots-wecom.md)
- [DingTalk (钉钉)](chat-bots-dingtalk.md)
- [Feishu / Lark (飞书)](chat-bots-feishu.md)
- [Slack](chat-bots-slack.md)

Cả bốn đều theo ba bước giống nhau: tạo bot trong nhóm,
copy webhook URL, dán vào Vibe Seller và nhấn Test. Chúng
khác nhau chỉ ở vị trí mục và cài đặt bảo mật nào tồn tại.

## Thêm bot trong Vibe Seller

1. Mở web UI Vibe Seller tại **Cài đặt → Tích hợp → Chat
   bot** và nhấp **Thêm Bot**:

    ![Thẻ chat-bot khi chưa có bot nào](images/chatbots_empty_en.png)

2. Đặt **tên** (vd "Cảnh báo vận hành") và dán toàn bộ
   **Webhook URL**. Nền tảng được nhận diện từ URL và hiện dưới dạng
   huy hiệu; bên dưới một gợi ý một dòng nói copy Webhook URL
   từ đâu (vd DingTalk: "Group settings → Bots → Add custom robot →
   copy the Webhook URL."), kèm link tới tài liệu nền tảng:

    ![Form thêm bot: tên + Webhook URL, không mục bảo mật, Lưu/Hủy ở dưới](images/chatbots_form_wecom_en.png)

3. Form bên dưới chỉ hiện cài đặt bảo mật của riêng nền tảng đó.
   DingTalk có "Cài đặt bảo mật (chọn ít nhất một)" — tick ít nhất
   cài đặt bạn thực sự đã cấu hình (mọi cái robot dùng, nếu nó kết hợp)
   và chỉ trường của tùy chọn được tick xuất hiện. Feishu
   có "Cài đặt bảo mật (tùy chọn)" nơi tick một tùy chọn sẽ hiện
   trường của nó; WeCom và Slack hoàn toàn không có mục bảo mật:
    - **加签 / 签名校验** (signed secret / signature): secret `SEC…`
      (DingTalk) hoặc secret chữ ký (Feishu), vào
      trường của tùy chọn đã tick.
    - **自定义关键词** (keyword): một trong các keyword bạn đã cấu hình
      trên nền tảng.
    - **IP 地址段 / IP 白名单** (IP range / whitelist): không có gì
      để điền — allowlist đặt phía nền tảng; tick nó
      ghi nhận rằng bạn dùng nó.

    ![Form DingTalk: 加签 được tick dưới "Cài đặt bảo mật (chọn ít nhất một)", secret đã dán, Lưu/Hủy ở dưới](images/chatbots_form_dingtalk_en.png)

4. Nhấp **Lưu**. Bot xuất hiện trong danh sách với huy hiệu nền tảng,
   tag "signed" và keyword; webhook URL bị che:

    ![Danh sách bot đã cấu hình](images/chatbots_list_en.png)

5. Nhấp **Test** trên bot. Xác nhận xanh nghĩa là hoạt động:

    ![Test thành công: thông báo xanh dưới hàng bot](images/chatbots_test_ok_en.png)

    Khi thất bại, lý do thật của nền tảng xuất hiện dưới hàng bot.
    `token is not exist` (lỗi DingTalk 300005) ở đây nghĩa là
    access_token sai hoặc bot đã bị xóa — copy lại địa chỉ
    từ nhóm. Xem [FAQ](#faq) cho các lỗi khác:

    ![Test thất bại: thông báo đỏ dưới hàng bot](images/chatbots_test_fail_en.png)

Để đổi bot sau này, nhấp **Sửa**. Webhook URL đầy đủ chỉ
admin xem được — mọi người khác luôn thấy dạng che.

Để xóa bot, nhấp **Xóa** và xác nhận. Nó biến mất khỏi Vibe
Seller; bản thân bot vẫn còn trong nhóm chat, nên xóa nó ở đó
nữa nếu bạn không còn muốn.

## Kiểm tra

1. Nhấn **Test** — nhóm hiện
   `Vibe Seller: chat bot connection test ✅`.
2. Rồi chạy một tác vụ thật: khi tạo, nói "khi xong, gửi
   kết quả vào nhóm vận hành", hoặc gửi nội dung tương tự như tin nhắn tiếp theo
   khi tác vụ xong. Agent của tác vụ đăng qua bot (trên
   WeCom nó cũng đính kèm được file báo cáo).

## Bot đăng gì

- **Chỉ những gì được yêu cầu**: tin nhắn test của bạn, tin nhắn agent của tác vụ
  gửi vì bạn bảo nó, hoặc tin do công cụ AI bên ngoài đã kết nối gửi. Vibe Seller không bao giờ tự đẩy thông báo tác vụ vào nhóm.
- Agent của tác vụ gửi được text và markdown (WeCom còn gửi được
  file — capture và file tải của tác vụ, tới 20 MB mỗi cái). Nó không bao giờ
  thấy webhook secret của bạn; secret nằm trong Vibe Seller.
- Markdown hiển thị khác nhau theo nền tảng:

  | Nền tảng | Markdown |
  |---|---|
  | WeCom | tập rút gọn: heading, bold, link, inline code, quote — không bảng |
  | DingTalk | heading, bold, link, ảnh, list, quote; tiêu đề thông báo lấy từ dòng đầu |
  | Feishu | gửi dạng card; hỗ trợ markdown thông dụng |
  | Slack | markdown chuẩn (Block Kit) |

## FAQ {#faq}

<details markdown="1"><summary><b>Chat bot khác kết nối WeCom / Feishu / DingTalk thế nào?</b></summary>

|  | Chat bot | Kết nối WeCom / Feishu / DingTalk |
|---|---|---|
| Cách cài đặt | Dán webhook URL của bot nhóm — không đăng nhập, không ủy quyền | Admin quét QR code hoặc mở link và ủy quyền một lần |
| AI làm được gì | Chỉ đăng tin nhắn vào đúng nhóm bot ở trong (bot WeCom cũng gửi được file) | Làm việc đầy đủ trong quyền của tài khoản đã ủy quyền: đọc ghi docs, sheets, calendar, to-do và mail, và gửi tin nhắn |
| Đọc được gì không? | Không, chỉ đăng | Có — những gì tài khoản đã ủy quyền thấy được |
| Phù hợp cho | Đẩy kết quả tác vụ, báo cáo ngày và nhắc nhở vào nhóm cố định | Để AI thực sự làm việc trên nền tảng: viết docs, dọn sheets, đặt lịch, nhắn người |

Để kết nối, xem [WeCom / Feishu / DingTalk](workplace-cli.md). Bạn dùng được cả hai: ví dụ AI viết tài liệu trong WeCom, rồi chat bot đăng link của nó vào nhóm vận hành.
</details>

<details markdown="1" id="test-errors"><summary><b>Các lỗi test nghĩa là gì?</b></summary>

Nút Test hiện phản hồi của chính nền tảng; mã lỗi
nền tảng ở trong ngoặc. Những lỗi thường gặp:

| Thông báo (mã lỗi) | Nguyên nhân | Cách sửa |
|---|---|---|
| `invalid webhook url` (WeCom 93000) | URL sai, hoặc bot đã bị xóa | copy lại địa chỉ từ nhóm |
| `token is not exist` (DingTalk 300005) | access_token sai, hoặc bot đã bị xóa | copy lại địa chỉ từ nhóm |
| `param invalid: incoming webhook access token invalid` (Feishu 19001) | URL sai, hoặc bot đã bị xóa | copy lại địa chỉ từ nhóm |
| `no_team` (Slack) | webhook URL sai, hoặc đã bị thu hồi | copy lại từ cài đặt app |
| `Key Words Not Found` (Feishu 19024) | kiểm tra keyword bật, tin nhắn thiếu keyword | điền trường 自定义关键词, hoặc chuyển sang kiểm tra chữ ký |
| `keywords not in content` (DingTalk 310000) | kiểm tra keyword bật, tin nhắn thiếu keyword | điền trường 自定义关键词 với một keyword của nền tảng |
| `sign not match` / `invalid timestamp` (DingTalk 310000) | signing bật, sai secret | kiểm tra trường 加签 chứa key SEC… của bot này |
| `sign match fail or timestamp is not within one hour` (Feishu 19021) | kiểm tra chữ ký thất bại | kiểm tra secret trong trường 签名校验; rồi đồng hồ hệ thống của máy chạy Vibe Seller |
| `ip … not in whitelist` (DingTalk 310000) / `Ip Not Allowed` (Feishu 19022) | IP allowlist bật, IP egress của bạn không có trong danh sách | chuyển sang 自定义关键词 / 加签, hoặc thêm IP egress |

Thông báo lỗi WeCom cũng mang theo IP egress của bạn (`from ip: …`) để bạn
đối chiếu allowlist.

</details>

<details markdown="1"><summary><b>Nói là đã gửi, nhưng nhóm không thấy gì?</b></summary>

Ba nguyên nhân thường gặp:

1. Nhóm WeCom bật **mute all** — tin nhắn bot được chấp nhận
   nhưng không bao giờ hiển thị. Nhờ chủ nhóm tắt mute (tài liệu
   chính thức có ghi).
2. Sai nhóm: một webhook thuộc một nhóm (với Slack,
   kênh đã chọn lúc tạo). Thêm bot khác cho nhóm kia.
3. Đảm bảo bạn đang xem đúng nhóm bot được thêm vào, không phải
   nhóm tên giống.

</details>

<details markdown="1"><summary><b>Keyword được thêm vào thế nào?</b></summary>

Bảo mật keyword của DingTalk và Feishu yêu cầu mọi tin nhắn chứa
một keyword. Bạn chỉ điền **một** keyword của nền tảng vào trường
自定义关键词: khi tin nhắn thiếu nó, Vibe Seller thêm nó ở
dòng cuối của chính nó, nên agent của tác vụ không cần biết keyword.
Nếu tin nhắn đã chứa nó, không có gì được thêm.

</details>

<details markdown="1"><summary><b>Feishu bật keyword, và markdown lỗi Key Words Not Found?</b></summary>

Hướng dẫn chính thức của Feishu nói kiểm tra keyword "chỉ áp dụng cho
tham số text như text và title", và markdown được gửi dưới dạng
card có body không nằm trong các trường đó. Nếu bạn thấy lỗi này, chuyển
cài đặt bảo mật sang **kiểm tra chữ ký**, hoặc đưa keyword vào
heading của card. (Chúng tôi chưa kiểm chứng lại tổ hợp này trên
nhóm thật; xử lý theo gợi ý của lỗi.)

</details>

<details markdown="1"><summary><b>Điền IP allowlist thế nào?</b></summary>

Dùng **IP egress công cộng** của máy chạy Vibe Seller (không phải
địa chỉ LAN) — trang "what is my IP" nào cũng hiện nó. IP mạng gia đình
thay đổi thường xuyên và làm hỏng allowlist; nên dùng **keyword** hoặc
**signing** ở đó. DingTalk chấp nhận dải CIDR (`1.1.1.0/24`), Feishu
chấp nhận wildcard (`123.12.1.*`).

</details>

<details markdown="1"><summary><b>Tin nhắn quá dài?</b></summary>

Xem giới hạn trong bảng trên. Tin nhắn quá cỡ bị chặn
trước khi gửi, với thông báo kiểu `WeCom limit is 2048 bytes;
message is 3000 — split it into several messages.` Bảo agent của
tác vụ chia báo cáo dài thành nhiều tin nhắn, hoặc gửi dạng
file WeCom.

</details>

<details markdown="1"><summary><b>Một bot đăng được vào nhiều nhóm không?</b></summary>

Không. Một webhook thuộc về nhóm nó được tạo trong đó (với Slack,
kênh đã chọn). Thêm một bot mỗi nhóm trong từng nhóm chat, rồi một
hàng mỗi bot trong Vibe Seller.

</details>

<details markdown="1"><summary><b>Webhook URL bị lộ — giờ sao?</b></summary>

Webhook URL là credential để đăng vào nhóm của bạn: ai có nó đều đăng được.
Xóa và tạo lại bot trong nhóm chat (DingTalk
và Feishu cũng có thể chỉ reset secret), rồi thay URL dưới
**Sửa** trong Vibe Seller, hoặc xóa hàng và thêm lại. Danh sách
chỉ hiện URL bị che và chỉ admin xem được bản đầy đủ.

</details>

<details markdown="1"><summary><b>DingTalk báo bot bị throttle?</b></summary>

DingTalk cho 20 tin nhắn mỗi phút mỗi bot và throttle bot
10 phút khi vượt quá (lỗi 410100, "发送速度太快而限流"). Với loạt
cảnh báo dồn dập, gộp chúng thành một bản digest markdown.

</details>
