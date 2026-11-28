---
description: 'Kết nối Vibe Seller với WorkBuddy: dán JSON từ hộp thoại vào editor connector và trust nó, hoặc ghi vào mcp.json — rồi kiểm tra hoạt động, thay đổi hoặc gỡ bỏ.'
---

# Kết nối Vibe Seller với WorkBuddy

Khi đã kết nối, bạn có thể nhờ WorkBuddy tạo tác vụ Vibe Seller, theo
tiến độ và trả lời câu hỏi của chúng.

Hai thứ cần chuẩn bị trước:

1. Một API key — xem [Trước tiên: tạo API key](mcp.vi.md#trước-tiên-tạo-api-key).
   Ngay sau khi tạo, hộp thoại hiện địa chỉ server và
   config WorkBuddy làm sẵn;
2. Bản thân WorkBuddy, cài từ [workbuddy.cn](https://www.workbuddy.cn)
   (China) hoặc [workbuddy.ai](https://www.workbuddy.ai) (quốc tế).

## Kết nối

=== "Trong ứng dụng"

    1. Mở **Experts · Skills · Connectors** trong cột trái và chuyển
       sang tab **Connectors**.

        ![Tab Connectors trong cột trái](images/mcp_workbuddy_win_01_sidebar_connectors_en.png)

    2. Trong vùng **Custom connectors**, nhấp **+ Add MCP** dưới
       **MCP Server Management** để mở editor.

        ![Vùng Custom connectors](images/mcp_workbuddy_win_02_connectors_custom_en.png)

        ![+ Add MCP dưới MCP Server Management](images/mcp_workbuddy_win_03_mcp_management_add_en.png)

    3. Copy JSON từ tab **Trong ứng dụng** của hộp thoại, dán vào
       editor và nhấp **Save**. Editor khởi đầu với
       `{"mcpServers": {}}` trống, nên `Ctrl+A` rồi `Ctrl+V` là được.

        ![Dán config, rồi Save](images/mcp_workbuddy_win_04_paste_json_save_en.png)

        !!! warning "Nếu editor đã liệt kê server khác, đừng chọn-tất-cả-thay-thế"
            Chọn tất cả và thay thế sẽ xóa luôn các server đó. Chỉ thêm
            mục `"vibe-seller": {…}` vào trong ngoặc của `mcpServers`,
            rồi lưu.

    4. Quay lại danh sách, nhấp **Trust** trên `vibe-seller`. Nó bật và
       danh sách hiện `32/32 tools enabled`.

        ![Nhấp Trust](images/mcp_workbuddy_win_06_list_trust_en.png)

        ![Đã trust: 32/32 tools enabled](images/mcp_workbuddy_win_07_trusted_enabled_en.png)

=== "Dòng lệnh / file config"

    File là `~/.workbuddy/mcp.json` — trên Windows
    `%USERPROFILE%\.workbuddy\mcp.json`. Ghi JSON từ tab
    **Trong ứng dụng** của hộp thoại vào nó, lưu, mở lại WorkBuddy và nhấp **Trust** trong
    danh sách. Block trông như sau:

    ```json
    {
      "mcpServers": {
        "vibe-seller": {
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

![Câu trả lời, với số gian hàng](images/mcp_workbuddy_win_08_verify_answer_en.png)

## Thay đổi hoặc gỡ bỏ

Để tạm dừng, gạt công tắc tắt trong danh sách. Để gỡ, nhấp **+ Add MCP**
lần nữa, xóa mục `"vibe-seller": {…}` trong editor và lưu.

![Xóa mục vibe-seller trong editor](images/mcp_workbuddy_win_10_edit_to_remove_en.png)

![Sau khi gỡ, vibe-seller biến mất khỏi danh sách](images/mcp_workbuddy_win_11_after_remove_en.png)

## Tiếp theo

Xem [Bạn có thể yêu cầu gì](mcp.vi.md#bạn-có-thể-yêu-cầu-gì) để biết nói gì khi đã
kết nối, và [Ví dụ](examples.md) cho các hướng dẫn đầy đủ.

![Demo: điều khiển Vibe Seller từ WorkBuddy — đã tua nhanh lúc chờ](images/mcp_workbuddy_demo_en.gif)
