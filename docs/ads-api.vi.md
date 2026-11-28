---
description: Chuyển việc quảng cáo Amazon từ nhấp seller console trong trình duyệt sang Amazon Ads API — so sánh đo lường, liên kết từng bước, điều gì xảy ra sau liên kết, xử lý sự cố (kể cả gỡ liên kết).
---

# Cài đặt Amazon Ads API

Khi đã liên kết, việc quảng cáo Amazon của agent ngừng nhấp qua seller console trong trình duyệt và đi **thẳng qua Ads API** — ổn định hơn cho tinh chỉnh và thao tác hàng loạt. **Hiện chỉ gian hàng Amazon. Mỗi gian hàng ủy quyền riêng.**

Mỗi tích hợp được cấu hình ở đâu và chúng phân chia ra sao: xem [Tổng quan tích hợp](integrations.md).

## Liên kết cho bạn gì

|  | Đường trình duyệt (chưa liên kết) | Ads API (đã liên kết) |
|---|---|---|
| Việc chạy thế nào | Agent nhấp qua console quảng cáo trong trình duyệt gian hàng | Agent gọi API — không trình duyệt |
| Ổn định | Phụ thuộc trang; redesign và tải chậm làm hỏng | Gọi API thuần; thao tác hàng loạt ổn định |
| Lịch sử | Chỉ những gì trang hiện ngay lúc đó | Bid và trạng thái lịch sử, negative, trước/sau của mọi thay đổi (không báo cáo Amazon nào có những thứ này) |
| Nhật ký thay đổi | Không | Service ghi lại mọi lần ghi và kết quả của nó |

Trong thử nghiệm của chúng tôi, cùng một tác vụ quảng cáo giảm từ **147 phút xuống 11**, với ít lỗi hơn nhiều và ít cần người can thiệp hơn nhiều.

Bạn không bao giờ chọn đường cho từng tác vụ — việc định tuyến theo **trạng thái liên kết của gian hàng**: gian hàng đã ủy quyền đi qua API, gian hàng chưa liên kết vẫn đi trình duyệt.

## So sánh đo lường

Một gian hàng (Gian hàng A, marketplace AE), một tác vụ tối ưu quảng cáo chỉ-báo-cáo, một model (MiniMax-M3.1-Flash) — chạy một lần qua Ads API và một lần qua trình duyệt:

| Chỉ số | Đường Ads API | Đường trình duyệt | Tỷ lệ |
|---|---|---|---|
| Tổng thời gian (tạo tác vụ → xong) | **11,1 phút** | 147 phút | 13× |
| Thực thi thuần (không tính chờ-user & tạm dừng ngoài) | **11,0 phút** | 90,5 phút | 8,2× |
| Lượt assistant | **130** | 710 | 5,5× |
| Gọi công cụ (trong đó trình duyệt / ads API) | 69 (0 / **21**) | 361 (**123** lệnh trình duyệt / 0) | 5,2× |
| Token (vào / ra / cache-read) | 0,68M / 0,19M / 15,4M | 2,34M / 0,99M / **151,6M** | cache-read 9,8× |
| Chi phí model ước tính | **≈ 0,45 USD** | ≈ 3,2 USD | 7× |
| Bao phủ campaign | mọi campaign (kể cả zero-spend/paused) | cùng danh sách đầy đủ, tất cả đều drill | **ngang nhau** |
| Đầu ra báo cáo | một báo cáo 24 KB | báo cáo 103 KB + PDF (bảng đầy đủ theo target / theo term) | giàu hơn |
| Gián đoạn | không | 1 câu hỏi người vận hành (breakeven-ACOS) + 1 tạm dừng hạn ngạch model (36 phút) | |

Chi phí ước tính theo giá trả-theo-dùng chính thức của MiniMax-M3.1-Flash tại
thời điểm chạy. Trên gói subscription MiniMax, lần chạy dùng hạn ngạch gói
thay vì tính phí theo token.

