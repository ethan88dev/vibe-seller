---
description: Lần chạy đầu tiên — thiết lập AI, thêm gian hàng, và chạy tác vụ đầu tiên của bạn.
---

# Bắt đầu nhanh

Sau khi cài đặt, ba bước để bắt đầu: thiết lập AI, thêm gian hàng, tạo tác vụ. Chưa cài đặt? Bắt đầu tại [Cài đặt](install.md).

## Chuẩn bị sẵn hai thứ

- **API key của một model AI**: công việc của Vibe Seller do AI thực hiện, nên bạn cần một key của riêng mình. Để thử lần đầu, [DeepSeek](llm-keys.md#deepseek) là dễ nhất — đăng ký và nạp vài đô la. Với các nhà cung cấp khác, xem [Cấu hình model AI](llm-keys.md).
- **Trình duyệt của gian hàng**: nếu gian hàng của bạn dùng Ziniao hoặc Yuehulian, hãy chuẩn bị sẵn tên đăng nhập và mật khẩu tài khoản phụ. Nếu không, dùng trình duyệt Chrome đi kèm Vibe Seller và tự đăng nhập seller center một lần.

## 1. Mở Vibe Seller

=== "Windows"

    Khi cài đặt xong, nó mở <http://localhost:7777> trong trình duyệt mặc định của bạn. Sau đó, nhấp Vibe Seller trong menu Start sẽ mở cùng địa chỉ đó.

    Bạn cũng có thể tự mở: khi Vibe Seller đang chạy (biểu tượng của nó nằm ở khay góc dưới bên phải taskbar), vào <http://localhost:7777> trong trình duyệt.

=== "macOS"

    Chạy `vibe-seller start` trong terminal, rồi mở <http://localhost:7777> trong trình duyệt.

=== "Linux"

    Chạy `vibe-seller start` trong terminal, rồi mở <http://localhost:7777> trong trình duyệt.

## 2. Thiết lập AI

1. Nhấp biểu tượng bánh răng ở đầu thanh bên để mở **Cài đặt → AI**, rồi nhấp **Thêm model**;
2. Trong mục **Nhà cung cấp**, chọn nhà cung cấp của key bạn, và dán key vào ô **API Key**;
3. Nhấp **Tạo**.

Mọi thứ khác tự điền. Key của bạn chỉ được lưu trên máy của chính bạn.

![Thêm model AI](images/setup_profile_en.png)

??? note "Đã dùng Claude Code? (nhấp để mở rộng)"
    Nếu Claude Code đã đăng nhập trên máy này, bạn không cần key: mục **Claude** tích hợp sẵn trong danh sách **Model AI** sẽ dùng nó, nên bạn có thể tạo tác vụ ngay.

    Đang dùng cc-switch hoặc công cụ chuyển tài khoản Claude tương tự?

    - **Trước v0.3.3**: cc-switch ghi đè cài đặt AI của Vibe Seller, nên các model bạn thêm trong Vibe Seller không hoạt động; bạn phải chọn **Claude** tích hợp sẵn (model mặc định) và để cc-switch điều khiển.
    - **Từ v0.3.3 trở đi**: các model bạn thêm chỉ dùng nhà cung cấp và key của chính chúng trong Vibe Seller — cc-switch không thể thay đổi. Chỉ **Claude** tích hợp sẵn đi theo Claude Code của máy này, nên nó dùng tài khoản mà cc-switch đang chọn.

## 3. Thêm gian hàng

1. Trong thanh bên nhấp **+ Gian hàng mới** và đặt **Tên gian hàng** dễ nhận biết;
2. Chọn trình duyệt: nếu gian hàng dùng Ziniao, chọn **Ziniao (Browser Backend)**; nếu dùng Yuehulian, chọn **Yuehulian (Browser Backend)** (chỉ Windows); nếu không thì chọn **Chrome**;
3. Với Ziniao hoặc Yuehulian: nhấp `+` bên cạnh trường tài khoản, nhập thông tin đăng nhập, rồi chọn gian hàng này từ danh sách;
4. Nhấp **Tạo**.

Với Chrome, lần đầu AI mở seller center bạn có thể cần đăng nhập một lần trong cửa sổ trình duyệt hiện ra; sau đó nó giữ đăng nhập.

!!! warning "Dùng Ziniao? Bật quyền truy cập trước"
    Tài khoản chính (BOSS) của Ziniao phải cấp hai quyền trên trang web Ziniao trước, nếu không việc liên kết thất bại. Cách làm: [Ziniao: Điều kiện tiên quyết](ziniao.en.md#prerequisites-developer-mode-and-webdriver-login).

Mỗi trình duyệt cần gì và khác nhau thế nào: [Trình duyệt](browsers.md).

![Demo: thêm gian hàng](images/setup_store_en.gif)

## 4. Tạo tác vụ đầu tiên

1. Chọn gian hàng ở bên trái và nhấp **+ Tác vụ mới**;
2. Nói việc bạn muốn làm trong một câu, ví dụ:
    - “Xuất báo cáo doanh số 7 ngày qua.”
    - “Kiểm tra quảng cáo và tạm dừng mọi từ khóa có ACOS trên 30%.”
3. Nhấp **Tạo & Chạy**.

AI mở trình duyệt và tự làm việc, rồi trả cho bạn một báo cáo. Mọi bước và ảnh chụp màn hình đều xem lại được trong tác vụ.

!!! tip "Muốn xem kế hoạch của AI trước khi nó hành động?"
    Trong **Cài đặt → Chung**, đặt **Chế độ thực thi mặc định** thành **Duyệt**. Từ đó, AI viết kế hoạch cho mỗi tác vụ mới và chỉ bắt đầu khi bạn nhấp **Xác nhận & Thực thi**.

## Tiếp theo

- [Ví dụ](examples.md): đi qua một kịch bản hoàn chỉnh.
- [Lịch trình](schedules.md): kiểm tra hàng ngày, báo cáo tuần mỗi thứ Hai, tự chạy đúng giờ.
- [Tổng quan tích hợp](integrations.md): kết nối email, WeCom, DingTalk, Feishu và nhiều hơn nữa.
- [Amazon Ads API](ads-api.md): tác vụ quảng cáo Amazon nhanh hơn, có thao tác hàng loạt.
- [Khái niệm cốt lõi](concepts.md): cách gian hàng, tác vụ, lịch trình và tri thức liên kết với nhau.
