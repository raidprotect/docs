---
title: "Chống raid Discord: bảo vệ máy chủ của bạn"
heading: "Chống raid: chặn lượng lớn người vào cùng lúc"
sidebar_label: Chống raid
description: "Chống raid của RaidProtect phát hiện đợt tài khoản ồ ạt vào máy chủ Discord và tự động chặn. Thiết lập, lệnh và câu hỏi thường gặp."
keywords: ["tấn công", "raid", "vào server ồ ạt", "bị raid", "chống raid"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

[Raid Discord](/learn/discord-raid) là một đợt tài khoản ồ ạt vào máy chủ của bạn trong vài giây để spam hoặc quấy rối thành viên. **Chống raid** của RaidProtect nhận ra đợt này và tự dừng nó, kể cả khi không có người kiểm duyệt nào trực tuyến. Bạn chọn bot làm gì với những người mới vào: chặn lời mời, đuổi họ hoặc gửi họ tới [captcha](./captcha.md).

<RaidModeMockup />

<InBrief>

- <BotIcon name="AntiraidWhite" />**Công dụng:** ngăn một đợt tài khoản vào ồ ạt, rồi mở lại máy chủ khi đợt đó đã qua.
- <BotIcon name="Time" />**Mặc định:** kích hoạt khi có 10 người vào trong 10 giây và kéo dài 5 phút.
- <BotIcon name="Settings" />**Nơi cấu hình:** <SettingsPath to={['Thành viên mới', 'Auto RaidMode']} />

</InBrief>

## <BotIcon name="AntiraidWhite" />Chống raid hoạt động thế nào? {#raid-mode}

<Anchor id="working" />Khi bị raid, các tài khoản vào nhanh hơn người kiểm duyệt có thể cấm. Vì vậy RaidProtect không xử lý từng tài khoản: nó chuyển máy chủ sang **chế độ raid**, tác động lên mọi người vào cùng một lúc.

1. **Nó phát hiện đợt vào.** **Auto RaidMode** đếm số người vào trong 10 giây. Vượt ngưỡng của bạn, nó bật chế độ raid.
2. **Nó chặn người mới vào.** Mặc định, Discord đóng lời mời. Bạn có thể chọn [hành động khác](#action).
3. **Nó xử lý đợt vào.** Các tài khoản đã vào bị đuổi, hoặc bị đưa về sau captcha nếu bạn chọn hành động captcha.
4. **Nó mở lại máy chủ.** Chế độ raid tắt sau [thời lượng đã chọn](#duration), tối đa 24 giờ.

Một tin nhắn trong kênh nhật ký của bạn thông báo mỗi lần bật và mỗi lần tắt. [Tin nhắn chào mừng](./onboarding.md#welcome-message) được tạm dừng trong thời gian này, để không làm đầy kênh chào mừng.

## <BotIcon name="Settings" />Cấu hình chống raid tự động {#config}

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Thành viên mới**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Auto RaidMode**”.
4. Bật nó bằng công tắc ở trên cùng bên phải.

Mọi thiết lập bên dưới đều nằm trên màn hình này. RaidProtect cần quyền **Quản lý máy chủ**.

<Settings start="antiraid" />

### Số người vào {#threshold}

<SettingsPath to={['Thành viên mới', 'Auto RaidMode', 'Số thành viên / 10 giây']} />

Chọn 10, 15, 20 hoặc 30 thành viên trong 10 giây, hoặc một “**Giá trị tùy chỉnh**”. Từ 10 đến 20 phù hợp với hầu hết máy chủ. Nếu máy chủ của bạn thường có nhiều thành viên vào cùng lúc, hãy tăng số này: nếu không, một thông báo hay một đợt hợp tác cũng có thể bật chế độ raid dù không có raid (một báo động giả).

### Thời lượng {#duration}

<SettingsPath to={['Thành viên mới', 'Auto RaidMode', 'Thời lượng trước khi tắt']} />

Chọn 1, 2, 5 hoặc 10 phút, hoặc một “**Giá trị tùy chỉnh**” từ 10 giây đến 24 giờ (ví dụ `5m 30s`). Mặc định, chế độ raid kéo dài 5 phút.

### Hành động trong đợt raid {#action}

<SettingsPath to={['Thành viên mới', 'Auto RaidMode', 'Hành động trong đợt tấn công']} />

| Hành động | Điều xảy ra với tài khoản mới | Khả dụng |
|---|---|---|
| “**Khoá lời mời**” (mặc định) | Discord đóng lời mời của máy chủ, không ai vào được. | Miễn phí, cần bật cộng đồng |
| “**Đuổi những người vào**” | Mỗi người vào bị đuổi, kèm một tin nhắn riêng mời họ quay lại sau đợt raid. | <PremiumTag /> |
| “**Gửi tới captcha**” | Người mới vào phải qua captcha để vào. | Miễn phí, cần captcha đang bật |
| “**Captcha bị đóng băng trong đợt tấn công**” | Người mới vào chờ đến hết đợt raid rồi mới qua captcha. | Miễn phí, cần captcha đang bật |

:::warning
“**Khoá lời mời**” cần các tính năng cộng đồng của Discord. [Hãy kiểm tra máy chủ của bạn đã bật cộng đồng.](../guides/community.md) Các hành động khác hoạt động mà không cần.

Nếu bạn chọn hành động captcha trong khi captcha không dùng được, RaidProtect đuổi đợt vào rồi chặn lời mời.
:::

:::tip
Với hành động captcha, hãy đặt [kích hoạt captcha](./captcha.md#trigger) ở **Tự động**: khi đó thành viên mới chỉ phải qua captcha trong lúc có raid.
:::

#### Đuổi những người vào <span className="badge-premium">Premium</span> {#kick-mode}

<PremiumCard only compact>

Hành động “**Đuổi những người vào**” hoạt động mà không cần cộng đồng Discord. Nó thay cho công tắc “**Chế độ đuổi**” cũ. Nếu Premium hết hạn, hành động trở về “**Khoá lời mời**”.

</PremiumCard>

### Đóng tin nhắn riêng trong đợt raid {#close-dm}

<SettingsPath to={['Thành viên mới', 'Auto RaidMode', 'Đóng tin nhắn riêng']} />

Kẻ raid thường tranh thủ gửi [lừa đảo](/learn/token-grabber) và phishing cho thành viên của bạn qua tin nhắn riêng. Với tùy chọn này, tin nhắn riêng giữa các thành viên máy chủ bị đóng ngay khi Auto RaidMode bật, và trở về thiết lập trước đó khi kết thúc.

Tùy chọn chỉ áp dụng với hành động “**Khoá lời mời**”. Để đóng tin nhắn riêng thường xuyên, hãy dùng [Đóng tin nhắn riêng](./dm-lock.mdx).

## <BotIcon name="Alert" />Bật hoặc dừng chế độ raid bằng tay {#enable}

Bạn thấy một đợt raid bắt đầu dưới ngưỡng, hoặc bạn đang chờ một cuộc tấn công? Đừng chờ phát hiện.

<Command name="/raidmode [status] [duration]" />

- **Không có tùy chọn**, lệnh hiển thị trạng thái chế độ raid, kèm một nút để bật hoặc dừng.
- <Anchor id="disable" />**`[status]`**: `True` để bật, `False` để dừng.
- **`[duration]`**: ví dụ `30m` hoặc `2h`, tối đa 24 giờ. Nếu không có, thời lượng của Auto RaidMode được áp dụng.

Chế độ raid thủ công áp dụng cùng [hành động](#action) với Auto RaidMode. Lệnh này cũng [dùng được bằng tiền tố](../guides/prefix.md).

Để đóng máy chủ với thành viên mới quá 24 giờ, hãy dùng [Đóng tham gia](./join-lock.mdx) với `/joinlock`.

## <BotIcon name="User" />Cho một thành viên vào trong lúc có raid {#bypass-raid}

Bạn đang chờ một người đáng tin? Cho họ 10 phút để vào máy chủ mà không bị đuổi.

<Command name="/bypass raid [user]" />

Thay `[user]` bằng [ID](../guides/id.mdx) của họ. Nếu không nêu người dùng, lệnh hiển thị danh sách thành viên được phép, tối đa 7 người cùng lúc.

:::warning
Lệnh này chỉ dùng với hành động “**Đuổi những người vào**”. Nếu lời mời bị chặn, Discord không cho ai vào. Với hành động captcha, hãy dùng [bypass captcha](./captcha.md#bypass).
:::

## <BotIcon name="Calendar" />Từ chối tài khoản quá mới {#minage}

Các đợt raid thường dùng tài khoản tạo trong ngày. Bạn có thể từ chối chúng quanh năm, không chỉ trong một đợt.

<FeatureCard icon="Calendar" title="Tuổi tối thiểu của tài khoản" to="/docs/features/onboarding#minage">

Chọn độ tuổi yêu cầu và điều xảy ra với tài khoản quá trẻ: đuổi, cách ly cho đến khi đủ tuổi, hoặc chờ sau captcha.

</FeatureCard>

### Cho phép một tài khoản mới {#bypass-minage}

<Command name="/bypass minage [user]" />

Mọi thứ được giải thích trong [bypass tuổi tối thiểu](./onboarding.md#bypass-minage).

## Câu hỏi thường gặp {#faq}

### Máy chủ Discord của tôi đang bị raid, phải làm gì?

Bật ngay chế độ raid bằng `/raidmode` để dừng người vào. Nếu những kẻ raid đã vào đang spam, hãy khóa các kênh bị nhắm bằng [`/lock`](./channel-lock.md), hoặc đưa [DISCON](./discon.md) lên cấp 1 để gỡ quyền nhắn của `@everyone`. Khi mọi việc đã yên, hãy cấm các tài khoản còn lại và sửa các kênh hoặc vai trò bị ảnh hưởng bằng [bản sao lưu](./backup.md).

### Làm sao để bảo vệ máy chủ Discord khỏi raid?

Bật Auto RaidMode, yêu cầu [tuổi tối thiểu của tài khoản](./onboarding.md#minage) và thêm [captcha](./captcha.md) ở cửa vào. [Chống spam](./anti-spam.mdx) lo các tin nhắn của những người vẫn lọt qua.

### Chống raid của RaidProtect có miễn phí không?

Có. Phát hiện tự động, lệnh `/raidmode`, chặn lời mời và hai hành động captcha đều miễn phí. Chỉ hành động “**Đuổi những người vào**” dành riêng cho các máy chủ [Premium](/premium).

### Chế độ raid bật mà không có raid, làm sao tránh?

Nhiều thành viên đã vào cùng lúc, ví dụ sau một thông báo. Hãy tắt nó bằng `/raidmode`, rồi tăng [số người vào](#threshold) trong thiết lập Auto RaidMode.

### Chống raid khác chống spam thế nào?

Chống raid theo dõi **lượt vào**: nó dừng một đợt tài khoản vào máy chủ. [Chống spam](./anti-spam.mdx) theo dõi **tin nhắn**: nó xử phạt thành viên gửi quá nhiều.

### Chế độ raid có tự động bật không?

Có. Mặc định, chúng tôi bật chế độ raid khi có 10 người dùng vào máy chủ của bạn trong 10 giây. Ngưỡng này chỉnh được trong thiết lập Auto RaidMode.

### Chế độ raid làm gì với những người mới vào?

Tùy hành động đã chọn: chặn lời mời (mặc định), đuổi những người vào ([Premium](/premium)), gửi họ tới captcha, hoặc bắt họ chờ sau một captcha bị đóng băng cho đến khi đợt sóng kết thúc.

### Làm sao bật chế độ raid thủ công?

Một người dùng có quyền đuổi chạy lệnh `/raidmode`. Khi đó một tin nhắn được đăng trong kênh nhật ký để báo việc kích hoạt, và hành động đã chọn được áp dụng cho những người vào.

### Chế độ raid có tự tắt không?

Có. Chế độ raid tắt sau thời lượng đã chọn trong `/raidmode`, hoặc nếu không có thì sau thời lượng của Auto RaidMode (mặc định 5 phút, tối đa 24 giờ). Bạn có thể dừng sớm hơn bằng cùng lệnh.

### Có cần bật cộng đồng Discord không?

Chỉ với hành động “**Khoá lời mời**”, vốn dùng việc đóng lời mời của Discord. Các hành động “**Đuổi những người vào**”, “**Gửi tới captcha**” và “**Captcha bị đóng băng trong đợt tấn công**” hoạt động mà không cần.

### Có thể cho một thành viên hợp lệ tham gia trong một đợt raid không?

Có, bằng lệnh `/bypass raid [user]` khi hành động là “**Đuổi những người vào**”: thành viên khi đó có 10 phút để vào mà không bị đuổi (tối đa 7 người dùng bypass cùng lúc). Với các hành động captcha, hãy dùng `/bypass captcha [user]`.
