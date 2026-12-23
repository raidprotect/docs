---
title: Captcha (Xác minh)
description: "Captcha của RaidProtect chặn selfbot và raid: mỗi thành viên mới phải chứng minh mình là con người trước khi vào máy chủ Discord của bạn."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

<CaptchaMockup />

**Captcha** của RaidProtect yêu cầu mỗi thành viên mới giải một câu đố nhỏ trước khi vào máy chủ Discord của bạn, qua đó chặn [selfbot](/vi/learn/self-bot) và [raid](/vi/learn/discord-raid) bằng cách lọc các tài khoản không phải con người.

Đây là một trong những tính năng phổ biến nhất của RaidProtect, và nó hoàn toàn là tùy chọn. Bạn chọn thời điểm áp dụng: mỗi lần có người vào, chỉ trong một đợt raid, hoặc cả với các tài khoản đáng ngờ.

:::tip Tại sao cần captcha?
Một đợt raid hầu như luôn dựa vào các tài khoản dùng một lần, được tạo hàng loạt và cùng tham gia trong vài giây. Con người giải một câu đố nhỏ mà không tốn sức; một script thì không làm được, hoặc bị phát hiện. Vì vậy captcha chặn các tài khoản này **trước khi** chúng kịp viết dù chỉ một tin nhắn.
:::

## ❓ Captcha hoạt động thế nào {#working}

