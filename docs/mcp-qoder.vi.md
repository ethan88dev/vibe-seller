---
description: 'Kết nối Vibe Seller với Qoder: dán JSON từ hộp thoại vào Add Connector và import, hoặc ghi vào settings.json — rồi kiểm tra hoạt động, thay đổi hoặc gỡ bỏ.'
---

# Kết nối Vibe Seller với Qoder

Khi đã kết nối, bạn có thể nhờ Qoder tạo tác vụ Vibe Seller, theo
tiến độ và trả lời câu hỏi của chúng.

Hai thứ cần chuẩn bị trước:

1. Một API key — xem [Trước tiên: tạo API key](mcp.vi.md#trước-tiên-tạo-api-key).
   Ngay sau khi tạo, hộp thoại hiện địa chỉ server và
   config Qoder làm sẵn;
2. Bản thân Qoder, cài từ
   [qoder.com/download](https://qoder.com/download) (bản China gọi là
   **Qoder CN**).

## Kết nối

=== "Trong ứng dụng"

    1. Mở **Extensions** trong cột trái và chuyển sang tab
       **Connectors**.

        ![Mục Extensions trong cột trái](images/mcp_qoder_win_01_sidebar_extensions_en.png)

        ![Tab Connectors](images/mcp_qoder_win_02_extensions_connectors_en.png)

    2. Nhấp **Add Connector** ở trên bên phải và chuyển hộp thoại sang
       tab **JSON**.

        ![Add Connector ở trên bên phải](images/mcp_qoder_win_03_add_connector_en.png)

        ![Chuyển hộp thoại sang tab JSON](images/mcp_qoder_win_04_dialog_json_tab_en.png)

    3. Copy JSON từ tab **Trong ứng dụng** của hộp thoại, dán vào và
       nhấp **Preview import**.

        ![Đã dán config, sẵn sàng Preview import](images/mcp_qoder_win_05_json_pasted_preview_en.png)

    4. Kiểm tra mục và nhấp **Import 1 MCPs**. Nếu vibe-seller đã được cài
       trước đó, bản xem trước báo nó sẽ bị thay thế — import ghi đè
       mục cũ.

        ![Xác nhận Preview import](images/mcp_qoder_win_06_preview_import_en.png)

    5. Danh sách giờ hiện `vibe-seller · Ready · HTTP`, và server
       dùng được ngay.

        ![vibe-seller hiện Ready sau import](images/mcp_qoder_win_07_installed_ready_en.png)

=== "Dòng lệnh / file config"

    Ghi mục vào `mcpServers` trong `~/.qoder-cn/settings.json` (bản
    China) hoặc `~/.qoder/settings.json` (quốc tế), lưu và mở lại
    Qoder. Nếu bạn sửa file trực tiếp, hãy trust connector lần nữa trong Qoder.
    Block trông như sau:

    ```json
    {
      "mcpServers": {
        "vibe-seller": {
          "type": "http",
          "url": "http://localhost:7777/api/mcp",
          "headers": {
            "Authorization": "Bearer vst_…"
          }
        }
      }
    }
    ```

## Kiểm tra hoạt động

Bắt đầu chat mới và hỏi "hiện có bao nhiêu gian hàng trong vibe-seller?". Nếu nó
nêu tên gian hàng của bạn, bạn đã kết nối.

![Đã kiểm chứng: số gian hàng trả về](images/mcp_qoder_win_08_verify_answer_en.png)

## Thay đổi hoặc gỡ bỏ

Mở **Settings → Extension management → Connectors**: menu "…" trên
hàng `vibe-seller` có **Edit** để đổi địa chỉ hoặc key, và
**Delete** — xác nhận bằng **Delete MCP** để gỡ nó.

![Delete trong menu "…"](images/mcp_qoder_win_09_menu_delete_en.png)

![Xác nhận bằng Delete MCP](images/mcp_qoder_win_10_delete_confirm_en.png)

![Sau khi gỡ, vibe-seller biến mất khỏi danh sách](images/mcp_qoder_win_11_after_delete_en.png)

## Tiếp theo

Xem [Bạn có thể yêu cầu gì](mcp.vi.md#bạn-có-thể-yêu-cầu-gì) để biết nói gì khi đã
kết nối, và [Ví dụ](examples.md) cho các hướng dẫn đầy đủ.

![Demo: điều khiển Vibe Seller từ Qoder — đã tua nhanh lúc chờ](images/mcp_qoder_demo_en.gif)
