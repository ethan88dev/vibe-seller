---
description: "Ví dụ: một tác vụ trong gian hàng đọc quảng cáo Amazon của gian hàng 30 ngày qua, liệt kê mọi targeting và search term trên 30% ACOS kèm spend, orders và đề xuất, và áp dụng những hàng bạn nêu trong trả lời — không gì thay đổi cho đến khi bạn trả lời."
---

# Phân tích ACOS quảng cáo, nhận gợi ý tối ưu cho mọi thứ trên 30%, và áp dụng

Tạo một tác vụ dưới gian hàng và để nó đọc quảng cáo Amazon của gian hàng đó trong
30 ngày qua: mọi targeting và search term trên 30% ACOS vào một bảng —
spend, orders, bid hiện tại, xử lý thế nào — và rồi nó áp dụng những hàng
bạn duyệt.

**Nói "và áp dụng" trong mô tả không cho phép nó sửa tài khoản ngay
lập tức**: nó cho bạn xem danh sách thay đổi trước và dừng lại. Nó chỉ động vào
tài khoản sau khi bạn trả lời hàng nào cần chạy, và nó chạy đúng những hàng đó.

Đây là tác vụ một lần: tạo nó, và nó chạy một lần. Cài đặt mất khoảng 15
phút (không tính ủy quyền quảng cáo Amazon).

## Bạn cần gì trước

- Một gian hàng đã liên kết browser backend (xem [Gian hàng & Trình duyệt](stores.md));
- Tùy chọn nhưng rất nên: **ủy quyền Amazon Ads** của gian hàng này.
  Đọc số liệu qua API nhanh và ổn định hơn nhiều so với để AI
  nhấp qua các trang.

## 1. (Tùy chọn) Ủy quyền Ads API cho gian hàng này

Mở **Cài đặt → Tích hợp → Vibe Seller Ads API**. Bảng liệt kê mọi
gian hàng, một hàng mỗi cái; nhấp **Ủy quyền** cạnh gian hàng này và link được
copy vào clipboard.

![Bảng Ads API: một hàng mỗi gian hàng, Ủy quyền cạnh gian hàng](images/ads_panel_en.png)

Mở link đó trong **trình duyệt của chính gian hàng này** (cửa sổ Ziniao của nó, hoặc Chrome
nó dùng), đăng nhập bằng tài khoản seller của gian hàng đó và consent, rồi quay lại
và nhấp **Xong ủy quyền**. Ủy quyền thuộc về gian hàng, không phải
bạn, và chỉ admin được ủy quyền hay thu hồi.

Nó cũng chạy được không cần ủy quyền: AI điều khiển trình duyệt của gian hàng vào
console quảng cáo và đọc từng trang — chỉ chậm hơn. So sánh đo lường
và cách ủy quyền nhiều marketplace có trong
[Cài đặt Amazon Ads API](ads-api.md).

## 2. Tạo tác vụ trong gian hàng

**Tác vụ** ở sidebar → **chọn gian hàng này** bên trái → **Tác vụ mới**.
Dialog có tiêu đề "New Task for {store}" — tác vụ gian hàng tác động lên đúng một gian hàng đó, nên
không có chế độ thực thi để chọn.

**Tiêu đề**: "Dọn dẹp ACOS quảng cáo"

**Mô tả** (copy khối này, và thay 30% bằng ngưỡng của bạn):

> Phân tích quảng cáo Amazon của gian hàng này trong 30 ngày qua và liệt kê mọi
> targeting và search term có ACOS trên 30%, kèm spend, orders và lý do nó là
> vấn đề, rồi đề xuất cách xử lý (giảm bid / thêm negative / tạm dừng) và áp dụng.

![Dialog Tác vụ mới: gian hàng này đã chọn, mô tả đã điền](images/example-ads-task_en.png)

