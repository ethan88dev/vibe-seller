---
description: Cho AI dùng Google Workspace — nhấp Kết nối trong Vibe Seller, tạo key đăng nhập Google một lần trong Google Cloud, đăng nhập bằng tài khoản Google, và AI đọc gửi Gmail, sửa Sheets và Docs, tải lên Drive và thêm sự kiện Calendar. Kèm FAQ.
---

# Google Workspace

Khi đã kết nối, AI làm việc trong tài khoản Google của bạn: nó đọc và
gửi Gmail, đọc và sửa Google Sheets và Docs, tải file lên
Google Drive và thêm sự kiện Calendar. Bạn không cần tự cài gì:
Vibe Seller tải chương trình Google Workspace chính thức của Google và
giữ nó ở phiên bản mới nhất mỗi ngày.

Toàn bộ Vibe Seller kết nối **một** tài khoản Google, và mọi tác vụ trong
team dùng nó, nên **tài khoản công việc riêng là tốt nhất**. Chỉ admin
được kết nối, đăng nhập lại hoặc tắt.

## Kết nối

Bạn cần tài khoản Google và tài khoản admin Vibe Seller. Lần đầu
mất khoảng 10 phút; bước 2 chỉ làm một lần.

### 1. Nhấp Kết nối

Mở **Cài đặt → Tích hợp** trong Vibe Seller và nhấp **Kết nối**
dưới "Google Workspace". Lần đầu, Vibe Seller tải chương trình
chính thức của Google (khoảng 6 MB), thường trong vài giây.

![Nút Kết nối trên hàng Google Workspace](images/gws_connect_en.png)

### 2. Tạo key đăng nhập Google của bạn (một lần)

Google cần một key đăng nhập từ Google Cloud project của chính bạn trước khi
bất cứ thứ gì đăng nhập vào tài khoản của bạn. Nó miễn phí và không cần thẻ
tín dụng. Cài đặt liệt kê từng bước, mỗi bước một link **Mở** tới đúng
trang trong Google Cloud:

![Cài đặt một lần: sáu bước và nút "Chọn file đã tải"](images/gws_setup_en.png)

Mở mọi link **bằng tài khoản Google bạn muốn kết nối**.

**2.1 Tạo project.** Tên nào cũng được, ví dụ "vibe-seller"; nhấp
**Create**. Rồi nhấp tên project ở trên bên trái và đảm bảo
project mới đang được chọn: nếu bạn từng dùng Google Cloud, đôi khi
nó vẫn ở project cũ, và các bước tiếp theo sẽ thay đổi
project đó thay vì project mới.

![Project mới tên vibe-seller; nhấp Create](images/gcp_1_project.png)

**2.2 Bật năm dịch vụ Google** (Gmail, Drive, Sheets, Docs,
Calendar). Kiểm tra trang ghi tên project mới của bạn, nhấp **Next**,
rồi **Enable**, và chờ vài giây cho xác nhận.

![Xác nhận project, nhấp Next](images/gcp_2a_confirm.png)

![Năm dịch vụ; nhấp Enable](images/gcp_2b_enable.png)

**2.3 Cài đặt Google Auth Platform.** Nhấp **Get started**, rồi điền:

![Google Auth Platform chưa cấu hình; nhấp Get started](images/gcp_3a_getstarted.png)

- App name: gì cũng được, ví dụ "Vibe Seller" (Google hiện nó khi bạn
  đăng nhập); User support email: chọn email của bạn từ danh sách. Nhấp
  **Next**.

    ![App name và user support email](images/gcp_3b_appinfo.png)

- Audience: chọn **External**, nhấp **Next**.

    ![Audience: External](images/gcp_3c_external.png)

- Contact information: gõ email của bạn và **nhấn Enter** — nó biến
  thành tag nhỏ — rồi nhấp **Next**.

    ![Email liên hệ thành tag sau khi Enter (email đã làm mờ)](images/gcp_3d_contact.png)

- Tick đồng ý, nhấp **Continue**, rồi **Create**.

    ![Tick đồng ý, nhấp Continue, rồi Create](images/gcp_3e_finish.png)

