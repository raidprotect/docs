---
title: "Khóa kênh Discord bằng /lock và /unlock"
heading: "Khóa một kênh hoặc một danh mục"
sidebar_label: Khóa kênh
description: "Khóa một kênh hoặc cả danh mục Discord bằng /lock: không ai nhắn được nữa, trong thời gian bạn chọn hoặc đến khi dùng /unlock."
keywords: ["cấm chat", "khóa kênh", "đóng kênh", "lock", "unlock", "khóa chat"]
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : masquée pour le moment */}

Cãi vã leo thang, spam, hay một thông báo cần để mọi người đọc? Với `/lock`, bạn khóa một kênh Discord: thành viên vẫn đọc được nhưng không thể nhắn nữa. Kênh mở lại bằng `/unlock`, hoặc tự mở sau khoảng thời gian bạn chọn.

<InBrief>

- <BotIcon name="Locking" />**Công dụng:** ngăn thành viên nhắn trong một kênh hoặc danh mục để lấy lại trật tự.
- <BotIcon name="Time" />**Mặc định:** kênh bị khóa đến khi bạn dùng `/unlock`, trừ khi bạn đặt thời hạn.
- <BotIcon name="SupportsCommand" />**Các lệnh:** `/lock` và `/unlock`

</InBrief>

## <BotIcon name="Locking" />Khóa một kênh {#lock}

<Command name="/lock [#channel] [duration] [reason] [--silent]" />

RaidProtect gỡ quyền gửi tin nhắn của vai trò `@everyone` trong kênh và trong các luồng của kênh.

- **`[#channel]`**: đề cập hoặc [ID](../guides/id.mdx) của kênh. Nếu không nêu kênh, chúng tôi khóa kênh bạn đang dùng lệnh.
- **`[duration]`**: kênh sẽ [tự mở khóa](#lock-duration) sau khoảng thời gian này.
- **`[reason]`**: vì sao kênh bị khóa (*dọn dẹp cuộc trò chuyện*, *thông báo quan trọng*...).
- **`--silent`**: không thông báo gì trong kênh, chỉ mình bạn nhận được xác nhận.

Lệnh áp dụng cho kênh văn bản, kênh thông báo, kênh thoại, diễn đàn, kênh media, kênh sân khấu và danh mục, nhưng không áp dụng cho luồng. Mỗi kênh chỉ được khóa một lần trong 10 phút.

:::warning
`/lock` chỉ tác động lên `@everyone`. Nếu một vai trò mà ai cũng có được cấp rõ ràng quyền nhắn trong kênh này, các thành viên đó vẫn trò chuyện được: hãy gỡ quyền đó khỏi vai trò.

Ngược lại, với các vai trò của đội ngũ bạn, quyền này lại hữu ích: nhân viên vẫn được nói trong lúc `/lock`. [Kiểm tra bảo mật](./audit.md) không còn báo quyền này là dư thừa.
:::

### Khóa tạm thời {#lock-duration}

Thêm `[duration]`, ví dụ `15m`, `1h` hoặc `2d`, và RaidProtect sẽ **tự động mở khóa kênh**. Bạn không cần nhớ làm việc đó. Thời hạn không được vượt quá thời hạn tối đa của một hình phạt.

### Khóa một danh mục {#lock-category}

Hãy nêu một danh mục thay cho kênh: mọi kênh nhìn thấy được của danh mục (trừ luồng) bị khóa cùng lúc, và `/unlock` trên danh mục sẽ mở khóa tất cả.

Kênh vốn đã đóng quyền nhắn (nội quy, thông báo) được giữ nguyên, cả khi khóa lẫn khi mở khóa. Khi lệnh khóa tạm thời một danh mục hết hạn, nhật ký chỉ ghi một dòng nêu tên danh mục và số kênh đã mở khóa.

## <BotIcon name="Key" />Mở khóa một kênh {#unlock}

<Command name="/unlock [#channel] [reason] [--silent]" />

RaidProtect trả lại cho `@everyone` quyền gửi tin nhắn như trước khi khóa. Bạn có thể nêu `[reason]` (*mở lại thảo luận*, *thông báo đã xong*...). Với `--silent`, không có thông báo nào trong kênh.

`/lock` và `/unlock` cũng [dùng được bằng tiền tố](../guides/prefix.md). Để sửa quyền của kênh, RaidProtect cần quyền “**Quản lý kênh**” và “**Quản lý vai trò**”.

## <BotIcon name="Settings" />Hiện ổ khóa trong tên kênh {#config}

Với tùy chọn này, `/lock` đổi tên kênh thành `🔒-ten-kenh` và `/unlock` gỡ ổ khóa. Thành viên thấy trạng thái kênh ngay trong danh sách. Tùy chọn này **tắt theo mặc định**.

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Tiện ích**”.
3. Nhấp “**Bật**” (hoặc “**Tắt**”) bên cạnh “**Khóa kênh**”.

<Settings start="home:utilities" />

Việc đổi tên yêu cầu quyền “**Quản lý kênh**”.

## Câu hỏi thường gặp {#faq}

### Làm sao để khóa một kênh trên Discord?

Gõ `/lock` trong kênh cần đóng, hoặc `/lock #kênh` từ một kênh khác. Thành viên không nhắn được nữa cho đến khi bạn dùng `/unlock`. Bạn cần quyền “**Quản lý tin nhắn**”.

### Làm sao để khóa kênh Discord tạm thời?

Thêm thời hạn vào lệnh, ví dụ `/lock #chung 1h`. RaidProtect sẽ tự mở khóa kênh khi hết thời hạn.

### Có khóa được kênh khác với kênh mình đang đứng không?

Có, hãy nêu kênh ở đối số đầu tiên: `/lock #chung 30m Đang bị raid`.

### Làm sao để khóa nhiều kênh cùng lúc?

Xếp chúng vào một danh mục rồi khóa danh mục bằng `/lock`: mọi kênh nhìn thấy được của danh mục bị khóa cùng lúc. Để chặn phát biểu trên toàn máy chủ khi bị tấn công, hãy đưa [DISCON](./discon.md) lên cấp 1.

### Vì sao một số thành viên vẫn nhắn được trong kênh đã khóa?

Việc khóa chỉ gỡ quyền phát biểu của vai trò `@everyone`. Một vai trò có quyền viết rõ ràng trong kênh này vẫn giữ quyền đó.

### Làm sao để thêm ổ khóa vào tên các kênh bị khóa?

Trong `/settings`, thẻ Tiện ích, bật “Khóa kênh”. Tùy chọn này bị tắt theo mặc định.
