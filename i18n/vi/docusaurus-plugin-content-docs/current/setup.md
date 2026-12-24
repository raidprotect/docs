---
title: "Cài đặt bot RaidProtect cho máy chủ Discord"
sidebar_label: Cài đặt
description: "Cài RaidProtect cho máy chủ Discord trong vài phút: trình hướng dẫn /setup bật các biện pháp bảo vệ khuyến nghị, /settings chỉnh phần còn lại."
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Cài đặt RaidProtect trên máy chủ Discord","description":"Cài đặt và cấu hình bot bảo vệ RaidProtect bằng các lệnh /setup và /settings.","step":[{"@type":"HowToStep","position":1,"name":"Chạy /setup","text":"Gõ /setup trong một kênh nơi bot hoạt động để mở trình hướng dẫn cài đặt."},{"@type":"HowToStep","position":2,"name":"Chọn các biện pháp bảo vệ","text":"Duyệt qua các phần Chung, Thành viên mới, Bảo vệ và Kiểm duyệt. Các biện pháp khuyến nghị cho máy chủ của bạn đã được đánh dấu sẵn: hãy điều chỉnh chúng."},{"@type":"HowToStep","position":3,"name":"Xác nhận bản tóm tắt","text":"Bot hiển thị bản tóm tắt những gì nó sẽ tạo, sửa và thiết lập. Nhấp “Cài đặt” để áp dụng."},{"@type":"HowToStep","position":4,"name":"Điều chỉnh bằng /settings","text":"Dùng /settings bất cứ lúc nào: bảng điều khiển gom các thiết lập vào năm thẻ, Chung, Thành viên mới, Bảo vệ, Kiểm duyệt và Tiện ích."}]}).replace(/</g, '\\u003c')}</script>
</Head>

