---
description: Sáu thứ cần hiểu trong Vibe Seller — gian hàng, tác vụ (hai phạm vi), lịch trình, tri thức và Skill, tích hợp và AI profile — và cách chúng kết nối, trong một sơ đồ.
---

# Khái niệm cốt lõi

Sáu thứ cần biết. Đây là cách chúng kết hợp với nhau:

```mermaid
flowchart LR
    STORE[Gian hàng] -->|tác vụ liên kết nó| TASK[Tác vụ]
    WEB[Tất cả gian hàng] -->|tác vụ không thuộc gian hàng| TASK
    TASK -->|việc trong seller console chia thành| SUB[Tác vụ con]
    SUB --> STORE
    SCHEDULE[Lịch trình] -->|kích hoạt| TASK
    KNOW[Tri thức & Skill] -->|bắt đầu với kinh nghiệm sẵn có| TASK
    TASK -->|ghi lại điều học được| KNOW
    INTEG[Tích hợp] -->|email · chat bot · lịch · drive| TASK
    PROFILE[AI Profile] -->|model nào| TASK
```

Tác vụ là trung tâm: **gian hàng** quyết định trình duyệt đã đăng nhập nào nó có thể dùng, **lịch trình** quyết định khi nào nó tự chạy, **tri thức & Skill** quyết định nó hiểu shop của bạn tốt đến đâu, **tích hợp** quyết định nó có thể gọi gì ngoài trình duyệt, và **AI profile** quyết định model nào làm việc.

## Gian hàng

Một gian hàng = một trình duyệt đã đăng nhập + một bộ nhớ. Đăng nhập là một browser profile Ziniao hoặc một instance Chrome riêng mà Vibe Seller giữ cho nó; bộ nhớ là một thư mục các file markdown.

Agent làm việc bên trong trình duyệt của chính gian hàng nó và không bao giờ mượn đăng nhập của gian hàng khác, và các thao tác ghi rõ ràng thuộc về gian hàng khác đều bị từ chối — nên kinh nghiệm khó khăn có được của gian hàng A không rò rỉ vào ghi chú của gian hàng B. Ba gian hàng có thể chạy cùng lúc mà không ảnh hưởng nhau.

