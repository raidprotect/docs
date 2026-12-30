---
title: "Captcha Discord: xác minh thành viên mới vào"
heading: "Captcha: xác minh thành viên mới"
sidebar_label: Captcha (Xác minh)
description: "Thêm captcha ở cửa máy chủ Discord: mỗi thành viên mới chứng minh mình là người thật, raid và selfbot bị chặn bên ngoài."
keywords: ["xác minh", "captcha", "người hay bot", "bot vào server", "verify thành viên", "selfbot"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

Các [cuộc raid](/learn/discord-raid) và [selfbot](/learn/self-bot) đưa các tài khoản tự động vào máy chủ Discord của bạn. **Captcha** của RaidProtect chặn chúng ngay ở cửa: mỗi thành viên mới phải giải một câu đố nhỏ trước khi vào các kênh của bạn. Nó là tùy chọn, và bạn chọn khi nào bắt buộc: mỗi lần có người vào, chỉ trong một cuộc raid, hoặc cả với các tài khoản đáng ngờ.

<CaptchaMockup />

<InBrief>

- <BotIcon name="CaptchaWhite" />**Công dụng:** cho người thật vào và chặn các tài khoản tự động trước tin nhắn đầu tiên của chúng.
- <BotIcon name="Time" />**Mặc định:** khi đã bật, captcha áp dụng cho mỗi lần có người vào, với 3 lượt thử và 30 giây để giải câu đố.
- <BotIcon name="Settings" />**Nơi thiết lập:** <SettingsPath to={['Thành viên mới', 'Captcha']} />

</InBrief>

## <BotIcon name="CaptchaWhite" />Captcha hoạt động như thế nào? {#working}

Một cuộc raid hầu như luôn dựa vào các tài khoản dùng một lần, tạo hàng loạt và cùng vào trong vài giây. Một người giải câu đố nhỏ không tốn sức; một script thì không làm được, hoặc bị phát hiện. Vì vậy captcha chặn các tài khoản đó **trước khi** chúng gửi được dù chỉ một tin nhắn.

Nó dựa trên vai trò **@Chưa xác minh** và kênh **#xác-minh**. Khi một người dùng vào máy chủ của bạn:

1. **Họ chờ ở cửa.** Chúng tôi trao cho họ vai trò **@Chưa xác minh**, giới hạn quyền truy cập của họ vào duy nhất kênh **#xác-minh**. Họ được nhắc tên ở đó, rồi lời nhắc bị xóa: nhờ vậy họ tìm thấy kênh.
2. **Họ làm thử thách.** Họ nhấp vào nút “**Xác minh**” của tin nhắn “**Hệ thống xác minh**” và giải một câu đố trong [Activity RaidProtect](#activity), không rời Discord. Nếu bạn đã chọn [bàn phím trong Discord](#keypad), họ gõ một mã hiển thị trong hình ảnh.
3. **Nếu thành công, họ vào.** Vai trò **@Chưa xác minh** bị gỡ và thành viên truy cập được máy chủ. Lúc đó họ nhận [vai trò tự động](./onboarding.md#autorole) và [tin nhắn chào mừng](./onboarding.md#welcome-message).
4. **Nếu hết lượt thử, họ bị xử phạt.** Tùy [thiết lập của bạn](#difficulty), họ bị đuổi, đưa vào jail hoặc bị chặn vài phút trước khi thử lại. [Lần thất bại thứ hai trong vòng 24 giờ](#lock) khóa captcha trong 24 giờ.

**Một thành viên không thử captcha sẽ không bị đuổi theo mặc định.** Họ ở lại máy chủ, không có quyền truy cập, cho đến khi được xác minh. Bạn có thể đặt một [thời gian chờ trước khi đuổi](#timeout).

**Tin nhắn “Hệ thống xác minh”** giống nhau cho mọi người mới vào, và không ai viết được trong **#xác-minh**. Nút “**Translate**” dịch nó sang ngôn ngữ của thành viên. Nếu tin nhắn bị xóa, RaidProtect tự đăng lại ở lần có người vào kế tiếp, khi mở màn hình Captcha hoặc bằng `/display`.

**Trong nhật ký**, mỗi lượt vào được ghi cùng ngày tạo tài khoản, cùng các lần thành công, thất bại và hết thời gian. Nhật ký của một lần thành công cho biết thử thách đã qua (“**Câu đố của Activity**”, “**Bàn phím số trong Discord**” hoặc “**Mã đã nhập**”) và thời gian đã dùng.

:::warning
RaidProtect tự cấu hình các quyền của vai trò **@Chưa xác minh**. Bạn có thể đổi tên vai trò và kênh, nhưng đừng xóa chúng. RaidProtect cần các quyền `KICK_MEMBERS` và `MANAGE_ROLES`, và phải được đặt trên vai trò **@Chưa xác minh**.
:::

### Câu đố trong Activity {#activity}

Nút “**Xác minh**” mở **Activity RaidProtect**: thành viên giải một câu đố nhỏ ngay trong Discord, trên máy tính cũng như trên điện thoại, mang màu sắc của máy chủ bạn và kèm các liên kết kênh từ [Quy trình chào đón](../guides/onboarding.md) của bạn. Trên một máy chủ [Premium](/premium) có biểu tượng, biểu tượng đó hiển thị thay cho logo RaidProtect. Sau khi xác minh, họ khám phá ở đó [thẻ chào mừng](./onboarding.md#welcome-message) của mình.

Activity chọn ngẫu nhiên một trong hai thử thách của nó, trong số những thử thách được chọn ở mục [Độ khó](#difficulty):

- **Kéo mảnh ghép:** thành viên kéo logo (hoặc biểu tượng máy chủ của bạn) vào đúng vị trí của nó.
- **Nối các điểm:** thành viên vẽ một đường nối các điểm theo thứ tự (ví dụ từ 1 đến 4), không nhấc ngón tay.

Trong một đợt raid, hoặc với một thành viên vừa thất bại, Activity có thể đưa ra một thử thách khó hơn. Mỗi thử thách cũng kiểm tra cử chỉ của thành viên: một đường vẽ quá hoàn hảo, được phát lại hoặc do script tạo ra sẽ bị phát hiện, kể cả khi mảnh ghép đến đúng chỗ.

<details>
<summary>Mọi trường hợp: giải câu đố sai, robot, đội ngũ xem xét, từ chối đồng ý</summary>

- **Giải câu đố sai:** mỗi lần thất bại tiêu tốn một lượt thử, và hình phạt dự kiến được áp dụng khi hết lượt thử. Activity thông báo kết quả cho thành viên trước, rồi hình phạt mới được áp dụng.
- **Thành công:** thành viên được xác minh khi họ rời màn hình thành công. Nếu họ nhấp vào “**Xác minh**” trong lúc đó, việc xác nhận của họ được áp dụng ngay thay vì mở lại Activity.
- **Robot:** một captcha do chương trình tự động giải sẽ bị xử phạt ngay, như khi hết lượt thử: đuổi, jail hoặc chặn tùy thiết lập của bạn.
- **Đội ngũ của bạn xem xét:** khi có nghi ngờ, thành viên bị giữ lại ở cửa, không có thời gian chờ nào chạy, và đội ngũ của bạn nhận một báo cáo captcha tự động. Báo cáo đến kênh [báo cáo](./reports.md), nếu không có thì đến [nhật ký của captcha](#logs), nếu không nữa thì đến nhật ký máy chủ. Khi báo cáo đã được tiếp nhận, nó đề xuất “**Cho vào**”, “**Liên kết với thành viên khác**” (cùng [Identity Update](#activity-alts)) và “**Từ chối**”, áp dụng hành động thất bại của captcha mà bạn đã chọn (đuổi, jail hoặc chặn): menu hình phạt không có ở đó.
- **Jail sau khi hết lượt thử:** jail này không có thời hạn và cũng mở một báo cáo xem xét. “**Cho vào**” gỡ jail và xác minh thành viên; nếu không, hãy xử phạt họ.
- **Từ chối đồng ý:** nếu bước [đồng ý](#consent) được hiển thị và thành viên từ chối cho kiểm tra thiết bị của mình, họ chịu hành động thất bại như khi hết lượt thử (đuổi, jail hoặc chặn).

</details>

### Nếu Activity không mở được {#fallback}

Trên một số thiết bị, Activity không khởi chạy được. Khi đó, sau vài giây, thành viên nhận được một nút “**Xác minh trong trình duyệt**”: cùng bước xác minh đó mở trong trình duyệt của họ, nơi họ đăng nhập bằng Discord. Liên kết đi qua proxy của Discord, nên RaidProtect cũng không thấy địa chỉ IP của họ ở đó. Nếu trang này cũng không mở được, một lần nhấp nữa vào “**Xác minh**” sẽ gửi lại cùng liên kết đó.

### Bàn phím trong Discord {#keypad}

Một số thành viên ngại mở Activity vì tưởng là lừa đảo. Bạn có thể đề xuất cho họ một mã cần gõ trên bàn phím, trong một tin nhắn Discord: trong bộ chọn “**[Trạng thái](#display-mode)**”, chọn “**Bàn phím trong Discord (không khuyến nghị)**”.

- Nút “**Xác minh**” gửi cho thành viên, trong một tin nhắn tạm thời, một hình ảnh có mã gồm 5 ký tự (chữ số và các chữ cái từ A đến F) và một bàn phím 16 phím, được xáo trộn ở mỗi captcha. “**Xóa**” cho phép nhập lại.
- Mã được đánh giá khi đã nhập đủ. Một mã sai tiêu tốn một lượt thử, với cùng [số lượt thử và hành động thất bại](#difficulty) như câu đố.
- Khi thành công, thành viên thấy sau bao lâu họ sẽ vào được máy chủ (khoảng mười lăm giây) và có thể nhấp vào “**Nhận thông báo xử phạt**” để thêm RaidProtect vào tài khoản của mình: họ sẽ được báo về một hình phạt kể cả sau khi đã rời máy chủ.
- Tin nhắn “**Hệ thống xác minh**” vẫn giữ nguyên, và [bài thử của đội ngũ](#test-mode) dùng bàn phím: chỉ kết quả được hiển thị, không có gì được áp dụng.

:::warning Tại sao không khuyến nghị?
Bàn phím không phát hiện được tài khoản phụ, và một robot giải nó dễ hơn so với Activity. Màn hình Captcha nhắc điều này bên dưới trạng thái. Hãy giữ Activity, trừ khi các thành viên của bạn thực sự từ chối nó.
:::

Chuyển từ Activity sang bàn phím, hoặc ngược lại, vẫn giữ nguyên tin nhắn của captcha. [Sự đồng ý của Activity](#consent) không áp dụng cho bàn phím: bộ chọn của nó biến mất khỏi màn hình.

### Quyền riêng tư: không có địa chỉ IP {#privacy}

RaidProtect không lấy địa chỉ IP của các thành viên làm captcha, và chính Activity cũng hiển thị điều này cho thành viên.

Để phát hiện robot và tài khoản kép, Activity kiểm tra thiết bị của thành viên. Những gì chúng tôi ghi nhận dùng để nhận ra một thiết bị đã gặp, không phải để biết ai đang dùng nó. Bước thông báo cho thành viên và xin sự đồng ý của họ được đặt trong phần [đồng ý](#consent).

<details>
<summary>Những gì RaidProtect ghi nhận, và những gì không</summary>

- **Trong Discord, không có trang web bên ngoài:** Activity mở ngay trong Discord, và mọi trao đổi của nó đi qua proxy của Discord, nơi không chuyển cho chúng tôi địa chỉ IP của thành viên. Chúng tôi không bao giờ thấy nó, nên chúng tôi không thể lưu giữ hay so sánh nó. Điều này cũng đúng với [xác minh trong trình duyệt](#fallback). Bản thân bot cũng không nhận được nó: Discord không cung cấp nó cho bất kỳ bot nào.
- **Đội ngũ của bạn chỉ thấy kết quả:** thành công, thất bại, xem xét hoặc liên kết tài khoản phụ, không bao giờ thấy các đặc điểm của thiết bị.

</details>

Một thành viên có thể yêu cầu xóa dữ liệu xác minh của mình qua [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Họ sẽ làm lại captcha, và các hình phạt của họ vẫn còn.

Để hiểu các cách xác minh thành viên, hãy đọc bài viết của chúng tôi về [captcha và xác minh trên Discord](/learn/captcha-discord).

### Tài khoản phụ được captcha phát hiện <span className="badge-experiment">Thử nghiệm</span> {#activity-alts}

Với [Identity Update](./alt-accounts.md), Activity cũng phát hiện những người vào có khả năng do cùng một người sử dụng với một thành viên trong máy chủ của bạn:

<details>
<summary>Liên kết chắc chắn, liên kết có thể, liên kết không được áp dụng: điều gì xảy ra trong từng trường hợp</summary>

- **Liên kết chắc chắn:** các tài khoản được liên kết tự động trong [`/alt`](./alt-accounts.md#alt). Nhật ký của captcha báo điều đó, kèm “**Hủy liên kết**” và “**Giữ liên kết**” trong menu “...” của tài khoản. Nếu nhóm đang bị xử phạt, hoặc nếu [Mỗi người một tài khoản](./alt-accounts.md#single-account) đang giữ các tài khoản phụ của nhóm, người mới vào nhận hình phạt của nhóm hoặc bị cách ly.
- **Liên kết có thể:** nếu [Mỗi người một tài khoản](./alt-accounts.md#single-account) đang bật, thành viên được đưa vào diện xem xét. “**Liên kết với thành viên khác**” liên kết họ trong `/alt` và cho họ vào; nếu không phát hiện được tài khoản nào, một cửa sổ sẽ yêu cầu bạn chọn thành viên (“**Tài khoản đã có trên máy chủ**”). Nếu không, thành viên được vào, và đội ngũ của bạn nhận một [cảnh báo tài khoản phụ](./alt-accounts.md#alerts): mỗi tài khoản có thể có một dòng riêng, kèm “**Liên kết**” và “**Giữ không liên kết**” trong menu “...” của dòng. Một lựa chọn quyết định dòng đó và nêu tên người đã làm; cảnh báo được xử lý khi mọi dòng của nó đều đã xử lý.
- **Liên kết chắc chắn không được áp dụng:** không có gì được liên kết tự động nếu một tài khoản trong nhóm thuộc đội ngũ máy chủ, nếu người mới vào được liên kết với nhiều nhóm `/alt`, hoặc nếu cả hai tài khoản đều đã có nhóm riêng (hai nhóm không bao giờ được gộp tự động). Khi đó, liên kết được đề xuất cho bạn theo cùng cách.

</details>

Chỉ các tài khoản của máy chủ bạn được hiển thị cho bạn: không có gì được nói về các máy chủ khác. Mức tin cậy từ đó đội ngũ được cảnh báo, và mức từ đó captcha tự liên kết, được đặt trong [cảnh báo tài khoản phụ](./alt-accounts.md#alerts).

<ExperimentCard title="Identity Update">

**Identity Update** là một thử nghiệm dành riêng cho máy chủ <PremiumTag />.

</ExperimentCard>

## <BotIcon name="Settings" />Cấu hình captcha như thế nào? {#config}

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Thành viên mới**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Captcha**”.
4. Chọn kênh nơi các captcha sẽ được thực hiện, hoặc dùng nút “**Tạo một cái cho tôi**”.
5. Nhấp vào “**Bật**”. Vai trò **@Chưa xác minh** được tạo và các quyền của nó được đặt trong tất cả các kênh.

Captcha bắt đầu với kích hoạt **Luôn luôn**, 3 lượt thử, 30 giây để giải câu đố và không có thời gian chờ trước khi đuổi. Sau đó bạn đổi từng thiết lập ngay trên màn hình này. Các phần dưới đây đi theo nó từ trên xuống.

<Settings start="captcha" />

### Trạng thái {#display-mode}

<SettingsPath to={['Thành viên mới', 'Captcha', 'Trạng thái']} />

Bộ chọn “**Trạng thái**” bật hoặc tắt captcha:

| Lựa chọn | Tác dụng |
|---|---|
| “**Đã bật**” | Tin nhắn “**Hệ thống xác minh**” được đăng trong kênh, và những người mới vào làm captcha theo [kích hoạt](#trigger) của nó. |
| “**Bàn phím trong Discord (không khuyến nghị)**” | Như “**Đã bật**”, nhưng thử thách là một mã cần nhập trên [bàn phím trong Discord](#keypad), không cần Activity. |
| “**Đã tắt**” | Không còn xác minh nào: người mới vào truy cập máy chủ ngay lập tức. Cấu hình của bạn được giữ lại. |
| “**Xóa**” | Xóa cấu hình và vai trò xác minh. RaidProtect sẽ yêu cầu bạn xác nhận. |

:::tip
Để captcha kín đáo ngoài các đợt raid, hãy đặt [kích hoạt](#trigger) của nó ở **Tự động** thay vì tắt nó.
:::

### Kích hoạt {#trigger}

<SettingsPath to={['Thành viên mới', 'Captcha', 'Kích hoạt']} />

Bộ chọn “**Kích hoạt**” chọn khi nào những người mới vào phải làm captcha:

| Kích hoạt | Khi nào captcha được áp dụng |
|---|---|
| **Luôn luôn**, mặc định | Mỗi lần có người vào, không điều kiện. |
| **Tự động** | Chỉ trong một đợt raid hoặc ở mức DISCON cao. Những người vào khác vào thẳng. |
| **Thông minh** | Như Tự động, cộng thêm các tài khoản có vẻ đáng ngờ. |

Với **Tự động**, captcha chỉ được áp dụng trong một đợt raid nếu [Auto RaidMode](./raid-mode.md#action) được đặt ở “**Gửi tới captcha**” hoặc “**Captcha bị đóng băng trong đợt tấn công**”, và trong một cảnh báo [DISCON](./discon.md) từ cấp 3.

Kích hoạt **Thông minh** đánh giá hồ sơ của từng người vào. Một thành viên được đội ngũ của bạn duyệt thủ công không bao giờ bị coi là đáng ngờ.

### Kênh và vai trò {#channel}

- **Kênh xác minh:** nút “**Chỉnh sửa**” đổi kênh nơi tin nhắn “**Hệ thống xác minh**” được đăng. Một biểu tượng cảnh báo hiển thị ở đó khi kênh có vấn đề, xem [cảnh báo của màn hình](#alerts). Cùng màn hình này cũng chọn kênh của [nhật ký captcha](#logs).
- **Vai trò của thành viên đang xác minh:** vai trò **@Chưa xác minh**, được tạo khi bật captcha. Không thể đổi nó từ màn hình, nhưng bạn có thể đổi tên nó trong cài đặt máy chủ.

### Độ khó {#difficulty}

<SettingsPath to={['Thành viên mới', 'Captcha', 'Độ khó']} />

Nhấp vào “**Chỉnh sửa**” bên cạnh dòng “**Độ khó**”, nơi tóm tắt các thiết lập này, để đổi chúng trong một cửa sổ.

<SettingsModal name="captchaDifficulty" />

| Thiết lập | Giá trị | Mặc định |
|---|---|---|
| “**Lần thử**” | từ 1 đến 10 lần thử | 3 lần thử |
| “**Hết lượt thử**” | “**Hết lượt thử: Đuổi**”, “**Hết lượt thử: Jail**” hoặc “**Hết lượt thử: Chặn 10 phút**” | Đuổi |
| “**Thời gian giải**” | Tắt, 15, 30 hoặc 45 giây, 1, 2, 3 hoặc 5 phút: thời gian để giải câu đố, tính từ thử thách đầu tiên | 30 giây |
| “**Thử thách được đề xuất**” | “**Câu đố**” (kéo mảnh ghép vào đúng vị trí) và “**Nối các điểm**”, chọn ít nhất một: mỗi thử thách mới được chọn ngẫu nhiên trong số những thử thách đã chọn. Chỉ với Activity | Cả hai |

Khi hết lượt thử:

- “**Hết lượt thử: Đuổi**” đưa thành viên ra khỏi máy chủ.
- “**Hết lượt thử: Jail**” đưa thành viên vào [jail](./sanctions.mdx#jail). Việc này cần một Vai trò Jail, được cấu hình trong thẻ “**Kiểm duyệt**” > “**Hình phạt**”.
- “**Hết lượt thử: Chặn 10 phút**” giữ thành viên ở lại máy chủ: họ chờ 10 phút rồi bắt đầu lại với các lượt thử mới.

Trong cả ba trường hợp, chu kỳ lượt thử thứ hai bị hết trong vòng 24 giờ sẽ kích hoạt [khóa 24 giờ](#lock).

:::tip Ví dụ thiết lập
Với một máy chủ cộng đồng mở cho mọi người, hãy giữ kích hoạt **Luôn luôn**, 3 lượt thử và 30 giây, với “**Hết lượt thử: Chặn 10 phút**”: một thành viên thật lỡ nhầm sẽ nhanh chóng thử lại, còn một script thì mất thời gian vô ích. Với một máy chủ khép kín hơn, nơi người ta chủ yếu vào bằng lời mời, hãy chọn kích hoạt **Tự động**: captcha chỉ được áp dụng trong một đợt raid hoặc một cảnh báo DISCON cao, tùy theo [Auto RaidMode](./raid-mode.md#action).
:::

### Nhắc người chưa xác minh <span className="badge-premium">Premium</span> {#reminder}

<PremiumCard only compact>

Một thành viên chưa giải captcha thường quên nó. RaidProtect nhắc họ: vào những ngày bạn chọn, bot nhắc tên vai trò **@Chưa xác minh** trong kênh captcha, rồi xóa tin nhắn đó sau một đến hai giây. Mỗi thành viên chưa giải nhận một thông báo đưa họ về captcha, mà kênh không lưu dấu vết nào.

Trong <SettingsPath to={['Thành viên mới', 'Captcha', 'Nhắc người chưa xác minh']} />, nhấp vào “**Nhắc nhở**” để thiết lập trong một cửa sổ:

| Cài đặt | Giá trị |
|---|---|
| “**Tần suất**” | “**Mỗi ngày**”, hoặc cứ 2 đến 7 ngày một lần |
| “**Khung giờ, theo múi giờ máy chủ**” | một khung 3 giờ, từ “**Từ 0h đến 3h**” đến “**Từ 21h đến 0h**” |
| “**Trừ các ngày này**” | các ngày trong tuần không gửi lời nhắc, ví dụ cuối tuần |

Giờ gửi thay đổi mỗi ngày trong khung giờ, theo [múi giờ của máy chủ](./transparency.md#recap-schedule). Sẽ không có gì được gửi nếu không thành viên nào có vai trò **@Chưa xác minh**. Nếu RaidProtect không viết được trong kênh captcha, dòng “**Nhắc người chưa xác minh**” hiển thị một cảnh báo và nêu tên các quyền còn thiếu.

</PremiumCard>

### Khóa 24 giờ khi thất bại lần thứ hai {#lock}

Mỗi chu kỳ lượt thử đã hết đều được ghi vào thành viên, kể cả khi họ rời máy chủ sau đó; một thành viên rời đi sau một lần thử hỏng cũng được tính. **Lần thất bại thứ hai trong vòng 24 giờ** khóa captcha trong 24 giờ: thành viên không thể thử lại, kể cả khi rời rồi quay lại máy chủ.

- Với hành động “**Chặn**”, thời gian chặn được kéo dài đến hết thời gian khóa, và nhật ký thất bại có ghi điều đó.
- Vượt qua captcha thành công sẽ xóa khóa.
- Không cần thiết lập gì: khóa áp dụng cho mọi máy chủ dùng captcha, và chỉ liên quan đến máy chủ đó.

### Thời gian chờ trước khi đuổi {#timeout}

<SettingsPath to={['Thành viên mới', 'Captcha', 'Thời gian trước khi bị đuổi']} />

Thời gian này được tính từ lúc thành viên vào: nếu họ không được xác minh kịp, họ chịu hành động thất bại của bạn (đuổi, jail hoặc chặn). Hạn chót vẫn được giữ kể cả khi bot khởi động lại.

Chọn “**Tắt**” (mặc định), 5, 15 hoặc 30 phút, 1 giờ, hoặc một “**Giá trị tùy chỉnh**” từ 30 giây đến 1 giờ, tối đa 24 giờ với <PremiumTag />. Thời gian từ 15 đến 30 phút cho một thành viên thật đủ lúc quay lại Discord và qua captcha, và đưa ra ngoài những tài khoản sẽ không bao giờ quay lại.

:::warning
Khi thời gian chờ bị tắt, các tài khoản chưa xác minh ở lại máy chủ và có thể nhắn tin riêng cho các thành viên của bạn. Hãy đặt một thời gian chờ, hoặc đóng tin nhắn riêng bằng [Đóng tin nhắn riêng](./dm-lock.mdx). Quá 15 phút, màn hình cũng yêu cầu bạn bật Đóng tin nhắn riêng: trong suốt thời gian chờ đó, các tài khoản chưa xác minh vẫn ở lại máy chủ.
:::

### Sự đồng ý của Activity {#consent}

<SettingsPath to={['Thành viên mới', 'Captcha', "Đồng ý của Activity"]} />

Trước câu đố, Activity có thể hiển thị một bước thông báo cho thành viên về dữ liệu được ghi nhận và xin sự đồng ý của họ. Bộ chọn “**Đồng ý của Activity**” chọn bước này hiển thị cho ai:

| Lựa chọn | Bước này hiển thị cho ai |
|---|---|
| “**Thành viên EEA**”, mặc định | Cho thành viên thuộc Khu vực Kinh tế Châu Âu, và những người không rõ quốc gia, được coi như thành viên EEA. |
| “**Mọi người**” | Cho mọi thành viên, bất kể quốc gia. |

Một thành viên từ chối sẽ chịu hành động thất bại của bạn, như khi hết lượt thử.

### Nhật ký {#logs}

Nếu máy chủ của bạn đông người, nhật ký captcha có thể làm tràn kênh nhật ký chính. Để gửi chúng vào một kênh khác, mở <SettingsPath to={['Thành viên mới', 'Captcha', 'Kênh xác minh']} />, nhấp vào “**Chỉnh sửa**”, rồi chọn một kênh trong “**Nhật ký captcha**”, bên dưới kênh xác minh. Nếu không chọn kênh, chúng đi vào kênh nhật ký của máy chủ. Thiết lập này cũng có ở thẻ “**Tiện ích**” > “**Nhật ký RaidProtect**”, ở dòng “**Captcha**”.

Kênh captcha không thể nhận nhật ký, vì các thành viên chưa xác minh có quyền truy cập: RaidProtect từ chối chọn nó làm kênh nhật ký, và từ chối một kênh đang nhận nhật ký làm kênh captcha.

### Cảnh báo của màn hình Captcha {#alerts}

RaidProtect tự phát hiện các vấn đề về quyền, một kênh xác minh không hiển thị trong [Quy trình chào đón](../guides/onboarding.md) của Discord và các lỗ hổng của vai trò **@Chưa xác minh**. Màn hình Captcha hiển thị chúng trong các khung và đề xuất sửa:

<details>
<summary>Bốn cảnh báo có thể có và cách xử lý chúng</summary>

- **Kênh không hiển thị khi vừa vào:** kênh xác minh không nằm trong kênh mặc định nào của Quy trình chào đón Discord. Nhấp vào “**Chuyển vào** _danh mục_” hoặc “**Tạo danh mục mới**” để chúng tôi sửa, hoặc làm theo [hướng dẫn về Quy trình chào đón](../guides/onboarding.md).
- **Lỗ hổng của vai trò @Chưa xác minh:** các vai trò được Quy trình chào đón Discord cấp cùng lúc với **@Chưa xác minh** qua mặt bước xác minh, vai trò **@Chưa xác minh** mang các quyền, `@everyone` có quyền `ADMINISTRATOR`, hoặc các kênh vẫn hiển thị với thành viên đang xác minh (hoặc đang ở jail). Nút “**Sửa**” đóng các kênh liên quan. Nếu đó là chủ ý, “**Đánh dấu là OK**” giữ cảnh báo tắt, giống như các ngoại lệ của [kiểm tra](./audit.md#ignore).
- **Mức độ xác minh Cao:** mức Discord này bắt phải chờ 10 phút trước khi có thể viết. Captcha đã lọc ngay từ lối vào: mức được khuyên dùng khi có captcha là **Trung bình**.
- **Thiếu quyền:** RaidProtect cần `KICK_MEMBERS` và `MANAGE_ROLES`.

</details>

Khi vấn đề đã được giải quyết, hãy nhấp vào “**Làm mới**”.

### Thử captcha {#test-mode}

Không có gì cần bật: một thành viên đội ngũ đã được xác minh (chủ sở hữu, hoặc một thành viên có quyền **Quản trị viên** hoặc **Quản lý máy chủ**) luôn có thể nhấp vào “**Xác minh**” để làm lại captcha. Số lần thử và thời gian giải được áp dụng như với một người mới vào. Không có gì được áp dụng: nhật ký của captcha (“**Chế độ thử của đội ngũ**”) cho biết điều lẽ ra đã được làm.

Nút “**Thử captcha**”, ở đầu màn hình Captcha, cũng mở Activity theo cách tương tự (cần cùng quyền), kể cả khi bạn chưa chọn kênh xác minh.

## <BotIcon name="Role" />Trao vai trò sau captcha {#autorole}

<Anchor id="additional-features" />Khi captcha đang hoạt động, các [vai trò tự động](./onboarding.md#autorole) được trao sau khi thành công. Chúng được thiết lập trong <SettingsPath to={['Thành viên mới', 'Vai trò tự động']} /> chứ không còn trong captcha. Bạn có thể chọn nhiều vai trò, và thiết lập cũ của bạn đã được chuyển sang đó tự động.

Hãy đặt vào đó vai trò mở các kênh của bạn. Nếu các kênh chỉ dành cho vai trò này, một tài khoản chưa được xác minh sẽ không thấy chúng.

## <BotIcon name="User" />Đưa một thành viên quay lại captcha {#reverify}

Một tài khoản có vẻ đáng ngờ sau khi vào, hoặc vào trước khi bạn bật captcha? Hãy đưa họ quay lại captcha:

<Command name="/reverify (member) [reason]" />

Bạn cũng có thể nhấp chuột phải vào thành viên: **Ứng dụng** → **Gửi tới captcha**.

Thành viên mất các vai trò của mình, nhận **@Chưa xác minh** và xác minh lại như một người mới vào. Nếu họ vượt qua, các vai trò được trả lại. Nếu họ thất bại, quy tắc thất bại của bạn được áp dụng (đuổi, jail hoặc chặn), cũng như [thời gian chờ trước khi đuổi](#timeout). Việc gửi lại được ghi vào lịch sử hình phạt của họ như một hình phạt “**Gửi lại tới captcha**”.

RaidProtect cần các quyền **Quản lý vai trò** và **Đuổi thành viên**. Việc gửi lại bị từ chối với:

- chủ máy chủ;
- một thành viên có vai trò cao nhất bằng hoặc cao hơn vai trò của bạn;
- một thành viên đang trong quá trình xác minh;
- một thành viên đang ở jail: hãy gỡ jail trước, nếu không việc qua captcha sẽ trả lại quyền truy cập mà jail đang lấy đi.

## <BotIcon name="Key" />Cho một thành viên vào mà không cần captcha {#bypass}

Một đối tác, một khách mời hay một người điều hành vừa tuyển cần vào ngay? Hãy miễn captcha cho họ:

<Command name="/bypass captcha [user]" />

Thay `[user]` bằng [ID](../guides/id.mdx) của họ. Họ có 10 phút để vào máy chủ mà không giải captcha: hãy báo cho họ. Nếu họ đã ở trong máy chủ, captcha được giải tự động. Nếu không nêu người dùng, lệnh hiển thị danh sách những người dùng đang được miễn.

## <BotIcon name="AntiraidWhite" />Dùng captcha cùng chống raid {#raid}

Captcha hoạt động cùng các biện pháp bảo vệ khác dành cho người mới vào:
- **[Auto RaidMode](./raid-mode.md#action):** với hành động “**Gửi tới captcha**”, những người vào trong một đợt sóng phải qua captcha thay vì bị đuổi. Với “**Captcha bị đóng băng trong đợt tấn công**”, họ chờ phía sau captcha và qua nó sau đợt sóng.
- **[Tuổi tối thiểu của tài khoản](./onboarding.md#minage):** hành động “**Giữ lại ở cửa**” chặn một tài khoản quá mới ở một captcha mà họ chỉ giải được khi đủ tuổi.
- **[DISCON](./discon.md#captcha):** từ cấp 4, captcha được bật nếu đã cấu hình, ngay cả khi bạn đã tắt nó. Từ cấp 3, nó được áp dụng cho mọi người vào, bất kể kích hoạt của nó.

## Câu hỏi thường gặp {#faq}

### Làm sao đặt captcha cho máy chủ Discord?

Thêm RaidProtect vào máy chủ, rồi dùng `/settings`, mở thẻ “**Thành viên mới**” và nhấp vào “**Cấu hình**” bên cạnh “**Captcha**”. Chọn một kênh xác minh, hoặc để RaidProtect tạo một kênh, rồi nhấp vào “**Bật**”. Vai trò **@Chưa xác minh** và các quyền của nó được tạo sẵn cho bạn.

### Captcha của RaidProtect có miễn phí không?

Có. [Premium](/premium) thêm các tùy chọn: [nhắc người chưa xác minh](#reminder), [thời gian chờ trước khi đuổi](#timeout) lên đến 24 giờ và biểu tượng máy chủ của bạn trong Activity.

### Vì sao thành viên mới không thấy kênh xác minh?

Hãy kiểm tra kênh có nằm trong các kênh mặc định của Quy trình chào đón Discord không. Nếu không, màn hình Captcha hiển thị một [cảnh báo](#alerts) và đề xuất chuyển nó vào một danh mục hoặc tạo một danh mục. Bạn cũng có thể làm theo [hướng dẫn về Quy trình chào đón](../guides/onboarding.md).

### Captcha có lấy địa chỉ IP của thành viên không?

Không. Activity mở trong Discord và đi qua proxy của Discord, nơi không chuyển địa chỉ IP cho chúng tôi. Điều này cũng đúng với xác minh trong trình duyệt. Xem [Quyền riêng tư](#privacy).

### Làm sao bắt một thành viên đã ở trong máy chủ làm captcha?

Dùng `/reverify (member)`, hoặc nhấp chuột phải vào thành viên rồi chọn **Ứng dụng** → **Gửi tới captcha**. Họ mất các vai trò trong lúc xác minh và nhận lại nếu thành công.

### Có bao lâu để giải captcha?

Thành viên có mặc định 3 lượt thử (1 đến 10) và 30 giây để giải câu đố (có thể tắt, tối đa 5 phút), tính từ thử thách đầu tiên. Mặc định không áp dụng thời gian chờ đuổi nào, nhưng bạn có thể đặt một khoảng lên đến 1 giờ (24 giờ với [Premium](/premium)).

### Điều gì xảy ra nếu một thành viên thất bại ở captcha?

Khi hết lượt thử, thành viên bị đuổi khỏi máy chủ, hoặc bị đưa vào jail hay bị chặn 10 phút trước khi thử lại nếu bạn đã chọn như vậy. Nếu họ thất bại lần thứ hai trong vòng 24 giờ, captcha bị khóa 24 giờ và họ không thể thử lại, kể cả khi rời rồi quay lại. Một lần thành công xóa khóa. Xem [khóa 24 giờ](#lock).

### Các thành viên chưa xác minh có bị đuổi tự động không?

Không với một captcha mới: thời gian chờ trước khi đuổi bị tắt theo mặc định. Các thành viên chưa xác minh ở lại máy chủ mà không có quyền truy cập các kênh. Hãy đặt một thời gian chờ trước khi đuổi, hoặc đóng tin nhắn riêng của máy chủ, để họ không nhắn riêng cho các thành viên của bạn. Với Premium, [lời nhắc thành viên chưa xác minh](#reminder) nhắc họ xác minh.

### Nếu một thành viên không mở được Activity thì sao?

Họ nhận được một liên kết để thực hiện cùng bước xác minh đó trong trình duyệt của mình, bằng cách đăng nhập với Discord. Xem [Nếu Activity không mở được](#fallback).

### Các thành viên của tôi từ chối mở Activity, phải làm gì?

Chuyển trạng thái của captcha sang “**Bàn phím trong Discord (không khuyến nghị)**”: thử thách trở thành một mã cần nhập trên bàn phím, mà không cần rời Discord. Bàn phím kém an toàn hơn Activity và không phát hiện được tài khoản phụ. Xem [Bàn phím trong Discord](#keypad).

### Có thể chỉ bật captcha trong một đợt raid không?

Có. Đặt kích hoạt của nó ở **Tự động** và hành động của Auto RaidMode ở “**Gửi tới captcha**” hoặc “**Captcha bị đóng băng trong đợt tấn công**”. Phần thời gian còn lại, người vào đi thẳng vào.

### Có cần bật cộng đồng Discord để dùng captcha không?

Không, captcha hoạt động mà không cần cộng đồng. Nếu cộng đồng đã được bật, hãy kiểm tra rằng kênh xác minh nằm trong các kênh mặc định của [Quy trình chào đón](../guides/onboarding.md).

### Có thể miễn captcha cho một thành viên không?

Có, bằng lệnh `/bypass captcha [user]`. Thành viên có 10 phút để tham gia mà không giải captcha, và nếu họ đã có mặt, captcha được giải tự động.

### Có thể đổi tên vai trò @Chưa xác minh và kênh #xác-minh không?

Có, bạn có thể đổi tên chúng tùy ý. Đừng xóa chúng, vì RaidProtect cần chúng để captcha hoạt động và tự cấu hình quyền của chúng.
