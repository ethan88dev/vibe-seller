---
description: Thêm MCP server tùy chỉnh — kết nối dịch vụ MCP bên ngoài (vd dữ liệu từ khóa Xiyou Insight) để AI trong tác vụ dùng được công cụ của nó. Copy config, dán và lưu, dùng trong tác vụ, và nó khác MCP setup thế nào.
---

# Thêm MCP server tùy chỉnh

Nhiều dịch vụ dữ liệu cung cấp MCP (cách phổ biến để AI gọi công cụ
bên ngoài): dữ liệu từ khóa và đối thủ, nghiên cứu danh mục, dịch thuật,
hệ thống nội bộ của chính bạn… Thêm một dịch vụ như vậy làm **MCP server
tùy chỉnh** và mọi tác vụ trong Vibe Seller có thể gọi công cụ của nó. Ví dụ với Xiyou
Insight (西柚洞察) đã thêm, bạn chỉ cần nói "dùng Xiyou tra
lượng tìm kiếm tuần trước của *yoga mat* ở Mỹ" và AI gọi
công cụ từ khóa của Xiyou để lấy.

## Hai chiều — đừng nhầm lẫn

Vibe Seller làm việc với MCP theo hai chiều, cài đặt ở những nơi khác nhau:

| | Thêm MCP server tùy chỉnh (trang này) | [MCP setup](mcp.md) |
|---|---|---|
| Ai gọi ai | Tác vụ của Vibe Seller **gọi dịch vụ bên ngoài** | Công cụ AI bên ngoài **gọi Vibe Seller** |
| Ví dụ | Tác vụ lấy dữ liệu từ khóa từ Xiyou Insight | Codex nhờ Vibe Seller tạo tác vụ |
| Cài đặt ở đâu | Cài đặt → Tích hợp → MCP server tùy chỉnh | Cài đặt → Tích hợp → API Key, rồi trong công cụ bên ngoài |
| Bạn cần | MCP config của dịch vụ (kèm token) | API key Vibe Seller (bắt đầu bằng `vst_`) |

Tóm một câu: **để tặng Vibe Seller khả năng mới, thêm MCP server
tùy chỉnh; để điều khiển Vibe Seller từ công cụ AI khác, xem MCP setup.**

## Ví dụ: Xiyou Insight

### Bước 1: Copy MCP config từ dịch vụ

Đăng nhập [nền tảng Xiyou Insight](https://platform.xydc.com/docs/mcp-access)
và mở Console → MCP credentials (MCP 凭证管理). Tạo MCP token nếu
chưa có, rồi nhấp **复制配置** (copy config) trên hàng của nó:

![Console Xiyou Insight: trang MCP credentials và nút copy-config](images/custom_mcp_xydc_console_zh.png)

Thứ bạn copy là một block JSON như:

```json
{
  "mcpServers": {
    "xydc-mcp": {
      "url": "https://mcp.xydc.com/mcp",
      "headers": { "Authorization": "Bearer <MCP token của bạn>" }
    }
  }
}
```

Các dịch vụ khác cũng tương tự: tìm trang "MCP setup", "MCP config"
hoặc "Claude Code config" và copy block `{"mcpServers": …}`.

### Bước 2: Dán vào Vibe Seller

Trong Vibe Seller mở **Cài đặt → Tích hợp**, cuộn tới thẻ **MCP
server tùy chỉnh** ở dưới cùng và nhấp **Thêm MCP**:

![Thẻ MCP server tùy chỉnh trong Cài đặt → Tích hợp](images/custom_mcp_card_empty_en.png)

Dán thứ bạn đã copy và nhấp **Lưu**:

![Dán MCP config của Xiyou Insight](images/custom_mcp_paste_en.png)

- Một đoạn văn kiểu "hãy cài MCP này cho tôi, đây là token của tôi {…}" cũng được —
  văn bản quanh JSON bị bỏ qua.
- Đặt cho nó một **tên** bạn nhận ra, vd "Xiyou MCP". Sau này, nói
  "dùng Xiyou MCP…" trong tác vụ và AI biết bạn muốn công cụ nào.
- Chỉ dán URL (复制链接 của Xiyou) cũng được.

### Bước 3: Lưu sẽ kiểm tra kết nối

**Lưu** kết nối tới dịch vụ trước. Nó chỉ được lưu khi kết nối
thành công, và khi đó hiện "Đã kết nối tới xiyou-insight — 62 công cụ"; nếu
không kết nối được bạn thấy lý do và không gì được lưu. **Xem công cụ** liệt kê
mọi thứ dịch vụ cung cấp:

![Đã kết nối, liệt kê công cụ của Xiyou Insight](images/custom_mcp_connected_en.png)

### Bước 4: Dùng trong tác vụ

Chỉ cần nói khi tạo tác vụ:

> Dùng Xiyou Insight tra lượng tìm kiếm tuần trước, ABA rank và
> bid đề xuất (CPC) của từ khóa *yoga mat* ở Mỹ, đưa vào
> một bảng nhỏ, và nêu dữ liệu đến từ công cụ Xiyou nào.

Khi chạy, hội thoại hiện bước "Đã dùng Xydc"; mở nó để
xem công cụ nào của nó đã chạy (ở đây, Get keyword info):

![Tác vụ gọi công cụ từ khóa của Xiyou Insight và dựng bảng](images/custom_mcp_task_result_zh.png)

## Nên biết

- Chỉ admin được thêm, tắt hoặc xóa server.
- Khi đã thêm, tác vụ của mọi user dùng được, kể cả tác vụ lên lịch;
  thay đổi áp dụng từ lần chạy tiếp theo của tác vụ.
- **Tắt** server để tạm dừng nó — không cần xóa.
- Chỉ thêm dịch vụ bạn tin: khi tác vụ gọi một công cụ của nó, thứ
  cuộc gọi mang theo (từ khóa, chẳng hạn) đi tới dịch vụ đó và bị tính phí theo
  quy tắc của nó.

## FAQ

**Lưu báo "token sai hoặc không còn hợp lệ"**
{: #token-invalid }

Token bị gõ sai, đã xóa hoặc bị tắt. Kiểm tra nó trong
console của dịch vụ, copy config lần nữa và dán lại.

**Nó báo một header vẫn còn văn bản mẫu**
{: #sample-header }

Bạn đã dán bản mẫu từ tài liệu dịch vụ, còn nguyên chữ "your token here".
Copy config với token thật của bạn từ console của dịch vụ.

**Nó báo dịch vụ cần đăng nhập OAuth**
{: #oauth-sign-in }

Tác vụ tự chạy, nên không có ai ủy quyền. Hãy dùng
tùy chọn token / API key mà dịch vụ cung cấp thay thế.

**Nó báo config có biến `${…}`**
{: #config-variable }

Thay `${…}` bằng token thật và lưu lại.

**Đổi token**

Copy config từ dịch vụ lần nữa, nhấp **Thêm MCP** và dán;
khi được hỏi về tên đã tồn tại, chọn thay thế.

**Tác vụ không dùng nó**

Gọi tên nó trong tác vụ bằng tên bạn đã đặt ("dùng Xiyou MCP…").
