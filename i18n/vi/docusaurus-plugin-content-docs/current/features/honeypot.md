---
title: "HoneyPot Discord: kênh bẫy chống bot spam"
heading: "HoneyPot: kênh bẫy chống spammer"
sidebar_label: HoneyPot
description: "Tạo kênh bẫy trên máy chủ Discord: tài khoản bị chiếm và bot spam nhắn vào đó sẽ bị xử phạt, tin nhắn của chúng bị xóa."
keywords: ["kênh bẫy", "bẫy bot", "mồi nhử", "honeypot"]
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Một [tài khoản bị chiếm](/learn/token-grabber) hoặc một bot spam thường đăng cùng một tin nhắn trong mọi kênh của máy chủ Discord. **HoneyPot** của RaidProtect tận dụng điều đó để bắt chúng: đây là một kênh bẫy chống spam nơi **[không ai được nhắn](/learn/honeypot-warming)**. Thành viên thật tránh xa nó, còn ai vẫn đăng bài sẽ bị xử phạt tự động.

<HoneypotMockup />

<InBrief>

- <BotIcon name="HoneyPotWhite" />**Công dụng:** bắt các [tài khoản bị chiếm](/learn/hacked-account) và bot spam liên kết hoặc văn bản.
- <BotIcon name="Sanctions" />**Mặc định:** khi được bật, nó áp dụng softban ngay lập tức.
- <BotIcon name="Settings" />**Nơi cấu hình:** <SettingsPath to={['Bảo vệ', 'HoneyPot']} />

</InBrief>

## <BotIcon name="HoneyPotWhite" />Kênh bẫy hoạt động thế nào? {#working}

Khi bạn bật HoneyPot, RaidProtect tạo một kênh văn bản **ở ngay đầu máy chủ của bạn**, với một cái tên rõ ràng được chọn ngẫu nhiên. Kênh này có ba đặc điểm:

