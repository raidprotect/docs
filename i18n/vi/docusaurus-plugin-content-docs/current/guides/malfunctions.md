---
title: "RaidProtect không hoạt động: phải làm gì?"
sidebar_label: Sự cố
description: "Lỗi lệnh, chống spam không phản ứng, captcha bị lách: cách khắc phục các sự cố thường gặp nhất của RaidProtect trên Discord."
keywords: ["bot không trả lời", "bot không hoạt động", "bot bị hỏng", "lỗi", "bot offline", "sự cố", "thiếu quyền"]
---

RaidProtect báo lỗi, không xử phạt kẻ spam hoặc để thành viên vào mà không qua captcha? Trang này tổng hợp các sự cố thường gặp nhất trên máy chủ Discord và cách giải quyết.

Trước hết hãy kiểm tra hai điều, hữu ích trong hầu hết các trường hợp bên dưới:
- RaidProtect có quyền **Quản trị viên**;
- vai trò của bot nằm ngang hàng với vai trò của quản trị viên. Màn hình [“**Thứ bậc vai trò**”](../setup.md#hierarchy) của `/settings` liệt kê các vai trò nằm trên bot.

Nếu vấn đề của bạn không có trong trang này, hoặc cách giải quyết chưa đủ, [hãy liên hệ bộ phận hỗ trợ của chúng tôi](https://raidprotect.bot/discord).

## Bot hiển thị lỗi khi tôi dùng một lệnh {#commands}

Thông báo lỗi thường cho biết điều gì không ổn, nhưng cũng có thể chung chung hơn. Hãy thử theo thứ tự:

1. **Làm theo hướng dẫn trong thông báo.** Nếu bot yêu cầu bạn làm gì đó, hãy làm.
2. **Kiểm tra tham số của lệnh.** Xem [danh sách lệnh](../commands.mdx) để biết cách viết. Dấu ngoặc vuông (`[]`) không cần gõ.
3. **Kiểm tra quyền của bot**: quyền **Quản trị viên**, và một vai trò ngang hàng với vai trò của quản trị viên.
4. **Thử lại lệnh.** Sự cố có thể chỉ là tạm thời.

Lỗi vẫn còn? [Liên hệ bộ phận hỗ trợ của chúng tôi](https://raidprotect.bot/discord).

## Kênh nhật ký của bot không tự tạo {#logs}

RaidProtect báo cho bạn các hành động của nó trong một kênh nhật ký. Bot tạo kênh này khi tham gia máy chủ của bạn lần đầu. Nếu kênh không tồn tại:

1. **Cấp quyền Quản trị viên cho bot.** Mở cài đặt vai trò của máy chủ và cấp quyền này cho vai trò RaidProtect.
2. **Chạy lại cài đặt** bằng [lệnh `/setup`](../setup.md#install): kênh nhật ký được tạo cùng lúc.
3. **Tự chọn một kênh** nếu không cách nào có tác dụng: <SettingsPath to={['Tiện ích', 'Nhật ký RaidProtect']} />, nút “**Cấu hình**”.

Trên màn hình này, bạn chọn một kênh chung và, nếu muốn, một kênh cho kiểm duyệt và một kênh cho captcha. Nếu để trống, hai kênh sau dùng kênh chung.

## Một người dùng đã spam nhưng bot không xử phạt {#anti-spam}

Hãy bắt đầu bằng một lần mô phỏng. Trong màn hình “**Tin nhắn**” của [chống spam](../features/anti-spam.mdx), nhấp “**Mô phỏng**”. Với một thành viên, một kênh và một loại spam cho trước, RaidProtect cho bạn biết chống spam có kích hoạt không, và nếu không thì vì sao (mô-đun bị tắt, kênh hoặc vai trò bị bỏ qua, thành viên ở trên bot…). [Lệnh `/feedback`](../features/utilities.mdx#feedback) cũng đưa ra chẩn đoán này khi bạn báo lỗi chống spam.

Các nguyên nhân có thể là:

- **Bot yêu cầu ngừng spam nhưng không xử phạt.** Có lẽ bot thiếu một quyền: bot phải là Quản trị viên, với một vai trò ngang hàng với vai trò của quản trị viên. Màn hình [“**Thứ bậc vai trò**”](../setup.md#hierarchy) của `/settings` liệt kê các vai trò nằm trên bot.
- **Kênh bị bỏ qua.** Kiểm tra các kênh bị bỏ qua trong thiết lập chống spam. Một kênh có tên chứa « spam » cũng bị bỏ qua, chừng nào công tắc “**Bỏ qua các kênh “spam”**” còn [bật](../features/anti-spam.mdx#ignore).
- **Kẻ spam thuộc đội ngũ quản lý.** Các thành viên có quyền Quản trị viên, Quản lý máy chủ hoặc Quản lý tin nhắn bị bỏ qua chừng nào bạn chưa tự bỏ qua vai trò hay thành viên nào. Nếu bạn thử chống spam trên máy chủ của chính mình, nó có thể không phát hiện bạn.
- **Đợt spam quá ngắn.** Chống spam phản ứng với một lượng tin nhắn, không phải một tin nhắn đơn lẻ.
- **Hình phạt bị tắt.** Kiểm tra hình phạt của [trình kích hoạt](../features/anti-spam.mdx#triggers) liên quan.

Nếu spam vẫn không bị phát hiện, [hãy liên hệ chúng tôi trên máy chủ hỗ trợ](https://raidprotect.bot/discord) kèm một **ảnh chụp màn hình sự cố**.

## Người dùng vào được máy chủ mà không qua captcha {#captcha}

Nguyên nhân thường nằm ở **cấu hình máy chủ của bạn**:

- **Captcha đã bật chưa?** Đây là tính năng tùy chọn. Hãy bật tại <SettingsPath to={['Thành viên mới', 'Captcha']} />, theo [trang captcha](../features/captcha.md#config).
- **Kích hoạt như thế nào?** Ở “**Tự động**”, captcha chỉ áp dụng trong một đợt raid hoặc ở mức [DISCON](../features/discon.md) cao: lúc khác, người mới vào thẳng. Chọn “**Luôn luôn**” để mọi người mới đều phải qua captcha.
- **Có bot khác cấp vai trò khi vào không?** Vai trò này có thể mở các kênh của bạn trước captcha. Hãy thay bằng [vai trò tự động của RaidProtect](../features/onboarding.md#autorole), được cấp sau khi qua captcha.
- **Có vai trò hoặc kênh nào lách captcha không?** Màn hình captcha báo các kênh vẫn hiển thị với vai trò xác minh và các vai trò cho vào máy chủ mà không qua captcha, kèm một nút để sửa.

Kênh xác minh không hiện với thành viên mới? Hãy làm theo hướng dẫn [Chào mừng Discord và captcha](./onboarding.md).

## Lệnh /snipe không tìm thấy tin nhắn nào {#snipe}

[Lệnh `/snipe`](../features/moderation.mdx#snipe) đọc các tin nhắn RaidProtect giữ trong bộ nhớ, trong 30 phút (24 giờ với [Premium](/premium)). Nếu chống spam và báo cáo đều không hoạt động, mặc định không có gì được giữ lại.

Bật “**Lưu đệm tin nhắn**” trong <SettingsPath to={['Tiện ích', 'Lưu đệm tin nhắn']} />. Chỉ những tin nhắn bị xóa sau khi bật mới tìm lại được.

## Người dùng vẫn nói chuyện được khi tôi khóa một kênh {#lock}

[Lệnh `/lock`](../features/channel-lock.md#lock) **chỉ tác động lên vai trò `@everyone`**. Nếu một vai trò khác có quyền gửi tin nhắn rõ ràng trong kênh đó, các thành viên của nó vẫn nói chuyện được.

Trong quyền của kênh, đặt lại “**Gửi tin nhắn**” về dấu gạch chéo (/) cho vai trò đó, thay vì dấu tích xanh:

![Ảnh chụp màn hình cấu hình khóa kênh](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
