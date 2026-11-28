---
description: 'Điều khiển Vibe Seller từ công cụ AI bạn đang dùng — cài đặt MCP: tạo một API key, rồi mở trang cho công cụ của bạn (Codex / WorkBuddy / Qoder / Hermes Agent / Pi / Claude), kèm xử lý sự cố.'
---

# Cài đặt MCP

Cài đặt MCP cho phép một **công cụ AI bên ngoài** — Codex, Claude, WorkBuddy, Qoder, Hermes
Agent, Pi — gọi Vibe Seller. Bạn nói chuyện với Codex trong chat của nó; Codex gọi các công cụ
Vibe Seller expose qua MCP: tạo tác vụ, kiểm tra tiến độ, trả lời câu hỏi của tác vụ,
lấy kết quả và file. Việc bên trong Seller Central vẫn do
các tác vụ của Vibe Seller làm; Codex phân phối chúng, theo dõi và tổng hợp cho bạn.

```mermaid
sequenceDiagram
    participant U as Bạn
    participant C as Codex (công cụ AI bên ngoài)
    participant V as Vibe Seller
    participant S as Seller Central
    U->>C: Dùng Vibe Seller xem quảng cáo tuần trước của gian hàng A
    C->>V: Gọi MCP: tạo tác vụ
    V->>S: Tác vụ đọc quảng cáo trong trình duyệt của gian hàng A
    V-->>C: Câu hỏi của tác vụ (vd có tính cả shop AE không?)
    C-->>U: Chuyển câu hỏi
    U->>C: Bạn trả lời trong chat
    C->>V: Gọi MCP: trả lời câu hỏi
    V-->>C: Tác vụ xong: kết quả và file
    C-->>U: Bản tóm tắt
```

Phần còn lại của trang dùng Codex làm ví dụ; các công cụ khác hoạt động giống nhau.

!!! note "Mọi thứ trên trang này là nói với Codex"
    Các câu ví dụ bên dưới đi vào **ô chat của Codex**, và Codex quyết định
    gọi công cụ nào của Vibe Seller. Chúng không phải mô tả tác vụ cho Vibe
    Seller — khi Codex tạo tác vụ, nó tự viết mô tả tác vụ.

Bất kỳ công cụ nào hỗ trợ MCP đều được; tất cả những gì bạn cần là một API key. Mỗi tích hợp
được cấu hình ở đâu và chúng phân chia ra sao: xem
[Tổng quan tích hợp](integrations.md).

!!! tip "Chú ý chiều: trang này là công cụ AI bên ngoài gọi Vibe Seller"
    Trang này thêm Vibe Seller như một MCP server vào Codex, Claude và các
    công cụ khác. Chiều ngược lại — tác vụ của Vibe Seller dùng một dịch vụ MCP
    bên ngoài (dữ liệu từ khóa từ Xiyou Insight, chẳng hạn) — xem
    [Thêm MCP server tùy chỉnh](mcp-custom.md).

## Bạn có thể yêu cầu gì

Khi đã kết nối, nói với Codex như đồng nghiệp. Nhắc đến "Vibe Seller" trong
câu giúp Codex nghĩ đến việc gọi nó:

| Bạn nói trong Codex | Codex làm gì trong Vibe Seller |
|---|---|
| “Vibe Seller hiện có bao nhiêu gian hàng?” | Đọc danh sách gian hàng và trả lời — không cần tác vụ |
| “Dùng Vibe Seller xem chi tiêu quảng cáo của gian hàng A tuần qua và đề xuất cải thiện — chưa thay đổi gì.” | Tạo tác vụ trên gian hàng A, chờ nó, mang kết quả về chat |
| “Tác vụ đó đến đâu rồi?” | Đọc tiến độ tác vụ và báo bạn |
| “Trong Vibe Seller, lên lịch kiểm tra này mỗi sáng thứ Hai — cho tôi xem kế hoạch trước.” | Tạo lịch trình và mang kế hoạch về để bạn duyệt |

Không có lệnh nào phải học — Codex quyết định gọi công cụ nào. Khi tác vụ cần
câu trả lời từ bạn hay kế hoạch được duyệt, câu hỏi hiện trong chat Codex; trả lời
ở đó, không cần chuyển sang web app Vibe Seller. Hướng dẫn đầy đủ:
[Xuất dữ liệu tài chính của gian hàng Ziniao bằng Codex và phân tích](example-mcp.md).

## Nó làm được và không làm được gì

- **Được**: tạo tác vụ (kèm đính kèm), theo dõi tiến độ, trả lời câu hỏi của tác vụ,
  duyệt hoặc từ chối kế hoạch, xác nhận ảnh tạo ra, gửi tin nhắn
  tiếp theo, dừng / thử lại / xóa tác vụ, đọc file đầu ra của tác vụ, quản lý
  kho tri thức, skill và lịch trình.
- **Không**: điều khiển trình duyệt (nhấp, mở trang, chụp màn hình) hay sửa
  gian hàng của bạn trực tiếp.

