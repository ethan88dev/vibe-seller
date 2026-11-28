---
description: Cho AI dùng Feishu / Lark — nhấp Kết nối trong Vibe Seller, tạo app Feishu (một lần), rồi ủy quyền bằng tài khoản Feishu. AI khi đó đọc ghi được docs, sheets và Base Feishu, đặt lịch và gửi tin nhắn. Bao gồm danh tính user vs app và FAQ.
---

# Feishu / Lark (飞书)

Khi đã kết nối, AI có thể dùng Feishu: tin nhắn và chat, docs, sheets,
Base, drive, wiki, calendar, meeting và biên bản, task, mail,
phê duyệt, danh bạ. Tổng quan ở
[WeCom / Feishu / DingTalk](workplace-cli.md).

## Các bước

Hai bước; bước đầu chỉ cần một lần.

1. Mở **Cài đặt → Tích hợp** của Vibe Seller và, dưới **WeCom / Feishu / DingTalk**, nhấp **Kết nối** trên hàng Feishu.
   Lần đầu nó tải chương trình chính thức của Feishu (khoảng 14 MB).
2. **Bước 1/2: tạo app Feishu.** Một link xuất hiện; mở nó, đăng
   nhập Feishu và làm theo hướng dẫn để tạo app. AI
   kết nối Feishu thông qua nó:

    ![Feishu bước 1/2: mở link và tạo app Feishu (code trong link đã làm mờ)](images/workplace_feishu_step1_en.png)

3. **Bước 2/2: ủy quyền bằng tài khoản Feishu.** Khi app
   đã tồn tại, trang hiện link thứ hai và một code. Mở link,
   kiểm tra code khớp, và duyệt:

    ![Ủy quyền bằng tài khoản Feishu: mở link và kiểm tra code khớp (ảnh chụp từ Đăng nhập lại; lần đầu nó ghi bước 2/2; code đã làm mờ)](images/workplace_feishu_auth_en.png)

4. Quay lại Cài đặt, hàng Feishu hiện "Đã đăng nhập. Đang hoàn tất
   cài đặt…", rồi "AI có thể dùng" vài giây sau. Xong.

## Hai danh tính

- **Danh tính user**: hành động như tài khoản Feishu đã ủy quyền.
  Calendar, mail và tài liệu của chính bạn cần nó.
- **Danh tính app**: hành động như app Feishu (bot) tạo ở bước 1.

AI chọn danh tính theo mô tả của skill chính thức; bạn không
chọn.

**Tin nhắn**: việc AI nhắn được cho người khác dưới danh bạn phụ thuộc
quyền "gửi tin nhắn như user" của app Feishu
(`im:message.send_as_user`):

- **Được cấp**: AI gửi tin nhắn dưới danh bạn; người ta thấy bạn là
  người gửi.
- **Không được cấp**: AI không gửi được dưới danh bạn. Nó gửi dưới danh app
  Feishu (bot) thay thế, vào chat của app với bạn.

Để AI nhắn người dưới danh bạn, admin của app Feishu bật nó:

1. Mở [console developer Feishu](https://open.feishu.cn/app) và
   mở app đã tạo ở bước 1.
2. Dưới 开发配置 → 权限管理 (Development → Permissions), nhấp 开通权限
   (Add permissions), chuyển sang quyền danh-tính-user, tìm
   `im:message.send_as_user`, tick và nhấp 确认开通权限 (Confirm).
3. Quyền này cần review: dưới 应用发布 → 版本管理与发布 (App
   release → Version management), nhấp 创建版本 (Create version), lưu,
   rồi 申请线上发布 (Submit for release), và chờ admin tổ chức Feishu
   của bạn duyệt.
4. Khi được duyệt, nhấp **Đăng nhập lại** trên hàng Feishu trong Cài
   đặt của Vibe Seller.

Hướng dẫn chính thức của Feishu: [Apply for API permissions](https://open.feishu.cn/document/server-docs/application-scope/introduction)
(tiếng Trung).

## FAQ

<details markdown="1" id="admin-restricted-permissions"><summary><b>"Your Feishu admin has restricted these permissions"?</b></summary>

Đăng nhập đã thành công và Feishu đang bật; không gì khác bị ảnh hưởng.

Nhiều tổ chức thấy thông báo này lần đầu kết nối, và
quyền được liệt kê thường là `vc:meeting.realtime:read`. Nó chỉ dùng cho
một việc: **chụp màn hình cuộc họp video Feishu đang diễn ra**. Feishu đã
gỡ tính năng đó khỏi skill chính thức, nên AI không dùng nó và bạn có thể bỏ qua thông báo.

Nếu bạn thực sự cần, admin của app Feishu bật nó:

1. Mở [console developer Feishu](https://open.feishu.cn/app) và
   mở app đã tạo ở bước 1.
2. Dưới 开发配置 → 权限管理 (Development → Permissions), nhấp 开通权限
   (Add permissions), tìm quyền thông báo liệt kê (ví
   dụ `vc:meeting.realtime:read`), tick và nhấp 确认开通权限
   (Confirm). Nếu nó đã có trong danh sách, sang bước tiếp.
3. Dưới 应用发布 → 版本管理与发布 (App release → Version management),
   nhấp 创建版本 (Create version), lưu, rồi 申请线上发布 (Submit for
   release), và chờ admin tổ chức Feishu của bạn duyệt.
4. Khi được duyệt, nhấp **Đăng nhập lại** trên hàng Feishu trong Cài
   đặt của Vibe Seller.

Nếu thông báo liệt kê quyền khác, các bước giống nhau.
</details>

<details markdown="1" id="no-refresh-token"><summary><b>"This sign-in can't renew itself"?</b></summary>

Đăng nhập đã thành công, nhưng Feishu không cấp credential dùng để
gia hạn: việc AI làm dưới danh tài khoản Feishu của bạn ngừng hoạt động vào
thời điểm hiển thị (khoảng 2 giờ sau khi đăng nhập), và bạn phải đăng nhập
lại; việc nó làm dưới danh app Feishu không bị ảnh hưởng. Nguyên nhân là
app Feishu chưa bật "Refresh user_access_token" trong
security settings của console developer, hoặc chưa publish
phiên bản nào kể từ đó.

Để sửa, nhờ admin của app Feishu mở link trong
thông báo, bật "Refresh user_access_token", tạo và publish
phiên bản mới, rồi nhấp **Đăng nhập lại**.
</details>

<details markdown="1"><summary><b>Link yêu cầu tôi đăng nhập Feishu?</b></summary>

Điều đó là bình thường. Cả hai bước xảy ra trên trang web của Feishu: đăng nhập bằng
quét hoặc mật khẩu trước, rồi làm theo hướng dẫn.
</details>
