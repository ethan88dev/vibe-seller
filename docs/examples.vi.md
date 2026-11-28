---
description: "Ví dụ: năm kịch bản seller hoàn chỉnh, từng bước — nhấp ở đâu, dán gì, và kết quả chạy trông ra sao. Bản tin hộp thư hàng ngày gửi về nhóm WeCom, phân tích ACOS quảng cáo với các sửa bạn duyệt, quét listing trên mọi gian hàng, báo cáo doanh số hàng tháng, và xuất dữ liệu tài chính của gian hàng Ziniao bằng Codex để phân tích."
---

# Ví dụ

Mỗi ví dụ là việc seller làm đi làm lại. Các trang đưa bạn từ
chỗ nhấp đến kết quả chạy hoàn chỉnh, với ảnh chụp từng
màn hình và mô tả tác vụ bạn có thể copy và dán. Bạn không cần đọc
phần còn lại của tài liệu trước.

Trước khi bắt đầu, máy này cần một AI profile hoạt động và ít nhất một
gian hàng. Nếu chưa có, hãy qua [Bắt đầu nhanh](quickstart.md)
trước.

## Năm ví dụ

- [Kiểm tra hộp thư mỗi ngày và gửi những gì quan trọng vào nhóm WeCom](example-email-wecom.md)
  Không còn đào hộp thư mỗi sáng: thư cần trả lời,
  thông báo từ nhà cung cấp và nền tảng, và thư rác, chia ba nhóm, mỗi nhóm kèm
  một gợi ý bước tiếp, vào nhóm lúc 09:00. Khoảng 10 phút để cài đặt.

- [Phân tích ACOS quảng cáo, nhận gợi ý tối ưu cho mọi thứ trên 30%, và áp dụng](example-ads-acos.md)
  Một tác vụ dưới gian hàng: danh sách mọi thứ vượt ngưỡng ACOS của bạn, kèm spend,
  orders và đề xuất mỗi hàng. "Và áp dụng" trong mô tả là chưa đủ —
  nó cho bạn xem danh sách và chỉ động vào tài khoản quảng cáo sau khi bạn trả lời. Khoảng 15
  phút để cài đặt.

- [Quét listing của mọi gian hàng mỗi tuần](example-listing-check.md)
  Một trigger, một tác vụ mỗi gian hàng: item inactive và suppressed, thiếu ảnh
  chính và thiếu thuộc tính bắt buộc, liệt kê theo gian hàng, rồi gộp thành một
  danh sách xuyên-gian-hàng. Khoảng 5 phút để cài đặt.

- [Xuất báo cáo doanh số tháng trước mỗi tháng và đăng vào nhóm](example-daily-report.md)
  Ngày 1 mỗi tháng nó xuất dữ liệu doanh số tháng trước,
  giữ CSV theo marketplace trong file tác vụ, và gửi tóm tắt
  tháng cùng các file vào nhóm. Khoảng 5 phút để cài đặt.

- [Xuất dữ liệu tài chính của gian hàng Ziniao bằng Codex và phân tích](example-mcp.md)
  Một câu trong Codex: Vibe Seller mở gian hàng A trong Ziniao và tải 3
  báo cáo giao dịch tháng gần nhất; Codex lấy chúng và tính doanh số, từng loại phí,
  hoàn tiền và payout ròng mỗi tháng. Khoảng 5 phút để cài đặt.

## Những ví dụ này dùng gì

| Khả năng | Nó làm gì ở đây | Cài đặt ở đâu | Chi tiết |
|---|---|---|---|
| Tác vụ một lần | Tạo một cái dưới gian hàng và nó chạy ngay | **Tác vụ** ở sidebar → chọn gian hàng → **Tác vụ mới** | [Tác vụ](using-tasks.md) |
| Tác vụ theo lịch | Tạo tác vụ đúng giờ, mỗi lần, từ cùng plan đã đóng băng | **Tác vụ** ở sidebar → **Theo lịch** | [Tác vụ theo lịch](schedules.md) |
| Hộp thư | AI đọc, phân loại và soạn, theo quyền gửi của từng hộp thư | **Cài đặt → Email** | [Tích hợp Email](email.md) |
| Chat bot | Đăng kết luận và file vào nhóm (chỉ gửi ra) | **Cài đặt → Tích hợp → Chat bot** | [Chat bot](chat-bots.md) |
| Ads API | Dữ liệu quảng cáo thẳng từ API thay vì nhấp qua trang | **Cài đặt → Tích hợp → Vibe Seller Ads API** | [Cài đặt Amazon Ads API](ads-api.md) |
| API key | Cho công cụ AI bên ngoài làm việc với server này | **Cài đặt → Tích hợp → API keys** | [Cài đặt MCP](mcp.md) |

Một tác vụ có thể xếp chồng nhiều cái. Báo cáo tháng chẳng hạn chạy trên
đăng nhập trình duyệt của chính gian hàng đó cộng một group bot dùng chung; ví dụ quảng cáo đọc
ủy quyền quảng cáo của chính gian hàng, và là tác vụ một lần chạy ngay khi bạn
tạo. Ai sở hữu mỗi tích hợp — gian hàng, bạn, hay máy này — có trong
[Tổng quan tích hợp](integrations.md).

## Những ví dụ này không làm gì

- Chat bot chỉ gửi ra: AI không đọc được người ta viết lại trong nhóm.
- Tác vụ không tự đẩy thông báo vào nhóm. Nó chỉ đăng khi
  mô tả yêu cầu, hoặc khi bạn bảo nó sau đó.
- Thay đổi quảng cáo luôn chờ bạn xác nhận. Quét listing báo cáo vấn đề
  và không thay đổi gì — bạn quyết định sửa gì.