Đây là lần chạy nặng: gian hàng có hơn 20 campaign và khoảng 450 search
term, và tác vụ drill vào mọi campaign và mọi term trong 14 ngày
qua. Chi phí tăng gần tương ứng số campaign và term; với
gian hàng thông thường có 10 campaign trở xuống, một lần chạy đường-API khoảng
0,20 USD ước tính cùng cách (ít hơn trên token plan, chỉ vài xu).

![Một tác vụ tối ưu quảng cáo: thời gian đi đâu](images/ads_time_en.png)

Đường trình duyệt mất thời gian ở hai chỗ: **28 phút mở và chờ trang**, so với 13,8 giây cho cả 21 lần gọi API; và vì nó đọc console từng trang một, nó tốn gấp 5,5× số lượt, nên **thời gian LLM cũng tăng từ 10,6 lên 62,1 phút**.

## Điều kiện tiên quyết và liên kết (4 bước)

### Điều kiện tiên quyết

- Tài khoản **admin** vibe-seller (ủy quyền / gỡ chỉ dành cho admin).
- Một gian hàng Amazon (hiện chỉ Amazon được hỗ trợ).
- **Đăng nhập Amazon Seller Central của gian hàng đó** — việc consent phải hoàn tất bên trong môi trường trình duyệt của chính gian hàng (cửa sổ Ziniao, hoặc trình duyệt gian hàng đang dùng).
- **Không có gì để gõ hay cấu hình**: không API key, client id hay secret. Lần đầu trang Tích hợp mở, máy này tự đăng ký với ads service và giữ key trả về dưới dạng mã hóa cục bộ; toàn bộ vòng consent Amazon diễn ra trên tên miền của chính service.

### 1. Mở bảng

`Cài đặt → Tích hợp` → thẻ **Vibe Seller Ads API**. Bảng liệt kê mọi gian hàng, một hàng mỗi cái, kèm trạng thái ủy quyền.

### 2. Nhấp Ủy quyền, copy link

Nhấp **Ủy quyền** cạnh gian hàng:

![Nhấp Ủy quyền cạnh một gian hàng](images/ads_panel_en.png)

Phần link mở ra và link được **copy vào clipboard tự động**:

![Link ủy quyền](images/ads_link_en.png)

Link tồn tại ngắn — trang hiện còn bao nhiêu phút. Hết hạn: nhấp Ủy quyền / Ủy quyền lại để lấy link mới.

### 3. Hoàn tất consent Amazon trong trình duyệt của gian hàng

Mở link đã copy **trong Ziniao (hoặc trình duyệt gian hàng này dùng)**, đăng nhập là seller Amazon của **gian hàng này**, và duyệt.

> ⚠ Kiểm tra tài khoản seller bạn đang đăng nhập là của gian hàng này — nếu không tài khoản sai sẽ bị liên kết vào nó. Consent liên kết bất cứ tài khoản nào đang đăng nhập ở đó, và tài khoản sai trông y hệt thành công.

Đăng nhập là seller của gian hàng, duyệt, và chờ trang thành công. Trang consent nằm trên listwizard.cloud — tên miền nhà cung cấp dịch vụ mà Vibe Seller đã đăng ký với Amazon.

