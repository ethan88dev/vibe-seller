---
description: 'Kết nối Vibe Seller với Hermes Agent: dán JSON từ hộp thoại vào trang Connectors, hoặc thêm block vào config.yaml — rồi kiểm tra hoạt động, thay đổi hoặc gỡ bỏ.'
---

# Kết nối Vibe Seller với Hermes Agent

Khi đã kết nối, bạn có thể nhờ Hermes tạo tác vụ Vibe Seller, theo
tiến độ và trả lời câu hỏi của chúng.

Hai thứ cần chuẩn bị trước:

1. Một API key — xem [Trước tiên: tạo API key](mcp.vi.md#trước-tiên-tạo-api-key).
   Ngay sau khi tạo, hộp thoại hiện địa chỉ server và
   config Hermes làm sẵn;
2. Bản thân Hermes Agent, cài theo
   [hướng dẫn cài đặt chính thức](https://hermes-agent.nousresearch.com/docs/getting-started/installation).

## Kết nối

=== "Trong ứng dụng"

    1. Mở **Capabilities** trong cột trái và chuyển sang tab
       **Connectors**.

        ![Capabilities trong cột trái](images/mcp_hermes_win_01_sidebar_capabilities_en.png)

        ![Tab Connectors](images/mcp_hermes_win_02_capabilities_connectors_en.png)

    2. Nhấp **Add your own** ở trên bên phải.

        ![Add your own ở trên bên phải](images/mcp_hermes_win_03_add_your_own_en.png)

    3. Copy JSON từ tab **Trong ứng dụng** của hộp thoại và dán vào
       **Paste a command or a snippet** ở trên cùng hộp thoại. Tên,
       type (Streamable HTTP), URL và header tự điền — kiểm tra
       chúng, rồi nhấp **Save**.

        ![Các trường tự điền sau khi dán, với Save](images/mcp_hermes_win_04_paste_json_save_en.png)

        !!! warning "Ô này chỉ nhận JSON"
            Block YAML từ tab **Dòng lệnh / file config** không được
            nhận diện ở đây: mọi trường đều trống và type vẫn là
            STDIO. Block đó thuộc về file config.

    4. Lưu, và connector xuất hiện dưới **On this device**.

        ![Connector đã lưu trong On this device](images/mcp_hermes_win_05_after_save_on_device_en.png)

=== "Dòng lệnh / file config"

    File là `~/.hermes/config.yaml`, dưới key `mcp_servers` — trên
    bản cài Windows native nó là `%LOCALAPPDATA%\hermes\config.yaml`. Thêm
    block từ tab **Dòng lệnh / file config** của hộp thoại; nếu file
    đã có `mcp_servers:`, chỉ đặt mục `vibe-seller:` bên dưới nó.
    Lưu, rồi chạy `/reload-mcp` trong phiên Hermes, hoặc khởi động lại Hermes.
    Block trông như sau:

    ```yaml
    mcp_servers:
      vibe-seller:
        # Kết nối máy này; nếu Vibe Seller chạy nơi khác, dùng địa chỉ của nó thay localhost
        url: "http://localhost:7777/api/mcp"
        headers:
          Authorization: "Bearer vst_…"
    ```

## Kiểm tra hoạt động

Bắt đầu chat mới và hỏi "hiện có bao nhiêu gian hàng trong vibe-seller?". Nếu nó
nêu tên gian hàng của bạn, bạn đã kết nối. Trước khi bạn có model được cấu hình, mở
thẻ Vibe Seller: chi tiết hiện đúng URL và cả 32 công cụ bật, nghĩa
là kết nối hoạt động.

![Chi tiết thẻ: URL và 32 công cụ, tất cả đều bật](images/mcp_hermes_win_06_connector_detail_tools_en.png)

## Thay đổi hoặc gỡ bỏ

Menu "…" của thẻ không có xóa — chỉ làm mới công cụ và mở trang
quản trị connector. Để thay đổi hoặc gỡ mục, nhấp **Add your own** lần nữa
→ **Edit mcp.json**, sửa mục `vibe-seller` trong editor, và xóa nó
rồi **Save** để gỡ server.

![Editor Edit mcp.json](images/mcp_hermes_win_07_edit_mcp_json_en.png)

![Sau khi lưu, Vibe Seller biến mất khỏi On this device](images/mcp_hermes_win_08_after_remove_en.png)

## Tiếp theo

Xem [Bạn có thể yêu cầu gì](mcp.vi.md#bạn-có-thể-yêu-cầu-gì) để biết nói gì khi đã
kết nối, và [Ví dụ](examples.md) cho các hướng dẫn đầy đủ.