Chọn giữa hai backend: [Chọn browser backend nào](browsers.en.md#which-browser-backend); Ziniao cần thông tin đăng nhập nào và chúng nằm ở đâu: [Ziniao: Thiết lập & lỗi thường gặp](ziniao.en.md); cách sắp xếp các gian hàng chạy song song: [Chạy nhiều gian hàng cùng lúc](stores.en.md#running-several-stores-at-once).

## Tác vụ

Bạn viết một câu; agent lập kế hoạch các bước, tự điều khiển trình duyệt và trả lại một báo cáo. Mọi bước và ảnh chụp màn hình đều nằm trong chi tiết tác vụ và có thể phát lại.

Có hai phạm vi — lựa chọn duy nhất bạn cần cân nhắc ngay từ đầu. Chọn một gian hàng trong thanh bên, hoặc chọn hàng cuối, **Tất cả gian hàng** (phụ đề "Không có gian hàng"):

| | Tác vụ liên kết một gian hàng | Tác vụ tạo trong **Tất cả gian hàng** |
|---|---|---|
| Trình duyệt nào | Trình duyệt đã đăng nhập của chính gian hàng đó (Ziniao profile / Chrome riêng) | Một Chrome chung không đăng nhập gian hàng nào — chỉ trang công khai |
| Phù hợp cho | Việc bên trong một shop: điều chỉnh quảng cáo, listing, xuất báo cáo, kiểm kho | Việc liên gian hàng và web công khai: tracking lô hàng, tra cứu, so sánh các shop |
| Mở seller console | Làm trực tiếp | Không được phép — nó chia việc thành các **tác vụ con**, mỗi cái liên kết một gian hàng, dùng đăng nhập của gian hàng đó |
| Chế độ thực thi | Theo mặc định của bạn (cài đặt mới mặc định **Tự động**) | Luôn **Duyệt kế hoạch trước** — không thể tắt |
| Ghi chú ghi vào đâu | Thư mục riêng của gian hàng đó | Tri thức chung liên gian hàng, rồi mỗi tác vụ con ghi lại vào gian hàng của nó |

Ứng dụng tự nói rõ: "Đây là danh sách tác vụ liên gian hàng. Các tác vụ này có một trình duyệt web thông thường cho các trang công khai (tìm kiếm, tracking/logistics) cộng email và nhắn tin — nhưng không phải backend của một gian hàng cụ thể."

**Tự động / Duyệt** — bộ chọn ở chân tác vụ: **Tự động** nghĩa là "Bỏ qua duyệt, chạy ngay", **Duyệt** nghĩa là "Soạn kế hoạch, chạy sau khi duyệt". Công tắc chỉ thay đổi tác vụ đó, không đổi mặc định của bạn; tác vụ mới bắt đầu ở chế độ nào được đặt trong **Cài đặt → Chung → Mặc định tác vụ → Chế độ thực thi mặc định**. Với bất cứ việc gì khó hoàn tác — đổi bid, chuyển ngân sách, thay đổi listing hàng loạt — hãy duyệt trước. Sau khi đọc kế hoạch, nhấn **Xác nhận & Thực thi**, hoặc **Yêu cầu thay đổi** để tiếp tục trao đổi.

Một **tác vụ cha và các tác vụ con** tạo thành một cây: cha quyết định việc cần làm và hợp nhất kết quả, các con làm việc trong gian hàng. Khi cha phân phối xong nó không hoàn thành — nó đỗ ở trạng thái **Đang chờ** cho đến khi mọi con kết thúc, rồi tự đóng lại với một bản tóm tắt tổng hợp kết quả. Dạng mặc định là một tác vụ con mỗi gian hàng; các trang quốc gia khác nhau của một gian hàng được xử lý bên trong cùng tác vụ con đó thay vì tách ra. Xóa cha sẽ xóa cả cây.

Số tác vụ chạy cùng lúc được đặt trong **Cài đặt → Chung → Số tác vụ chạy đồng thời** (mặc định 2). Các tác vụ cùng nền tảng ở các quốc gia khác nhau chạy lần lượt để tránh xung đột; mọi thứ khác chạy song song trong các tab mới.

Sử dụng hàng ngày: [Tác vụ](using-tasks.en.md#two-scopes-where-you-create-a-task-decides-what-it-can-do).

## Lịch trình

Biến một câu lệnh một lần thành "làm việc này mỗi thứ Hai". Lịch trình tạo các tác vụ thông thường khi kích hoạt và giữ lịch sử của chúng gắn với chính nó.

Lịch trình liên kết gian hàng kích hoạt đúng một tác vụ. Lịch trình **Tất cả gian hàng** chọn hình thức một lần, khi bạn tạo nó: **Một tác vụ mỗi gian hàng** hoặc **Đơn (một tác vụ)**, với tùy chọn **Chạy các gian hàng lần lượt** để không hai shop nào dùng chung trình duyệt cùng một lúc.

Lịch trình bạn tự tạo **mặc định chạy tự động**: đến giờ, chúng chạy trực tiếp chỉ dẫn của bạn. Tick **Cho tôi duyệt kế hoạch trước khi chạy** và AI viết kế hoạch trước; nó chỉ chạy sau khi bạn nhấn **Duyệt** (trong thanh ở đầu ứng dụng hoặc trên trang của lịch trình), và mọi lần kích hoạt sau đều theo kế hoạch đó. Việc duyệt không bao giờ hết hạn.

Việc gì phù hợp với lịch trình và cách duyệt hay sửa kế hoạch: [Lịch trình](schedules.en.md#review-the-plan-first-optional).

## Tri thức & Skill

Bộ nhớ của agent là markdown thuần trên ổ đĩa của bạn — đọc được, sửa được, sao chép được giữa các máy — tất cả nằm trong `~/.vibe-seller/` (đó là dòng **Thư mục tri thức** trong **Cài đặt → AI**). Trang này gọi là **Tri thức** và có hai chế độ: **Tệp** để chỉnh sửa thủ công, **Chat AI** để nói bằng lời và để nó tự sắp xếp vào file.

- **Tri thức chính thức** — tri thức nền tảng đi kèm bản phát hành, chỉ đọc;
- **Tri thức của tôi** — kinh nghiệm, quy tắc và mẹo dùng chung cho mọi gian hàng;
- **một thư mục mỗi gian hàng** — cơ chế trang của shop đó, các ngõ cụt nó đã gặp, yêu cầu riêng của bạn;
- **Skill** — sổ tay hướng dẫn thao tác viết cho agent. Amazon, Noon và các nền tảng khác có sẵn bản tích hợp (chỉ đọc); bản bạn viết hoặc import là của bạn để chỉnh sửa.

File agent tải xuống khi làm việc (báo cáo, sao kê) nằm trong **Tệp tác vụ**, sắp xếp theo gian hàng và tháng, thay vì trộn vào tri thức. Sau một lần chạy agent cập nhật điều nó học được, nên lần sau khởi đầu thông minh hơn. File nằm ở đâu và cách viết Skill: [Tri thức & Skill](knowledge.en.md#three-layers-of-knowledge).

## Tích hợp

Bên cạnh điều khiển trình duyệt, agent có thể gọi trực tiếp các dịch vụ bên ngoài: **Email** (đọc hộp thư gian hàng, soạn thảo trả lời), **Bot nhóm chat** (WeCom / DingTalk / Feishu / Slack), **Dida365 / TickTick**, **Google Workspace**, **Amazon Ads API** (tác vụ quảng cáo gọi API thay vì nhấp chuột qua console) — và theo chiều ngược lại, **MCP**, cho phép Claude, Codex và các công cụ tương tự điều khiển Vibe Seller.

Một tác vụ có thể kết hợp chúng: lấy tồn kho trong trình duyệt → tạo Google Sheet → đăng tóm tắt vào nhóm chat → thả một việc cần làm vào TickTick. Mọi thứ được kết nối trong **Cài đặt → Tích hợp**, không cần code. Xem [Nhiều tích hợp trong một tác vụ](integrations.en.md#several-integrations-in-one-task) trong [Tổng quan tích hợp](integrations.en.md).

## AI Profile

Một AI profile = một nhà cung cấp + một model + một API key, lưu trên máy này. Dùng DeepSeek cho các kiểm tra định kỳ rẻ tiền và chuyển sang Claude khi cần model lớn — bạn chỉ cần chọn profile khác, không gì khác thay đổi. Chân tác vụ có bộ chọn profile.

**Lịch trình không có bộ chọn riêng**: mỗi lần kích hoạt dùng profile mặc định của bạn tại thời điểm đó, nên đổi mặc định sẽ đổi model cho mọi lịch trình đi theo mặc định. Công tắc "Đồng bộ lịch trình khi đổi mặc định" trong **Cài đặt → AI** còn chuyển cả các lịch trình đã ghim vào một profile cụ thể. Ban đầu mặc định đó là profile **Claude** tích hợp sẵn ("Môi trường mặc định hệ thống" — nó đi theo phiên Claude Code của máy này, nên một subscription đã đăng nhập hoạt động mà không cần nhập key).

Lấy key ở đâu và chọn preset nào: [Cấu hình model AI](llm-keys.md).

---

Sẵn sàng chưa? Tiếp tục với [Bắt đầu nhanh](quickstart.md); nếu có gì hỏng, xem [FAQ](faq.md).