Nếu Ziniao từ chối hiển thị trang, nói nó "có thể chứa nội dung không tuân thủ luật và quy định", xem [Ziniao chặn trang consent](#ziniao-blocked).

### 4. Quay lại và nhấp Xong ủy quyền

![Xong ủy quyền](images/ads_done_en.png)

"✓ Store A authorized" màu xanh nghĩa là thành công — các marketplace nó bao phủ liệt kê ngay sau. Nếu bạn thấy "No authorization for this store yet", consent Amazon chưa xong: hoàn tất nó trong trình duyệt của gian hàng, chờ trang thành công, và nhấp lại.

![Demo: liên kết Ads API](images/ads_bind_en.gif)

### Sau liên kết: tác vụ quảng cáo chạy qua Ads API

Khi đã liên kết, **cứ tạo tác vụ quảng cáo trên gian hàng đó như thường** — vd "Xem quảng cáo tuần qua của gian hàng A và đưa tôi vài gợi ý tối ưu". Tác vụ trên gian hàng đã liên kết tự lấy dữ liệu qua Ads API; gian hàng chưa liên kết vẫn đi qua trình duyệt. Không có gì để chọn hay chỉ định — trạng thái liên kết của gian hàng quyết định, tự động.

**Gian hàng mới liên kết cần khoảng 30 phút để đồng bộ lịch sử** — câu hỏi lịch sử trả lời "đang đồng bộ" cho đến lúc đó và bình thường sau đó; dữ liệu trực tiếp không bị ảnh hưởng.

![Demo: tạo tác vụ quảng cáo sau liên kết và đọc báo cáo (đã tua nhanh)](images/ads_task_en.gif)

![Báo cáo hoàn thành](images/ads_task_result_en.png)

## Xử lý sự cố

<details markdown="1" id="ziniao-blocked"><summary><b>Ziniao nói trang "có thể chứa nội dung không tuân thủ luật và quy định" (您所访问的网页可能涉及不符合相关法律法规和政策的内容)</b></summary>

![Ziniao chặn trang consent](images/ads_ziniao_blocked.png)

Tên miền của trang consent, listwizard.cloud, vẫn đang trong quá trình đăng ký ICP, và Ziniao chặn nó cho đến khi xong. Hãy nhờ hỗ trợ người thật của Ziniao allowlist tên miền:

1. Trong client Ziniao, nhấp **客服** (Support) ở dưới bên trái, rồi **在线咨询** (chat trực tuyến; có người 9:00–22:00 giờ Trung Quốc).

    ![Trung tâm hỗ trợ Ziniao: 客服 ở dưới bên trái, rồi 在线咨询](images/ziniao_support.png){ width="640" }

2. Chủ đề, chọn **紫鸟购买/使用教程** (mua / dùng Ziniao).

    ![Chọn chủ đề 紫鸟购买/使用教程](images/ziniao_support_type.png){ width="420" }

3. Trong chat, gửi **人工** (người thật), rồi nhấp **联系人工客服** (liên hệ người thật).

    ![Gửi 人工, rồi nhấp 联系人工客服](images/ziniao_support_human.png){ width="640" }

4. Gửi agent dòng này, nguyên văn ("https://listwizard.cloud/ là dịch vụ ERP chúng tôi dùng, nhưng không truy cập được — xin hãy allowlist"):

    ```text
    https://listwizard.cloud/ 是我们使用的ERP服务，但是无法访问，帮我们加白
    ```

    ![Nội dung gửi agent (minh họa)](images/ziniao_support_message.png){ width="640" }

5. Khi đã được allowlist, quay lại Vibe Seller, nhấp **Ủy quyền** lần nữa và mở link mới trong Ziniao. Link tồn tại ngắn: nếu hết giờ, nhấp **Ủy quyền** thêm lần nữa để tạo link mới.

Nút 申请人工加白 (yêu cầu allowlist thủ công) của chính trang có thể bị từ chối — hãy tới hỗ trợ người thật của Ziniao thay thế.

</details>

<details markdown="1"><summary><b>Chọn gian hàng nào dùng Ads API thế nào?</b></summary>

Bạn không chọn — nó tự động. Đường đi theo **trạng thái liên kết của gian hàng**: gian hàng liên kết với Ads API lấy dữ liệu quảng cáo qua API, gian hàng chưa liên kết vẫn đi qua trình duyệt. Cứ tạo tác vụ như thường.

</details>

<details markdown="1" id="ads-service-unreachable"><summary><b>Bảng mở với lỗi đỏ "Could not reach the ads service …"</b></summary>

Máy này không chạm được ads service (firewall / proxy / service tạm thời sập). Mở lại trang khi kết nối trở lại — mỗi lần mở chạy lại đồng bộ và đăng ký.

</details>

<details markdown="1" id="not-yet-authorized"><summary><b>"Xong ủy quyền" báo "No authorization for this store yet"</b></summary>

Consent Amazon chưa xong, hoặc bạn nhấp trước trang thành công. Hoàn tất consent trong trình duyệt của gian hàng, rồi nhấp lại.

Nếu Ziniao hiện trang "không tuân thủ luật và quy định" thay vì trang thành công, xem [Ziniao chặn trang consent](#ziniao-blocked).

</details>

<details markdown="1"><summary><b>Tác vụ nói gian hàng chưa liên kết, hoặc ủy quyền đã chết</b></summary>

Nhấp Ủy quyền / Ủy quyền lại trong Cài đặt → Tích hợp.

</details>

<details markdown="1"><summary><b>Tác vụ nói gian hàng phải ủy quyền lại</b></summary>

Grant service nắm đã chết (đổi mật khẩu, hoặc ủy quyền bị thu hồi phía Amazon). Một **con người** ủy quyền lại trong Cài đặt — agent không làm thay bạn được.

</details>

<details markdown="1"><summary><b>Tác vụ nói Amazon đang rate-limit</b></summary>

Chờ và thử lại sau thay vì đốt hạn ngạch vào retry.

</details>

<details markdown="1"><summary><b>Gian hàng mới liên kết trả lời "đang đồng bộ"</b></summary>

Lần kéo lịch sử đầu mất ~30 phút; hỏi lại sau. Dữ liệu trực tiếp không bị ảnh hưởng.

</details>

<details markdown="1"><summary><b>Một gian hàng quảng cáo trên nhiều marketplace</b></summary>

Số liệu được giữ theo marketplace (vd `US` / `AE`). Nói rõ bạn muốn marketplace nào khi hỏi — không gì được đoán, nên số của marketplace A không bao giờ bị đọc nhầm thành của marketplace B.

</details>

<details markdown="1"><summary><b>Link không mở được / đã hết hạn</b></summary>

Thời hạn link là thứ trang hiển thị (không dài), và link phải được mở **bên trong môi trường trình duyệt của chính gian hàng** (cửa sổ Ziniao, hoặc trình duyệt của gian hàng) — không phải trình duyệt hàng ngày của bạn, nếu không bạn có thể liên kết nhầm tài khoản seller. Link hết hạn: nhấp Ủy quyền lần nữa.

</details>

<details markdown="1"><summary><b>Gỡ liên kết gian hàng thế nào?</b></summary>

Nhấp **Thu hồi** trên hàng của gian hàng; phần xác nhận inline nêu rõ hậu quả:

![Thu hồi ủy quyền](images/ads_unbind_en.png)

- Sau khi thu hồi, ads service ngừng làm việc trên quảng cáo của gian hàng này cho máy này và agent **quay về trình duyệt**. Bạn ủy quyền lại bất cứ lúc nào.
- "Cũng xóa lịch sử quảng cáo của gian hàng này" **mặc định tắt** — lịch sử được giữ để lần ủy quyền lại sau tiếp tục từ chỗ dừng. Tick nó để xóa cả lịch sử (nó được giữ cho các máy khác nếu một vibe-seller khác đã ủy quyền cùng tài khoản quảng cáo Amazon).
- Khi không còn gian hàng nào được ủy quyền, skill ads API bị gỡ khỏi workspace.

</details>

<details markdown="1"><summary><b>Bảo mật</b></summary>

Vibe Seller không bao giờ lưu mật khẩu Amazon của bạn. Consent OAuth diễn ra trên tên miền của chính ads service; máy này giữ một installation key mã hóa, thứ không endpoint HTTP nào trả về.

</details>
