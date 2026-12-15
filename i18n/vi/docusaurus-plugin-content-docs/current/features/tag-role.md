---
title: Vai trò Tag
description: "Vai trò Tag của RaidProtect tự động cấp một vai trò cho các thành viên đeo tag của máy chủ Discord của bạn, và ghi nhận sự gắn bó của họ."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

<TagRoleConceptMockup />

Vai trò Tag cho phép tự động cấp một vai trò cho các thành viên thêm [tag của máy chủ bạn](https://support.discord.com/hc/vi/articles/31444248479639-S%E1%BB%91-Nh%E1%BA%ADn-Di%E1%BB%87n-M%C3%A1y-Ch%E1%BB%A7) vào hồ sơ Discord của họ. Khi cấp một vai trò cho các thành viên này, bạn ghi nhận sự gắn bó của họ và khuyến khích họ tích cực đại diện cho máy chủ của bạn. Đây là một cách đơn giản nhưng hiệu quả để củng cố bản sắc chung, đồng thời thưởng cho những đại sứ trung thành nhất của cộng đồng bạn.

## ❓ Cách Vai trò Tag hoạt động {#working}

Cách hoạt động rất đơn giản. Ngay khi một thành viên thêm tag của máy chủ vào hồ sơ Discord của họ, RaidProtect tự động cấp cho họ một vai trò cụ thể.
Nếu thành viên gỡ tag, vai trò cũng bị gỡ.

Chúng tôi phát hiện thay đổi ở lần cập nhật hồ sơ tiếp theo của thành viên (biệt danh, ảnh đại diện, biểu ngữ, vai trò, tag…).

:::info
Nếu Tag chưa được bật hoặc máy chủ của bạn chưa có tính năng này, Vai trò Tag sẽ không có tác dụng.
:::

## 🎖️ Cấu hình Vai trò Tag {#config}

Việc cấu hình chỉ mất vài cú nhấp:
1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Tiện ích**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Vai trò Tag**”.
4. Chọn một vai trò có sẵn qua bộ chọn hoặc nhấp vào “**Tạo một cái cho tôi**”: chúng tôi tạo một vai trò `Tag` không có quyền nào.
5. Bạn có thể tắt Vai trò Tag bất cứ lúc nào bằng cách nhấp vào nút “**Đặt lại**”.

Mỗi thay đổi cấu hình của Vai trò Tag được ghi vào nhật ký máy chủ của bạn.

<Settings start="tagrole" />

:::tip
Các thành viên của bạn sẽ có vai trò ở lần chỉnh sửa hồ sơ tiếp theo (Biệt danh, Ảnh đại diện, Biểu ngữ, Vai trò, Tag…).
:::

### Lệnh /tagrole {#command}

Dùng lệnh: ```/tagrole```

Lệnh mở thẳng màn hình cấu hình Vai trò Tag, không cần qua `/settings`. Lệnh này dành riêng cho các thành viên có quyền “**Quản lý vai trò**”.

### Các bậc <span className="badge-premium">Premium</span> {#tiers}

Các bậc được dùng miễn phí với giới hạn thấp hơn; [Premium](/vi/premium) mở rộng chúng (xem [Giới hạn](#tiers-limits)).

Trên màn hình cấu hình (`/tagrole` hoặc `/settings` › **Tiện ích**), dòng “**Các bậc**” cho phép thưởng cho sự gắn bó: thành viên đeo tag càng lâu thì nhận càng nhiều vai trò.

- **Bậc 1**: vai trò của tag. Thời gian đeo của nó chỉnh được bằng “**Sửa thời gian đeo**”, tránh việc một thành viên đeo tag vài giây, nhận vai trò rồi đi.
- **Các bậc tiếp theo**: thêm vai trò vào bộ chọn “**Các bậc tiếp theo**”, rồi chọn thời gian đeo của từng bậc. Gỡ một vai trò khỏi bộ chọn để xóa bậc của nó.
- **Thời gian đeo**: `0` cấp vai trò ngay khi thành viên hiển thị tag. Nếu không, hãy ghi một khoảng thời gian với các đơn vị `m` (phút), `h` (giờ), `d` (ngày), `w` (tuần), `mo` (tháng) hoặc `y` (năm), tối đa 1 năm (ví dụ: `1h`, `7d`, `1mo`).

Khi thành viên gỡ tag, mọi vai trò bậc của họ đều bị gỡ.

#### Thời gian ân hạn {#tiers-grace}

Thời gian ân hạn chừa một khoảng đệm cho thành viên lỡ gỡ tag. Nếu họ đeo lại tag **trước khi hết thời hạn**, họ giữ vai trò và thâm niên của mình. Nếu không, họ mất mọi vai trò bậc và bắt đầu lại từ đầu.

Các lựa chọn: Không có, 30 giây, 1, 5, 15 hoặc 30 phút, 1 giờ.

#### Giới hạn {#tiers-limits}

| | Miễn phí | Premium |
|---|---|---|
| Vai trò bậc (gồm cả vai trò của tag) | 2 | 5 |
| Thời gian ân hạn | Tối đa 1 phút | Tối đa 1 giờ |

Không có Premium, vượt quá giới hạn thì các thiết lập được giữ nguyên nhưng không áp dụng: bậc liên quan được báo trên màn hình và có hiệu lực trở lại với Premium.

#### Thành viên đã đeo tag sẵn {#tiers-backfill}

Một thành viên đã có vai trò của tag vào lúc bạn bật các bậc sẽ nhận **30 ngày thâm niên cho mượn**: họ được coi như đã đeo tag từ 30 ngày trước.

#### Cảnh báo {#tiers-warnings}

Màn hình báo cho bạn khi một vai trò bậc không thể được cấp, và nêu rõ điểm bị chặn:

- vai trò đã bị **xóa** trên Discord (hãy xóa bậc đó);
- vai trò do **một ứng dụng** hoặc boost máy chủ quản lý;
- vai trò **nằm trên vai trò của RaidProtect**;
- RaidProtect thiếu quyền “**Quản lý vai trò**”.

### Các vai trò bị từ chối {#refused-roles}

Vai trò Tag được cấp tự động cho bất kỳ thành viên nào: vì vậy chúng tôi từ chối những vai trò có thể gây vấn đề.

- **Một vai trò đã được RaidProtect sử dụng**: vai trò jail, vai trò mute, vai trò xác minh của captcha hoặc vai trò tự động.
- **Một vai trò được quản lý** bởi một ứng dụng hoặc bởi boost máy chủ: Discord cấm cấp nó thủ công. Hãy tạo một vai trò thông thường thay vào đó.
- **Một vai trò nằm trên vai trò của RaidProtect**: hãy kéo vai trò của RaidProtect lên trên trong **Cài đặt máy chủ > Vai trò**.
- **Một vai trò nằm trên vai trò cao nhất của bạn** (trừ với chủ sở hữu máy chủ).
- **Một vai trò có quyền nhạy cảm**: Quản trị viên, Cấm, Đuổi, Quản lý máy chủ, kênh, tin nhắn, vai trò, webhook, biểu cảm, sự kiện hoặc luồng.

### Khung cảnh báo {#warnings}

Màn hình cấu hình cảnh báo bạn khi Vai trò Tag không thể hoạt động:

- **Thiếu quyền**: RaidProtect cần quyền “**Quản lý vai trò**”. Một cảnh báo ⚠️ cũng hiển thị bên cạnh “**Vai trò Tag**” trong thẻ Tiện ích của `/settings`.
- **Tag máy chủ chưa được bật**: máy chủ của bạn chưa bật tính năng [Tag máy chủ](https://support.discord.com/hc/vi/articles/31444248479639-S%E1%BB%91-Nh%E1%BA%ADn-Di%E1%BB%87n-M%C3%A1y-Ch%E1%BB%A7), nên Vai trò Tag hiện chưa có tác dụng.

Sau khi sửa, nhấp vào “**Làm mới**” để kiểm tra lại.

## 🪜 Cấp bậc {#tiers}

Cấp bậc thưởng cho các thành viên giữ tag của máy chủ: sau một khoảng thời gian đeo tag do bạn chọn, họ nhận thêm các vai trò khác.

Để thiết lập, dùng `/tagrole` (hoặc mở Vai trò Tag trong `/settings`), rồi mở dòng “**Cấp bậc**”.

- **Vai trò của tag**: cấp đầu tiên, được trao ngay khi thành viên hiển thị tag.
- **Các cấp bậc tiếp theo**: thêm một vai trò trong bộ chọn, rồi chọn thời gian đeo tag của nó (`0`, `1h`, `7d`, `1mo`…, tối đa 1 năm). Bỏ một vai trò khỏi bộ chọn để xóa cấp bậc đó.
- **Cấp bậc cộng dồn hoặc thay thế**: thành viên giữ mọi cấp bậc đã đạt được, hoặc chỉ cấp cao nhất. Vai trò của tag vẫn được giữ trong cả hai trường hợp.
- **Thời gian ân hạn**: nếu thành viên đeo lại tag trước khi hết thời hạn này, họ giữ các vai trò và thâm niên. Nếu không, họ mất mọi vai trò cấp bậc và bắt đầu lại từ đầu.
- <span className="badge-premium">Premium</span> **Thông báo cấp bậc**: một tin nhắn trong kênh bạn chọn, nhắc đến thành viên khi họ lên một cấp bậc. Tin nhắn có thể tùy chỉnh bằng các biến như `{user.mention}`, `{role.mention}` hoặc `{duration}`.

| | Miễn phí | Premium |
|---|---|---|
| Cấp bậc, ngoài vai trò của tag | 1 | 4 |
| Thời gian ân hạn | Tối đa 1 phút | Tối đa 1 giờ |
| Thông báo cấp bậc | ❌ | ✅ |

Các cấp bậc vượt giới hạn miễn phí vẫn được giữ nếu máy chủ mất Premium, nhưng chúng không còn được áp dụng cho đến khi Premium quay lại.

### Thâm niên của một thành viên {#seniority}

Thâm niên được tính từ lúc RaidProtect thấy thành viên hiển thị tag. Thành viên rời máy chủ sẽ mất thâm niên này.

Nút “**Thâm niên của một thành viên**” đặt thâm niên này bằng tay: chọn thành viên và khoảng thời gian họ đã hiển thị tag (`0` để họ bắt đầu lại từ bây giờ). Họ nhận các cấp bậc mà thâm niên này đạt được và mất các cấp còn lại. Thành viên phải đang hiển thị tag của máy chủ.

:::info
Nếu RaidProtect không còn cấp được vai trò của tag (bị gỡ quyền “**Quản lý vai trò**”, vai trò nằm trên vai trò của nó hoặc vừa nhận một quyền kiểm duyệt), Vai trò Tag sẽ bị tạm ngưng: thiết lập được giữ lại, màn hình và nhật ký của bạn cho biết lý do, và nó tự hoạt động lại khi vấn đề được khắc phục. Nếu vai trò đã bị xóa, hãy chọn một vai trò khác. Một cấp bậc đã bị xóa vẫn còn trên những thành viên đã có nó: hãy gỡ vai trò từ Discord nếu cần.
:::

## Câu hỏi thường gặp {#faq}

### Vì sao một thành viên có tag mà chưa có vai trò?

Chúng tôi phát hiện tag ở lần cập nhật hồ sơ tiếp theo của thành viên. Chừng nào họ chưa sửa gì (biệt danh, ảnh đại diện, vai trò, tag…), vai trò chưa được cấp. Bộ phận hỗ trợ có thể chạy một lần đồng bộ hoàn chỉnh nếu cần.

### Vì sao vai trò của tôi bị từ chối?

Vai trò Tag không thể là một vai trò đã được RaidProtect sử dụng, một vai trò do ứng dụng quản lý, một vai trò nằm trên RaidProtect hoặc trên bạn, cũng không thể là vai trò có quyền nhạy cảm. Bên dưới lỗi, nút “**Gỡ các quyền này**” gỡ chúng khỏi vai trò thay bạn: cần quyền **Quản lý vai trò** và một vai trò cao hơn vai trò này, và bạn không thể gỡ một quyền mà chính bạn không có. RaidProtect cũng phải có thể sửa vai trò đó.

### Các bậc của Vai trò Tag hoạt động thế nào?

Vai trò của tag là bậc đầu tiên. Mỗi vai trò tiếp theo được cấp sau một thời gian đeo tag do bạn chọn, tối đa 1 năm. Nếu một thành viên gỡ tag rồi đeo lại trước khi hết thời gian ân hạn, họ giữ vai trò và thâm niên; nếu không họ bắt đầu lại từ đầu. Máy chủ miễn phí có 2 vai trò bậc và tối đa 1 phút ân hạn, máy chủ Premium có 5 vai trò và 1 giờ. Xem [Các bậc](#tiers).

### Ai có thể cấu hình Vai trò Tag?

Các quản trị viên từ `/settings`, và các thành viên có quyền “Quản lý vai trò” bằng lệnh `/tagrole`.