- **Ai cũng có thể viết ở đó**, kể cả các thành viên chưa qua captcha và những người có [vai trò Jail](./sanctions.mdx#jail). Đây là cố ý: một tài khoản bị chiếm hoặc một bot không được phép tránh cái bẫy.
- **Một tin nhắn cảnh báo** (“ĐỪNG GỬI BẤT KỲ TIN NHẮN NÀO Ở ĐÂY”) được đăng khi tạo kênh, kèm một nút “**Translate**” để ai cũng đọc được bằng ngôn ngữ của mình.
- **Một bộ đếm tài khoản bị báo** xuất hiện dưới dạng nút bên cạnh “**Translate**” ngay từ tài khoản đầu tiên bị bắt.

Ngay khi một thành viên đăng bài trong kênh này:

1. RaidProtect áp dụng **hình phạt bạn đã chọn** (cấm, softban, kick, timeout hoặc jail), không gửi tin nhắn riêng cho họ.
2. Các **tin nhắn thành viên này gửi trong 10 phút gần nhất** bị xóa trên toàn máy chủ, để chặn spam nếu nó đã lan sang các kênh khác.
3. Hành động được thêm vào nhật ký kiểm duyệt tự động (lý do: *Spam qua tài khoản người dùng bị xâm phạm*).

Nếu bạn đã chọn một [thời gian chờ trước khi xử phạt](#grace), thành viên trước hết có cơ hội nói rằng đó là nhầm lẫn.

## <BotIcon name="Settings" />Thiết lập HoneyPot {#config}

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Bảo vệ**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**HoneyPot**”.
4. Nhấp vào “**Bật**” ở phía trên bên phải: RaidProtect tạo kênh, chỉnh quyền và đăng tin nhắn cảnh báo.

<Settings start="honeypot" />

Khi kênh đã được tạo, bạn có thể:

- **Tạo lại kênh** (nút bên cạnh “**Kênh HoneyPot**”): xóa kênh cũ và tạo kênh mới, với tên mới. Hữu ích nếu bạn nghĩ có thành viên đã chia sẻ tên kênh bẫy để giúp các tài khoản khác tránh nó.
- **Tắt** (công tắc ở phía trên bên phải): xóa kênh và dừng tính năng.

:::warning Quyền cần thiết
RaidProtect cần các quyền `Quản lý kênh` và `Cấm thành viên`. Nếu thiếu, một khung báo lỗi hiển thị và các nút bị làm xám.
:::

### Mở màn hình bằng /honeypot {#command}

Lệnh `/honeypot` mở thẳng màn hình này, không cần qua `/settings`.

<Command name="/honeypot" />

### Chọn hình phạt {#sanction}

<SettingsPath to={['Bảo vệ', 'HoneyPot', 'Hình phạt áp dụng']} />

Mặc định, HoneyPot áp dụng **Softban**. Đây là lựa chọn cân bằng: nó dọn tin nhắn và đuổi tài khoản bị chiếm, nhưng chủ thật của tài khoản có thể quay lại khi đã bảo mật tài khoản. Có thêm các [hình phạt](/learn/discord-sanctions) khác:

| Hình phạt | Hiệu lực | Thời lượng đề xuất | Khả dụng |
|---|---|---|---|
| **Cấm** | Loại thành viên khỏi máy chủ và xóa tin nhắn gần đây của họ. Tạm thời (mặc định 1 ngày). | Vĩnh viễn, 1 ngày, 7 ngày, 30 ngày | Miễn phí |
| **Softban** | Cấm rồi bỏ cấm: xóa tin nhắn, nhưng thành viên có thể quay lại | Không có | Miễn phí |
| **Đuổi (Kick)** | Loại thành viên, người này có thể quay lại tự do | Không có | <PremiumTag /> |
| **Timeout** | Chặn thành viên phát biểu trong thời gian đã chọn (tối đa 28 ngày nếu không có vai trò Mute) | 5 phút, 1 giờ, 1 ngày, 28 ngày | <PremiumTag /> |
| **Jail** | Cấp [vai trò Jail](./sanctions.mdx#jail) đã cấu hình trên máy chủ của bạn | Vĩnh viễn, 1 giờ, 1 ngày, 7 ngày | <PremiumTag /> |

Với các hình phạt có thời hạn, hãy chọn thời hạn trong bộ chọn “**Thời lượng**” (mặc định 1 ngày), hoặc “**Giá trị tùy chỉnh**” để nhập thời hạn của riêng bạn (ví dụ `5m`, `1h`, `2d`; tối thiểu 1 phút). Bộ chọn bị làm xám với Softban và Kick.

Một hình phạt Cấm hoặc Jail **vĩnh viễn** không tự gỡ. Nếu bạn đổi hình phạt, thời lượng đã chọn được giữ lại khi vẫn khả thi (hình phạt vĩnh viễn không chuyển thành Timeout).

Chỉ **Cấm** và **Softban** cho phép Discord tự xóa gốc các tin nhắn của tài khoản bị chiếm **ở khắp máy chủ** chỉ trong một lần.

<PremiumCard only>

Với các hình phạt khác (Kick, Timeout, Jail), chính RaidProtect xóa tin nhắn.

</PremiumCard>

:::info Khi hình phạt thay đổi
- Một **Jail** chưa có vai trò được cấu hình sẽ trở thành **Timeout**. Bộ chọn cho biết điều này bên dưới hình phạt.
- Nếu máy chủ của bạn có [vai trò Mute](./sanctions.mdx#mute), timeout dài hơn [ngưỡng mute](./sanctions.mdx#mute-threshold) của bạn sẽ đi qua vai trò này.
- Nếu máy chủ của bạn mất Premium, một hình phạt Premium tự động trở về **Softban** ở lần kích hoạt tiếp theo.
:::

### Thời gian chờ trước khi xử phạt {#grace}

<SettingsPath to={['Bảo vệ', 'HoneyPot', 'Thời gian chờ trước khi xử phạt']} />

Một thành viên thiện chí có thể lỡ nhắn vào HoneyPot. **Thời gian chờ trước khi xử phạt** cho họ thời gian báo nhầm trước khi bị xử phạt. Hãy chọn “**Xử phạt ngay lập tức**” (mặc định) hoặc “**Hỏi trước, xử phạt sau**” 30 giây, 1 phút, 2 phút hoặc 5 phút.

Với một thời gian chờ:

- tin nhắn bị **gỡ** và thành viên được **đề cập** trong kênh bẫy, kèm nút “**Đây là nhầm lẫn**”;
- chỉ thành viên này nhấp được nút. Nếu nhấp kịp lúc, không có hình phạt nào được áp dụng;
- nếu không nhấp trước khi hết thời gian chờ, hình phạt sẽ được áp dụng.

:::info
Một bot spam thường đăng cùng một nội dung ở khắp nơi. Một tài khoản đăng **cùng một tin nhắn** ở nơi khác sẽ bị xử phạt **ngay lập tức**, không chờ đợi.
:::

### Thành viên được bỏ qua {#ignore}

<SettingsPath to={['Bảo vệ', 'HoneyPot', 'Thành viên được bỏ qua']} />

Chọn **ai không bị xử phạt** khi nhắn trong HoneyPot:

- “**Không ai (trừ các thành viên không thể kiểm duyệt)**” *(mặc định)*: mọi người đều bị xử phạt, kể cả đội ngũ. Chỉ những thành viên mà bot không thể kiểm duyệt (vai trò cao hơn vai trò của RaidProtect) mới tự động được miễn.
- “**Đội ngũ (Quản trị / Quản lý máy chủ / Quản lý kênh)**”: các thành viên có quyền `Quản trị viên`, `Quản lý máy chủ` hoặc `Quản lý kênh` không bị xử phạt.
- “**Thành viên được Chống spam bỏ qua**”: RaidProtect dùng lại các vai trò và thành viên được bỏ qua của [Chống spam](./anti-spam.mdx#ignore). Nếu danh sách này trống, các thành viên có quyền `Quản trị viên`, `Quản lý máy chủ` hoặc `Quản lý tin nhắn` sẽ được bỏ qua.

Trong mọi trường hợp, RaidProtect **không bao giờ tự xử phạt mình hay các bot khác**: bot không kích hoạt HoneyPot.

## <BotIcon name="ScamLens" />HoneyPot và ScamLens: ai làm gì? {#scamlens-combo}

**[ScamLens](./scam-images.md)** là công cụ chống lừa đảo của RaidProtect. Nó được bật mặc định trên máy chủ của bạn, không cần cấu hình: nó phân tích hình ảnh, xóa những hình lừa đảo đã biết (crypto, giveaway giả, khuyến mãi casino giả) và xử phạt tài khoản bị chiếm, với độ tin cậy rất cao.

Với lừa đảo bằng hình ảnh, ScamLens đã quá đủ. HoneyPot bổ sung cho nó nếu bạn muốn an toàn tối đa và chặn **các loại spam khác**. Khi cả hai cùng bật:

- **ScamLens đi trước.** Nếu hình ảnh đăng trong HoneyPot đã được biết, chính ScamLens xóa tin nhắn và xử phạt tài khoản bị chiếm; hình phạt của HoneyPot không áp dụng thêm. Nếu ScamLens xóa tin nhắn mà không xử phạt, HoneyPot xử phạt ngay, không có [thời gian chờ](#grace).
- **HoneyPot tiếp quản** mọi thứ còn lại: hình ảnh mới chưa được biết, spam liên kết, nhắc đến hàng loạt, raid bằng văn bản, bot.
- **Mỗi hình ảnh mới bị một HoneyPot bắt được sẽ làm giàu thêm cho ScamLens**, và sau đó ScamLens có thể chặn nó trên mọi máy chủ được bảo vệ.
- **ScamLens theo HoneyPot của bạn**: chừng nào bạn chưa đặt cho nó thiết lập riêng, nó áp dụng [hình phạt và thời lượng](./scam-images.md#config) của HoneyPot của bạn.

## Câu hỏi thường gặp {#faq}

### Làm sao để chặn bot spam trên Discord?

Bật HoneyPot trong `/settings`, thẻ Bảo vệ: một bot đăng trong mọi kênh cũng sẽ nhắn vào kênh bẫy và bị xử phạt tự động. [Chống spam](./anti-spam.mdx) lo các thành viên gửi quá nhiều tin nhắn ở các kênh khác, còn [ScamLens](./scam-images.md) lo các hình ảnh lừa đảo.

### Làm sao để tạo kênh HoneyPot trên Discord?

Bạn không cần tự tạo kênh. Dùng lệnh `/honeypot`, rồi nhấp “**Bật**”: RaidProtect tạo kênh bẫy ở đầu máy chủ, chỉnh quyền và đăng tin nhắn cảnh báo vào đó.

### HoneyPot có miễn phí không?

Có. Kênh bẫy miễn phí, với Softban hoặc Cấm làm hình phạt. Kick, Timeout và Jail dành riêng cho các máy chủ [Premium](/premium).

### HoneyPot có hữu ích nếu tôi đã có ScamLens không?

Với các vụ lừa đảo bằng hình ảnh, ScamLens là quá đủ: nó hoạt động mặc định và tự phát hiện, xóa và xử phạt. HoneyPot chủ yếu hữu ích để chặn các loại spam khác, như spam liên kết, raid bằng văn bản và bot.

### HoneyPot áp dụng hình phạt nào?

Mặc định là Softban. Bạn có thể chọn hình phạt khác: Cấm và Softban là miễn phí, còn Kick, Timeout và Jail dành riêng cho các máy chủ Premium. Hình phạt Cấm của HoneyPot kéo dài mặc định 1 ngày, bạn có thể đổi thời lượng này.

### Một thành viên lỡ nhắn vào HoneyPot, phải làm gì?

Bật thời gian chờ trước khi xử phạt: tin nhắn bị gỡ, thành viên được đề cập và có từ 30 giây đến 5 phút để nhấp “**Đây là nhầm lẫn**”. Nếu nhấp kịp lúc, họ không bị xử phạt. Ngược lại, tài khoản đã đăng cùng tin nhắn ở nơi khác bị xử phạt ngay.

### Thành viên đội ngũ có bị xử phạt nếu nhắn vào HoneyPot không?

Tùy vào tùy chọn “**Thành viên được bỏ qua**”. Mặc định, mọi người đều bị xử phạt, kể cả đội ngũ. RaidProtect không bao giờ tự xử phạt mình, và các bot không bao giờ kích hoạt cái bẫy.

### Tin nhắn của tài khoản bị HoneyPot bắt sẽ ra sao?

Ngoài hình phạt, các tin nhắn do thành viên này gửi trong 10 phút gần nhất bị xóa trên toàn máy chủ, để chặn spam nếu nó đã lan sang các kênh khác.
