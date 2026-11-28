---
description: "Ví dụ: mỗi ngày lúc 09:00, đọc hộp thư, chia thư thành cần-trả-lời, thông báo nhà cung cấp và nền tảng, và không cần làm gì, mỗi thư một gợi ý bước tiếp, và đăng bản tin vào nhóm WeCom. Thư cần trả lời chỉ được soạn nháp, không bao giờ gửi."
---

# Kiểm tra hộp thư mỗi ngày và gửi những gì quan trọng vào nhóm WeCom

Không còn đào hộp thư mỗi sáng. Mỗi ngày lúc 09:00 Vibe Seller tự
đọc hộp thư, chia thư thành "cần trả lời", "thông báo nhà cung cấp /
nền tảng" và "không cần làm gì", viết một gợi ý bước tiếp mỗi thư,
và đăng bản tin vào nhóm WeCom của bạn. Thư cần trả lời chỉ được soạn
nháp — bản nháp nằm trong tác vụ để bạn đọc.

Cài đặt mất khoảng 10 phút; sau đó nó tự chạy mỗi ngày.

## Bạn cần gì trước

- Một AI profile hoạt động (lần đầu? Bắt đầu với [Bắt đầu nhanh](quickstart.md));
- Một hộp thư và **mã ủy quyền** của nó: 163 / QQ Mail cần bật IMAP và
  mã 16 ký tự, Gmail cần app password, Outlook / Hotmail hiện không
  thêm được — các bước trong [Tích hợp Email](email.md);
- Một nhóm WeCom và **Webhook URL của bot** nhóm đó (trong nhóm:
  **··· (More) → Message Push → Add**) — các bước trong [Bot WeCom](chat-bots-wecom.md).

Nếu hộp thư thuộc về một gian hàng (địa chỉ chăm sóc khách hàng của gian hàng chẳng hạn),
quyết định ngay từ đầu: liên kết nó với gian hàng đó và tạo lịch dưới gian hàng
đó luôn. Hộp thư dùng chung (mua hàng và vận hành cùng dùng) thì không liên kết,
và lịch chạy dạng **Tất cả gian hàng · Single (một tác vụ)**.

## 1. Thêm group bot {#1-add-the-group-bot}

Mở **Cài đặt → Tích hợp → Chat bot** và nhấp **Thêm Bot**.

- **Tên**: thứ bạn nhận ra sau này, vd "Ops group";
- **Webhook URL**: dán toàn bộ địa chỉ bạn copy từ nhóm — nền tảng
  được nhận diện từ nó và hiện dưới dạng badge WeCom.

![Form WeCom: tên + Webhook URL, không phần bảo mật, Save/Cancel ở đáy](images/chatbots_form_wecom_en.png)

Nhấp **Lưu**, rồi **Test** trên bot đó. Nhóm nhận
`Vibe Seller: chat bot connection test ✅`, nghĩa là địa chỉ hoạt động.

