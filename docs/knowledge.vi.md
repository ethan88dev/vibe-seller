---
description: "Kho tri thức và Skills — bộ nhớ của AI nằm hoàn toàn trong các file markdown thuần mà bạn có thể đọc, sửa và sao chép: các tầng built-in, liên gian hàng và theo gian hàng, ghi đè ngưỡng theo gian hàng, và cách thêm skill của riêng bạn."
---

# Tri thức & Skills

AI không bắt đầu mỗi tác vụ trong trạng thái mất trí: nó nhớ bạn giao hàng thế nào,
quảng cáo của bạn được tinh chỉnh đến đâu lần trước, và các trang của từng nền tảng hoạt động ra sao. Bộ nhớ
đó nằm **hoàn toàn trong các file markdown thuần trên chính máy của bạn** — bạn có thể
đọc, sửa, sao chép sang máy khác; không gì bị khóa bên trong
chương trình. Trang **Tri thức** trong thanh bên là giao diện quản lý của nó.

Trang có hai chế độ (chuyển ở trên cùng): **Tệp** — duyệt và sửa
file tri thức trực tiếp; **AI Chat** — xem trợ lý workspace như một
máy ghi chép: cứ nói cho nó những điều cần nhớ và nó ghi vào đúng file cho
bạn.

## Ba tầng tri thức

Các mục trong thanh bên (và ba thư mục trên đĩa) là:

| Tầng | Tên | Vị trí (trên server) | Ai được thay đổi | Chứa gì |
|---|---|---|---|---|
| Built-in | **Tri thức dự án** | `~/.vibe-seller/knowledge/project/` | chỉ đọc; cập nhật từ cloud | know-how nền tảng có sẵn và quy tắc chung |
| Liên gian hàng | **Tri thức cục bộ** | `~/.vibe-seller/knowledge/` | bạn và AI, tự do | quy tắc và mẹo dùng chung giữa các gian hàng: listing piggyback, thương hiệu / nhà cung cấp chung, SOP chung của bạn |
| Theo gian hàng | **Tệp** dưới mỗi gian hàng | `~/.vibe-seller/stores/<slug>/` | bạn và AI, tự do | mọi thứ thuộc về một shop: hồ sơ gian hàng, ghi chú vận hành, logistics, kinh nghiệm trang theo nền tảng / quốc gia |

Lưu ý khi dùng:

- Tri thức gian hàng được **cách ly**: khi chạy tác vụ cho gian hàng A, agent
  chỉ thấy file của gian hàng A — không gì truyền giữa các shop;
- Tri thức dự án được gắn nhãn built-in, chỉ đọc, và làm mới từ
  cloud — sửa ở đó sẽ bị ghi đè. Hãy để bài học của bạn trong Tri thức cục bộ
  hoặc file gian hàng;
- Tri thức cục bộ và file gian hàng là của bạn: không bao giờ bị ghi đè;
- Mọi file đều có **Lịch sử** — bạn có thể khôi phục phiên bản trước.

![Trang Tri thức: nhấp Tri thức, chọn notes.md của gian hàng dưới Tệp và nhấp Sửa; AI cũng ghi các quy tắc nó học được vào file này](images/knowledge-app-page_en.png)

**Thói quen dễ nhất là chế độ AI Chat**: nói với trợ lý những điều như
“gian hàng Mỹ của chúng tôi giao bằng FedEx, quốc tế dùng DHL” hoặc “email
tài khoản seller của gian hàng A là ops@example.com” và nó lưu vào đúng
file, rồi dùng chúng trong mọi tác vụ liên quan. Thích tự gõ?
Chuyển sang chế độ Tệp và sửa markdown trực tiếp.

## Ghi chú gian hàng và ghi đè tham số

Thư mục gian hàng mới bắt đầu với `STORE.md` (hồ sơ), `notes.md` (ghi chú
vận hành) và `logistics.md`; agent thêm các ghi chú chi tiết hơn (vd theo nền tảng,
theo quốc gia) khi làm việc. `notes.md` có thêm một việc: một số
khả năng built-in (hiện chủ yếu là Amazon Ads) đọc ngưỡng mặc định
từ nó — một dòng `key: value` mỗi thiết lập trong **`notes.md` cấp cao nhất** của gian hàng,
và với key lặp lại **dòng cuối cùng thắng**.

