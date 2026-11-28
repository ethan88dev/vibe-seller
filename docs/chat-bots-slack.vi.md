---
description: 'Các bước tạo bot Slack: app mới, bật Incoming Webhooks, ủy quyền kênh và copy webhook URL, cùng việc khóa kênh và giới hạn tin nhắn.'
---

# Slack

## Tạo bot trong Slack

1. Mở [api.slack.com/apps](https://api.slack.com/apps) và **Create
   New App** cho workspace của bạn.
2. Trong cài đặt app mở **Incoming Webhooks** và gạt bật.
3. Nhấp **Add New Webhook to Workspace**, chọn kênh, và
   **Authorize**.
4. Copy **Webhook URL** từ trang cài đặt:

    ```
    https://hooks.slack.com/services/T00000000/B00000000/xxxxxxxxxxxx
    ```

Tài liệu chính thức: [Sending messages using incoming webhooks](https://api.slack.com/messaging/webhooks)

Nên biết:

- Tin nhắn luôn đi tới kênh đã chọn khi webhook được
  tạo; không đổi được sau này.
- Tin nhắn đã đăng không xóa được. URL chính là thông tin xác thực — Slack
  thu hồi những cái bị lộ.
- Text thuần tới 40.000 ký tự, markdown (Block Kit) tới
  12.000 ký tự.
- Không gửi file; ngoài Webhook URL không có cài đặt bảo mật
  nào cả (không secret, keyword hay IP allowlist).

## Thêm vào Vibe Seller

1. Mở Vibe Seller, vào **Cài đặt → Tích hợp → Chat bot**, và
   nhấp **Thêm Bot**;
2. Nhập **tên** (vd "Cảnh báo vận hành") và dán **Webhook URL** bạn
   vừa copy — nền tảng được nhận diện là Slack; bản thân URL là
   thông tin xác thực, nên form không có mục bảo mật.

   ![Form Slack: tên + Webhook URL, không mục bảo mật, Lưu/Hủy ở dưới](images/chatbots_form_slack_en.png)

3. Nhấp **Lưu** — bot xuất hiện trong danh sách;
4. Nhấp **Test** trên hàng của bot: một dòng xanh xuất hiện và kênh
   nhận tin nhắn test:

   ![Test thành công: thông báo xanh dưới hàng bot](images/chatbots_test_ok_en.png)

Khi test thất bại, lỗi thật của Slack hiện dưới hàng — lỗi thường gặp
là URL bị thu hồi; tạo webhook mới và dán lại. Thêm ý nghĩa lỗi
trong [Chat bot](chat-bots.md#faq).
