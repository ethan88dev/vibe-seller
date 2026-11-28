---
description: Vibe Seller hỗ trợ những trình duyệt nào và cách chọn. Thiết kế "trình duyệt gian hàng + trình duyệt phụ", và cài đặt Ziniao và Yuehulian, mỗi cái có trang riêng.
---

# Trình duyệt

Vibe Seller điều khiển một **trình duyệt thật** qua CDP (giao thức
điều khiển từ xa cấp thấp của Chrome) — AI thao tác trên trang y hệt như bạn.
Mỗi gian hàng gắn một backend trình duyệt; gian hàng anti-detect (Ziniao /
Yuehulian) cũng tự được cấp một trình duyệt Chrome phụ. Trang này
trình bày những trình duyệt được hỗ trợ và cách chọn. Cách hai
trình duyệt chia việc nằm trong [Trình duyệt gian hàng & Trình duyệt
phụ](store-and-aux-browser.md); việc tải và cài đặt từng trình duyệt
nằm trong hướng dẫn riêng của nó.

## Các trình duyệt được hỗ trợ

Ba backend trình duyệt được hỗ trợ (cộng một Chrome native-Windows chỉ cài đặt
lúc triển khai). Việc tải về và đăng ký tài khoản team đi qua trang của từng
nhà cung cấp:

