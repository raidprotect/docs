---
title: "Sao lưu máy chủ Discord: tạo và khôi phục"
heading: "Sao lưu: khôi phục máy chủ sau sự cố"
sidebar_label: Sao lưu
description: "Sao lưu máy chủ Discord (kênh, vai trò, quyền, emoji), khôi phục sau một cuộc raid và hoàn tác thay đổi của một thành viên chỉ với vài cú nhấp."
keywords: ["backup", "sao lưu server", "khôi phục server", "lấy lại kênh đã xóa", "mất hết kênh", "nuke", "server bị phá", "mod phản bội", "sao chép server"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import BackupMockup from '@site/src/components/DiscordMessage/mockups/backup';

Một cuộc raid, [tài khoản đội ngũ bị chiếm](/learn/hacked-account) hay thao tác nhầm? Với tính năng sao lưu của RaidProtect, bạn đưa máy chủ Discord về như cũ mà không phải làm lại mọi thứ bằng tay.

<BackupMockup />

<InBrief>

- <BotIcon name="Backup" />**Công dụng:** lấy lại các kênh, vai trò và quyền của chúng sau một cuộc raid hoặc một lỗi.
- <BotIcon name="Time" />**Mặc định:** một bản sao lưu tự động cho phép quay lại 2 ngày trước. Nó bắt đầu từ lần `/backup` đầu tiên của bạn.
- <BotIcon name="Settings" />**Nơi tìm:** `/backup`, hoặc <SettingsPath to={['Tiện ích', 'Sao lưu']} />

</InBrief>

| Tình huống của bạn | Cần làm gì |
| --- | --- |
| Một thành viên [làm hỏng mọi thứ](/learn/discord-nuke), hoặc một kênh bị xóa nhầm | [Quay lại](#undo): chỉ những thay đổi đã chọn bị hoàn tác. |
| Cả máy chủ bị ảnh hưởng | [Khôi phục một bản sao lưu](#restore): máy chủ trở về trạng thái của một ngày cụ thể. |
| Bạn chuẩn bị một thay đổi lớn | [Tạo một bản sao lưu](#create) trước khi bắt đầu. |

## <BotIcon name="Info" />Cách hoạt động {#working}

RaidProtect giữ hai thứ cho bạn:

- **Trạng thái máy chủ** cách đây 2 ngày: đó là [bản sao lưu tự động](#automatic). Nó bắt đầu từ lần `/backup` đầu tiên của bạn.
- **Mọi thay đổi từ đó đến nay**, kèm người thực hiện và ngày giờ: nhờ vậy bạn có thể [quay lại](#undo). Không cần bật gì cả.

Bạn có thể thêm các bản sao lưu của riêng mình. RaidProtect không bao giờ tự khôi phục gì: một **bản xem trước** cho thấy điều sẽ thay đổi, và không có gì động đến cho tới khi bạn xác nhận.

<Command name="/backup" />

Mọi thứ diễn ra trong lệnh này. Hãy nhấp vào các nút để thử:

<Settings start="backup" />

## <BotIcon name="Backup" />Tạo một bản sao lưu {#create}

1. Trong `/backup`, nhấp vào “**Tạo**”.
2. Đặt tên cho nó, rồi gửi.

Bản sao lưu được giữ cho đến khi bạn xóa nó. Bạn được tạo **1 bản sao lưu**, hoặc **5** với <PremiumTag />.

| Được lưu | Không được lưu |
| --- | --- |
| Danh mục, kênh và quyền của chúng | Tin nhắn |
| Vai trò, quyền và thứ tự của chúng | Thành viên và vai trò của họ |
| Cài đặt máy chủ | |
| Emoji, sticker và âm thanh | |

### Chi tiết một bản sao lưu {#card}

Nhấp vào “**Mở**” để xem một bản sao lưu chứa gì, và máy chủ đã thay đổi gì kể từ đó. Menu “**…**” cho phép đổi tên hoặc xóa bản sao lưu.

## <BotIcon name="Time" />Bản sao lưu tự động {#automatic}

Mỗi máy chủ có một bản. Nó tiến lên mỗi ngày, để bạn luôn có sẵn một trạng thái gần đây, kể cả khi bạn chưa từng tạo bản sao lưu nào.

**Hãy mở `/backup` một lần ngay bây giờ**: chính việc đó khởi động nó.

| | Không có Premium | <PremiumTag /> |
| --- | --- | --- |
| Bạn có thể quay lại | 2 ngày | 30 ngày |

- Nó không tính vào giới hạn sao lưu của bạn.
- Nếu RaidProtect bị đuổi trong một cuộc raid, bạn sẽ thấy lại nó khi mời bot trở lại. Điều này chỉ đúng nếu `/backup` đã từng được mở trước đó.
- Dù được mở lần đầu sau một cuộc raid, nó vẫn cho thấy máy chủ trước những thay đổi của 2 ngày gần nhất (30 với Premium).

<details>
<summary>Tại sao menu hiển thị “Đang chuẩn bị”?</summary>

RaidProtect đang đọc máy chủ của bạn, ngay sau khi `/backup` được mở lần đầu. Hãy chờ một lát rồi mở lại menu.

</details>

## <BotIcon name="Rollback" />Quay lại {#undo}

Việc này hoàn tác **chỉ những thay đổi bạn chọn**. Phần còn lại của máy chủ không bị động đến.

1. Trong `/backup`, mở “**Sao lưu tự động**”.
2. Nếu cần, lọc theo thành viên, khoảng thời gian hoặc loại, rồi nhấp vào “**Xem các thay đổi**”.
3. Chọn các thay đổi cần hoàn tác. Khi đã lọc, chúng đã được chọn sẵn.
4. Nhấp vào “**Xem trước**” để kiểm tra những gì sẽ thay đổi.
5. Nhấp vào “**Hoàn tác**”.

<Settings start="backupAuto" />

### Sau khi một tài khoản bị chiếm quyền {#undo-member}

1. **Gỡ quyền của thành viên đó, hoặc cấm họ.** Nếu không, họ có thể làm lại trong lúc RaidProtect đang sửa.
2. Trong “**Lọc theo thành viên**”, chọn tài khoản của họ.
3. Trong “**Lọc theo khoảng thời gian**”, cho biết mọi chuyện bắt đầu từ lúc nào.

Mọi thứ họ đã thay đổi từ lúc đó đều đã được chọn sẵn: chỉ còn việc kiểm tra bản xem trước.

### Các bộ lọc {#undo-filters}

Ba bộ lọc kết hợp được với nhau. Với một khoảng thời gian chính xác, hãy nhấp vào “**Chọn ngày…**” và viết ví dụ `14/12 18:00`, `hôm qua 18:00` hoặc `3 giờ trước`.

Mỗi lần hoàn tác tối đa **500 thay đổi**. Nhiều hơn thế, hãy làm thêm một lần nữa, hoặc [khôi phục một bản sao lưu](#restore).

### Những gì hoàn tác được {#undo-kinds}

| Hoàn tác được | Không hoàn tác được |
| --- | --- |
| Kênh, danh mục và vai trò được tạo, xóa hoặc sửa | Tin nhắn đã xóa |
| Cài đặt máy chủ | Thành viên bị đuổi hoặc bị cấm |
| Emoji, sticker, âm thanh, webhook và sự kiện | Bot và tích hợp đã bị gỡ |
| Vai trò được trao hoặc gỡ của một thành viên, biệt danh | Lời mời, luồng và quy tắc AutoMod đã bị xóa |
| Bot, lời mời, luồng và quy tắc AutoMod được thêm vào | |

:::warning
Một kênh được tạo lại trở về **không có tin nhắn**. Một [webhook](/learn/discord-webhook) được tạo lại đổi địa chỉ: hãy thay địa chỉ cũ ở mọi nơi bạn đã dùng.
:::

<details>
<summary>Một thay đổi đã chọn không có trong bản xem trước?</summary>

Bản xem trước cho biết có bao nhiêu thay đổi bị bỏ qua, và vì sao:

- máy chủ đã giống như trước rồi;
- kênh hoặc vai trò đã sửa không còn tồn tại: hãy chọn cả việc xóa nó để lấy lại;
- vai trò nằm trên vai trò của RaidProtect: nâng vai trò của RaidProtect lên, rồi nhấp vào “**Làm mới**”;
- thiếu thông tin để hoàn tác nó.

</details>

<details>
<summary>Danh sách thay đổi trống?</summary>

RaidProtect đọc các thay đổi trong nhật ký kiểm tra của Discord: cần quyền “**Xem nhật ký kiểm tra của máy chủ**”. Bạn không cần bật [nhật ký](./logs.md).

</details>

## <BotIcon name="Refresh" />Khôi phục một bản sao lưu {#restore}

1. Trong `/backup`, nhấp vào “**Mở**” bên cạnh một bản sao lưu, rồi nhấp vào “**Khôi phục**”.
2. Chọn một [chế độ](#modes).
3. Đọc bản xem trước, rồi xác nhận.

<Settings start="backupRestore" />

### Nên chọn chế độ nào? {#modes}

| Chế độ | Tạo lại những gì còn thiếu | Đưa những gì đã đổi về như trước | Xóa những gì mới thêm |
| --- | :---: | :---: | :---: |
| **Tạo lại những gì còn thiếu** | Có | Không | Không |
| **Tạo lại và đưa về như trước** | Có | Có | Không |
| **Thay thế máy chủ** | Có | Có | Có |

Nếu còn phân vân, hãy giữ “**Tạo lại và đưa về như trước**”: không có gì bị xóa.

:::danger
“**Thay thế máy chủ**” không thể hoàn tác. Một kênh bị xóa sẽ mất tin nhắn, và một vai trò bị xóa sẽ bị gỡ khỏi các thành viên của nó. Vì vậy, RaidProtect yêu cầu bạn gõ lại tên máy chủ trước khi bắt đầu.
:::

### Chỉ khôi phục một phần {#partial}

Trong bản xem trước, menu “**Các mục**” cho phép chỉ chọn một số vai trò, kênh hoặc danh mục. Emoji, sticker, âm thanh và hình ảnh của máy chủ chỉ trở lại khi khôi phục toàn bộ.

<details>
<summary>Bản xem trước báo một mục không khôi phục được?</summary>

| Nguyên nhân | Cần làm gì |
| --- | --- |
| Vai trò nằm trên vai trò của RaidProtect | Nâng vai trò của RaidProtect lên, rồi nhấp vào “**Làm mới**”. |
| Vai trò nằm trên vai trò của bạn | Nhờ chủ máy chủ, hoặc một thành viên có vai trò cao hơn. |
| RaidProtect không có quyền cần trao lại | Trao quyền đó cho vai trò của RaidProtect. |
| Một kênh đặt “**Quản lý quyền**” | Hãy cấp quyền “**Quản trị viên**” cho RaidProtect: Discord bắt buộc như vậy. |
| Đó là vai trò của một bot hoặc của lượt boost | Không làm gì được: chỉ Discord mới tạo lại được. |

RaidProtect không bao giờ xóa các vai trò của chính nó, cũng như kênh quy tắc và kênh cập nhật của một máy chủ cộng đồng.

</details>

<details>
<summary>Bản xem trước nhắc đến các quyền nguy hiểm?</summary>

Một vai trò sắp nhận các quyền nhạy cảm, đôi khi là cho **tất cả thành viên của máy chủ** (`@everyone`). Chỉ tiếp tục nếu bạn biết các quyền đó đến từ đâu.

</details>

<details>
<summary>Một emoji hoặc hình ảnh không trở lại?</summary>

RaidProtect không sao chép hình ảnh. Chúng trở lại miễn là Discord còn giữ tệp gốc. Nếu không, kết quả sẽ cho bạn biết.

</details>

## <BotIcon name="Activity" />Trong lúc thực hiện {#progress}

RaidProtect thực hiện từng thay đổi một. Bạn có thể đóng tin nhắn: mọi thứ vẫn tiếp tục, và bản tóm tắt được gửi đến [nhật ký của RaidProtect](./moderation.mdx#logs). Bạn cũng có thể hủy, nhưng những gì đã làm xong vẫn giữ nguyên.

<details>
<summary>Tại sao không bắt đầu ngay?</summary>

Mỗi máy chủ chỉ chạy một thao tác tại một thời điểm, và một hàng đợi được dùng chung cho mọi máy chủ. Một máy chủ đã thực hiện nhiều thay đổi trong một giờ cũng phải chờ một chút: màn hình cho biết giờ bắt đầu, và mọi thứ tự khởi động mà không cần bạn. Các máy chủ [Premium](/premium) được ưu tiên và nhanh hơn.

</details>

<details>
<summary>Có lỗi trong kết quả?</summary>

Kết quả nêu lý do của từng lỗi. Hãy sửa chỗ bị nghẽn, rồi chạy lại bản xem trước: nó chỉ hiển thị những gì còn phải làm.

</details>

### Các thiết lập của RaidProtect đi theo {#rewire}

Một kênh nhật ký hoặc một vai trò jail bị xóa, rồi được tạo lại? RaidProtect dùng phiên bản mới mà bạn không cần chỉnh gì. Ngoại lệ duy nhất: nếu kênh của [captcha](./captcha.md) đã biến mất, hãy bật lại captcha trong `/settings`.

## <BotIcon name="Key" />Ai có thể khôi phục? {#access}

Theo mặc định, **chỉ chủ máy chủ** mới có thể khôi phục, hoàn tác thay đổi hoặc xóa một bản sao lưu. Chủ máy chủ có thể cho phép tất cả quản trị viên trong `/backup` > “**Ai có thể khôi phục**”.

Quản trị viên luôn có thể tạo bản sao lưu và xem danh sách thay đổi.

:::warning
Một tài khoản quản trị viên bị chiếm quyền có thể thay thế toàn bộ máy chủ. Chỉ mở quyền khôi phục nếu bạn tin tưởng từng quản trị viên.
:::

## <BotIcon name="AuditLogs" />Lịch sử {#history}

Nút “**Lịch sử**” của `/backup` hiển thị 10 lần khôi phục và quay lại gần nhất: ai làm, khi nào, và kết quả. [Nhật ký máy chủ](./logs.md) cũng ghi lại mỗi bản sao lưu được tạo hoặc bị xóa.

## Câu hỏi thường gặp {#faq}

### Làm sao lấy lại một kênh Discord đã bị xóa?

Dùng `/backup` rồi mở “**Sao lưu tự động**”. Nhấp vào “**Xem các thay đổi**”, chọn việc xóa kênh, kiểm tra bản xem trước, rồi nhấp vào “**Hoàn tác**”. Kênh được tạo lại cùng các quyền của nó, nhưng không có tin nhắn. Bạn có thể quay lại 2 ngày, 30 ngày với [Premium](/premium). Theo mặc định, [chỉ chủ máy chủ](#access) làm được việc này.

### Có lấy lại được tin nhắn của một kênh Discord đã bị xóa không?

Không. Một bản sao lưu chứa các kênh, vai trò, quyền và thiết lập của máy chủ, không bao giờ có tin nhắn. Một kênh được tạo lại sẽ trống.

### Làm sao sao lưu máy chủ Discord của mình?

Dùng `/backup`, nhấp vào “**Tạo**”, đặt tên cho bản sao lưu rồi gửi. Nó được giữ cho đến khi bạn xóa. Ngoài ra, RaidProtect cập nhật một bản sao lưu tự động mỗi ngày, ngay khi bạn đã mở `/backup` một lần.

### Làm gì nếu một tài khoản đội ngũ bị chiếm?

Trước hết hãy gỡ quyền của thành viên đó, hoặc cấm họ. Trong `/backup`, hãy mở “**Sao lưu tự động**” và lọc các thay đổi theo thành viên đó: bạn có thể [hoàn tác mọi thứ họ đã đổi](#undo-member) mà không đụng đến phần còn lại của máy chủ.

### Sao lưu máy chủ có miễn phí không?

Có. Bạn được tạo 1 bản sao lưu của riêng mình, cùng bản sao lưu tự động quay lại được 2 ngày. Với [Premium](/premium), bạn lên 5 bản sao lưu và 30 ngày, và các thao tác của bạn được ưu tiên trong hàng đợi.