Các mặc định audit/tinh chỉnh quảng cáo (ghi đè được trong `notes.md`; `:` hoặc `=`, key
không phân biệt hoa thường, và phần giải thích có thể theo sau dấu gạch hoặc dấu
ngoặc mở):

| Key | Mặc định | Điều khiển gì |
|---|---|---|
| `acos_no_lower` | 25 | không đề xuất giảm bid cho target có ACOS dưới phần trăm này |
| `scale_roas` | 5 | "giữ nguyên" trên dòng có ROAS trên mức này phải kèm lý do rõ ràng |
| `change_cooldown_days` | 7 | target đã đổi trong số ngày này mặc định được để yên |
| `cpc_floor_multiplier` | 1.1 | không bao giờ cắt bid xuống dưới CPC thực tế của dòng × hệ số này — dưới giá nó vẫn thắng được, quảng cáo ngừng hiển thị |
| `reconcile_tolerance` | 0.15 | độ lệch tương đối cho phép khi đối chiếu tổng báo cáo |
| `noon_reconcile_floor` | 0.85 | tỷ lệ tối thiểu chi tiêu targeting mà search term phải bao phủ |

Ví dụ: một gian hàng giá thấp chấp nhận cắt bid mạnh tay hơn chỉ cần thêm
`acos_no_lower: 20` vào `notes.md` của gian hàng đó. Chỉ **`notes.md`
cấp cao nhất** của gian hàng được đọc để ghi đè — key trong ghi chú
thư mục con không có tác dụng, và nhắc trong một câu ("20 cũng được")
cũng không tính: nó phải là dòng `key: value` riêng.

Biên lợi nhuận (`margin`) không phải quy tắc server kiểm tra mà là đầu vào hòa vốn
của AI: không được nói, nó giả định 25% và ghi chú điều đó trong báo cáo; viết `margin: 40`
khiến nó tính lại ACOS mục tiêu và ngưỡng cắt từ biên lợi nhuận thật của bạn.
Và **bất cứ điều gì bạn nêu trực tiếp trong tác vụ luôn thắng các mặc định này** —
giá trị notes.md dành cho các tiêu chuẩn áp dụng cho gian hàng mọi lần chạy.

## Dữ liệu chạy

File do các lần chạy tạo ra — báo cáo, export, capture — là **đầu ra**, không phải
tri thức. Tác vụ gian hàng xếp artifact quan trọng vào
`~/.vibe-seller/store-data/<slug>/`, gom theo tháng, và trang Tri thức
hiện mục **Dữ liệu chạy** của mỗi gian hàng nơi bạn duyệt và
tải xuống. Khi tác vụ sau cần cùng dữ liệu, agent đọc các
file này trước thay vì thu thập lại — một lý do các tác vụ báo cáo lặp lại
nhanh dần theo thời gian.

## Skills: dạy AI quy trình của bạn

Skill là một playbook viết sẵn cho agent (các bước markdown, tùy chọn kèm
script). Agent tự tải skill liên quan khi làm việc, nên chúng
theo quy trình đã kiểm chứng của bạn thay vì tự khám phá lại mỗi tác vụ.

Bảng skills có hai tab: **Built-in** và **Skill của tôi**.

**Skill built-in** được phát hành và bảo trì từ upstream, chỉ đọc: Amazon
(tinh chỉnh quảng cáo, listing, xuất báo cáo, nhập FBA, hóa đơn, image studio), Noon,
Qianniu (Taobao / Tmall), thu thập review, tự động hóa trình duyệt, và nhiều hơn —
đó là lý do tác vụ chạy được ngay. Built-in **đồng bộ từ repo chính thức
hàng ngày** theo mặc định (công tắc: **Cài đặt → Chung → Skills → Tự động đồng bộ
skill chính thức**; tắt sẽ ghim bản cục bộ, và bạn vẫn có thể
nhấn **Đồng bộ skill built-in** trong bảng thủ công).

