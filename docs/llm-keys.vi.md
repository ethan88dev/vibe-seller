---
description: Cấu hình model AI — đăng ký ở đâu, nhấp vào đâu để tạo key, trả theo dùng vs gói, và preset nào trong Vibe Seller cho DeepSeek, Kimi, MiniMax, GLM, Qwen, Xiaomi MiMo và Claude.
---

# Cấu hình model AI

!!! note "Đây là key của nhà cung cấp model"
    Trang này nói về API key từ **nhà cung cấp model** như DeepSeek hay Claude. Bạn nhập chúng trong Cài đặt → AI để Vibe Seller gọi model.
    Chúng không phải API key của Vibe Seller tạo trong Cài đặt → Tích hợp → API keys — những key đó cho công cụ AI bên ngoài như Claude hay Codex kết nối vào Vibe Seller; xem [Cài đặt MCP](mcp.md).

Bản thân Vibe Seller miễn phí; model AI làm việc chạy trên **API key
của chính bạn**. Hãy xem nó như mật khẩu cộng tài khoản thanh toán mà nhà cung cấp model cấp cho
bạn: Vibe Seller dùng nó để gọi model, và chi phí ghi vào tài khoản
của bạn tại nhà cung cấp đó.

Trang này trình bày ba điều cho mỗi nhà cung cấp: **đăng ký ở đâu,
nhấp vào đâu để tạo key, và chọn preset nào trong Vibe Seller**. Mới bắt đầu?
Hãy xem "Nhà cung cấp nào?" bên dưới.

**Mục lục**

