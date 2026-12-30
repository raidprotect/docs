---
title: "Lệnh tiền tố trên Discord (?ban, ?mute)"
sidebar_label: Lệnh bằng tin nhắn
description: "Gõ ?ban hoặc ?mute ngay trong kênh Discord: bật lệnh tiền tố của RaidProtect, chọn tiền tố và thiết lập quyền sử dụng."
keywords: ["dấu chấm than", "không dùng slash", "lệnh cũ", "prefix", "tiền tố"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Bạn thích gõ `?ban` trong kênh hơn là điền một lệnh Slash? RaidProtect cũng hỗ trợ lệnh tiền tố trên Discord, được gọi là **lệnh bằng tin nhắn** trong phần cài đặt.

<Anchor id="disabled" />Mặc định các lệnh này bị tắt và chỉ lệnh Slash (`/`) hoạt động. Lệnh Slash vẫn dùng được kể cả khi đã đặt tiền tố.

## <BotIcon name="Settings" />Chọn tiền tố {#config}

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Trong thẻ “**Chung**”, nhấp vào “**Chỉnh sửa**” bên cạnh “**Lệnh bằng tin nhắn**”.
3. Chọn một tiền tố trong danh sách (`?`, `!`, `>` hoặc `$`), hoặc nhập tiền tố riêng vào “**Tiền tố tùy chỉnh**” (tối đa ba ký tự, được ưu tiên hơn danh sách).
4. Đánh dấu “**Xóa khi gọi**” nếu bạn muốn RaidProtect xóa tin nhắn chứa lệnh ngay khi đã đọc xong.

Để tắt lệnh bằng tin nhắn, hãy chọn “**Tắt**” trong cùng danh sách.

<SettingsModal name="prefix" />

:::tip
Tránh dùng tiền tố đã được bot khác trong máy chủ sử dụng: lệnh của các bot sẽ xung đột với nhau.
:::

## <BotIcon name="SupportsCommand" />Các lệnh dùng được với tiền tố {#activated}

Bảng dùng tiền tố `?`: hãy thay bằng tiền tố của bạn. [Quy tắc viết lệnh](../commands.mdx#prefix) (thứ tự tùy chọn, thời hạn, lý do) nằm trong danh sách lệnh.

| Lệnh | Tên khác |
|---|---|
| [`?raidmode`](../features/raid-mode.md) | |
| [`?joinlock`](../features/join-lock.mdx) | |
| [`?ban`](../features/moderation.mdx#ban) | |
| [`?tempban`](../features/moderation.mdx#tempban) | |
| [`?softban`](../features/moderation.mdx#softban) | |
| [`?unban`](../features/moderation.mdx#unban) | |
| [`?kick`](../features/moderation.mdx#kick) | |
| [`?mute`](../features/moderation.mdx#timeout) | `?timeout`, `?tempmute` |
| [`?unmute`](../features/moderation.mdx#untimeout) | `?untimeout`, `?untempmute` |
| [`?jail`](../features/moderation.mdx#jail) | |
| [`?tempjail`](../features/moderation.mdx#tempjail) | |
| [`?unjail`](../features/moderation.mdx#unjail) | |
| [`?warn`](../features/moderation.mdx#warn) | |
| [`?slowmode`](../features/moderation.mdx#slowmode) | `?slow` |
| [`?lock`](../features/channel-lock.md#lock) | |
| [`?unlock`](../features/channel-lock.md#unlock) | |
| [`?clear`](../features/moderation.mdx#clear) | `?clean` |
| [`?nick`](../features/moderation.mdx#nick) | `?nickname`, `?rename`, `?setnick` |
| [`?userinfo`](../features/utilities.mdx#userinfo) | `?ui` |
| [`?serverinfo`](../features/utilities.mdx#serverinfo) | `?ginfo` |
| [`?inviteinfo`](../features/utilities.mdx#inviteinfo) | `?ii` |

## <BotIcon name="Key" />Áp dụng quyền của lệnh {#permissions}

Trong Discord, **Cài đặt máy chủ → Tích hợp → RaidProtect** cho phép bạn cho phép hoặc cấm từng lệnh theo vai trò, thành viên hoặc kênh. Tuy nhiên, Discord chỉ áp dụng các quyền này cho lệnh Slash.

Một tùy chọn của RaidProtect mở rộng chúng sang lệnh bằng tin nhắn và các hình phạt trong menu “**Xử phạt**” (nhấp chuột phải vào thành viên):

<SettingsPath to={['Chung', 'Quyền']} />

Nhấp vào “**Chỉnh sửa**”, rồi đánh dấu “**Áp dụng quyền của phần Tích hợp**”.

<SettingsModal name="permissions" />

Khi đó, một thành viên được phép dùng `/ban` sẽ có thể cấm từ menu “**Xử phạt**”, và một thành viên bị cấm dùng `/ban` sẽ không thể dùng `?ban` nữa. Tùy chọn này bị tắt theo mặc định.

:::warning
Menu **Tích hợp** của Discord chỉ khả dụng trên ứng dụng PC và Web, không có trên di động.
:::

## Câu hỏi thường gặp {#faq}

### Cách viết lệnh có tiền tố trên Discord?

Gõ tiền tố, tên lệnh, rồi các tùy chọn theo đúng thứ tự, không kèm tên tùy chọn. Ví dụ `?warn @thành-viên bạn lại vi phạm quy tắc số 3 của máy chủ`: mọi thứ sau tên thành viên sẽ trở thành lý do.

### Lệnh Slash và lệnh tiền tố khác nhau thế nào?

Với lệnh Slash, Discord gợi ý từng tùy chọn trong một giao diện nên bạn không cần nhớ gì. Lệnh tiền tố được viết trong một tin nhắn thông thường: bạn phải biết cú pháp, nhưng gõ bằng bàn phím sẽ nhanh hơn.

### Mọi lệnh của RaidProtect đều dùng được với tiền tố không?

Không, chỉ những lệnh trong [bảng trên](#activated). Các lệnh còn lại, như `/sanctions`, `/modview`, `/snipe` hay `/audit`, chỉ dùng được dưới dạng Slash.