**Skill của tôi** chia thành **Tùy chỉnh** (do bạn hoặc trợ lý tạo) và
**Đã nhập** (cài từ URL hoặc file nén). Ba cách thêm skill riêng:

1. **Để AI ghi nhớ** — cách được khuyến nghị: hướng dẫn nó một quy trình
   một lần, rồi nói “lưu quy trình này thành skill để lần sau làm y hệt
   như vậy”; nó viết file skill và theo nó trong các tác vụ sau;
2. **Hỏi trong AI Chat của trang Tri thức** — vd “Tạo skill kiểm tra
   listing không hoạt động”; trợ lý hỏi vài chi tiết cần thiết
   và viết nó;
3. **Nhấp Tạo skill trong bảng và tự viết** — nó là file markdown:
   tên cộng mô tả một câu ở trên cùng (câu đó là cách
   AI quyết định khi nào dùng nó), rồi các bước cụ thể: mở trang nào,
   nhấp gì, đánh giá kết quả thế nào.

Skill đã nhập được gắn nhãn như vậy — sửa cục bộ có thể khác với nguồn
gốc.

### Nhập skill có sẵn

Nếu bạn đã viết skill cho Codex, Claude Code hoặc công cụ khác, bạn
có thể nhập nguyên xi vào Vibe Seller — không cần viết lại. Skill đã nhập
xuất hiện dưới **Skill của tôi**, và các tác vụ sau tự tải chúng.

Có hai cách nhập:

**Nhập bằng tác vụ**

Cho thư mục skill trên máy chạy Vibe Seller. Tạo tác vụ (dưới
**Tất cả gian hàng** hoặc gian hàng bất kỳ) và đưa đường dẫn skill vào mô tả, ví
dụ:

> Nhập skill tại ~/.codex/skills/invoice-check vào Vibe Seller.

Tác vụ nhập toàn bộ thư mục, kể cả script, template và ảnh.

![Tác vụ đã xong: toàn bộ thư mục invoice-check được nhập, script giữ nguyên quyền thực thi](images/skill_import_task_en.png)

Sau khi nhập, nó hiện dưới **Skill của tôi** với nhãn **Đã nhập**:

![Skill đã nhập dưới Skill của tôi](images/skill_import_mine_en.png)

**Nhập qua MCP**

Cho công cụ AI [kết nối qua MCP](mcp.md), như Codex hoặc WorkBuddy. Trong
chat của công cụ đó, gửi:

“Nhập skill invoice-check cục bộ của tôi vào Vibe Seller.”

Công cụ AI đóng gói thư mục skill và tải lên. Skill không cần nằm
trên cùng máy với Vibe Seller.

**Quy tắc nhập**

- Thư mục phải có `SKILL.md` ở gốc; tên skill lấy từ
  trường `name` của nó;
- Nếu **Skill của tôi** đã có skill cùng tên, bạn được hỏi
  xác nhận trước khi nó bị thay thế;
- Skill không được trùng tên với skill built-in (built-in chỉ đọc);
  đổi tên và nhập lại.

Bạn cũng có thể gửi link đến skill công khai trong **AI
Chat** của trang Tri thức, và trợ lý cài nó từ link đó.

![Gửi link GitHub trong AI Chat; trợ lý cài skill](images/skill_import_url_chat_en.png)

## Giới hạn và lưu ý

- Thư mục tri thức nằm trên máy triển khai của bạn (dưới
  `~/.vibe-seller/` theo mặc định): sao lưu hay di chuyển chỉ là sao chép
  các thư mục đó;
- Tầng built-in (Tri thức dự án, skill built-in) chỉ đọc và bị
  ghi đè bởi cập nhật upstream — hãy để phần tích lũy của bạn trong Tri thức cục bộ,
  file gian hàng và Skill của tôi, vốn không bao giờ bị ghi đè;
- Các file này là toàn bộ bộ nhớ của agent: không có bản sao thứ hai giấu trong
  database. Sửa markdown, và bạn đã sửa điều AI tin.
