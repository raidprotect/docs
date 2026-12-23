---
title: Sao lưu
description: "Sao lưu máy chủ Discord của bạn với RaidProtect (kênh, vai trò, quyền, cài đặt, emoji), khôi phục sau một cuộc raid và hoàn tác các thay đổi của một thành viên chỉ với vài cú nhấp."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Một cuộc raid, một tài khoản nhân viên bị chiếm quyền hay một thao tác nhầm? Với `/backup`, bạn đưa máy chủ về như trước mà không phải làm lại mọi thứ bằng tay.

| Tình huống của bạn | Cần làm gì |
| --- | --- |
| Một thành viên phá hỏng mọi thứ, hoặc một kênh bị xóa nhầm | [Hoàn tác thay đổi](#undo): chỉ những thay đổi bạn chọn mới bị hoàn tác. |
| Cả máy chủ bị ảnh hưởng | [Khôi phục một bản sao lưu](#restore): máy chủ trở về trạng thái của một ngày nhất định. |
| Bạn chuẩn bị một thay đổi lớn | [Tạo một bản sao lưu](#create) trước khi bắt đầu. |

## ❓ Hoạt động như thế nào? {#working}

RaidProtect giữ hai thứ cho bạn:

- **Trạng thái máy chủ** của 2 ngày trước: đó là [bản sao lưu tự động](#automatic). Bản này bắt đầu từ lần `/backup` đầu tiên của bạn.
- **Mỗi thay đổi đã diễn ra từ đó**, kèm người thực hiện và thời gian: nhờ vậy bạn có thể [hoàn tác thay đổi](#undo). Không cần bật gì cả.

Bạn có thể thêm các bản sao lưu của riêng mình. RaidProtect không bao giờ tự khôi phục bất cứ thứ gì: một **bản xem trước** cho thấy những gì sẽ thay đổi, và không có gì thay đổi cho đến khi bạn xác nhận.

Mọi thứ đều nằm trong `/backup`, hoặc trong `/settings` > Tiện ích > Sao lưu. Nhấp vào các nút để thử:

<Settings start="backup" />

## 💾 Tạo một bản sao lưu {#create}

1. Trong `/backup`, nhấp vào “**Tạo**”.
2. Đặt tên cho nó, rồi gửi.

Bản sao lưu được giữ cho đến khi bạn xóa nó. Bạn có **1 bản sao lưu**, hoặc **5 bản** với <PremiumTag />

| Được lưu | Không được lưu |
| --- | --- |
| Danh mục, kênh và quyền của chúng | Tin nhắn |
| Vai trò, quyền và thứ tự của chúng | Thành viên và vai trò của họ |
| Cài đặt máy chủ | |
| Emoji, sticker và âm thanh | |

### Chi tiết một bản sao lưu {#card}

Nhấp vào “**Mở**” để xem một bản sao lưu chứa gì, và máy chủ đã thay đổi gì kể từ đó. Menu “**…**” cho phép đổi tên hoặc xóa bản sao lưu.

## 🕒 Sao lưu tự động {#automatic}

Mỗi máy chủ có một bản. Nó tiến lên mỗi ngày, để bạn luôn có sẵn một trạng thái gần đây, kể cả khi bạn chưa từng tạo bản sao lưu nào.

**Hãy mở `/backup` một lần ngay bây giờ**: đó là lúc bản sao lưu bắt đầu.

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

## ⏪ Hoàn tác thay đổi {#undo}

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

Mọi thứ họ đã thay đổi từ đó đã được chọn sẵn: chỉ còn việc kiểm tra bản xem trước.

### Các bộ lọc {#undo-filters}

Ba bộ lọc kết hợp được với nhau. Để chọn một khoảng thời gian chính xác, nhấp vào “**Chọn ngày…**” rồi gõ đơn giản `14/12 18:00`, `hôm qua 18:00` hoặc `3 giờ trước`.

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
Một kênh được tạo lại sẽ trở về **không có tin nhắn**. Một webhook được tạo lại sẽ đổi địa chỉ: hãy thay địa chỉ cũ ở mọi nơi bạn từng dùng.
:::

<details>
<summary>Một thay đổi đã chọn không có trong bản xem trước?</summary>

Bản xem trước cho biết có bao nhiêu thay đổi bị bỏ qua, và vì sao:

- máy chủ đã giống như trước rồi;
- kênh hoặc vai trò bị sửa không còn nữa: hãy chọn cả việc xóa nó để lấy lại;
- vai trò nằm trên vai trò của RaidProtect: hãy nâng vai trò của RaidProtect lên, rồi nhấp vào “**Làm mới**”;
- thiếu thông tin để hoàn tác nó.

</details>

<details>
<summary>Danh sách thay đổi trống?</summary>

RaidProtect đọc các thay đổi trong nhật ký hoạt động của Discord: bot cần quyền “**Xem nhật ký kiểm tra**”. Bạn không cần bật [nhật ký](./logs.md).

</details>

## ♻️ Khôi phục một bản sao lưu {#restore}

1. Trong `/backup`, nhấp vào “**Mở**” bên cạnh một bản sao lưu, rồi nhấp vào “**Khôi phục**”.
2. Chọn một [chế độ](#modes).
3. Đọc bản xem trước, rồi xác nhận.

<Settings start="backupRestore" />

### Nên chọn chế độ nào? {#modes}

| Chế độ | Tạo lại những gì còn thiếu | Đưa những gì đã đổi về như trước | Xóa những gì mới thêm |
| --- | :---: | :---: | :---: |
| **Tạo lại những gì còn thiếu** | ✅ | ❌ | ❌ |
| **Tạo lại và đưa về như trước** | ✅ | ✅ | ❌ |
| **Thay thế máy chủ** | ✅ | ✅ | ✅ |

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
| Một kênh đặt quyền “**Quản lý quyền**” | Trao quyền “**Quản trị viên**” cho RaidProtect: Discord yêu cầu điều này. |
| Đó là vai trò của một bot hoặc của lượt boost | Không làm được gì: chỉ Discord mới tạo lại được. |

RaidProtect không bao giờ xóa các vai trò của chính nó, cũng như kênh quy tắc và kênh cập nhật của một máy chủ cộng đồng.

</details>

<details>
<summary>Bản xem trước nhắc đến các quyền nguy hiểm?</summary>

Một vai trò sắp nhận các quyền nhạy cảm, đôi khi là cho **tất cả thành viên của máy chủ** (@everyone). Chỉ tiếp tục nếu bạn biết các quyền đó đến từ đâu.

</details>

<details>
<summary>Một emoji hoặc hình ảnh không trở lại?</summary>

RaidProtect không sao chép hình ảnh. Chúng trở lại miễn là Discord còn giữ tệp gốc. Nếu không, kết quả sẽ cho bạn biết.

</details>

## ⏳ Trong lúc thực hiện {#progress}

RaidProtect thực hiện từng thay đổi một. Bạn có thể đóng tin nhắn: mọi thứ vẫn tiếp tục, và bản tóm tắt được gửi vào [nhật ký RaidProtect](./moderation.mdx#logs). Bạn cũng có thể hủy, nhưng những gì đã làm xong vẫn giữ nguyên.

<details>
<summary>Tại sao không bắt đầu ngay?</summary>

Mỗi máy chủ chỉ chạy một thao tác tại một thời điểm, và một hàng đợi chung được dùng cho tất cả máy chủ. Một máy chủ đã thực hiện nhiều thay đổi trong một giờ cũng phải chờ một chút: màn hình cho biết giờ bắt đầu, và mọi thứ tự chạy mà bạn không cần làm gì. Các máy chủ [Premium](/vi/premium) được ưu tiên và nhanh hơn.

</details>

<details>
<summary>Có lỗi trong kết quả?</summary>

Kết quả cho biết lý do của từng lỗi. Hãy sửa chỗ đang gây cản trở, rồi chạy lại bản xem trước: nó chỉ hiển thị những gì còn phải làm.

</details>

### Các thiết lập của RaidProtect đi theo {#rewire}

Một kênh nhật ký hoặc vai trò jail bị xóa rồi được tạo lại? RaidProtect dùng bản mới, bạn không phải chỉnh gì. Chỉ có một ngoại lệ: nếu kênh của [captcha](./captcha.md) đã biến mất, hãy bật lại captcha trong `/settings`.

## 🔐 Ai có thể khôi phục? {#access}

Theo mặc định, **chỉ chủ máy chủ** mới có thể khôi phục, hoàn tác thay đổi hoặc xóa một bản sao lưu. Chủ máy chủ có thể cho phép tất cả quản trị viên trong `/backup` > “**Ai có thể khôi phục**”.

Quản trị viên luôn có thể tạo bản sao lưu và xem danh sách thay đổi.

:::warning
Một tài khoản quản trị viên bị chiếm quyền có thể thay thế toàn bộ máy chủ. Chỉ mở quyền khôi phục nếu bạn tin tưởng từng quản trị viên.
:::

## 📜 Lịch sử {#history}

Nút “**Lịch sử**” trong `/backup` hiển thị 10 lần khôi phục và hoàn tác gần nhất: ai làm, khi nào và kết quả. [Nhật ký máy chủ](./logs.md) cũng ghi lại mỗi bản sao lưu được tạo hoặc bị xóa.