- [Nhà cung cấp nào?](#which-provider)
- [Quy trình chung](#the-general-flow)
- Lấy key, theo từng nhà cung cấp:
    - [DeepSeek](#deepseek)
    - [Kimi](#kimi)
    - [MiniMax](#minimax)
    - [Zhipu GLM](#zhipu-glm)
    - [Qwen (Alibaba Cloud Model Studio)](#qwen-alibaba-cloud-model-studio)
    - [Xiaomi MiMo](#xiaomi-mimo)
    - [Claude](#claude)
- [FAQ](#faq)

## Nhà cung cấp nào? {#which-provider}

| Tình huống của bạn | Gợi ý |
|---|---|
| Lần đầu, chỉ muốn thử | **DeepSeek**: đăng ký, nạp vài đô, trả theo dùng, không phí tháng |
| Claude Code trên máy này đã đăng nhập subscription Claude | **Không cần key** — dùng lại nó, xem [Claude](#claude) |
| Chạy mỗi ngày, dùng nhiều, muốn rẻ hơn | Mua một **gói** (Token Plan / Coding Plan / M Plan) từ một nhà cung cấp |
| Tài khoản của bạn ngoài Trung Quốc đại lục | Kimi, MiniMax, GLM, Qwen và MiMo đều có bản quốc tế — chỉ cần chọn tùy chọn "International" (với MiMo: Singapore / Europe) |

### Trả theo dùng vs gói

- **Trả theo dùng**: nạp tiền, rồi trả cho token (văn bản model đọc
  và viết) bạn thực sự dùng.
- **Gói** (Token Plan / Coding Plan / M Plan, v.v.): giá cố định hàng tháng cho
  một hạn ngạch, thường giới hạn bởi cả cửa sổ 5 giờ luân phiên và giới hạn tuần;
  rẻ hơn mỗi token nếu bạn dùng nhiều.
- **Key gói và key trả-theo-dùng là hai key khác nhau**, từ các
  trang khác nhau trong console, và không thay thế cho nhau được. Khi Vibe Seller có
  preset có chữ "Plan" trong tên, key gói cần preset đó.

## Quy trình chung {#the-general-flow}

Mọi nhà cung cấp đều theo các bước này; các mục bên dưới chỉ nêu phần khác biệt:

1. **Đăng ký** trên trang của nhà cung cấp (nền tảng Trung Quốc đại lục thường yêu cầu
   số điện thoại và có thể bắt xác minh danh tính trước khi thanh toán).
2. **Nạp tiền** (trả theo dùng) hoặc **mua gói**.
3. **Tạo API key** trong console và **copy ngay lập tức** — nhiều
   nhà cung cấp chỉ hiện đầy đủ một lần.
4. Trong Vibe Seller: `Cài đặt → AI`, rồi nhấp **Tạo Profile** ở góc trên
   phải của "AI Profiles".
5. Dưới "Environment Presets", nhấp nhà cung cấp. Mọi nhà cung cấp trừ
   DeepSeek mở một hàng tùy chọn thứ hai (China / International,
   trả-theo-dùng / gói) — chọn cái khớp với key của bạn.
6. Dán key vào **API Key**. Model, endpoint và phần còn lại được điền
   bởi tùy chọn bạn chọn — **không cần đổi**.
7. Giữ **Dùng làm mặc định sau khi tạo** bật, và nhấp **Tạo**.

Khi bạn nhấp Tạo, Vibe Seller trước tiên **kiểm tra kết nối** (nút
hiện "Đang kiểm tra kết nối…") bằng cách gửi một request thật rất nhỏ với key của bạn. Nó
chỉ lưu khi thành công; nếu không nó hiện "Kiểm tra kết nối thất bại" kèm
lý do của nhà cung cấp — xem [FAQ](#faq).

![Hộp thoại Tạo Profile với preset DeepSeek đã chọn và key đã dán](images/vibeseller_create_profile_en.png)

Nhấp một nhà cung cấp sẽ mở hàng thứ hai của nó — ví dụ Alibaba Cloud:

![Sáu tùy chọn dưới Alibaba Cloud](images/vibeseller_preset_variants_en.png)

Tùy chọn nào đi với key nào:

| Nhà cung cấp | Key trả-theo-dùng → chọn | Key gói → chọn |
|---|---|---|
| DeepSeek | `DeepSeek` | (không có gói) |
| Kimi (China) | `Kimi › Pay-as-you-go (China)` | `Kimi › Kimi Code (membership)` |
| Kimi (quốc tế) | `Kimi › Pay-as-you-go (International)` | `Kimi › Kimi Code (membership)` |
| MiniMax (China) | `MiniMax › China` | `MiniMax › China` — cùng tùy chọn; dán key khớp với cách bạn trả |
| MiniMax (quốc tế) | `MiniMax › International` | `MiniMax › International` — giống nhau |
| Zhipu GLM (China) | `GLM › China` | `GLM › China` — cùng tùy chọn; dán key tương ứng |
| Z.AI (GLM quốc tế) | `GLM › International` | `GLM › International` — giống nhau |
| Qwen (China) | `Alibaba Cloud › Pay-as-you-go (China)` | `Alibaba Cloud › Coding Plan (China)` hoặc `Token Plan (China)` — **tùy gói bạn mua** |
| Qwen (quốc tế) | `Alibaba Cloud › Pay-as-you-go (International)` | `Alibaba Cloud › Coding Plan (International)` hoặc `Token Plan (International)` |
| Xiaomi MiMo | `MiMo › Pay-as-you-go` | `MiMo › Token Plan (China cluster)`; tài khoản Singapore / Europe chọn `Singapore cluster` / `Europe cluster` |
| Claude | profile `Claude` built-in | profile `Claude` built-in |

## DeepSeek {#deepseek}

**Chỉ trả theo dùng — DeepSeek không có gói.** Phù hợp để thử lần đầu với vài
đô.

**Trả theo dùng:**

1. Mở [DeepSeek Platform](https://platform.deepseek.com/), đăng ký và đăng
   nhập. Nếu nó yêu cầu xác minh danh tính, làm theo hướng dẫn.
2. Trong menu trái nhấp **充值** (Nạp tiền — [trang nạp](https://platform.deepseek.com/top_up)),
   chọn số tiền và phương thức thanh toán, rồi nhấp 去支付 (Thanh toán).

    ![Trang nạp tiền DeepSeek](images/deepseek_topup_zh.png)

3. Trong menu trái nhấp **API keys** ([trang API Keys](https://platform.deepseek.com/api_keys)),
   rồi **创建 API key** (Tạo API key) ở góc trên phải.

    ![Trang API keys DeepSeek với "Create API key" ở góc trên phải](images/deepseek_apikeys_zh.png)

4. Đặt tên cho key (vd `vibe-seller`), nhấp **创建** (Tạo), và
   **copy ngay lập tức** — DeepSeek chỉ hiện key khi tạo.

    ![Hộp thoại Create API key](images/deepseek_create_zh.png)

5. Trong Vibe Seller chọn preset **DeepSeek**, dán key, tạo.

**Cạm bẫy**: số dư trống trả về `402 Insufficient Balance` — nạp thêm.
Tài liệu chính thức: [mã lỗi](https://api-docs.deepseek.com/quick_start/error_code).

## Kimi {#kimi}

Kimi có cả hai, nhưng **hai key đến từ hai nền tảng khác nhau**, nên
nhấp **Kimi ›** trong Vibe Seller hiện ba tùy chọn.

**Gói (Kimi Code, thuộc membership Kimi):**

1. Mua membership trên [trang Kimi membership](https://www.kimi.com/membership/pricing).
   **Không phải hạng nào cũng gồm Kimi Code** — kiểm tra trang trước khi mua.
2. Mở [Kimi Code Console](https://www.kimi.com/code/console), nhấp
   **Create API Key**, nhập tên, xác nhận, và **copy ngay** — khi
   hộp thoại đóng, không thể xem lại key đầy đủ.
3. Trong Vibe Seller chọn **Kimi › Kimi Code (membership)**, dán key,
   tạo.

**Trả theo dùng (Kimi API Platform):**

1. Đăng ký trên [Kimi API Platform](https://platform.kimi.ai/), nạp tiền, và
   tạo và copy key trên trang [API Keys](https://platform.kimi.ai/console/api-keys)
   (tài khoản China: [platform.kimi.com](https://platform.kimi.com/console/api-keys)).
2. Trong Vibe Seller chọn **Kimi › Pay-as-you-go (International)** (tài khoản
   China: **Pay-as-you-go (China)**), dán key, tạo.

**Cạm bẫy**: key và tùy chọn phải đến từ cùng một nền tảng — key Kimi
Code chỉ hoạt động với `Kimi Code (membership)`, key platform chỉ với
`Pay-as-you-go`, và key nền tảng China với China, key quốc tế với
International. Gặp 401, kiểm tra điều này trước.

## MiniMax {#minimax}

MiniMax có cả hai; gói của nó gọi là **M Plan** (trước là Token Plan). **Hai
key nằm trên các trang console khác nhau và không thay thế cho nhau.** Tuy nhiên chúng dùng
cùng endpoint, nên trong Vibe Seller cả hai đều vào cùng một tùy chọn
(**MiniMax › China** cho tài khoản China) — key bạn dán quyết định cách bạn bị
tính phí. Tài khoản China đăng ký trên [MiniMax Open Platform](https://platform.minimax.cn/).

**Trả theo dùng:**

1. Nạp tiền dưới **费用管理 → 账户钱包** (Billing → Wallet —
   [trang số dư](https://platform.minimax.cn/user-center/payment/balance)).
2. Vào **API 管理 → API Key** ([trang API Key](https://platform.minimax.cn/user-center/basic-information/interface-key)),
   nhấp **创建 API Key** ở góc trên phải, và copy nó.

    ![Trang MiniMax API Key với "Create API Key" ở góc trên phải](images/minimax_interface_key_zh.png)

3. Trong Vibe Seller chọn **MiniMax › China**, dán, tạo.

**Gói (M Plan):**

1. Chọn hạng và thanh toán trên [trang chi tiết gói](https://platform.minimax.cn/console/plan).
2. Mở **个人订阅 → 套餐管理** (Subscription → Plan management).
   **订阅 Key** (Subscription Key) ở dưới cùng là key gói của bạn: một key mỗi
   tài khoản, hiện bị che; dùng biểu tượng copy để copy, và **重置 Key** (Reset
   Key) nếu nó bị lộ. Chính trang ghi rằng Subscription Key và
   API key trả-theo-dùng không thay thế cho nhau.

    ![Trang quản lý gói MiniMax hiển thị Subscription Key](images/minimax_plan_key_zh.png)

3. Trong Vibe Seller chọn cùng **MiniMax › China**, dán Subscription
   Key, tạo.

**Tài khoản quốc tế**: đăng ký tại [platform.minimax.io](https://platform.minimax.io/);
menu là `API Keys > Create new secret key` (trả theo dùng) và
`Billing > M Plan` (gói). Key quốc tế chỉ hoạt động trên endpoint
quốc tế, nên với cả hai key hãy chọn **MiniMax › International**.

Tài liệu chính thức: [Prerequisites](https://platform.minimax.io/docs/guides/quickstart-preparation).

## Zhipu GLM {#zhipu-glm}

Người dùng China dùng **nền tảng Zhipu BigModel** (preset `GLM › China`); người dùng
ngoài China dùng **Z.AI** (preset `GLM › International`). Cả hai có
trả-theo-dùng và GLM Coding Plan. **Hai key đến từ các trang khác nhau
và không thay thế cho nhau**; trong Vibe Seller cả hai vào cùng preset, và
key bạn dán quyết định nó tính phí vào đâu.

### China: Zhipu BigModel

Nhấp "Register/Login" ở góc trên phải của [Zhipu BigModel](https://open.bigmodel.cn).
Xác minh danh tính không bắt buộc để gọi API, nhưng Zhipu khuyến nghị
[làm nó](https://open.bigmodel.cn/usercenter/auth).

**Trả theo dùng:** nạp tiền, rồi trên [trang API key chuẩn](https://bigmodel.cn/usercenter/proj-mgmt/apikeys)
nhấp **新建API Key** ở góc trên phải. Thông báo trên cùng
trang ghi rằng key tạo ở đó chỉ dành cho API chuẩn (trả theo dùng).

![Trang API key chuẩn BigModel với "New API Key" ở góc trên phải](images/glm_bigmodel_apikeys_zh.png)

**Gói (GLM Coding Plan):** mua bằng **立即订阅** (Subscribe now) dưới
**Coding Plan → 套餐概览** (Plan Overview); sau khi đăng ký, tạo key dưới
**Personal Coding Plan → Plan Overview** (thành viên team: **Team Coding Plan → My
Plan**).

![Tổng quan Coding Plan BigModel với nút "Subscribe now"](images/glm_bigmodel_codingplan_zh.png)

Cả hai key: trong Vibe Seller nhấp **GLM ›**, rồi **China**, dán, tạo.

### Quốc tế: Z.AI

Đăng ký hoặc đăng nhập trên [Z.AI Open Platform](https://z.ai/model-api).

**Trả theo dùng:** tạo key dưới **Standard API Key** trên trang
[API Keys](https://z.ai/manage-apikey/apikey-list).

**Gói (GLM Coding Plan):** đăng ký trên [trang gói](https://z.ai/subscribe),
rồi tạo key dưới **Personal Coding Plan** trên trang
[API Keys](https://z.ai/manage-apikey/apikey-list) (gói team:
[Team Coding Plan → My Plan](https://z.ai/manage-apikey/coding-plan/team/my-plan)).

Cả hai key: trong Vibe Seller nhấp **GLM ›**, rồi **International**, dán, tạo.

## Qwen (Alibaba Cloud Model Studio) {#qwen-alibaba-cloud-model-studio}

Model Studio (Bailian) có trả-theo-dùng và hai gói (Coding Plan, Token
Plan), mỗi cái trên trang China và trang quốc tế (Singapore). **Mỗi
loại key có trang riêng và endpoint riêng, và chúng phải khớp**, nên
nhấp **Alibaba Cloud ›** trong Vibe Seller hiện sáu tùy chọn: ba cách
trả × China / International.

**Trả theo dùng:**

1. Mở [Bailian console → API Key](https://bailian.console.aliyun.com/cn-beijing/model/settings/api-key)
   và **chọn đúng region ở thanh trên cùng trước** (vd 华北2（北京）,
   North China 2 (Beijing) — key không hoạt động xuyên region).
2. Trong mục 按量付费 (trả theo dùng) nhấp **创建API-KEY** (Tạo
   API key), để owner account và workspace mặc định, đặt
   quyền thành **All**, nhấp **OK**.

    ![Trang Bailian API Key: bộ chọn region trên cùng, "Create API key" trong mục trả theo dùng](images/qwen_bailian_apikey_zh.png)

3. **Copy hoặc tải nó ngay** — key mới chỉ hiện đầy đủ một lần. Key
   bắt đầu bằng `sk-`.
4. Trong Vibe Seller nhấp **Alibaba Cloud ›**, chọn **Pay-as-you-go (China)**,
   dán, tạo. Tài khoản quốc tế (Singapore) tạo key trên trang API
   Key của [Model Studio console](https://modelstudio.console.alibabacloud.com/) quốc tế,
   và chọn **Pay-as-you-go (International)**.

**Gói (Coding Plan):** mua trên [trang Coding Plan](https://bailian.console.aliyun.com/cn-beijing/subscription/coding-plan);
key chuyên dụng (bắt đầu bằng `sk-sp-`) nằm trên cùng trang. Trong Vibe Seller
chọn **Alibaba Cloud › Coding Plan (China)**. Trang quốc tế: mua trên
[trang Coding Plan ap-southeast-1](https://modelstudio.console.alibabacloud.com/ap-southeast-1/subscription/coding-plan)
và chọn **Coding Plan (International)**.

**Gói (Token Plan):** mua từ **TokenPlan** trong thanh điều hướng trên của Bailian
(bản personal hoặc team). Sau khi mua, dùng "Create or view API Key" trên
[trang personal Token Plan](https://bailian.console.aliyun.com/cn-beijing/subscription/token-plan/personal);
với team, admin gán seat trong [quản lý thành viên](https://bailian.console.aliyun.com/cn-beijing/subscription/uac-admin/organization/members/list).
Trong Vibe Seller chọn **Alibaba Cloud › Token Plan (China)**. Trang quốc tế:
lấy key trên [trang personal Token Plan](https://modelstudio.console.alibabacloud.com/subscription/token-plan/personal)
và chọn **Token Plan (International)**.

![Trang mua Token Plan Bailian (bản personal / team)](images/qwen_tokenplan_zh.png)

**Cạm bẫy**:

- **`401 invalid_api_key` hầu như luôn nghĩa là key và tùy chọn không
  khớp** — vd key Coding Plan `sk-sp-` trên tùy chọn trả-theo-dùng, hoặc
  key quốc tế trên tùy chọn China. Tạo lại profile với
  tùy chọn khớp.

Tài liệu chính thức: [Get an API key (zh)](https://help.aliyun.com/zh/model-studio/get-api-key).

## Xiaomi MiMo {#xiaomi-mimo}

MiMo có cả hai. **Hai key không thay thế cho nhau và dùng endpoint
khác nhau**, và Token Plan chia thành cluster China, Singapore và Europe,
nên nhấp **MiMo ›** trong Vibe Seller hiện bốn tùy chọn. Đăng nhập vào
[MiMo API Platform](https://platform.xiaomimimo.com/) bằng tài khoản Xiaomi (bạn
có thể đăng ký từ trang đăng nhập). **Người dùng ở Trung Quốc đại lục phải hoàn tất
xác minh danh tính** (cá nhân hoặc doanh nghiệp) trước khi nạp tiền hay mua
gói.

**Trả theo dùng:**

1. Nạp tiền dưới **账户余额** (Account Balance — [trang số dư](https://platform.xiaomimimo.com/#/console/balance);
   nước ngoài: Apple Pay, Google Pay, thẻ).
2. Dưới **API Keys** ([trang API Keys](https://platform.xiaomimimo.com/#/console/api-keys))
   nhấp **新建 API Key** ở góc trên phải — key bắt đầu bằng
   `sk-`.

    ![Trang API Keys console MiMo với "New API Key" ở góc trên phải](images/mimo_apikeys_zh.png)

3. Trong Vibe Seller chọn **MiMo › Pay-as-you-go**, dán, tạo.

**Gói (Token Plan):**

1. Dưới **Token Plan** trong menu trái, chọn bản personal hoặc team
   và một hạng, và nhấp 立即订阅 (Subscribe now). Số dư tài khoản không trả được cho
   Token Plan; nó được mua riêng.

    ![Trang đăng ký Token Plan console MiMo](images/mimo_tokenplan_zh.png)

2. Lấy key chuyên dụng trên [trang quản lý Token Plan](https://platform.xiaomimimo.com/#/console/plan-manage)
   (`tp-` cho cá nhân, `ttp-` cho team; gói team cần gán seat
   trước). Cùng trang hiện Base URL của bạn: `token-plan-cn` là cluster
   China, `token-plan-sgp` Singapore, `token-plan-ams` Europe.
3. Trong Vibe Seller chọn tùy chọn theo cluster của bạn — **MiMo › Token Plan (China
   cluster)** / **Token Plan (Singapore cluster)** / **Token Plan (Europe
   cluster)** — dán, tạo.

**Cạm bẫy**:

- Key trả-theo-dùng `sk-` và key gói `tp-`/`ttp-` không đổi chỗ cho nhau — hãy chọn
  tùy chọn khớp; key Token Plan trên sai cluster cũng không kết nối được.

Tài liệu chính thức: [First API call](https://mimo.mi.com/docs/quick-start/summary/first-api-call).

## Claude {#claude}

Dù theo cách nào, bạn **đăng nhập Claude Code trên
máy này** và profile **Claude** built-in của Vibe Seller ("Môi trường mặc định
hệ thống") dùng đăng nhập đó — **không có key nào dán vào Vibe Seller**.

**Trả theo dùng (Claude Console):** đăng ký trên [Claude Console](https://platform.claude.com/)
và nạp credit dưới [Billing](https://platform.claude.com/settings/billing)
(key nằm trên trang [API keys](https://platform.claude.com/settings/keys)).
Cách đơn giản nhất là chọn tài khoản Console ở bước 2 bên dưới; Claude Code
tự xử lý key cho bạn.

**Gói (subscription Claude Pro / Max):** đăng ký trên [trang giá](https://claude.com/pricing),
rồi đăng nhập bằng tài khoản claude.ai ở bước 2 bên dưới.

Đăng nhập:

1. Cài Claude Code theo [hướng dẫn cài đặt chính thức](https://code.claude.com/docs/en/setup).
2. Chạy `claude` trong terminal; trang đăng nhập trình duyệt mở ra. Chọn tài khoản claude.ai
   hoặc tài khoản Console, tùy cách bạn trả.
3. Khi terminal hiện `Login successful`, bạn xong.
4. Quay lại Vibe Seller, `Cài đặt → AI`: nếu hàng "Claude" không có
   dấu **★ Default**, nhấp **Đặt làm mặc định**.

![Cài đặt → AI: profile Claude built-in được đánh dấu "★ Default"](images/vibeseller_claude_default_en.png)

**Cạm bẫy**:

- Claude chỉ khả dụng ở [các quốc gia và vùng được hỗ trợ](https://platform.claude.com/docs/en/api/supported-regions);
  kiểm tra trước khi đăng ký.
- Nếu bạn dùng cc-switch hoặc công cụ tương tự, hoặc có `ANTHROPIC_API_KEY` trong
  môi trường, profile Default dùng cái đó thay vì đăng nhập của bạn. Gõ
  `/status` trong Claude Code để xem credential nào đang hoạt động. Các profile
  khác không bị cc-switch ảnh hưởng; chúng dùng key riêng.

Tài liệu chính thức: [Claude Code authentication](https://code.claude.com/docs/en/authentication),
[Claude API overview](https://platform.claude.com/docs/en/api/overview).

## FAQ {#faq}

<details markdown="1">
<summary><b>Key chỉ hiện một lần và tôi chưa copy</b></summary>

Bạn không lấy lại được, và cũng không cần. **Xóa** key đó trong
console của nhà cung cấp, **tạo key mới**, và copy cẩn thận lần này.

</details>

<details markdown="1">
<summary><b>Tôi lỡ chia sẻ key / dán nó vào nhóm chat</b></summary>

Ngay lập tức **xóa (hoặc vô hiệu / reset) key đó** trong console
của nhà cung cấp và tạo key mới. Rồi trong Vibe Seller `Cài đặt → AI`, tìm profile
đang dùng nó, nhấp **Sửa**, dán key mới vào **API Key**, và nhấp **Lưu**.
Key bị lộ cho phép bất cứ ai tiêu tiền của bạn — đừng chần chừ.

</details>

<details markdown="1" id="auth-failed">
<summary><b>Kiểm tra kết nối báo 401 / xác thực thất bại</b></summary>

Kiểm tra theo thứ tự:

1. Key được copy đầy đủ (không dấu cách thừa, không bị cắt).
2. Key chưa bị xóa hoặc hết hạn.
3. **Key khớp với preset** — phổ biến nhất: key gói trên preset trả-theo-dùng,
   hoặc key quốc tế trên preset China.

</details>

<details markdown="1" id="balance-or-quota">
<summary><b>Số dư không đủ (402) / hết hạn ngạch (429)</b></summary>

- **Số dư không đủ**: tài khoản trả-theo-dùng đã cạn — nạp thêm.
- **429**: quá nhiều request, hoặc **hạn ngạch gói của bạn đã hết** (giới hạn 5 giờ hoặc
  tuần). Chờ nó quay lại, hoặc nâng cấp; nếu gấp, tạo
  profile cho nhà cung cấp khác trong Vibe Seller để dùng tạm.

</details>

<details markdown="1">
<summary><b>Tôi chọn sai preset cho key gói</b></summary>

Profile đã tồn tại không đổi preset được khi sửa. Nhấp **Tạo
Profile**, chọn preset **đúng**, dán key, tạo, rồi xóa cái
sai.

</details>

<details markdown="1">
<summary><b>Key được lưu ở đâu? Có an toàn không?</b></summary>

Key nằm trong Vibe Seller trên chính máy của bạn, được mã hóa, và không bao giờ
được tải lên đâu; máy của bạn gửi nó thẳng tới nhà cung cấp khi gọi
model.

</details>
