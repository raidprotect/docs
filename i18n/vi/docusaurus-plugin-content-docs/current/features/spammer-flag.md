---
title: Tài khoản bị Discord gắn cờ
description: "RaidProtect xử phạt các tài khoản mà Discord gắn cờ là kẻ spam hoặc có hoạt động tin nhắn riêng bất thường: cách ly, đuổi hoặc cấm, ngay khi tài khoản vào máy chủ."
---

Discord gắn cờ một số tài khoản là kẻ spam, nhưng vẫn để chúng vào các máy chủ. Tính năng **Tài khoản bị Discord gắn cờ** của RaidProtect, dành riêng cho các máy chủ [Premium](/vi/premium), áp dụng một hình phạt cho các tài khoản này: khi chúng vào máy chủ, và ngay khi một thành viên đang có mặt bị gắn cờ.

<PremiumCard only />

## ❓ Cách hoạt động {#working}

RaidProtect đọc các cờ mà Discord để lộ, không cần thêm yêu cầu nào. Có hai loại cờ, mỗi loại có hình phạt riêng:

| Cờ | Ý nghĩa | Thời lượng |
|---|---|---|
| “**Tài khoản bị gắn cờ là kẻ spam**” | Discord ẩn tin nhắn của tài khoản sau một cảnh báo. | Cờ tồn tại cho đến khi Discord gỡ nó. |
| “**Hoạt động tin nhắn riêng bất thường**” | Tài khoản gửi tin nhắn riêng hàng loạt. | Discord tự gỡ, thường sau vài giờ. |

:::info Chỉ có ở bản beta
Cờ “**Hoạt động tin nhắn riêng bất thường**” chỉ có trên phiên bản beta của RaidProtect.
:::

## 🛠️ Cấu hình {#config}

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Người mới vào**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Tài khoản bị Discord gắn cờ**”.
4. Bật tính năng, rồi chọn hình phạt cho từng cờ.

Xử lý các tài khoản bị gắn cờ dành riêng cho máy chủ Premium: không có Premium, màn hình vẫn xem được nhưng không có hình phạt nào được áp dụng.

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

Vai trò của RaidProtect phải nằm **trên** vai trò cao nhất của thành viên, và RaidProtect phải có quyền tương ứng (“**Quản lý vai trò**”, “**Đuổi thành viên**” hoặc “**Cấm thành viên**”). Nếu không, hình phạt không được áp dụng.

## Câu hỏi thường gặp {#faq}

### Vì sao một thành viên bị gắn cờ không bị xử phạt?

Hãy kiểm tra rằng tính năng đã được bật, máy chủ là Premium, hình phạt không phải “**Không làm gì**”, và thành viên không phải là bot hay thuộc đội ngũ. Vai trò của RaidProtect cũng phải nằm trên vai trò của họ.

### Một thành viên đang bị cách ly, làm sao để thả họ?

Không dùng `/unjail`: việc cách ly kết thúc khi Discord gỡ cờ. Nếu bạn nghĩ đó là nhầm lẫn, hãy tắt tính năng hoặc đặt hình phạt của cờ thành “**Không làm gì**”.

### Chuyện gì xảy ra nếu máy chủ của tôi mất Premium?

Không còn hình phạt nào được áp dụng, và các việc cách ly đang diễn ra được gỡ ở tin nhắn tiếp theo hoặc lần cập nhật thành viên tiếp theo.
