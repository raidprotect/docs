---
title: Thành viên mới và chào đón
description: "Phần chào đón của RaidProtect chào mừng các thành viên mới của máy chủ Discord của bạn, cấp vai trò cho họ và lọc các tài khoản quá mới."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Phần **chào đón** của RaidProtect lo cho các thành viên mới của máy chủ Discord của bạn ngay khi họ vào: một **tin nhắn chào mừng** kèm thẻ mang tên họ, các **vai trò tự động**, và một **tuổi tối thiểu của tài khoản** giữ ở ngoài các tài khoản được tạo riêng cho dịp này, vốn thường được dùng trong các [đợt raid](/vi/learn/discord-raid). Ba thiết lập này nằm trong thẻ “**Thành viên mới**” của `/settings`, bên cạnh [captcha](./captcha.md) và [Auto RaidMode](./raid-mode.md).

## ❓ Cách hoạt động {#working}

Khi một người dùng tham gia máy chủ của bạn, [chế độ raid](./raid-mode.md#action), [tuổi tối thiểu của tài khoản](#minage) rồi [captcha](./captcha.md) được áp dụng trước khi họ được chấp nhận. Sau khi được chấp nhận, họ nhận [vai trò tự động](#autorole) và [tin nhắn chào mừng](#welcome-message).

## 👋 Tin nhắn chào mừng {#welcome-message}

Tin nhắn chào mừng được gửi vào kênh bạn chọn khi một thành viên được chấp nhận vào máy chủ. Nó chứa một **thẻ chào mừng** được tạo cho từng thành viên (ảnh đại diện của họ, “Chào mừng đến với” theo sau là tên máy chủ, và số thứ tự thành viên của họ, không tính bot), đứng sau văn bản của bạn nếu bạn đã viết một đoạn. Để nhận ra bot, RaidProtect cần quyền **Quản lý máy chủ**: không có quyền này, màn hình tin nhắn chào mừng sẽ cảnh báo bạn, và số thứ tự trên thẻ cũng như `{server.human_count}` sẽ tính cả bot.

<Settings start="welcome" />

### Bật tin nhắn chào mừng {#welcome-config}

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Thành viên mới**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Tin nhắn chào mừng**”.
4. Trong “**Kênh chào mừng**”, chọn kênh văn bản nơi tin nhắn sẽ được gửi. Chọn một kênh sẽ bật tin nhắn.

Nút “**Gỡ kênh**”, hiển thị bên dưới bộ chọn khi đã chọn một kênh, sẽ gỡ kênh đó: tin nhắn khi ấy không còn được đăng công khai, chỉ thẻ chào mừng của [Activity của captcha](./captcha.md#activity) vẫn hoạt động.

Công tắc ở phía trên bên phải màn hình bật hoặc tắt tin nhắn chào mừng. Bản xem trước của tin nhắn hiển thị bên dưới màn hình và được cập nhật sau mỗi lần chỉnh sửa.

:::info
Kênh chào mừng không thể là kênh của captcha, của jail, của HoneyPot hay của DISCON. Nếu kênh bị xóa, thiết lập sẽ bị xóa trống.
:::

### Văn bản và biến {#welcome-text}

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Thành viên mới**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Tin nhắn chào mừng**”.
4. Trong “**Nội dung tin nhắn**”, nhấp vào “**Văn bản**”.
5. Viết tin nhắn của bạn trong “**Tin nhắn 1**” (tối đa 400 ký tự mỗi tin nhắn), rồi xác nhận. Để trống tất cả các trường để chỉ gửi thẻ: tin nhắn khi ấy được gửi không có văn bản, và thẻ cùng các [nút](#welcome-buttons) hiển thị riêng lẻ, không có thanh màu.

<SettingsModal name="welcomeText" />

**Nhiều tin nhắn chọn ngẫu nhiên:** hãy điền thêm “**Tin nhắn 2**” để thay đổi lời chào. Mỗi thành viên mới nhận một trong các tin nhắn đã điền, chọn ngẫu nhiên, và bản xem trước trên màn hình hiển thị tin nhắn đầu tiên. Bạn có 2 tin nhắn ở phiên bản miễn phí, 4 tin nhắn với [Premium](/vi/premium) (“**Tin nhắn 3 (Premium)**” và “**Tin nhắn 4 (Premium)**”).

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

Nút “**Giao diện**”, trong “**Nội dung tin nhắn**”, mở một cửa sổ với hai thiết lập:

<SettingsModal name="welcomeLook" />

| Thiết lập | Lựa chọn |
|---|---|
| “**Định dạng tin nhắn**” | “**Embed**” *(mặc định)*: định dạng cổ điển, văn bản và thẻ nằm trong một embed. “**Thành phần V2**”: văn bản, thẻ và các nút nằm trong một khối duy nhất, với bố cục mới của Discord. |
| “**Nền của thẻ**” | “**RaidProtect**” *(mặc định)*: màu chuyển sắc RaidProtect. “**Trơn sáng**” hoặc “**Trơn tối**”: một nền đơn sắc, không chuyển sắc. “**Màu tùy chỉnh**” (**Premium**): màu bạn chọn, chọn bằng bộ chọn màu “**Màu nền (premium)**”. |

Nếu không có Premium, màu tùy chỉnh sẽ không được lưu, nhưng các lựa chọn khác của bạn thì có.

### Tùy chọn {#welcome-mention}

Dòng “**Tùy chọn**” tóm tắt các tùy chọn của tin nhắn. Nhấp vào “**Chỉnh**” để thay đổi chúng trong một cửa sổ:

<SettingsModal name="welcomeOptions" />

- “**Nhắc đến thành viên**”, được đánh dấu theo mặc định: lượt nhắc đến sẽ thông báo cho thành viên mới khi tin nhắn chào mừng của họ được đăng. Nó chỉ nhắc đến những người mới vào, không bao giờ nhắc @everyone hay các vai trò.
- “**Xóa lời chào nếu thành viên rời đi sớm**”, không đánh dấu theo mặc định: nếu thành viên rời máy chủ trong vòng 30 phút (24 giờ với [Premium](/vi/premium)), tin nhắn chào mừng của họ bị xóa. Các lượt rời đi hàng loạt, ví dụ sau một cuộc raid, được xử lý cùng nhau.

### Nút {#welcome-buttons}

Bạn có thể thêm bên dưới tin nhắn các nút dẫn đến một kênh của máy chủ, ví dụ “Đọc nội quy”.

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Thành viên mới**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Tin nhắn chào mừng**”.
4. Trong “**Quản lý các nút**”, chọn “**Thêm nút**”.
5. Đặt tên cho nút, chọn kênh cần liên kết và, nếu muốn, một **emoji**: một emoji tiêu chuẩn, hoặc một emoji của máy chủ này (`<:tên:id>`, `:tên:` hoặc ID của nó). Một emoji không hợp lệ không ngăn việc lưu: nút được tạo mà không có emoji.

Để sửa hoặc xóa một nút, hãy chọn nó trong cùng danh sách.

Nếu máy chủ của bạn có hướng dẫn máy chủ (Server Guide) với các hành động, “**Quản lý các nút**” còn đề xuất “**Thêm từ hướng dẫn máy chủ**” (“Lấy các hành động từ hướng dẫn máy chủ của bạn”). Một cửa sổ “**Nút của hướng dẫn máy chủ**” liệt kê các hành động của hướng dẫn: mỗi hành động được đánh dấu trở thành một nút dẫn đến kênh của nó, kèm tiêu đề và emoji. Một nút đã có cho cùng kênh sẽ được thay thế. Tổng số vẫn nằm trong giới hạn bên dưới: vượt quá thì không có gì được lưu và một tin nhắn cho biết mức tối đa.

**Giới hạn:** 2 nút ở bản miễn phí, 4 nút ở bản [premium](/vi/premium). Nếu Premium hết hạn, chỉ 2 nút đầu tiên còn được hiển thị.

### Màu <span className="badge-premium">Premium</span> {#welcome-color}

Với [Premium](/vi/premium), nhấp vào “**Màu**” trong “**Nội dung tin nhắn**” để chọn màu của thanh bên trái tin nhắn: một màu RaidProtect trong danh sách, hoặc bất kỳ màu nào bằng bộ chọn màu “**Màu tùy chỉnh**”. Nếu bạn đổi màu này, nó sẽ thay thế màu trong danh sách. Nếu không chọn, tin nhắn lấy màu biệt danh của bot nếu bạn đã [tùy chỉnh](/vi/premium) nó, nếu không thì dùng màu mặc định. Thẻ chào mừng được nhuộm cùng màu.

### Dòng người đổ vào và raid {#welcome-raid}

- **Gộp nhóm:** khi nhiều thành viên vào cùng lúc, các lượt vào được gộp lại để không làm ngập kênh.
- **Tạm dừng trong một đợt raid:** chừng nào [chế độ raid](./raid-mode.md) của RaidProtect hoặc [Đóng tham gia](./join-lock.mdx) còn hoạt động, không có tin nhắn chào mừng nào được gửi.

## 🏷️ Vai trò tự động {#autorole}

Vai trò tự động được cấp cho mỗi thành viên mới ngay khi họ vào, hoặc sau khi vượt qua [captcha](./captcha.md) nếu captcha đang hoạt động. Chúng thay thế vai trò tự động cũ của captcha, thiết lập của nó đã được lấy sang tự động.

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Thành viên mới**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Vai trò tự động**”.
4. Chọn một hoặc nhiều vai trò.

Để gỡ tất cả vai trò tự động, nhấp vào “**Đặt lại**”.

<Settings start="autorole" />

**Giới hạn:** 3 vai trò ở bản miễn phí, 10 vai trò ở bản [premium](/vi/premium).

:::warning
Hãy chọn các vai trò không có quyền: một vai trò được cấp khi vào máy chủ không nên trao bất kỳ quyền lực nào. RaidProtect từ chối các vai trò do tích hợp quản lý, các vai trò cao hơn vai trò của nó hoặc của bạn, những vai trò cấp quyền kiểm duyệt và vai trò chưa xác minh của captcha. Nó cảnh báo bạn nếu một vai trò đã chọn sau này có thêm quyền. Khi một vai trò đã chọn mang các quyền bị từ chối, khung báo lỗi có một nút “**Gỡ các quyền này**” (“**Sửa @vai trò**” nếu có nhiều vai trò) để gỡ chúng thay bạn, với cùng điều kiện như [Vai trò Tag](./tag-role.md): quyền **Quản lý vai trò**, vai trò nằm cao hơn, và không có quyền mà chính bạn không có.
:::
:::info
Nếu máy chủ của bạn dùng một bot khác cho vai trò tự động, nó có thể cấp vai trò trước captcha. Hãy thay nó bằng các vai trò tự động của RaidProtect.
:::

## 🤖 Bot tham gia {#bots}

Đây là tính năng **antibot** của RaidProtect: kiểm soát các bot tham gia máy chủ của bạn.

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Thành viên mới**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Bot**”.

- **Vai trò của bot**: được cấp cho mỗi bot ngay khi vào máy chủ, **thay cho** [vai trò tự động](#autorole). Nếu không chọn vai trò nào, các bot nhận vai trò tự động. **Giới hạn:** 1 vai trò ở bản miễn phí, 15 với [Premium](/vi/premium).
- **Đuổi các bot không được phép**: mọi bot được thêm vào đều bị đuổi, trừ khi đã được [cho phép](#bypass-bot) trước. Tắt theo mặc định.
- **Quản lý việc bot vào máy chủ**: ai có thể bật hoặc tắt việc đuổi và cho phép một bot bằng `/bypass bot`: “**Chỉ chủ sở hữu**”, “**Quản trị viên đã xác thực**” (quyền Quản trị viên và một phiên [Authentication Manager](./authentication-manager.mdx) đang mở trên máy chủ) hoặc “**Quản trị viên**” (chỉ cần quyền Quản trị viên). Chủ sở hữu máy chủ luôn làm được, và chỉ họ đổi thiết lập này. Mặc định: chỉ chủ sở hữu trên các máy chủ đã có RaidProtect, quản trị viên đã xác thực trên các máy chủ mới.

RaidProtect từ chối các vai trò do tích hợp quản lý, các vai trò cao hơn vai trò của nó hoặc của bạn và những vai trò cấp quyền **Quản trị viên**. Một vai trò có quyền kiểm duyệt vẫn được chấp nhận, kèm một cảnh báo: chỉ dùng nó cho các bot đáng tin cậy.

### Cho phép một bot {#bypass-bot}

Dùng lệnh: ```/bypass bot [bot]```

Hãy thay `[bot]` bằng bot cần cho phép: nó có thể tham gia máy chủ **một lần**, trong vòng 10 phút tiếp theo, mà không bị đuổi. Nếu không chỉ định bot, lệnh liệt kê các bot hiện đang được cho phép. Mỗi lần cho phép đều được ghi trong nhật ký của bạn.

:::info
RaidProtect cần quyền “**Đuổi thành viên**” và một vai trò cao hơn vai trò của bot để đuổi nó. Nếu không, nhật ký sẽ ghi lại điều đó và bot vẫn ở lại.
:::

## 🎂 Tuổi tối thiểu của tài khoản {#minage}

Để tăng cường bảo mật, bạn có thể yêu cầu một tuổi tối thiểu cho các tài khoản Discord của thành viên mới. Các tài khoản được tạo ngay trước một đợt raid sẽ không qua được cửa. Bộ lọc được áp dụng ở mỗi lượt vào.

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Thành viên mới**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Tuổi tối thiểu của tài khoản**”.
4. Trong “**Tuổi tối thiểu của tài khoản**”, chọn 2 giờ, 12 giờ, 1 ngày hoặc 2 ngày, hoặc một “**Giá trị tùy chỉnh**” (ví dụ `0y 3d 1h`, tối đa 10 năm).
5. Trong “**Hành động**”, chọn điều xảy ra với các tài khoản quá mới.

Để tắt bộ lọc, nhấp vào “**Đặt lại**”. RaidProtect cần quyền `KICK_MEMBERS`.

<Settings start="minage" />

### Hành động {#minage-action}

| Hành động | Hiệu lực với một tài khoản quá mới |
|---|---|
| “**Đuổi**” (mặc định) | Bị đuổi ở mỗi lần thử chừng nào tài khoản còn quá mới. |
| “**Cách ly đến khi đủ tuổi**” | Vào được nhưng không thấy gì của máy chủ (qua [vai trò Jail](./sanctions.mdx#jail)), và ra khỏi cách ly ngay khi đủ tuổi yêu cầu, vào ngày đã nêu. |
| “**Giữ lại ở cửa**” | Bị chặn ở một [captcha](./captcha.md) mà chỉ giải được khi đủ tuổi. |

Tài khoản nhận một tin nhắn riêng kèm ngày họ sẽ được truy cập máy chủ. Các lần đuổi, cách ly và cấm được ghi trong kênh nhật ký.

:::info
- “**Cách ly đến khi đủ tuổi**” cần một Vai trò Jail, được cấu hình trong thẻ “**Kiểm duyệt**” > “**Hình phạt**”. Nếu không có, RaidProtect đề nghị bạn cấu hình nó hoặc chuyển sang “**Cấm đến khi đủ tuổi**”: tài khoản bị đưa ra khỏi máy chủ và lệnh cấm được gỡ tự động vào đúng ngày.
- “**Giữ lại ở cửa**” cần một [captcha](./captcha.md) đang hoạt động.
:::

### 🎫 Bypass tuổi tối thiểu {#bypass-minage}

Dùng lệnh: ```/bypass minage [user]```

Hãy thay `[user]` bằng [ID](../guides/id.mdx) mong muốn, người đó sẽ có 10 phút để tham gia máy chủ mà không bị chặn bởi tuổi yêu cầu. Bạn cũng có thể dùng lệnh mà không chỉ định người dùng để biết danh sách người dùng bypass hiện tại. Lệnh cũng gỡ cách ly cho một tài khoản quá mới. `/unjail` không gỡ được: nó cho biết lệnh cần dùng.

## Câu hỏi thường gặp {#faq}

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
