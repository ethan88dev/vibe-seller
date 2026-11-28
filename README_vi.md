<!-- Generated from docs/index.vi.md by scripts/gen_readme.py — edit those, not this file. -->

<h1 align="center">Vibe Seller</h1>

<p align="center">
  <b>Nền tảng tự động hóa AI cho nhà bán xuyên biên giới (hỗ trợ Amazon, Noon, Mercado Libre, Qianniu và nhiều nền tảng khác; trình duyệt Ziniao, Yuehulian, BitBrowser, AdsPower, Wenmai, Chrome...). Tự do kết nối mọi LLM.</b><br/>
  Chạy trên macOS, Linux hoặc Windows (bộ cài native). Local-first — code trên máy bạn, dữ liệu trên ổ đĩa của bạn. Hoạt động với Claude, DeepSeek, GLM, Qwen, Kimi, MiniMax — mọi nhà cung cấp tương thích Anthropic.
</p>

<p align="center">
  <a href="/vi/">Tiếng Việt</a> ·
  <a href="https://docs.vibe-sellers.com/en/">English</a> ·
  <a href="https://docs.vibe-sellers.com/">中文</a>
</p>

<p align="center">
  <a href="https://join.slack.com/t/vibeseller/shared_invite/zt-4fjzkwkqs-L0pM6VS7~_2WsPCxTeLbew"><img alt="Slack" src="https://img.shields.io/badge/Slack-Join-4A154B?logo=slack&logoColor=white" /></a>
  <a href="#community"><img alt="WeChat group" src="https://img.shields.io/badge/WeChat-Scan%20to%20join-07C160?logo=wechat&logoColor=white" /></a>
</p>


<img alt="Vibe Seller demo" src="docs/images/demo_en.gif" width="100%" />

<img width="3200" height="1800" alt="1_combined" src="docs/images/1_combined_en.png" />

<img width="1991" height="1552" alt="2_combined" src="docs/images/2_combined.png" />

🔥 *Tin mới* 🔥

