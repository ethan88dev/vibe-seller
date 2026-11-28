---
description: "Ví dụ: ngày 1 hàng tháng lúc 09:30, xuất báo cáo doanh số tháng trước của gian hàng này, giữ CSV theo marketplace trong file tác vụ, và gửi tóm tắt tháng cùng các file vào nhóm WeCom. File cũng được lưu trữ trong Run Data của gian hàng."
---

# Xuất báo cáo doanh số tháng trước mỗi tháng và đăng vào nhóm

Lúc 09:30 ngày 1 mỗi tháng Vibe Seller dùng trình duyệt của chính gian hàng này để
vào Seller Central, xuất dữ liệu doanh số **tháng trước**, lưu thành CSV theo
marketplace trong file tác vụ, và gửi tóm tắt tháng — doanh thu, đơn hàng,
hoàn tiền, bất thường gì — cùng với các CSV đó vào nhóm WeCom của bạn.

Cài đặt mất khoảng 5 phút; sau đó nó tự chạy mỗi tháng một lần.

## Bạn cần gì trước

- Một gian hàng đã liên kết browser backend và đăng nhập được seller
  console (xem [Gian hàng & Trình duyệt](stores.md));
- Một group bot **WeCom**: gửi file hiện chỉ hoạt động trên WeCom — bot DingTalk,
  Feishu và Slack gửi được text nhưng không gửi file (xem
  [Chat bot](chat-bots.md)).

## 1. Thêm group bot

