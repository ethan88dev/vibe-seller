---
description: Triển khai và dữ liệu — chạy trên cloud server, dữ liệu gian hàng thế nào, bộ nhớ của agent nằm ở đâu, và tại sao UI tiếng Trung vẫn hiện một số tiếng Anh.
---

# Triển khai & Dữ liệu

## Tôi có thể chạy trên cloud server không?

Có — bạn chỉ phải tự giải quyết phần trình duyệt/GUI. Vibe Seller chạy tốt trên server headless; Ziniao (và Chrome backend, nếu bạn muốn xem nó làm việc) cần một nơi để render: virtual display (Xvfb), VM cloud desktop, hoặc VNC vào một phiên GUI thật đều được.

Thiết lập phổ biến đơn giản hơn là một máy nhỏ luôn bật ở văn phòng — Mac mini, mini-PC chạy WSL, laptop cũ — mà nhóm truy cập qua LAN. Tự khởi động cùng máy và restart khi crash được thiết lập trong [Cài đặt](install.md#keep-it-running-around-the-clock).

## Dữ liệu gian hàng của tôi thế nào?

Database, ảnh chụp màn hình, log và bộ nhớ gian hàng đều nằm trên ổ đĩa của chính bạn trong `~/.vibe-seller/` (trên Windows: `C:\Users\<tên-bạn>\.vibe-seller`). Không có cloud storage và không cần đăng ký tài khoản.

Chỉ hai thứ rời khỏi máy bạn:

1. **Các prompt bạn gửi đến nhà cung cấp LLM** — chúng chứa nội dung trang mà agent đọc được. Đó là cái giá không tránh khỏi của việc để AI làm việc, và nó chịu điều khoản riêng tư của nhà cung cấp đó;
2. **Telemetry sử dụng ẩn danh** — chỉ số lượng cài đặt và tác vụ, **không có bất kỳ nội dung gian hàng nào**. Mặc định bật; tắt trong **Cài đặt → Chung → "Telemetry sử dụng ẩn danh"**, hoặc đặt `VIBE_SELLER_TELEMETRY=0`.

Không có gì khác đi ra ngoài. Thông tin đăng nhập Ziniao lưu ở đâu và ai thấy được trong UI: [Nơi lưu thông tin đăng nhập](ziniao.en.md#where-the-credentials-are-stored).

## Bộ nhớ của agent nằm ở đâu?

Tri thức theo gian hàng tích lũy dưới dạng markdown thuần trong `~/.vibe-seller/stores/<store-slug>/` — bạn có thể đọc, sửa, sao chép giữa các máy. Tri thức liên gian hàng nằm trong `~/.vibe-seller/knowledge/`, và Skill cũng là markdown, trong `~/.vibe-seller/.claude/skills/`. Không gì bị khóa trong binary blob.

Bạn không cần tự tìm: trang **Tri thức** trong web UI duyệt và chỉnh sửa các file đó, và chế độ **Chat AI** của nó sẽ xếp điều bạn nói vào đúng chỗ. Bố cục và quy ước: [Tri thức & Skill](knowledge.md).

## Tại sao UI tiếng Trung vẫn hiện một số tiếng Anh?

Mọi nút và thông báo đều có bản tiếng Trung. Thứ giữ nguyên tiếng Anh là tên sản phẩm — Claude Code, Codex, và tên model như DeepSeek hay MiniMax — vốn không có tên tiếng Trung, nên UI tiếng Trung hiển thị nguyên bản.
