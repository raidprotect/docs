---
title: Tài khoản phụ
description: "Tài khoản phụ của RaidProtect liên kết các tài khoản của cùng một người trên máy chủ Discord của bạn: cấm một tài khoản là cấm các tài khoản còn lại, không thể né tránh."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

**Tài khoản phụ** cho phép đội ngũ của bạn khai báo rằng nhiều tài khoản Discord thuộc về cùng một người. Khi đó [hình phạt](./sanctions.mdx) của tài khoản này được mở rộng sang các tài khoản kia: một thành viên bị cấm sẽ không thể quay lại bằng tài khoản thứ hai để né tránh hình phạt.

<ExperimentCard title="Identity Update">

Tài khoản phụ thuộc **Identity Update**, đang trong giai đoạn thử nghiệm và đã có sẵn ở dạng beta.

</ExperimentCard>

## ❓ Cách hoạt động {#working}

- **Một nhóm cho mỗi người**: một nhóm tập hợp các tài khoản mà đội ngũ của bạn coi là cùng một người. Các nhóm là riêng của máy chủ bạn: không có gì được chia sẻ với các máy chủ khác.
- **Hình phạt dùng chung** ([Premium](/vi/premium)): cấm, đuổi, mute, jail và timeout được mở rộng sang các tài khoản khác trong nhóm, theo [chế độ](#modes) bạn chọn cho từng hình phạt. Hình phạt vẫn mang tên tài khoản bị nhắm đến, các tài khoản khác nhận trạng thái của nó. Hình phạt không bao giờ được mở rộng sang các tài khoản kiểm duyệt máy chủ (quản trị viên, quản lý máy chủ, cấm, đuổi hoặc timeout thành viên), chủ sở hữu máy chủ hay bot. Không có Premium, các tài khoản vẫn liên kết và xem được, nhưng không có hình phạt nào được mở rộng: khi đó nhật ký hình phạt nêu các tài khoản khác của thành viên.
- **Gỡ chung**: gỡ hình phạt của một tài khoản bất kỳ sẽ gỡ cho tất cả, dù có hay không có Premium.
- **Tìm kiếm theo nhóm**: [tìm kiếm hình phạt](./sanctions.mdx#search) của một tài khoản cũng hiển thị hình phạt của các tài khoản khác trong nhóm.
- **AutoMod của Discord**: các timeout và mute do AutoMod của Discord áp dụng cũng được mở rộng sang các tài khoản liên kết.
- **Được captcha phát hiện**: [Activity của captcha](./captcha.md#activity-alts) có thể tự liên kết hai tài khoản mà nó chắc chắn là cùng một người, hoặc [cảnh báo đội ngũ của bạn](#alerts) về một liên kết có thể. Nó dựa vào thiết bị, [không bao giờ dựa vào địa chỉ IP](#ip).
- **Nhật ký**: các liên kết, việc gỡ và thay đổi tài khoản chính được ghi lại trong [nhật ký kiểm duyệt](./moderation.mdx#logs). Nhật ký của một hình phạt nêu các tài khoản liên kết kèm tên người dùng của chúng và, ở định dạng embed, có một nút “**Tài khoản liên kết**” mở bảng `/alt` của thành viên bị xử phạt.

**Giới hạn:** không có giới hạn về số tài khoản trong mỗi nhóm lẫn số lượng nhóm. Một hình phạt được mở rộng sang **10 tài khoản liên kết** cùng lúc: các tài khoản tiếp theo bị xử phạt ở tin nhắn kế tiếp hoặc khi họ xuất hiện, và nút bên dưới hình phạt xử phạt họ ngay lập tức.

## 🔗 Liên kết tài khoản với /alt {#alt}

Dùng lệnh: ```/alt [thanhvien] [khac]```

- Không có tùy chọn: hiển thị danh sách các nhóm tài khoản liên kết của máy chủ. Nút “**Liên kết hai tài khoản**” ở đó liên kết hai thành viên của máy chủ, hoặc hai tài khoản vắng mặt bằng ID của họ.
- Với `[thanhvien]`: hiển thị nhóm của tài khoản đó, hoặc riêng tài khoản đó nếu nó chưa liên kết với tài khoản nào khác. Mỗi tài khoản xuất hiện kèm trạng thái (bị cấm khỏi máy chủ, đang trên máy chủ, không trên máy chủ, đang bị cách ly), tài khoản chính ở đầu.
- Với `[thanhvien]` và `[khac]`: liên kết trực tiếp hai tài khoản, được khai báo là cùng một người.

Nếu một trong các tài khoản của nhóm đã bị cấm ([Premium](/vi/premium)), các tài khoản liên kết dùng chung một lệnh cấm: RaidProtect đề xuất bạn “**Cấm cả nhóm**” để cấm luôn các tài khoản khác, “**Gỡ lệnh cấm**” của tài khoản bị cấm cho tất cả, hoặc quyết định “**Để sau**”.

Hãy thay `[thanhvien]` và `[khac]` bằng lượt nhắc đến hoặc [ID](../guides/id.mdx) của các tài khoản mong muốn. Không thể liên kết bot.

Từ bảng điều khiển của một nhóm:

- “**Liên kết thành viên**” thêm một tài khoản vào nhóm: một thành viên của máy chủ, hoặc ID Discord của một tài khoản không có trên máy chủ.
- Mỗi tài khoản có menu “...” riêng: “**Tài khoản chính**” đặt nó làm tài khoản ở lại khi [Mỗi người một tài khoản](#single-account) đang bật, “**Mở /alt của tài khoản này**” hiển thị bảng của nó và “**Gỡ khỏi nhóm**” cắt liên kết. Một tài khoản bị gỡ không còn được coi là cùng một người, nhưng nếu nó đã bị cấm cùng nhóm thì vẫn bị cấm.

Bạn cũng thấy các tài khoản liên kết của một thành viên trong [chế độ xem kiểm duyệt `/modview`](./moderation.mdx#modview), với nút “**Quản lý**”.

:::info
Lệnh `/alt` và các nút của nó yêu cầu quyền **Cấm thành viên**.
:::

## 🛠️ Cấu hình tài khoản phụ {#config}

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Kiểm duyệt**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Tài khoản phụ**”.

<Settings start="alts" />

Màn hình mở đầu bằng thiết lập miễn phí [Mỗi người một tài khoản](#single-account), rồi đến các hình phạt cho tài khoản liên kết, được đánh dấu Premium ở những chỗ cần.

### Hình phạt cho tài khoản liên kết <span className="badge-premium">Premium</span> {#modes}

Với mỗi hình phạt, hãy chọn cách nó được mở rộng sang nhóm:

1. Trên màn hình Tài khoản phụ, nhấp vào “**Chỉnh sửa**” bên cạnh “**Hình phạt cho tài khoản liên kết**”.
2. Trong cửa sổ, chọn một chế độ cho từng hình phạt.

Bộ chọn “**Đặt tất cả thành…**” của màn hình áp dụng cùng một chế độ cho tất cả hình phạt cùng lúc.

<SettingsModal name="altsModes" />

| Chế độ | Hiệu lực | Hình phạt liên quan |
|---|---|---|
| “**Ngay lập tức**” *(mặc định)* | Cấm: tất cả tài khoản liên kết bị cấm ngay, dù có mặt hay không. Đuổi: các tài khoản liên kết đang có trên máy chủ cũng bị đuổi. Mute, jail và timeout: các tài khoản có mặt bị xử phạt ngay, các tài khoản khác khi họ xuất hiện. | Tất cả |
| “**Có mặt thì ngay, còn lại khi xuất hiện**” | Các tài khoản có mặt bị cấm ngay, các tài khoản vắng mặt bị cấm nếu họ tham gia máy chủ trong thời gian bị cấm. | Cấm |
| “**Bẫy**” | Chỉ tài khoản bị nhắm đến bị xử phạt. Một tài khoản khác trong nhóm xuất hiện hoặc viết tin nhắn trong thời gian có hình phạt sẽ bị coi là né tránh và nhận [hình phạt né tránh](#evasion). | Tất cả trừ đuổi |
| “**Tắt**” | Hình phạt chỉ nhắm vào tài khoản được chọn. | Tất cả |

### Hình phạt nhóm {#group-sanction}

Khi một hình phạt lan sang nhiều tài khoản, nó hiện trong lịch sử ([`/sanctions`](./sanctions.mdx#search), `/modview`) như **một hình phạt nhóm duy nhất** (ví dụ “**Cấm cả nhóm**”), liệt kê các tài khoản liên quan (“**Tài khoản**”) kèm trạng thái của từng tài khoản. Mỗi tài khoản vẫn giữ dòng riêng của mình, được đánh dấu “Thuộc hình phạt nhóm”. Hủy, xóa hoặc sửa (lý do, thời lượng) hình phạt nhóm sẽ tác động lên tất cả tài khoản cùng lúc. Một tài khoản chỉ xem được dòng của chính mình trong `/my-sanctions`.

### Hình phạt né tránh {#evasion}

Hình phạt né tránh áp dụng cho một tài khoản liên kết bị bắt ở chế độ “**Bẫy**”: nó xuất hiện trên máy chủ hoặc viết tin nhắn trong thời gian nhóm của nó đang bị xử phạt.

1. Trên màn hình Tài khoản phụ, nhấp vào “**Chỉnh sửa**” bên cạnh “**Hình phạt né tránh**”.
2. Trong cửa sổ, chọn “**Hình phạt**” và, nếu cần, “**Thời lượng**” của nó.

<SettingsModal name="altsEvasion" />

- “**Phần còn lại của hình phạt**” *(mặc định)*: tài khoản dùng chung hình phạt của nhóm cho đến khi kết thúc, không có hình phạt riêng mang tên nó.
- **Một hình phạt** (Cấm, Đuổi, Mute, Jail hoặc Timeout): hình phạt được áp dụng mang tên tài khoản, với thời lượng riêng, và sau đó có hiệu lực cho cả nhóm. Mute hoặc jail sẽ quay lại nếu tài khoản rời máy chủ rồi tham gia lại. Để trống thời lượng cho hình phạt vĩnh viễn (ví dụ: `1h`, `3d`, `2w`).

:::info
Timeout luôn cần một thời lượng, tối đa 28 ngày. Mute và jail cần [vai trò](./sanctions.mdx#config) của chúng đã được cấu hình.
:::

### Mỗi người một tài khoản {#single-account}

Với thiết lập này, miễn phí giống như việc phát hiện bằng captcha, chỉ **tài khoản chính** của mỗi nhóm được hoạt động trên máy chủ. Các tài khoản khác bị **cách ly** bằng [vai trò jail](./sanctions.mdx#jail) (hình phạt “**Cách ly**” trong lịch sử). Chúng tự ra khỏi cách ly nếu trở thành tài khoản chính hoặc bị gỡ khỏi nhóm.

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Kiểm duyệt**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Tài khoản phụ**”.
4. Nhấp vào “**Bật**” bên cạnh “**Mỗi người một tài khoản**”.

:::info
Thiết lập này cần một [vai trò Jail](./sanctions.mdx#jail). Nếu chưa có, một cửa sổ sẽ đề xuất bạn “**Bật và thiết lập jail**”: thiết lập được bật, và các tài khoản phụ bị cách ly ngay khi vai trò tồn tại.
:::

Để đổi tài khoản chính của một nhóm, hãy dùng `/alt` với một trong các tài khoản, rồi bộ chọn “**Chỉnh sửa một tài khoản của nhóm**”.

RaidProtect ghi nhớ một liên kết đến từ đội ngũ của bạn hay từ bot (xem [captcha](./captcha.md#activity-alts)). Xác nhận thủ công một liên kết do bot tạo sẽ biến nó thành liên kết của đội ngũ, và một liên kết do đội ngũ tạo không bao giờ trở lại thành liên kết của bot.

### Cảnh báo tài khoản phụ {#alerts}

Ở captcha, một người mới vào có khả năng liên kết với một thành viên trong máy chủ của bạn sẽ cảnh báo đội ngũ của bạn, và đội ngũ quyết định liên kết hay không. Một liên kết được áp dụng tự động thì không gửi cảnh báo. Khi bạn xử phạt một thành viên mà RaidProtect biết có tài khoản phụ có thể, bạn cũng được báo, trong xác nhận hình phạt hoặc qua cảnh báo “**Tài khoản phụ có thể: … (thành viên bị xử phạt)**”.

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Kiểm duyệt**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Tài khoản phụ**”.
4. Ở dòng “**Cảnh báo tài khoản phụ**”, nhấp vào “**Ngưỡng**” hoặc “**Kênh và vai trò**”. Phần tóm tắt của dòng mô tả từng ngưỡng và nêu tên kênh và vai trò.

**Ngưỡng:**

| Thiết lập | Giá trị | Mặc định |
|---|---|---|
| “**Ngưỡng cảnh báo**” | “**Không bao giờ**” (các nghi ngờ chỉ nằm trong nhật ký của captcha), “**Thấp**”, “**Có thể**” hoặc “**Cao**”: mức tin cậy từ đó đội ngũ được cảnh báo | Có thể |
| “**Ngưỡng tự động liên kết**” | “**Có thể**”, “**Cao**” hoặc “**Không bao giờ tự động**”: mức tin cậy từ đó captcha tự liên kết. Đội ngũ và các nhóm đã hình thành không bao giờ bị liên kết tự động | Cao |

Ngưỡng cảnh báo luôn thấp hơn hẳn ngưỡng tự động liên kết.

**Kênh và vai trò:** chọn “**Kênh cảnh báo**” (tùy chọn: nếu không, dùng kênh [báo cáo](./reports.md), rồi đến nhật ký của captcha, không nhắc ai) và “**Nhắc đến**”: một vai trò, @everyone hoặc @here. Các ô “**Tạo kênh**” và “**Tạo vai trò**” để RaidProtect tạo một kênh #cảnh-báo-tài-khoản-phụ, đóng với @everyone, và một vai trò “Cảnh báo tài khoản phụ”; ô được chọn sẽ thắng kênh hoặc vai trò đã chọn. Vai trò được nhắc ở nghi vấn đầu tiên, rồi cứ sau 5 cảnh báo hoặc mỗi giờ.

Trong một cảnh báo, mỗi tài khoản có thể có một dòng riêng kèm menu “...”: “**Liên kết**” hoặc “**Giữ không liên kết**” cho một nghi ngờ, “**Hủy liên kết**” hoặc “**Giữ liên kết**” cho một liên kết được áp dụng tự động. Một lựa chọn thay menu bằng kết quả và tên người đã quyết định; cảnh báo được xử lý khi mọi dòng của nó đều đã xử lý.

## Câu hỏi thường gặp {#faq}

### Tài khoản phụ có được chia sẻ giữa các máy chủ không?

Không. Các nhóm là riêng của máy chủ bạn và không có gì được chia sẻ với các máy chủ khác.

### RaidProtect có dùng địa chỉ IP để phát hiện tài khoản phụ không? {#ip}

Không. Chúng tôi không bao giờ lấy địa chỉ IP: bot không nhận được nó từ Discord, và [Activity của captcha](./captcha.md#privacy) đi qua proxy của Discord, nơi không chuyển nó đi. Tài khoản phụ được đội ngũ của bạn liên kết bằng `/alt`, hoặc được phát hiện nhờ việc kiểm tra thiết bị, thực hiện khi có sự đồng ý của thành viên. Một liên kết chỉ dựa vào thiết bị không bao giờ được áp dụng tự động: nó được đề xuất cho đội ngũ của bạn. Để tìm hiểu thêm, hãy đọc bài viết của chúng tôi về [captcha và xác minh trên Discord](/vi/learn/captcha-discord#alts).

### Điều gì xảy ra khi tôi bỏ cấm một trong các tài khoản?

Gỡ hình phạt của một tài khoản sẽ gỡ cho tất cả tài khoản trong nhóm.

### Tôi có thể liên kết một tài khoản không có trên máy chủ của mình không?

Có. Trong bảng điều khiển `/alt`, nhấp vào “**Liên kết thành viên**” và nhập ID Discord của tài khoản đó.

### Ai có thể dùng /alt?

Các thành viên có quyền **Cấm thành viên**.
