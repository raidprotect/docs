---
title: "Đổi ngôn ngữ của RaidProtect"
sidebar_label: Ngôn ngữ
description: "Đổi ngôn ngữ của RaidProtect trên máy chủ Discord: 30 ngôn ngữ, gồm tiếng Việt, hoặc tự động theo ngôn ngữ của máy chủ."
keywords: ["dịch", "tiếng Anh", "tiếng Pháp", "đổi ngôn ngữ", "tiếng Việt"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect nói mọi ngôn ngữ của Discord. Bạn chọn ngôn ngữ mà thành viên thấy trong các tin nhắn công khai của bot, hoặc để bot theo ngôn ngữ của máy chủ.

- **Tin nhắn công khai** (nhật ký, captcha, báo cáo…): hiển thị bằng ngôn ngữ đã chọn cho máy chủ.
- **Tin nhắn riêng hoặc tạm thời**: hiển thị bằng ngôn ngữ của người dùng bot, người này có thể [tự chọn](#me).

## <BotIcon name="Settings" />Đổi ngôn ngữ của bot {#change}

1. Dùng [lệnh `/settings`](./setup.md#settings).
2. Trong thẻ “**Chung**”, nhấp vào “**Chỉnh sửa**” bên cạnh “**Ngôn ngữ**”.
3. Chọn ngôn ngữ bạn muốn, rồi xác nhận. Các ngôn ngữ dùng bảng chữ cái Latin nằm trong danh sách đầu, các ngôn ngữ còn lại nằm trong danh sách thứ hai, “**Ngôn ngữ khác**”.

<SettingsModal name="lang" />

Thay đổi có hiệu lực ngay lập tức và xuất hiện trong nhật ký của máy chủ.

### Theo ngôn ngữ của máy chủ {#follow}

Tùy chọn đầu tiên, “**Theo ngôn ngữ máy chủ**”, lấy ngôn ngữ chính được đặt trong cài đặt Cộng đồng của Discord. Đây là thiết lập mặc định.

## <BotIcon name="User" />Chọn ngôn ngữ phản hồi dành cho bạn {#me}

<Command name="/me" />

Mặc định, RaidProtect trả lời bạn bằng ngôn ngữ của ứng dụng Discord. Để đổi, dùng `/me` và chọn một ngôn ngữ trong danh sách. Ngôn ngữ này áp dụng cho các phản hồi gửi bạn trên mọi máy chủ và không ảnh hưởng đến các thành viên khác.

Để quay về thiết lập ban đầu, chọn “**Theo ngôn ngữ của Discord**”.

## <BotIcon name="Language" />Các ngôn ngữ hiện có {#supported}

| Danh sách | Ngôn ngữ |
|---|---|
| **Bảng chữ cái Latin** | Tiếng Pháp, Anh, Tây Ban Nha, Đức, Bồ Đào Nha (Brazil), Ý, Thổ Nhĩ Kỳ, Việt, Indonesia, Séc, Đan Mạch, Croatia, Litva, Hungary, Hà Lan, Na Uy, Ba Lan, Romania, Phần Lan, Thụy Điển |
| “**Ngôn ngữ khác**” | Tiếng Nhật, Trung giản thể, Trung phồn thể, Hàn, Nga, Ukraina, Bulgaria, Hy Lạp, Hindi, Thái |

Thành viên dùng tiếng Anh (Anh) hoặc tiếng Tây Ban Nha (Mỹ Latinh) sẽ nhận tiếng Anh hoặc tiếng Tây Ban Nha.

Thiếu một ngôn ngữ? [Hãy đề xuất hoặc bình chọn](https://suggestions.raidprotect.bot) cho những ngôn ngữ đã có.

## Câu hỏi thường gặp {#faq}

### Làm sao đổi RaidProtect sang tiếng Việt?

Trong `/settings`, thẻ “**Chung**”, nhấp “**Chỉnh sửa**” bên cạnh “**Ngôn ngữ**”, rồi chọn tiếng Việt. Bạn cũng có thể chọn ngôn ngữ trong lúc cài đặt, bằng `/setup`.

### Vì sao bot trả lời tôi bằng ngôn ngữ khác với máy chủ?

Các phản hồi riêng hoặc tạm thời hiển thị bằng ngôn ngữ của người dùng bot, không phải của máy chủ. Chỉ các tin nhắn công khai theo ngôn ngữ đã chọn trong `/settings`. Để chọn ngôn ngữ của riêng bạn, dùng [`/me`](#me).
