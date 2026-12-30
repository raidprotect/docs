---
title: "Minh bạch kiểm duyệt trên Discord"
heading: "Minh bạch: cho thành viên thấy việc kiểm duyệt"
sidebar_label: Minh bạch
description: "Cho thành viên thấy máy chủ Discord được kiểm duyệt ra sao: tóm tắt định kỳ, hình phạt đăng trong một kênh và lệnh /transparency."
keywords: ["công khai hình phạt", "thông báo ban", "kênh bêu tên", "hiển thị án phạt"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

Trên máy chủ Discord, thành viên không thấy đội kiểm duyệt làm gì. **Minh bạch** của RaidProtect cho họ thấy, mà bạn không phải tự viết báo cáo.

<TransparencyMockup />

<InBrief>

- <BotIcon name="Search" />**Công dụng:** cho thành viên thấy có bao nhiêu hình phạt được áp dụng, những hình phạt nào, và do ai nếu bạn muốn.
- <BotIcon name="Settings" />**Nơi thiết lập:** <SettingsPath to={['Kiểm duyệt', 'Minh bạch']} />

</InBrief>

## <BotIcon name="Info" />Minh bạch hoạt động như thế nào? {#working}

Gồm ba phần, bạn có thể kết hợp:

| Phần | Thành viên của bạn thấy gì |
|---|---|
| [Tóm tắt định kỳ](#recaps) | Một bản tóm tắt bằng số liệu về việc kiểm duyệt, đăng đều đặn trong một kênh. |
| [Modlog công khai](#modlog) | Từng hành động kiểm duyệt, lần lượt, trong một kênh. |
| [Lệnh `/transparency`](#command) | Báo cáo gần nhất, hiển thị khi được yêu cầu. |

## <BotIcon name="Settings" />Cấu hình Minh bạch {#config}

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Kiểm duyệt**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Minh bạch**”.

Màn hình cho bạn truy cập “**Tóm tắt định kỳ**”, “**Modlog công khai**” và công tắc “**Lệnh /transparency**”.

<Settings start="transparency" />

## <BotIcon name="Calendar" />Tóm tắt định kỳ {#recaps}

Bản tóm tắt là một bản số liệu về các hành động kiểm duyệt, tự động đăng trong một kênh theo tần suất bạn chọn. Nó gồm:

- **tổng số hành động kiểm duyệt** trong kỳ;
- chi tiết theo loại hình phạt (cấm, softban, đuổi, timeout, mute, jail, cảnh cáo và các hành động khác);
- số **vụ lừa đảo bị [ScamLens](./scam-images.md) chặn**;
- phân bổ giữa các hành động **tự động** và các hành động **của đội ngũ**.

### Tạo một bản tóm tắt {#create-recap}

<SettingsPath to={['Kiểm duyệt', 'Minh bạch', 'Tóm tắt định kỳ']} />

1. Nhấp vào “**Thêm**” bên cạnh một vị trí còn trống.
2. Màn hình của bản tóm tắt mới mở ra: đặt **tần suất**, **kênh** đăng, có thể thêm một vai trò để **nhắc tên**, rồi nhấp vào “**Bật**” ở bên phải tiêu đề.

Để quay lại một bản tóm tắt sau này, nhấp vào “**Chỉnh sửa**” bên cạnh nó trong danh sách.

<Settings start="recaps" />

Một bản tóm tắt mới được tạo ở trạng thái tắt. Theo mặc định, nó là hàng tuần và được đăng khoảng 08:00 trong kênh của modlog công khai.

Các tần suất có sẵn: **Hàng tuần**, **Hai tuần một lần**, **Hàng tháng**, **Hàng quý** và **Hàng năm**. Hai bản tóm tắt cùng tần suất không thể được đăng trong cùng một kênh.

Từ màn hình của một bản tóm tắt, bạn cũng có thể:

- “**Đổi tên**” bản tóm tắt (để trống trường này để lấy tên của tần suất);
- chỉnh “**Giờ**” đăng của nó (xem bên dưới);
- nhấp vào “**Cung cấp dữ liệu cho /transparency**” để biến nó thành nguồn của [lệnh `/transparency`](#command);
- “**Xóa**” nó.

Bạn được tạo **1 bản tóm tắt**, hoặc **5** với <PremiumTag /> (ví dụ một bản hàng tuần cho đội ngũ và một bản hàng tháng công khai).

### Giờ đăng {#recap-schedule}

1. Trên màn hình của một bản tóm tắt, nhấp vào “**Giờ**”.
2. Trong cửa sổ, chọn “**Giờ đăng**” (giờ địa phương, từ `00:00` đến `23:00`).

<SettingsModal name="recapSchedule" />

| Phiên bản | Thời điểm đăng |
|---|---|
| Miễn phí | Trong khoảng 12 giờ tính từ giờ đã chọn |
| <PremiumTag /> | Vào khoảng giờ đã chọn, chênh lệch trong vòng 1 giờ |

Giờ đã chọn theo **múi giờ của máy chủ**, được nhắc dưới dòng “**Giờ**”. Nó chỉ cần đặt một lần cho cả máy chủ:

<SettingsPath to={['Chung', 'Múi giờ']} />

Nhấp vào “**Chỉnh sửa**”, rồi chọn độ lệch của bạn trong “**Múi giờ (UTC)**”, hoặc nhập một “**Múi giờ tùy chỉnh**” như `Europe/Paris`, được ưu tiên và tự xử lý giờ mùa hè.

<SettingsModal name="timezone" />

## <BotIcon name="Logs" />Modlog công khai {#modlog}

Modlog công khai đăng **mọi hành động kiểm duyệt** trong một kênh mà các thành viên của bạn thấy được, chỉ với những thông tin bạn chọn hiển thị.

<SettingsPath to={['Kiểm duyệt', 'Minh bạch', 'Modlog công khai']} />

1. Chọn một kênh, hoặc nhấp vào “**Tạo một cái cho tôi**” (RaidProtect tạo kênh `public-modlog`, chỉ đọc với `@everyone`).
2. Trong “**Thông tin hiển thị**”, chọn: “**Lý do**”, “**Người kiểm duyệt**”, “**Thời lượng**”, “**Thành viên bị xử phạt**” (mặc định: Lý do và Thời lượng).
3. Trong “**Hình phạt được công bố**”, chọn: “**Thủ công (đội ngũ)**” và/hoặc “**Tự động (RaidProtect)**” (mặc định: cả hai).
4. Nhấp vào “**Bật**” ở bên phải tiêu đề màn hình.

<Settings start="modlog" />

Khi hành động là tự động và việc hiển thị người kiểm duyệt đang bật, modlog ghi “RaidProtect” thay cho tên người kiểm duyệt.

Tin nhắn của modlog không thông báo cho ai: cả thành viên bị xử phạt lẫn người kiểm duyệt đều không bị nhắc đến (mention).

## <BotIcon name="Search" />Lệnh `/transparency` {#command}

<Command name="/transparency" />

Bất kỳ thành viên nào cũng dùng được để xem **báo cáo minh bạch gần nhất**, của kỳ đã kết thúc gần nhất. Chỉ họ thấy câu trả lời.

- Lệnh phải được bật bằng công tắc “**Lệnh /transparency**” của màn hình Minh bạch.
- Nếu bạn có nhiều bản tóm tắt, nút “**Cung cấp dữ liệu cho /transparency**” trên một bản tóm tắt chỉ định nó là nguồn mà lệnh sử dụng. Bản tóm tắt này được đánh dấu ⭐ trong danh sách.

## Câu hỏi thường gặp {#faq}

### Làm sao cho thành viên thấy các hình phạt trên Discord?

Hãy bật [modlog công khai](#modlog): RaidProtect đăng mỗi hành động kiểm duyệt trong kênh bạn chọn, với những thông tin bạn đánh dấu. Nếu chỉ muốn hiển thị số liệu, hãy lên lịch một [bản tóm tắt định kỳ](#recaps).

### Minh bạch có miễn phí không?

Có. Bản miễn phí gồm 1 bản tóm tắt, đăng trong khung 12 giờ. [Premium](/premium) cho phép lên lịch 5 bản, đăng trong vòng một giờ.

### Thành viên bị xử phạt có nhận thông báo từ modlog công khai không?

Không. Tin nhắn của modlog không nhắc đến thành viên bị xử phạt hay người kiểm duyệt.

### Tôi có thể lên lịch bao nhiêu bản tóm tắt?

Chỉ một ở bản miễn phí, tối đa năm với [Premium](/premium).

### Bản tóm tắt được đăng lúc mấy giờ?

Vào giờ bạn chọn, theo múi giờ của máy chủ được chỉnh trong thẻ “**Chung**” của `/settings`. Ở bản miễn phí, việc đăng diễn ra trong khoảng 12 giờ tính từ giờ này; với Premium, chênh lệch trong vòng một giờ.

### Các thành viên của tôi có thấy ai đã xử phạt họ không?

Chỉ khi bạn đánh dấu “**Người kiểm duyệt**” trong thông tin hiển thị của modlog công khai. Với một hành động tự động, modlog khi đó ghi RaidProtect.
