---
description: 'Kết nối Vibe Seller với Codex: điền một form trong Settings, hoặc thêm block vào config.toml — rồi kiểm tra hoạt động, thay đổi hoặc gỡ bỏ.'
---

# Kết nối Vibe Seller với Codex

Khi đã kết nối, bạn có thể nhờ Codex tạo tác vụ Vibe Seller, theo
tiến độ và trả lời câu hỏi của chúng.

Hai thứ cần chuẩn bị trước:

1. Một API key — xem [Trước tiên: tạo API key](mcp.vi.md#trước-tiên-tạo-api-key).
   Ngay sau khi tạo, hộp thoại hiện địa chỉ server và
   config Codex làm sẵn;
2. Bản thân Codex, cài từ [chatgpt.com/codex](https://chatgpt.com/codex).

## Kết nối

=== "Trong ứng dụng"

    1. Nhấp bánh răng ở góc dưới trái và chọn **Settings**.

        ![Bánh răng ở góc dưới trái](images/mcp_codex_win_01_gear_en.png)

        ![Settings trong menu](images/mcp_codex_win_02_settings_en.png)

    2. Trong cột trái của Settings chọn **Plugins**, rồi nhấp
       **Add → Add MCP server** ở trên bên phải.

        ![Plugins trong Settings, với Add ở trên bên phải](images/mcp_codex_win_03_plugins_en.png)

        ![Add MCP server trong menu Add](images/mcp_codex_win_04_add_menu_en.png)

    3. Điền form như bên dưới. Mọi giá trị cần copy đều ở tab
       **Trong ứng dụng** của hộp thoại — nhấp **Copy** cạnh nó và dán, không cần gõ.

        | Trường trong form Codex | Điền gì | Ví dụ (giả) |
        |---|---|---|
        | Name | **Name** của hộp thoại | `vibe-seller` |
        | Type | chọn **Streamable HTTP** | — |
        | URL | **URL** của hộp thoại | `http://192.168.1.10:7777/api/mcp` |
        | Headers · key (trái) | **Header name** của hộp thoại | `Authorization` |
        | Headers · value (phải) | **Header value** của hộp thoại | `Bearer vst_AbC123xYz` |
        | Bearer token env var, Headers from environment variables | để trống | — |

        ![Form đã điền](images/mcp_codex_win_05_form_en.png)

    4. Lưu. Danh sách giờ hiện `vibe-seller` với công tắc bật, và nó
       có hiệu lực ngay lập tức.

        ![vibe-seller trong danh sách Servers, đang bật](images/mcp_codex_win_06_enabled_en.png)

=== "Dòng lệnh / file config"

    File là `~/.codex/config.toml` — trên Windows
    `C:\Users\<tên-bạn>\.codex\config.toml`. Bạn cũng có thể mở nó từ
    **Settings → Configuration → Open config.toml**.

    ![Open config.toml trên trang Configuration](images/mcp_codex_win_12_open_config_en.png)

    Dán block từ tab **Dòng lệnh / file config** của hộp thoại vào
    cuối file, lưu, rồi thoát Codex hoàn toàn và mở lại.
    Block trông như sau:

    ```toml
    [mcp_servers.vibe-seller]
    # Kết nối máy này; nếu Vibe Seller chạy nơi khác, dùng địa chỉ của nó thay localhost
    url = "http://localhost:7777/api/mcp"
    http_headers = { "Authorization" = "Bearer vst_…" }
    ```

    !!! warning "Đừng dán block hai lần"
        Hai section `[mcp_servers.vibe-seller]` làm toàn bộ
        `config.toml` mất hiệu lực.

## Kiểm tra hoạt động

Bắt đầu chat mới và hỏi "hiện có bao nhiêu gian hàng trong vibe-seller?". Nếu
nó gọi công cụ và nêu tên gian hàng của bạn, bạn đã kết nối.

![Câu trả lời, sau một lượt gọi công cụ](images/mcp_codex_win_07_verify_en.png)

## Thay đổi hoặc gỡ bỏ

Để đổi địa chỉ hoặc thay key, nhấp bánh răng trên hàng `vibe-seller`
dưới **Settings → Plugins** và sửa URL hoặc header trên trang đó.
**Uninstall** gỡ server — không có bước xác nhận.

![Bánh răng trên hàng server](images/mcp_codex_win_08_row_gear_en.png)

![Trang chi tiết, với Uninstall bên dưới](images/mcp_codex_win_09_update_en.png)

![Sau khi gỡ, vibe-seller biến mất khỏi danh sách](images/mcp_codex_win_11_after_uninstall_en.png)

## Tiếp theo

Xem [Bạn có thể yêu cầu gì](mcp.vi.md#bạn-có-thể-yêu-cầu-gì) để biết nói gì khi đã
kết nối, và [Ví dụ](examples.md) cho các hướng dẫn đầy đủ.

![Demo: điều khiển Vibe Seller từ Codex — đã tua nhanh lúc chờ](images/mcp_codex_demo_en.gif)
