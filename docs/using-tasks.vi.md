---
description: "Cách tạo tác vụ, và cách nơi bạn tạo quyết định nó làm được gì: phạm vi gian hàng vs Tất cả gian hàng, chế độ Tự động vs Duyệt, trạng thái, trả lời agent, tin nhắn tiếp theo, và cái giá của việc thử lại."
---

# Tác vụ

Tác vụ là đơn vị công việc trong Vibe Seller: bạn nói cho AI điều muốn trong một
câu, nó lập kế hoạch các bước, điều khiển trình duyệt, và trả cho bạn một báo cáo kết quả.
Điều quan trọng nhất cần biết trước: **nơi bạn tạo tác vụ quyết định
nó dùng trình duyệt nào, nhớ gì, và có được chạy mà không
hỏi bạn không.** Phần đó nằm ngay bên dưới; mọi thứ khác theo sau.

## Tạo tác vụ

Điểm vào là trang **Tác vụ** trong thanh bên:

1. **Chọn phạm vi** — nhấp một gian hàng trong danh sách bên trái để tạo tác vụ
   cho gian hàng đó; hoặc ở nguyên **Tất cả gian hàng**
   (không chọn gian hàng) để tạo tác vụ liên gian hàng;
2. Nhấp **Tác vụ mới** và gõ việc AI cần làm — một ô nhập, theo cách bạn
   giao việc cho đồng nghiệp (tiêu đề được tạo tự động), vd
   “xem xét quảng cáo và tạm dừng mọi từ khóa có ACOS trên 30%” hoặc “xuất báo cáo
   doanh số 7 ngày qua”;
3. Đính kèm ảnh hoặc file nếu cần — kéo file vào ô nhập, dán ảnh chụp màn hình
   bằng Ctrl+V, hoặc nhấp để chọn (mọi loại file, tối đa 100 MB
   mỗi file; ảnh có xem trước). Tệp đính kèm nằm trong workspace của tác vụ nơi agent
   đọc trực tiếp được;
4. Gửi. Mặc định tác vụ **bắt đầu thực thi ngay** — không có
   nút chạy riêng.

Tác vụ dùng AI profile nào (model/nhà cung cấp) được chuyển ở chân trang chi tiết
tác vụ; nó theo profile mặc định của bạn trừ khi bạn chọn cái khác.

## Hai phạm vi: nơi tạo tác vụ quyết định nó làm được gì

| | Tác vụ của một gian hàng | Tác vụ trong **Tất cả gian hàng** |
|---|---|---|
| **Trình duyệt** | Ziniao / Chrome profile của gian hàng đó — đã đăng nhập, vào thẳng seller center | Một Chrome chung **chỉ truy cập được trang web công khai** (tìm kiếm, trang tracking/logistics); không mở được seller center của gian hàng nào |
| **Bộ nhớ** | Chỉ tri thức tích lũy của gian hàng đó — không bao giờ trộn với gian hàng khác | Tri thức chung liên gian hàng |
| **Chế độ thực thi** | Mặc định **Tự động**, chuyển được sang **Duyệt** | Quy tắc giống nhau: mặc định của bạn quyết định, công tắc ở chân trang ghi đè theo tác vụ |
| **Dùng cho** | Điều chỉnh quảng cáo, xuất báo cáo, listing của một shop | "Kiểm tra mọi gian hàng xem có listing không hoạt động không", tổng hợp liên gian hàng, tra cứu trên web công khai |

Ứng dụng cũng nói điều tương tự: khi bạn ở danh sách Tất cả gian hàng, nó ghi rằng
các tác vụ này "có một trình duyệt web thông thường cho các trang công khai (tìm kiếm,
tracking/logistics) cộng email và nhắn tin — nhưng không phải backend
của một gian hàng cụ thể", và bảo bạn nhấp gian hàng bên trái trước nếu cần
seller center. Tác vụ liên gian hàng **có thể** đọc email và gửi tin nhắn vào
nhóm chat — cả hai đều không cần trình duyệt.

