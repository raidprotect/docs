---
title: "Chào mừng Discord và captcha: cho chúng chạy cùng nhau"
sidebar_label: Quy trình chào đón và Captcha
description: "Kênh xác minh vô hình với thành viên mới? Chỉnh Quy trình chào đón (Onboarding) của Discord để họ vượt qua được captcha."
keywords: ["onboarding", "câu hỏi chào mừng", "kênh mặc định", "màn hình chào mừng"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

**Quy trình chào đón (Onboarding)** của Discord chọn các kênh mà thành viên mới nhìn thấy. Nếu `#xác-minh` không nằm trong đó, họ không tìm thấy [captcha](../features/captcha.md) và bị kẹt ở cửa. Trong hầu hết trường hợp, RaidProtect sửa giúp bạn: hãy bắt đầu từ bước 1.

Quy trình chào đón nằm ở **Cài đặt máy chủ** > **Onboarding**. Về tin nhắn chào mừng và vai trò tự động của RaidProtect, hãy xem trang [Thành viên mới và chào đón](../features/onboarding.md).

## <BotIcon name="Settings" />Bước 1: để RaidProtect sửa {#auto-fix}

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Thành viên mới**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Captcha**”.
4. Nếu một khung thông báo cho biết kênh xác minh **không hiển thị mặc định**, hãy nhấp vào:
   - “**Chuyển vào** _danh mục_” để đặt kênh vào một danh mục thành viên mới đã thấy được;
   - hoặc “**Tạo danh mục mới**” để chúng tôi tạo một danh mục “Chào mừng” và thêm vào các kênh mặc định.

Kênh giữ nguyên quyền khi được di chuyển.

<Settings start="captcha" />

Cùng màn hình này báo các **lỗ hổng** của vai trò `@Chưa xác minh`: một vai trò do Quy trình chào đón cấp lách được xác minh, hoặc một kênh vẫn hiển thị với các thành viên đang xác minh. Nút “**Sửa**” đóng các kênh liên quan. Xem [cảnh báo của màn hình Captcha](../features/captcha.md#alerts).

## <BotIcon name="Key" />Bước 2: kiểm tra quyền của kênh {#permissions}

RaidProtect tự đặt quyền cho kênh `#xác-minh` và vai trò `@Chưa xác minh`. Nếu bạn đã sửa chúng, hãy kiểm tra lại:

1. Nhấp chuột phải vào kênh `#xác-minh`, rồi nhấp “**Chỉnh sửa kênh**”.
2. Mở thẻ “**Quyền**” và kiểm tra:
   - `@everyone` **không có** quyền xem kênh;
   - `@Chưa xác minh` **có** các quyền **xem kênh** và **xem lịch sử tin nhắn**;
   - `@Chưa xác minh` **không thể** gửi tin nhắn. Điều này bình thường: việc xác minh được thực hiện bằng nút “**Xác minh**”.

## <BotIcon name="ChannelText" />Bước 3: kiểm tra các kênh mặc định {#default-category}

Nếu bạn muốn sửa bằng tay, không qua bước 1:

1. Mở **Cài đặt máy chủ** > **Onboarding**.
2. Trong phần **Kênh mặc định**, kiểm tra danh mục chứa `#xác-minh` đã được đánh dấu.
3. Nếu chưa, hãy đánh dấu nó hoặc chuyển `#xác-minh` vào một danh mục đã được đánh dấu.
4. Lưu các thay đổi.

![Ảnh chụp màn hình kiểm tra danh mục chào đón](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## <BotIcon name="Refresh" />Bước 4: chạy lại kiểm tra trong RaidProtect {#refresh-config}

<SettingsPath to={['Thành viên mới', 'Captcha']} />

Nếu vẫn còn khung cảnh báo, nhấp “**Làm mới**”. Khi khung biến mất, captcha đang hoạt động đúng.

## <BotIcon name="User" />Bước 5: thử với một tài khoản khác {#test-account}

1. Tham gia máy chủ bằng một tài khoản Discord khác.
2. Kiểm tra kênh `#xác-minh` hiển thị khi vào.
3. Nhấp “**Xác minh**”, rồi giải câu đố.
4. Kiểm tra tài khoản giờ đã vào được các kênh khác.

## <BotIcon name="Warning" />Sự cố thường gặp và cách khắc phục {#common-issues}

| Vấn đề | Giải pháp |
|---------|----------|
| Kênh `#xác-minh` vẫn không hiện | Nhấp “**Chuyển vào** _danh mục_” trên màn hình Captcha, hoặc đặt kênh vào một **danh mục đã đánh dấu** của Quy trình chào đón. |
| Vai trò `@Chưa xác minh` không viết được | Điều này bình thường: thành viên nhấp “**Xác minh**”. |
| Thành viên chưa xác minh thấy các kênh khác | Nhấp “**Sửa**” trong khung cảnh báo lỗ hổng của màn hình Captcha, và gỡ các vai trò mà Quy trình chào đón cấp khi vào. |
| Captcha không hoạt động sau khi chỉnh sửa | Nhấp “**Làm mới**” trên màn hình Captcha. |

Với các sự cố captcha khác, hãy xem [sự cố](./malfunctions.md#captcha).
