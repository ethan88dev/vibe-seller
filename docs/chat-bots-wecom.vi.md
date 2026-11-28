---
description: 'Các bước tạo bot nhóm WeCom: quy tắc nhóm nội bộ, mục Message Push nằm ở đâu, copy webhook URL, cùng giới hạn tốc độ, kích thước và file.'
---

# WeCom (企业微信)

## Tạo bot trong WeCom

1. Mở client **desktop** WeCom (mobile cũng được) và vào
   nhóm sẽ nhận tin nhắn. Chỉ **nhóm nội bộ**
   hỗ trợ bot — nhóm external (có liên hệ WeChat) hoàn toàn không có
   mục thêm, và nhóm đặt "chỉ chủ nhóm quản lý" sẽ giấu mục đó khỏi thành viên thường.
2. Nhấp **··· (More) → Message Push → Add** ở trên bên phải và
   chọn "create a new bot" (client cũ gọi "Add group bot").
3. Đặt tên, nhấp add, rồi **copy địa chỉ**. Nó trông như:

    ```
    https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=xxxxxxxx
    ```

4. Tùy chọn: "publish to the company" để đồng nghiệp thêm cùng
   bot vào nhóm của họ.

Tài liệu chính thức: [How to set up Message Push](https://open.work.weixin.qq.com/help2/pc/14931) · [Message Push configuration](https://developer.work.weixin.qq.com/document/path/91770)

Nên biết:

- Mỗi bot gửi tối đa **20 tin nhắn mỗi phút**.
- Text tới 2 KB, markdown tới 4 KB (cú pháp rút gọn: heading,
  bold, link, inline code, quote, ba màu chữ — không có bảng).
- File từ 5 byte tới 20 MB (tải lên trước, material có hiệu lực
  3 ngày).
- Nếu nhóm bật "mute all", tin nhắn được chấp nhận nhưng **không bao giờ
  hiển thị**.

## Thêm vào Vibe Seller

1. Mở Vibe Seller, vào **Cài đặt → Tích hợp → Chat bot**, và
   nhấp **Thêm Bot**;
2. Nhập **tên** (vd "Cảnh báo vận hành") và dán **Webhook URL** bạn
   vừa copy — nền tảng tự nhận diện là WeCom; bản thân URL
   là thông tin xác thực, nên form không có mục bảo mật:

   ![Form WeCom: tên + Webhook URL, không mục bảo mật, Lưu/Hủy ở dưới](images/chatbots_form_wecom_en.png)

3. Nhấp **Lưu** — bot xuất hiện trong danh sách, URL bị che:

   ![Danh sách bot đã cấu hình](images/chatbots_list_en.png)

4. Nhấp **Test** trên hàng của bot: nhóm nhận
   `Vibe Seller: chat bot connection test ✅` và một dòng xanh xuất hiện dưới
   hàng:

   ![Test thành công: thông báo xanh dưới hàng bot](images/chatbots_test_ok_en.png)

Khi test thất bại, lỗi thật của nền tảng hiện dưới hàng — sửa nó
và test lại; ý nghĩa các lỗi thường gặp nằm trong
[Chat bot](chat-bots.md#faq). Cả bốn nền tảng đều thêm giống nhau
từ **Cài đặt → Tích hợp**; xem
[Tổng quan chat bot](chat-bots.md).