Form DingTalk và Feishu cũng hiện cài đặt bảo mật riêng của nền tảng đó —
DingTalk bắt buộc ít nhất một trong số đó, của Feishu thì tất cả tùy chọn; xem
[Thêm bot trong Vibe Seller](chat-bots.vi.md#thêm-bot-trong-vibe-seller).

## 2. Thêm hộp thư

Mở **Cài đặt → Email** và nhấp **+ Thêm Email**.

- **Email**: địa chỉ đầy đủ, vd ops@example.com. Khi trường mất
  focus, server IMAP / SMTP được tự nhận diện và điền vào;
- **Password/App Key**: mã ủy quyền — **không phải** mật khẩu đăng nhập;
- Nhấp **Test Connection**, và khi nó báo "Connection successful", nhấp
  **Lưu**.

![Thêm hộp thư — server tự nhận diện, lưu sau khi test pass](images/email_addform_en.png)

Hộp thư riêng của gian hàng làm thêm một việc ở bước này: sau khi lưu, nhấp
**Liên kết với gian hàng** trên thẻ hộp thư đó và chọn gian hàng. Chỉ hộp thư đã liên kết
mới hiển thị với AI trong tác vụ của gian hàng đó.

## 3. Tạo lịch

Trên trang **Tác vụ** ở sidebar, chọn **Tất cả gian hàng** bên trái (hộp thư
dùng chung không gắn với gian hàng nào), chuyển sang tab con **Theo lịch** và nhấp
**Lịch mới**.

**Tiêu đề**: "Bản tin hộp thư hàng ngày"

**Mô tả** (copy khối này, và thay tên nhóm bằng của bạn):

> Review the last 24 hours of mail in the mailbox and sort it into "needs a
> reply", "supplier / platform notices" and "no action", with one suggested next
> step per message. Send that digest to the "Ops group" bot. For anything that
> needs a reply, draft it only - never send; leave the draft in the task for me
> to read.

**Tần suất**: mỗi 1 ngày; **Vào lúc**: 09:00; **Múi giờ**: chọn
múi bạn làm việc — lịch chạy theo múi đó, bất kể server
ở múi giờ nào.

**Chế độ**: chọn **Single (một tác vụ)**. Hộp thư dùng chung không thuộc gian hàng nào, nên một
tác vụ đọc toàn bộ hộp thư là đủ; **Fan out** sẽ tạo tác vụ mỗi
gian hàng và đọc cùng thư nhiều lần.

![Form Lịch mới: mô tả, mỗi ngày 09:00, chế độ Single](images/example-email-schedule_en.png)

Nhấp **Tạo**. Từ đó nó chạy chỉ dẫn này mỗi ngày lúc 09:00 —
không cần xác nhận gì. Để đọc và duyệt plan trước, tick **Cho tôi duyệt
plan trước khi chạy** — xem
[Duyệt plan trước](schedules.vi.md#duyệt-kế-hoạch-trước-tùy-chọn).

## Bạn nhận được gì sau khi chạy

Sau 09:00 hôm sau, mở lần chạy của đợt đó trên trang **Tác vụ**.
Hội thoại cho thấy nó đọc thư nào và soạn nháp nào, rồi đến
bản tin, chia ba nhóm:

![Lần chạy hoàn thành: ba nhóm, đường dẫn bản nháp, đã đăng vào nhóm Ops](images/example-email-result_en.png)

Cùng lúc đó bản tin đến nhóm WeCom. Để xem kỹ một thư,
hỏi trong cùng tác vụ đó — "cho tôi xem bản nháp của thư thứ hai", hoặc "làm
gợi ý cho email người mua cụ thể hơn". Follow-up tiếp tục cùng
tác vụ, nên thư nó đã đọc vẫn còn đó.

## Câu hỏi ví dụ này hay gặp

**AI có gửi mail thay tôi không?**
Mặc định nó có thể: công tắc **"Quyền gửi email"** trên thẻ mỗi hộp thư
đang bật. Mô tả trên đã bảo nó soạn nháp và không gửi. Để đóng
cửa hoàn toàn, tắt công tắc đó trong **Cài đặt → Email**: sau đó
AI đọc và soạn được, còn bạn nhấn gửi. Chỉ con người đổi được công tắc —
AI không, xem [Tắt quyền gửi email](email.md#turn-off-the-email-sending-permission).

**Nó nói không thấy thư vừa đến?**
Mail đồng bộ về máy này mỗi 5 phút. Thêm "đồng bộ hộp thư trước, rồi
kiểm tra" vào mô tả, hoặc chờ lần chạy sau. Cũng xác nhận hộp thư đã
liên kết với gian hàng mà tác vụ chạy dưới — hộp thư chưa liên kết vô hình với
tác vụ của gian hàng đó.

**Có thể chỉ nhắn nhóm khi có việc khẩn không?**
Được — đặt ngưỡng trong mô tả, vd "chỉ đăng vào nhóm khi có khiếu nại
người mua và thông báo nền tảng; giữ mọi thứ khác trong kết quả tác vụ." AI
áp dụng tiêu chuẩn bạn viết, và giải thích lý do khi thư là
vấn đề phán đoán, nên tuần đầu hãy đọc toàn bộ bản tin hàng ngày trước khi siết
chặt quy tắc.
