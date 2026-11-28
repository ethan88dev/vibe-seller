---
description: Cho AI dùng WeCom — nhấp Kết nối trong Vibe Seller và quét bằng app WeCom để tạo smart bot; AI khi đó có thể viết docs và sheets WeCom, đặt lịch và gửi tin nhắn. Bao gồm bot nhắn được cho ai, nó đổi được gì, và FAQ.
---

# WeCom (企业微信)

Khi đã kết nối, AI dùng WeCom qua một **smart bot**: nó viết
docs, sheets và smart sheet, đọc mail, đặt lịch và
meeting, tạo to-do và gửi tin nhắn cho bạn. Tổng quan ở
[WeCom / Feishu / DingTalk](workplace-cli.md).

## Các bước

Bạn cần tài khoản WeCom (công ty hoặc team bạn tự lập đều
đăng ký được) và tài khoản admin Vibe Seller.

1. Mở **Cài đặt → Tích hợp** của Vibe Seller và, dưới **WeCom / Feishu / DingTalk**, nhấp **Kết nối** trên hàng WeCom.
   Lần đầu nó tải chương trình chính thức của WeCom (khoảng 5 MB),
   thường trong vài giây.
2. QR code xuất hiện. Quét nó bằng app WeCom (hiệu lực 5
   phút):

    ![Hàng WeCom hiện QR code và link tới trang quét (QR code đã làm mờ)](images/workplace_wecom_qr_en.png)

    Nếu quét màn hình máy tính bất tiện, nhấp link dưới
    QR code để mở trang quét của WeCom trong trình duyệt:

    ![Trang quét của WeCom: quét bằng WeCom để kết nối smart bot (QR code đã làm mờ)](images/workplace_wecom_scan.png)

3. Trên điện thoại, làm theo hướng dẫn để tạo smart bot và xác nhận.
4. Quay lại Cài đặt, hàng WeCom hiện "Đã đăng nhập. Đang hoàn tất
   cài đặt…", rồi "AI có thể dùng" vài giây sau. Xong.

## Thử nó

Trong gian hàng bất kỳ, tạo tác vụ như "Kiểm tra số lượng bán và doanh thu theo SKU của gian hàng 7 ngày qua, đưa vào bảng trong tài liệu WeCom mới, và gửi tôi link qua WeCom." Khi AI xong, link đến WeCom của bạn; mở nó để xem tài liệu nó tạo:

![Tài liệu AI tạo, mở trong WeCom (dữ liệu demo, tiếng Trung)](images/workplace_demo_doc.png)

## Bot làm được gì

Mọi hành động AI thực hiện đều do bot này làm, thay mặt người
đã quét — không phải dưới danh người đó. Tin nhắn đến dưới dạng gửi bởi bot.
Như chính chương trình chính thức của WeCom nêu:

- **Tin nhắn** chỉ đến được người đã quét, và các chat đơn hoặc
  nhóm mà bot đã trò chuyện gần đây. Để AI đăng vào
  nhóm, thêm bot vào nhóm và @-mention nó một lần.
- **Đọc**: dữ liệu người quét tạo hoặc sở hữu có thể được bot đọc, tìm
  và tải xuống. Tác vụ của mọi đồng đội đều dùng được quyền đó,
  nên **hãy quét bằng tài khoản công việc riêng**.
- **Thay đổi**: docs, sheets, smart sheet và smart page
  của người quét có thể sửa được; calendar, meeting, to-do, file drive, mail và
  mọi thứ khác chỉ đổi được ở nơi bot đã tạo chúng.

## FAQ

<details markdown="1"><summary><b>QR code hết hạn?</b></summary>

Nó có hiệu lực 5 phút. Nhấp **Kết nối** trên hàng WeCom lần nữa, hoặc
**Đăng nhập lại** trên nền tảng đã bật.
</details>

<details markdown="1" id="permission-expired"><summary><b>Hàng WeCom báo "Authorization expired"?</b></summary>

Ủy quyền WeCom kéo dài 7 ngày. Khi hết hạn, AI không
dùng được nữa; WeCom không tự gia hạn.

Nhấp **Ủy quyền lại** và quét bằng WeCom để gia hạn. Chỉ người đã
quét để kết nối WeCom làm được việc này. Hàng tự làm mới khi bạn quay lại
trang Cài đặt.

Một thanh trên cùng ứng dụng cũng báo admin khi ủy quyền của nền tảng
đang bật hết hạn. Nền tảng chưa từng kết nối không bao giờ cảnh báo.
</details>

<details markdown="1"><summary><b>AI không nhắn trực tiếp được cho đồng nghiệp?</b></summary>

Bot chỉ nhắn được cho người đã quét, và người đã trò chuyện
với nó gần đây. Với người khác WeCom từ chối, nói rằng chat không
thuộc các chat gần đây của bot và thành viên phải nói chuyện với
bot trước. Nhờ đồng nghiệp gửi bot một tin nhắn trong WeCom;
AI nhắn họ được sau đó.
</details>

<details markdown="1"><summary><b>AI nói không đăng được vào nhóm?</b></summary>

Bot chỉ đăng được vào nhóm nó đã trò chuyện gần đây. Thêm bot
vào nhóm, @-mention nó một lần, rồi nhờ AI lại.
</details>

<details markdown="1" id="does-not-run"><summary><b>Trên Windows: "This computer can't run WeCom's official program"?</b></summary>

Chương trình chính thức của WeCom cần Microsoft VC++ runtime, thứ phần lớn
máy tính đã có. Nếu máy bạn không, cài
[Microsoft Visual C++ Redistributable (x64)](https://aka.ms/vs/17/release/vc_redist.x64.exe),
rồi nhấp **Kết nối** lần nữa.
</details>