Captcha dựa trên một vai trò **@Chưa xác minh** và một kênh **#xác-minh**. Khi một người dùng tham gia máy chủ của bạn:
- **Chờ xác minh:** chúng tôi cấp cho họ vai trò **@Chưa xác minh**, giới hạn quyền truy cập của họ ở kênh **#xác-minh** duy nhất. Họ được nhắc đến trong kênh đó, rồi lượt nhắc đến bị xóa: nhờ đó họ tìm lại được kênh.
- **Thử thách:** trong kênh, họ nhấp vào nút “**Xác minh**” của tin nhắn “**Hệ thống xác minh**” và giải một câu đố trong [Activity RaidProtect](#activity), mà không cần rời Discord. Nếu bạn đã chọn [bàn phím trong Discord](#keypad), thay vào đó họ nhập một mã hiển thị trong một hình ảnh.
- **Thành công:** vai trò **@Chưa xác minh** bị gỡ và thành viên vào được máy chủ. [Vai trò tự động](./onboarding.md#autorole) và [tin nhắn chào mừng](./onboarding.md#welcome-message) của họ được gửi vào đúng lúc này.
- **Thất bại:** khi hết lượt thử, họ bị đuổi, bị đưa vào jail hoặc bị chặn vài phút trước khi được thử lại, tùy thiết lập của bạn. Mỗi chu kỳ hết lượt thử được ghi lại trên thành viên, kể cả khi họ rời máy chủ (cả sau một lần thử hỏng): một [lần thất bại thứ hai trong vòng 24 giờ](#lock) khóa captcha trong 24 giờ.
- **Nhật ký:** mỗi lượt vào được ghi trong kênh nhật ký kèm ngày tạo tài khoản, cũng như các lần thành công, thất bại và hết thời gian. Nhật ký của một lần thành công cho biết thử thách đã vượt qua (“**Câu đố của Activity**”, “**Bàn phím số trong Discord**” hoặc “**Mã đã nhập**”) và thời gian đã dùng.
- **Chẩn đoán:** RaidProtect tự phát hiện các vấn đề về quyền, về khả năng hiển thị của kênh trong [Quy trình chào đón](../guides/onboarding.md) của Discord và các lỗ hổng của vai trò **@Chưa xác minh**, và đề xuất sửa chúng.

Tin nhắn “**Hệ thống xác minh**” được giữ nguyên cho mọi người mới vào: chỉ một tin nhắn, luôn là tin nhắn đó, và không ai có thể viết trong **#xác-minh**. Nút “**Translate**” của nó dịch tin nhắn sang ngôn ngữ của thành viên. Nếu tin nhắn bị xóa, RaidProtect tự đăng lại nó khi có người vào tiếp theo, khi mở màn hình Captcha hoặc bằng `/display`.

:::info
**Mặc định không đuổi.** Một captcha mới không đuổi các thành viên không giải được nó: họ ở lại máy chủ, không có quyền truy cập, cho đến khi được xác minh. Bạn có thể đặt một [thời gian chờ trước khi đuổi](#timeout).
:::
:::warning
**Quản lý quyền:** các quyền của vai trò **@Chưa xác minh** được RaidProtect cấu hình tự động. Bạn có thể đổi tên vai trò và kênh, nhưng đừng xóa chúng. RaidProtect cần các quyền `KICK_MEMBERS` và `MANAGE_ROLES`, và phải được xếp phía trên vai trò **@Chưa xác minh**.
:::

### Câu đố trong Activity {#activity}

Nút “**Xác minh**” mở **Activity RaidProtect**: thành viên giải một câu đố nhỏ ngay trong Discord, trên máy tính cũng như trên điện thoại, mang màu sắc của máy chủ bạn và kèm các liên kết kênh từ [Quy trình chào đón](../guides/onboarding.md) của bạn. Trên một máy chủ [Premium](/vi/premium) có biểu tượng, biểu tượng đó hiển thị thay cho logo RaidProtect. Sau khi xác minh, họ khám phá ở đó [thẻ chào mừng](./onboarding.md#welcome-message) của mình.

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
- **Xóa dữ liệu:** một thành viên có thể yêu cầu xóa dữ liệu xác minh của mình tại [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Họ sẽ làm lại captcha, và các hình phạt của họ vẫn còn.

</details>

### Nếu Activity không mở được {#fallback}

Trên một số thiết bị, Activity không khởi chạy được. Khi đó, sau vài giây, thành viên nhận được một nút “**Xác minh trong trình duyệt**”: cùng bước xác minh đó mở trong trình duyệt của họ, nơi họ đăng nhập bằng Discord. Liên kết đi qua proxy của Discord, nên RaidProtect cũng không thấy địa chỉ IP của họ ở đó. Nếu trang này cũng không mở được, một lần nhấp nữa vào “**Xác minh**” sẽ gửi lại cùng liên kết đó.

### Bàn phím trong Discord {#keypad}

Một số thành viên ngần ngại mở một Activity, vì nghĩ đó là lừa đảo. Thay vào đó, bạn có thể cho họ một captcha nằm hoàn toàn trong Discord: trong bộ chọn “**Trạng thái**”, chọn “**Bàn phím trong Discord (không khuyến nghị)**”.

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

- **Kiểm tra thiết bị:** để phát hiện chương trình tự động và tài khoản phụ, Activity kiểm tra thiết bị của thành viên. Những gì chúng tôi ghi nhận dùng để nhận ra một thiết bị đã từng thấy, không phải để biết ai đang dùng nó. Bước thông báo cho thành viên và xin sự đồng ý của họ được đặt bằng [sự đồng ý](#consent).

<details>
<summary>Những gì RaidProtect ghi nhận, và những gì không</summary>

- **Trong Discord, không có trang web bên ngoài:** Activity mở ngay trong Discord, và mọi trao đổi của nó đi qua proxy của Discord, nơi không chuyển cho chúng tôi địa chỉ IP của thành viên. Chúng tôi không bao giờ thấy nó, nên chúng tôi không thể lưu giữ hay so sánh nó. Điều này cũng đúng với [xác minh trong trình duyệt](#fallback). Bản thân bot cũng không nhận được nó: Discord không cung cấp nó cho bất kỳ bot nào.
- **Đội ngũ của bạn chỉ thấy kết quả:** thành công, thất bại, xem xét hoặc liên kết tài khoản phụ, không bao giờ thấy các đặc điểm của thiết bị.

</details>

Một thành viên có thể yêu cầu xóa dữ liệu xác minh của mình tại [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Để hiểu các cách khác nhau để xác minh thành viên, hãy đọc bài viết của chúng tôi về [captcha và xác minh trên Discord](/vi/learn/captcha-discord).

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

Việc phát hiện tài khoản phụ thuộc **Identity Update**, đang trong giai đoạn thử nghiệm: tính năng này chưa có trên mọi máy chủ.

</ExperimentCard>

## 🚪 Cách cấu hình captcha? {#config}

Việc thiết lập captcha đơn giản và nhanh chóng.

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Thành viên mới**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Captcha**”.
4. Chọn kênh nơi các captcha sẽ được thực hiện, hoặc dùng nút “**Tạo một cái cho tôi**”.
5. Nhấp vào “**Bật**”. Vai trò **@Chưa xác minh** được tạo và các quyền của nó được đặt trong tất cả các kênh.

Captcha khởi động với kích hoạt **Luôn luôn**, 3 lượt thử, 30 giây để giải câu đố và không có thời gian chờ trước khi đuổi. Sau đó bạn chỉnh từng thiết lập từ màn hình Captcha; các mục dưới đây đi theo thứ tự của màn hình, từ trên xuống dưới.

<Settings start="captcha" />

### Trạng thái {#display-mode}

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

Dòng “**Độ khó**” tóm tắt các thiết lập này. Nhấp vào “**Chỉnh sửa**” bên cạnh để thay đổi chúng trong một cửa sổ.

<SettingsModal name="captchaDifficulty" />

| Thiết lập | Giá trị | Mặc định |
|---|---|---|
| “**Lần thử**” | từ 1 đến 10 lần thử | 3 lần thử |
| “**Hết lượt thử**” | “**Hết lượt thử: Đuổi**”, “**Hết lượt thử: Jail**” hoặc “**Hết lượt thử: Chặn 10 phút**” | Đuổi |
| “**Thời gian giải**” | Tắt, 15, 30 hoặc 45 giây, 1, 2, 3 hoặc 5 phút: thời gian để giải câu đố, tính từ thử thách đầu tiên | 30 giây |
| “**Thử thách được đề xuất**” | “**Câu đố**” (kéo mảnh ghép vào đúng vị trí) và “**Nối các điểm**”, chọn ít nhất một: mỗi thử thách mới được chọn ngẫu nhiên trong số những thử thách đã chọn. Chỉ với Activity | Cả hai |

:::info
Lựa chọn “**Hết lượt thử: Jail**” đưa thành viên vào [jail](./sanctions.mdx#jail) thay vì đuổi họ. Muốn vậy cần có một Vai trò Jail được cấu hình trong thẻ “**Kiểm duyệt**” > “**Hình phạt**”. Lựa chọn “**Hết lượt thử: Chặn 10 phút**” giữ thành viên ở lại máy chủ: họ chờ 10 phút rồi làm lại với số lần thử mới.
:::

:::note
Dù chọn hành động nào, một chu kỳ hết lượt thử thứ hai trong vòng 24 giờ sẽ khóa captcha 24 giờ: xem [khóa 24 giờ](#lock).
:::

:::tip Ví dụ thiết lập
Với một máy chủ cộng đồng mở cho mọi người, hãy giữ kích hoạt **Luôn luôn**, 3 lượt thử và 30 giây, với “**Hết lượt thử: Chặn 10 phút**”: một thành viên thật lỡ nhầm sẽ nhanh chóng thử lại, còn một script thì mất thời gian vô ích. Với một máy chủ khép kín hơn, nơi người ta chủ yếu vào bằng lời mời, hãy chọn kích hoạt **Tự động**: captcha chỉ được áp dụng trong một đợt raid hoặc một cảnh báo DISCON cao, tùy theo [Auto RaidMode](./raid-mode.md#action).
:::

### Nhắc người chưa xác minh <span className="badge-premium">Premium</span> {#reminder}

Một thành viên chưa giải captcha thường quên mất nó. Với [Premium](/vi/premium), RaidProtect nhắc họ: vào các ngày bạn chọn, bot nhắc đến vai trò **@Chưa xác minh** trong kênh captcha, rồi xóa tin nhắn sau một đến hai giây. Mỗi thành viên chưa giải captcha nhận được một thông báo đưa họ quay lại captcha, mà kênh không để lại dấu vết nào.

Nhấp vào “**Nhắc nhở**”, bên cạnh dòng “**Nhắc người chưa xác minh**”, để chỉnh trong một cửa sổ:

| Cài đặt | Giá trị |
|---|---|
| “**Tần suất**” | “**Mỗi ngày**”, hoặc cứ 2 đến 7 ngày một lần |
| “**Khung giờ, theo múi giờ máy chủ**” | một khung 3 giờ, từ “**Từ 0h đến 3h**” đến “**Từ 21h đến 0h**” |
| “**Trừ các ngày này**” | các ngày trong tuần không gửi lời nhắc, ví dụ cuối tuần |

Giờ gửi thay đổi mỗi ngày trong khung giờ, theo [múi giờ của máy chủ](./transparency.md#recap-schedule). Sẽ không có gì được gửi nếu không thành viên nào có vai trò **@Chưa xác minh**. Nếu RaidProtect không viết được trong kênh captcha, dòng “**Nhắc người chưa xác minh**” hiển thị một cảnh báo và nêu tên các quyền còn thiếu.

### Khóa 24 giờ khi thất bại lần thứ hai {#lock}

Mỗi chu kỳ hết lượt thử được ghi lại trên thành viên, kể cả khi họ rời máy chủ sau đó; một thành viên rời đi sau một lần thử hỏng cũng được tính. Một **lần thất bại thứ hai trong vòng 24 giờ** khóa captcha trong 24 giờ: thành viên không thể thử lại nữa, dù rời máy chủ rồi quay lại.

- Với hành động “**Chặn**”, thời gian chặn được kéo dài đến hết thời gian khóa, và nhật ký thất bại có ghi điều đó.
- Vượt qua captcha thành công sẽ xóa khóa.
- Không cần thiết lập gì: khóa áp dụng cho mọi máy chủ dùng captcha, và chỉ liên quan đến máy chủ đó.

### Thời gian chờ trước khi đuổi {#timeout}

Bộ chọn “**Thời gian trước khi bị đuổi**” đề xuất “**Tắt**” (mặc định), 5, 15 hoặc 30 phút, 1 giờ, hoặc một “**Giá trị tùy chỉnh**” từ 30 giây đến 1 giờ, tối đa 24 giờ với [Premium](/vi/premium). Thời gian chờ này được tính ngay từ khi thành viên vào: nếu họ không được xác minh kịp thời, họ chịu hành động thất bại của bạn (đuổi, jail hoặc chặn). Thời hạn vẫn còn hiệu lực sau khi bot khởi động lại.

:::warning
Khi thời gian chờ bị tắt, các tài khoản chưa xác minh ở lại máy chủ và có thể nhắn tin riêng cho các thành viên của bạn. Hãy đặt một thời gian chờ, hoặc đóng tin nhắn riêng bằng [Đóng tin nhắn riêng](./dm-lock.mdx). Quá 15 phút, màn hình cũng yêu cầu bạn bật Đóng tin nhắn riêng: trong suốt thời gian chờ đó, các tài khoản chưa xác minh vẫn ở lại máy chủ.
:::

:::tip Nên chọn thời gian chờ nào?
Một thời gian chờ từ 15 đến 30 phút cho một thành viên thật đủ thời gian quay lại Discord và làm captcha, đồng thời loại bỏ các tài khoản sẽ không bao giờ quay lại.
:::

### Sự đồng ý của Activity {#consent}

Trước câu đố, Activity có thể hiển thị một bước thông báo cho thành viên về dữ liệu được ghi nhận và xin sự đồng ý của họ. Bộ chọn “**Đồng ý của Activity**” chọn bước này hiển thị cho ai:

| Lựa chọn | Bước này hiển thị cho ai |
|---|---|
| “**Thành viên EEA**”, mặc định | Cho thành viên thuộc Khu vực Kinh tế Châu Âu, và những người không rõ quốc gia, được coi như thành viên EEA. |
| “**Mọi người**” | Cho mọi thành viên, bất kể quốc gia. |

Một thành viên từ chối sẽ chịu hành động thất bại của bạn, như khi hết lượt thử.

### Nhật ký {#logs}

Nếu máy chủ của bạn đông người, các nhật ký liên quan đến captcha có thể làm rối kênh nhật ký chính của bạn. Để gửi chúng sang một kênh khác, nhấp vào “**Chỉnh sửa**” bên cạnh kênh xác minh, rồi chọn một kênh trong “**Nhật ký captcha**”, bên dưới kênh đó. Nếu không chọn kênh, chúng đi vào kênh nhật ký của máy chủ. Bạn cũng thấy thiết lập này trong thẻ “**Tiện ích**” > “**Nhật ký RaidProtect**”, ở dòng “**Captcha**”.

Kênh captcha không thể nhận nhật ký, vì các thành viên chưa xác minh có quyền truy cập: RaidProtect từ chối chọn nó làm kênh nhật ký, và từ chối một kênh đang nhận nhật ký làm kênh captcha.

### Cảnh báo của màn hình Captcha {#alerts}

Màn hình Captcha hiển thị các khung thông báo khi có điều gì đó cản trở việc xác minh hoạt động tốt:

<details>
<summary>Bốn cảnh báo có thể có và cách xử lý chúng</summary>

- **Kênh không hiển thị khi vừa vào:** kênh xác minh không nằm trong kênh mặc định nào của Quy trình chào đón Discord. Nhấp vào “**Chuyển vào** _danh mục_” hoặc “**Tạo danh mục mới**” để chúng tôi sửa, hoặc làm theo [hướng dẫn về Quy trình chào đón](../guides/onboarding.md).
- **Lỗ hổng của vai trò @Chưa xác minh:** các vai trò được Quy trình chào đón Discord cấp cùng lúc với **@Chưa xác minh** qua mặt bước xác minh, vai trò **@Chưa xác minh** mang các quyền, **@everyone** có quyền `ADMINISTRATOR`, hoặc các kênh vẫn hiển thị với thành viên đang xác minh (hoặc đang ở jail). Nút “**Sửa**” đóng các kênh liên quan. Nếu đó là chủ ý, “**Đánh dấu là OK**” giữ cảnh báo tắt, giống như các ngoại lệ của [kiểm tra](./audit.md#ignore).
- **Mức độ xác minh Cao:** mức Discord này bắt phải chờ 10 phút trước khi có thể viết. Captcha đã lọc ngay từ lối vào: mức được khuyên dùng khi có captcha là **Trung bình**.
- **Thiếu quyền:** RaidProtect cần `KICK_MEMBERS` và `MANAGE_ROLES`.

</details>

Khi vấn đề đã được giải quyết, hãy nhấp vào “**Làm mới**”.

### Thử captcha {#test-mode}

Không có gì cần bật: một thành viên đội ngũ đã được xác minh (chủ sở hữu, hoặc một thành viên có quyền **Quản trị viên** hoặc **Quản lý máy chủ**) luôn có thể nhấp vào “**Xác minh**” để làm lại captcha. Số lần thử và thời gian giải được áp dụng như với một người mới vào. Không có gì được áp dụng: nhật ký của captcha (“**Chế độ thử của đội ngũ**”) cho biết điều lẽ ra đã được làm.

Nút “**Thử captcha**”, ở đầu màn hình Captcha, cũng mở Activity theo cách tương tự (cần cùng quyền), kể cả khi bạn chưa chọn kênh xác minh.

## ✨ Tính năng bổ sung {#additional-features}

### Vai trò tự động {#autorole}

Vai trò tự động không còn được chỉnh trong captcha: nó đã chuyển sang [Vai trò tự động](./onboarding.md#autorole) của thẻ “**Thành viên mới**”, nơi chấp nhận nhiều vai trò. Thiết lập cũ của bạn đã được lấy sang đó tự động. Khi captcha đang hoạt động, các vai trò này được cấp sau khi vượt qua captcha.

:::tip Cấp vai trò thành viên sau khi xác minh
Hãy đặt vào vai trò tự động vai trò mở các kênh của bạn: nó chỉ được cấp khi vượt qua captcha, nên một tài khoản chưa được xác minh sẽ không thấy các kênh của bạn, nếu chúng chỉ dành cho vai trò đó.
:::

### Gửi lại một thành viên tới captcha {#reverify}

Một tài khoản có vẻ đáng ngờ sau khi vào, hoặc đã được xác minh trước khi bạn bật captcha? Hãy gửi họ lại tới captcha:

- bằng lệnh ```/reverify (thành viên) [lý do]``` ;
- hoặc bằng cách nhấp chuột phải vào thành viên: **Ứng dụng** → **Gửi tới captcha**.

Thành viên mất các vai trò của mình, nhận **@Chưa xác minh** và xác minh lại như một người mới vào. Nếu họ vượt qua, các vai trò được trả lại. Nếu họ thất bại, quy tắc thất bại của bạn được áp dụng (đuổi, jail hoặc chặn), cũng như [thời gian chờ trước khi đuổi](#timeout). Việc gửi lại được ghi vào lịch sử hình phạt của họ như một hình phạt “**Gửi lại tới captcha**”.

Bạn cần quyền `Loại trừ tạm thời thành viên`, và RaidProtect cần `Quản lý vai trò` và `Đuổi thành viên`. Việc gửi lại bị từ chối với chủ sở hữu máy chủ, với thành viên có vai trò cao nhất ngang hoặc cao hơn vai trò của bạn, với thành viên đang trong quá trình xác minh, và với thành viên đang ở jail: hãy gỡ jail trước, nếu không việc vượt qua captcha sẽ trả lại quyền truy cập mà jail đã lấy đi.

### Bypass captcha {#bypass}

Dùng lệnh: ```/bypass captcha [user]```

Hãy thay `[user]` bằng [ID](../guides/id.mdx) mong muốn, người đó sẽ có 10 phút để tham gia máy chủ mà không cần giải captcha. Nếu người dùng đã có mặt, captcha sẽ được giải tự động. Bạn cũng có thể dùng lệnh mà không chỉ định người dùng để biết danh sách người dùng bypass hiện tại.

:::tip Dùng cho ai?
Cho một người đáng tin cậy cần vào ngay mà không phải chờ: một đối tác, một khách mời, một người kiểm duyệt bạn vừa tuyển. Hãy báo họ tham gia trong vòng 10 phút sau khi dùng lệnh.
:::

## 🤝 Captcha và chống raid, kết hợp thì tốt hơn {#raid}

Captcha hoạt động cùng các biện pháp bảo vệ khác dành cho người mới vào:
- **[Auto RaidMode](./raid-mode.md#action):** với hành động “**Gửi tới captcha**”, những người vào trong một đợt sóng phải qua captcha thay vì bị đuổi. Với “**Captcha bị đóng băng trong đợt tấn công**”, họ chờ phía sau captcha và qua nó sau đợt sóng.
- **[Tuổi tối thiểu của tài khoản](./onboarding.md#minage):** hành động “**Giữ lại ở cửa**” chặn một tài khoản quá mới ở một captcha mà họ chỉ giải được khi đủ tuổi.
- **[DISCON](./discon.md#captcha):** từ cấp 4, captcha được bật nếu đã cấu hình, ngay cả khi bạn đã tắt nó. Từ cấp 3, nó được áp dụng cho mọi người vào, bất kể kích hoạt của nó.

## Câu hỏi thường gặp {#faq}

### Có bao lâu để giải captcha?

Thành viên có mặc định 3 lượt thử (1 đến 10) và 30 giây để giải câu đố (có thể tắt, tối đa 5 phút), tính từ thử thách đầu tiên. Mặc định không áp dụng thời gian chờ đuổi nào, nhưng bạn có thể đặt một khoảng lên đến 1 giờ (24 giờ với [Premium](/vi/premium)).

### Điều gì xảy ra nếu một thành viên thất bại ở captcha?

Khi hết lượt thử, họ bị đuổi khỏi máy chủ, hoặc bị đưa vào jail hoặc bị chặn 10 phút trước khi được thử lại nếu bạn đã chọn như vậy. Mỗi chu kỳ hết lượt thử được ghi lại trên thành viên, kể cả khi họ rời máy chủ, sau một lần thử hỏng cũng như khi hết lượt thử: nếu họ thất bại lần thứ hai trong vòng 24 giờ, captcha bị khóa 24 giờ và họ không thể thử lại nữa, dù rời máy chủ rồi quay lại. Vượt qua thành công sẽ xóa khóa. Xem [khóa 24 giờ](#lock).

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
