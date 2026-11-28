---
description: Đăng nhập và tài khoản — cài đặt hoặc khôi phục mật khẩu đăng nhập, và tại sao không có lệnh vibe-seller trên Windows.
---

# Đăng nhập & Tài khoản

## Cài đặt hoặc khôi phục mật khẩu đăng nhập thế nào?

**Mặc định không có đăng nhập.** Cài mới mở thẳng vào giao diện chính. Để bắt người dùng
đăng nhập trước, cài trong **Cài đặt → Tài khoản**:

![Cài đặt → Tài khoản: công tắc Require Login, Đổi mật khẩu, và Edit trong danh sách người dùng](images/settings_account_login_en.png)

1. **Đổi mật khẩu trước**: gõ mật khẩu mới dưới **Đổi mật khẩu** và nhấp **Đổi
   mật khẩu**. Khi đăng nhập còn tắt, bạn không cần mật khẩu cũ;
2. **Rồi bật Yêu cầu đăng nhập**: từ giờ web app hỏi đăng nhập; username là
   cái dưới **Hồ sơ của tôi**;
3. **Tài khoản cho đồng nghiệp**: **+ Người dùng mới** trong danh sách **Người dùng**. Nếu đồng nghiệp quên
   mật khẩu, admin nhấp **Edit** trên hàng đó, gõ mật khẩu mới và lưu.

Tài khoản mặc định là `admin` / `admin`, chỉ có hiệu lực đến khi mật khẩu lần đầu bị đổi; sau
đó mật khẩu cũ ngừng hoạt động và không tra lại được.

**Bị khóa ngoài và quên mật khẩu?** Khôi phục từ terminal trên máy chạy Vibe
Seller:

```bash
vibe-seller reset-auth status
vibe-seller reset-auth password
vibe-seller reset-auth disable
```

- `status`: đăng nhập có đang bật không, tài khoản nào đăng nhập được, mặc định còn dùng được không;
- `password`: reset mật khẩu admin mặc định — nó hỏi mật khẩu mới;
- `disable`: khẩn cấp — tắt trang đăng nhập, vào được, rồi sửa mật khẩu trong **Cài đặt → Tài khoản**.

Thay đổi áp dụng ngay — không cần restart, tác vụ đang chạy không bị ảnh hưởng. Tài khoản khác: thêm
`--user <name>`. Khi trang đăng nhập tắt, bất cứ ai mở được địa chỉ đều vào; ổn trong
mạng riêng của bạn, đừng bao giờ expose ra internet. Bật lại **Yêu cầu đăng nhập** trong **Cài đặt → Tài khoản**
sau đó, hoặc chạy `vibe-seller reset-auth enable`.

Cài từ source (clone và chạy từ repo) không có lệnh `vibe-seller`; dùng
`scripts/reset_auth.sh` (`scripts\reset_auth.bat` trên Windows) với cùng tham số.

!!! note "Đổi mật khẩu không đăng xuất ai"
    Trình duyệt đã đăng nhập vẫn ở trong, tối đa 24 giờ. Để ép mọi người quay lại
    trang đăng nhập: dừng server, xóa `~/.vibe-seller/data/jwt_secret`, khởi động lại. File đó
    cũng mã hóa credential Ziniao, hộp thư và Ads API bạn đã lưu, nên tất cả sẽ cần
    nhập lại; để khóa một người, chỉ cần đổi mật khẩu của họ.

## Tại sao không có lệnh vibe-seller trên Windows?

Vì bộ cài native không đưa nó vào PATH — và trên Windows **bạn không cần nó**: tray quản lý server (chuột phải icon → Restart server / Quit), nó khởi động khi bạn đăng nhập, và nâng cấp chạy từ tray → Check for updates.

Nếu bạn muốn dòng lệnh (cho các lệnh `reset-auth` trên chẳng hạn), executable nằm trong bản cài:

```powershell
& "$env:LOCALAPPDATA\Programs\VibeSeller\.venv\Scripts\vibe-seller.exe" reset-auth status
```

`vibe-seller start` / `stop` / `upgrade` nằm trên cùng file đó, nhưng bộ cài xử lý autostart và nâng cấp trên Windows, nên bạn hiếm khi cần đến nó.

Lệnh `vibe-seller` là entry point cho bản cài macOS / Linux (và WSL2 Ubuntu), nơi `install.sh` đặt nó vào `~/.local/bin`.
