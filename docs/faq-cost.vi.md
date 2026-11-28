---
description: Chi phí và chọn model — chạy Vibe Seller tốn bao nhiêu, và nên chọn LLM nào.
---

# Chi phí & Chọn model

## Chi phí bao nhiêu?

Bản thân Vibe Seller miễn phí và mã nguồn mở. Thứ duy nhất bạn trả tiền là API key LLM của riêng bạn, do nhà cung cấp tính phí trực tiếp — không qua trung gian.

Quy mô tham khảo: một lần chạy điều chỉnh quảng cáo trên DeepSeek, tối đa 10 chiến dịch, tốn khoảng 1 RMB (~0,15 USD) và mất 3–5 phút. Nhiều chiến dịch và nhiều trang hơn nghĩa là nhiều token hơn. Để tiết kiệm, chạy việc định kỳ trên tầng rẻ và giữ model flagship cho việc khó — xem "Nên chọn LLM nào?" bên dưới.

### Tham khảo thực đo: một lần chạy tác vụ thường gặp tốn bao nhiêu

Bảng dưới là mức sử dụng thật từ hai máy tính chạy tác vụ gian hàng trong tháng 10/2026, trung bình theo loại tác vụ. Giá theo Qwen.

| Tác vụ | Token mỗi lần chạy | Gói Token | API trả theo dùng |
|---|---|---|---|
| Kiểm tra đơn hàng và doanh thu hôm nay | ~1,2M | ~¥0,03 | ~¥0,3 |
| Kiểm tra email của 4 gian hàng, đẩy ngoại lệ vào WeCom | ~6,3M | ~¥0,2 | ~¥1,6 |
| Tải báo cáo tháng trước của một gian hàng | ~5,8M | ~¥0,2 | ~¥1 |
| Thu thập review và rating của mọi sản phẩm một gian hàng (~80 sản phẩm) | ~11M | ~¥0,3 | ~¥2,8 |
| Viết lại toàn bộ nội dung listing một sản phẩm (4 marketplace, kiểm tra từng cái) | ~23M | ~¥0,5 | ~¥11 |
| Xuất báo cáo thuế quý của một gian hàng và tính toán các con số | ~7,2M | ~¥0,2 | ~¥4 |
| Xem xét quảng cáo một gian hàng và đề xuất thay đổi (2 marketplace, ~70 chiến dịch) | ~60–80M | ~¥2 | ~¥11–14 |

**Chỉ để tham khảo.** Mức sử dụng thực tế thay đổi theo thời gian, theo khả năng model và giá của từng nhà cung cấp, và tăng theo quy mô gian hàng: nhiều quảng cáo hơn nghĩa là nhiều token hơn — chỉ với 10 chiến dịch, một lần chạy khoảng một phần mười con số trên.

Cách tiết kiệm lớn nhất là dùng API chính thức thay vì để AI nhấp qua từng trang seller center: với Amazon Ads kết nối qua API chính thức, cùng tác vụ quảng cáo giảm từ 147 phút xuống 11 — xem [Thiết lập Amazon Ads API](ads-api.en.md).

## Nên chọn LLM nào?

Chọn model thỏa mãn cả hai: **cửa sổ ngữ cảnh dài** và **thị giác (đa phương thức)** — GLM-5.3-Flash, chẳng hạn, được gắn nhãn "1M context" *và* **Vision** ngay trong danh sách model ở **Cài đặt → AI**. Agent đọc ảnh chụp màn hình trang để biết trang đang ở trạng thái nào, nên model chỉ-văn-bản suy giảm nghiêm trọng trong tự động hóa trình duyệt; đừng bỏ qua huy hiệu **Vision** / **Text only** trong danh sách đó.

Sau đó chọn tầng theo độ khó của tác vụ:

| Loại tác vụ | Tầng |
|---|---|
| **Phức tạp** — khám phá nền tảng mới (chưa có Skill tích hợp), tối ưu quảng cáo, chiến lược tồn kho, luồng nhiều trang dài | **Flagship SOTA** của nhà cung cấp |
| **Đơn giản** — phân loại email, trích xuất dữ liệu theo luồng cố định, điền form từng trường | Tầng **flash / giá rẻ** là đủ |

Trong tác vụ phức tạp agent vừa đọc Skill, vừa phán đoán trạng thái trang, vừa gọi công cụ và ghi chú cùng lúc; model yếu bỏ bước, sai tham số công cụ hoặc quên quyết định trước đó. Một lần chạy phức tạp thất bại tốn nhiều token và thời gian hơn là làm đúng một lần trên flagship. Với tác vụ đơn giản, việc chọn hầu như không quan trọng, nên hãy tiết kiệm token.

Lấy key của từng nhà cung cấp ở đâu và chọn preset nào: [Cấu hình model AI](llm-keys.md).