| Backend | Là gì | Phù hợp cho | Nền tảng | Trang / tải về | Tạo tài khoản team | Hướng dẫn cài đặt |
|---|---|---|---|---|---|---|
| Chrome | Chrome / Chromium của chính hệ thống (khởi chạy bởi Playwright) | Tự chạy một gian hàng; việc trên web công khai | macOS / Linux / WSLg | Có sẵn, không cần cài | — | [Gian hàng & Trình duyệt → Tạo gian hàng](stores.md#creating-a-store) |
| Ziniao | Trình duyệt anti-detect bên thứ ba (chế độ developer / WebDriver, điều khiển qua CDP) | Một team quản lý nhiều tài khoản; kiểm soát rủi ro nghiêm ngặt | Windows / macOS / Linux, cộng WSL | [ziniao.com](https://www.ziniao.com) · [tải về](https://www.ziniao.com/download) | Đăng ký tài khoản doanh nghiệp → BOSS bật developer mode trên [Open Platform](https://open.ziniao.com/docSupport?docId=99) và tick WebDriver login cho sub-account | [Cài đặt Ziniao](ziniao.md) |
| Yuehulian | Trình duyệt anti-detect thương mại điện tử của Trung Quốc | Một team quản lý nhiều tài khoản | Windows / macOS / WSL | [kj.chinafic.com](https://kj.chinafic.com/) · tải client trên trang | Đăng ký tài khoản doanh nghiệp → tạo sub-account và cấp quyền gian hàng trong console (đăng nhập team = tên team + sub-account + mật khẩu) | [Cài đặt Yuehulian](yuehulian.md) |

> Triển khai trên WSL còn có backend thứ tư, `winchrome` (đặt lúc triển khai, không phải
> lựa chọn trong form gian hàng) — xem cuối phần "Backend trình duyệt nào?".

## Gian hàng phải dùng nhân Chrome

Các trình duyệt anti-detect như Ziniao, Yuehulian và Wenmai thường cho bạn chọn nhân trình duyệt theo gian hàng. **Vibe Seller chỉ điều khiển được gian hàng dùng nhân Chrome (Chromium).** Gian hàng trên nhân Firefox, hoặc bất kỳ nhân không-Chrome nào khác, không được hỗ trợ: tác vụ không mở được và báo gian hàng không dùng nhân Chrome.

Trước khi liên kết gian hàng, mở cài đặt của nó trong trình duyệt anti-detect và đặt nhân trình duyệt thành Chrome (một số ứng dụng gọi là Chromium hoặc "nhân Chrome"). Nếu gian hàng đã liên kết, bạn không cần liên kết lại sau khi đổi nhân; chỉ cần chạy lại tác vụ.

## Backend trình duyệt nào?

| | Ziniao (Backend trình duyệt) | Yuehulian (Backend trình duyệt) | Chrome |
|---|---|---|---|
| Là gì | Trình duyệt fingerprint anti-detect bên thứ ba; điều khiển qua CDP bằng chế độ developer (WebDriver) | Trình duyệt anti-detect thương mại điện tử của Trung Quốc; Vibe Seller tự mở và đăng nhập client của nó | Chrome / Chromium của hệ thống, khởi chạy bởi Playwright với profile dành riêng cho gian hàng này |
| Phù hợp cho | Một team quản lý nhiều tài khoản không được chia sẻ fingerprint; kiểm soát rủi ro nghiêm ngặt | Một team quản lý nhiều tài khoản | Tự chạy một gian hàng, không cần phần mềm thêm; việc trên web công khai |
| Bạn cần | Tài khoản doanh nghiệp Ziniao mà BOSS đã bật developer mode | Tài khoản team Yuehulian (team + sub-account + mật khẩu) | Không cần gì thêm; trên máy Linux không màn hình cần display ảo như Xvfb |
| Đăng nhập nằm ở đâu | Trong profile của chính Ziniao — Vibe Seller chỉ mở và điều khiển | Trong client Yuehulian (Vibe Seller tự đăng nhập) | Trong thư mục Chrome profile riêng của gian hàng, giữ lại giữa các tác vụ |
| Nhiều gian hàng cùng lúc | Một máy chỉ kết nối được một tài khoản Ziniao mỗi lúc | Một tài khoản Yuehulian mỗi máy (chặt hơn: không thể thêm được tài khoản thứ hai) | Không có giới hạn đó |
| Nền tảng | Windows / macOS / Linux, cộng WSL; WSL cần launcher `.bat` một dòng (xem [Ziniao: Cài đặt & Lỗi thường gặp](ziniao.md)) | Windows / macOS / WSL | macOS / Linux, cộng WSL (WSLg); chạy dưới Windows service, hãy dùng native Windows Chrome thay thế (đoạn tiếp) |

Ziniao là trình duyệt anti-detect bên thứ ba; Vibe Seller điều khiển nó qua CDP
bằng chế độ developer (WebDriver). Fingerprint được cách ly giữa
các tài khoản Ziniao, phù hợp với gian hàng trên các marketplace có kiểm soát
rủi ro nghiêm ngặt. Cần bật gì và xử lý lỗi thế nào: [Ziniao: Cài đặt & Lỗi
thường gặp](ziniao.md).

Yuehulian là trình duyệt anti-detect giống Ziniao. Vibe Seller tự mở và
đăng nhập client của nó, trên **Windows và macOS, cộng WSL**; một máy giữ một
tài khoản Yuehulian duy nhất và tự đăng nhập lại khi phiên hết hạn. Tải về, tạo
tài khoản team, liên kết và xử lý lỗi: [Yuehulian: Hướng dẫn cài đặt](yuehulian.md).

Backend Chrome nhờ Playwright khởi chạy một profile dành riêng cho
gian hàng — không cần phần mềm thêm, và không phải đưa mật khẩu trình duyệt
anti-detect cho hệ thống; trên máy Linux không màn hình bạn cần display ảo như
Xvfb.

**Triển khai trên WSL có backend thứ tư, `winchrome`.** Vibe Seller chạy như
systemd service bên trong WSL2 không hiện được cửa sổ Chrome trên màn hình, nên nó có thể
điều khiển **native Windows Chrome** thay thế — khởi chạy qua Task Scheduler,
cửa sổ hiển thị, để người dùng hoàn tất đăng nhập. Nó không phải lựa chọn trong
form gian hàng; bạn cài đặt lúc triển khai. Xem phần "Tự động hóa trình duyệt —
native Windows Chrome (backend `winchrome`)" trong [hướng dẫn cài đặt
Windows](windows-setup.md).

## Tác vụ không mở được gian hàng: tra cứu nhanh lỗi

Tác vụ mở trình duyệt của gian hàng trước tiên. Khi thất bại, tác vụ kết thúc
với banner đỏ nêu lý do (AI nhận cùng thông điệp và bị
dừng — nó không tự thử lại). Đối chiếu nội dung banner:

<details markdown="1" id="error-login-required"><summary><b>"Trình duyệt client đã bị đăng xuất"</b></summary>

Client trình duyệt nơi gian hàng nằm (Ziniao, Yuehulian và tương tự)
đã bị đăng xuất, và không có thông tin đăng nhập đã lưu để tự đăng nhập lại.
Mở client đó trên máy này, đăng nhập một lần, rồi
chạy lại tác vụ.

</details>

<details markdown="1" id="error-client-not-running"><summary><b>"Client trình duyệt không chạy"</b></summary>

Client trình duyệt nơi gian hàng nằm chưa mở, hoặc vẫn đang khởi động.
Mở nó và chạy lại tác vụ; nếu vẫn tiếp tục, khởi động lại client.

</details>

<details markdown="1" id="error-account-mismatch"><summary><b>"Client đang đăng nhập tài khoản khác với tài khoản đã lưu"</b></summary>

Client đang đăng nhập tài khoản khác với tài khoản đã lưu khi
liên kết gian hàng (có thể đồng nghiệp đã đổi tài khoản). Đăng xuất
trong client và đăng nhập lại tài khoản dùng lúc liên kết; hoặc
xóa gian hàng ở đây và liên kết lại dưới tài khoản hiện tại.

</details>

<details markdown="1" id="error-api-not-enabled"><summary><b>"Local API của client đang tắt"</b></summary>

Các client này có "local API" cho tự động hóa, thường tắt
theo mặc định. Bật nó trong cài đặt client (tìm API /
automation / local API), rồi chạy lại tác vụ.

</details>

<details markdown="1" id="error-plan-required"><summary><b>"Local API của client cần gói trả phí"</b></summary>

Local API của trình duyệt này là tính năng trả phí mà gói hiện tại của tài khoản
không bao gồm. Nâng cấp tài khoản trên trang của nhà cung cấp (hoặc chọn
gói có quyền API), rồi chạy lại tác vụ.

</details>

<details markdown="1" id="error-store-unavailable"><summary><b>"Client đã mở gian hàng này nhưng báo không dùng được"</b></summary>

Gian hàng tồn tại trong client nhưng không mở được — ví dụ không
có thiết bị nào gắn với nó, hoặc nó hết hạn hoặc bị vô hiệu. Banner trích
nguyên văn thông báo của client; mở client, tìm gian hàng, khắc phục điều nó
yêu cầu và chạy lại.

</details>

<details markdown="1" id="error-store-not-found"><summary><b>"Không tìm thấy gian hàng trong client trình duyệt"</b></summary>

Gian hàng đã liên kết ở đây không còn tồn tại trong client (đã xóa, hoặc
tài khoản đang đăng nhập không thấy). Kiểm tra nó còn đó và hiển thị;
nếu không, xóa gian hàng trong Vibe Seller và liên kết lại.

</details>

## Hướng dẫn cài đặt theo trình duyệt

- [Ziniao: Cài đặt & Lỗi thường gặp](ziniao.md) — bật developer mode,
  liên kết, lỗi, launcher WSL, lưu trữ thông tin đăng nhập.
- [Yuehulian: Hướng dẫn cài đặt](yuehulian.md) — tải về, tạo tài khoản
  team, liên kết, một tài khoản mỗi máy, tự đăng nhập, Windows và
  macOS cộng WSL.
- Chrome — không cần cài đặt thêm; chọn "Chrome" làm backend khi tạo
  gian hàng, xem [Gian hàng & Trình duyệt → Tạo gian hàng](stores.md#creating-a-store).