**2.4 Thêm tài khoản của bạn làm test user.** Trong menu trái mở
**Audience**, tìm **Test users**, nhấp **Add users**, gõ tài khoản
Google bạn muốn kết nối, **nhấn Enter** và nhấp **Save**. Kiểm tra
tài khoản giờ hiện trong danh sách test users; nếu không, nghĩa là
chưa được lưu — thêm lại.

![Add users dưới Test users](images/gcp_4a_testusers.png)

![Gõ tài khoản, nhấn Enter, nhấp Save (email đã làm mờ)](images/gcp_4b_adduser.png)

**2.5 Tạo client và tải file key.** Trong menu trái
mở **Clients**, nhấp **Create client**, chọn **Desktop app** làm
application type (tên nào cũng được) và nhấp **Create**.

![Application type Desktop app; nhấp Create](images/gcp_5b_desktop.png)

Trong cửa sổ mở ra, **nhấp Download JSON ngay lập tức**: khi cửa sổ
đóng, Google không còn cho tải file đó nữa, và bạn
sẽ phải tạo client mới.

![OAuth client đã tạo; nhấp Download JSON (client ID và secret đã làm mờ)](images/gcp_5c_download.png)

**2.6 Chọn file.** Quay lại Vibe Seller, nhấp **Chọn file đã
tải** và chọn file bạn vừa tải (tên nó bắt đầu
bằng "client_secret").

### 3. Đăng nhập bằng Google

Link đăng nhập Google xuất hiện trong Cài đặt. Nhấp nó, và trên trang
mở ra:

1. Chọn tài khoản Google để kết nối.

    ![Chọn tài khoản (tài khoản đã làm mờ)](images/gws_google_choose.png)