Bất cứ việc gì chạm gian hàng đều xảy ra bên trong tác vụ Vibe Seller, và việc duyệt kế hoạch,
kiểm tra phạm vi quảng cáo và các cổng khác hoạt động y hệt như trong
web UI. Điều phối việc qua Vibe Seller giữ dữ liệu mỗi gian hàng cách ly và
ngăn AI nhúng tay trực tiếp.

Tác vụ quảng cáo tạo từ công cụ AI theo cùng quy tắc như tác vụ bạn tạo trong
web UI: trước khi làm việc tác vụ phải nêu chính xác nó sẽ
kiểm tra và thay đổi gì; báo cáo bỏ sót marketplace bị trả lại để hoàn thiện;
và tác vụ chỉ-báo-cáo không bao giờ chạm vào quảng cáo của bạn.

## Trước tiên: tạo API key

Trong web UI Vibe Seller, mở **Cài đặt → Tích hợp → API keys** và
nhấp **API key mới**:

1. Đặt tên bạn sẽ nhận ra sau này, như `claude-desktop`;
2. Chọn hạn: 30 ngày, 90 ngày, 365 ngày, hoặc không bao giờ;
3. **Copy key** ngay lập tức. Nó chỉ hiện một lần — đóng hộp thoại
   và nó mất vĩnh viễn.

![Tạo API key trong Cài đặt → Tích hợp](images/mcp_apikey_create_en.png)

Cùng hộp thoại cũng đưa bạn config sẵn-sàng-dán, một thẻ mỗi công cụ: tab
"Trong ứng dụng" cho công cụ cài đặt trong app, "Dòng lệnh / file config"
cho phần còn lại — cùng các tab mỗi trang cài đặt dùng. Đặt **địa chỉ
server** thành địa chỉ công cụ truy cập được trước; config cập nhật khi bạn gõ:

![Hộp thoại key đã tạo: key và config theo công cụ](images/mcp_apikey_created_en.png)

Vài điều cần nhớ:

- Key bắt đầu bằng `vst_`: **công cụ nắm key hành động như bạn, với
  quyền của bạn**.
- Thu hồi nó ở cùng nơi bất cứ lúc nào — khi bạn xong việc hoặc
  nghi nó bị lộ.
- Tạo key ngay cả khi Vibe Seller của bạn chạy không đăng nhập. Bật đăng nhập sau
  và công cụ sẽ không bất ngờ ngừng kết nối.

## Chọn công cụ AI của bạn

Lấy key vừa tạo và mở trang cho công cụ bạn dùng:

| Công cụ | Cách kết nối |
|---|---|
| [Codex](mcp-codex.md) | Điền form trong app |
| [WorkBuddy](mcp-workbuddy.md) | Dán JSON |
| [Qoder](mcp-qoder.md) | Dán JSON |
| [Hermes Agent](mcp-hermes.md) | Dán JSON |
| [Pi](mcp-pi.md) | Dòng lệnh |
| [Claude](mcp-claude.md) | Dòng lệnh |

Dùng công cụ MCP khác, hoặc cần chi tiết kỹ thuật (giao thức,
cả 32 công cụ, ví dụ curl)? Xem [Kết nối agent bên ngoài](agents.md).

## Xử lý sự cố

**401 Unauthorized**

Key sai, bị thu hồi, hoặc hết hạn, hoặc chủ sở hữu bị vô hiệu. Kiểm tra
key trong **Cài đặt → Tích hợp → API keys**. Key bị thu hồi hoặc hết hạn
bị từ chối ngay cả khi server chạy không đăng nhập — thu hồi là thu hồi thật.

**405**

Địa chỉ sai, hoặc Vibe Seller của bạn quá cũ nên chưa có endpoint MCP.
Đảm bảo địa chỉ kết thúc bằng `/api/mcp`, và nâng cấp Vibe Seller nếu cần.

**Connection refused, hoặc lỗi chứng chỉ (TLS)**

Kiểm tra địa chỉ và cổng, và liệu máy của công cụ có chạm tới Vibe
Seller không. Server bind `127.0.0.1` chỉ truy cập được từ cùng
máy; đặt reverse proxy HTTPS phía trước cho truy cập từ xa.

**Liệt kê được công cụ nhưng mọi cuộc gọi đều lỗi**

Thường là sai địa chỉ. Mọi config trên các trang công cụ đều muốn địa chỉ
kết thúc ở `/api/mcp`; ngoại lệ duy nhất là **plugin** Claude, chỉ nhận
gốc server (vd `http://localhost:7777`) và tự thêm `/api/mcp`.
Cũng kiểm tra dấu gạch chéo cuối thừa.

**Nó trả lời mà không tạo tác vụ**

Nó trả lời từ kiến thức riêng thay vì chạy gì. Plugin
Claude giúp nhiều ở đây — nó yêu cầu agent chỉ báo cáo những gì tác vụ
thực sự tạo ra. Bạn cũng có thể nói thẳng "dùng vibe-seller tạo tác vụ
cho việc này".
