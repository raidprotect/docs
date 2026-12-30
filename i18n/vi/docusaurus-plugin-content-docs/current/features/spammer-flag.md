---
title: "Tài khoản spam Discord: chặn ngay khi vào máy chủ"
heading: "Chặn tài khoản bị Discord gắn cờ"
sidebar_label: Tài khoản bị Discord gắn cờ
description: "Cách ly, đuổi hoặc cấm các tài khoản Discord gắn cờ là kẻ spam, ngay khi chúng vào máy chủ Discord của bạn."
keywords: ["acc khả nghi", "spammer", "huy hiệu spammer", "tài khoản bị gắn cờ"]
---

Discord gắn cờ một số tài khoản là kẻ spam, nhưng vẫn để chúng vào máy chủ. Với tính năng **Tài khoản bị Discord gắn cờ**, RaidProtect áp dụng hình phạt cho các tài khoản này: khi chúng vừa vào, và ngay khi một thành viên đang có mặt bị gắn cờ.

<PremiumCard only />

<InBrief>

- <BotIcon name="Warning" />**Công dụng:** loại bỏ các tài khoản spam mà Discord đã biết trước khi chúng làm phiền thành viên của bạn.
- <BotIcon name="Sanctions" />**Mặc định:** khi tính năng được bật, tài khoản bị gắn cờ sẽ bị cách ly.
- <BotIcon name="Settings" />**Nơi cấu hình:** <SettingsPath to={['Thành viên mới', 'Tài khoản bị Discord gắn cờ']} />

</InBrief>

## <BotIcon name="Warning" />RaidProtect nhận biết tài khoản bị gắn cờ thế nào? {#working}

Chính Discord đặt cờ lên các tài khoản này. RaidProtect đọc các cờ mà Discord để lộ ra, không cần yêu cầu thêm. Có hai loại cờ, và bạn chọn một hình phạt cho mỗi loại:

| Cờ | Ý nghĩa | Thời lượng |
|---|---|---|
| “**Tài khoản bị gắn cờ là kẻ spam**” | Discord ẩn tin nhắn của tài khoản sau một cảnh báo. | Cờ tồn tại cho đến khi Discord gỡ nó. |
| “**Hoạt động tin nhắn riêng bất thường**” | Tài khoản gửi tin nhắn riêng hàng loạt. | Discord tự gỡ, thường sau vài giờ. |

<ExperimentCard title="Hoạt động tin nhắn riêng bất thường">

Cờ này là một tính năng thử nghiệm, chỉ có trên phiên bản beta của RaidProtect.

</ExperimentCard>

## <BotIcon name="Settings" />Cấu hình hình phạt {#config}

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Thành viên mới**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Tài khoản bị Discord gắn cờ**”.
4. Bật tính năng, rồi chọn hình phạt cho từng cờ.

Khi không có Premium, màn hình vẫn xem được nhưng không có hình phạt nào được áp dụng.

### Các hình phạt {#actions}

| Hình phạt | Hiệu lực |
|---|---|
| “**Không làm gì**” | Cờ bị bỏ qua. |
| “**Cách ly**”, mặc định | Thành viên nhận [vai trò jail](./sanctions.mdx#jail). Việc cách ly được gỡ khi Discord gỡ cờ. |
| “**Đuổi**” | Thành viên bị đuổi, và bị đuổi lại khi quay về nếu vẫn còn cờ. |
| “**Cấm**” | Vĩnh viễn với cờ tài khoản spam; với hoạt động tin nhắn riêng, cho đến khi cờ kết thúc. |

- **Cách ly cần một vai trò jail** được cấu hình trong thẻ “**Kiểm duyệt**” > “**Hình phạt**”. Nếu không có, RaidProtect từ chối bật và báo cho bạn.
- **`/unjail` không gỡ việc cách ly**: nó kết thúc khi Discord gỡ cờ, hoặc khi bạn tắt tính năng.
- **Hai cờ cùng lúc**: hình phạt nặng hơn trong hai hình phạt được áp dụng.

Các hình phạt xuất hiện trong [`/sanctions`](./sanctions.mdx#search) với người kiểm duyệt “**Signalement Discord**”.

### Ai không bao giờ bị nhắm đến {#exempt}

- các **bot**;
- **đội ngũ**: các thành viên có quyền “**Quản lý máy chủ**” hoặc “**Quản lý tin nhắn**” (quản trị viên cũng được bao gồm).

### Quyền cần thiết {#permissions}

Vai trò của RaidProtect phải nằm **trên** vai trò cao nhất của thành viên, và RaidProtect phải có quyền tương ứng với hình phạt. Nếu không, hình phạt không được áp dụng.

| Hình phạt | Quyền của RaidProtect |
|---|---|
| Cách ly | “**Quản lý vai trò**” |
| Đuổi | “**Đuổi thành viên**” |
| Cấm | “**Cấm thành viên**” |

## Câu hỏi thường gặp {#faq}

### Làm sao để chặn tài khoản spam trên Discord?

Với máy chủ [Premium](/premium), bật “**Tài khoản bị Discord gắn cờ**” trong thẻ “**Thành viên mới**” của `/settings`, rồi chọn cách ly, đuổi hoặc cấm. Hình phạt áp dụng ngay khi tài khoản vào. Với thành viên spam mà Discord không gắn cờ, hãy dùng [chống spam](./anti-spam.mdx).

### Vì sao Discord gắn cờ một tài khoản là kẻ spam?

Đó là quyết định của Discord, không phải của RaidProtect. Tin nhắn của tài khoản bị gắn cờ spam bị ẩn sau một cảnh báo. Cờ “**Hoạt động tin nhắn riêng bất thường**” nhắm vào các tài khoản gửi tin nhắn riêng hàng loạt.

### RaidProtect có gỡ được cờ spam không?

Không, chỉ Discord gỡ được. RaidProtect sẽ gỡ cách ly khi cờ biến mất.

### Vì sao một thành viên bị gắn cờ không bị xử phạt?

Hãy kiểm tra rằng tính năng đã được bật, máy chủ là Premium, hình phạt không phải “**Không làm gì**”, và thành viên không phải là bot hay thuộc đội ngũ. Vai trò của RaidProtect cũng phải nằm trên vai trò của họ.

### Một thành viên đang bị cách ly, làm sao để thả họ?

Không dùng `/unjail`: việc cách ly kết thúc khi Discord gỡ cờ. Nếu bạn nghĩ đó là nhầm lẫn, hãy tắt tính năng hoặc đặt hình phạt của cờ thành “**Không làm gì**”.

### Chuyện gì xảy ra nếu máy chủ của tôi mất Premium?

Không còn hình phạt nào được áp dụng, và các việc cách ly đang diễn ra được gỡ ở tin nhắn tiếp theo hoặc lần cập nhật thành viên tiếp theo.
