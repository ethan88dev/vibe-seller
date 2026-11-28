---
description: "Ví dụ: một trigger hàng tuần quét listing của mọi gian hàng — item inactive và suppressed, thiếu ảnh chính và thiếu thuộc tính bắt buộc, liệt kê theo SKU kèm nguyên nhân và hành động gợi ý, rồi gộp thành một danh sách xuyên-gian-hàng."
---

# Quét listing của mọi gian hàng mỗi tuần

Mỗi thứ Ba lúc 10:00 Vibe Seller tạo một tác vụ mỗi gian hàng, vào từng
gian hàng và đi qua listing của nó: item inactive, item suppressed, thiếu ảnh
chính và thiếu thuộc tính bắt buộc, liệt kê theo SKU kèm nguyên nhân và
hành động gợi ý. Khi mọi gian hàng xong, nó gộp một danh sách xuyên-gian-hàng.
**Nó chỉ báo cáo — không listing nào bị thay đổi**; sửa cái nào là do bạn quyết.

Cài đặt mất khoảng 5 phút; sau đó nó tự chạy hàng tuần.

## Bạn cần gì trước

- Browser backend của mọi gian hàng đã liên kết và đăng nhập được seller console
  (xem [Gian hàng & Trình duyệt](stores.md)): việc quét phải vào được gian hàng để
  đọc trạng thái listing, nên gian hàng không đăng nhập được sẽ lỗi;
- Tùy chọn: một group bot, để kết quả vào nhóm (xem
  [Chat bot](chat-bots.md) — cùng con bot mà
  [ví dụ hộp thư](example-email-wecom.md) dùng).

Nếu mọi gian hàng đăng nhập cùng một marketplace portal, tick **Chạy gian hàng lần
lượt** khi bạn tạo lịch (bước 2 bên dưới).

## 1. Tạo lịch

Trên trang **Tác vụ** ở sidebar, chọn **Tất cả gian hàng** bên trái, chuyển
sang tab con **Theo lịch** và nhấp **Lịch mới**.

**Tiêu đề**: "Kiểm tra sức khỏe listing hàng tuần"

**Mô tả** (copy khối này, và thay tên nhóm bằng của bạn):

> Check every listing in this store for items that are inactive or suppressed,
> or that are missing a main image or required attributes. List them by SKU with
> the cause and a suggested action, and send the result to the "Ops group" bot.

Để nguyên "this store" trong mô tả: mỗi tác vụ Fan out tạo ra được gắn
với một gian hàng, nên đó là gian hàng AI sẽ đọc.

**Tần suất**: mỗi 1 tuần, **Ngày trong tuần** "Thứ Ba", **Vào lúc** 10:00;
**Múi giờ** múi của bạn — lịch chạy theo múi đó.

**Chế độ**: chọn **Fan out (một tác vụ mỗi gian hàng)**.

![Form Lịch mới: mỗi 1 tuần thứ Ba 10:00, chế độ Fan out](images/example-listing-schedule_en.png)

Nhấp **Tạo**. Mỗi lần chạy thực hiện chỉ dẫn của bạn trực tiếp; để duyệt plan
trước, tick **Cho tôi duyệt plan trước khi chạy** — xem
[Duyệt plan trước](schedules.vi.md#duyệt-kế-hoạch-trước-tùy-chọn).

## 2. Tick "Chạy gian hàng lần lượt" khi mọi gian hàng đăng nhập cùng portal

**Fan out** mặc định chạy các gian hàng của batch song song. Khi mọi gian hàng
phải đăng nhập cùng một nền tảng, chạy song song đẩy các browser profile trên một
máy đá nhau — tick **Chạy gian hàng lần lượt** và mỗi gian hàng
xong trước khi gian hàng tiếp theo bắt đầu, và gian hàng lỗi giữa chừng không
chặn những gian hàng sau nó. Ảnh chụp trên không tick: khi mỗi
gian hàng có trình duyệt riêng, chạy song song không đẩy nhau ra và
bạn có thể bỏ qua.

So sánh đầy đủ các scope và chế độ:
[Hai scope và các chế độ thực thi](schedules.vi.md#hai-phạm-vi-và-các-chế-độ-thực-thi).

## 3. Bạn không cần tự sắp xếp danh sách xuyên-gian-hàng

Việc gộp các gian hàng cuối cùng là thứ AI tự lên kế hoạch: nó đăng ký một
**finalize step** cho lịch này, hiện trong bảng plan là "**Finalize step
(do agent đăng ký)**" với nội dung nó định gộp. Khi đến lúc,
hệ thống thêm một tác vụ nữa — không cần trình duyệt gian hàng — để gộp
kết quả các gian hàng thành báo cáo tổng. Không cần hành động gì từ bạn.

![Chi tiết lịch: plan Ready, finalize step do agent đăng ký, các lần chạy nhóm theo gian hàng](images/example-listing-runs_en.png)

Các lần chạy được nhóm theo gian hàng: một mục mỗi gian hàng, và tác vụ gộp nằm trong
nhóm **System** vì nó không gắn với gian hàng nào.

## Bạn nhận được gì sau khi chạy

Kết quả mỗi gian hàng là danh sách vấn đề theo SKU, kèm nguyên nhân và hành động:

![Kết quả một gian hàng: 38 listing đã kiểm tra, 3 vấn đề, nguyên nhân và hành động, không gì bị thay đổi](images/example-listing-result_en.png)

Mô tả yêu cầu gửi tin nhắn nhóm, nên mỗi gian hàng đăng kết quả của nó khi
xong. Danh sách xuyên-gian-hàng đã gộp nằm trong kết quả của tác vụ gộp — mở
nhóm **System** để đọc.

Để xem kỹ hơn một gian hàng, hoặc nhờ nó giải thích nguyên nhân của một listing, hỏi
trong **tác vụ của gian hàng đó**: cùng tác vụ, cùng thư mục làm việc, dữ liệu nó đã
đọc vẫn còn đó.

## Câu hỏi ví dụ này hay gặp

**Nó có tự sửa listing không?**
Không. Mô tả yêu cầu nó tìm vấn đề và liệt kê hành động gợi ý, nên nó
báo cáo. Sửa listing nào là việc bạn nói trong tác vụ của gian hàng đó — việc
sửa là một bước riêng.

**Một gian hàng lỗi. Các gian hàng còn lại sao?**
Các gian hàng khác không bị ảnh hưởng. Khi cả batch đã xong — hoàn thành hay
lỗi — tác vụ gộp vẫn chạy: mọi gian hàng đến nó với trạng thái
và kết quả riêng, nên gian hàng lỗi đơn giản được báo cáo là không tạo ra gì.
Mở bản ghi lỗi và xem nó dừng ở đâu
— thường là không đăng nhập được console (browser profile mất
session). Mở trình duyệt của gian hàng đó từ web UI, xác nhận bạn vào được, rồi
**Chạy lại** bản ghi đó.

**Có chỉ kiểm tra một số gian hàng được không?**
Hiện chưa: **Fan out** tạo tác vụ cho **mọi** gian hàng trên server này, không
ngoại lệ. Nếu bạn luôn chỉ quan tâm vài gian hàng cố định, hãy tạo lịch
riêng dưới từng gian hàng đó thay thế.

**Nhiều gian hàng thì mất bao lâu và tốn bao nhiêu?**
Cả hai tăng theo số gian hàng. Chạy thử một lần bằng **Chạy ngay**, xem mỗi
gian hàng thực tế mất bao lâu và dải **Usage** dưới đáy tác vụ
báo tốn bao nhiêu, rồi mới quyết định hàng tuần có hợp lý không.