- [Tháng 11/2026] **Cho AI dùng WeCom / Feishu / DingTalk**: nhấp Kết nối, quét mã hoặc ủy quyền, và AI viết tài liệu và bảng tính, gửi tin nhắn và lên lịch sự kiện: [**chi tiết**](https://docs.vibe-sellers.com/en/workplace-cli/)
- [Tháng 11/2026] **Thiết lập MCP**: điều khiển Vibe Seller từ công cụ AI bạn đang dùng — Claude, Codex, WorkBuddy, Qoder: [**chi tiết**](https://docs.vibe-sellers.com/en/mcp/)
- [Tháng 11/2026] **Quảng cáo Amazon qua Ads API**: cùng một tác vụ tối ưu quảng cáo giảm từ 147 phút xuống 11 phút, ít cần can thiệp hơn: [**chi tiết**](https://docs.vibe-sellers.com/en/ads-api/)

---

## Vibe Seller là gì?

Một **nền tảng tự động hóa trình duyệt** local-first. Các agent AI điều khiển
trình duyệt thật của gian hàng bạn
qua CDP (giao thức điều khiển từ xa cấp thấp của Chrome), giống hệt
cách bạn tự nhấp chuột qua các trang. Điều chỉnh quảng cáo, đăng listing, kiểm tra tồn kho, hóa đơn,
hàng trả lại, thiết lập kho, tra cứu logistics — bất cứ việc gì bạn làm được
trên trình duyệt, agent cũng làm được.

Mỗi gian hàng có một agent riêng — **hãy hình dung như thuê một nhân viên
vận hành khác nhau cho mỗi gian hàng**. Agent của gian hàng A chỉ thấy
browser profile của gian hàng A, có bộ nhớ và workspace riêng, không thể
chạm vào agent của các gian hàng khác.

```mermaid
flowchart LR
    U1[Bạn] -.LAN.-> S
    U2[Đồng đội] -.LAN.-> S
    subgraph OfficeHost["Máy văn phòng — Mac hoặc Windows (luôn bật)"]
        S[Vibe Seller server<br/>web UI trên :7777]
        S --> A1[Agent gian hàng A]
        S --> A2[Agent gian hàng B]
        S --> A3[Agent gian hàng C]
        A1 -->|CDP| Z1[Ziniao profile A]
        A2 -->|CDP| Z2[Ziniao profile B]
        A3 -->|CDP| Z3[Chrome thường]
    end
```

Cả hai cách triển khai đều được:

- **Một máy luôn bật** (Mac, Linux hoặc Windows) chạy server
- **Hoặc dùng chính máy tính của bạn**

Bạn và nhóm mở web UI từ bất kỳ thiết bị nào trong cùng mạng LAN.

## Tại sao chọn Vibe Seller?

So với các công cụ tự động hóa hiện có, Vibe Seller được xây dựng xoay quanh
nhu cầu thực tế của nhà bán và khả năng thực tế của các model AI
ngày nay: AI-driven theo thiết kế, tích hợp sẵn Skill,
cách ly theo từng gian hàng, và triển khai hoàn toàn cục bộ. Việc điều khiển
trình duyệt chạy trên [browser-use](https://github.com/browser-use/browser-use)
thay vì nhấp chuột mù qua chụp màn hình — nhanh hơn, và rẻ hơn nhiều về
token so với một agent phải tự mò từng trang từ đầu.

- **Đầy đủ tính năng, không cần dẫn dắt.** Amazon (mọi marketplace),
  Noon và nhiều nền tảng khác đi kèm Skill tích hợp sẵn cho công việc nhà bán
  thực sự làm — xuất báo cáo / sao kê, tạo & cập nhật listing,
  điều chỉnh quảng cáo. Tạo một tác vụ và hệ thống mở trình duyệt của gian hàng đó
  và agent vận hành trực tiếp — thường thành công ngay
  lần đầu, không cần hướng dẫn từng bước.
- **Mọi trình duyệt, điều khiển native.** Các trình duyệt chống phát hiện như
  **Ziniao, Yuehulian, BitBrowser, AdsPower và Wenmai**, và **Chrome thường**,
  đều là backend hạng nhất — chọn theo từng gian hàng. Agent điều khiển
  store profile đã đăng nhập qua CDP — không phải Playwright trên Chrome nguyên bản,
  không phải nhấp theo tọa độ UI — nên rủi ro risk-control thấp và các lần chạy
  ổn định. Tải xuống, thiết lập và cách chọn:
  [Trình duyệt](https://docs.vibe-sellers.com/en/browsers/).
- **Đa LLM theo thiết kế.** Xây trên Claude Code CLI, nên
  mọi nhà cung cấp tương thích Anthropic đều dùng được — **Claude, DeepSeek, Kimi,
  MiniMax, GLM, Qwen**. Chuyển đổi trong Cài đặt, không cần sửa code. Key của bạn,
  hóa đơn của bạn.
- **Không khóa vào SaaS.** Code trên máy bạn, dữ liệu trên ổ đĩa của bạn, không
  cần tài khoản.
- **Có thể kiểm toán.** Mọi bước, mọi prompt, mọi ảnh chụp màn hình đều được ghi lại
  và có thể phát lại.
- **Đa gian hàng từ ngày đầu.** Mỗi gian hàng giữ nền tảng,
  dữ liệu, SOP, tri thức tích lũy riêng. Gian hàng A trên Amazon Mỹ với
  chiến lược listing riêng, gian hàng B trên Noon Ai Cập với SOP
  hoàn toàn khác, gian hàng C trên Shopify DTC — chúng cùng tồn tại không xung đột.
- **Mọi gian hàng đều ghi nhớ.** Hệ thống bộ nhớ tích hợp cho mỗi gian hàng
  bộ nhớ và tri thức riêng: các đường dẫn đã thành công, quy tắc gian hàng, cách
  bạn đã dạy nó. Lần chạy sau đi theo chúng, nên càng ngày càng mượt;
  quy tắc dùng chung cho các gian hàng nằm trong tri thức chung. Tất cả đều là
  markdown thuần trên máy bạn, có thể đọc và chỉnh sửa — xem
  [Tri thức & Skill](https://docs.vibe-sellers.com/en/knowledge/).

## Cài đặt

**🪟 Windows**: tải [VibeSeller-Setup.exe](https://github.com/zpoint/vibe-seller/releases/latest),
nhấp đúp vào nó, và khi xong trình duyệt mặc định của bạn mở
<http://localhost:7777>. Sau đó, nhấp Vibe Seller trong menu Start, hoặc tự vào
địa chỉ đó trong trình duyệt.

**🍎 macOS / 🐧 Linux**: mở terminal, chạy hai dòng này, rồi mở
<http://localhost:7777> trong trình duyệt:

```bash
curl -sSL https://raw.githubusercontent.com/zpoint/vibe-seller/main/install.sh | bash
vibe-seller start
```

Hình ảnh từng bước, nâng cấp và gỡ cài đặt, WSL2 và cài từ source:
[Cài đặt](https://docs.vibe-sellers.com/en/install/).

## Bắt đầu nhanh

Sau khi cài đặt, ba bước để chạy tác vụ đầu tiên; hướng dẫn
có hình minh họa là [Bắt đầu nhanh](https://docs.vibe-sellers.com/en/quickstart/):

1. **Thiết lập AI**: trong **Cài đặt → AI**, nhấp **Thêm model**, chọn một
   nhà cung cấp, dán API key và nhấp **Tạo**. Chưa có key? DeepSeek
   là lựa chọn đầu tiên dễ nhất; cách lấy key từ từng nhà cung cấp:
   [Cấu hình model AI](https://docs.vibe-sellers.com/en/llm-keys/);
2. **Thêm gian hàng**: nhấp **+ Gian hàng mới**. Nếu gian hàng của bạn dùng Ziniao,
   Yuehulian, BitBrowser, AdsPower hoặc Wenmai, chọn trình duyệt đó; nếu không thì chọn Chrome. Dùng Ziniao? Tài khoản chính của nó phải cấp quyền trước; xem
   [Ziniao: Điều kiện tiên quyết](https://docs.vibe-sellers.com/en/ziniao/#prerequisites-developer-mode-and-webdriver-login);
3. **Tạo tác vụ**: chọn gian hàng, nhấp **+ Tác vụ mới**, nói điều bạn
   muốn trong một câu, ví dụ “Xuất báo cáo doanh số 7 ngày qua”, và
   nhấp **Tạo & Chạy**.

## Bạn có thể làm gì với nó

Vibe Seller là một **nền tảng AI agent** — trình duyệt là một trong
các công cụ của nó, không phải công cụ duy nhất. Agent có thể duyệt trang, đọc
email của bạn, gửi tin nhắn nhóm chat (WeCom / DingTalk / Feishu / Slack), ghi vào TickTick / Dida365, cập nhật
Google Docs. Bất cứ việc gì khớp mô hình *quan sát → quyết định → hành động* — dù
có trình duyệt tham gia hay không.

Một vài việc nhà bán thường dùng:

| Tác vụ | Điều gì xảy ra | Ví dụ |
|---|---|---|
| **Điều chỉnh quảng cáo** | Đọc Campaign Manager, tìm chiến dịch chi tiêu thấp/vượt mức, đề xuất thay đổi bid / ngân sách, áp dụng khi bạn duyệt. | [Phân tích ACOS quảng cáo và áp dụng sửa chữa](https://docs.vibe-sellers.com/en/example-ads-acos/) |
| **Kiểm tra listing** | Duyệt toàn bộ catalog của gian hàng, gắn cờ sản phẩm bị suppressed / hết hàng / không hoạt động. | [Kiểm tra listing hàng tuần](https://docs.vibe-sellers.com/en/example-listing-check/) |
| **Hóa đơn & báo cáo** | Thu thập chứng từ thuế, báo cáo kinh doanh, báo cáo quảng cáo; file tải về được lưu trữ lên Google Drive. | [Báo cáo doanh số hàng tháng](https://docs.vibe-sellers.com/en/example-daily-report/) |
| **Xử lý email** | Phân loại tin nhắn người mua, chuyển tiếp tin quan trọng vào nhóm chat, soạn thảo trả lời. | [Tổng hợp email hàng ngày gửi WeCom](https://docs.vibe-sellers.com/en/example-email-wecom/) |
| **Từ công cụ AI khác** | Ra lệnh trong Codex, Claude và tương tự — Vibe Seller lấy dữ liệu từ Seller Central, AI của công cụ đó phân tích. | [Xuất dữ liệu tài chính gian hàng Ziniao bằng Codex](https://docs.vibe-sellers.com/en/example-mcp/) |
| **Đăng listing** | Tạo listing mới từ mẫu — tiêu đề, bullet, ảnh, nội dung A+, biến thể. | |
| **Kiểm tra tồn kho** | Lấy mức tồn kho; SKU sắp hết hàng được đẩy vào nhóm chat tự động. | |
| **Thiết lập kho / inbound** | Tạo inbound shipment, phân bổ SKU sang FBA / FBN, in nhãn thùng. | |
| **Tra cứu logistics** | Theo dõi lô hàng đang vận chuyển, giao hàng freight, thông quan; lô hàng bị gắn cờ tạo thành todo TickTick. | |
| **Bất cứ việc gì bạn thêm** | Viết một Skill (file markdown có các bước) hoặc dạy agent một lần — nó sẽ nhớ lần sau. | |

Một lần chạy điều chỉnh quảng cáo mất ≈ 3–5 phút và tốn khoảng 0,15 USD tiền token LLM
(DeepSeek, tối đa 10 chiến dịch; nhiều chiến dịch hơn tốn hơn). Mỗi ví dụ có
mô tả để sao chép, ảnh chụp cài đặt và kết quả hoàn thành — xem
[Tất cả ví dụ](https://docs.vibe-sellers.com/en/examples/).

## Tài liệu

| | |
|---|---|
| **Bắt đầu** | [Cài đặt](https://docs.vibe-sellers.com/en/install/) · [Bắt đầu nhanh](https://docs.vibe-sellers.com/en/quickstart/) · [Cấu hình model AI](https://docs.vibe-sellers.com/en/llm-keys/) · [Khái niệm cốt lõi](https://docs.vibe-sellers.com/en/concepts/) |
| **Trình duyệt** | [Tổng quan trình duyệt](https://docs.vibe-sellers.com/en/browsers/) · [Trình duyệt gian hàng & trình duyệt phụ](https://docs.vibe-sellers.com/en/store-and-aux-browser/) · [Ziniao: Thiết lập & lỗi thường gặp](https://docs.vibe-sellers.com/en/ziniao/) · [Yuehulian: Hướng dẫn thiết lập](https://docs.vibe-sellers.com/en/yuehulian/) |
| **Tích hợp** | [Tổng quan](https://docs.vibe-sellers.com/en/integrations/) · [Thiết lập MCP](https://docs.vibe-sellers.com/en/mcp/) · [Amazon Ads API](https://docs.vibe-sellers.com/en/ads-api/) · [Email](https://docs.vibe-sellers.com/en/email/) · [Chat bot](https://docs.vibe-sellers.com/en/chat-bots/) · [WeCom / Feishu / DingTalk](https://docs.vibe-sellers.com/en/workplace-cli/) · [TickTick / Dida365](https://docs.vibe-sellers.com/en/ticktick/) · [Google Workspace](https://docs.vibe-sellers.com/en/google-workspace/) |
| **Ví dụ** | [Tất cả ví dụ](https://docs.vibe-sellers.com/en/examples/) · [Tổng hợp email hàng ngày gửi WeCom](https://docs.vibe-sellers.com/en/example-email-wecom/) · [Phân tích ACOS quảng cáo và áp dụng sửa chữa](https://docs.vibe-sellers.com/en/example-ads-acos/) · [Kiểm tra listing hàng tuần](https://docs.vibe-sellers.com/en/example-listing-check/) · [Báo cáo doanh số hàng tháng](https://docs.vibe-sellers.com/en/example-daily-report/) · [Xuất dữ liệu tài chính gian hàng Ziniao bằng Codex](https://docs.vibe-sellers.com/en/example-mcp/) |
| **Hướng dẫn sử dụng** | [Gian hàng & Trình duyệt](https://docs.vibe-sellers.com/en/stores/) · [Tác vụ](https://docs.vibe-sellers.com/en/using-tasks/) · [Lịch trình](https://docs.vibe-sellers.com/en/schedules/) · [Tri thức & Skill](https://docs.vibe-sellers.com/en/knowledge/) |
| **FAQ** | [Chi phí & Chọn model](https://docs.vibe-sellers.com/en/faq-cost/) · [Đăng nhập & Tài khoản](https://docs.vibe-sellers.com/en/faq-login/) · [Triển khai & Dữ liệu](https://docs.vibe-sellers.com/en/faq-data/) · [Tất cả câu hỏi](https://docs.vibe-sellers.com/en/faq/) |
| **Cộng đồng** | [Cộng đồng & Phản hồi](https://docs.vibe-sellers.com/en/community/): nhóm WeChat, Slack, và cách báo lỗi hoặc đề xuất tính năng |
| **Nhà phát triển (tiếng Anh)** | [Hướng dẫn nhà phát triển](https://docs.vibe-sellers.com/en/dev-guide/) · [Kiến trúc tác vụ](https://docs.vibe-sellers.com/en/tasks/) · [Kiến trúc trình duyệt](https://docs.vibe-sellers.com/en/browser/) · [Hệ thống con](https://docs.vibe-sellers.com/en/subsystems/) · [Agent bên ngoài (MCP API)](https://docs.vibe-sellers.com/en/agents/) · [Dịch vụ Windows + WSL2](https://docs.vibe-sellers.com/en/windows-setup/) · [Dịch vụ macOS](https://docs.vibe-sellers.com/en/macos-setup/) |

Kiến trúc nằm trong [`DESIGN.md`](https://github.com/zpoint/vibe-seller/blob/main/DESIGN.md);
ghi chú sâu hơn về hệ thống con nằm trong
[thư mục `docs/`](https://github.com/zpoint/vibe-seller/tree/main/docs).

## Tích hợp

Ngoài trình duyệt, agent có thể gọi trực tiếp các dịch vụ bên ngoài
này — mọi thứ được kết nối trong **Cài đặt → Tích hợp**,
không cần code:

- **MCP** — điều khiển Vibe Seller từ công cụ AI bạn đang dùng — Claude, Codex, WorkBuddy, Qoder, Hermes Agent, Pi: tạo tác vụ, theo dõi, trả lời câu hỏi, duyệt kế hoạch. [Hướng dẫn thiết lập](https://docs.vibe-sellers.com/en/mcp/)
    - Chiều ngược lại: kết nối một dịch vụ MCP bên ngoài như Xiyou Insight vào Vibe Seller, và AI trong tác vụ của bạn dùng trực tiếp công cụ của nó. [Thêm MCP server tùy chỉnh](https://docs.vibe-sellers.com/en/mcp-custom/)
- **Amazon Ads API** — tác vụ quảng cáo Amazon gọi API thay vì nhấp chuột qua seller console; trong thử nghiệm của chúng tôi, cùng một tác vụ quảng cáo giảm từ 147 phút xuống 11. [Thiết lập và so sánh thực đo](https://docs.vibe-sellers.com/en/ads-api/)
- **Email** (IMAP/SMTP) — đọc hộp thư gian hàng đã liên kết, phân loại và tóm tắt, soạn và gửi trả lời (có thể tắt gửi theo từng hộp thư). Hoạt động với 163 / QQ / Gmail và nhiều hơn nữa. [Hướng dẫn thiết lập](https://docs.vibe-sellers.com/en/email/)
- **Bot nhóm chat** (WeCom / DingTalk / Feishu / Slack) — cho AI đăng kết quả, báo cáo và nhắc nhở thẳng vào nhóm; bot WeCom cũng gửi được file. [Hướng dẫn thiết lập](https://docs.vibe-sellers.com/en/chat-bots/)
- **WeCom / Feishu / DingTalk** — với chương trình chính thức của từng nhà cung cấp, AI viết tài liệu và bảng tính, gửi tin nhắn, lên lịch sự kiện và tạo việc cần làm; kết nối bằng quét mã hoặc ủy quyền. [Hướng dẫn thiết lập](https://docs.vibe-sellers.com/en/workplace-cli/)
- **TickTick / Dida365** — tự động tạo việc cần làm (theo dõi, tracking đơn hàng, kiểm tra định kỳ). [Hướng dẫn thiết lập](https://docs.vibe-sellers.com/en/ticktick/)
- **Google Workspace** — với chương trình chính thức của Google, AI đọc và gửi Gmail, chỉnh sửa Sheets và Docs, tải lên Drive và lên lịch sự kiện Calendar; nhấp Kết nối và đăng nhập bằng Google. [Hướng dẫn thiết lập](https://docs.vibe-sellers.com/en/google-workspace/)

Một tác vụ có thể kết hợp trình duyệt + gọi dịch vụ. ví dụ *“Tìm tất cả
SKU bán chậm trên các gian hàng”* → trình duyệt lấy tồn kho →
tạo Google Sheet → đăng tóm tắt vào chat → thả todo "xem lại giá
tuần sau" vào TickTick. Bắt đầu tại
[Tổng quan tích hợp](https://docs.vibe-sellers.com/en/integrations/).

## Nền tảng

Bất kỳ marketplace nào bạn làm việc được trên trình duyệt — Amazon, Noon, Mercado Libre, Qianniu (Taobao /
Tmall), AliExpress, Shopee, TikTok Shop… **Chạy được trên trình duyệt là Vibe Seller làm được.**
Cốt lõi của nó là **một AI agent + trình duyệt của gian hàng (trình duyệt chống phát hiện như Ziniao, Yuehulian, BitBrowser, AdsPower hoặc Wenmai, hoặc Chrome thường) + công cụ tích hợp sẵn**:
agent mở trang quản trị và storefront của gian hàng theo cách bạn làm — nhấp chuột, đọc,
điền form, tải xuống.

Amazon và Noon có nhiều công cụ tích hợp nhất:

- **Amazon** (mọi marketplace): Skill tích hợp cho quảng cáo, báo cáo, listing, FBA inbound,
  hóa đơn và hình ảnh sản phẩm, cộng thêm kết nối [Amazon Ads API](https://docs.vibe-sellers.com/en/ads-api/) để công việc quảng cáo
  đi qua API — nhanh và ổn định hơn;
- **Noon**: Skill tích hợp cho quảng cáo, xuất báo cáo, listing và FBN;
- **Qianniu**: Skill tích hợp cho quảng cáo và listing.

Các nền tảng khác không có Skill riêng, và agent vẫn làm việc trên trang quản trị và storefront
qua trình duyệt của gian hàng. Vài lần chạy đầu có thể cần thử thêm; các đường dẫn
thành công đi vào tri thức của gian hàng đó, nên lần chạy sau đi theo chúng và ổn định dần
sau vài lần. Bạn cũng có thể viết các bước của riêng mình thành Skill và import (xem
[Import Skill có sẵn](https://docs.vibe-sellers.com/en/knowledge/#import-an-existing-skill)), hoặc hoàn thiện nó và
đóng góp cho dự án (xem *Đóng góp* bên dưới).

## Đóng góp

Hoan nghênh PR — dù bạn tự viết code hay để Claude
Code / Cursor / coding agent của bạn làm. Phía Python theo phong cách Google
(ruff bắt buộc); frontend là TypeScript strict + ESLint.
[`CLAUDE.md`](https://github.com/zpoint/vibe-seller/blob/main/CLAUDE.md) là tài liệu quy ước dự án — nó
được viết cho AI agent và đọc cũng mạch lạc như một hướng dẫn đóng góp.

## Giấy phép

[Apache License 2.0](https://github.com/zpoint/vibe-seller/blob/main/LICENSE).

## Cộng đồng

- **Slack** — [tham gia workspace VibeSeller](https://join.slack.com/t/vibeseller/shared_invite/zt-4fjzkwkqs-L0pM6VS7~_2WsPCxTeLbew)
- **WeChat** — quét mã để vào nhóm người dùng:

<img alt="Nhóm người dùng WeChat của Vibe Seller" src="docs/images/wecom_group_qr.png" width="200" />

Gặp vấn đề hoặc có ý tưởng? Xem [Cộng đồng & Phản hồi](https://docs.vibe-sellers.com/en/community/).
