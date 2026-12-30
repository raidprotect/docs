---
title: "Chống lừa đảo Discord: chặn hình ảnh scam"
heading: "Chặn hình ảnh lừa đảo bằng ScamLens"
sidebar_label: Hình ảnh lừa đảo
description: "ScamLens, công cụ chống lừa đảo của RaidProtect, xóa hình ảnh scam khỏi máy chủ Discord và xử phạt tài khoản bị chiếm. Bật sẵn theo mặc định."
keywords: ["lừa đảo", "scam", "ảnh giả", "giveaway giả", "MrBeast", "crypto", "casino", "phishing", "hình ảnh"]
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Một thành viên máy chủ Discord của bạn bỗng đăng giveaway giả hay khuyến mãi casino: thường đó là một [tài khoản bị chiếm](/learn/token-grabber) đang phát tán lừa đảo. **ScamLens**, công cụ chống lừa đảo của RaidProtect, phân tích hình ảnh được đăng, xóa các **hình ảnh lừa đảo** đã biết và xử phạt tài khoản đã gửi chúng.

<AntiScamMockup />

<InBrief>

- <BotIcon name="ScamLens" />**Công dụng:** gỡ hình ảnh [lừa đảo](/learn/discord-scams) (crypto, giveaway giả, khuyến mãi casino giả) trước khi có thành viên mắc bẫy.
- <BotIcon name="Time" />**Mặc định:** hoạt động ngay khi RaidProtect vào máy chủ của bạn, không cần cấu hình gì.
- <BotIcon name="Settings" />**Nơi cấu hình:** <SettingsPath to={['Bảo vệ', 'Automod', 'Hình ảnh']} />

</InBrief>

## <BotIcon name="ScamLens" />Hoạt động thế nào? {#working}

ScamLens so từng hình ảnh được đăng với các vụ lừa đảo đã biết. Hình ảnh thêm vào tin nhắn khi chỉnh sửa được phân tích như hình ảnh của một tin nhắn mới.

Diễn biến tiếp theo tùy kết quả:

| Kết quả | Tin nhắn | Tác giả |
|---|---|---|
| **Khớp chắc chắn** | Xóa ngay | Bị xử phạt. Nhật ký hình phạt ghi rõ kênh bị ảnh hưởng. |
| **Khớp chưa chắc chắn** | Xóa để đề phòng | Chưa bị xử phạt ngay: [đội ngũ của bạn quyết định](#incident). |
| **Lừa đảo được xác nhận sau đó** | Xóa vào lúc đó | Không tự động xử phạt: [đội ngũ của bạn quyết định](#confirmed-later). |

Lý do xử phạt là “Phát hiện lừa đảo (Hình ảnh Crypto)”. Trên máy chủ <PremiumTag />, thành viên bị xử phạt còn nhận một tin nhắn riêng.

Nội dung văn bản của tin nhắn không dùng để nhận ra một vụ lừa đảo. Nó chỉ dùng để tìm các bản sao của một tin nhắn lừa đảo đã bị sửa: cùng nội dung do cùng tác giả đăng ở các kênh khác sẽ bị xóa cùng với nó.

ScamLens chỉ lo các **hình ảnh**. Các loại spam khác do [Chống spam](./anti-spam.mdx) và [HoneyPot](./honeypot.md) xử lý.

### Khớp chưa chắc chắn {#incident}

Các tin nhắn bị xóa để đề phòng của cùng một thành viên tạo thành một **sự cố**, được mô tả trong một nhật ký kiểm duyệt duy nhất. Nhật ký này được gửi một phút sau tin nhắn đầu tiên, trừ khi thành viên đã bị xử phạt trong thời gian đó. Sau đó nó được bổ sung mỗi khi có tin nhắn mới: các kênh bị ảnh hưởng, hình ảnh bị che spoiler.

Các nút “**Xử phạt**” và “**Bỏ qua**” trong nhật ký để đội ngũ của bạn quyết định, với quyền `Loại trừ tạm thời`. Nếu ScamLens xác nhận vụ lừa đảo trong 15 phút sau tin nhắn cuối, hình phạt được áp dụng tự động và ghi vào nhật ký.

### Lừa đảo được xác nhận sau đó {#confirmed-later}

RaidProtect xóa tin nhắn nhưng không tự xử phạt. Một thẻ trong nhật ký kiểm duyệt của bạn cho biết hình phạt dự kiến, kèm các nút “**Xử phạt**” và “**Bỏ qua**”. Cần quyền `Loại trừ tạm thời` để quyết định. Quá 24 giờ sau khi gửi, không có thẻ nào được gửi.

## <BotIcon name="Settings" />Cấu hình ScamLens {#config}

ScamLens là một trong các bộ lọc của [Automod](./automod.md). Nó được chỉnh trên màn hình “**Bộ lọc hình ảnh**”.

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Bảo vệ**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Automod**”.
4. Nhấp vào “**Cấu hình**” bên cạnh “**Hình ảnh**”.

<Settings start="imageFilter" />

### Bật hoặc tắt ScamLens {#toggle}

Trên màn hình “**Bộ lọc hình ảnh**”, nhấp vào “**Tắt**” (hoặc “**Bật**”) ở phía trên bên phải. Mỗi thay đổi được ghi vào nhật ký của bạn.

### Chọn hình phạt và thời lượng {#sanction}

| Bộ chọn | Lựa chọn | “**Mặc định**” |
|---|---|---|
| “**Hình phạt áp dụng**” | Cấm, Softban, Jail, Kick, Timeout hoặc Cảnh cáo | Hình phạt của [HoneyPot](./honeypot.md#sanction) nếu nó đang bật, nếu không thì loại trừ tạm thời (Timeout) |
| “**Thời lượng hình phạt**” | 5 phút, 1 giờ, 1 ngày hoặc “**Giá trị tùy chỉnh**” (ví dụ `30m`, `2h`, `7d`) | Thời lượng của HoneyPot nếu nó đang bật, nếu không thì **1 ngày** |

Thời lượng chọn ở đây là riêng của ScamLens, độc lập với Chống spam và HoneyPot. Nó cũng áp dụng cho các hình phạt đến muộn.

- Một **Jail** chưa có vai trò được cấu hình sẽ trở thành **Timeout**.
- Nếu máy chủ của bạn có [vai trò Mute](./sanctions.mdx#mute), timeout dài hơn [ngưỡng mute](./sanctions.mdx#mute-threshold) của bạn sẽ đi qua vai trò này.
- Tin nhắn công khai thông báo hình phạt theo thiết lập “**Tin nhắn công khai về hình phạt**” của [Chống spam](./anti-spam.mdx#public-message), có thể tắt bằng <PremiumTag />.

## <BotIcon name="Custom" />Danh mục hình ảnh <span className="badge-premium">Premium</span> {#catalog}

Danh mục toàn cầu “Crypto Scam”, do chúng tôi quản lý, được áp dụng trên mọi máy chủ.

<PremiumCard only compact>

Ngoài danh mục này, bạn có thể chặn **hình ảnh của riêng mình**, bất kể nội dung: ảnh chụp Nitro giả, hình của một vụ lừa đảo nhắm vào cộng đồng bạn, hình bị cấm trên máy chủ...

**Giới hạn:** 2 danh sách mỗi máy chủ, 10 hình ảnh mỗi lần gửi.

</PremiumCard>

### Tạo một danh sách {#lists}

<SettingsPath to={['Bảo vệ', 'Automod', 'Hình ảnh', 'Danh mục hình ảnh']} />

1. Nhấp “**Tạo danh sách**” và đặt tên cho nó.
2. Chọn “**Kênh xác minh**” của danh sách.
3. Nhấp “**Thêm hình ảnh**” và gửi tối đa 10 hình. Kết quả cho biết các hình đã thêm, các biến thể được gắn kèm, các bản trùng bị bỏ qua và các hình bị từ chối.

Hình ảnh trong một danh sách bị xóa ngay khi xuất hiện lại trên máy chủ của bạn, và tác giả nhận [hình phạt của bộ lọc](#sanction), hoặc [hình phạt của danh sách](#list-sanction) nếu bạn đã đặt. Lý do xử phạt nêu tên danh sách (“Hình ảnh trong danh sách \"_tên_\"”). Nếu không có hình phạt, việc xóa được ghi trong nhật ký kiểm duyệt của bạn, kèm kênh và danh sách.

### Hình phạt của một danh sách {#list-sanction}

Mỗi danh sách có màn hình riêng. Nhấp vào “**Chỉnh**” bên cạnh danh sách, rồi chọn “**Hình phạt của danh sách này**” và, nếu cần, thời hạn của nó. “**Như bộ lọc**” (mặc định) giữ hình phạt của bộ lọc Hình ảnh.

### Xóa một danh sách {#delete-list}

Trên màn hình của danh sách, “**Xóa danh sách**” sẽ xóa nó sau khi xác nhận. Việc này là vĩnh viễn: các hình ảnh tham chiếu của nó không còn được phát hiện và hình phạt riêng của nó biến mất. Các hình phạt đã áp dụng vẫn giữ nguyên. Danh sách tạo khi dùng Premium vẫn xóa được cả khi gói đã kết thúc.

### Kênh xác minh {#review}

Khi một hình ảnh giống với một hình ảnh trong danh sách của bạn nhưng không khớp chắc chắn, chúng tôi báo nó trong **kênh xác minh** của danh sách (“Cần xác minh: danh sách …”), kèm hai nút:

- “**Xác nhận, đây là nội dung bị cấm**”: hình ảnh vào danh mục, tin nhắn bị xóa và tác giả bị xử phạt.
- “**Bỏ qua, đây là nội dung an toàn**”: hình ảnh này sẽ không kích hoạt xác minh nữa.

Cần quyền `Quản lý máy chủ` để quyết định. Khi không có kênh xác minh, bạn không được báo về các trường hợp khớp chưa chắc chắn.

## <BotIcon name="Activity" />Minh bạch {#reports}

Mỗi vụ lừa đảo bị ScamLens chặn:

- xuất hiện trong [bản tóm tắt Minh bạch](./transparency.md#recaps) của máy chủ bạn (“X vụ lừa đảo bị ScamLens chặn”);
- được tính vào bộ đếm tài khoản bị báo của [HoneyPot](./honeypot.md);
- tăng cường bảo vệ cho **mọi máy chủ** dùng RaidProtect.

### Các báo cáo hàng tháng của chúng tôi {#recaps}

Mỗi tháng, chúng tôi công bố **[Dự báo mối đe dọa](/blog/tags/threats)**, bản tổng kết công khai về hoạt động của ScamLens. Số liệu cộng dồn từ [lần ra mắt ngày 14 tháng 2 năm 2026](/blog/scamlens-early-activation), trên toàn bộ các máy chủ được RaidProtect bảo vệ:

| Báo cáo | Hình ảnh lừa đảo đã xóa | Tài khoản bị chiếm được phát hiện |
|---|---|---|
| [Tổng kết 1 tháng](/blog/scamlens-1-month-recap) *(tháng 3 năm 2026)* | 260 000 | 15 000 |
| [Tháng 4 năm 2026](/blog/threat-weather-april-2026) | 1 400 000 | 40 000 |
| [Tháng 5 năm 2026](/blog/threat-weather-may-2026) | 2 300 000 | 80 000 |
| [Tháng 6 năm 2026](/blog/threat-weather-june-2026) | 4 000 000 | 160 000 |

## Câu hỏi thường gặp {#faq}

### Làm sao để chặn hình ảnh lừa đảo trên Discord?

Thêm RaidProtect vào máy chủ: ScamLens được bật ngay khi bot vào. Nó xóa các hình ảnh lừa đảo đã biết và xử phạt tài khoản đăng chúng, không cần cấu hình gì.

### Vì sao một thành viên trong máy chủ của tôi đăng hình casino hoặc crypto?

Tài khoản của họ thường đã [bị chiếm](/learn/token-grabber): có người khác dùng nó để phát tán lừa đảo. ScamLens xóa những hình này và [xử phạt tài khoản](#sanction).

### ScamLens có miễn phí không?

Có. Việc phát hiện hình ảnh lừa đảo đã biết, xóa và xử phạt đều miễn phí và bật sẵn. Chỉ [danh mục hình ảnh](#catalog), để chặn hình ảnh của riêng bạn, dành riêng cho các máy chủ [Premium](/premium).

### Làm sao để chặn một hình ảnh cụ thể trên máy chủ Discord của tôi?

Với [Premium](/premium), hãy tạo một [danh sách hình ảnh](#lists) và thêm hình đó vào. Nó bị xóa ngay khi xuất hiện lại trên máy chủ của bạn, và tác giả nhận hình phạt bạn chọn.

### Có cần cấu hình ScamLens không?

Không. ScamLens được bật mặc định ngay khi RaidProtect vào máy chủ của bạn. Bạn được bảo vệ ngay lập tức, không cần cấu hình gì.

### ScamLens có chặn thứ gì khác ngoài hình ảnh không?

Không, ScamLens chỉ lo hình ảnh. Mặc định, nó chặn các hình ảnh lừa đảo đã biết. Các máy chủ Premium cũng có thể thêm hình ảnh của riêng họ nhờ danh mục hình ảnh. Các loại spam khác do [Chống spam](./anti-spam.mdx) và [HoneyPot](./honeypot.md) xử lý.

### Hình ảnh lừa đảo bị áp dụng hình phạt nào?

Mặc định, ScamLens áp dụng hình phạt và thời lượng của [HoneyPot](./honeypot.md#sanction), hoặc Timeout một ngày nếu HoneyPot chưa bật. Bạn có thể chọn hình phạt và thời lượng khác trong `/settings`, thẻ Bảo vệ, mô-đun Automod, màn hình Bộ lọc hình ảnh.

### Làm sao để tắt ScamLens?

Trong `/settings`, thẻ Bảo vệ, nhấp “**Cấu hình**” bên cạnh Automod, rồi bên cạnh Hình ảnh, và dùng công tắc ở trên cùng bên phải của màn hình Bộ lọc hình ảnh.