Giống hệt [bước 1 của ví dụ hộp thư](example-email-wecom.md#1-add-the-group-bot):
**Cài đặt → Tích hợp → Chat bot** → **Thêm Bot**, dán Webhook URL,
**Lưu**, rồi **Test**.

## 2. Tạo lịch

Trên trang **Tác vụ** ở sidebar, **chọn gian hàng này** bên trái (báo cáo
được xuất theo gian hàng, và tác vụ gian hàng không có chế độ để chọn), chuyển sang
tab con **Theo lịch** và nhấp **Lịch mới** — dialog có tiêu đề "New
Schedule for {store}".

**Tiêu đề**: "Báo cáo doanh số tháng"

**Mô tả** (copy khối này, và thay tên nhóm bằng của bạn):

> Xuất báo cáo doanh số tháng trước của gian hàng này, lưu thành CSV theo
> marketplace trong file tác vụ, rồi gửi các CSV cùng tóm tắt tháng (doanh thu,
> đơn hàng, hoàn tiền, bất thường gì) vào bot "Ops group".

**Tần suất**: mỗi 1 tháng; **Ngày trong tháng**: 1; **Vào lúc**: 09:30;
**Múi giờ**: múi bạn làm việc — lịch chạy theo múi đó. Báo cáo
luôn bao phủ **tháng dương lịch trước**, nên vài ngày đầu tháng nào cũng được.

![Form Lịch mới: mỗi 1 tháng, ngày 1, 09:30](images/example-report-schedule_en.png)

Nhấp **Tạo**. Từ đó nó chạy chỉ dẫn này ngày 1 mỗi
tháng lúc 09:30 (xuất dòng đơn hàng → tóm tắt theo SKU → đăng vào nhóm). Để
đọc plan của AI trước khi nó bắt đầu, tick **Cho tôi duyệt plan trước khi
chạy** — xem [Duyệt plan trước](schedules.vi.md#duyệt-kế-hoạch-trước-tùy-chọn).

Bạn không cần nhắc lại "tháng trước" mỗi lần: mỗi lần chạy nó tự tính tháng
dương lịch trước từ ngày hiện tại. Xuất báo cáo Amazon là việc skill báo cáo
tích hợp sẵn đã biết: Business Reports, FBA, chứng từ thuế và báo cáo
quảng cáo — entry point và các bước tải đã được bao phủ, nên bạn không phải
dạy nó.

## 3. Nhiều gian hàng: mỗi gian hàng một lịch

Lịch theo gian hàng là cách rõ ràng nhất cho báo cáo: tạo một "Báo cáo doanh
số tháng" dưới mỗi gian hàng và mỗi cái đăng file của nó vào nhóm. **Tất cả gian hàng ·
Fan out** cũng bao phủ mọi gian hàng trong một lịch, nhưng tác vụ của mỗi gian hàng gửi
file riêng của nó, nên nhóm nhận N tin nhắn — với nhiều gian hàng, lịch riêng
đọc dễ hơn. So sánh scope trong
[Hai scope và các chế độ thực thi](schedules.vi.md#hai-phạm-vi-và-các-chế-độ-thực-thi).

## Bạn nhận được gì sau khi chạy

Mở lần chạy của đợt đó trên trang **Tác vụ**: kết quả là số liệu, và danh sách
file.

![Lần chạy hoàn thành: doanh thu, đơn hàng, hoàn tiền tháng trước, một bất thường, các CSV, đã đăng vào nhóm Ops](images/example-report-result_en.png)

Đồng thời nhóm WeCom nhận tóm tắt cùng các CSV bên dưới. Bạn
cũng lấy được chúng từ bảng **File đã tạo** ở đáy tác vụ,
hoặc nhấp **Tải tất cả (ZIP)**.

## File nằm ở đâu

- **File của lần chạy này** nằm trong thư mục làm việc của tác vụ (trên server:
  `~/.vibe-seller/tasks/<task id>/`); báo cáo kết quả thường nêu đường dẫn;
- **Đầu ra quan trọng được AI lưu trữ** vào **Run Data** của gian hàng này,
  chia nhóm theo tháng — mở trang **Knowledge**, chọn gian hàng, và duyệt hoặc
  tải từ đó. Khi lần chạy sau cần cùng dữ liệu, nó đọc file
  đã có sẵn thay vì cào lại từng trang; đó là lý do tác vụ báo cáo
  nhanh dần theo thời gian, xem [Run Data](knowledge.vi.md#dữ-liệu-chạy).

## Câu hỏi ví dụ này hay gặp

**Nhóm DingTalk / Feishu / Slack không nhận được file?**
Gửi file hiện chỉ dành cho WeCom (5 byte đến 20 MB mỗi file). Trên nền tảng khác
tóm tắt vẫn đến; lấy file từ tác vụ hoặc từ Run
Data của gian hàng.

**Hàng tuần thay thế, hoặc tháng tôi bỏ lỡ?**
Cho hàng tuần, đặt tần suất mỗi 1 tuần, chọn ngày và nói cửa sổ trong
mô tả ("tuần dương lịch trước"). Để bù một tháng bạn bỏ lỡ,
đừng động vào lịch — mở lần chạy bất kỳ và nhờ "xuất thêm cái 2026-09"; nó
lặp lại cùng công thức cho tháng đó. Giữa các lần chạy của cùng lịch, AI
giữ con trỏ riêng — báo cáo đã đến ngày nào — và tiếp tục từ chỗ nó
dừng, không có gì bạn phải cấu hình: xem
[Bộ nhớ xuyên các lần chạy](schedules.vi.md#bộ-nhớ-giữa-các-lần-chạy).

**Dữ liệu có đầy đủ ngày 1 không?**
Không phải mọi thứ Amazon xuất bản đều có ngay lúc đó: một số báo cáo (phí lưu kho
tháng chẳng hạn) đến muộn hơn trong tháng. File thiếu không bao giờ bị thay bằng
file khác — báo cáo kết quả nói file nào nó không lấy được, và lần chạy sau
hoặc follow-up bù vào.

**Chạy lại có vứt báo cáo nó đã tải không?**
Có. **Chạy lại** xóa hội thoại và thư mục làm việc của tác vụ này, và các
file nó tạo ra đi cùng. Để xây trên kết quả cuối, dùng **Tiếp tục** hoặc
cứ gửi follow-up, vd "tóm tắt lại file US theo SKU".
[Tiếp tục, retry, dừng, xóa](using-tasks.vi.md#tiếp-tục-thử-lại-dừng-xóa) nói rõ
sự khác biệt.

**Báo cáo không xuất được, hoặc số liệu trông sai?**
Báo cáo kết quả nói bước nào nó không hoàn thành. Nguyên nhân thường gặp: trình duyệt của gian hàng
mất đăng nhập, trang báo cáo thay đổi, hoặc khoảng ngày không phải thứ bạn
muốn. Trước tiên xác nhận bạn vào được console bằng trình duyệt của gian hàng đó, rồi
nhờ trong cùng tác vụ làm lại bước đó.

**Tôi muốn cả bộ cuối tháng, không chỉ báo cáo doanh số**
Nói rõ "bộ báo cáo đầy đủ của tháng này" trong mô tả. Báo cáo giao dịch, báo cáo
quảng cáo, hoàn trả và phí lưu kho rồi được giao theo marketplace trong thư mục riêng
của chúng, và server kiểm lần chạy đối chiếu với danh sách báo cáo gian hàng này
lẽ ra phải có: chỗ thiếu được trả về một lần để sửa, và thứ vẫn không lấy được
được nêu trong kết quả. Nếu bạn chỉ muốn một file, đừng nói "bộ đầy đủ" — nó sẽ không
bị giữ theo toàn bộ danh sách.
