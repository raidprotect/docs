---
title: "Tài khoản phụ Discord: phát hiện và xử phạt"
heading: "Tài khoản phụ: phát hiện và xử phạt"
sidebar_label: Tài khoản phụ
description: "Phát hiện tài khoản phụ trên máy chủ Discord, liên kết chúng bằng /alt và chặn thành viên bị cấm quay lại bằng một tài khoản khác."
keywords: ["acc phụ", "tài khoản phụ", "clone", "nick thứ hai", "lách ban", "bị ban vẫn vào lại", "né lệnh cấm"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Bạn cấm một thành viên khỏi máy chủ Discord, vậy mà hôm sau họ quay lại bằng một tài khoản khác. Tính năng **tài khoản phụ** của RaidProtect cho phép đội ngũ của bạn khai báo rằng nhiều tài khoản thuộc về cùng một người. [Hình phạt](./sanctions.mdx) của tài khoản này sẽ lan sang các tài khoản còn lại.

<ExperimentCard title="Identity Update">

**Identity Update** là một thử nghiệm dành riêng cho máy chủ <PremiumTag />.

</ExperimentCard>

<InBrief>

- <BotIcon name="User" />**Công dụng:** liên kết các tài khoản của cùng một người, để họ không né được hình phạt.
- <BotIcon name="Alert" />**Mặc định:** ở captcha, nếu có khả năng là tài khoản phụ, đội ngũ của bạn sẽ được cảnh báo. Bot chỉ tự liên kết các tài khoản có độ tin cậy “**Cao**”.
- <BotIcon name="Settings" />**Nơi thiết lập:** <SettingsPath to={['Kiểm duyệt', 'Tài khoản phụ']} />

</InBrief>

## <BotIcon name="User" />Tài khoản phụ hoạt động thế nào? {#working}

Một **nhóm** gồm các tài khoản mà đội ngũ của bạn coi là cùng một người. Nhóm chỉ thuộc về máy chủ của bạn, không chia sẻ với máy chủ nào khác. Một tài khoản vào nhóm bằng hai cách:

- **Do đội ngũ của bạn**, bằng [lệnh `/alt`](#alt).
- **Qua captcha**: [Activity của captcha](./captcha.md#activity-alts) có thể tự liên kết hai tài khoản chắc chắn là cùng một người, hoặc [cảnh báo đội ngũ](#alerts) khi nghi có liên kết. Nó dựa vào thiết bị, [không bao giờ dựa vào địa chỉ IP](#ip).

Sau khi các tài khoản được liên kết:

- **Hình phạt dùng chung** <PremiumTag />: cấm, đuổi, mute, jail và timeout lan sang các tài khoản khác trong nhóm, theo [chế độ](#modes) bạn chọn cho từng hình phạt. Hình phạt vẫn mang tên tài khoản bị nhắm đến, các tài khoản còn lại chỉ nhận trạng thái của nó. Timeout và mute do AutoMod của Discord đặt cũng lan sang.
- **Gỡ chung**: gỡ hình phạt của bất kỳ tài khoản nào cũng gỡ cho tất cả.
- **Tìm kiếm theo nhóm**: [tìm kiếm hình phạt](./sanctions.mdx#search) của một tài khoản cũng hiển thị hình phạt của các tài khoản khác trong nhóm.
- **Nhật ký**: các liên kết, việc gỡ và thay đổi tài khoản chính được ghi lại trong [nhật ký kiểm duyệt](./moderation.mdx#logs). Nhật ký của một hình phạt nêu các tài khoản liên kết kèm tên người dùng của chúng và, ở định dạng embed, có một nút “**Tài khoản liên kết**” mở bảng `/alt` của thành viên bị xử phạt.

Hình phạt **không bao giờ** lan sang các tài khoản đang kiểm duyệt máy chủ (quản trị viên, quản lý máy chủ, cấm, đuổi hoặc timeout thành viên), chủ máy chủ và bot.

**Giới hạn:** không giới hạn số tài khoản trong một nhóm hay số nhóm. Một hình phạt lan sang tối đa **10 tài khoản liên kết** cùng lúc. Các tài khoản còn lại bị xử phạt khi họ nhắn tin hoặc tham gia máy chủ, và nút bên dưới hình phạt sẽ xử phạt họ ngay.

## <BotIcon name="Invite" />Liên kết tài khoản bằng /alt {#alt}

<Command name="/alt [thanhvien] [khac]" />

<Settings start="alt:panel" />

- **Không có tùy chọn**, lệnh hiển thị danh sách các nhóm tài khoản liên kết của máy chủ. Nút “**Liên kết hai tài khoản**” ở đó liên kết hai thành viên của máy chủ, hoặc hai tài khoản không có mặt bằng ID của chúng.
- **Với `[thanhvien]`**, lệnh hiển thị nhóm của tài khoản đó, hoặc riêng tài khoản đó nếu chưa liên kết với tài khoản nào. Mỗi tài khoản hiện kèm trạng thái (bị cấm khỏi máy chủ, trong máy chủ, không trong máy chủ, bị cách ly), tài khoản chính đứng đầu.
- **Với `[thanhvien]` và `[khac]`**, lệnh liên kết thẳng hai tài khoản, được khai báo là cùng một người.

Thay `[thanhvien]` và `[khac]` bằng lượt đề cập hoặc [ID](../guides/id.mdx) của các tài khoản bạn muốn. Không thể liên kết bot. Các nút của `/alt` cần cùng quyền với lệnh.

Nếu một tài khoản trong nhóm đã bị cấm, các tài khoản liên kết dùng chung lệnh cấm đó <PremiumTag />. RaidProtect sẽ đề xuất “**Cấm cả nhóm**” các tài khoản khác, “**Gỡ lệnh cấm**” của tài khoản bị cấm cho tất cả, hoặc chọn “**Để sau**”.

### Quản lý một nhóm {#manage-group}

Từ bảng của một nhóm, “**Liên kết thành viên**” thêm một tài khoản: một thành viên của máy chủ, hoặc ID Discord của tài khoản không có trong máy chủ. Mỗi tài khoản cũng có menu « ... » riêng:

- “**Tài khoản chính**” đặt nó làm tài khoản được giữ lại khi [Mỗi người một tài khoản](#single-account) được bật.
- “**Mở /alt của tài khoản này**” hiển thị bảng của nó.
- “**Gỡ khỏi nhóm**” cắt liên kết. Tài khoản bị gỡ không còn được coi là cùng một người, nhưng nếu đã bị cấm cùng nhóm thì vẫn bị cấm.

Bạn cũng thấy các tài khoản liên kết của một thành viên trong [chế độ xem kiểm duyệt `/modview`](./moderation.mdx#modview), với nút “**Quản lý**”.

## <BotIcon name="Settings" />Thiết lập tài khoản phụ {#config}

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Kiểm duyệt**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Tài khoản phụ**”.

<Settings start="alts" />

Màn hình mở ra với thiết lập [Mỗi người một tài khoản](#single-account), tiếp theo là hình phạt cho các tài khoản liên kết.

### Hình phạt cho tài khoản liên kết <span className="badge-premium">Premium</span> {#modes}

<SettingsPath to={['Kiểm duyệt', 'Tài khoản phụ', 'Hình phạt cho tài khoản liên kết']} />

<PremiumCard only compact>

Với mỗi hình phạt, bạn chọn cách nó lan sang nhóm: nhấp “**Chỉnh sửa**”, rồi chọn một chế độ cho từng hình phạt. Bộ chọn “**Đặt tất cả thành…**” trên màn hình áp dụng cùng một chế độ cho mọi hình phạt cùng lúc.

</PremiumCard>

<SettingsModal name="altsModes" />

| Chế độ | Hiệu lực | Hình phạt liên quan |
|---|---|---|
| “**Ngay lập tức**” *(mặc định)* | Cấm: tất cả tài khoản liên kết bị cấm ngay, dù có mặt hay không. Đuổi: các tài khoản liên kết đang có trên máy chủ cũng bị đuổi. Mute, jail và timeout: các tài khoản có mặt bị xử phạt ngay, các tài khoản khác khi họ xuất hiện. | Tất cả |
| “**Có mặt thì ngay, còn lại khi xuất hiện**” | Các tài khoản có mặt bị cấm ngay, các tài khoản vắng mặt bị cấm nếu họ tham gia máy chủ trong thời gian bị cấm. | Cấm |
| “**Bẫy**” | Chỉ tài khoản bị nhắm đến bị xử phạt. Một tài khoản khác trong nhóm xuất hiện hoặc viết tin nhắn trong thời gian có hình phạt sẽ bị coi là né tránh và nhận [hình phạt né tránh](#evasion). | Tất cả trừ đuổi |
| “**Tắt**” | Hình phạt chỉ nhắm vào tài khoản được chọn. | Tất cả |

### Hình phạt nhóm {#group-sanction}

Khi một hình phạt lan sang nhiều tài khoản, lịch sử ([`/sanctions`](./sanctions.mdx#search), `/modview`) hiển thị **một hình phạt nhóm duy nhất**, ví dụ “**Cấm cả nhóm**”. Hình phạt liệt kê các tài khoản liên quan (“**Tài khoản**”) cùng trạng thái của từng tài khoản.

- Hủy, xóa hoặc sửa (lý do, thời lượng) hình phạt nhóm sẽ tác động lên tất cả tài khoản cùng lúc.
- Mỗi tài khoản giữ dòng riêng của nó, ghi “Thuộc hình phạt nhóm”. Đó là dòng duy nhất họ thấy trong `/my-sanctions`.

### Hình phạt né tránh {#evasion}

<SettingsPath to={['Kiểm duyệt', 'Tài khoản phụ', 'Hình phạt né tránh']} />

Hình phạt này áp dụng cho tài khoản liên kết ở chế độ “**Bẫy**”: tài khoản vào máy chủ hoặc nhắn tin trong lúc nhóm đang bị phạt. Nhấp “**Chỉnh sửa**”, rồi chọn “**Hình phạt**” và, nếu cần, “**Thời lượng**”:

- “**Phần còn lại của hình phạt**” *(mặc định)*: tài khoản dùng chung hình phạt của nhóm cho đến khi kết thúc, không có hình phạt riêng mang tên nó.
- **Một hình phạt** (Cấm, Đuổi, Mute, Jail hoặc Timeout): hình phạt được áp dụng mang tên tài khoản, với thời lượng riêng, và sau đó có hiệu lực cho cả nhóm. Mute hoặc jail sẽ quay lại nếu tài khoản rời máy chủ rồi tham gia lại. Để trống thời lượng cho hình phạt vĩnh viễn (ví dụ: `1h`, `3d`, `2w`).

<SettingsModal name="altsEvasion" />

:::info
Timeout luôn cần một thời lượng, tối đa 28 ngày. Mute và jail cần [vai trò](./sanctions.mdx#config) của chúng đã được cấu hình.
:::

### Mỗi người một tài khoản {#single-account}

<SettingsPath to={['Kiểm duyệt', 'Tài khoản phụ', 'Mỗi người một tài khoản']} />

Nhấp “**Bật**” để chỉ **tài khoản chính** của mỗi nhóm được hoạt động trên máy chủ. Các tài khoản khác bị **cách ly** bằng [vai trò jail](./sanctions.mdx#jail) (hình phạt “**Cách ly**” trong lịch sử). Chúng tự thoát khỏi cách ly nếu trở thành tài khoản chính hoặc bị gỡ khỏi nhóm.

:::info
Thiết lập này cần một [vai trò Jail](./sanctions.mdx#jail). Nếu chưa có, một cửa sổ sẽ đề xuất bạn “**Bật và thiết lập jail**”: thiết lập được bật, và các tài khoản phụ bị cách ly ngay khi vai trò tồn tại.
:::

Để đổi tài khoản chính của một nhóm, hãy dùng `/alt` với một trong các tài khoản, rồi bộ chọn “**Chỉnh sửa một tài khoản của nhóm**”.

RaidProtect ghi nhớ một liên kết đến từ đội ngũ của bạn hay từ bot (xem [captcha](./captcha.md#activity-alts)). Xác nhận thủ công một liên kết do bot tạo sẽ biến nó thành liên kết của đội ngũ, và một liên kết do đội ngũ tạo không bao giờ trở lại thành liên kết của bot.

### Cảnh báo tài khoản phụ {#alerts}

<SettingsPath to={['Kiểm duyệt', 'Tài khoản phụ', 'Cảnh báo tài khoản phụ']} />

Đội ngũ của bạn được cảnh báo trong hai trường hợp:

- **Ở captcha**, khi một người mới vào có khả năng liên quan đến một thành viên của máy chủ. Đội ngũ của bạn chọn liên kết hay không. Liên kết được tạo tự động thì không gửi cảnh báo.
- **Khi có hình phạt**, khi RaidProtect biết các tài khoản phụ có khả năng của thành viên bị xử phạt. Chúng được báo trong phần xác nhận hình phạt hoặc bằng cảnh báo “**Có thể là tài khoản phụ: … (thành viên bị xử phạt)**”.

Nhấp “**Ngưỡng**” hoặc “**Kênh và vai trò**” để chỉnh các cảnh báo này. Phần tóm tắt trên dòng mô tả từng ngưỡng và nêu tên kênh và vai trò.

**Ngưỡng:**

| Thiết lập | Giá trị | Mặc định |
|---|---|---|
| “**Ngưỡng cảnh báo**” | “**Không bao giờ**” (các nghi ngờ chỉ nằm trong nhật ký của captcha), “**Thấp**”, “**Có thể**” hoặc “**Cao**”: mức tin cậy từ đó đội ngũ được cảnh báo | Có thể |
| “**Ngưỡng tự động liên kết**” | “**Có thể**”, “**Cao**” hoặc “**Không bao giờ tự động**”: mức tin cậy từ đó captcha tự liên kết. Đội ngũ và các nhóm đã hình thành không bao giờ bị liên kết tự động | Cao |

Ngưỡng cảnh báo luôn thấp hơn hẳn ngưỡng tự động liên kết.

**Kênh và vai trò:**

- “**Kênh cảnh báo**”: không bắt buộc. Nếu không chọn kênh, cảnh báo được gửi vào kênh [báo cáo](./reports.md), rồi vào nhật ký captcha, không đề cập ai.
- “**Mention**”: một vai trò, `@everyone` hoặc `@here`. Vai trò được báo ở lần nghi ngờ đầu tiên, sau đó cứ 5 cảnh báo hoặc mỗi giờ.
- “**Tạo kênh**” và “**Tạo vai trò**”: RaidProtect tạo kênh #canh-bao-tai-khoan-phu, đóng với `@everyone`, và vai trò “Cảnh báo tài khoản phụ”. Ô được chọn sẽ được ưu tiên hơn kênh hoặc vai trò đang chọn.

**Xử lý một cảnh báo:** mỗi tài khoản có khả năng có dòng và menu « ... » riêng. Chọn “**Liên kết**” hoặc “**Giữ không liên kết**” khi còn nghi ngờ, “**Hủy liên kết**” hoặc “**Giữ liên kết**” với liên kết được tạo tự động. Lựa chọn sẽ thay menu bằng kết quả và tên người quyết định. Cảnh báo được coi là đã xử lý khi mọi dòng đều xong.

## Câu hỏi thường gặp {#faq}

### Làm sao biết một thành viên có tài khoản phụ trên Discord?

Với [captcha](./captcha.md#activity-alts) của RaidProtect, một người mới vào có khả năng cùng chủ với một thành viên của máy chủ sẽ được báo cho đội ngũ của bạn. Để xem các tài khoản đã liên kết với một thành viên, dùng `/alt` với lượt đề cập hoặc [ID](../guides/id.mdx) của họ.

### Làm sao chặn thành viên bị cấm quay lại bằng tài khoản khác?

Liên kết các tài khoản của họ bằng `/alt`. Ở chế độ “**Ngay lập tức**”, cấm một tài khoản sẽ cấm luôn mọi tài khoản còn lại, kể cả những tài khoản không có trong máy chủ. Việc lan hình phạt chỉ dành cho máy chủ [Premium](/premium).

### Làm sao cấm tài khoản phụ trên máy chủ Discord?

Bật [Mỗi người một tài khoản](#single-account): chỉ tài khoản chính của mỗi nhóm giữ quyền vào máy chủ, các tài khoản khác bị cách ly bằng vai trò Jail. Thiết lập này tác động lên các tài khoản được liên kết, dù bởi đội ngũ của bạn hay bởi captcha.

### Tài khoản phụ có được chia sẻ giữa các máy chủ không?

Không. Các nhóm là riêng của máy chủ bạn và không có gì được chia sẻ với các máy chủ khác.

### RaidProtect có dùng địa chỉ IP để phát hiện tài khoản phụ không? {#ip}

Không. Chúng tôi không bao giờ lấy địa chỉ IP: bot không nhận được nó từ Discord, và [Activity của captcha](./captcha.md#privacy) đi qua proxy của Discord, nơi không chuyển nó đi. Tài khoản phụ được đội ngũ của bạn liên kết bằng `/alt`, hoặc được phát hiện nhờ việc kiểm tra thiết bị, thực hiện khi có sự đồng ý của thành viên. Một liên kết chỉ dựa vào thiết bị không bao giờ được áp dụng tự động: nó được đề xuất cho đội ngũ của bạn. Để tìm hiểu thêm, hãy đọc bài viết của chúng tôi về [captcha và xác minh trên Discord](/learn/captcha-discord#alts).

### Điều gì xảy ra khi tôi gỡ cấm một trong các tài khoản?

Gỡ hình phạt của một tài khoản sẽ gỡ cho tất cả tài khoản trong nhóm.

### Tôi có thể liên kết tài khoản không có trong máy chủ không?

Có. Trong bảng điều khiển `/alt`, nhấp vào “**Liên kết thành viên**” và nhập ID Discord của tài khoản đó.

### Ai có thể dùng /alt?

Các thành viên có quyền **Cấm thành viên**.