Nhấp **Tạo & Chạy** và tác vụ bắt đầu ngay. Tác vụ gian hàng mặc định
**chế độ auto**: nó lên plan và thực thi không cần bước duyệt riêng (để xem
plan trước, gạt công tắc **Auto / Review** ở đáy chi tiết tác vụ —
xem [Chế độ Auto vs Review](using-tasks.vi.md#chế-độ-tự-động-vs-duyệt)).

Nó bắt đầu bằng đọc dữ liệu quảng cáo của gian hàng: qua API khi gian hàng đã
ủy quyền, qua trình duyệt của gian hàng khi chưa. Cửa sổ phân tích mặc định là
30 ngày qua, và cửa sổ bạn viết trong mô tả được ưu tiên.

## 3. Viết quy tắc của gian hàng vào notes

30% trong mô tả chỉ điều khiển tác vụ này; thứ gian hàng sống theo lâu dài
nằm trong `notes.md` của nó — **Knowledge** → chọn gian hàng → `notes.md`. **Đây
là ghi chú của bạn cho AI**: mọi tác vụ trên gian hàng này đọc nó trước khi bắt đầu và
rồi làm theo.

Viết gì cũng được, bằng ngôn ngữ thường: SKU nào là sản phẩm mới ra mắt, ACOS bao nhiêu nó chịu
trước khi cần can thiệp, không làm gì trong tuần trước big sale. AI
đọc và áp dụng nó như một phần phán đoán của chính nó — không có format nào phải khớp.

![notes.md của gian hàng: một quy tắc về sản phẩm mới, cộng margin và acos_no_lower](images/example-ads-notes_en.png)

Cùng file này có công dụng thứ hai: vài dòng `key: value` ghi đè
mặc định tích hợp mà server kiểm tra theo gian hàng. Hai key bạn dùng nhiều nhất:

| Key | Mặc định | Nó điều khiển gì |
|---|---|---|
| `acos_no_lower` | 25 | không đề xuất cắt bid trên hàng có ACOS dưới mức này |
| `margin` | 25 | margin của gian hàng; AI suy ra ACOS mục tiêu và ngưỡng cắt từ nó |

Những dòng đó phải nằm trong **`notes.md` cấp cao nhất** của gian hàng, một mục mỗi
dòng — key chôn trong câu văn không được tính. Mọi key và quy tắc của chúng:
[Store notes và ghi đè tham số](knowledge.vi.md#ghi-chú-gian-hàng-và-ghi-đè-tham-số).
Chỗ nào notes và mô tả của tác vụ này bất đồng, mô tả thắng.

## Bạn nhận được gì khi nó xong

Tác vụ chứa bảng sắp xếp theo ACOS trước: mỗi hàng kèm spend, orders,
bid hiện tại và một đề xuất, và dưới bảng một dòng nói rằng tài khoản quảng cáo
chưa bị động vào.

![Bảng ACOS: các hàng vượt ngưỡng, spend, orders và đề xuất cho mỗi hàng](images/example-ads-result_en.png)

Đó là chỗ nó chờ bạn. Gõ một dòng trong ô bên dưới nói rõ hàng nào
cần chạy, và nó tiếp tục:

![Trả lời trong tác vụ: áp dụng đề xuất nào](images/example-ads-confirm_en.png)

Chỉ những hàng trả lời của bạn nêu được thực thi — "tất cả", "3 cái đầu như
đề xuất", "chưa pause 2 cái kia" đều được. Khi nó bắt đầu thực thi nó
**đóng băng** danh sách đã duyệt đó, rồi đọc lại console từng hàng; thay đổi
ngoài danh sách, hoặc ở giá trị danh sách không nói, bị từ chối. Trả lời "không gì cả"
và nó chỉ giữ báo cáo.

Nếu nó hiện thẻ lựa chọn hỏi cái nào cần thay đổi, vẫn trả lời trong
ô tin nhắn — chọn trên thẻ không được tính là sự đồng ý của bạn.

## Câu hỏi ví dụ này hay gặp

**Nó có tự sửa quảng cáo của tôi không?**
Không. Giai đoạn phân tích chỉ tạo ra danh sách; thực thi cần trả lời của bạn trong
tác vụ, nêu rõ các hàng. Sau đó nó làm qua đúng danh sách đó, và thay đổi
ngoài danh sách bị từ chối.

**Một lần chạy tốn bao nhiêu?**
Chi phí tăng theo số campaign và search term. Gian hàng hơn 20
campaign và khoảng 450 search term, qua Ads API, khoảng 0,45 USD
một lần chạy; gian hàng thông thường 10 campaign trở xuống khoảng
0,20 USD. Cùng tác vụ không có API, điều khiển trình duyệt thay thế, tốn
gấp vài lần — xem [So sánh đo lường](ads-api.vi.md#so-sánh-đo-lường).

**Kết quả có được giữ không?**
Bảng và file dữ liệu nằm trong thư mục làm việc của tác vụ này và tải được
từ bảng ở đáy tác vụ; kết luận đáng giữ xuyên tác vụ đi
vào knowledge của gian hàng. Hỏi "chạy thêm 90 ngày qua nữa" và nó tiếp tục trong
cùng tác vụ — trạng thái và Tiếp tục vs Chạy lại có trong
[Tiếp tục, retry, dừng, xóa](using-tasks.vi.md#tiếp-tục-thử-lại-dừng-xóa).

---

Muốn nó chạy hàng tuần thay thế? Biến cùng mô tả thành lịch: **Tác vụ**
ở sidebar → **Theo lịch** → **Lịch mới**, tần suất mỗi 1 tuần —
xem [Tác vụ theo lịch](schedules.md).
