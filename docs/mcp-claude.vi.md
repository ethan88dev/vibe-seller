---
description: 'Kết nối Vibe Seller với Claude (desktop app và Claude Code): chạy lệnh claude mcp add từ hộp thoại, kiểm tra hoạt động, thay đổi hoặc gỡ bỏ, và plugin vibe-seller tùy chọn.'
---

# Kết nối Vibe Seller với Claude

Khi đã kết nối, bạn có thể nhờ Claude tạo tác vụ Vibe Seller, theo
tiến độ và trả lời câu hỏi của chúng.

Hai thứ cần chuẩn bị trước:

1. Một API key — xem [Trước tiên: tạo API key](mcp.vi.md#trước-tiên-tạo-api-key).
   Ngay sau khi tạo, hộp thoại hiện địa chỉ server và
   lệnh Claude làm sẵn;
2. Bản thân Claude, cài từ
   [claude.com/download](https://claude.com/download).

## Kết nối

**Tab Code** của Claude desktop app là Claude Code, và cả hai đọc
cùng config. Chạy lệnh từ tab **Dòng lệnh / file config** của hộp thoại trong terminal — copy nguyên một dòng — và app lẫn CLI đều hoạt động:

```bash
# Kết nối máy này; nếu Vibe Seller chạy nơi khác, dùng địa chỉ của nó thay localhost
claude mcp add --scope user --transport http vibe-seller http://localhost:7777/api/mcp --header "Authorization: Bearer vst_…"
```

Một **plugin** `vibe-seller` tùy chọn giúp agent dùng công cụ tốt hơn — nó
đi kèm chỉ dẫn về khi nào lập kế hoạch trước, cách theo dõi tác vụ, và chỉ báo cáo
kết quả tác vụ thực sự tạo ra
([cách cài nó](agents.md)).

## Kiểm tra hoạt động

Mở phiên Code mới và hỏi "hiện có bao nhiêu gian hàng trong vibe-seller?". Nếu nó nêu tên gian hàng của bạn, bạn đã kết nối. Từ terminal,
`claude mcp list` phải hiện `vibe-seller` với `✓ Connected`.

![Các công cụ của vibe-seller trong tab Claude Code](images/mcp_claude_verify_en.png)

## Thay đổi hoặc gỡ bỏ

Để đổi địa chỉ hoặc key, chạy `claude mcp remove vibe-seller` trong
terminal, rồi chạy lại lệnh `claude mcp add` ở trên với
config mới.

## Tiếp theo

Xem [Bạn có thể yêu cầu gì](mcp.vi.md#bạn-có-thể-yêu-cầu-gì) để biết nói gì khi đã
kết nối, và [Ví dụ](examples.md) cho các hướng dẫn đầy đủ.

![Demo: điều khiển Vibe Seller từ Claude — đã tua nhanh lúc chờ](images/mcp_claude_demo_en.gif)
