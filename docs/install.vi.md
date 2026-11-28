---
description: Cài đặt Vibe Seller — trên Windows tải bộ cài và nhấp đúp; trên macOS / Linux dán một lệnh. Bao gồm cả nâng cấp, gỡ cài đặt, WSL2, cài từ source, quản lý dịch vụ và truy cập qua mạng LAN.
---

# Cài đặt

Chọn hệ điều hành của bạn và làm theo — mất vài phút. Chạy trên Windows 10 trở lên (64-bit), macOS 13 trở lên, và Linux.

=== "Windows"

    1. Tải bộ cài, [VibeSeller-Setup.exe](https://github.com/zpoint/vibe-seller/releases/latest);
    2. Nhấp đúp vào nó và nhấp **Next** qua các bước của wizard;
    3. Ở trang cuối nhấp **Finish** — trình duyệt mặc định của bạn mở <http://localhost:7777>, đó là Vibe Seller.

    Sau đó, nhấp Vibe Seller trong menu Start sẽ mở cùng địa chỉ đó. Khi Vibe Seller đang chạy (biểu tượng của nó nằm ở khay góc dưới bên phải taskbar), bạn cũng có thể tự vào <http://localhost:7777> trong trình duyệt.

    Sau khi cài đặt, Vibe Seller tự khởi động khi bạn đăng nhập Windows. Để bật hoặc tắt điều đó, nhấp chuột phải vào biểu tượng Vibe Seller ở khay (góc dưới bên phải) và tick hoặc bỏ tick **Start at login**.

    ??? note "Cài đặt từ dòng lệnh (nhấp để mở rộng)"
        Mở **PowerShell** (tìm trong menu Start), dán dòng này và nhấn Enter. Nó làm giống hệt việc nhấp đúp bộ cài:

        ```powershell
        irm https://raw.githubusercontent.com/zpoint/vibe-seller/main/installer/windows/install.ps1 | iex
        ```

        Bộ cài nặng khoảng 650 MB: mọi thứ cần thiết đều nằm bên trong, nên quá trình cài đặt không tải thêm gì và hoạt động trên mạng chậm.

=== "macOS"

    1. Mở **Terminal**: nhấn ⌘ + Space, gõ "Terminal" và nhấn Enter;
    2. Sao chép dòng này, dán vào terminal và nhấn Enter:

        ```bash
        curl -sSL https://raw.githubusercontent.com/zpoint/vibe-seller/main/install.sh | bash
        ```

        Mất vài phút. Khi thấy `[ok] Vibe Seller installed!`, là xong.

    3. Gõ dòng này và nhấn Enter để khởi động Vibe Seller:

        ```bash
        vibe-seller start
        ```

        Nếu báo không tìm thấy `vibe-seller`, đóng terminal, mở terminal mới và thử lại.

    4. Mở <http://localhost:7777> trong trình duyệt.

    Bạn có thể đóng terminal sau khi đã khởi động; Vibe Seller tiếp tục chạy trong nền. Để máy Mac tự khởi động nó, xem [Chạy 24/7](always-on.md).

    ??? note "Lệnh bị treo? (nhấp để mở rộng)"
        Lệnh cài đặt dùng proxy hệ thống để tải xuống khi nó phản hồi (`VIBE_SELLER_PROXY=off` để tắt điều này). Nếu bản thân lệnh bị treo, chạy `export https_proxy=http://127.0.0.1:7890` (cổng của proxy client bạn dùng) và thử lại.

=== "Linux"

    1. Mở terminal;
    2. Sao chép dòng này, dán vào terminal và nhấn Enter:

        ```bash
        curl -sSL https://raw.githubusercontent.com/zpoint/vibe-seller/main/install.sh | bash
        ```

        Mất vài phút. Khi thấy `[ok] Vibe Seller installed!`, là xong.

    3. Gõ dòng này và nhấn Enter để khởi động Vibe Seller:

        ```bash
        vibe-seller start
        ```

        Nếu báo không tìm thấy `vibe-seller`, đóng terminal, mở terminal mới và thử lại.

    4. Mở <http://localhost:7777> trong trình duyệt.

    Bạn có thể đóng terminal sau khi đã khởi động; Vibe Seller tiếp tục chạy trong nền.

    ??? note "Lệnh bị treo? (nhấp để mở rộng)"
        Lệnh cài đặt dùng proxy hệ thống để tải xuống khi nó phản hồi (`VIBE_SELLER_PROXY=off` để tắt điều này). Nếu bản thân lệnh bị treo, chạy `export https_proxy=http://127.0.0.1:7890` (cổng của proxy client bạn dùng) và thử lại.

Sau khi cài đặt, tiếp tục với [Bắt đầu nhanh](quickstart.md): thiết lập AI, thêm gian hàng, chạy tác vụ đầu tiên.

## Nâng cấp

=== "Tự động"

    Đây là mặc định. Khi có phiên bản mới, Vibe Seller tải nó trong nền và thông báo trong thanh bên:

    - Windows: nhấp **Khởi động lại và cập nhật**; vài phút sau nó được cài đặt và mở lại;
    - macOS / Linux: nó tự cập nhật khi không có tác vụ nào chạy — không cần làm gì.

=== "Thủ công"

    - Windows: nhấp chuột phải vào biểu tượng Vibe Seller ở khay (góc dưới bên phải) và nhấp **Kiểm tra cập nhật**;
    - macOS / Linux: chạy `vibe-seller upgrade` trong terminal.

Nâng cấp không bao giờ động vào dữ liệu của bạn.

## Gỡ cài đặt

- Windows: trong **Settings → Apps**, tìm Vibe Seller và nhấp **Uninstall**.
- macOS / Linux: chạy `uv tool uninstall vibe-seller` trong terminal.

Gỡ cài đặt giữ lại dữ liệu của bạn. Gian hàng, ảnh chụp màn hình và lịch sử nằm trong thư mục `.vibe-seller` ở thư mục home (trên Windows, `C:\Users\<tên-bạn>\.vibe-seller`); xóa thư mục đó để xóa cả chúng.

## Cài đặt thất bại?

Dán URL repo <https://github.com/zpoint/vibe-seller> vào bất kỳ coding agent nào bạn có và nói "đọc README và cài đặt cái này". Nó sẽ đi qua tài liệu và các lệnh để giúp bạn xử lý sự cố. Bạn cũng có thể hỏi trong [cộng đồng](community.vi.md).

## Nâng cao

Bạn không cần gì bên dưới cho lần cài đầu tiên. Đọc tiếp khi bạn triển khai Vibe Seller cho một nhóm hoặc muốn sửa code.

### Windows qua WSL2

Ưu tiên bộ cài Windows ở trên. Đường dẫn WSL2 chạy server bên trong Ubuntu/WSL với trình duyệt trên máy Windows — đó là thiết lập cho các nhóm xem một máy là server Vibe Seller. Nó cần **Windows 11 với mirrored networking** (mirrored mode trên 24H2 có lỗi đã biết chặn kết nối LAN vào — bạn cần 25H2 / build 26200+); runbook đầy đủ — networking, auto-start, browser backend, Tailscale cho truy cập từ xa — là [Hướng dẫn triển khai Windows + WSL2](windows-setup.md).

Cài đặt bên trong WSL giống macOS / Linux:

```bash
curl -sSL https://raw.githubusercontent.com/zpoint/vibe-seller/main/install.sh | bash
vibe-seller start
```

### Từ source

Để đóng góp hoặc xây dựng trên nó:

```bash
git clone https://github.com/zpoint/vibe-seller
cd vibe-seller
./install.sh --dev   # system deps + venv + frontend build + Chromium
./start.sh           # phục vụ trên :7777
```

`--dev` kết thúc với `All required dependencies are installed!`. Quy trình phát triển và debug: [Hướng dẫn nhà phát triển](dev-guide.md).

### Quản lý dịch vụ

| Bạn muốn | Đã cài đặt (macOS / Linux) | Từ source checkout | Bộ cài Windows |
|---|---|---|---|
| Khởi động | `vibe-seller start` | `./start.sh` | khởi động khi đăng nhập; hoặc mục trong Start Menu |
| Cổng khác | `vibe-seller start --port 8080` | `./start.sh 8080` | đặt `VIBE_SELLER_PORT` |
| Dừng | `vibe-seller stop` | `./stop.sh` | khay → **Quit** |
| Khởi động lại | `vibe-seller stop && vibe-seller start` | `./restart.sh` | khay → **Restart server** |
| Chạy foreground (xem log) | `vibe-seller start --foreground` | `./start.sh --dev` | — |
| Cài (lại) browser engine | `vibe-seller install-browser` | đã có trong `./install.sh --dev` | đi kèm sẵn |
| Khởi động sau đăng nhập | `vibe-seller autostart on` (chỉ macOS; xem [Chạy 24/7](always-on.md)) | xem [Dịch vụ macOS](macos-setup.md) | khay **Start at login**, mặc định bật |

Kiểm tra engine cũng tự chạy mỗi lần server khởi động, nên bạn hiếm khi cần hàng đó. Log nằm trong `~/.vibe-seller/logs/`.

`vibe-seller start` mặc định bind `0.0.0.0:7777`, nên các thiết bị khác trong mạng của bạn đã có thể truy cập.

### Truy cập từ mạng nội bộ

Đồng đội không cần cài gì — họ mở `http://<ip-máy-của-bạn>:7777`. Trên Windows, khay → **Copy LAN address** liệt kê cả IP lẫn URL tên máy và chép một cái vào clipboard. Trên macOS / Linux, dùng địa chỉ của chính máy đó.

!!! warning "Mặc định không có đăng nhập"
    Bất kỳ ai truy cập được cổng đều đang hành động với quyền quản trị viên mặc định. Điều đó ổn trên mạng LAN tin cậy — **đừng expose ra internet công cộng.** Để truy cập từ xa hãy dùng VPN / Tailscale; xem phần Tailscale của [Hướng dẫn triển khai Windows + WSL2](windows-setup.md).
    Để bắt đồng nghiệp đăng nhập trước, bật **Yêu cầu đăng nhập** trong **Cài đặt → Tài khoản** — xem [Làm sao để thiết lập hoặc khôi phục mật khẩu đăng nhập?](faq-login.vi.md#cài-đặt-hoặc-khôi-phục-mật-khẩu-đăng-nhập-thế-nào).

### Chạy liên tục 24/7

Muốn tác vụ lên lịch chạy giữa đêm? Trước tiên làm theo [Chạy 24/7](always-on.md): không sleep khi cắm điện, tự khởi động sau mất điện, và Vibe Seller khởi động sau đăng nhập.

Để biến nó thành dịch vụ always-on đúng nghĩa (khởi động cùng máy, tự restart nếu chết), dùng một trong các runbook này:

- [Triển khai macOS — Tự khởi động khi đăng nhập](macos-setup.md): một `launchd` LaunchAgent, không cần phần mềm thêm
- [Hướng dẫn triển khai Windows + WSL2](windows-setup.md): một systemd service trong WSL cộng keep-alive
