---
title: "Bật Cộng đồng cho máy chủ Discord"
sidebar_label: Bật Cộng đồng
description: "Bật Cộng đồng cho máy chủ Discord trong bốn bước để dùng được tính năng đóng tin nhắn riêng và chặn lời mời của RaidProtect."
keywords: ["server cộng đồng", "bật cộng đồng", "tính năng cộng đồng", "bật community"]
---

Cộng đồng là một chế độ của Discord, mở thêm các thiết lập bảo mật cho máy chủ của bạn. Một số tính năng bảo vệ của RaidProtect dựa vào nó. Hướng dẫn này chỉ bạn cách bật.

Cần bật Cộng đồng cho:
- [Đóng tin nhắn riêng](../features/dm-lock.mdx);
- [chế độ raid](../features/raid-mode.md) và [Đóng tham gia](../features/join-lock.mdx), **chỉ** với hành động trong đợt tấn công “**Khoá lời mời**” (thiết lập mặc định).

[Captcha](../features/captcha.md) và các hành động khác của chế độ raid (“**Đuổi những người vào**”, “**Gửi tới captcha**”, “**Captcha bị đóng băng trong đợt tấn công**”) hoạt động mà không cần cộng đồng.

## <BotIcon name="ServerOwner" />Trước khi bắt đầu {#requirement}

Bạn phải là quản trị viên của máy chủ Discord.

## <BotIcon name="Succeed" />Bật Cộng đồng {#steps}

1. **Mở cài đặt máy chủ.** Nhấp vào tên máy chủ ở góc trên bên trái, rồi nhấp “**Cài đặt máy chủ**”.

2. **Mở thẻ “Bật Cộng đồng”** trong thanh bên, rồi nhấp “**Bắt đầu**”. Nếu thẻ tên là “**Tổng quan về Cộng đồng**”, nghĩa là Cộng đồng đã bật: bạn không cần làm gì.

   ![Ảnh chụp màn hình bật Cộng đồng Discord](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

3. **Làm theo trình hướng dẫn của Discord**:
   - bật xác minh qua email cho mọi thành viên;
   - bật bộ lọc nội dung phản cảm;
   - chọn một kênh quy tắc và một kênh thông báo;
   - chấp nhận hướng dẫn dành cho máy chủ cộng đồng.

4. **Nhấp “Hoàn tất thiết lập”.** Huy hiệu “Cộng đồng” sẽ hiện trên máy chủ của bạn.

## <BotIcon name="Settings" />Bật các tính năng bảo vệ của RaidProtect {#use}

Cộng đồng đã bật? Giờ hãy thiết lập các tính năng bảo vệ từng cần nó, bằng [lệnh `/settings`](../setup.md#settings):

- **[Đóng tin nhắn riêng](../features/dm-lock.mdx)**: <SettingsPath to={['Bảo vệ', 'Đóng tin nhắn riêng']} />, nút “**Chỉnh sửa**”.
- **[Chế độ raid](../features/raid-mode.md#config)**: <SettingsPath to={['Thành viên mới', 'Auto RaidMode']} />, nút “**Cấu hình**”.

Nếu một khung thông báo yêu cầu bạn bật cộng đồng, hãy nhấp vào “**Làm mới**”: khung đó sẽ biến mất khi cộng đồng đã được bật.

## Câu hỏi thường gặp {#faq}

### Bật Cộng đồng có làm máy chủ Discord thành công khai không?

Không. Discord nêu rõ trên trang kích hoạt: Cộng đồng không làm máy chủ của bạn hiện trong kết quả tìm kiếm của Khám phá máy chủ.

### Có thể dùng RaidProtect mà không bật Cộng đồng không?

Có. [Captcha](../features/captcha.md) hoạt động mà không cần, [chế độ raid](../features/raid-mode.md#action) cũng vậy, nếu bạn chọn hành động khác “**Khoá lời mời**”. Riêng [Đóng tin nhắn riêng](../features/dm-lock.mdx) thì luôn cần Cộng đồng.
