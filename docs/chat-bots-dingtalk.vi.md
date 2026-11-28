---
description: 'Các bước tạo bot nhóm DingTalk: mục custom robot, cài đặt bảo mật keyword / signing / IP, copy webhook URL, cùng giới hạn throttle và kích thước.'
---

# DingTalk (钉钉)

## Tạo bot trong DingTalk

1. Mở DingTalk, vào nhóm và nhấp bánh răng **cài đặt nhóm**
   ở trên bên phải → **Robots → Add robot**, chọn **custom
   robot** (một số client gọi mục là "Smart group assistant").
   Nhóm thường và external đều được; bot chỉ đăng vào nhóm,
   không bao giờ vào chat một-một.
2. Đặt tên (avatar tùy chọn), rồi cài đặt **bảo mật** — DingTalk
   bắt buộc ít nhất một trong:
    - **Custom keyword**: tối đa 10; mọi tin nhắn phải chứa ít nhất
      một trong chúng. Ghi lại một cái cho trường 自定义关键词 (keyword)
      của Vibe Seller — Vibe Seller thêm nó vào tin nhắn nào thiếu.
    - **Signing (加签)**: copy secret `SEC…` vào trường
      加签 của Vibe Seller; mọi tin nhắn được ký tự động.
    - **IP range**: chỉ các IP egress công cộng này được gọi webhook.
      Nếu bạn dùng cái này, chỉ cần tick IP 地址段 trong Vibe
      Seller — không có gì để điền.
3. Chấp nhận điều khoản, nhấp **Done** và copy **Webhook URL**:

    ```
    https://oapi.dingtalk.com/robot/send?access_token=xxxxxxxx
    ```

Tài liệu chính thức: [Custom robot access](https://open.dingtalk.com/document/group/custom-robot-access) · [Custom robot security settings](https://open.dingtalk.com/document/robots/customize-robot-security-settings)

Nên biết:

- Tối đa **20 tin nhắn mỗi phút** mỗi bot; vượt quá thì bot bị throttle
  10 phút.
- Tin nhắn markdown lấy tiêu đề từ dòng đầu — đó là thứ
  thông báo và danh sách chat hiển thị.
- Không gửi file; giữ tin nhắn dưới ~20 KB.

## Thêm vào Vibe Seller

1. Mở Vibe Seller, vào **Cài đặt → Tích hợp → Chat bot**, và
   nhấp **Thêm Bot**;
2. Nhập **tên** (vd "Cảnh báo vận hành") và dán **Webhook URL** bạn
   vừa copy — nền tảng được nhận diện là DingTalk và mục "Cài đặt
   bảo mật (chọn ít nhất một)" xuất hiện. Tick ít nhất cài đặt
   bạn thực sự đã cấu hình trong nhóm; chỉ trường của tùy chọn được tick
   hiện ra (tick mọi cái robot dùng — DingTalk kiểm tra từng cái):
   - **加签 (signed secret)**: dán secret `SEC…`;
   - **自定义关键词 (keyword)**: một trong các keyword của bạn (tin nhắn thiếu nó
     được server tự thêm vào);
   - **IP 地址段 (IP range)**: không có gì để điền — dải đặt trong
     DingTalk; mục này chỉ ghi nhận bạn dùng nó.

   ![Form DingTalk: 加签 được tick dưới "Cài đặt bảo mật (chọn ít nhất một)", secret đã dán, Lưu/Hủy ở dưới](images/chatbots_form_dingtalk_en.png)

3. Nhấp **Lưu** — hàng trong danh sách hiện huy hiệu nền tảng, bot
   có ký hay không, và keyword của nó;
4. Nhấp **Test** trên hàng của bot: một dòng xanh xuất hiện và nhóm
   nhận tin nhắn test:

   ![Test thành công: thông báo xanh dưới hàng bot](images/chatbots_test_ok_en.png)

Khi test thất bại, lỗi thật của DingTalk hiện dưới hàng —
`token is not exist` trong ảnh (lỗi 300005) nghĩa là
access_token sai hoặc bot đã bị xóa; copy lại địa chỉ trong
nhóm và lưu lại:

![Test thất bại: thông báo đỏ dưới hàng bot](images/chatbots_test_fail_en.png)

Các mã lỗi khác được giải thích trong [Chat bot](chat-bots.md#faq).
