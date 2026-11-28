---
description: 'Các bước tạo bot nhóm Feishu / Lark: mục custom bot, copy webhook URL, bảo mật keyword / chữ ký / IP allowlist, cùng giới hạn tốc độ và card markdown.'
---

# Feishu / Lark (飞书)

## Tạo bot trong Feishu

1. Trong nhóm, nhấp **More → Settings → Group bots → Add bot** ở
   trên bên phải và chọn **custom bot**.
2. Đặt avatar, tên và mô tả, nhấp **Add**, copy
   **Webhook URL** và nhấp **Done**:

    ```
    https://open.feishu.cn/open-apis/bot/v2/hook/xxxxxxxx
    ```

    Custom bot chỉ hoạt động trong đúng một nhóm đó và không cần admin
    phê duyệt.

3. Trong trang chi tiết của bot, cài đặt **bảo mật** (có thể kết hợp
   chúng):
    - **Custom keyword**: tối đa 10; tin nhắn phải chứa ít nhất
      một. Đưa một cái vào trường 自定义关键词 (keyword)
      của Vibe Seller.
    - **Signature check**: copy secret vào trường 签名校验
      của Vibe Seller — Vibe Seller tự tính chữ ký cho bạn.
    - **IP allowlist**: chỉ các IP / dải này được gọi webhook,
      tối đa 10 mục. Để trống là không giới hạn; trong Vibe Seller chỉ cần tick
      IP 白名单 — không có gì để điền.

Tài liệu chính thức: [Custom bot guide](https://open.feishu.cn/document/client-docs/bot-v3/add-custom-bot)

Nên biết:

- Giới hạn tốc độ: **100 tin nhắn mỗi phút, 5 mỗi giây**. Quanh giờ chẵn
  và giờ rưỡi nền tảng bận và có thể trả 11232
  (bị throttle) — tránh những thời điểm đó cho tin nhắn quan trọng.
- Request body phải dưới 20 KB.
- Markdown được gửi dưới dạng **card**.
- Không gửi file.

## Thêm vào Vibe Seller

1. Mở Vibe Seller, vào **Cài đặt → Tích hợp → Chat bot**, và
   nhấp **Thêm Bot**;
2. Nhập **tên** (vd "Cảnh báo vận hành") và dán **Webhook URL** bạn
   vừa copy — nền tảng được nhận diện là Feishu / Lark và mục "Cài đặt
   bảo mật (tùy chọn)" xuất hiện với chỉ ba tùy chọn Feishu
   hỗ trợ. Tick những cái bạn thực sự đã bật và form hiện
   trường của chúng (không bật cái nào thì không tick gì — Lưu vẫn được):
   - **签名校验 (signature)**: dán khóa ký;
   - **自定义关键词 (keyword)**: một trong các keyword của bạn — server thêm
     nó vào tin nhắn thiếu;
   - **IP 白名单 (IP whitelist)**: không có gì để điền — allowlist
     đặt trong Feishu; mục này chỉ ghi nhận bạn dùng nó.

   ![Form Feishu: 自定义关键词 được tick dưới "Cài đặt bảo mật (tùy chọn)", Lưu/Hủy ở dưới](images/chatbots_form_feishu_en.png)

3. Nhấp **Lưu** — bot xuất hiện trong danh sách;
4. Nhấp **Test** trên hàng của bot: một dòng xanh xuất hiện và nhóm
   nhận tin nhắn test:

   ![Test thành công: thông báo xanh dưới hàng bot](images/chatbots_test_ok_en.png)

Khi test thất bại, lỗi thật của Feishu hiện dưới hàng — sửa nó và
test lại; ý nghĩa lỗi nằm trong [Chat bot](chat-bots.md#faq).
