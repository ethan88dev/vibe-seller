---
description: "Ví dụ: xuất dữ liệu tài chính của gian hàng Ziniao bằng Codex và phân tích — một câu trong Codex — Vibe Seller mở gian hàng A trong Ziniao và tải 3 báo cáo giao dịch tháng gần nhất; Codex lấy chúng, tính doanh số, từng loại phí, hoàn tiền và payout ròng mỗi tháng, và tìm khoản phí tăng nhiều nhất."
---

# Xuất dữ liệu tài chính của gian hàng Ziniao bằng Codex và phân tích

Cuối tháng bạn muốn biết gian hàng A thực sự kiếm được bao nhiêu trong vài
tháng qua và tiền đi đâu. Một câu trong Codex là xong: Vibe Seller
đăng nhập Seller Central bằng trình duyệt Ziniao của gian hàng A và tải
3 báo cáo giao dịch tháng gần nhất; Codex lấy các báo cáo, tính doanh số, từng
loại phí, hoàn tiền và payout ròng mỗi tháng, và cho bạn biết khoản phí nào tăng nhiều nhất.

Khoảng 5 phút để cài đặt. Claude, WorkBuddy, Qoder và các công cụ khác hoạt động
tương tự.

## Trước khi bắt đầu

- Gian hàng A đã liên kết với trình duyệt Ziniao và đăng nhập được Seller Central (xem
  [Gian hàng và trình duyệt](stores.md));
- Codex đã kết nối với Vibe Seller (xem [Kết nối Codex](mcp-codex.md)).

## 1. Nói trong Codex

Mở chat mới và dán câu này, với tên gian hàng của bạn:

> Use Vibe Seller to open Store A and download the last 3 monthly transaction
> reports (Monthly Transaction under Payments). Once they're downloaded, fetch
> the files and, per month, total sales, each Amazon fee (referral, FBA
> fulfilment, storage, advertising), refunds and net payout; show each fee as a
> share of sales and point out which fee grew the most, and in which month.

## 2. Điều gì xảy ra khi nó chạy

1. **Tạo tác vụ**: Codex tìm gian hàng A trong Vibe Seller và tạo tác vụ
   trên gian hàng đó;
2. **Tải báo cáo**: tác vụ đăng nhập Seller Central bằng
   trình duyệt Ziniao của gian hàng A, mở **Payments → Reports Repository**, chọn từng tháng và
   tải 3 báo cáo giao dịch tháng vào file của tác vụ. Việc tìm
   báo cáo, chọn tháng và tải đã được skill báo cáo tích hợp sẵn xử lý — bạn không phải dạy nó;
3. **Chờ**: Codex chờ trong chat cho đến khi tác vụ xong. Nếu tác vụ cần
   câu trả lời từ bạn hoặc plan được duyệt, câu hỏi hiện trong chat;
4. **Lấy file và phân tích**: khi tác vụ xong, Codex kéo
   3 báo cáo, đọc mọi giao dịch, tổng hợp theo tháng và đưa bạn
   bảng so sánh cùng kết luận trong chat.

![Demo: điều khiển Vibe Seller từ Codex — phần chờ đã tua nhanh](images/mcp_codex_demo_en.gif)

## 3. Phân tích tiếp

Codex đã có các báo cáo, nên muốn góc nhìn khác cứ hỏi tiếp trong
cùng chat — không cần tác vụ mới:

- "SKU nào tốn tiền quảng cáo nhất?"
- "Nhóm hoàn tiền theo lý do."
- "Đưa vào Excel workbook, một sheet mỗi tháng."

Tác vụ cũng hiện trên trang **Tác vụ** của Vibe Seller, y hệt tác vụ bạn
tạo thủ công. Mở nó để xem quá trình chạy và kết quả; bảng **File đã tạo**
ở dưới chứa 3 báo cáo đã tải — tải từng cái, hoặc lấy
tất cả bằng **Tải tất cả (ZIP)**.

## FAQ

**Nó trả lời nhưng không thực sự tạo tác vụ?**

Nó trả lời từ kiến thức sẵn có. Nói rõ "create a Vibe Seller task" (tạo tác vụ Vibe Seller).

**Thiếu báo cáo của một tháng — lấy thế nào?**

Trong cùng chat, nhờ Codex gửi tin nhắn tiếp vào **cùng tác vụ**, vd
"tải thêm báo cáo tháng 8"; tác vụ tiếp tục từ kết quả cuối của nó.
Đừng **Chạy lại** — việc đó xóa workspace của tác vụ và các báo cáo đã
tải đi cùng nó.

**AI có thể bỏ qua xác nhận của tôi và thay đổi gian hàng trực tiếp không?**

Không. Nó chỉ làm việc bằng cách tạo tác vụ, và duyệt plan cùng các kiểm tra
khác y hệt như trong web UI.

**Không kết nối được, hoặc bị 401?**

Xem [Cài đặt MCP · Xử lý sự cố](mcp.md#troubleshooting).
