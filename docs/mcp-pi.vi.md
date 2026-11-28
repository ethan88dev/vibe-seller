---
description: 'Kết nối Vibe Seller với Pi: chạy lệnh pi mcp add từ hộp thoại, kiểm tra hoạt động, thay đổi hoặc gỡ bỏ.'
---

# Kết nối Vibe Seller với Pi

Khi đã kết nối, bạn có thể nhờ Pi tạo tác vụ Vibe Seller, theo
tiến độ và trả lời câu hỏi của chúng.

Hai thứ cần chuẩn bị trước:

1. Một API key — xem [Trước tiên: tạo API key](mcp.vi.md#trước-tiên-tạo-api-key).
   Ngay sau khi tạo, hộp thoại hiện địa chỉ server và
   lệnh Pi làm sẵn;
2. Bản thân Pi, cài theo hướng dẫn trên
   [trang Pi](https://pi.dev).

## Kết nối

Chạy lệnh từ tab **Dòng lệnh / file config** của hộp thoại trong
terminal — copy nguyên một dòng:

```bash
# Kết nối máy này; nếu Vibe Seller chạy nơi khác, dùng địa chỉ của nó thay localhost
pi mcp add vibe-seller --url http://localhost:7777/api/mcp --header "Authorization=Bearer vst_…"
```

Nó ghi `~/.pi/agent/mcp.json`. Trong phiên Pi đang mở sẵn, chạy
`/reload` một lần.

## Kiểm tra hoạt động

Bắt đầu chat mới và hỏi "hiện có bao nhiêu gian hàng trong vibe-seller?". Nếu nó
nêu tên gian hàng của bạn, bạn đã kết nối. Từ terminal, `pi mcp list` phải hiện
`vibe-seller: connected, 32 tools`.

## Thay đổi hoặc gỡ bỏ

Để đổi địa chỉ hoặc key, sửa mục `vibe-seller` trong
`~/.pi/agent/mcp.json`; xóa mục đó sẽ gỡ server. Chạy `/reload`
một lần trong mọi phiên bạn đang mở.

## Tiếp theo

Xem [Bạn có thể yêu cầu gì](mcp.vi.md#bạn-có-thể-yêu-cầu-gì) để biết nói gì khi đã
kết nối, và [Ví dụ](examples.md) cho các hướng dẫn đầy đủ.