Bạn vừa thêm RaidProtect vào máy chủ Discord? Hai lệnh là đủ để cấu hình: [`/setup`](#install) cài một lượt các biện pháp bảo vệ khuyến nghị, và [`/settings`](#settings) cho phép bạn chỉnh mọi thứ sau đó, bất cứ lúc nào. Bot chưa có trên máy chủ của bạn? Hãy [mời bot](https://raidprotect.bot/invite) trước.

## <BotIcon name="Info" />Bắt đầu từ đâu {#etapes}

Với một máy chủ mới hoàn toàn, hãy làm theo thứ tự này:

1. **Kiểm tra vị trí của bot.** RaidProtect cần quyền **Quản trị viên** và một vai trò ngang với các quản trị viên: bot không thể xử phạt các thành viên [nằm trên nó](#hierarchy).
2. **Chạy [`/setup`](#install)** và chọn các biện pháp bảo vệ cần cài. RaidProtect tạo kênh nhật ký, các kênh và vai trò cần thiết, sau khi cho bạn xem bản tóm tắt.
3. **Chỉnh phần thành viên mới** trong thẻ “**Thành viên mới**” của [`/settings`](#settings): [captcha](./features/captcha.md), [Auto RaidMode](./features/raid-mode.md) và [chào đón thành viên mới](./features/onboarding.md).
4. **Chỉnh hình phạt** trong thẻ “**Kiểm duyệt**”: [vai trò jail và mute](./features/sanctions.mdx). [Kênh nhật ký](./features/moderation.mdx#logs) của RaidProtect được kiểm tra trong thẻ “**Tiện ích**”.
5. **Chỉnh [chống spam](./features/anti-spam.mdx)** trong thẻ “**Bảo vệ**”: một thiết lập sẵn là đủ để bắt đầu.

:::info Cộng đồng Discord
Chỉ một vài thiết lập cần [chế độ Cộng đồng](./guides/community.md) của Discord, như việc chặn lời mời của Auto RaidMode và [Đóng tin nhắn riêng](./features/dm-lock.mdx). Captcha hoạt động mà không cần.
:::

## <BotIcon name="Succeed" />Cài các biện pháp bảo vệ bằng /setup {#install}

<Command name="/setup" />

Trình hướng dẫn dẫn bạn đi qua từng phần. Không có gì được tạo hay sửa trước bản tóm tắt cuối cùng, trừ ngôn ngữ, vốn được áp dụng ngay khi bạn chọn.

### Làm theo trình hướng dẫn {#recommended}

{/* <Settings start="setup" /> : lỗi thời từ bản 3.6.0 (hiển thị danh sách mô-đun cũ, đã được trình hướng dẫn thay thế) */}

1. <Anchor id="wizard" />Dùng lệnh `/setup`. Nếu RaidProtect thiếu quyền, hoặc nếu có vai trò nằm trên vai trò của nó, trình hướng dẫn sẽ báo. Khi nút “**Kiểm tra lại**” xuất hiện, hãy sửa rồi nhấp vào nút đó.
2. Duyệt qua các phần **Chung**, **Thành viên mới**, **Bảo vệ** và **Kiểm duyệt** bằng “**Tiếp theo**”. Trong mỗi phần, đánh dấu các biện pháp bảo vệ bạn muốn. Để xem tất cả trên một màn hình, nhấp “**Xem rút gọn**”.
3. Nhấp “**Tiếp tục**” để hiển thị bản tóm tắt những gì sẽ được tạo, sửa hoặc thiết lập.
4. Nhấp “**Cài đặt**” để áp dụng.

Trình hướng dẫn đã đánh dấu sẵn các biện pháp bảo vệ khuyến nghị cho máy chủ của bạn, dựa theo quy mô, việc máy chủ có công khai, có bật cộng đồng hay có tag không, và cho bạn biết lý do. Dưới đây là những gì mỗi phần đề xuất, cùng thiết lập khởi đầu:

| Phần | Biện pháp bảo vệ | Thiết lập khởi đầu |
|---|---|---|
| **Chung** | [Ngôn ngữ](./language.md) của máy chủ | Ngôn ngữ của máy chủ Discord của bạn |
| | [Lệnh bằng tin nhắn](./guides/prefix.md) | Tiền tố `?` |
| **Thành viên mới** | [Auto RaidMode](./features/raid-mode.md) | 10 thành viên trong 10 giây |
| | [Captcha](./features/captcha.md) | Kênh `#xác-minh` và vai trò `@Chưa xác minh` |
| | [Tuổi tối thiểu của tài khoản](./features/onboarding.md#minage) | 6 giờ |
| | [Tin nhắn chào mừng](./features/onboarding.md#welcome-message) | Trong kênh bạn chọn |
| **Bảo vệ** | [Chống spam](./features/anti-spam.mdx) | Đã bật |
| | [Máy chủ khác](./features/automod.md#servers) | Xóa các lời mời đến máy chủ khác |
| | [HoneyPot](./features/honeypot.md) | Một kênh bẫy |
| | [Slowmode phòng ngừa](./features/slowmode.md) <PremiumTag /> | Trên kênh bạn chọn |
| | [Đóng tin nhắn riêng](./features/dm-lock.mdx) | Đã bật |
| **Kiểm duyệt** | [Báo cáo](./features/reports.md) | Đã bật |
| | [Vai trò Tag](./features/tag-role.md) | Vai trò `@Tag` |

[DISCON](./features/discon.md) cũng được giải thích trong trình hướng dẫn: nó luôn hoạt động, không có gì để cài. Còn [vai trò tự động](./features/onboarding.md#autorole) thì không có ở đó: hãy chỉnh chúng trong thẻ “**Thành viên mới**” của `/settings`.

### Những gì RaidProtect thay đổi trên máy chủ của bạn {#changes}

Ngoài các biện pháp bảo vệ đã chọn, quá trình cài đặt:

- **tạo kênh `#raidprotect-logs`** nếu chưa có, hiển thị với quản trị viên và người đã thêm bot;
- **gỡ khỏi `@everyone` các quyền nguy hiểm**: Quản trị viên, Cấm, Đuổi, Quản lý máy chủ, kênh, vai trò, tin nhắn, webhook và luồng, Đề cập `@everyone`, Loại trừ tạm thời.

Cuối cùng, bản xem trước của [kiểm tra bảo mật](./features/audit.md) cho bạn thấy những gì còn có thể cải thiện. Các lối tắt cho phép bạn thử captcha, tùy chỉnh tin nhắn chào mừng hoặc mở toàn bộ thiết lập.

### Chạy lại /setup sau này {#rerun}

Bạn có thể chạy lại `/setup` trên một máy chủ đã cấu hình, hoặc để làm tiếp một bước bị lỗi. Các biện pháp bảo vệ đang hoạt động đã được đánh dấu sẵn và không bị làm lại: bảng captcha hiện có và Đóng tin nhắn riêng đang bật được giữ nguyên.

:::warning Tắt một biện pháp bảo vệ
Bỏ đánh dấu một biện pháp bảo vệ trong `/setup` không tắt nó. Để tắt, hãy vào [`/settings`](#settings).
:::

## <BotIcon name="Settings" />Thay đổi cấu hình bằng /settings {#settings}

<Command name="/settings" />

Lệnh này mở bảng điều khiển của RaidProtect, trong một tin nhắn tạm thời chỉ mình bạn thấy.

### Bảng điều khiển {#menu}

Hãy khám phá bên dưới, các nút đều bấm được:

<Settings start="home:arrivals" />

Mỗi dòng hiển thị giá trị hiện tại của thiết lập và một nút: “**Cấu hình**” mở một màn hình riêng, “**Chỉnh sửa**” mở một cửa sổ nhập liệu. Mọi thay đổi được áp dụng ngay lập tức.

| Thẻ | Những gì bạn chỉnh ở đó |
|---|---|
| **Chung** | [Ngôn ngữ](./language.md), [lệnh bằng tin nhắn](./guides/prefix.md), [quyền](./guides/prefix.md#permissions), [múi giờ](#timezone) của máy chủ và [thứ bậc vai trò](#hierarchy) |
| **Thành viên mới** | [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [tuổi tối thiểu của tài khoản](./features/onboarding.md#minage), [vai trò tự động](./features/onboarding.md#autorole) và [tin nhắn chào mừng](./features/onboarding.md#welcome-message) |
| **Bảo vệ** | [DISCON](./features/discon.md), [chống spam](./features/anti-spam.mdx), [Automod](./features/automod.md) ([bộ lọc hình ảnh](./features/scam-images.md), [liên kết](./features/automod.md#links), [máy chủ khác](./features/automod.md#servers) và [phần mở rộng tệp](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [slowmode phòng ngừa](./features/slowmode.md), [Authentication Manager](./features/authentication-manager.mdx) và [Đóng tin nhắn riêng](./features/dm-lock.mdx) |
| **Kiểm duyệt** | [Hình phạt](./features/sanctions.mdx), [chính sách kiểm duyệt](./features/sanctions.mdx#escalation), [tài khoản phụ](./features/alt-accounts.md) (Identity Update, tính năng thử nghiệm dành riêng cho máy chủ Premium), [nhật ký máy chủ](./features/logs.md), [báo cáo](./features/reports.md) và [minh bạch](./features/transparency.md) |
| **Tiện ích** | [Sao lưu](./features/backup.md), [vai trò tag](./features/tag-role.md), [khóa kênh](./features/channel-lock.md), [vai trò trực ca](./features/moderation.mdx#onduty), [nhật ký RaidProtect](./features/moderation.mdx#logs) và lưu đệm tin nhắn |

Các màn hình dành riêng cho [Premium](/premium) vẫn xem được. Sau mỗi lần cập nhật, một chấm **Mới** đánh dấu trong hai tuần các thiết lập vừa xuất hiện, cùng với thẻ của chúng chừng nào bạn chưa mở thẻ đó.

<details>
<summary>Một nút bị làm xám hoặc một hành động bị từ chối</summary>

`/settings` vẫn mở được dù RaidProtect không có quyền **Quản lý kênh** hoặc **Quản lý vai trò**. Mỗi hành động cần chúng (“**Tạo một cái cho tôi**”, bật captcha hoặc chọn kênh của nó, kênh HoneyPot, jail, báo cáo) sẽ từ chối và nêu tên các quyền còn thiếu.

Trên màn hình captcha, bộ chọn kênh và các nút “**Tạo**” và “**Bật**” bị làm xám chừng nào RaidProtect chưa có **Đuổi thành viên** và **Quản lý vai trò**.

</details>

### Thứ bậc vai trò {#hierarchy}

Discord chỉ cho bot quản lý các vai trò nằm dưới vai trò cao nhất của nó. Nếu một vai trò nằm trên RaidProtect, bot không thể cấp, gỡ hay xử phạt thành viên đang có vai trò đó. Màn hình “**Thứ bậc vai trò**” cho bạn thấy các vai trò liên quan:

<SettingsPath to={['Chung', 'Thứ bậc vai trò']} />

Nhấp “**Kiểm tra**”.

<Settings start="hierarchy" />

Màn hình cho biết vị trí của vai trò cao nhất của RaidProtect, sau đó:

- **Cài đặt không thể hoạt động**: các vai trò nằm trên RaidProtect mà nó lại cần cấp hoặc gỡ, như vai trò jail hoặc một vai trò tự động, kèm thiết lập sử dụng vai trò đó.
- **Vai trò nằm trên RaidProtect**: mỗi vai trò kèm số thành viên của nó. RaidProtect không thể xử phạt các thành viên này.
- **Vai trò do tích hợp quản lý**: vai trò của một bot, của boost hoặc của một gói đăng ký. Không ai cấp chúng bằng tay; khi nằm trên RaidProtect, chúng chỉ ngăn bot xử phạt các thành viên đang có chúng.

**Để sửa**, hãy mở Cài đặt máy chủ > Vai trò và kéo vai trò của RaidProtect lên trên các vai trò mà nó cần quản lý. Sau đó nhấp “**Kiểm tra lại**”. “**Cách đưa RaidProtect lên cao hơn**” nhắc lại các bước này.

:::info
Bạn chỉ có thể di chuyển một vai trò xuống dưới vai trò cao nhất của chính mình, trừ khi bạn là chủ sở hữu máy chủ.
:::

### Múi giờ {#timezone}

<SettingsPath to={['Chung', 'Múi giờ']} />

Múi giờ dùng cho mọi nội dung RaidProtect đăng vào giờ cố định, như [bản tóm tắt minh bạch](./features/transparency.md#recaps). Nhấp “**Chỉnh sửa**”, rồi chọn độ lệch UTC của bạn, hoặc nhập mã múi giờ như `Europe/Paris` để giờ mùa hè được xử lý tự động. Nếu chưa thiết lập, máy chủ dùng UTC.

### Đặt lại một thiết lập {#reset}

Mở thiết lập trong `/settings`, rồi nhấp “**Đặt lại**”. Thiết lập được đặt lại ngay, không cần xác nhận. Chỉ các hành động phá hủy, như xóa captcha, mới yêu cầu bạn xác nhận.

### Tùy chỉnh bot <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

Nút “**Tùy chỉnh**”, ở cuối bảng điều khiển, thay đổi diện mạo của RaidProtect trên máy chủ của bạn: biệt danh, ảnh đại diện, biểu ngữ, phông chữ, hiệu ứng và màu của biệt danh.

Ảnh được chấp nhận ở định dạng PNG, JPEG, GIF hoặc WebP, tối đa 10 MB. Nếu Premium kết thúc, ảnh đại diện, biểu ngữ và kiểu biệt danh trở về của RaidProtect; biệt danh được giữ lại.

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />Nên cấu hình thế nào cho máy chủ của bạn? {#quelle-config}

Trình hướng dẫn `/setup` đã bao quát phần cốt lõi. Để đi xa hơn, hoặc để chuẩn bị cài đặt cùng một AI, hãy bắt đầu từ điều khiến bạn lo ngại:

| Vấn đề của bạn | Cần chỉnh gì |
|---|---|
| Các [đợt raid](/learn/discord-raid): từng đợt tài khoản ập vào cùng lúc | [Auto RaidMode](./features/raid-mode.md) chặn hoặc lọc người vào trong lúc bị tấn công. [DISCON](./features/discon.md) cho phép bạn siết chặt cả máy chủ chỉ bằng một cú nhấp. |
| [Spam](/learn/spam-discord), quảng cáo, liên kết lừa đảo | [Chống spam](./features/anti-spam.mdx) tự động xử phạt. [HoneyPot](./features/honeypot.md) bẫy các tài khoản spam. |
| [Bot](/learn/self-bot) vào hàng loạt | [Captcha](./features/captcha.md) bắt mỗi người vào chứng minh mình là người thật. [Tuổi tối thiểu của tài khoản](./features/onboarding.md#minage) loại các tài khoản mới tạo hôm trước. |
| Lừa đảo bằng hình ảnh (giveaway giả, phishing) | [Bộ lọc hình ảnh](./features/scam-images.md) phát hiện và xóa chúng. |
| Nguy cơ bị [nuke](/learn/discord-nuke) hoặc tài khoản đội ngũ bị chiếm | Áp dụng [nguyên tắc đặc quyền tối thiểu](/learn/least-privilege) và dùng [Authentication Manager](./features/authentication-manager.mdx). |
| Một cộng đồng có thể giúp bạn kiểm duyệt | Bật [báo cáo](./features/reports.md). |

Sau đó hãy điều chỉnh [hình phạt](./features/sanctions.mdx) (đuổi, timeout, cấm, jail) cho phù hợp với máy chủ của bạn.

Gặp vấn đề về cấu hình? Xem [sự cố thường gặp](./guides/malfunctions.md) hoặc tham gia [máy chủ hỗ trợ](https://raidprotect.bot/discord) của chúng tôi.

## Câu hỏi thường gặp {#faq}

### Làm sao để thêm RaidProtect vào máy chủ Discord?

[Mời RaidProtect](https://raidprotect.bot/invite) từ trang web chính thức của chúng tôi, cấp cho bot quyền Quản trị viên, rồi chạy `/setup`. Có những bản sao của bot lưu hành dưới cùng tên: đừng đi qua liên kết khác.

### Ai dùng được /setup và /settings?

Cả hai lệnh chỉ dành cho quản trị viên máy chủ.

### Vì sao RaidProtect cần quyền Quản trị viên?

Quyền này cho phép bot tự động kiểm duyệt mọi kênh của bạn. Hãy đặt vai trò của bot ngang với vai trò của các quản trị viên: Discord không cho bot xử phạt một thành viên có vai trò nằm trên vai trò của nó.

### Làm sao để tắt một tính năng của RaidProtect?

Mở `/settings`, vào thẻ của tính năng và tắt nó. Chạy lại `/setup` và bỏ đánh dấu biện pháp bảo vệ là chưa đủ.
