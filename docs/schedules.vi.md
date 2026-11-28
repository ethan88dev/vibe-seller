---
description: "Tác vụ lên lịch: tần suất và múi giờ, lịch trình gian hàng vs lịch trình Tất cả gian hàng (Fan out / Single), duyệt kế hoạch tùy chọn, tạm dừng và Chạy ngay, lịch sử chạy, và bộ nhớ giữa các lần chạy."
---

# Tác vụ lên lịch

Tác vụ lên lịch là "tự động tạo tác vụ khi đến giờ": bạn viết
một công việc lặp lại (xuất báo cáo hàng ngày, kiểm tra quảng cáo hàng tuần, quét hộp thư mỗi giờ) một lần,
chọn thời gian biểu, và nó tự kích hoạt từ đó.

## Tạo lịch trình

Trang **Tác vụ** trong thanh bên có hai tab phụ, **Tác vụ** và **Lên lịch**;
ở tab Lên lịch, nhấp **Lịch trình mới**. Như tác vụ một lần, **nơi bạn
tạo quyết định phạm vi của nó** — [Tác vụ](using-tasks.md) giải thích hai phạm vi:

- Tạo **khi đang chọn một gian hàng** — hộp thoại có tiêu đề "Lịch trình mới cho
  {store}"; mỗi lần kích hoạt tạo một tác vụ cho gian hàng đó, dùng
  trình duyệt và bộ nhớ của gian hàng đó;
- Tạo **khi không chọn gian hàng nào** (phạm vi Tất cả gian hàng) — bạn có thêm
  lựa chọn **Chế độ**, trình bày ở phần tiếp theo.

