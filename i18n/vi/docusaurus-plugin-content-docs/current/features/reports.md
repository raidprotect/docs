---
title: "Báo cáo Discord: để thành viên báo động cho bạn"
heading: "Báo cáo: để thành viên báo cho bạn"
sidebar_label: Báo cáo
description: "Cho thành viên báo cáo một tin nhắn hoặc hồ sơ trên máy chủ Discord. Người kiểm duyệt nhận cảnh báo và xử lý từ một kênh duy nhất."
keywords: ["khiếu nại", "tố cáo thành viên", "báo cáo tin nhắn", "gọi mod"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

Điều hành viên của bạn không thể đọc mọi kênh của máy chủ Discord mọi lúc, nhưng thành viên thì thấy các vấn đề xảy ra. Với **báo cáo** của RaidProtect, họ báo cho đội ngũ về một tin nhắn hoặc một thành viên đáng ngờ, bằng nhấp chuột phải, một nút hoặc lệnh `/report`. Mỗi cảnh báo đến một kênh nơi điều hành viên xử lý và xử phạt.

<ReportsMockup />

<InBrief>

- <BotIcon name="Report" />**Công dụng:** nhận ở cùng một nơi mọi thứ thành viên cho là đáng ngờ.
- <BotIcon name="ChannelText" />**Mặc định:** cảnh báo đến kênh nhật ký chung của bạn và nhắc `@here`.
- <BotIcon name="Settings" />**Nơi thiết lập:** <SettingsPath to={['Kiểm duyệt', 'Báo cáo']} />

</InBrief>

## <BotIcon name="Report" />Báo cáo một tin nhắn hoặc thành viên bằng cách nào? {#working}

Khi báo cáo đã được [bật](#config), thành viên có 4 cách. Sau khi nhấp chuột phải hoặc dùng lệnh, một cửa sổ mở ra để nêu lý do.

1. **Nhấp chuột phải vào một tin nhắn:** chọn “**Ứng dụng**”, rồi “**Báo cáo tin nhắn này**”.
2. **Nhấp chuột phải vào một hồ sơ:** chọn “**Ứng dụng**”, rồi “**Báo cáo người dùng**”.
3. **Nút của một bảng thông tin:** nếu tính năng “Báo cáo” được bật trên một [bảng `/display public`](./display.mdx), một nút “**Báo cáo thành viên**” hiển thị ngay dưới bảng.
4. **Lệnh `/report`:** dùng được trong mọi kênh của máy chủ.

<Command name="/report (member)" />

Thay `(member)` bằng người dùng mong muốn.

### Thành viên có thể báo cáo những gì {#content}

Với một thành viên, được báo cáo bằng nhấp chuột phải vào hồ sơ hoặc bằng `/report`, cửa sổ còn hỏi điều gì có vấn đề: ảnh đại diện, tên người dùng, tiểu sử, hoạt động trong kênh thoại hoặc hoạt động trong tin nhắn riêng.

Cửa sổ cũng đề xuất “**Tin nhắn trên máy chủ**”. Khi đó luồng báo cáo lấy các tin nhắn gần nhất của kênh, **kể cả tin nhắn đã xóa**: chúng được đánh dấu đã xóa, và thành viên bị báo cáo hiển thị in đậm. RaidProtect truy ngược xa bằng [tin nhắn trong bộ nhớ](./logs.md#cache): 30 phút, hoặc 24 giờ trên máy chủ <PremiumTag />.

:::info
Bật báo cáo cũng bật [lưu đệm tin nhắn](./moderation.mdx#snipe): chính nó cho phép đính kèm nội dung bị báo cáo vào cảnh báo.
:::

## <BotIcon name="Settings" />Cấu hình báo cáo {#config}

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Kiểm duyệt**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Báo cáo**”.
4. Nhấp vào “**Bật**” ở bên phải tiêu đề màn hình để bật hệ thống báo cáo.

Mọi thiết lập bên dưới đều nằm trên màn hình này.

<Settings start="reports" />

### Cấu hình kênh {#config-channel}

<SettingsPath to={['Kiểm duyệt', 'Báo cáo', 'Nhận báo cáo']} />

Nhấp vào “**Chỉnh sửa**”, rồi chọn kênh mong muốn (_ví dụ: #báo-cáo hoặc #reports_). Bạn cũng có thể đánh dấu “**Tạo kênh giúp tôi**” để RaidProtect tạo một kênh riêng tư `báo-cáo`.

Nếu bạn không chọn kênh nào, hoặc chọn kênh nhật ký, các báo cáo theo kênh nhật ký chung của bạn.

<SettingsModal name="reportChannel" />

:::warning
Kênh phải dành riêng cho những người kiểm duyệt và quản trị viên để đảm bảo việc xử lý báo cáo đúng cách.
:::

### Cấu hình vai trò được thông báo {#config-role}

<SettingsPath to={['Kiểm duyệt', 'Báo cáo', 'Vai trò được thông báo']} />

Nhấp vào “**Chỉnh sửa**”, rồi chọn vai trò cần nhắc (_ví dụ: @Điều hành viên hoặc @Thông báo báo cáo_), hoặc đánh dấu một “**Lượt nhắc khác**”: `@everyone`, `@here` hoặc “**Tạo vai trò giúp tôi**” (RaidProtect tạo vai trò `Báo cáo mới`).

Nếu chưa cấu hình vai trò nào, `@here` sẽ được nhắc đến.

<SettingsModal name="reportRole" />

### Gộp các báo cáo {#group}

<SettingsPath to={['Kiểm duyệt', 'Báo cáo', 'Gộp nhóm']} />

Khi nhiều báo cáo nhắm vào cùng một thành viên, bạn có thể nhận chúng cùng nhau hoặc riêng lẻ. Nhấp vào “**Bật**” hoặc “**Tắt**”:

- **Bật** *(mặc định)*: chúng được gộp trong một cảnh báo duy nhất. Các báo cáo sau được thêm vào đó, ví dụ “**3 tin nhắn & 1 hồ sơ bị báo cáo bởi 2 người dùng**”.
- **Tắt**: mỗi báo cáo tạo một cảnh báo riêng.

<a id="config-notify"></a>

### Thông báo cho người báo cáo {#notify}

<SettingsPath to={['Kiểm duyệt', 'Báo cáo', 'Thông báo cho người báo cáo']} />

Nhấp vào “**Chỉnh sửa**” để chọn thành viên đã báo cáo nhận gì qua tin nhắn riêng khi báo cáo của họ được xử lý:

| Mức | Hiệu lực |
|---|---|
| **Tắt** | Người báo cáo không nhận thông báo nào. |
| **Chỉ báo đã xử lý** *(mặc định)* | Người báo cáo được cho biết báo cáo của họ đã được xử lý. |
| **Kèm kết quả** | Cho biết báo cáo được chấp nhận hay bị từ chối. |
| **Kèm người kiểm duyệt** | Cho biết thêm người kiểm duyệt nào đã xử lý báo cáo. |

Người báo cáo chỉ nhận một tin nhắn cho mỗi báo cáo, ngay cả khi nó đã được gộp với những báo cáo khác.

<SettingsModal name="reportNotify" />

<a id="config-trusted-role"></a>

### Vai trò tin cậy <span className="badge-premium">Premium</span> {#trusted-role}

<SettingsPath to={['Kiểm duyệt', 'Báo cáo', 'Vai trò tin cậy']} />

<PremiumCard only compact>

“**Vai trò tin cậy**” cho phép các thành viên đáng tin nhất của bạn hành động ngay trong trường hợp khẩn cấp. Khi một thành viên có vai trò này gửi báo cáo, họ có thể đánh dấu “**Hành động phòng ngừa**”: người dùng bị báo cáo nhận một **timeout phòng ngừa 24 giờ**, trong lúc chờ điều hành viên xử lý báo cáo.

Nhấp vào “**Chỉnh sửa**”, rồi chọn vai trò, hoặc đánh dấu “**Tạo vai trò giúp tôi**” (RaidProtect tạo vai trò `Người báo cáo tin cậy`). Để trống trường này để tắt vai trò tin cậy.

Cách timeout phòng ngừa hoạt động:

- Nó **im lặng**: người dùng bị báo cáo không nhận tin nhắn riêng cho đến khi một điều hành viên xác nhận hình phạt.
- Lý do của nó là “**Xử phạt phòng ngừa:**” theo sau là lý do của báo cáo.
- Nếu báo cáo nhắm vào một tin nhắn, tin nhắn đó bị xóa.
- Cảnh báo được đánh dấu là khẩn cấp: lượt nhắc đến được đặt sau “**🛑 Báo cáo khẩn cấp**”.
- Hình phạt gắn với báo cáo: người kiểm duyệt xử lý nó có thể xác nhận hoặc hủy hình phạt.

</PremiumCard>

### Uy tín của người báo cáo {#bad-reporters}

<SettingsPath to={['Kiểm duyệt', 'Báo cáo', 'Người báo cáo sai']} />

Một số thành viên báo cáo sai hết lần này đến lần khác. Nhấp vào “**Chỉnh sửa**” để mở cửa sổ “**Uy tín của người báo cáo**” và quyết định làm gì khi quá nhiều báo cáo của họ bị từ chối:

| Thiết lập | Tác dụng | Giá trị | Mặc định |
|---|---|---|---|
| **Ngưỡng** | Số báo cáo bị từ chối trước khi hành động | 3, 5, 6, 10 hoặc 15 | “**Tắt**” |
| **Khung thời gian** | Khoảng thời gian tính | 7, 14, 30, 60 hoặc 90 ngày | 30 ngày |
| **Hành động** | Điều xảy ra khi đạt ngưỡng | Xem bên dưới | “**Thông báo cho người kiểm duyệt**” |
| **Hình phạt** | Hình phạt áp dụng cho người báo cáo sai | Cảnh cáo, Timeout, Đuổi hoặc Cấm | Cảnh cáo |

Các hành động có thể chọn:

- “**Thông báo cho người kiểm duyệt**”: một cảnh báo được gửi kèm nút “**Chặn báo cáo**” và một nút xử phạt (ví dụ: “**Cảnh cáo người báo cáo**”).
- “**Chặn tự động**”: thành viên không thể gửi báo cáo nữa.
- “**Xử phạt tự động**”: hình phạt đã cấu hình được áp dụng.
- “**Chặn và xử phạt**”: kết hợp hai hành động trên.

<SettingsModal name="reportBad" />

Bạn cũng có thể tự chặn một thành viên khỏi báo cáo bất cứ lúc nào bằng [lệnh `/block`](./utilities.mdx#block).

:::info
Nếu máy chủ của bạn có [vai trò Mute](./sanctions.mdx#mute), timeout dài hơn [ngưỡng mute](./sanctions.mdx#mute-threshold) của bạn sẽ đi qua vai trò này.
:::

## <BotIcon name="Sanctions" />Quản lý báo cáo {#manage}

Mỗi báo cáo đến kênh đã cấu hình dưới dạng một cảnh báo với nhiều hành động:

- “**Tiếp nhận**” cho các điều hành viên khác biết bạn đang lo báo cáo này. Nút khi đó đổi thành “**Đã tiếp nhận**”.
- “**Xử phạt thành viên này…**” là một menu, có sau khi báo cáo đã được tiếp nhận. Nó áp dụng ngay một hình phạt cho người dùng bị báo cáo, không cần rời kênh báo cáo.
- “**Đã giải quyết**” đánh dấu báo cáo là được chấp nhận, mà không xử phạt người dùng bị báo cáo. Hãy dùng khi báo cáo hợp lệ nhưng tình huống đã được giải quyết: nhắc nhở, tin nhắn bị chính tác giả xóa…
- “**Từ chối**” bỏ một báo cáo không chính đáng. Các lần từ chối được tính vào [uy tín của người báo cáo](#bad-reporters).

:::note
Hãy đảm bảo điều hành viên của bạn biết dùng các hành động này, và khuyến khích các thành viên tích cực báo cáo một cách có trách nhiệm.
:::

## Câu hỏi thường gặp {#faq}

### Làm sao báo cáo một thành viên hoặc tin nhắn?

Một thành viên có thể nhấp chuột phải vào một tin nhắn hoặc hồ sơ, chọn “**Ứng dụng**” rồi “**Báo cáo tin nhắn này**” hoặc “**Báo cáo người dùng**”. Họ cũng có thể dùng nút của một bảng thông tin, hoặc lệnh `/report (member)` trong mọi kênh: lý do được nhập sau đó trong một cửa sổ.

### Làm sao thêm nút báo cáo trên máy chủ Discord?

Tạo một [bảng thông tin](./display.mdx) bằng `/display public` và bật tính năng “Báo cáo”. Một nút “**Báo cáo thành viên**” hiển thị dưới bảng, trong kênh bạn chọn.

### Báo cáo đến đâu?

Chúng được gửi vào kênh báo cáo mà bạn cấu hình, hoặc nếu không thì vào kênh nhật ký chung của bạn. Kênh này phải dành riêng cho những người kiểm duyệt và quản trị viên để đảm bảo xử lý báo cáo đúng cách.

### Mỗi báo cáo nhắc vai trò nào?

Vai trò được thông báo mà bạn cấu hình, hoặc `@everyone`. Nếu chưa thiết lập, RaidProtect nhắc đến `@here`.

### Thành viên báo cáo có được biết kết quả không?

Có, theo mặc định: họ nhận một tin nhắn riêng khi báo cáo của họ đã được xử lý. Bạn cũng có thể cho họ biết kết quả và tên điều hành viên, hoặc không gửi gì, bằng thiết lập [Thông báo cho người báo cáo](#notify).

### Có xem được tin nhắn đã xóa của một thành viên bị báo cáo không?

Có, nếu báo cáo liên quan đến “**Tin nhắn trên máy chủ**”: luồng lấy các tin nhắn gần nhất của kênh, kể cả những tin đã bị xóa, trong giới hạn 30 phút (24 giờ trên máy chủ [Premium](/premium)).

### Làm sao hạn chế báo cáo sai?

Thiết lập “**Người báo cáo sai**” tác động lên các thành viên có báo cáo thường xuyên bị từ chối. Bạn đặt một ngưỡng và một khung thời gian tính, rồi một hành động: thông báo cho người kiểm duyệt, chặn báo cáo, xử phạt, hoặc cả hai. Bạn cũng có thể chặn một thành viên thủ công bằng [lệnh `/block`](./utilities.mdx#block).

### Báo cáo của RaidProtect có miễn phí không?

Có. Chỉ [vai trò tin cậy](#trusted-role) và bộ nhớ tin nhắn nâng lên 24 giờ là dành riêng cho các máy chủ [Premium](/premium).
