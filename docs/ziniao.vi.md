---
description: Ziniao với Vibe Seller trong một trang — điều kiện tiên quyết developer mode và WebDriver, cần điền gì khi liên kết gian hàng, hai lỗi thường gặp, launcher WSL, và thông tin đăng nhập được lưu ở đâu.
---

# Ziniao: Cài đặt & Lỗi thường gặp

Ziniao là trình duyệt anti-detect bên thứ ba; Vibe Seller điều khiển nó qua CDP bằng chế độ developer (WebDriver), và fingerprint trình duyệt được cách ly giữa các tài khoản Ziniao — lựa chọn đúng cho gian hàng trên các marketplace có kiểm soát rủi ro nghiêm ngặt. Trước gian hàng Ziniao đầu tiên, tài khoản BOSS (admin) phải làm hai cài đặt một lần phía Ziniao.

Tác vụ của gian hàng Ziniao cũng được cấp một trình duyệt Chrome phụ cho các trang logistics và nước ngoài mà Ziniao không mở được — xem [Hai trình duyệt phối hợp](store-and-aux-browser.md).

Nếu bạn không dùng Ziniao, bỏ qua trang này. Vibe Seller hỗ trợ các trình duyệt khác nữa; xem [Trình duyệt](browsers.md).

**Cách dùng trang này:**

