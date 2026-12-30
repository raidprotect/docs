---
title: "Slowmode tự động Discord: làm chậm một kênh"
heading: "Slowmode phòng ngừa: làm chậm kênh đang nóng"
sidebar_label: Slowmode phòng ngừa
description: "Slowmode phòng ngừa tự chỉnh chế độ chậm của các kênh Discord: tăng khi tin nhắn dồn dập quá nhanh và giảm lại khi kênh yên."
keywords: ["chế độ chậm", "slowmode", "làm chậm chat", "quá nhiều tin nhắn", "kênh trôi nhanh"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Một thông báo, một buổi live, một đợt thành viên mới đổ vào hay lúc bắt đầu một [cuộc raid](/learn/discord-raid), và kênh cuộn nhanh đến mức không đọc kịp. **Slowmode phòng ngừa** của RaidProtect khi đó tự động điều chỉnh [chế độ chậm](./moderation.mdx#slowmode) của các kênh Discord: tăng khi kênh quá sôi nổi và giảm khi kênh dịu lại. Người kiểm duyệt của bạn không phải chỉnh bằng tay nữa.

<PremiumCard only />

<InBrief>

- <BotIcon name="Time" />**Công dụng:** giữ một kênh dễ đọc khi có nhiều tin nhắn đổ vào, mà không xử phạt ai.
- <BotIcon name="Filter" />**Mặc định:** 30 tin nhắn mỗi phút, với chế độ chậm từ 0 giây đến 2 phút.
- <BotIcon name="Settings" />**Nơi thiết lập:** <SettingsPath to={['Bảo vệ', 'Slowmode phòng ngừa']} />

</InBrief>

## <BotIcon name="Time" />Slowmode phòng ngừa hoạt động thế nào? {#working}

Một chế độ chậm cố định làm phiền mọi người khi kênh yên, và có thể không đủ khi kênh sôi nổi. Vì vậy RaidProtect điều chỉnh nó theo số tin nhắn thực sự được gửi.

1. **Bạn đặt một tốc độ.** Với mỗi kênh được điều tiết, bạn chọn kênh có thể nhận bao nhiêu tin nhắn mỗi phút (mặc định 30).
2. **Chế độ chậm tăng.** Ngay khi kênh vượt tốc độ này, chúng tôi tăng ngay khoảng cách giữa hai tin nhắn của cùng một thành viên.
3. **Rồi giảm lại.** Khi kênh dịu đi, chế độ chậm dần quay về mức tối thiểu.

Chế độ chậm luôn nằm giữa **slowmode tối thiểu** và **slowmode tối đa** bạn đã đặt cho kênh. Trong nhật ký kiểm tra của Discord, mỗi thay đổi mang lý do « Slowmode tự động ».

## <BotIcon name="Settings" />Thiết lập slowmode phòng ngừa {#config}

### Thêm một kênh được điều tiết {#add}

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Bảo vệ**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Slowmode phòng ngừa**”.
4. Nhấp vào “**Thêm**” bên cạnh một vị trí trống.
5. Chọn kênh: kênh văn bản, kênh thông báo, kênh thoại hoặc kênh sân khấu.

<Settings start="slowmode" />

Bạn có thể điều tiết **6 kênh** mỗi máy chủ. Với kênh thoại, chế độ chậm áp dụng cho kênh văn bản tích hợp của nó.

:::warning Quyền cần thiết
RaidProtect phải có quyền `Quản lý kênh` trong mỗi kênh được điều tiết.
:::

### Chỉnh một kênh {#channel}

<SettingsPath to={['Bảo vệ', 'Slowmode phòng ngừa']} />

Nhấp “**Chỉnh sửa**” cạnh kênh, rồi chọn “**Tốc độ tin nhắn**”, “**Slowmode tối thiểu**” và “**Slowmode tối đa**”.

<Settings start="slowmodeChannel" />

| Thiết lập | Giá trị đề xuất | Mặc định |
|---|---|---|
| **Tốc độ tin nhắn** | từ 5 đến 120 tin nhắn mỗi phút | 30 tin nhắn / phút |
| **Slowmode tối thiểu** | từ 0 đến 10 giây | 0 giây (không có mức tối thiểu) |
| **Slowmode tối đa** | từ 5 giây đến 10 phút | 2 phút |

Với một giá trị không có trong danh sách, nhấp vào “**Tùy chỉnh**” và nhập các giá trị của riêng bạn (ví dụ `40` tin nhắn mỗi phút, mức tối thiểu `0s`, mức tối đa `2m 30s`). Chế độ chậm không thể vượt quá 6 giờ, giới hạn của Discord.

<SettingsModal name="slowmodeCustom" />

Từ màn hình của một kênh, bạn cũng có thể:

- **tắt hoặc bật lại việc điều tiết** bằng công tắc ở góc trên bên phải. Tắt sẽ đặt chế độ chậm của kênh về 0;
- **chép các thiết lập này** sang mọi kênh được điều tiết bằng “**Áp dụng cho mọi kênh được điều tiết**”;
- **giải phóng vị trí** bằng “**Xóa**”.

## <BotIcon name="ChannelText" />Chỉnh chế độ chậm bằng tay với /slowmode {#manual}

Nếu một người kiểm duyệt dùng [lệnh `/slowmode`](./moderation.mdx#slowmode) trên một kênh được điều tiết, giá trị của họ được áp dụng và **việc điều tiết tự động bị tắt** cho kênh đó. Một tin nhắn sẽ báo điều này. Để bật lại, hãy kích hoạt lại từ màn hình của kênh trong `/settings`.

## Câu hỏi thường gặp {#faq}

### Làm sao đặt slowmode tự động trên Discord?

Với máy chủ [Premium](/premium), mở `/settings`, thẻ “**Bảo vệ**”, rồi “**Slowmode phòng ngừa**”, và [thêm một kênh](#add). RaidProtect sau đó điều chỉnh chế độ chậm theo số tin nhắn mỗi phút.

### Slowmode phòng ngừa có miễn phí không?

Không, tính năng này dành riêng cho máy chủ [Premium](/premium). [Lệnh `/slowmode`](./moderation.mdx#slowmode), dùng để chỉnh chế độ chậm của một kênh bằng tay, không bị ảnh hưởng.

### Slowmode tối đa trên Discord là bao lâu?

6 giờ giữa hai tin nhắn: đó là giới hạn của Discord. Với slowmode phòng ngừa, bạn chọn mức tối đa cho từng kênh, mặc định 2 phút.

### Slowmode phòng ngừa khác gì chống spam?

[Chống spam](./anti-spam.mdx) xử phạt các thành viên spam. Slowmode phòng ngừa không xử phạt ai: nó làm chậm cả một kênh khi tốc độ chung trở nên quá cao, để giữ cuộc thảo luận dễ theo dõi.

### Có thể điều tiết bao nhiêu kênh?

Tối đa 6 kênh mỗi máy chủ, mỗi kênh có tốc độ tin nhắn, mức tối thiểu và mức tối đa riêng.

### Điều gì xảy ra nếu tôi chỉnh chế độ chậm bằng tay?

Lệnh `/slowmode` áp dụng giá trị của bạn và tắt việc điều tiết tự động của kênh đó. Bạn có thể bật lại trong `/settings`, thẻ “**Bảo vệ**”, “**Slowmode phòng ngừa**”.