### Cách tác vụ Tất cả gian hàng vẫn vào được các shop: cha và tác vụ con

Tác vụ liên gian hàng không bị chặn khỏi các gian hàng — nó đóng vai **điều phối**.
Nó tự duyệt các trang công khai, và bất cứ việc gì phải xảy ra bên trong một gian hàng
trở thành **tác vụ con**: một cái mỗi gian hàng, mỗi cái dùng phiên trình duyệt đã đăng nhập
của gian hàng đó. Bạn thấy chúng trong mục **Tác vụ con** ở chi tiết tác vụ cha, mỗi cái
có trạng thái riêng.

Cha tự đỗ ở trạng thái **Đang chờ** sau khi tạo các tác vụ con và
**tự hoàn thành khi mọi tác vụ con xong**, với một bản tóm tắt
tổng hợp — một dòng mỗi tác vụ con, ✓ hoặc ✗ kèm kết quả. Sau đó bạn có thể
mở bất kỳ tác vụ con nào và tiếp tục trao đổi với nó; nếu một tác vụ con đã xong được
tiếp tục, cha đã hoàn thành sẽ mở lại và tổng hợp lại khi nó xong lần nữa.

![Chi tiết tác vụ cha: danh sách tác vụ con và tóm tắt tổng hợp](images/using-tasks-app-subtasks_en.png)

Vậy: **cho việc của một gian hàng, tạo tác vụ dưới gian hàng đó** — ít hơn một bước trung gian,
và nó dùng chung bộ nhớ của gian hàng. Dùng tác vụ **Tất cả gian hàng** cho các đợt kiểm tra
và tổng hợp trải dài nhiều shop, để AI chia việc và gộp
kết quả. Lịch trình cũng có hai phạm vi này — xem
[Tác vụ lên lịch](schedules.md).

## Chế độ Tự động vs Duyệt

- **Tự động** — "Bỏ qua duyệt, chạy ngay": AI tự lập kế hoạch và thực thi;
  theo dõi và dừng bất cứ lúc nào. Tốt cho các thao tác định kỳ bạn tin tưởng.
- **Duyệt** ("Duyệt kế hoạch trước") — AI viết một **Kế hoạch thực thi** trước
  và tác vụ chờ ở **Cần bạn duyệt**. Nhấp **Xác nhận & Thực thi** để cho nó
  bắt đầu; nếu kế hoạch chưa đúng, gõ phản hồi và gửi — gửi
  phản hồi *chính là* từ chối: agent viết lại kế hoạch (v2, v3 …) cho đến khi bạn
  duyệt.

Công tắc **Tự động / Duyệt** nằm ở **chân trang chi tiết tác vụ**, kèm dòng
giải thích ("Bỏ qua duyệt, chạy ngay" / "Soạn kế hoạch, chạy sau khi duyệt").
Mặc định cho tác vụ mới được đặt trong **Cài đặt → Chung → Mặc định tác vụ →
Chế độ thực thi mặc định**. Bạn cũng có thể gạt công tắc sau khi tạo tác vụ;
nó chỉ thay đổi tác vụ đó (không đổi mặc định), từ lần chạy tiếp theo (gồm cả
tin nhắn tiếp theo). Công tắc hoạt động cho mọi tác vụ, kể cả tác vụ Tất cả gian hàng —
chế độ thực thi phụ thuộc lựa chọn của bạn, không phải phạm vi.

Tác vụ con là ngoại lệ theo thiết kế: tác vụ con do cha tạo luôn
gắn một gian hàng, luôn chạy theo chế độ cha đã quyết định (Tự động
trừ khi cha yêu cầu kế hoạch rõ ràng), và không bao giờ sinh tác vụ con
của riêng nó — cây chỉ sâu một cấp.

![Chế độ duyệt: kế hoạch đã sẵn sàng, chờ Xác nhận & Thực thi hoặc phản hồi của bạn](images/using-tasks-app-plan-review_en.png)

