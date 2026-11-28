---
description: Tổng quan tích hợp — Vibe Seller kết nối được với gì, mỗi cái cấu hình ở đâu, nó gắn với gian hàng, con người hay toàn bộ bản cài, và AI được phép làm gì với nó.
---

# Tổng quan tích hợp

Bản thân Vibe Seller chỉ lên lịch và thực thi. Vào được gian hàng, đọc mail, đăng lên nhóm hay tạo ảnh đều cần một dịch vụ bên ngoài được kết nối. Trang này trả lời ba điều: **bạn kết nối được gì**, **cấu hình ở đâu**, và **chúng khác nhau thế nào**.

Cấu hình nằm ở ba nơi: `Cài đặt → Tích hợp` (bảy thẻ, theo thứ tự: ads, API keys, chat bot, WeCom / Feishu / DingTalk, Google Workspace, TickTick, MCP server tùy chỉnh), `Cài đặt → Email` (tab riêng), và `Cài đặt → AI` (tạo ảnh là thẻ dưới cùng).

## Bạn kết nối được gì

| Tích hợp | Làm gì | Cài đặt ở đâu | Gắn với | AI được làm gì | Chi tiết |
|---|---|---|---|---|---|
| **MCP access (API keys)** | Cho công cụ AI **khác** (Claude Code, Codex, WorkBuddy, Qoder…) điều khiển server này: tạo tác vụ, theo dõi, trả lời câu hỏi, duyệt kế hoạch | `Cài đặt → Tích hợp → API keys` → "**API key mới**" | Gắn với con người — mọi key hành động như người tạo nó, với quyền của người đó | Giống chủ sở hữu, không tầng chi tiết hơn; trừ những thứ chỉ web UI được phép (quản lý user, tạo thêm key, xem mật khẩu đã lưu) | [MCP access](mcp.md) |
| **Vibe Seller Ads API** | Việc quảng cáo không cần nhấp trình duyệt: báo cáo, bid, ngân sách, cấu trúc. Hiện chỉ gian hàng Amazon | `Cài đặt → Tích hợp → Vibe Seller Ads API`, rồi "**Ủy quyền**" trên hàng của từng gian hàng dưới "Gian hàng" | Gắn với gian hàng — một ủy quyền mỗi gian hàng (hai marketplace của một gian hàng cần hai), và chỉ admin được ủy quyền hay thu hồi; service key của bản cài này do service tự cấp lần đầu, bạn không bao giờ gõ | Đọc và ghi, nhưng chỉ trong tài khoản quảng cáo gian hàng này đã ủy quyền; thay đổi chỉ áp vào các dòng bạn đã duyệt | [Cài đặt Ads API](ads-api.md) |
| **Email (IMAP / SMTP)** | Hộp thư đồng bộ về cục bộ mỗi 5 phút; AI tìm mail, phân loại, soạn trả lời và gửi | `Cài đặt → Email` → "**+ Thêm Email**" | Các hàng hộp thư thuộc toàn bản cài (ai thêm chỉ là ghi nhận), rồi liên kết với gian hàng từ thẻ hộp thư hoặc `Cài đặt → Gian hàng`; tác vụ thấy hộp thư nào phụ thuộc gian hàng của nó liên kết gì | **Đọc**: mail đã đồng bộ. **Gửi**: công tắc "**Quyền gửi email**" trên mỗi thẻ hộp thư, mặc định bật — chỉ con người đã đăng nhập mới gạt được, AI không | [Cài đặt Email](email.md) |
| **Chat bot (WeCom / DingTalk / Feishu / Slack)** | Đẩy kết quả tác vụ và cảnh báo vào kênh nhóm (gửi file chỉ hoạt động trên WeCom) | `Cài đặt → Tích hợp → Chat bot (WeCom / DingTalk / Feishu / Slack)` → "**Thêm Bot**" | Dùng chung toàn bản cài, không theo gian hàng; nền tảng được nhận diện từ webhook URL bạn dán | Chỉ chiều ra: nó đăng được tin nhắn và file; đọc ngược nhóm chưa được nối | [Chat bot](chat-bots.md) |
| **WeCom / Feishu / DingTalk** | AI dùng chương trình chính thức của từng hãng để viết docs và sheets, gửi tin nhắn, đặt lịch và tạo to-do | `Cài đặt → Tích hợp → WeCom / Feishu / DingTalk` → "**Kết nối**" trên hàng nền tảng; chỉ admin được kết nối, đăng nhập hay tắt | Một tài khoản đăng nhập mỗi nền tảng cho toàn bản cài; mỗi nền tảng bật riêng và agent chỉ thấy những cái đã bật | Đọc và ghi trong phạm vi quyền của tài khoản đó; tin nhắn và thay đổi tài liệu chỉ khi tác vụ yêu cầu | [Tổng quan](workplace-cli.md) · [WeCom](workplace-cli-wecom.md) · [Feishu](workplace-cli-feishu.md) · [DingTalk](workplace-cli-dingtalk.md) |
| **Dida365 / TickTick** | AI thấy được các list của bạn và ghi to-do vào chúng | `Cài đặt → Tích hợp → Dida365 / TickTick` → wizard năm bước, kết thúc bằng "**Authorize**" | Một kết nối cho toàn bản cài; bạn có thể ghim một list mặc định, không thì AI chạm tới mọi project của bạn | Đọc và ghi list và task của chính bạn | [TickTick](ticktick.md) |
| **Google Workspace** | AI dùng chương trình chính thức của Google để đọc và gửi Gmail, đọc và sửa Sheets và Docs, tải lên Drive và thêm sự kiện Calendar | `Cài đặt → Tích hợp → Google Workspace` → "**Kết nối**", một client key từ Google Cloud project của chính bạn, rồi đăng nhập Google; chỉ admin được kết nối, đăng nhập lại hay tắt | Một tài khoản Google cho toàn bản cài; mọi tác vụ dùng nó | Đọc và ghi Gmail, Drive, Sheets, Docs và Calendar trong tài khoản đó; mail, chia sẻ và thay đổi tài liệu chỉ khi tác vụ yêu cầu | [Google Workspace](google-workspace.md) |
| **MCP server tùy chỉnh** | Cho tác vụ gọi công cụ của dịch vụ MCP bên ngoài — ví dụ dữ liệu từ khóa và thị trường từ dịch vụ nghiên cứu | `Cài đặt → Tích hợp → MCP server tùy chỉnh` → "**Thêm MCP**", dán config dịch vụ cung cấp; chỉ admin được thêm, tắt hay xóa | Dùng chung toàn bản cài: tác vụ của mọi user đều dùng được (trợ lý workspace thì không) | Bất cứ gì công cụ của dịch vụ và token của bạn cho phép; token được lưu mã hóa và chỉ hiện 4 ký tự cuối | [MCP server tùy chỉnh](mcp-custom.md) |
| **Tạo ảnh AI** | Ảnh chính sản phẩm và infographic, hoặc sửa ảnh theo ảnh tham chiếu | `Cài đặt → AI → Vision (Tạo ảnh)` → dán API key kie.ai → "**Lưu**". Chỉ admin được nhập key | Một key cho toàn bản cài | Chỉ khi được yêu cầu trong tác vụ, và không gì được tạo cho đến khi bạn nhấn "Tạo ảnh" trên thẻ xem xét | [Bên dưới](#ai-image-generation) |

## Chúng khác nhau thế nào

### Hai cách đọc mail: Email vs Google Workspace

- **Email** nói IMAP / SMTP thuần: mọi hộp thư đều được (163, QQ, Gmail, tự host), AI đọc bản sao đã đồng bộ về cục bộ, và việc gửi được điều khiển bởi công tắc bạn đặt theo từng hộp thư. Phù hợp kiểu "tôi chỉ có hộp thư hỗ trợ này cần xử lý".
- **Google Workspace** dùng ủy quyền chính thức của Google: không chỉ mail, mà viết docs, tạo sự kiện lịch, đọc sheets — trực tiếp từ Google thay vì bản cache. Cái giá: chỉ tài khoản Google, phải tạo client key một lần trong Google Cloud, một tài khoản Google cho toàn bản cài, và không có công tắc theo tính năng để tắt.
- Bạn có thể cấu hình cùng địa chỉ Gmail ở cả hai bên — chúng là hai con đường độc lập không biết nhau: một là bản sao hộp thư đồng bộ cục bộ, hai là gọi Google trực tiếp. Nên nếu bạn muốn AI vào hộp thư đó qua đúng một cửa, chỉ kết nối một trong hai; cái còn lại vẫn dùng được miễn là đã cài đặt.

### Cùng gọi MCP, ngược chiều nhau: MCP access vs MCP server tùy chỉnh

- **MCP access**: Vibe Seller là bên bị gọi. Bạn thêm nó như một MCP server vào Codex, Claude và tương tự, kết nối bằng API key Vibe Seller. Ví dụ, nói "xuất báo cáo giao dịch 3 tháng qua của gian hàng A" trong Codex: Vibe Seller mở gian hàng trong Ziniao và tải báo cáo, còn Codex tính toán các con số — xem [Xuất dữ liệu tài chính của gian hàng Ziniao bằng Codex](example-mcp.md).
- **MCP server tùy chỉnh**: Vibe Seller là bên gọi. Admin thêm một dịch vụ MCP bên ngoài và tác vụ gọi công cụ của nó khi làm việc, dùng token dịch vụ cấp. Ví dụ, sau khi thêm Xiyou Insight, nói "dùng Xiyou tra lượng tìm kiếm tuần trước của yoga mat ở Mỹ" trong tác vụ và AI tự gọi công cụ từ khóa của Xiyou — xem [Thêm MCP server tùy chỉnh](mcp-custom.md).

### API hay trình duyệt: Ads API vs tác vụ quảng cáo trong trình duyệt gian hàng

- Bản thân quảng cáo — báo cáo, targeting, search term, thay đổi bid và ngân sách — nhanh và ổn định hơn nhiều qua API so với việc AI nhấp qua console ([Cài đặt Ads API](ads-api.md) có phép đo 147 phút vs 11 phút).
- Mọi thứ trong seller center không phải quảng cáo — coupon, tải báo cáo, sức khỏe tài khoản và khiếu nại, việc danh mục — chỉ tồn tại trên web, nên vẫn chạy qua trình duyệt của gian hàng. Gian hàng bạn chưa ủy quyền cũng quay về đường trình duyệt cho quảng cáo.

### Cái gì theo gian hàng, con người, hay máy

- **Theo gian hàng**: backend trình duyệt và profile của nó (tài khoản Ziniao hoặc Chrome profile persistent — xem [Gian hàng & Trình duyệt](stores.md)), ủy quyền Amazon Ads, và các hộp thư liên kết với gian hàng.
- **Theo con người**: API key cho MCP access.
- **Theo máy (toàn bản cài)**: hộp thư, chat bot, đăng nhập CLI WeCom / Feishu / DingTalk, Dida365 / TickTick, Google Workspace, MCP server tùy chỉnh, key tạo ảnh.
- Trong thực tế: người thứ hai đăng nhập phải tự tạo API key của mình, còn mail, bot, list, Workspace và tạo ảnh là một bộ dùng chung cho máy. Ủy quyền Ads gắn với gian hàng chứ không phải con người và chỉ admin được cấp hay thu hồi — hai người chia sẻ một gian hàng chỉ ủy quyền một lần, qua admin.

## Tạo ảnh AI {#ai-image-generation}

**Là gì**: trong tác vụ AI có thể đề xuất "tạo ảnh lifestyle cho sản phẩm này" hay "đổi nền cho ảnh tham chiếu này". Nó chạy trên unified API của kie.ai (model cỡ Nano Banana), nên một key chạm tới mọi model trong catalog.

**Cài đặt ở đâu**: `Cài đặt → AI → Vision (Tạo ảnh)`. Thẻ hiện trạng thái — "Chưa cấu hình", hoặc "Đã có key" kèm bốn ký tự cuối. Nguyên văn của nó: "kie.ai API key for AI product-image generation (Nano Banana). Required before the agent can generate main images or infographics." Dán key vào ô che và nhấn **Lưu**. **Chỉ admin đặt được**; người khác thấy "Only an admin can set the Vision API key."

Không có key, công cụ ảnh hoàn toàn không được chào cho agent — được yêu cầu ảnh, nó chỉ chỉ bạn tới trang này. Và thẻ này thực sự chỉ là key: bạn không chọn model hay xem giá ở đây, tất cả nằm trên thẻ xem xét bên dưới.

**Mọi bước cần bạn gật đầu**: AI chỉ đề xuất; nó không tự tạo. Luồng là: AI soạn prompt và chọn model → thẻ "**Xem xét tạo ảnh**" xuất hiện trong hội thoại — prompt sửa được ("Prompt (edit before generating)"), model đổi được ("Model"), ảnh tham chiếu đính kèm được ("Reference images"), và thẻ hiện ảnh này tốn khoảng bao nhiêu → bạn nhấn "**Tạo ảnh**" và nó bắt đầu ("Đang tạo ảnh… có thể mất 1–2 phút"). "**Hủy**" không tạo gì và không tốn gì. Cái bạn sửa thắng cái agent đề xuất. Ảnh xong hiện inline trong luồng tác vụ ("Ảnh đã tạo") và được lưu trong workspace của tác vụ đó. Việc xác nhận được thực thi phía server, nên nó đúng dù tác vụ chạy chế độ tự động hay duyệt.

**Điểm dừng**: tính năng này chỉ tạo file mới — không bao giờ sửa ảnh gốc nằm trên đĩa của bạn; nếu AI cần chạm file cục bộ, đó là đường file, không phải đường này.

> Mặt kỹ thuật (endpoint, catalog model, đồng bộ, giá) nằm trong [phần tạo ảnh của tài liệu developer](vision.md).

## Nhiều tích hợp trong một tác vụ

Chúng không cạnh tranh; cách dùng thường thấy là xếp chồng trong một tác vụ lên lịch, ví dụ sáng thứ Hai:

> “Xem mail người mua tuần trước của gian hàng A, lọc ra review xấu và yêu cầu hoàn tiền; với các SKU đang chạy quảng cáo, kiểm tra chi tiêu và chuyển đổi của search term đó trong console quảng cáo; đăng kết luận lên nhóm WeCom và đưa việc cần theo dõi vào TickTick.”

Một tác vụ đó dùng: **hộp thư** liên kết của gian hàng (đọc) → **Ads API** (qua ủy quyền của chính gian hàng) → **chat bot** (đẩy tóm tắt) → **TickTick** (ghi to-do).

Bạn xếp chồng được gì phụ thuộc phạm vi tác vụ: tác vụ gắn gian hàng có trình duyệt, ủy quyền ads và hộp thư liên kết của gian hàng đó; tác vụ "Tất cả gian hàng" chỉ có trình duyệt web chung cộng các tích hợp dùng chung (email, bot, TickTick, Google Workspace, tạo ảnh) và không vào được backend của gian hàng nào.