- **Kết nối Ziniao lần đầu**: đọc [Điều kiện tiên quyết](#prerequisites-developer-mode-and-webdriver-login) và nhờ tài khoản chính cấp hai quyền; rồi đọc [Cần điền gì](#what-you-fill-in-when-binding-a-store) và [Chọn tài khoản Ziniao sẽ mở lại Ziniao](#picking-a-ziniao-account-reopens-ziniao), và bắt đầu tạo gian hàng.
- **Lỗi khi liên kết**: tìm mục khớp với thông báo — ["无权限通过 webdriver 登录"](#无权限通过-webdriver-登录-when-binding-a-store) hoặc ["检测到您在新终端登录"](#检测到您在新终端登录-when-binding-a-store).
- **Vibe Seller chạy trong WSL**: đọc thêm [đưa Ziniao vào developer mode (ziniao_webdriver.bat)](#windows-wsl-getting-ziniao-into-developer-mode-ziniao_webdriverbat).
- Phần còn lại (thư mục cài đặt, thông tin đăng nhập lưu ở đâu) là chi tiết; đọc khi cần.

## Điều kiện tiên quyết: developer mode và WebDriver login {#prerequisites-developer-mode-and-webdriver-login}

Tài khoản BOSS (admin) phải làm hai việc một lần trước khi sub-account có thể liên kết gian hàng:

1. **Bật developer mode cho công ty trên [Ziniao Open Platform](https://open.ziniao.com/docSupport?docId=99)**. Không có nó, Ziniao từ chối đăng nhập với `statusCode: -10003` — lỗi riêng của Ziniao cho "developer mode chưa được bật cho công ty này".
2. **Tick tùy chọn WebDriver-login cho sub-account** sẽ đăng nhập qua WebDriver. Không có nó, liên kết gian hàng hiện "无权限通过 webdriver 登录" — xem ["无权限通过 webdriver 登录"](#无权限通过-webdriver-登录-when-binding-a-store) bên dưới.

Tại sao cần developer mode: Ziniao tại một thời điểm chỉ chạy đúng một chế độ:

- **Normal mode** — thứ bạn có khi nhấp đúp biểu tượng Ziniao. Chỉ UI, thiết kế cho công việc thủ công hàng ngày. Không điều khiển từ xa.
- **Developer mode (WebDriver)** — cùng bản cài Ziniao, khởi chạy với cờ bổ sung để nó expose HTTP API trên `127.0.0.1:16851`. Đây là chế độ duy nhất Vibe Seller (hoặc công cụ bên ngoài nào) điều khiển được.

Hai chế độ dùng chung một tiến trình Ziniao, nên không chạy cạnh nhau được. Chuyển đổi đòi hỏi khởi động lại Ziniao:

- **Windows / macOS**: Vibe Seller tự lo việc chuyển. Khi tác vụ lần đầu dùng trình duyệt của gian hàng Ziniao, và khi cài đặt gian hàng tải danh sách gian hàng, nếu Ziniao không phản hồi ở developer mode (đã đóng, mở tay ở normal mode, hoặc còn sót sau crash) nó đóng mọi tiến trình Ziniao và khởi chạy lại với `--run_type=web_driver` — không hỏi. Vậy cửa sổ Ziniao bạn tự mở sẽ bị đóng và mở lại — nhưng chỉ khi đó: tác vụ không bao giờ mở trình duyệt thì nó để yên. Nó chờ tối đa 2 phút để Ziniao phản hồi, và nếu không, đóng nó và thử thêm một lần nữa.
- **WSL**: WSL không khởi động lại được ứng dụng phía Windows qua ranh giới VM, nên phía Windows chạy một launcher `.bat` một dòng thực hiện kill + khởi chạy lại (nhấp đúp nó một lần). Các bước nằm trong [WSL: đưa Ziniao vào developer mode](#windows-wsl-getting-ziniao-into-developer-mode-ziniao_webdriverbat) bên dưới.

## Cần điền gì khi liên kết gian hàng {#what-you-fill-in-when-binding-a-store}

Thêm tài khoản Ziniao bằng nút "+" trong form tạo gian hàng (backend "Ziniao") — ba trường:

| Trường | Là gì |
|---|---|
| Company | Mã định danh công ty doanh nghiệp Ziniao của bạn |
| Username | Username sub-account dưới công ty đó — console của Ziniao gọi là "enterprise username" |
| Password | Mật khẩu của sub-account đó |

Cùng thông tin đăng nhập bạn dùng để vào Ziniao — Vibe Seller chuyển chúng cho HTTP API của developer mode để liệt kê browser profile và khởi động phiên.

Tại sao cần mật khẩu: xác thực developer mode là tài khoản-và-mật khẩu thuần — phía Ziniao hiện không có luồng OAuth / token. Nếu điều đó là không chấp nhận được, hãy dùng Chrome thuần thay thế (form tạo gian hàng, backend "Chrome").

## Chọn tài khoản Ziniao sẽ mở lại Ziniao {#picking-a-ziniao-account-reopens-ziniao}

Khi bạn tạo hoặc sửa gian hàng, chọn tài khoản Ziniao (hoặc nhấp **Làm mới**) sẽ tải danh sách gian hàng của tài khoản đó. Nếu lúc đó Ziniao không chạy ở developer mode (đã đóng, hoặc đang ở normal mode vì bạn dùng tay), Vibe Seller trước tiên đóng Ziniao và mở lại ở developer mode, không hỏi.

!!! warning "Các cửa sổ Ziniao bạn mở tay sẽ bị đóng"
    Cửa sổ gian hàng bạn mở tay trong Ziniao sẽ đóng theo nó, và việc chưa lưu trong đó sẽ mất. Hãy lưu và hoàn tất việc đang làm trong Ziniao trước khi liên kết gian hàng.

Việc mở lại thường mất từ vài giây đến vài phút; trang hiện nó đã chờ bao lâu, và danh sách gian hàng xuất hiện khi Ziniao sẵn sàng. Ziniao đã chạy ở developer mode sẽ không bị khởi động lại. Trên WSL, Vibe Seller không bao giờ tự đóng Ziniao; hãy làm theo [các bước launcher](#windows-wsl-getting-ziniao-into-developer-mode-ziniao_webdriverbat) thay thế.

## Lỗi "无权限通过 webdriver 登录" khi liên kết gian hàng {#无权限通过-webdriver-登录-when-binding-a-store}

Tài khoản BOSS (admin) chưa bật WebDriver login cho sub-account của bạn. Làm theo [hướng dẫn chính thức của Ziniao](https://open.ziniao.com/docSupport?docId=99#%E7%AC%AC%E4%B8%80%E6%AD%A5%EF%BC%9A%E7%99%BB%E5%BD%95%E5%BC%80%E6%94%BE%E5%B9%B3%E5%8F%B0%E6%8E%A7%E5%88%B6%E5%8F%B00) và tick tùy chọn WebDriver-login trong console Open Platform:

![Ziniao Open Platform — bật WebDriver login](images/ziniao_webdriver_login.png)

Tài khoản admin (BOSS) phải làm việc này một lần. Sau khi lưu, sub-account của bạn có thể đăng nhập qua WebDriver và Vibe Seller sẽ liên kết gian hàng ở lần làm mới tiếp theo.

Trong ứng dụng nó hiện dưới dạng thông báo của chính Ziniao (ví dụ "无权限通过webdriver登录"), hoặc khi Ziniao không đưa thông báo, "WebDriver is not enabled for this account." theo sau bởi "The BOSS account must enable WebDriver in the developer console." Bên dưới, **How to fix this** mở mục này, và nút **How to enable WebDriver** mở hướng dẫn của Ziniao ở trên.

## Lỗi "检测到您在新终端登录" khi liên kết gian hàng {#检测到您在新终端登录-when-binding-a-store}

Kiểm tra thiết bị mới của Ziniao: tài khoản này đăng nhập trên máy tính này lần đầu, và
Ziniao muốn một phê duyệt thủ công trước. Làm như sau:

1. **Thoát Ziniao**: nhấp chuột phải biểu tượng Ziniao trên taskbar (menu bar / Dock trên Mac) và thoát;
2. **Tự mở Ziniao** bằng cách nhấp đúp — cái đó khởi động Ziniao bạn dùng tay, không phải
   cái Vibe Seller khởi chạy;
3. **Đăng nhập cùng tài khoản bằng tay**: Ziniao nói đây là thiết bị mới — gửi yêu cầu phê duyệt
   nó đề xuất;
4. **Nhờ tài khoản admin (BOSS) phê duyệt** thiết bị trong hậu đài Ziniao;
5. **Khi đăng nhập đã được**, quay lại Vibe Seller và nhấp **Làm mới**.

Từ đó Ziniao tin tưởng máy tính này và thông báo không quay lại nữa.

## WSL: đưa Ziniao vào developer mode (ziniao_webdriver.bat) {#windows-wsl-getting-ziniao-into-developer-mode-ziniao_webdriverbat}

Ziniao được cài phía Windows trong khi Vibe Seller chạy bên trong WSL, và WSL không khởi động lại được ứng dụng Windows qua ranh giới VM — nên một launcher làm việc đó trên Windows:

1. Khi bạn chọn tài khoản Ziniao, một banner "**Ziniao is not running or not in WebDriver mode.**" xuất hiện — nhấp "**Download ziniao_webdriver.bat**" bên trong nó.
2. Nhấp đúp nó trên Windows.
3. Quay lại WSL, nhấn "**Refresh**" trên trang Ziniao trong Vibe Seller — các tài khoản của bạn tự hiện, không cần điền trường thủ công. Các bước trên màn hình ghi "Steps: 1) Download the .bat file below 2) Double-click it on Windows 3) Wait until it shows "ready" 4) Click Refresh".

![Tải ziniao_webdriver.bat](images/setup_store_wsl_en.png)

Nếu tác vụ bắt đầu trước khi Ziniao sẵn sàng, lỗi ghi "Ziniao is not running. Please download and run ziniao_webdriver.bat on Windows, then retry." Khi Ziniao đang mở nhưng ở normal mode, Vibe Seller đóng nó giúp bạn — nhưng WSL không mở lại được, nên hãy nhấp đúp `.bat` thêm lần nữa. Triển khai Windows + WSL2 đầy đủ, kể cả backend này, nằm trong [hướng dẫn cài đặt Windows](windows-setup.md).

## Thư mục cài nào cũng được (Windows)

Trên Windows, Vibe Seller cần đường dẫn đầy đủ của `ziniao.exe` để khởi chạy nó với cờ. Mặc định `C:\Program Files\ziniao` dùng được, và bất cứ nơi nào khác bạn cài cũng vậy — `D:\紫鸟\ziniao`, thư mục có dấu cách hoặc ký tự tiếng Trung, ổ khác. Thứ tự tra cứu:

1. đường dẫn cài đặt của tiến trình Ziniao còn sống ngay trước khi khởi chạy (ghi lại trước khi việc tự khởi động lại đóng nó);
2. các mục registry App Paths / Uninstall (`InstallLocation`, `DisplayIcon`, …);
3. shortcut trên Desktop và Start Menu trỏ tới đâu (shortcut của Ziniao trỏ tới nơi bạn cài nó);
4. các thư mục thông thường trên mọi ổ cố định (`X:\Program Files\ziniao`, `X:\Program Files (x86)\ziniao`, `X:\ziniao`, …).

Mọi kết quả đều được kiểm tra thật sự là `ziniao.exe` — trình gỡ cài không bao giờ bị nhầm thành client. Nếu không gì khớp, lỗi liệt kê mọi nơi đã tìm; **hãy mở Ziniao một lần bằng tay từ shortcut và thử lại** (lần khởi động sau sẽ ghi lại vị trí nó), hoặc cài lại vào thư mục mặc định.

## Thông tin đăng nhập được lưu ở đâu

Mọi thứ nằm trong `~/.vibe-seller/data/vibe_seller.db` (SQLite cục bộ). Không gì được tải lên, và không đường telemetry nào mang thông tin đăng nhập ra ngoài.

- **Mật khẩu** được mã hóa khi lưu với key dẫn xuất từ bản cài cục bộ của bạn — chỉ giải mã trong bộ nhớ khi Vibe Seller gọi HTTP API của Ziniao. Trường này là ô mật khẩu không bao giờ echo trả lại, và các endpoint thường không bao giờ trả nó ra: cách duy nhất khôi phục là admin nhấp "Hiện / Sao chép" trong **Sửa tài khoản Ziniao**; người dùng thường không có quyền đó và agent bên ngoài cầm API key bị từ chối.
- **Company** và **username** là chuỗi thuần — định danh, không phải bí mật (giống dạng địa chỉ email).
- Nếu bạn thấy "The stored password can't be decrypted on this machine…" (ví dụ sau khi database được sao chép sang bản cài khác), nhấp "**Sửa tài khoản Ziniao**" và gõ lại mật khẩu.

Người đóng góp tò mò về chi tiết cài đặt mã hóa có thể xem [hướng dẫn developer](dev-guide.md).
