---
description: Cho AI dùng DingTalk — nhấp Kết nối trong Vibe Seller, mở link, chọn tổ chức và ủy quyền. Lần đầu, admin của tổ chức DingTalk bật "其他渠道" trong phần CLI settings của console developer DingTalk. Kèm ảnh chụp bước admin và FAQ.
---

# DingTalk (钉钉)

Khi đã kết nối, AI dùng DingTalk dưới danh tài khoản đã ủy quyền:
chat trực tiếp và nhóm, AI table, docs, drive, wiki, calendar, to-do,
mail, biên bản, danh bạ, DING. Tổng quan ở
[WeCom / Feishu / DingTalk](workplace-cli.md).

DingTalk cần **admin của tổ chức bạn cho phép trước**,
nếu không việc ủy quyền thất bại. Trước khi kết nối lần đầu, hãy
xem [Admin: cho phép trong console DingTalk](#admin).

## Các bước

1. Mở **Cài đặt → Tích hợp** của Vibe Seller và, dưới **WeCom / Feishu / DingTalk**, nhấp **Kết nối** trên hàng DingTalk.
   Lần đầu nó tải chương trình chính thức của DingTalk (khoảng
   20 MB).
2. Một link và một code xuất hiện:

    ![Hàng DingTalk hiện link ủy quyền và code (code đã làm mờ)](images/workplace_dingtalk_link_en.png)

3. Mở link, nhấp 「登录钉钉账号」 (đăng nhập DingTalk), đăng nhập bằng
   cách quét với DingTalk, chọn tổ chức và xác nhận. Code
   trên trang khớp với code Vibe Seller hiển thị:

    ![Trang ủy quyền thiết bị của DingTalk: app và code, với nút đăng nhập bên dưới (code đã làm mờ)](images/workplace_dingtalk_auth.png)

4. Quay lại Cài đặt, hàng DingTalk hiện "Đã đăng nhập. Đang hoàn tất
   cài đặt…", rồi "AI có thể dùng" vài giây sau. Xong.

## Admin: cho phép trong console DingTalk {#admin}

Theo
[hướng dẫn quyền](https://open.dingtalk.com/document/development/dws-permission-management-guide)
của DingTalk (tiếng Trung), chương trình dòng lệnh của nó được kiểm soát ở ba tầng:
công tắc tổ chức, kênh agent, và từng quyền. Cả ba
đều phải cho phép. Vibe Seller được tính là 「**其他渠道**」 (Other
channels), thứ DingTalk mặc định tắt.

Nhờ admin của tổ chức DingTalk:

1. Mở [trang 「CLI设置」 (CLI settings) của console developer DingTalk](https://open-dev.dingtalk.com/fe/old#/developerSettings)
   và đăng nhập bằng quét DingTalk (trong console: 「更多」 (More)
   → 「基本信息」 (Basic info) → 「CLI设置」 bên trái);
2. Kiểm tra công tắc ở trên bên phải của 「DWS CLI管理」 (DWS CLI
   management) hiện 「已开启」 (On) — mặc định bật;
3. Dưới 「Agent管理」 (Agent management), bật hàng 「**其他渠道**」
   (Other channels);
4. Nếu 「生效范围」 (Scope) của hàng đó không phải 「全员可用」 (Everyone),
   nhấp 「设置」 (Settings) và thêm tài khoản DingTalk dùng để đăng nhập;
5. 「CLI管控配置」 (CLI permissions) bên dưới liệt kê từng khả năng (như
   「以个人身份发消息」, gửi tin nhắn dưới danh bạn) và ai được dùng;
   siết chặt theo mảng nghiệp vụ nếu muốn.

![Console DingTalk 「CLI设置」: công tắc tổ chức ở trên bên phải; bật 「其他渠道」 dưới 「Agent管理」](images/workplace_dingtalk_admin.png)

DingTalk mất vài phút để áp dụng. Rồi nhấp **Kết nối** trên
hàng DingTalk trong Vibe Seller lần nữa và ủy quyền lại.

## FAQ

<details markdown="1"><summary><b>"You do not have CLI data access" (「您暂无 CLI 数据访问权限」)?</b></summary>

Tổ chức của bạn chưa cho phép; nhấp **Kết nối** lần nữa
không sửa được. Trang Cài đặt liệt kê các admin chính của tổ chức
và các bước; nhờ admin bật 「其他渠道」 như
[trên](#admin), chờ vài phút, rồi nhấp **Kết nối**.
</details>

<details markdown="1"><summary><b>Nút 「立即申请」 (Apply now) trên trang ủy quyền DingTalk có dùng được không?</b></summary>

Mặc định không. Admin trước tiên phải bật đơn xin của thành viên
(「组织成员权限申请」) trong 「设置」 của kênh thì thành viên mới xin được
và admin mới duyệt được. Trước lúc đó, xin sẽ báo tổ chức
không nhận đơn. Nhờ admin làm theo
[các bước trên](#admin) thì nhanh hơn.
</details>

<details markdown="1"><summary><b>AI nhắn được cho ai trên DingTalk?</b></summary>

Nó gửi dưới danh tài khoản đã ủy quyền và tìm người theo tên trong
danh bạ tổ chức của bạn. Người không có trong danh bạ (ví dụ
ngoài tổ chức) không nhắn được.
</details>

<details markdown="1"><summary><b>AI nói đã gửi tin nhắn, nhưng tôi không thấy trong DingTalk?</b></summary>

Nếu người nhận là tài khoản DingTalk đã ủy quyền,
tin nhắn là từ bạn gửi chính mình: nó rơi vào chat với chính mình,
không thông báo và không nổi lên đầu danh sách chat.
Tìm tên bạn trong DingTalk và mở chat với chính mình. Để
AI nhắn bạn như đồng nghiệp, hãy ủy quyền DingTalk bằng
tài khoản công việc riêng.
</details>