Viết việc AI cần làm mỗi lần định kỳ (phụ đề hỏi "AI cần làm gì định kỳ?" — diễn đạt như một
[mô tả tác vụ](using-tasks.md#creating-a-task)), chọn tần suất và giờ,
gửi.

![Form lịch trình mới: tần suất, giờ chạy, múi giờ, và — trong phạm vi Tất cả gian hàng — chế độ thực thi với "Chạy các gian hàng lần lượt"](images/schedules-app-new-modal_en.png)

## Hai phạm vi và các chế độ thực thi

| | Lịch trình gian hàng | Tất cả gian hàng · **Fan out** | Tất cả gian hàng · **Single** |
|---|---|---|---|
| Mỗi lần kích hoạt | **1 tác vụ** cho gian hàng đó | **một tác vụ mỗi gian hàng**, chạy song song | đúng **1 tác vụ**, không gắn gian hàng nào |
| Trình duyệt | Ziniao / Chrome profile của gian hàng đó | Mỗi tác vụ gian hàng dùng trình duyệt của gian hàng nó | Trình duyệt web chung (trang công khai, email, tin nhắn chat); việc trong backend gian hàng được agent chia thành tác vụ con |
| Phù hợp cho | Báo cáo hoặc tuần tra quảng cáo của một shop | Mọi gian hàng làm cùng một việc: audit quảng cáo hàng tuần, tuần tra listing | Việc trải dài hoặc nằm ngoài các gian hàng: hộp thư chung, tổng hợp liên gian hàng |

Lịch trình fan-out có hai hành vi tùy chọn:

- **Chạy các gian hàng lần lượt** — các tác vụ gian hàng của đợt xếp hàng và chạy
  lần lượt thay vì dùng chung trình duyệt cùng một lúc. Dùng khi
  mọi gian hàng đăng nhập cùng một cổng marketplace: trên một máy các Ziniao
  profile chen chúc trong một client, và hai gian hàng điều khiển cùng cổng một lúc
  sẽ làm nhau chậm lại. Không tick thì các gian hàng chạy song song. Một gian hàng
  thất bại không chặn phần còn lại của hàng;
- **Bước tổng hợp** — khi công việc cần một bản tóm tắt liên gian hàng duy nhất sau
  khi mọi gian hàng xong, AI đăng ký nó trong lúc viết kế hoạch (bảng kế hoạch
  khi đó hiện "Bước tổng hợp (được agent đăng ký)"). Khi cả đợt xong,
  hệ thống tự chạy một tác vụ không-gian-hàng bổ sung nhận
  kết quả của mọi gian hàng và hợp nhất thành báo cáo tổng.
  Bạn không cần làm gì — chỉ đọc nó trong lịch sử chạy.

![Lịch trình fan-out chạy tuần tự: bảng kế hoạch hiện "các gian hàng chạy lần lượt" và bước tổng hợp; các lần chạy gom theo gian hàng](images/schedules-app-fanout-serial_en.png)

## Duyệt kế hoạch trước (tùy chọn)

Lịch trình mới mặc định là **tự động**: đến giờ, nó chạy trực tiếp
chỉ dẫn của bạn — không cần xác nhận gì.

Nếu bạn muốn xem AI định làm thế nào trước, tick **Cho tôi duyệt
kế hoạch trước khi chạy** khi tạo:

- Ngay sau khi tạo, AI viết kế hoạch (trạng thái **Đang lập kế hoạch**); khi xong
  trạng thái thành **Cần bạn duyệt**, và một thanh xuất hiện ở
  **trên cùng** của ứng dụng: "N tác vụ lên lịch có kế hoạch đang chờ bạn
  duyệt → Xem xét". Nhấp vào để mở kế hoạch.
- Nhấn **Duyệt** và trạng thái thành **Sẵn sàng**; mọi lần chạy sau đi theo
  kế hoạch đó mà không lập lại. Chưa đúng? Nhấn **Yêu cầu thay đổi**, nói cần
  đổi gì, và AI viết phiên bản mới để bạn duyệt.
- **Việc duyệt không bao giờ hết hạn**: kế hoạch chờ bạn bao lâu cũng được.
  Cho đến khi bạn duyệt, lịch trình không chạy gì.
- Để điều chỉnh kế hoạch đang dùng, cũng nhấn **Yêu cầu thay đổi** —
  **kế hoạch đã duyệt vẫn tiếp tục chạy** cho đến khi bạn duyệt kế hoạch mới.
- **Sửa mô tả lịch trình** sẽ hủy kế hoạch cũ; AI viết kế hoạch mới
  để bạn duyệt, và lịch trình không chạy cho đến khi bạn duyệt.
  Đổi tiêu đề, tần suất hay múi giờ không ảnh hưởng kế hoạch.
- Nếu viết kế hoạch thất bại, trạng thái hiện **Kế hoạch thất bại** kèm lý do;
  nhấn **Thử lại**.

Bạn có thể bật/tắt duyệt bất cứ lúc nào trong **Sửa**: bật thì nó cần
kế hoạch được duyệt trước khi chạy lại; tắt thì kế hoạch bị hủy và nó
chạy trực tiếp chỉ dẫn của bạn.

## Tần suất và múi giờ

Tần suất là "mỗi N phút / giờ / ngày", hoặc chu kỳ hàng tuần (chọn
thứ) hoặc hàng tháng (chọn ngày trong tháng); các lần chạy ngày/tuần/tháng cũng
có **Vào lúc** (giờ và phút). Khoảng một ngày hiển thị là "Hàng ngày
HH:MM" trong danh sách.

Mỗi lịch trình mang **múi giờ** riêng — "giờ nó kích hoạt" được tính trong
múi đó, độc lập với server hay vị trí của bạn. Lịch trình mới lấy
múi giờ trình duyệt của bạn; mặc định toàn cục đặt trong **Cài đặt → Chung →
Mặc định lịch trình → Múi giờ lịch trình mặc định**.

## Mặc định

**Cài đặt → Chung → Mặc định lịch trình** điều khiển hai thứ: múi giờ
mặc định ở trên, và **Chế độ mặc định** — lịch trình *Tất cả gian hàng* mới
bắt đầu với **Một tác vụ mỗi gian hàng** hay **Đơn (một tác vụ)** được
chọn sẵn. (Lựa chọn Tự động/Duyệt mặc định cho tác vụ một lần nằm ngay bên cạnh
trong **Mặc định tác vụ → Chế độ thực thi mặc định**.)

## Tạm dừng, tiếp tục, Chạy ngay

Trang chi tiết lịch trình có **Tạm dừng / Tiếp tục** và **Chạy ngay**:

- Chạy ngay kích hoạt một lần bất kể lịch trình có đang tạm dừng không — cho
  một lượt thủ công trước kỳ nghỉ, hoặc chạy thử ngay sau khi bạn duyệt kế hoạch.
  Lịch trình có duyệt kế hoạch cần kế hoạch đã duyệt trước (nếu không
  nút bị vô hiệu);
- Khi một lần chạy của lịch trình này vẫn đang diễn ra, Chạy ngay bị vô hiệu
  với tooltip "Đã có một tác vụ đang chạy";
- **Các lần chạy** liệt kê các tác vụ mỗi lần kích hoạt đã tạo (tác vụ lập kế hoạch không tính);
  các lần chạy Tất cả gian hàng gom theo gian hàng. Mở bất kỳ lần chạy nào để xem chi tiết tác vụ
  thường — nhắn tiếp hoặc thử lại ở đó. Giờ kích hoạt tiếp theo hiện ở **Lần chạy tiếp theo**.

## AI profile

Lịch trình tạo trong web app **theo AI profile mặc định của bạn**: mỗi lần kích hoạt
lấy profile mặc định hiện tại của bạn tại thời điểm đó. Đổi
mặc định từ model A sang model B và mọi lịch trình không ghim dùng B từ
lần kích hoạt tiếp theo — không cần sửa từng lịch trình.

Lịch trình do agent bên ngoài tạo (qua MCP) có thể **ghim** một profile cụ thể;
lịch trình đã ghim bỏ qua mặc định của bạn. Công tắc trong Cài đặt → AI profiles,
**"Đồng bộ tác vụ lên lịch khi đổi profile mặc định"** (mặc định tắt),
dành cho chúng: khi bật, đổi mặc định cũng chuyển các lịch trình đã ghim
sang mặc định mới.

## Bộ nhớ giữa các lần chạy

Các lần kích hoạt liên tiếp của một lịch trình không bắt đầu trong trạng thái mất trí: agent giữ
con trỏ giữa các lần chạy — "email cuối đã đọc", "đơn hàng cuối đã xử lý", "ngày báo cáo
cuối" — nên mỗi lần chạy chỉ xử lý phần mới. Không cần cấu hình; agent
tự duy trì điều này theo từng loại tác vụ.

## Các công thức thường dùng

| Bạn muốn | Cách thiết lập |
|---|---|
| Xuất báo cáo doanh số hôm qua của shop này lúc 9:00 mỗi sáng | Lịch trình dưới gian hàng, mỗi 1 ngày lúc 09:00 |
| Audit quảng cáo hàng tuần cho mọi gian hàng, cộng một bản tóm tắt gộp | Không gian hàng, **Fan out** + **Chạy các gian hàng lần lượt**; bước tổng hợp được AI đăng ký trong kế hoạch |
| Quét hộp thư chung mỗi giờ: trả lời khi cần, lưu lại điều quan trọng | Không gian hàng, **Single**, mỗi 1 giờ |

## Giới hạn và lưu ý

- **Chế độ và liên kết gian hàng cố định khi tạo.** Bạn không thể chuyển lịch trình
  gian hàng thành Tất cả gian hàng sau này — xóa và tạo lại;
- Lịch trình **Fan out** tạo một tác vụ cho **mọi gian hàng trên server này** mỗi lần
  kích hoạt — với nhiều gian hàng, hãy để ý đồng thời và chi phí token;
- Lịch trình có duyệt kế hoạch nhưng chưa có kế hoạch được duyệt sẽ bỏ qua các lần
  kích hoạt và từ chối Chạy ngay;
- **Một lần chạy đã kích hoạt không bao giờ chờ câu trả lời.** Không ai ở trước màn hình khi
  lịch trình kích hoạt, nên AI không được phép dừng lại hỏi: nó chọn
  lựa chọn nó khuyến nghị (an toàn nhất khi không chắc), hoặc bỏ qua bước
  không thể làm an toàn, và liệt kê mọi câu hỏi lẽ ra nó hỏi trong
  "Câu hỏi mở" ở kết quả — lần chạy rồi hoàn thành, không nằm ở
  **Đang chờ** chờ bạn trả lời. Hãy đưa các quyết định bạn muốn theo cách nhất định
  vào prompt của lịch trình. (Với duyệt kế hoạch bật, AI viết kế hoạch
  vẫn có thể hỏi — vì lúc đó bạn đang xem xét nó.)
- Nếu tác vụ đã kích hoạt bị kẹt ở **Đang chờ** câu trả lời của bạn khi lần kích hoạt
  tiếp theo đến, bộ lập lịch hủy lần chờ cũ thay vì chặn
  thời gian biểu — lần kích hoạt mới diễn ra bình thường.
- Nếu máy tính đang sleep hoặc tắt, hoặc Vibe Seller không chạy, khi đến giờ
  kích hoạt, lần đó bị bỏ qua và không chạy bù sau. Để lịch trình
  qua đêm đáng tin cậy, xem [Chạy 24/7](always-on.md).
