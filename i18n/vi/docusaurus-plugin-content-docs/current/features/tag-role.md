---
title: "Vai trò Tag Discord: thưởng người đeo tag máy chủ"
heading: "Vai trò Tag: thưởng người đeo tag của bạn"
sidebar_label: Vai trò Tag
description: "Tự động cấp vai trò cho thành viên đeo tag của máy chủ Discord, rồi cấp thêm vai trò khác cho những người đeo tag lâu dài."
keywords: ["tag server", "huy hiệu server", "gắn tag", "role tag", "phần thưởng"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

Thành viên hiển thị [tag máy chủ của bạn](https://support.discord.com/hc/vi/articles/31444248479639-S%E1%BB%91-Nh%E1%BA%ADn-Di%E1%BB%87n-M%C3%A1y-Ch%E1%BB%A7) trên hồ sơ Discord đang đại diện cho cộng đồng của bạn. **Vai trò Tag** của RaidProtect tự động cấp cho họ một vai trò để đáp lại. Bạn vừa cảm ơn những thành viên trung thành nhất, vừa [khuyến khích người khác làm theo](https://dfr.gg/blog/2025/05/09/revolution-boosts-tags-serveur-publics#tags).

<TagRoleConceptMockup />

<InBrief>

- <BotIcon name="TagWhite" />**Công dụng:** cấp một vai trò cho thành viên đeo tag máy chủ, và gỡ nó khi họ bỏ tag.
- <BotIcon name="Settings" />**Nơi cấu hình:** `/tagrole`, hoặc <SettingsPath to={['Tiện ích', 'Vai trò Tag']} />

</InBrief>

## <BotIcon name="TagWhite" />Vai trò Tag hoạt động thế nào? {#working}

Khi một thành viên thêm tag máy chủ vào hồ sơ Discord, RaidProtect cấp cho họ vai trò bạn đã chọn. Nếu họ gỡ tag, vai trò cũng bị gỡ.

Chúng tôi thấy thay đổi ở lần cập nhật hồ sơ tiếp theo của thành viên: biệt danh, ảnh đại diện, biểu ngữ, vai trò, tag... Vì vậy một thành viên đã đeo tag trước khi bạn thiết lập sẽ nhận vai trò ở lần họ sửa hồ sơ tiếp theo.

Vai trò Tag không có tác dụng nếu máy chủ của bạn chưa có tính năng Tag của Discord, hoặc chưa bật nó.

## <BotIcon name="Settings" />Cấu hình Vai trò Tag {#config}

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Tiện ích**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Vai trò Tag**”.
4. Chọn một vai trò có sẵn qua bộ chọn hoặc nhấp vào “**Tạo một cái cho tôi**”: chúng tôi tạo một vai trò `Tag` không có quyền nào.

Để tắt Vai trò Tag, nhấp “**Đặt lại**”. Mỗi thay đổi cấu hình đều được ghi trong nhật ký máy chủ của bạn.

<Settings start="tagrole" />

### Lệnh /tagrole {#command}

<Command name="/tagrole" />

Lệnh mở thẳng màn hình cấu hình Vai trò Tag, không cần qua `/settings`.

### Các vai trò bị từ chối {#refused-roles}

Vai trò Tag được cấp tự động cho bất kỳ thành viên nào: vì vậy chúng tôi từ chối những vai trò có thể gây vấn đề.

- **Một vai trò đã được RaidProtect sử dụng**: vai trò jail, vai trò mute, vai trò xác minh của captcha hoặc vai trò tự động.
- **Một vai trò được quản lý** bởi một ứng dụng hoặc bởi boost máy chủ: Discord cấm cấp nó thủ công. Hãy tạo một vai trò thông thường thay vào đó.
- **Một vai trò nằm trên vai trò của RaidProtect**: hãy kéo vai trò của RaidProtect lên trên trong **Cài đặt máy chủ > Vai trò**.
- **Một vai trò nằm trên vai trò cao nhất của bạn** (trừ với chủ sở hữu máy chủ).
- **Một vai trò có [quyền nhạy cảm](/learn/discord-permissions)**: Quản trị viên, Cấm, Đuổi, Quản lý máy chủ, kênh, tin nhắn, vai trò, webhook, biểu tượng, sự kiện hoặc luồng. Nút “**Gỡ các quyền này**”, bên dưới thông báo lỗi, sẽ gỡ chúng thay bạn.

### Khung cảnh báo {#warnings}

Màn hình cấu hình cảnh báo bạn khi Vai trò Tag không thể hoạt động:

- **Thiếu quyền**: RaidProtect cần quyền “**Quản lý vai trò**”. Một cảnh báo ⚠️ cũng hiển thị bên cạnh “**Vai trò Tag**” trong thẻ Tiện ích của `/settings`.
- **Tag máy chủ chưa được bật**: máy chủ của bạn chưa bật tính năng [Tag máy chủ](https://support.discord.com/hc/vi/articles/31444248479639-S%E1%BB%91-Nh%E1%BA%ADn-Di%E1%BB%87n-M%C3%A1y-Ch%E1%BB%A7), nên Vai trò Tag hiện chưa có tác dụng.

Sau khi sửa, nhấp vào “**Làm mới**” để kiểm tra lại.

### Khi Vai trò Tag bị tạm ngừng {#suspended}

Nếu RaidProtect không còn cấp được vai trò của tag (quyền “**Quản lý vai trò**” bị gỡ, vai trò bị đặt cao hơn vai trò của bot hoặc vừa nhận một quyền kiểm duyệt), Vai trò Tag bị tạm ngừng. Thiết lập được giữ lại, màn hình và nhật ký của bạn cho biết lý do, và nó tự chạy lại khi sự cố được sửa. Nếu vai trò đã bị xóa, hãy chọn vai trò khác.

## <BotIcon name="TrendingUp" />Cấp bậc {#tiers}

Các cấp bậc thưởng cho thành viên đeo tag lâu dài: sau khoảng thời gian đeo tag do bạn chọn, họ nhận thêm các vai trò khác.

Để thiết lập, dùng `/tagrole` (hoặc mở Vai trò Tag trong `/settings`), rồi mở dòng “**Cấp bậc**”.

- **Vai trò của tag**: cấp bậc đầu tiên, được cấp ngay khi thành viên hiển thị tag.
- **Các cấp bậc tiếp theo**: thêm một vai trò trong bộ chọn, rồi chọn thời gian đeo tag của nó bằng “**Sửa các thời gian đeo tag**”. `0` cấp vai trò ngay khi thành viên hiển thị tag. Nếu không, hãy nhập một khoảng thời gian với các đơn vị `m` (phút), `h` (giờ), `d` (ngày), `w` (tuần), `mo` (tháng) hoặc `y` (năm), tối đa 1 năm (ví dụ: `1h`, `7d`, `1mo`). Gỡ một vai trò khỏi bộ chọn để xóa cấp bậc của nó.
- **Cấp bậc cộng dồn hoặc thay thế**: thành viên giữ mọi cấp bậc đã đạt, hoặc chỉ cấp cao nhất. Vai trò của tag được giữ trong cả hai trường hợp.
- **Thời gian ân hạn**: nếu thành viên đeo lại tag trước khi hết thời gian này, họ giữ các vai trò và thâm niên. Nếu không, họ mất mọi vai trò cấp bậc và bắt đầu lại từ đầu. Các lựa chọn: không có, 30 giây, 1, 5, 15 hoặc 30 phút, 1 giờ.
- **Thông báo cấp bậc** <PremiumTag />: một tin nhắn trong kênh bạn chọn, đề cập thành viên khi họ lên một cấp bậc. Tin nhắn tùy chỉnh được bằng các biến như `{user.mention}`, `{role.mention}` hoặc `{duration}`.

| | Miễn phí | <PremiumTag /> |
|---|---|---|
| Cấp bậc, ngoài vai trò của tag | 1 | 4 |
| Thời gian ân hạn | Tối đa 1 phút | Tối đa 1 giờ |
| Thông báo cấp bậc | Không | Có |

Các cấp bậc vượt quá giới hạn miễn phí vẫn được giữ nếu máy chủ mất Premium, nhưng không còn áp dụng cho đến khi Premium quay lại: màn hình báo cấp bậc bị ảnh hưởng.

Một cấp bậc đã xóa vẫn còn trên những thành viên đã có nó: hãy gỡ vai trò từ Discord nếu cần.

Thành viên đã có vai trò của tag vào lúc bạn bật các cấp bậc sẽ nhận **30 ngày thâm niên cho mượn**: họ được coi là đã đeo tag từ 30 ngày trước.

Màn hình cũng báo cho bạn khi một vai trò cấp bậc không cấp được: vai trò đã bị **xóa** trên Discord (hãy xóa cấp bậc đó), vai trò **do một ứng dụng quản lý** hoặc do boost máy chủ, vai trò **nằm trên vai trò của RaidProtect**, hoặc thiếu quyền “**Quản lý vai trò**”.

### Thâm niên của một thành viên {#seniority}

Thâm niên được tính từ lúc RaidProtect thấy thành viên hiển thị tag. Thành viên rời máy chủ sẽ mất thâm niên này.

Nút “**Thâm niên của một thành viên**” chỉnh thâm niên này bằng tay: chọn thành viên và thời gian họ đã hiển thị tag (`0` để họ bắt đầu lại từ bây giờ). Họ nhận các cấp bậc mà thâm niên này đạt tới và mất các cấp còn lại. Thành viên phải đang hiển thị tag máy chủ.

## Câu hỏi thường gặp {#faq}

### Làm sao để cấp vai trò cho thành viên đeo tag của máy chủ Discord?

Dùng `/tagrole`, rồi chọn một vai trò có sẵn hoặc nhấp “**Tạo một cái cho tôi**”. RaidProtect sau đó cấp vai trò này cho mỗi thành viên hiển thị tag máy chủ, và gỡ nó khi họ bỏ tag.

### Chuyện gì xảy ra nếu thành viên gỡ tag?

Họ mất vai trò. Nếu có thời gian ân hạn, họ giữ các vai trò và thâm niên khi đeo lại tag trước khi hết thời gian đó. Nếu không, họ bắt đầu lại từ đầu.

### Vai trò Tag có miễn phí không?

Có, với 1 cấp bậc ngoài vai trò của tag và tối đa 1 phút ân hạn. [Premium](/premium) nâng lên 4 cấp bậc và 1 giờ, và thêm thông báo cấp bậc trong một kênh.

### Vì sao một thành viên có tag mà chưa có vai trò?

Chúng tôi phát hiện tag ở lần cập nhật hồ sơ tiếp theo của thành viên. Chừng nào họ chưa sửa gì (biệt danh, ảnh đại diện, vai trò, tag…), vai trò chưa được cấp. Bộ phận hỗ trợ có thể chạy một lần đồng bộ hoàn chỉnh nếu cần.

### Vì sao vai trò của tôi bị từ chối?

Vai trò Tag không thể là vai trò RaidProtect đang dùng, vai trò do ứng dụng quản lý, vai trò nằm trên RaidProtect hoặc trên bạn, cũng như vai trò có quyền nhạy cảm. Bên dưới thông báo lỗi, nút “**Gỡ các quyền này**” gỡ chúng khỏi vai trò thay bạn: bạn cần quyền **Quản lý vai trò** và một vai trò cao hơn vai trò này, và bạn không thể gỡ một quyền mà chính bạn không có. RaidProtect cũng phải sửa được vai trò đó.

### Các bậc của Vai trò Tag hoạt động thế nào?

Vai trò của tag là bậc đầu tiên. Mỗi vai trò tiếp theo được cấp sau một thời gian đeo tag do bạn chọn, tối đa 1 năm. Nếu một thành viên gỡ tag rồi đeo lại trước khi hết thời gian ân hạn, họ giữ vai trò và thâm niên; nếu không họ bắt đầu lại từ đầu. Máy chủ miễn phí có 1 bậc ngoài vai trò của tag và tối đa 1 phút ân hạn, máy chủ Premium có 4 bậc và 1 giờ. Xem [Các bậc](#tiers).

### Ai có thể cấu hình Vai trò Tag?

Các quản trị viên từ `/settings`, và các thành viên có quyền “Quản lý vai trò” bằng lệnh `/tagrole`.
