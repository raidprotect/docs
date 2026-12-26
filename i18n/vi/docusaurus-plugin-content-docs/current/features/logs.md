---
title: "Nhật ký Discord: theo dõi mọi việc xảy ra"
heading: "Nhật ký: biết ai đã làm gì"
sidebar_label: Nhật ký máy chủ
description: "Biết ai đã xóa tin nhắn, tạo kênh hay đổi vai trò trên máy chủ Discord của bạn: nhật ký RaidProtect ghi lại mọi hành động và người thực hiện."
keywords: ["lịch sử tin nhắn", "tin nhắn đã xóa", "tin nhắn đã sửa", "log", "ai xóa", "nhật ký", "theo dõi", "kênh thoại"]
---

import LogsMockup from '@site/src/components/DiscordMessage/mockups/logs';

Một tin nhắn biến mất, một kênh đổi tên, một thành viên mất vai trò: ai đã làm vậy? **Nhật ký máy chủ** của RaidProtect lưu lại những gì xảy ra trên máy chủ Discord của bạn: ai tạo kênh, đổi vai trò, xóa tin nhắn hay ngắt kết nối một thành viên khỏi kênh thoại. Mỗi nhật ký mở đầu bằng người thực hiện (« @mod đã tạo kênh #chung. ») và cho thấy trạng thái trước và sau của một thay đổi.

<LogsMockup count={2} />

<InBrief>

- <BotIcon name="Logs" />**Công dụng:** biết ai đã làm gì, và khi nào, trên máy chủ của bạn.
- <BotIcon name="ChannelText" />**Cách sắp xếp:** nhật ký được chia thành 5 nhóm, và bạn chọn một kênh cho mỗi nhóm.
- <BotIcon name="Settings" />**Nơi thiết lập:** <SettingsPath to={['Kiểm duyệt', 'Nhật ký máy chủ']} />

</InBrief>

## <BotIcon name="Settings" />Thiết lập nhật ký {#config}

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Kiểm duyệt**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Nhật ký máy chủ**”.
4. Chọn một kênh cho mỗi nhóm. [Định dạng nhật ký](#format) được chỉnh ở đầu cùng màn hình đó.

Mỗi nhóm gồm nhiều loại nhật ký. Mở một nhóm để chỉnh từng loại, với hai danh sách:

- **Loại được gửi**: bỏ chọn một loại để không gửi nó đi đâu nữa.
- **Loại ở kênh khác**: cho một loại một kênh riêng. Một loại không có kênh riêng sẽ theo kênh của nhóm.

Bạn có thể dùng **3 kênh nhật ký khác nhau**, hoặc **15** với <PremiumTag />. Không có Premium, chỉ 3 kênh đầu tiên nhận nhật ký: các kênh còn lại bị tạm dừng và thiết lập của chúng được giữ nguyên.

Nhật ký của chính RaidProtect (các kênh “**Chung**”, “**Kiểm duyệt**” và “**Captcha**”) được thiết lập riêng, tại <SettingsPath to={['Tiện ích', 'Nhật ký RaidProtect']} />. Chúng được giải thích cùng [nhật ký kiểm duyệt](./moderation.mdx#logs).

## <BotIcon name="Filter" />Các nhóm nhật ký {#families}

| Nhóm | Những gì được ghi lại |
| --- | --- |
| **Kỹ thuật (máy chủ, kênh và vai trò)** | **Máy chủ:** các thay đổi của nó.<br />**Kênh:** danh mục, kênh, kênh thoại và luồng được tạo, sửa hoặc xóa, kể cả quyền. Luồng được tham gia, rời đi hoặc có thành viên bị gỡ. Thứ tự kênh mới, kèm các kênh bị di chuyển (tối đa 15).<br />**Vai trò và webhook:** các thay đổi của chúng, và thứ tự vai trò mới.<br />**Bot và tích hợp:** bot được thêm hoặc gỡ cùng vai trò của chúng, tích hợp.<br />**AutoMod của Discord:** các quy tắc, cùng các từ và cụm từ được thêm hoặc gỡ.<br />**Sự kiện đã lên lịch:** các thay đổi, và những thành viên quan tâm <PremiumTag />. |
| **Thành viên** | Lượt vào (kèm tuổi tài khoản) và lượt rời (kèm ngày vào và các vai trò), lời mời được tạo hoặc xóa, chấp nhận nội quy, vai trò được thêm hoặc gỡ, biệt danh, ảnh đại diện, thành viên không hoạt động bị loại và lượt boost. |
| **Tin nhắn** | Tin nhắn bị xóa, kèm người đã xóa, tin nhắn được sửa, xóa hàng loạt, tin nhắn được ghim hoặc bỏ ghim. |
| **Kênh thoại** <PremiumTag /> | Lượt vào, lượt rời kèm thời lượng phiên, đổi kênh, micro, âm thanh, camera và chia sẻ màn hình. Các hành động của đội ngũ (tắt tiếng, tắt âm, di chuyển, ngắt kết nối) được ghi riêng, kèm người thực hiện. Phiên sân khấu được bắt đầu, sửa hoặc kết thúc, và thành viên lên tiếng hoặc giơ tay. |
| **Emoji và biểu cảm** | Emoji, sticker và âm thanh soundboard được tạo, sửa hoặc xóa. Hình emoji hiển thị cạnh nhật ký khi nó được tạo hoặc sửa. Các biểu cảm được thêm hoặc gỡ <PremiumTag /> mặc định không được chọn. |

### Nội dung của một nhật ký {#content}

Một tin nhắn được sửa hiển thị trạng thái trước và sau. Với một tin nhắn dài, chỉ những dòng thay đổi được hiển thị.

Các thành viên được nhắc trong một nhật ký hiển thị bằng tên của họ, kể cả khi họ không thấy kênh nhật ký hoặc vừa rời máy chủ. Họ không bao giờ nhận được thông báo. Lời mời hiển thị dưới dạng mã, không phải liên kết có thể nhấp.

Khi người thực hiện một hành động có để lại **lý do** (hiển thị trong nhật ký kiểm tra của Discord), lý do đó xuất hiện trong nhật ký.

### Tin nhắn do RaidProtect xóa {#raidprotect-deletions}

Các tin nhắn do chính RaidProtect xóa (chống spam, HoneyPot, chống lừa đảo, `/clear`) nằm trong nhật ký của mô-đun liên quan, không bị lặp. Khi RaidProtect xóa một tin nhắn mà không xử phạt, chẳng hạn trong [thời gian chờ trước hình phạt của HoneyPot](./honeypot.md#grace), nhật ký tin nhắn bị xóa kết thúc bằng nguyên nhân: `Honeypot (thời gian ân hạn trước khi xử phạt)`.

## <BotIcon name="Custom" />Định dạng nhật ký {#format}

Chọn định dạng trong “**Định dạng nhật ký**”, ở đầu màn hình nhật ký máy chủ.

| Định dạng | Hiển thị |
| --- | --- |
| **Mặc định** | Giờ, biểu tượng, các lượt nhắc kèm tên, rồi đến chi tiết. |
| **Khung** | Một khung màu cho mỗi nhật ký, với tiêu đề và chi tiết. |
| **Gọn** <PremiumTag /> | Một dòng cho mỗi nhật ký: giờ, biểu tượng và các lượt nhắc. |

<LogsMockup format="default" count={1} />

<LogsMockup format="compact" />

Một máy chủ mất Premium sẽ quay về định dạng Mặc định. Lựa chọn của nó được giữ lại cho lần quay lại.

## <BotIcon name="Search" />Nút của nhật ký {#buttons}

Tùy loại nhật ký, một số nút hiện bên dưới:

| Nút | Chức năng |
| --- | --- |
| “**Xem kênh**”, “**Xem tin nhắn**”, “**Xem sự kiện**”, “**Xem emoji**” | Một liên kết đến mục liên quan. |
| “**Vai trò**” | Mở hồ sơ [`/roleinfo`](./utilities.mdx#roleinfo) của vai trò. |
| “**Kênh**” | Mở hồ sơ [`/channel info`](./utilities.mdx#channel-info) của kênh hoặc luồng. |
| “**Emoji**” | Mở hồ sơ [`/emojis info`](./utilities.mdx#emojis-info) của emoji. |
| “**Thông tin thành viên**” | Mở hồ sơ kiểm duyệt của thành viên ([`/modview`](./moderation.mdx)) trong một cửa sổ. Bạn cần có quyền dùng lệnh `/modview`. |

Cửa sổ “**Thông tin thành viên**” lấy lại các văn bản của hồ sơ. Để nhận toàn bộ hồ sơ trong chat, kèm các nút, hãy chọn “**Gửi cho tôi hồ sơ đầy đủ, kèm các hành động**” ở cuối cửa sổ.

## <BotIcon name="Time" />Tin nhắn trong bộ nhớ {#cache}

Để tìm lại nội dung của một tin nhắn đã xóa, RaidProtect giữ các tin nhắn gần đây trong bộ nhớ: **30 phút** ở bản miễn phí, **24 giờ** với [Premium](/premium). Muốn vậy hãy bật [bộ nhớ đệm tin nhắn](./utilities.mdx#message-cache) trong thẻ “**Tiện ích**”. Nó đã bật sẵn nếu [chống spam](./anti-spam.mdx) hoặc [báo cáo](./reports.md) đang hoạt động. Quá thời hạn đó, nhật ký cho biết nội dung không được giữ lại. Cùng thời hạn này áp dụng cho [`/snipe`](./moderation.mdx#snipe), phần snipe của `/modview` và ô “**Tin nhắn trên máy chủ**” của [báo cáo](./reports.md).

Với <PremiumTag />, tệp đính kèm của tin nhắn bị xóa cũng được sao chép vào nhật ký: 10 MB mỗi tệp, 100 MB mỗi máy chủ. Các tệp cũ nhất bị thay thế trước.

## Câu hỏi thường gặp {#faq}

### Làm sao biết ai đã xóa một tin nhắn trên Discord?

Trong [nhật ký máy chủ](#config), chọn một kênh cho nhóm “**Tin nhắn**”. Mỗi tin nhắn bị xóa được ghi ở đó, kèm người đã xóa. Nội dung của nó được hiển thị nếu [bộ nhớ đệm tin nhắn](#cache) đang bật và tin nhắn mới hơn 30 phút, hoặc mới hơn 24 giờ với [Premium](/premium).

### Làm sao bật nhật ký trên máy chủ Discord?

Dùng `/settings`, mở thẻ “**Kiểm duyệt**”, rồi nhấp “**Cấu hình**” bên cạnh “**Nhật ký máy chủ**”. Sau đó chọn một kênh cho mỗi nhóm nhật ký.

### Vì sao nội dung tin nhắn đã xóa không hiện trong nhật ký?

Hoặc [bộ nhớ đệm tin nhắn](#cache) đã bị tắt, hoặc tin nhắn quá cũ: RaidProtect giữ chúng 30 phút, hoặc 24 giờ với [Premium](/premium). Khi đó nhật ký cho biết nội dung không được giữ lại.

### Làm sao biết ai đã ngắt kết nối một thành viên khỏi kênh thoại?

Nhóm “**Kênh thoại**”, dành riêng cho [Premium](/premium), ghi các hành động của đội ngũ kèm người thực hiện: tắt tiếng, tắt âm, di chuyển hoặc ngắt kết nối một thành viên.

### Nhật ký Discord của RaidProtect có miễn phí không?

Có, với 3 kênh nhật ký khác nhau và 30 phút tin nhắn trong bộ nhớ. [Premium](/premium) nâng lên 15 kênh và 24 giờ, đồng thời thêm nhật ký kênh thoại, biểu cảm, định dạng Gọn và việc sao chép tệp đính kèm bị xóa.
