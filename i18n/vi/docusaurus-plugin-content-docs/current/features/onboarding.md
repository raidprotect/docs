---
title: "Tin nhắn chào mừng Discord và vai trò tự động"
heading: "Thành viên mới: chào đón và sàng lọc"
sidebar_label: Thành viên mới và chào mừng
description: "Chào đón thành viên mới của máy chủ Discord bằng tin nhắn và thẻ chào mừng, cấp vai trò tự động và lọc các tài khoản mới tạo."
keywords: ["chào mừng", "tin nhắn chào", "tin nhắn tạm biệt", "tự động cấp role", "autorole", "tuổi tài khoản", "acc mới tạo", "ảnh đại diện"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Thành viên mới vào máy chủ Discord của bạn nên cảm thấy được chờ đón và nhận đúng vai trò, mà không ai trong đội ngũ phải ra tay. RaidProtect gửi cho họ một **tin nhắn chào mừng** kèm thẻ mang tên họ và cấp các **vai trò tự động**. Bot cũng kiểm soát các **bot** được thêm vào và ngăn các **tài khoản được tạo chỉ để quấy phá**, thường dùng trong các [cuộc raid](/learn/discord-raid).

<InBrief>

- <BotIcon name="User" />**Công dụng:** chào đón từng thành viên mới, cấp vai trò cho họ và từ chối các tài khoản quá mới.
- <BotIcon name="Time" />**Mặc định:** không có tin nhắn chào mừng chừng nào bạn chưa chọn kênh.
- <BotIcon name="Settings" />**Nơi thiết lập:** <SettingsPath to={['Thành viên mới']} />, cạnh [captcha](./captcha.md) và [Auto RaidMode](./raid-mode.md).

</InBrief>

## <BotIcon name="User" />Điều gì xảy ra khi một thành viên vào máy chủ? {#working}

RaidProtect kiểm tra tài khoản trước, rồi mới chào đón. Vì vậy một tài khoản bị từ chối sẽ không nhận vai trò tự động hay tin nhắn chào mừng.

1. **Kiểm soát lượt vào.** [Chế độ raid](./raid-mode.md#action), [tuổi tối thiểu của tài khoản](#minage) rồi [captcha](./captcha.md) được áp dụng, nếu đang bật.
2. **Chào đón thành viên.** Khi đã được chấp nhận, thành viên nhận [vai trò tự động](#autorole) và [tin nhắn chào mừng](#welcome-message).

## <BotIcon name="ChannelText" />Tin nhắn chào mừng {#welcome-message}

Tin nhắn chào mừng được gửi vào kênh bạn chọn khi một thành viên được chấp nhận vào máy chủ. Nó gồm văn bản của bạn, nếu bạn đã viết, và một **thẻ chào mừng** tạo riêng cho mỗi thành viên: ảnh đại diện, « Chào mừng đến với » kèm tên máy chủ, và số thứ tự thành viên, không tính bot.

<Settings start="welcome" />

### Bật tin nhắn chào mừng {#welcome-config}

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Thành viên mới**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Tin nhắn chào mừng**”.
4. Trong “**Kênh chào mừng**”, chọn kênh văn bản nơi tin nhắn sẽ được gửi. Chọn một kênh sẽ bật tin nhắn.

Kênh chào mừng không thể là kênh của captcha, của jail, của HoneyPot hay của DISCON. Nếu kênh bị xóa, thiết lập sẽ bị xóa trống.

Công tắc ở phía trên bên phải màn hình bật hoặc tắt tin nhắn chào mừng. Bản xem trước của tin nhắn hiển thị bên dưới màn hình và được cập nhật sau mỗi lần chỉnh sửa.

Nút “**Gỡ kênh**”, hiển thị bên dưới bộ chọn khi đã chọn một kênh, sẽ gỡ kênh đó: tin nhắn khi ấy không còn được đăng công khai, chỉ thẻ chào mừng của [Activity của captcha](./captcha.md#activity) vẫn hoạt động.

:::info
Để nhận ra bot, RaidProtect cần quyền **Quản lý máy chủ**. Nếu thiếu, màn hình tin nhắn chào mừng sẽ báo cho bạn, và số trên thẻ cũng như `{server.human_count}` sẽ tính cả bot.
:::

### Văn bản và biến {#welcome-text}

<SettingsPath to={['Thành viên mới', 'Tin nhắn chào mừng', 'Nội dung tin nhắn', 'Văn bản']} />

Viết tin nhắn của bạn trong “**Tin nhắn 1**” (tối đa 400 ký tự mỗi tin nhắn), rồi xác nhận. Để trống tất cả các ô nếu chỉ muốn gửi thẻ: tin nhắn khi đó không có văn bản, và thẻ cùng các [nút](#welcome-buttons) hiện riêng lẻ, không có thanh màu.

<SettingsModal name="welcomeText" />

**Nhiều tin nhắn chọn ngẫu nhiên:** hãy điền thêm “**Tin nhắn 2**” để thay đổi lời chào. Mỗi thành viên mới nhận một trong các tin nhắn đã điền, chọn ngẫu nhiên, và bản xem trước trên màn hình hiển thị tin nhắn đầu tiên. Bạn có 2 tin nhắn ở phiên bản miễn phí, 4 tin nhắn với [Premium](/premium) (“**Tin nhắn 3 (Premium)**” và “**Tin nhắn 4 (Premium)**”).

Chừng nào bạn chưa từng đặt văn bản, tin nhắn dùng văn bản mặc định, “Chào mừng `{user.mention}` đến với **`{server.name}`**! 🎉”, bằng ngôn ngữ của máy chủ. Bạn có thể dùng các biến sau:

| Biến | Được thay bằng |
|---|---|
| `{user.mention}` | Lượt nhắc đến thành viên |
| `{user.name}` | Tên người dùng của họ |
| `{user.displayname}` | Tên hiển thị của họ |
| `{user.id}` | [ID](../guides/id.mdx) của họ |
| `{user.created}` | Ngày tạo tài khoản của họ, dạng tương đối (ví dụ “3 năm trước”) |
| `{server.name}` | Tên máy chủ |
| `{server.member_count}` | Số thành viên của máy chủ |
| `{server.human_count}` | Số thành viên của máy chủ, không tính bot |
| `{server.id}` | ID của máy chủ |

:::tip
`{user.created}` giúp đội ngũ của bạn nhận ra ngay một tài khoản được tạo trong cùng ngày, ví dụ: “Chào mừng `{user.mention}`, tài khoản được tạo `{user.created}`.”
:::

### Giao diện {#welcome-look}

<SettingsPath to={['Thành viên mới', 'Tin nhắn chào mừng', 'Nội dung tin nhắn', 'Giao diện']} />

Nút “**Giao diện**” mở một cửa sổ với hai thiết lập:

<SettingsModal name="welcomeLook" />

| Thiết lập | Lựa chọn |
|---|---|
| “**Định dạng tin nhắn**” | “**Embed**” *(mặc định)*: định dạng cổ điển, văn bản và thẻ nằm trong một embed. “**Thành phần V2**”: văn bản, thẻ và các nút nằm trong một khối duy nhất, với bố cục mới của Discord. |
| “**Nền của thẻ**” | “**RaidProtect**” *(mặc định)*: màu chuyển sắc RaidProtect. “**Trơn sáng**” hoặc “**Trơn tối**”: nền đơn sắc, không chuyển sắc. “**Màu tùy chỉnh**” (<PremiumTag />): màu bạn chọn, bằng bộ chọn màu “**Màu nền (premium)**”. |

Nếu không có Premium, màu tùy chỉnh sẽ không được lưu, nhưng các lựa chọn khác của bạn thì có.

### Tùy chọn {#welcome-mention}

<SettingsPath to={['Thành viên mới', 'Tin nhắn chào mừng', 'Tùy chọn']} />

Dòng “**Tùy chọn**” tóm tắt các tùy chọn của tin nhắn. Nhấp vào “**Chỉnh**” để thay đổi chúng trong một cửa sổ:

<SettingsModal name="welcomeOptions" />

- “**Nhắc đến thành viên**”, được đánh dấu theo mặc định: lượt nhắc đến sẽ thông báo cho thành viên mới khi tin nhắn chào mừng của họ được đăng. Nó chỉ nhắc đến những người mới vào, không bao giờ nhắc `@everyone` hay các vai trò.
- “**Xóa lời chào nếu thành viên rời đi sớm**”, không đánh dấu theo mặc định: nếu thành viên rời máy chủ trong vòng 30 phút (24 giờ với [Premium](/premium)), tin nhắn chào mừng của họ bị xóa. Các lượt rời đi hàng loạt, ví dụ sau một cuộc raid, được xử lý cùng nhau.

### Nút {#welcome-buttons}

<SettingsPath to={['Thành viên mới', 'Tin nhắn chào mừng', 'Quản lý các nút']} />

Bạn có thể thêm bên dưới tin nhắn các nút dẫn đến một kênh của máy chủ, ví dụ “Đọc nội quy”. Chọn “**Thêm nút**”, đặt tên cho nút và chọn kênh cần liên kết.

Bạn cũng có thể gắn một **emoji** cho nút: một emoji chuẩn, hoặc emoji của máy chủ này (`<:nom:id>`, `:nom:` hoặc ID của nó). Emoji không hợp lệ không ngăn việc lưu: nút được tạo mà không có emoji.

Để sửa hoặc xóa một nút, hãy chọn nó trong cùng danh sách.

Nếu máy chủ của bạn có hướng dẫn máy chủ (Server Guide) với các hành động, “**Quản lý các nút**” còn đề xuất “**Thêm từ hướng dẫn máy chủ**” (“Lấy các hành động từ hướng dẫn máy chủ của bạn”). Một cửa sổ “**Nút của hướng dẫn máy chủ**” liệt kê các hành động của hướng dẫn: mỗi hành động được đánh dấu trở thành một nút dẫn đến kênh của nó, kèm tiêu đề và emoji. Một nút đã có cho cùng kênh sẽ được thay thế. Tổng số vẫn nằm trong giới hạn bên dưới: vượt quá thì không có gì được lưu và một tin nhắn cho biết mức tối đa.

**Giới hạn:** 2 nút ở bản miễn phí, 4 nút ở bản [premium](/premium). Nếu Premium hết hạn, chỉ 2 nút đầu tiên còn được hiển thị.

### Màu <span className="badge-premium">Premium</span> {#welcome-color}

<PremiumCard only compact>

Đặt màu của riêng bạn cho tin nhắn chào mừng: thanh bên trái và thẻ chào mừng sẽ có cùng tông màu.

Trong “**Nội dung tin nhắn**”, nhấp vào “**Màu**”, rồi lấy một màu trong danh sách hoặc chọn màu của bạn bằng “**Màu tùy chỉnh**”.

Nếu không chọn, tin nhắn lấy màu của [bot đã tùy chỉnh](/premium), nếu không có thì lấy màu mặc định.

</PremiumCard>

### Dòng người đổ vào và raid {#welcome-raid}

- **Gộp nhóm:** khi nhiều thành viên vào cùng lúc, các lượt vào được gộp lại để không làm ngập kênh.
- **Tạm dừng trong một đợt raid:** chừng nào [chế độ raid](./raid-mode.md) của RaidProtect hoặc [Đóng tham gia](./join-lock.mdx) còn hoạt động, không có tin nhắn chào mừng nào được gửi.

## <BotIcon name="Role" />Vai trò tự động {#autorole}

Vai trò tự động được cấp cho mỗi thành viên mới ngay khi họ vào, hoặc sau khi vượt qua [captcha](./captcha.md) nếu captcha đang hoạt động. Chúng thay thế vai trò tự động cũ của captcha, thiết lập của nó đã được lấy sang tự động.

<SettingsPath to={['Thành viên mới', 'Vai trò tự động']} />

Chọn một hoặc nhiều vai trò. Để gỡ mọi vai trò tự động, nhấp “**Đặt lại**”.

<Settings start="autorole" />

**Giới hạn:** 3 vai trò ở bản miễn phí, 10 vai trò ở bản [premium](/premium).

**Hãy chọn vai trò không có quyền:** một vai trò cấp khi vào không nên trao bất kỳ quyền lực nào. RaidProtect từ chối:

- các vai trò do một tích hợp quản lý;
- các vai trò nằm trên vai trò của bot hoặc của bạn;
- các vai trò có quyền kiểm duyệt;
- vai trò chưa xác minh của captcha.

Bot sẽ báo cho bạn nếu một vai trò đã chọn về sau có thêm quyền. Khi một vai trò đã chọn mang các quyền bị từ chối, khung báo lỗi đề xuất nút “**Gỡ các quyền này**” (“**Sửa @vai trò**” nếu có nhiều vai trò) để gỡ chúng thay bạn. Điều kiện giống như với [Vai trò Tag](./tag-role.md): quyền **Quản lý vai trò**, vai trò nằm cao hơn, và không có quyền mà chính bạn không có.

:::warning
Nếu máy chủ của bạn dùng một bot khác cho vai trò tự động, nó có thể cấp vai trò trước captcha. Hãy thay nó bằng các vai trò tự động của RaidProtect.
:::

## <BotIcon name="Bots" />Bot tham gia máy chủ {#bots}

**Antibot** của RaidProtect kiểm soát các bot tham gia máy chủ của bạn.

<SettingsPath to={['Thành viên mới', 'Bot']} />

- **Vai trò của bot:** được cấp cho mỗi bot ngay khi vào, **thay cho** [vai trò tự động](#autorole). Nếu không chọn vai trò nào, bot nhận các vai trò tự động. **Giới hạn:** 1 vai trò ở bản miễn phí, 15 với [Premium](/premium).
- **Đuổi các bot chưa được cho phép:** mọi bot được thêm vào đều bị đuổi, trừ khi đã được [cho phép](#bypass-bot) trước. Tắt theo mặc định.
- **Quản lý việc bot tham gia:** ai được bật hoặc tắt việc đuổi, và cho phép một bot bằng `/bypass bot`.

| Quản lý việc bot tham gia | Ai làm được |
|---|---|
| “**Chỉ chủ sở hữu**” | Chủ sở hữu máy chủ. |
| “**Quản trị viên đã xác thực**” | Các thành viên có quyền Quản trị viên và một phiên [Authentication Manager](./authentication-manager.mdx) đang mở trên máy chủ. |
| “**Quản trị viên**” | Các thành viên có quyền Quản trị viên, không cần phiên. |

Mặc định là chỉ chủ sở hữu trên các máy chủ đã có RaidProtect từ trước, và quản trị viên đã xác thực trên các máy chủ mới. Chủ sở hữu máy chủ luôn làm được, và chỉ họ đổi được thiết lập này.

Với vai trò của bot, RaidProtect từ chối các vai trò do một tích hợp quản lý, nằm trên vai trò của bot hoặc của bạn, và những vai trò có quyền **Quản trị viên**. Một vai trò có quyền kiểm duyệt được chấp nhận, kèm cảnh báo: hãy dành nó cho các bot đáng tin.

### Cho phép một bot {#bypass-bot}

<Command name="/bypass bot [bot]" />

Lệnh này theo [quản lý việc bot tham gia](#bots): mặc định, bạn phải là chủ sở hữu máy chủ hoặc quản trị viên đã xác thực. Thay `[bot]` bằng bot cần cho phép: bot có thể vào máy chủ **một lần**, trong 10 phút sau đó, mà không bị đuổi. Nếu không chỉ định bot, lệnh liệt kê các bot đang được cho phép. Mỗi lần cho phép được ghi vào nhật ký của bạn.

:::info
RaidProtect cần quyền “**Đuổi thành viên**” và một vai trò cao hơn vai trò của bot để đuổi nó. Nếu không, nhật ký sẽ ghi lại điều đó và bot vẫn ở lại.
:::

## <BotIcon name="Calendar" />Tuổi tối thiểu của tài khoản {#minage}

Các cuộc raid thường dùng tài khoản vừa mới tạo. Hãy yêu cầu một tuổi tối thiểu cho tài khoản Discord của thành viên mới: các tài khoản quá mới sẽ bị đuổi hoặc cho chờ. Bộ lọc áp dụng ở mỗi lượt vào, không chỉ trong lúc raid.

<SettingsPath to={['Thành viên mới', 'Tuổi tối thiểu của tài khoản']} />

1. Trong “**Tuổi tối thiểu của tài khoản**”, chọn 2 giờ, 12 giờ, 1 ngày hoặc 2 ngày, hoặc một “**Giá trị tùy chỉnh**” (ví dụ `0y 3d 1h`, tối đa 10 năm).
2. Trong “**Hành động**”, chọn điều xảy ra với các tài khoản quá mới.

Để tắt bộ lọc, nhấp vào “**Đặt lại**”. RaidProtect cần quyền `KICK_MEMBERS`.

<Settings start="minage" />

### Hành động {#minage-action}

| Hành động | Hiệu lực với một tài khoản quá mới |
|---|---|
| “**Đuổi**” (mặc định) | Bị đuổi ở mỗi lần thử chừng nào tài khoản còn quá mới. |
| “**Cách ly đến khi đủ tuổi**” | Vào được nhưng không thấy gì của máy chủ (qua [vai trò Jail](./sanctions.mdx#jail)), và ra khỏi cách ly ngay khi đủ tuổi yêu cầu, vào ngày đã nêu. |
| “**Giữ lại ở cửa**” | Bị chặn ở một [captcha](./captcha.md) mà chỉ giải được khi đủ tuổi. |

Tài khoản nhận một tin nhắn riêng kèm ngày họ sẽ được truy cập máy chủ. Các lần đuổi, cách ly và cấm được ghi trong kênh nhật ký.

Hai hành động cần một thiết lập khác:

- “**Cách ly đến khi đủ tuổi**” cần một Vai trò Jail, được cấu hình trong thẻ “**Kiểm duyệt**” > “**Hình phạt**”. Nếu chưa có, RaidProtect đề xuất cấu hình nó hoặc chọn thay bằng “**Cấm đến khi đủ tuổi**”: tài khoản rời máy chủ và lệnh cấm được gỡ tự động vào đúng ngày.
- “**Giữ lại ở cửa**” cần một [captcha](./captcha.md) đang hoạt động.

### Cho phép một tài khoản quá mới {#bypass-minage}

<Command name="/bypass minage [user]" />

Thay `[user]` bằng [ID](../guides/id.mdx) của thành viên: họ có 10 phút để vào máy chủ mà không bị chặn vì tuổi yêu cầu. Nếu không chỉ định người dùng, lệnh hiển thị danh sách người dùng đang được cho phép.

Lệnh này cũng gỡ cách ly của một tài khoản quá mới. `/unjail` không gỡ được: nó cho biết lệnh cần dùng.

## Câu hỏi thường gặp {#faq}

### Làm sao đặt tin nhắn chào mừng trên Discord?

Với RaidProtect, dùng `/settings`, mở thẻ “**Thành viên mới**” và nhấp “**Cấu hình**” bên cạnh “**Tin nhắn chào mừng**”. Chọn một kênh: tin nhắn được bật, với văn bản mặc định và một thẻ mang tên thành viên. Sau đó bạn có thể đổi [văn bản](#welcome-text), [giao diện](#welcome-look) và [nút](#welcome-buttons).

### Làm sao tự động cấp vai trò cho thành viên mới trên Discord?

Trong `/settings`, mở thẻ “**Thành viên mới**”, nhấp “**Cấu hình**” bên cạnh “**Vai trò tự động**” và chọn các vai trò. Mỗi thành viên mới nhận chúng ngay khi vào, hoặc sau khi vượt qua [captcha](./captcha.md) nếu captcha đang bật.

### Vì sao tin nhắn chào mừng không được gửi?

Hãy kiểm tra công tắc đã bật và đã chọn kênh: nếu kênh bị xóa, thiết lập sẽ bị xóa trống. Với captcha, tin nhắn chỉ được gửi sau khi vượt qua captcha. Tin nhắn cũng bị tạm dừng trong một đợt raid hoặc khi [Đóng tham gia](./join-lock.mdx) đang bật.

### Làm sao ngăn thêm bot vào máy chủ Discord?

Bật “**Đuổi các bot chưa được cho phép**” trong thiết lập [bot tham gia](#bots): mọi bot được thêm vào đều bị đuổi, trừ khi bạn đã cho phép nó trước bằng `/bypass bot [bot]`.

### Tin nhắn chào mừng có miễn phí không?

Có, kèm thẻ, 2 tin nhắn chọn ngẫu nhiên và 2 nút. [Premium](/premium) nâng lên 4 tin nhắn và 4 nút, đồng thời thêm màu cho tin nhắn và màu tùy chỉnh cho nền của thẻ.

### Khi nào tin nhắn chào mừng được gửi?

Khi thành viên được chấp nhận: ngay khi vào nếu captcha không áp dụng, nếu không thì sau khi vượt qua captcha. Nó không được gửi trong một đợt raid hay khi Đóng tham gia đang bật.

### Có thể bỏ thẻ chào mừng không?

Không, thẻ chào mừng được đính kèm vào mỗi tin nhắn chào mừng. Tuy nhiên, bạn có thể đổi nền của nó trong [Giao diện](#welcome-look): màu chuyển sắc RaidProtect, một nền đơn sắc sáng hoặc tối, hoặc một màu bạn chọn với Premium.

### Có thể cấp bao nhiêu vai trò tự động?

3 vai trò ở bản miễn phí và 10 với Premium. Các vai trò mang quyền kiểm duyệt bị từ chối.

### Vai trò tự động có được cấp trước captcha không?

Không. Khi captcha áp dụng cho thành viên, các vai trò tự động của họ được cấp sau khi vượt qua captcha.

### Nên chọn tuổi tối thiểu bao nhiêu?

Một giá trị từ vài giờ đến 1 ngày là đủ để loại phần lớn các tài khoản được tạo cho một đợt raid, mà không làm phiền các thành viên thật. [Lệnh `/setup`](../setup.md) đặt mặc định 6 giờ.

### Một tài khoản quá mới có bị cấm không?

Không, mặc định thì không: nó bị đuổi ở mỗi lần thử. Bạn cũng có thể cách ly nó đến khi đủ tuổi hoặc giữ nó sau captcha. Cấm tạm thời chỉ là phương án dự phòng khi vai trò Jail chưa được cấu hình.
