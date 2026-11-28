---
description: Giữ máy tính chạy Vibe Seller luôn thức suốt ngày đêm — mỗi loại máy một hướng dẫn hoàn chỉnh cho Mac desktop, MacBook và Windows — không sleep khi cắm điện, tự khởi động sau mất điện, tự đăng nhập, và Vibe Seller khởi động sau đăng nhập.
---

# Chạy 24/7

Một tác vụ lên lịch (ví dụ xuất báo cáo lúc 3 giờ sáng) chỉ chạy khi hai điều đúng:
**máy tính đang thức** và **Vibe Seller đang chạy**. Nếu máy tính đang sleep, đã tắt,
hoặc đang ở màn hình đăng nhập sau khi khởi động lại, tác vụ bị bỏ qua khi đến giờ.
**Lần chạy bị lỡ không được chạy bù sau** — lịch trình chỉ chờ lần tiếp theo.

Chọn máy tính của bạn và làm theo các bước từ trên xuống dưới:

- [Mac mini / iMac (Mac desktop)](#mac-mini--imac-desktop-mac)
- [MacBook](#macbook)
- [Windows](#windows)

Một quy tắc trước: **màn hình tắt và khóa thì không sao; sleep hoặc đăng xuất thì không được.**

Khi một bước có tab **GUI / Dòng lệnh**, **chọn một** và làm theo — bạn không cần cả hai.

- Màn hình tối hay khóa không ảnh hưởng tác vụ. Đã kiểm chứng: trên Mac cài tắt màn hình
  và khóa sau 5 phút, các tác vụ lên lịch qua đêm cho gian hàng Ziniao vẫn hoàn thành mỗi đêm.
- Khi máy tính sleep, mọi thứ tạm dừng và không tác vụ nào kích hoạt.
- Đăng xuất sẽ đóng Vibe Seller và các trình duyệt. Khóa màn hình thì bạn vẫn đăng nhập; đăng xuất thì không.

## Mac mini / iMac (Mac desktop) {#mac-mini--imac-desktop-mac}

1. **Không sleep khi cắm điện.**

    === "GUI"

        Mở **System Settings → Energy** (bản tiếng Trung: 系统设置 → 能耗, hoặc 能源 ở một số
        phiên bản) và bật "**Prevent automatic sleeping when the display is off**"
        (显示器关闭时，防止自动进入睡眠). Khi nào màn hình tắt là tùy bạn, trong
        **System Settings → Lock Screen**.

    === "Dòng lệnh"

        Trong Terminal (nó hỏi mật khẩu đăng nhập):

        ```bash
        sudo pmset -c sleep 0 displaysleep 10
        pmset -g    # kiểm tra: dòng sleep phải là 0
        ```

2. **Tự khởi động sau mất điện.**

    === "GUI"

        Cũng trong **System Settings → Energy**, bật "**Start up automatically after a power
        failure**" (断电后自动启动). Một số Mac mới hiện "**Start up when power is connected**"
        (接入电源时启动) thay thế — chọn **After power failure**.

    === "Dòng lệnh"

        ```bash
        sudo pmset -a autorestart 1
        ```

3. **Tự đăng nhập.** Mở **System Settings → Users & Groups** (用户与群组) và chọn
   tài khoản của bạn dưới "**Automatically log in as**" (自动以此身份登录), rồi nhập mật khẩu.

    Nếu tùy chọn bị xám, thường là FileVault đang bật — pane ghi "Automatic login
    can't be turned on because FileVault is enabled." Có tắt FileVault vì việc này hay không
    là quyết định của bạn: với tự đăng nhập, bất cứ ai chạm được máy đều bật nó vào
    tài khoản của bạn, nên hãy đặt máy ở nơi an toàn. Kiểm tra trạng thái hiện tại bằng
    `sysadminctl -autologin status`.

4. **Cho Vibe Seller khởi động sau đăng nhập.** Trong Terminal:

    ```bash
    vibe-seller autostart on
    ```

    Từ đó mỗi lần đăng nhập chạy `vibe-seller start` một lần; nếu server chưa chạy
    ngay lúc này, lệnh này cũng khởi động nó luôn.

    - Kiểm tra: `vibe-seller autostart status` phải ghi "Start at login: on".
    - Tắt nó: `vibe-seller autostart off`.
    - Không dùng cổng mặc định 7777? Thêm `--port <port>` vào cả ba lệnh.
    - Không cần làm lại gì sau `vibe-seller upgrade`.

    Nó khởi động server một lần mỗi lần đăng nhập; không tự khởi động lại nếu crash. Để khởi động lại
    khi crash, hoặc nếu bạn chạy từ source checkout, xem
    [Triển khai macOS — Tự khởi chạy khi đăng nhập](macos-setup.md).

5. **Gian hàng Ziniao:** xem [Gian hàng Ziniao](#ziniao-stores) bên dưới.

6. **Kiểm tra bằng một lần khởi động lại:** xem [Kiểm tra một lần](#test-it-once).

## MacBook {#macbook}

1. **Giữ cắm sạc, mở nắp.** Gập nắp MacBook khiến nó sleep, và tác vụ
   dừng. Để nắp mở; màn hình tự tắt. Chế độ closed-display của Apple là
   ngoại lệ: nó cần adapter nguồn, màn hình ngoài, và bàn phím
   chuột ngoài kết nối.

2. **Không sleep khi cắm điện.**

    === "GUI"

        Mở **System Settings → Battery** và nhấp **Options** (系统设置 → 电池 → 选项),
        rồi bật "**Prevent automatic sleeping on power adapter when the display is off**"
        (使用电源适配器供电且显示器关闭时，防止自动进入睡眠). Khi nào màn hình tắt đặt trong
        **System Settings → Lock Screen** dưới "**Turn display off on power adapter when
        inactive**" — giá trị nào cũng được.

    === "Dòng lệnh"

        Trong Terminal (nó hỏi mật khẩu đăng nhập):

        ```bash
        sudo pmset -c sleep 0 displaysleep 10
        pmset -g    # kiểm tra: dòng sleep phải là 0
        ```

        `-c` nghĩa là chỉ áp dụng khi cắm sạc; chạy pin thì Mac vẫn sleep như thường.

3. **Tự đăng nhập.** Mở **System Settings → Users & Groups** (用户与群组) và chọn
   tài khoản của bạn dưới "**Automatically log in as**" (自动以此身份登录), rồi nhập mật khẩu.

    Nếu tùy chọn bị xám, thường là FileVault đang bật — pane ghi "Automatic login
    can't be turned on because FileVault is enabled." Có tắt FileVault vì việc này hay không
    là quyết định của bạn: với tự đăng nhập, bất cứ ai chạm được máy đều bật nó vào
    tài khoản của bạn. Kiểm tra trạng thái hiện tại bằng `sysadminctl -autologin status`.

4. **Cho Vibe Seller khởi động sau đăng nhập.** Trong Terminal:

    ```bash
    vibe-seller autostart on
    ```

    Từ đó mỗi lần đăng nhập chạy `vibe-seller start` một lần; nếu server chưa chạy
    ngay lúc này, lệnh này cũng khởi động nó luôn.

    - Kiểm tra: `vibe-seller autostart status` phải ghi "Start at login: on".
    - Tắt nó: `vibe-seller autostart off`.
    - Không dùng cổng mặc định 7777? Thêm `--port <port>` vào cả ba lệnh.
    - Không cần làm lại gì sau `vibe-seller upgrade`.

    Nó khởi động server một lần mỗi lần đăng nhập và không tự khởi động lại nếu crash; cho việc đó xem
    [Triển khai macOS — Tự khởi chạy khi đăng nhập](macos-setup.md).

5. **Gian hàng Ziniao:** xem [Gian hàng Ziniao](#ziniao-stores) bên dưới.

6. **Kiểm tra bằng một lần khởi động lại:** xem [Kiểm tra một lần](#test-it-once).

## Windows {#windows}

Phần này áp dụng cho [trình cài đặt Windows native](install.md).
Cho cài đặt WSL2 xem [Hướng dẫn triển khai Windows + WSL2](windows-setup.md).

1. **Không sleep khi cắm điện.**

    === "GUI"

        Windows 11: mở **Settings → System → Power & battery**, mở rộng **Screen, sleep, &
        hibernate timeouts** (设置 → 系统 → 电源 & 电池 → 屏幕、睡眠 & 休眠超时), và đặt
        "**Make my device sleep after**" khi cắm điện (在以下时间后使设备进入睡眠状态) thành **Never**.
        "**Turn my screen off after**" (在以下操作后关闭我的屏幕) để gì cũng được.

        Trên Windows 10, dùng tab **Dòng lệnh**.

    === "Dòng lệnh"

        Hoạt động trên Windows 10 và 11: tìm PowerShell trong Start menu, mở nó, và dán:

        ```powershell
        powercfg /change standby-timeout-ac 0
        powercfg /change hibernate-timeout-ac 0
        powercfg /change monitor-timeout-ac 10
        ```

        Hai dòng đầu nghĩa là không bao giờ sleep và không bao giờ hibernate khi cắm điện; dòng thứ ba tắt
        màn hình sau 10 phút. Để tắt hibernation hoàn toàn, nhấp chuột phải
        PowerShell, chọn **Run as administrator**, và chạy `powercfg /hibernate off`.

2. **Tự khởi động sau mất điện.** Cái này nằm trong BIOS của máy, không phải Windows Settings.
   Nhiều máy desktop và mini PC có tùy chọn thường gọi là Restore on AC Power Loss hoặc AC
   Power Recovery; tên và vị trí khác nhau tùy hãng, nên hãy xem sách hướng dẫn bo mạch chủ hoặc máy.

3. **Tự đăng nhập.** Dùng công cụ chính thức của Microsoft
   [Autologon](https://learn.microsoft.com/sysinternals/downloads/autologon): tải
   và chạy nó, điền Username, Domain và Password, và nhấp **Enable**. Để tắt,
   chạy lại và nhấp **Disable**; giữ Shift lúc khởi động sẽ bỏ qua tự đăng nhập một lần.

    Mật khẩu được lưu mã hóa trong registry, nhưng administrator trên máy này có thể
    đọc lại nó, và bất cứ ai chạm được máy đều bật nó vào tài khoản của bạn —
    hãy đặt máy ở nơi an toàn.

4. **Vibe Seller khởi động sau đăng nhập.** Trình cài đặt đã làm việc này: sau khi bạn đăng
   nhập, biểu tượng Vibe Seller xuất hiện ở khay và server chạy nền. Đảm
   bảo mục "**Start at login**" (开机自动启动) của khay vẫn được tick — nó là cùng
   công tắc với mục của Vibe Seller trên trang Startup của Task Manager.

    Mục "**Quit**" (退出) của khay cũng dừng server, cho đến lần đăng nhập tiếp theo. Đừng nhấp
    nó nếu bạn không có ý đó.

5. **Ngăn Windows Update khởi động lại ban đêm.** Đặt các giờ lịch trình của bạn thường
   chạy vào trong **active hours**, và Windows sẽ cố tránh khởi động lại lúc đó:

    - Windows 11: **Settings → Windows Update → Advanced options → Active hours**, đặt
      **Adjust active hours** thành **Manually**, rồi chọn giờ bắt đầu và kết thúc
      (设置 → Windows 更新 → 高级选项 → 使用时段 → 调整使用时段 → 手动).
    - Windows 10: **Settings → Update & Security → Windows Update → Change active hours**
      (设置 → 更新和安全 → Windows 更新 → 更改使用时段).

    Nếu nó vẫn khởi động lại, tự đăng nhập cộng start-at-login của khay sẽ đưa Vibe Seller quay lại.

6. **Gian hàng Ziniao:** xem [Gian hàng Ziniao](#ziniao-stores) bên dưới.

7. **Kiểm tra bằng một lần khởi động lại:** xem [Kiểm tra một lần](#test-it-once).

## Gian hàng Ziniao {#ziniao-stores}

- **Ziniao không cần mở sẵn.** Khi tác vụ bắt đầu, Vibe Seller tự khởi chạy Ziniao ở
  developer mode — xem [Ziniao: Cài đặt & Lỗi thường gặp](ziniao.md).
- **Đừng dùng Ziniao bằng tay trên máy này vào ban đêm.** Vibe Seller đóng Ziniao bạn
  tự mở trước khi nó mở gian hàng.
- **Đăng nhập Ziniao bằng tay trên máy này một lần, trước.** Lần đăng nhập đầu sẽ gặp
  "检测到您在新终端登录" (thiết bị mới) và cần tài khoản chính phê duyệt, điều không ai
  làm được lúc 3 giờ sáng. Xem
  ["检测到您在新终端登录" khi liên kết gian hàng](ziniao.md#检测到您在新终端登录-when-binding-a-store).
- **Gian hàng Chrome:** nếu seller center yêu cầu kéo slider hoặc xác minh SMS lần đầu,
  bạn cần đăng nhập bằng tay một lần — xem [Đăng nhập được giữ lại](stores.vi.md#đăng-nhập-được-giữ-lại).

## Kiểm tra một lần {#test-it-once}

1. Khởi động lại máy tính và không chạm vào nó.
2. Vài phút sau, mở `http://<IP của máy này>:7777` từ thiết bị khác (xem
   [Truy cập từ mạng nội bộ](install.vi.md#truy-cập-từ-mạng-nội-bộ)). Nếu nó tải được,
   tự đăng nhập và tự khởi động đều hoạt động. Từ bên ngoài, dùng VPN hoặc Tailscale; không bao giờ
   expose cổng ra internet công cộng.
3. Tạo một lịch trình kích hoạt sau vài phút nữa (xem [Tác vụ lên lịch](schedules.md))
   và kiểm tra nó vẫn chạy đến cùng sau khi màn hình đã tắt.
