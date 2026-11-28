---
description: Cho AI dùng WeCom / Feishu / DingTalk — nhấp Kết nối trong Vibe Seller, đăng nhập bằng QR code hoặc link, và AI có thể viết docs và sheets, gửi tin nhắn, đặt lịch và tạo to-do. Nó dùng chương trình và skill chính thức của từng hãng; không cần Node.js, không cần terminal.
---

# WeCom / Feishu / DingTalk

Khi đã kết nối, AI có thể làm việc trong WeCom (企业微信), Feishu / Lark (飞书)
và DingTalk (钉钉) thay bạn: viết docs và sheets, gửi tin nhắn,
đặt lịch, tạo to-do. Ví dụ, nó có thể đưa số liệu
doanh số của gian hàng vào tài liệu WeCom và gửi bạn link.

AI dùng chương trình dòng lệnh **chính thức** và skill chính thức của từng nền tảng.
Vibe Seller tải về, đăng nhập và cập nhật chúng mỗi
ngày: **không cần Node.js, không cần terminal**. Hỗ trợ Windows, macOS và Linux.

| Nền tảng | Chương trình chính thức | AI làm được gì (trích) | Cài đặt |
|---|---|---|---|
| WeCom (企业微信) | `wecom-cli` ([WecomTeam/wecom-cli](https://github.com/WecomTeam/wecom-cli)) | Docs, sheets, smart sheet, mail, calendar, meeting, to-do, drive, danh bạ; tin nhắn cho người đã quét, hoặc các chat bot từng trò chuyện gần đây | [WeCom](workplace-cli-wecom.md) |
| Feishu / Lark (飞书) | `lark-cli` ([larksuite/cli](https://github.com/larksuite/cli)) | Tin nhắn và chat, docs, sheets, Base, drive, wiki, calendar, meeting và biên bản, task, mail, phê duyệt, danh bạ | [Feishu](workplace-cli-feishu.md) |
| DingTalk (钉钉) | `dws` ([DingTalk-Real-AI/dingtalk-workspace-cli](https://github.com/DingTalk-Real-AI/dingtalk-workspace-cli)) | Tin nhắn trực tiếp, nhóm và robot, AI table, docs, drive, wiki, calendar, to-do, mail, biên bản, danh bạ, DING | [DingTalk](workplace-cli-dingtalk.md) |

So với [chat bot](chat-bots.md): chat bot chỉ đẩy
tin nhắn vào nhóm; còn đây là kết nối cả bộ office, đọc và
ghi. Bạn dùng được cả hai.

## Xem nó hoạt động

Trong gian hàng demo, tạo tác vụ: "Kiểm tra số lượng bán và doanh thu
theo SKU của gian hàng 7 ngày qua, đưa vào bảng trong tài liệu WeCom
mới, và gửi tôi link qua WeCom." AI đọc hậu đài của
gian hàng, tạo tài liệu WeCom và gửi link tới
WeCom của bạn (hậu đài giả với dữ liệu demo; đã tua nhanh lúc chờ):

![Demo: AI đọc doanh số gian hàng, viết tài liệu WeCom và gửi cho bạn (đã tua nhanh)](images/workplace_demo_en.gif)

Mở link AI gửi bạn trong WeCom, và đây là tài liệu nó tạo:

![Tài liệu AI tạo, mở trong WeCom: tổng quan, bảng theo SKU và các điểm chính (dữ liệu demo, tiếng Trung)](images/workplace_demo_doc.png)

## Kết nối

Chỉ **admin** Vibe Seller được kết nối, đăng nhập lại và tắt.

1. Mở **Cài đặt → Tích hợp**, tìm **WeCom / Feishu / DingTalk** và nhấp **Kết nối** trên hàng của nền tảng:

    ![Trước khi kết nối: một hàng mỗi nền tảng, mỗi hàng một nút Kết nối](images/workplace_card_off_en.png)

2. Vibe Seller tải chương trình chính thức mới nhất của nền tảng
   (4–25 MB), kiểm tra file đầy đủ và chạy được trên máy này,
   rồi hiện các bước đăng nhập trên hàng đó. Mỗi nền tảng đăng nhập
   khác nhau; làm theo trang của nó:
    - **WeCom**: quét bằng app WeCom và tạo smart bot. Xem
      [WeCom](workplace-cli-wecom.md).
    - **Feishu**: hai bước — tạo app Feishu (một lần), rồi
      ủy quyền bằng tài khoản Feishu của bạn. Xem
      [Feishu](workplace-cli-feishu.md).
    - **DingTalk**: mở link, chọn tổ chức của bạn và ủy quyền.
      Lần đầu, admin của tổ chức DingTalk phải
      cho phép trong console DingTalk. Xem
      [DingTalk](workplace-cli-dingtalk.md).
3. Khi đã đăng nhập, hàng hiện "Đã đăng nhập. Đang hoàn tất cài đặt…",
   rồi "AI có thể dùng" vài giây sau. Xong:

    ![Đã kết nối: tài khoản đã đăng nhập và "AI có thể dùng", với Đăng nhập lại và Tắt (tài khoản đã làm mờ)](images/workplace_card_on_en.png)

Bạn có thể đóng trang trong lúc đăng nhập — Vibe Seller hoàn tất cài đặt
khi việc đăng nhập xong.

## Danh tính của ai

- Mỗi nền tảng được kết nối **một lần** trên Vibe Seller này, và mọi
  tác vụ của đồng đội dùng kết nối đó: Feishu và DingTalk dùng
  tài khoản đã ủy quyền; WeCom dùng bot tạo khi quét,
  hành động thay mặt người quét.
- Ai quét hay ủy quyền thì tài khoản đó là cái Vibe Seller này dùng.
  **Hãy dùng tài khoản công việc riêng**, không phải tài khoản cá nhân của chủ.
- Đăng nhập chỉ được lưu trong thư mục dữ liệu riêng của Vibe Seller; nó
  không bao giờ đọc hay thay đổi bản sao bạn tự cài trên máy này.

## AI nhắn được cho ai {#who-the-ai-can-message}

Các nền tảng khác nhau. Đây là những gì chúng tôi thấy khi thử:

| Nền tảng | Tin nhắn gửi dưới danh | Nhắn trực tiếp được cho ai |
|---|---|---|
| WeCom | Bot tạo khi quét | Người đã quét, và người cùng nhóm đã trò chuyện với bot gần đây. Để AI nhắn một đồng nghiệp, nhờ họ gửi bot một tin nhắn trước; để đăng vào nhóm, thêm bot vào và @-mention nó một lần |
| Feishu | Tài khoản đã ủy quyền, hoặc app Feishu (bot) | Nhắn ai đó dưới danh bạn cần quyền "gửi tin nhắn như user" của app; không có nó, tin nhắn đi dưới danh app, vào chat của app với bạn |
| DingTalk | Tài khoản đã ủy quyền | Người tìm thấy trong danh bạ tổ chức DingTalk của bạn (theo tên); người ngoài, không có trong danh bạ, không nhắn được |

## Chỉ bật những gì bạn cần

Ba nền tảng độc lập: kết nối một, hai hoặc cả ba. AI
chỉ thấy nền tảng **đã bật**; với nền tảng chưa kết nối hoặc
đã tắt, AI không biết cách dùng cũng không tìm thấy chương trình của nó.

## Cập nhật, đăng nhập lại, tắt

- **Cập nhật**: không cần làm gì. Vibe Seller kiểm tra
  phiên bản chính thức mới nhất mỗi ngày một lần, tải về, và cập nhật skill chính thức
  AI dùng theo nó. Tác vụ đang chạy giữ phiên bản cũ; tác vụ
  mới dùng phiên bản mới. Nếu tải thất bại, phiên bản hiện tại giữ nguyên
  và nó thử lại ngày hôm sau. Nền tảng chưa từng kết nối
  không bao giờ được tải.
- **Đăng nhập lại**: đổi tài khoản, hoặc ủy quyền lại sau khi
  đăng nhập hết hạn. Chỉ nền tảng đang bật mới hiện nó.
- **Tắt**: AI ngừng dùng nền tảng ngay lập tức. Chương trình
  và đăng nhập được giữ lại, nên **Kết nối** sau đó hoạt động mà không cần đăng
  nhập lại. Tắt không xóa gì trên nền tảng.

## Quy tắc AI tuân theo

Vibe Seller thêm vài quy tắc vào skill chính thức của mỗi nền tảng; chúng
thắng văn bản chính thức:

- AI không bao giờ tự đăng nhập, đăng xuất hay cập nhật các chương trình này,
  và không bao giờ cài skill khác;
- Nếu đăng nhập thiếu hoặc hết hạn, AI dừng và bảo bạn
  nhờ admin nhấp **Đăng nhập lại** trong Cài đặt;
- Nếu thiếu quyền (đăng nhập lại không giúp), AI
  dừng và nêu quyền nào, để admin của
  nền tảng đó cấp;
- AI chỉ gửi tin nhắn hay mail, mời người, hoặc thay đổi hay xóa
  tài liệu khi tác vụ yêu cầu.

## FAQ

<details markdown="1"><summary><b>Chat bot khác kết nối WeCom / Feishu / DingTalk thế nào?</b></summary>

|  | Chat bot | Kết nối WeCom / Feishu / DingTalk |
|---|---|---|
| Cách cài đặt | Dán webhook URL của bot nhóm — không đăng nhập, không ủy quyền | Admin quét QR code hoặc mở link và ủy quyền một lần |
| AI làm được gì | Chỉ đăng tin nhắn vào đúng nhóm bot ở trong (bot WeCom cũng gửi được file) | Làm việc đầy đủ trong quyền của tài khoản đã ủy quyền: đọc ghi docs, sheets, calendar, to-do và mail, và gửi tin nhắn |
| Đọc được gì không? | Không, chỉ đăng | Có — những gì tài khoản đã ủy quyền thấy được |
| Phù hợp cho | Đẩy kết quả tác vụ, báo cáo ngày và nhắc nhở vào nhóm cố định | Để AI thực sự làm việc trên nền tảng: viết docs, dọn sheets, đặt lịch, nhắn người |

Nhắn trực tiếp được cho ai: xem [AI nhắn được cho ai](#who-the-ai-can-message). Bạn dùng được cả hai: ví dụ AI viết tài liệu trong WeCom, rồi chat bot đăng link của nó vào nhóm vận hành.
</details>

<details markdown="1" id="download-failed"><summary><b>Tải về thất bại?</b></summary>

Trang Cài đặt nói cần làm gì tiếp; mở **Chi tiết** để xem tại sao
từng địa chỉ thất bại. Vibe Seller thử địa chỉ chính thức trước,
rồi mirror ở Trung Quốc, và chọn proxy hay kết nối trực tiếp nào
hoạt động. Các địa chỉ mỗi nền tảng dùng:

| Nền tảng | Phiên bản và chương trình | Skill chính thức |
|---|---|---|
| WeCom | `registry.npmjs.org`, mirror `registry.npmmirror.com` | Chỉ GitHub (`codeload.github.com`), không mirror |
| Feishu | Phiên bản: `registry.npmjs.org`, mirror `registry.npmmirror.com`; chương trình: `github.com`, mirror `registry.npmmirror.com` | GitHub (`codeload.github.com`), rồi `open.feishu.cn` của chính Feishu |
| DingTalk | Phiên bản: `registry.npmjs.org`, rồi `api.github.com`, `gitee.com`; chương trình: `github.com`, mirror `gitee.com` | `github.com`, mirror `gitee.com` |

Đảm bảo máy này chạm được ít nhất một địa chỉ trong mỗi ô,
rồi thử lại.
</details>

<details markdown="1"><summary><b>Tôi đã cài và đăng nhập chương trình chính thức trên máy. Có cần đăng nhập lại không?</b></summary>

Có. Vibe Seller dùng bản tải riêng với đăng nhập riêng, tách biệt
với của bạn. Như vậy, việc chuyển tổ chức trên tài khoản cá nhân
không đổi thứ tác vụ của team đang dùng.
</details>