2. Google nói "Google hasn't verified this app": đó là app bạn
   tạo ở bước 2. Nhấp **Continue**.

    ![Google hasn't verified this app; nhấp Continue](images/gws_google_unverified.png)

3. Nhấp **Continue** lần nữa.

    ![Đăng nhập vào Vibe Seller; nhấp Continue (tài khoản đã làm mờ)](images/gws_google_signin.png)

4. Tick **Select all** và nhấp **Continue**. Dịch vụ nào không tick là
   dịch vụ AI không dùng được.

    ![Tick Select all, nhấp Continue](images/gws_google_scopes.png)

5. Khi thấy "Success!", đóng trang đó.

    ![Đã đăng nhập](images/gws_google_success.png)

![Link đăng nhập (ô đỏ) và ô địa chỉ bên dưới nó (ảnh chụp trong "Đăng nhập lại"; tài khoản đã làm mờ)](images/gws_signin_en.png)

### 4. Xong

Quay lại Cài đặt, hàng Google Workspace hiện "Đã đăng nhập. Đang hoàn tất
cài đặt…", rồi "Signed in as … · AI có thể dùng" vài giây sau.

![Đã đăng nhập; AI có thể dùng (tài khoản đã làm mờ)](images/gws_done_en.png)

!!! tip "Mở Vibe Seller từ máy tính khác?"

    Sau khi bạn đăng nhập, Google đưa trình duyệt quay về một địa chỉ trên
    **máy tính chạy Vibe Seller**. Nếu bạn mở Cài đặt trên
    máy khác (laptop chẳng hạn), trình duyệt đó hiện "This site
    can't be reached" sau **Continue** cuối. Điều đó là bình thường: copy
    **toàn bộ địa chỉ** từ thanh địa chỉ của nó (bắt đầu bằng
    `http://localhost:`), dán vào ô dưới link đăng nhập và
    nhấp **Gửi**. Nó hoạt động y hệt như bạn đã đăng nhập trên máy
    đó.

    ![Ô cho địa chỉ](images/gws_paste_en.png)

## Thử nó

Tạo tác vụ trong gian hàng bất kỳ, ví dụ "Đọc Google Doc 'New listing
plan' của tôi, kiểm tra lịch tuần này xem có gì về WIDGET-006 không, rồi
tạo Google Doc 'WIDGET-006 launch checklist' liệt kê việc cần làm mỗi
ngày, và gửi tôi link." AI gửi bạn link tới Doc mới khi
xong:

![Google Doc AI tạo: checklist ra mắt theo ngày (dữ liệu demo)](images/gws_demo_doc.png)

## AI làm được gì

AI hành động như tài khoản Google bạn đã kết nối, theo
skill chính thức của Google:

- **Gmail**: đọc mail, phân loại hộp thư, trả lời, forward, gửi mail mới.
- **Google Drive**: tìm, tải xuống và tải lên file, sắp xếp thư mục.
- **Google Sheets / Docs**: đọc, tạo và sửa.
- **Google Calendar**: xem sự kiện và tạo sự kiện mới.

AI chỉ gửi mail, chia sẻ file hay thay đổi tài liệu khi tác vụ
yêu cầu. Các dịch vụ Google khác (Chat, Classroom…) không được ủy quyền,
nên AI không dùng được.

## FAQ

<details markdown="1" id="access-blocked"><summary><b>Google báo "Access blocked"?</b></summary>

Tài khoản Google bạn đăng nhập không phải test user của app, hoặc
bước 2.4 chưa lưu. Trong Google Cloud, mở **Audience** trong menu trái
và kiểm tra tài khoản có trong danh sách **Test users**, rồi nhấp
**Kết nối** trong Cài đặt (hoặc **Đăng nhập lại** nếu đã kết nối).
</details>

<details markdown="1" id="sign-in-expired"><summary><b>Hàng báo "Sign-in expired"?</b></summary>

![Sign-in expired; nhấp Đăng nhập lại](images/gws_expired_en.png)

AI không dùng được Google Workspace cho đến khi bạn nhấp **Đăng nhập lại** và
lặp lại bước 3 — khoảng một phút.

Nguyên nhân thường gặp: app bạn tạo ở bước 2 đang ở "Testing", và
Google kết thúc đăng nhập vào app ở Testing sau 7 ngày. Gỡ quyền truy cập của Vibe
Seller trong third-party connections của Google Account cũng
gây điều tương tự.
</details>

<details markdown="1" id="key-for-a-website"><summary><b>"That key is for a website"?</b></summary>

Client đã được tạo dạng **Web application**. Trong Google Cloud, mở
**Clients**, tạo client mới với application type **Desktop app**,
tải JSON từ cửa sổ mở ra và chọn file đó.
</details>

<details markdown="1"><summary><b>Đóng cửa sổ trước khi tải JSON?</b></summary>

Google chỉ cho tải trong cửa sổ hiện khi client được
tạo. Dưới **Clients**, tạo thêm client **Desktop app** và
nhấp **Download JSON** trong cửa sổ của nó lần này. Bạn có thể xóa
client không dùng.
</details>

<details markdown="1"><summary><b>AI nói một dịch vụ Google chưa được bật?</b></summary>

Dịch vụ đó bị bỏ sót ở bước 2.2, hoặc các bước sau 2.1 đã đi vào
project khác. Mở link bước 2 trong Cài đặt lần nữa, kiểm tra
trang ghi tên project của bạn và cả năm dịch vụ đều bật; mất
vài phút, và bạn không cần đăng nhập lại.
</details>

<details markdown="1"><summary><b>Dùng tài khoản Google khác, hoặc key đăng nhập khác?</b></summary>

Tài khoản khác: nhấp **Đăng nhập lại** trên hàng Google Workspace và
đăng nhập bằng nó (thêm nó làm test user trước). Key khác: nhấp
**Đổi key đăng nhập**, chọn file mới, rồi đăng nhập lại.
</details>

<details markdown="1"><summary><b>Tôi đã tự cài gws và đăng nhập trước đây. Cái đó còn được dùng không?</b></summary>

Công tắc Google Workspace trước đây trong Cài đặt → Tích hợp dùng
công cụ gws bạn tự cài và đăng nhập. Giờ Vibe Seller dùng
bản sao riêng của chương trình chính thức với đăng nhập riêng. Nó **không bao giờ
đọc hay thay đổi** bản sao của bạn hay đăng nhập của nó, và AI không còn
dùng nó. Nếu công tắc đó bật trước khi bạn nâng cấp, hàng Google
Workspace yêu cầu bạn kết nối thêm lần nữa; làm theo các bước trên.
Bản sao của bạn vẫn hoạt động trong terminal như trước.
</details>

<details markdown="1"><summary><b>Máy này có cần truy cập được Google không?</b></summary>

Có. Tải chương trình chính thức, đăng nhập và việc AI dùng
dịch vụ Google đều cần máy chạy Vibe Seller chạm được
GitHub và Google. Nếu bạn thường cần proxy cho việc đó, hãy bật nó
trước.
</details>