## Các trạng thái bạn sẽ thấy

Danh sách và chi tiết tác vụ hiển thị một trong các huy hiệu này:

| Trạng thái | Ý nghĩa |
|---|---|
| **Đang chờ** | Đã tạo, chưa khởi chạy |
| **Đang xếp hàng** | Đang chờ do xung đột trình duyệt hoặc chờ slot đồng thời (xem [Đồng thời](#concurrency-and-queueing)) — chưa có gì chạy |
| **Đang lập kế hoạch** | Chế độ duyệt: AI đang viết kế hoạch |
| **Cần bạn duyệt** | Kế hoạch sẵn sàng, đang chờ **Xác nhận & Thực thi** của bạn (giống kế hoạch lịch trình chờ duyệt) |
| **Đang chạy** | Đang làm việc |
| **Đang chờ** | AI chờ *bạn* hoặc chờ một điều kiện: câu hỏi chưa trả lời, email phản hồi đến, tác vụ con hoàn thành |
| **Hoàn thành** | Đã trả báo cáo kết quả |
| **Thất bại** | Có gì đó sai — đọc lý do, rồi nhắn tiếp, thử lại, hoặc dừng và tạo lại |

**Hoàn thành không có nghĩa "mọi thứ đều xong"**: khi AI không làm xong
một phần việc, nó nói rõ trong báo cáo kết quả dưới dạng lưu ý và trạng thái
vẫn là Hoàn thành. Tác vụ chờ một điều kiện sẽ bỏ cuộc sau 30 ngày và chuyển
Thất bại.

## Trả lời AI khi nó hỏi

Khi tác vụ đang chờ bạn, hội thoại hiện một thẻ câu hỏi: các chip lựa chọn
AI đề xuất — nhấp một cái, hoặc chọn **Khác...** và gõ. Khi đã trả lời hết
các câu hỏi, nhấp **Gửi câu trả lời**. Bạn cũng có thể bỏ qua các lựa chọn
(**Tự nhập câu trả lời**) hoặc đơn giản gửi một tin nhắn thường: thẻ sẽ
được đánh dấu "Bạn đã trả lời thay thế — chưa trả lời câu hỏi", và agent đọc tin nhắn
rồi tiếp tục — nó không bị kẹt.

Nếu không ai trả lời trong 10 phút, tác vụ tạm dừng: nó hiện **Đang chờ**
với câu hỏi vẫn trên màn hình, và ngừng giữ slot agent, nên các tác vụ
khác vẫn chạy. Trả lời bất cứ khi nào bạn quay lại — tác vụ tiếp tục từ chỗ nó
đã hỏi.

![Tác vụ đang chờ bạn: thẻ câu hỏi với các chip lựa chọn, và thẻ chờ với lý do và thời gian chờ tối đa](images/using-tasks-app-question_en.png)

## Nhắn tin cho tác vụ đang chạy

Bạn có thể gửi tin nhắn bất cứ lúc nào. Khi agent đang giữa một bước, tin nhắn
được chuyển khi bước hiện tại xong ("AI đang làm việc — tin nhắn của bạn
sẽ được chuyển khi bước này xong"); khi nó đang chờ bạn,
tin nhắn chuyển hướng nó ngay lập tức ("AI đang chờ phản hồi của bạn — tin nhắn của bạn
có hiệu lực ngay lập tức").

## Khi tác vụ xong

- **Kết quả** — tác vụ kết thúc với một báo cáo kết quả: nó đã làm gì, tìm thấy gì,
  và không làm được gì;
- **Tệp** — file tạo ra trong lần chạy nằm trong workspace của tác vụ trên
  server (`~/.vibe-seller/tasks/<task id>/`; báo cáo thường nêu rõ
  đường dẫn). Đầu ra quan trọng của tác vụ gian hàng (báo cáo, export) được xếp vào
  **Tệp tác vụ** của gian hàng đó, bạn có thể duyệt và tải xuống trên trang
  [Tri thức](knowledge.md);
- **Chat** — hội thoại vẫn mở: xem phần tiếp theo.

Chân trang chi tiết tác vụ cũng hiện chip **Mức sử dụng**: ngữ cảnh đã dùng bao nhiêu
(phần trăm chuyển đỏ khi gần giới hạn), token đầu vào/ra, số lượt, và
chi phí ước tính theo giá công khai của model (các lần chạy bằng subscription hiện
"Bao gồm trong gói").

![Toàn bộ chi tiết tác vụ: tệp đính kèm phía trên, câu hỏi đã trả lời, báo cáo kết quả, file đã tạo và đồng hồ mức sử dụng](images/using-tasks-app-store-task_en.png)

## Tiếp tục, thử lại, dừng, xóa

- **Tin nhắn tiếp theo** — gửi tin nhắn cho tác vụ đã hoàn thành hoặc thất bại
  sẽ tiếp tục *cùng* tác vụ đó: cùng phiên, cùng workspace, nên báo cáo
  đã tải và việc làm dở vẫn còn đó;
- **Tiếp tục** — nút **Tiếp tục** ở phần đầu nói thay bạn:
  “chạy tiếp ngay bây giờ, tái sử dụng tiến trình và dữ liệu đã có trên đĩa,
  và không chạy lại từ đầu.” Hoàn hảo cho kiểu "nó dừng tối qua, hôm nay làm tiếp";
- **Thử lại** — ⚠️ **Thử lại xóa sạch tác vụ.** Nó xóa hội thoại *và*
  workspace trên đĩa rồi bắt đầu lại từ đầu (hộp xác nhận: "Thao tác này
  xóa lịch sử của tác vụ và chạy lại từ đầu. Bạn chắc chứ?").
  File tác vụ đã tạo — báo cáo đã tải, dữ liệu đã scrape — **bị mất**
  và phải thu thập lại; tệp đính kèm của riêng bạn vẫn còn. Để xây
  tiếp trên lần chạy trước, gửi tin nhắn tiếp theo hoặc nhấn **Tiếp tục** — không phải Thử lại;
- **Dừng** — bất cứ lúc nào. Tác vụ được đánh dấu Thất bại với "Tác vụ đã bị
  người dùng dừng"; lịch sử và file vẫn còn, và bạn vẫn có thể nhắn tiếp hoặc thử lại;
- **Xóa** — xóa tác vụ cùng với **toàn bộ cây tác vụ con** và
  file trên đĩa; UI cảnh báo bạn khi có tác vụ con. Tác vụ đang chạy
  không xóa được — hãy dừng nó trước.

Tác vụ hoàn thành/thất bại không bị ẩn khỏi danh sách, nhưng chúng *được* dọn dẹp:
mặc định server xóa tác vụ đã xong cũ hơn **30 ngày** (các cha tổng hợp
của lần chạy liên gian hàng được giữ lại để lịch sử chạy vẫn đọc được).
Đổi khoảng thời gian hoặc tắt trong **Cài đặt → Chung → Mặc định tác vụ →
Tự động xóa tác vụ cũ** (0 = không bao giờ).

## Đồng thời và xếp hàng

Tác vụ của các gian hàng khác nhau chạy song song — mỗi gian hàng có trình duyệt riêng.
Trong một gian hàng, nhiều tác vụ cũng chạy cạnh nhau dưới dạng các tab trình duyệt riêng.
Tác vụ xếp hàng (trạng thái **Đang xếp hàng**) trong đúng hai tình huống: nó cần cùng
Ziniao profile chuyển sang trang quốc gia khác (một profile, một quốc gia
mỗi lúc), hoặc một [lịch trình](schedules.md) chạy với "Chạy các gian hàng lần lượt"
được tick. Ngoài ra, có một giới hạn toàn máy về số agent làm việc cùng lúc
— **Cài đặt → Chung → Số tác vụ chạy đồng thời** (mặc định 2, tối đa 10).
