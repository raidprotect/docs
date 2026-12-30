---
title: "AutoMod Discord: chặn liên kết, từ cấm và hình ảnh"
heading: "AutoMod: lọc liên kết, từ ngữ và hình ảnh"
sidebar_label: Automod
description: "Chặn liên kết, từ cấm, lời mời và hình ảnh lừa đảo trên máy chủ Discord của bạn, với AutoMod được thiết lập ngay từ RaidProtect."
keywords: ["chửi bậy", "từ tục", "từ cấm", "bộ lọc", "chặn từ", "chặn link", "quảng cáo", "link mời Discord", "chống link"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Một [liên kết lừa đảo](/learn/discord-scams), một lời xúc phạm hay lời mời sang máy chủ khác có thể được đăng vào bất kỳ giờ nào, kể cả khi không có kiểm duyệt viên nào online. **Automod** của RaidProtect tự động gỡ những nội dung này, bằng các bộ lọc riêng của nó và các bộ lọc của **AutoMod Discord**, gộp trên cùng một màn hình. Mỗi bộ lọc có hình phạt riêng cho tác giả tin nhắn.

<InBrief>

- <BotIcon name="Filter" />**Công dụng:** chặn các liên kết, tệp, từ, lời mời và biệt danh mà bạn không muốn.
- <BotIcon name="ScamLens" />**Mặc định:** bộ lọc [Hình ảnh](#images) đang bật. Bạn bật các bộ lọc khác tùy nhu cầu.
- <BotIcon name="Settings" />**Thiết lập tại:** <SettingsPath to={['Bảo vệ', 'Automod']} />

</InBrief>

## <BotIcon name="Filter" />Automod hoạt động như thế nào? {#working}

Có hai công cụ gần như trùng tên:

- **AutoMod của Discord** được tích hợp sẵn trong Discord. Nó chặn tin nhắn **trước khi gửi**: không ai nhìn thấy. RaidProtect tạo và chỉnh các quy tắc của nó giúp bạn.
- **Automod của RaidProtect** là màn hình gộp mọi bộ lọc. Với những bộ lọc Discord không có, RaidProtect đọc tin nhắn rồi xóa nó **ngay sau khi gửi**.

Dưới đây là các bộ lọc, theo thứ tự màn hình hiển thị:

| Bộ lọc | Nhắm đến | Ai áp dụng |
| --- | --- | --- |
| [Hình ảnh](#images) | Các hình ảnh lừa đảo đã biết | RaidProtect |
| [Tệp](#files) | Các phần mở rộng bị từ chối, như `.exe` | RaidProtect |
| [Liên kết](#links) | Mọi liên kết, hoặc chỉ liên kết nguy hiểm | Discord để chặn, RaidProtect để phân tích |
| [Tin nhắn](#rules) | Từ, regex và các quy tắc dựng sẵn | Discord, và RaidProtect với <PremiumTag /> |
| [Máy chủ khác](#servers) | Lời mời, tin nhắn được chuyển tiếp và tag máy chủ | RaidProtect, hoặc Discord nếu từ chối tất cả lời mời |
| [Hồ sơ thành viên](#profile) | Các biệt danh có vấn đề | Discord, và RaidProtect với <PremiumTag /> |
| [Bộ lọc của Discord](#discord) | Spam, spam nhắc tên và các từ bị gắn cờ | Discord |

## <BotIcon name="Settings" />Thiết lập Automod {#config}

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Bảo vệ**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Automod**”.
4. Nhấp vào “**Cấu hình**” bên cạnh bộ lọc cần chỉnh.

<Settings start="automod" />

Khi một bộ lọc đang tắt, cuối màn hình của nó có nhắc: “**Bộ lọc đang tắt**: các quy tắc ở trên không được áp dụng”, kèm nút “**Bật**”. Nếu bạn rời màn hình của một bộ lọc đã chỉnh sửa mà chưa bật nó, RaidProtect đề nghị bật trước khi bạn đi (“**Giữ nguyên trạng thái tắt**” được chọn sẵn).

## <BotIcon name="ScamLens" />Hình ảnh lừa đảo {#images}

Bộ lọc **Hình ảnh** **bật sẵn theo mặc định**, không cần thiết lập gì.

<FeatureCard icon="ScamLens" to="/docs/features/scam-images">

ScamLens xóa các hình ảnh lừa đảo đã biết (lừa đảo tiền mã hóa, giveaway giả, quảng cáo sòng bạc giả) và xử phạt tác giả. Tìm hiểu cách hoạt động, cách chọn hình phạt và danh mục hình ảnh.

</FeatureCard>

## <BotIcon name="Rules" />Phần mở rộng tệp {#files}

Bộ lọc **Phần mở rộng tệp** xóa các tệp có phần mở rộng bị từ chối. Bạn có thể chặn một số phần mở rộng (danh sách chặn) hoặc chỉ cho phép một số (danh sách cho phép), trên toàn máy chủ hoặc theo từng kênh.

- Đội ngũ của bạn (quyền **Quản lý máy chủ** hoặc **Quản lý tin nhắn**) không bao giờ bị nhắm tới.
- Các tệp trong tin nhắn được chuyển tiếp cũng được tính.
- Một luồng theo quy tắc của kênh chứa nó.

### Cấu hình {#files-config}

<SettingsPath to={['Bảo vệ', 'Automod', 'Tệp']} />

1. Bật bộ lọc bằng công tắc ở góc trên bên phải.
2. Trong “**Toàn bộ máy chủ**”, chọn một chế độ: “**Tắt**”, “**Danh sách chặn**” hoặc “**Danh sách cho phép**”.
3. Chọn các **nhóm**: Tệp thực thi, Hình ảnh, Video, Âm thanh, Tệp nén, Tài liệu.
4. Nếu cần, nhập thêm các phần mở rộng khác, cách nhau bằng dấu phẩy, ví dụ `exe, msi`. Dấu chấm là tùy chọn.

Mỗi quy tắc nhận tối đa 50 phần mở rộng tự nhập, ngoài các nhóm.

<Settings start="files" />

:::warning
Một danh sách cho phép không có phần mở rộng nào sẽ không chấp nhận tệp nào: mọi tệp được gửi đều bị xóa.
:::

### Quy tắc theo kênh và theo danh mục {#files-channels}

Bộ chọn “**Thêm, sửa hoặc gỡ kênh**” dùng cho mọi thao tác:

- **Thêm quy tắc**: chọn “**Thêm kênh**”, rồi chọn một kênh, một luồng hoặc một danh mục. Quy tắc của danh mục áp dụng cho mọi kênh trong đó.
- **Sửa quy tắc**: chọn một kênh đã được thiết lập.
- **Gỡ quy tắc**: chọn chế độ “**Xóa**”.

Các quy tắc cộng dồn: một phần mở rộng không được quy tắc nào nhắc đến sẽ qua mọi quy tắc. Nếu nhiều quy tắc cùng nhắc đến một phần mở rộng, quy tắc **cụ thể nhất** quyết định: kênh, rồi danh mục, rồi máy chủ. Ví dụ, một tệp `.exe` được cho phép trong một kênh vẫn qua dù danh sách chặn của máy chủ có nó.

| | Miễn phí | <PremiumTag /> |
|---|---|---|
| **Quy tắc theo kênh** | 1 (kênh đầu tiên được thiết lập) | 20 kênh hoặc danh mục |
| **Quy tắc danh mục** | Không | Có |

Không có Premium, các quy tắc vượt mức vẫn được giữ lại nhưng không hoạt động.

### Tệp bị hỏng {#files-disguised}

Một tệp bị đổi tên để giả làm hình ảnh hoặc video (một tệp `.exe` đổi thành `.png`) sẽ bị nhận ra: Discord không đọc được nó như một hình ảnh thật.

Danh sách cho phép luôn từ chối nó. Tùy chọn “**Luôn từ chối tệp bị hỏng**” còn xóa nó trong mọi kênh, kể cả khi không có danh sách cho phép.

### Hình phạt {#files-sanction}

Mỗi tệp bị từ chối đều bị xóa cùng tin nhắn của nó. Trong “**Hình phạt cho tin nhắn bị xóa**”, hãy chọn thêm một hình phạt cho tác giả, hoặc “**Chỉ xóa tin nhắn**”. Hình phạt được áp dụng tối đa một lần mỗi phút cho mỗi thành viên.

Mỗi tin nhắn bị xóa được ghi vào [nhật ký kiểm duyệt](./moderation.mdx#logs), kèm tệp, kênh và phần mở rộng liên quan. Các hình phạt xuất hiện trong [lịch sử hình phạt](./sanctions.mdx) với lý do “Tệp có phần mở rộng bị từ chối”.

### Ngoại lệ {#files-ignored}

Ở cuối màn hình, nhấp vào “**Chỉnh sửa**” bên cạnh “**Ngoại lệ**” để chọn các vai trò và thành viên có tệp luôn được qua, tối đa 25 cho mỗi bộ chọn. Với một kênh, hãy đặt cho nó [quy tắc riêng](#files-channels).

## <BotIcon name="Search" />Liên kết {#links}

Màn hình **Liên kết** gộp mọi thứ liên quan đến các liên kết được đăng trong tin nhắn. Có hai cách:

- **[Chặn liên kết](#links-block)**: mọi liên kết đều bị từ chối, trừ những liên kết bạn cho phép.
- **[Phân tích liên kết](#links-scan)**: các liên kết được qua, và RaidProtect chỉ xóa những liên kết có vấn đề.

Bạn có thể bật cả hai: phần phân tích sẽ kiểm tra những gì phần chặn cho qua (vai trò và kênh được miễn, tên miền được phép). Chỉ có một danh sách [tên miền được phép](#links-domains) dùng cho cả hai.

<SettingsPath to={['Bảo vệ', 'Automod', 'Liên kết']} />

<Settings start="links" />

### Chặn liên kết {#links-block}

Discord từ chối mọi tin nhắn có liên kết, trước khi gửi, trừ các liên kết đến [tên miền được phép](#links-domains) và [trang GIF](#links-gifs) của bạn.

Đây là [quy tắc dựng sẵn](#rules-catalog) “**Liên kết**” của Tin nhắn: nó có cùng các thiết lập (ngoại lệ, thông báo cho tác giả, hình phạt) và được gửi sang Discord khi bạn nhấp “**Lưu**”.

#### GIF {#links-gifs}

GIF chọn trong Discord thực chất là một liên kết. Vì vậy quy tắc này cho qua **Tenor**, **Klipy**, **Giphy** và **Imgur**. Để chặn một trong các trang này, hãy bỏ chọn nó trong “**Trang GIF và hình ảnh được phép**”, rồi lưu.

### Phân tích liên kết {#links-scan}

RaidProtect lần theo từng liên kết được đăng đến tận đích, kể cả liên kết rút gọn hoặc viết không có `https://`, rồi đối chiếu với các danh sách trang độc hại. Tin nhắn được chỉnh sửa cũng được kiểm tra. Phần phân tích tắt theo mặc định.

<SettingsPath to={['Bảo vệ', 'Automod', 'Liên kết', 'Phân tích liên kết']} />

1. Bật phần phân tích bằng công tắc ở góc trên bên phải.
2. Trong “**Liên kết bị xóa**”, chọn những gì RaidProtect sẽ xóa.
3. Trong “**Hành động**”, chọn điều xảy ra tiếp theo.

<Settings start="linkScan" />

| Loại liên kết | Nội dung | Ban đầu |
| --- | --- | --- |
| **Liên kết nguy hiểm** | Phishing, lừa đảo, virus, hoặc IP logger, công cụ ghi lại địa chỉ IP của thành viên. | Bị xóa |
| **Liên kết đáng ngờ** | Giả mạo một trang quen thuộc hoặc chuyển hướng bất thường. Chưa có bằng chứng: trang đó có thể vẫn trung thực. | Được báo cáo |
| **Trang web người lớn** | Khiêu dâm và gợi dục. | Được qua |
| **Trang web gây sốc (máu me)** | Bạo lực có thật, thương tích. | Được qua |
| **Cờ bạc** <PremiumTag /> | Sòng bạc và cá cược trực tuyến. | Được qua |
| **Trang hẹn hò** <PremiumTag /> | Tinder, Badoo, Meetic và các trang hẹn hò khác. | Được qua |
| **Vi phạm bản quyền** <PremiumTag /> | Phim, series, game và phần mềm bị chia sẻ trái phép. | Được qua |
| **Liên kết rút gọn và chuyển hướng** <PremiumTag /> | bit.ly và các trang tương tự, hoặc liên kết dẫn đến một trang khác. | Được qua |

- Một liên kết nguy hiểm hoặc đáng ngờ mà bạn **bỏ chọn** vẫn được báo cho đội ngũ của bạn.
- Các trang người lớn và trang gây sốc vẫn được phép trong **kênh 18+**.
- Một **liên kết rút gọn** luôn được lần theo: nếu dẫn đến một trang nguy hiểm, nó bị xử lý như liên kết nguy hiểm, không cần Premium.

### Hành động {#links-action}

Hành động áp dụng cho mọi liên kết đã chọn:

- “**Chỉ xóa tin nhắn**”: tin nhắn biến mất, không có hình phạt.
- “**Xóa và gửi cảnh báo**”: tin nhắn biến mất, và đội ngũ của bạn chọn hình phạt từ [cảnh báo](#links-alerts).
- **Một hình phạt**: tin nhắn biến mất và tác giả bị xử phạt tự động, với thời lượng bạn chọn. Một thành viên nhận tối đa một hình phạt mỗi phút.

Tác giả của tin nhắn bị xóa được thông báo trong kênh bằng một tin nhắn ngắn, tự xóa sau 8 giây. Bạn có thể tắt thông báo này trong “**Cảnh báo**”.

### Cảnh báo {#links-alerts}

Mỗi cảnh báo là một [báo cáo](./reports.md): nó hiển thị liên kết, địa chỉ mà liên kết dẫn đến và lý do. Đội ngũ của bạn nhận xử lý, rồi có thể:

- chọn một hình phạt;
- xóa tin nhắn bằng “**Xóa tin nhắn**” (quyền **Quản lý tin nhắn**);
- cho phép trang đó trong tương lai bằng “**Cho phép tên miền này**” (quyền **Quản lý máy chủ**).

Các cảnh báo đến [kênh báo cáo](./reports.md#config-channel) của bạn, hoặc nhật ký kiểm duyệt nếu bạn không có kênh đó. Nhấp vào “**Chỉnh sửa**” bên cạnh “**Cảnh báo**” để chọn kênh khác, vai trò cần mention, hoặc không mention ai. Mention được gửi tối đa 5 phút một lần.

### Tên miền được phép {#links-domains}

Cùng một danh sách dùng cho phần chặn và phần phân tích, bao gồm cả tên miền phụ. Viết tên miền dạng `vidu.com`, mỗi dòng một tên hoặc cách nhau bằng dấu phẩy. Mỗi thay đổi có hiệu lực ngay.

Phần phân tích không bao giờ xóa một tên miền được phép, nhưng vẫn để mắt đến nó:

- nếu nó nằm trong một danh sách trang độc hại, bạn nhận được cảnh báo;
- nếu nó chuyển hướng sang một trang khác, đích đến sẽ được kiểm tra.

**Giới hạn:** 25 tên miền, 100 với <PremiumTag />.

### Lời mời {#links-invites}

Lời mời Discord được thiết lập trong [Máy chủ khác](#servers), và màn hình Liên kết nhắc lại điều xảy ra với chúng. Khi “**Chặn liên kết**” đang bật:

- nếu Máy chủ khác phân loại chúng bằng một danh sách, phần chặn cho chúng qua và các danh sách của bạn quyết định;
- nếu không, chúng bị chặn như các liên kết khác.

Tùy chọn “**Chặn cả lời mời**”, trong quy tắc Liên kết, từ chối tất cả lời mời, kể cả những lời mời mà danh sách của bạn chấp nhận.

### Thử một liên kết {#links-test}

Ở cuối màn hình phân tích, nhấp “**Thử một liên kết**” và dán địa chỉ: RaidProtect lần theo nó và cho bạn biết sẽ xử lý ra sao, mà không xóa gì cả.

### Ngoại lệ {#links-ignored}

Theo mặc định, phần phân tích không kiểm tra đội ngũ của bạn (quyền **Quản lý máy chủ** hoặc **Quản lý tin nhắn**) cũng như các bot. Trong “**Ngoại lệ**”, bạn có thể:

- đưa họ vào kiểm tra, trừ chủ máy chủ;
- chọn các kênh, vai trò và thành viên mà liên kết luôn được qua.

Một bot không bao giờ bị xử phạt, chỉ tin nhắn của nó bị xóa.

### Cài đặt nâng cao <span className="badge-premium">Premium</span> {#links-advanced}

Với <PremiumTag />, mỗi loại liên kết có hành động riêng: báo cáo, xóa, xóa và cảnh báo, hoặc xóa và xử phạt. Bạn cũng chọn các chủ đề được phép trong kênh 18+.

## <BotIcon name="Custom" />Tin nhắn {#rules}

Các quy tắc **Tin nhắn** chặn từ, regex (mẫu văn bản) hoặc các [quy tắc dựng sẵn](#rules-catalog) của RaidProtect. Giống [Bộ lọc của Discord](#discord), chúng đi qua AutoMod của Discord: tin nhắn bị chặn trước khi được gửi.

Discord chỉ chấp nhận **6 quy tắc từ khóa mỗi máy chủ**. RaidProtect gom mọi quy tắc của bạn vào đó, tối đa **25 quy tắc**. “**Chỗ trống tại Discord**” cho biết đã dùng bao nhiêu trong 6, kể cả những chỗ do quản trị viên hoặc bot khác dùng. Với <PremiumTag />, RaidProtect [tự áp dụng](#rules-raidprotect) những quy tắc không vừa.

<SettingsPath to={['Bảo vệ', 'Automod', 'Tin nhắn']} />

<Settings start="contentRules" />

### Thêm một quy tắc {#rules-add}

Chọn loại quy tắc trong menu “**Thêm một quy tắc…**”:

| Loại | Quy tắc chặn gì |
| --- | --- |
| **Danh sách từ** | Các tin nhắn chứa một trong các từ hoặc cụm từ, mỗi dòng một mục. |
| **Regex** | Các tin nhắn mà một trong các regex tìm thấy một đoạn khớp, mỗi dòng một regex. Dành cho người đã quen: một regex viết sai sẽ chặn cả tin nhắn bình thường. |
| **Lượt nhắc** | Các lượt nhắc thành viên và vai trò được viết trong tin nhắn: tất cả trừ những lượt đã chọn, hoặc chỉ những lượt đã chọn. |
| **Quy tắc dựng sẵn** | Xem [Quy tắc dựng sẵn](#rules-catalog). |

- **Ký tự đại diện:** `từ*` chặn mọi thứ bắt đầu bằng “từ”, `*từ*` chặn mọi thứ có chứa nó.
- **Từ và regex cùng lúc:** một quy tắc từ cũng có thể nhận regex, và ngược lại. Màn hình của nó có một dòng “**Từ bị chặn**” và một dòng “**Regex**”, và nó chặn tin nhắn ngay khi một trong hai tìm thấy gì đó.
- **Lượt nhắc:** lượt ping khi trả lời luôn được qua, còn `@everyone` và `@here` không thuộc quy tắc này.
- **Ví dụ:** nên có một tin nhắn cần chặn, để phục vụ [kiểm tra](#rules-checks).

Quá 25 quy tắc tin nhắn, hãy xóa một quy tắc để thêm quy tắc khác.

<details>
<summary>Giới hạn của quy tắc và cú pháp regex</summary>

| Mục | Giới hạn |
| --- | --- |
| **Từ bị chặn** | 1.000 mỗi quy tắc, mỗi từ tối đa 60 ký tự |
| **Regex** | 10 mỗi quy tắc, mỗi regex tối đa 260 ký tự |
| **Thành viên và vai trò của quy tắc Lượt nhắc** | 25 thành viên và 25 vai trò |
| **Từ được phép** | 100 mỗi quy tắc, mỗi từ tối đa 60 ký tự |
| **Ngoại lệ** | 25 vai trò và 25 kênh hoặc danh mục |
| **Ví dụ** | 10 tin nhắn cần chặn và 10 tin nhắn cần cho qua |

Regex được viết theo phương ngữ của Discord (Rust): không có assertion nhìn trước hoặc nhìn sau, không có tham chiếu ngược. Hãy thử trước trên [regex101](https://regex101.com/?flavor=rust). Một regex mà Discord sẽ từ chối được báo trước khi lưu, kèm đoạn gây lỗi.

</details>

### Quy tắc dựng sẵn {#rules-catalog}

RaidProtect viết và duy trì các quy tắc này cho bạn:

| Quy tắc | Nó chặn gì |
| --- | --- |
| **Emoji gốc** | Emoji Unicode (😀, 🎉…), kể cả cờ. Emoji tùy chỉnh của máy chủ được cho qua, cũng như những emoji bạn thêm vào “**Emoji được phép**”. |
| **Bảng chữ cái được phép** | Tin nhắn viết bằng bảng chữ cái khác với những bảng đã chọn (Latinh, Kirin, Hy Lạp, Do Thái, Ả Rập, Hàn, Nhật, Trung, Thái, Ấn Độ). Chữ số, dấu câu và emoji luôn được cho qua. |
| **Zalgo** | Văn bản bị chồng chất dấu, tràn sang các tin nhắn bên cạnh. |
| **Ký tự vô hình** | Các khoảng trắng vô hình dùng để lách bộ lọc hoặc gửi tin nhắn trống. |
| **Liên kết** | Các tin nhắn chứa một liên kết, kể cả liên kết ẩn và liên kết viết không có `https://` đến các đuôi tên miền hay bị lừa đảo dùng nhất (`.top`, `.cfd`, `.sbs`, `.xin`…). |
| **Lời mời** | Mọi lời mời Discord, trừ địa chỉ tùy chỉnh của máy chủ bạn. |
| **Định dạng** | Các kiểu định dạng đã chọn: tiêu đề lớn, chữ nhỏ, trích dẫn, danh sách, khối mã, spoiler, liên kết ẩn. |

Hai trong số các quy tắc này cũng bật được ở nơi khác trong Automod:

- **Liên kết**, từ màn hình [Liên kết](#links-block). Nó theo các [tên miền được phép](#links-domains) của bạn và cho [GIF](#links-gifs) qua, trừ khi bạn bỏ chọn trang của chúng.
- **Lời mời**, với chế độ “**Từ chối tất cả**” của [Máy chủ khác](#servers-working).

Khi một quy tắc có phiên bản mới, dòng “**Phiên bản**” của nó sẽ cho biết. Nếu không có Premium, nhấp “**Cập nhật**”. Với <PremiumTag />, quy tắc tự lên phiên bản mới nhất.

### Cài đặt của một quy tắc {#rules-settings}

Nhấp vào một quy tắc trong “**Chỉnh sửa một quy tắc…**” để thiết lập:

| Thiết lập | Tác dụng |
| --- | --- |
| “**Từ được phép & Ngoại lệ**” | Các từ, vai trò và kênh mà quy tắc cho qua. |
| “**Tên, thông báo và lý do**” | Tên của quy tắc, thông báo hiển thị cho tác giả tin nhắn bị chặn thay cho thông báo của Discord, và lý do kèm theo các hình phạt. |
| “**Hình phạt**” | Hình phạt của RaidProtect được áp dụng khi quy tắc chặn một tin nhắn. Một quy tắc mới bắt đầu bằng timeout 10 phút. “**Không có, chỉ chặn tin nhắn**” thì không xử phạt. |
| “**Ví dụ**” | Các tin nhắn mà quy tắc phải chặn, và những tin nhắn gần giống mà nó phải cho qua. Khi một tin nhắn cần cho qua bị chặn, màn hình nêu từ hoặc regex gây ra. |

- **Từ được phép:** chúng không bao giờ kích hoạt quy tắc, kể cả khi chứa một từ bị chặn. Ký tự đại diện `*` được chấp nhận. Các quy tắc Zalgo, Ký tự vô hình và Định dạng không có phần này.
- **Ngoại lệ:** chọn các vai trò và các kênh hoặc danh mục, tối đa 25 mỗi loại. Một danh mục bao gồm mọi kênh của nó. Không thể miễn trừ riêng một thành viên. Discord chấp nhận 20 vai trò mỗi quy tắc: vượt mức đó, quy tắc phải được [RaidProtect áp dụng](#rules-raidprotect).
- **Thông báo riêng của một quy tắc:** nó tốn một trong 6 quy tắc của Discord, chỉ dùng chung với các quy tắc có cùng thông báo.
- **Nhiều quy tắc cho cùng một tin nhắn:** hình phạt nặng nhất được áp dụng.

### Biết quy tắc được áp dụng ở đâu {#rules-placement}

Bên dưới mô tả của quy tắc có một dòng cho biết:

- “**Discord, quy tắc “Tin nhắn”**”: Discord áp dụng nó.
- “**RaidProtect**”: RaidProtect áp dụng nó, với <PremiumTag />.
- “**Không được áp dụng**”, kèm lý do: 6 quy tắc của Discord đã đầy, quá nhiều ngoại lệ, hoặc một mẫu mà Discord không đọc được.

Khi 6 quy tắc của Discord đã đầy, các chỗ trống thuộc về những quy tắc cũ nhất. Nếu không có Premium, danh sách sẽ báo: hãy tắt một quy tắc có thể chờ, và chỗ của nó chuyển cho quy tắc kế tiếp khi lưu.

### Quy tắc do RaidProtect áp dụng <span className="badge-premium">Premium</span> {#rules-raidprotect}

<PremiumCard only compact>

Một quy tắc không vừa với Discord sẽ do RaidProtect áp dụng, với cùng các từ, cùng ngoại lệ và cùng hình phạt. Điều này xảy ra khi:

- 6 quy tắc từ của Discord đã đầy;
- quy tắc miễn trừ hơn 20 vai trò;
- Discord không đọc được mẫu của nó;
- một [quy tắc hồ sơ](#profile-raidprotect) có ngoại lệ riêng, hoặc quy tắc hồ sơ của máy chủ thuộc về một quản trị viên hay một bot khác.

Discord chặn tin nhắn trước khi được gửi. Còn RaidProtect xóa tin nhắn ngay sau đó, và kiểm tra cả những tin nhắn được chỉnh sửa. Các thành viên có quyền **Quản trị viên** hoặc **Quản lý máy chủ** không bao giờ bị nhắm tới, giống như ở Discord.

“**Ngân sách thực thi**”, ở đầu danh sách, cho biết phần đã được các quy tắc này sử dụng. Một quy tắc làm vượt mức sẽ bị từ chối: hãy làm nó nhẹ hơn, hoặc tắt một quy tắc khác. Nếu một quy tắc trở nên quá nặng để kiểm tra, RaidProtect sẽ ngắt nó và màn hình của nó cho biết: hãy sửa mẫu của nó để chạy lại.

Nếu máy chủ mất Premium, các quy tắc này được giữ lại nhưng không còn được áp dụng.

</PremiumCard>

### Kiểm tra trước khi lưu {#rules-checks}

Trước khi lưu, RaidProtect thử từng quy tắc:

- **Trên các ví dụ của bạn**, mỗi lần chỉnh sửa: nó phải chặn các tin nhắn cần chặn và cho qua các tin nhắn còn lại.
- **Trên các tin nhắn và biệt danh thông thường**, bằng nhiều ngôn ngữ. Nếu nó chặn một phần đáng kể, RaidProtect cảnh báo bạn kèm ví dụ, và từ chối lưu khi vượt một ngưỡng.
- **So với các quy tắc khác**: một quy tắc sẽ chặn mọi tin nhắn, hoặc đã tồn tại ở dạng trùng lặp, sẽ bị từ chối.

Một quy tắc cần sửa sẽ chặn việc lưu: màn hình cho biết quy tắc nào và vì sao.

### Lưu {#rules-save}

Các thay đổi của bạn được giữ ở trạng thái chờ cho đến khi bạn nhấp “**Lưu**”: lúc đó chúng được gửi sang Discord một lần. “**Hủy các thay đổi**” quay về phiên bản đã lưu gần nhất. Màn hình Automod nhắc các thay đổi chưa lưu, kèm người đã thực hiện.

:::warning
RaidProtect cần quyền **Quản lý máy chủ** để tạo các quy tắc AutoMod của mình, và quyền **Loại trừ tạm thời thành viên** để áp dụng timeout.
:::

### Quy tắc của quản trị viên khác {#rules-adopt}

RaidProtect không sửa các quy tắc từ khóa do một quản trị viên hoặc một bot khác tạo. Chúng được liệt kê trong “**Quy tắc của quản trị viên khác**”.

Chọn một quy tắc trong “**Tiếp nhận một quy tắc…**” để quản lý nó từ RaidProtect: nó trở thành một quy tắc duy nhất, với các từ, regex, ngoại lệ và thông báo của nó, và bản gốc bị xóa sau khi các quy tắc của RaidProtect được tạo.

Nếu một quy tắc được tiếp nhận không tìm được chỗ trống tại Discord, màn hình cho biết bản gốc sẽ bị xóa mà không có gì thay thế: hãy dọn chỗ cho nó, hoặc gỡ nó để giữ bản gốc.

## <BotIcon name="Invite" />Máy chủ khác {#servers}

Bộ lọc **Máy chủ khác** kiểm soát những gì dẫn đến các máy chủ Discord khác: **lời mời**, **tin nhắn được chuyển tiếp**, **liên kết kênh** và **liên kết sự kiện**, cũng như **tag máy chủ** mà các thành viên của bạn hiển thị. Nó chặn quảng cáo bừa bãi và các máy chủ đối thủ hoặc độc hại, mà không động đến các đối tác của bạn.

### Cách hoạt động {#servers-working}

Ba hành vi được thiết lập riêng:

| Hành vi | Điều xảy ra nếu bị từ chối |
|---|---|
| **Lời mời** | Tin nhắn chứa lời mời bị xóa. |
| **Tin chuyển tiếp hoặc liên kết kênh** | Tin nhắn được chuyển tiếp từ máy chủ đó, hoặc chứa liên kết đến một trong các kênh hoặc sự kiện của nó, bị xóa. |
| **Tag máy chủ được hiển thị** | Thành viên bị **cách ly** bằng [vai trò Jail](./sanctions.mdx#jail). Việc cách ly được gỡ ngay khi họ bỏ tag. |

Mỗi hành vi theo một trong các chế độ sau:

| Chế độ | Tác dụng |
|---|---|
| “**Tắt**” | Không lọc gì cả. |
| “**Danh sách chặn**” | Các máy chủ trong danh sách bị từ chối, các máy chủ khác được qua. |
| “**Danh sách cho phép**” | Chỉ các máy chủ trong danh sách được qua, mọi máy chủ khác bị từ chối. |
| “**Từ chối tất cả**”, chỉ cho lời mời | Discord từ chối mọi lời mời trước khi gửi, bất kể các danh sách của bạn. Đây là [quy tắc dựng sẵn](#rules-catalog) “**Lời mời**”. |

**Những gì được đọc.** Các liên kết mời `ptb.` và `canary.` cũng được tính. Lời mời giấu trong embed, thành phần hoặc tin nhắn được chuyển tiếp đều được đọc, cũng như các tin nhắn chỉnh sửa về sau.

**Những gì luôn được qua.** Máy chủ của bạn, qua bất kỳ lời mời nào của nó, cùng lời mời và tag của các máy chủ RaidProtect. Đội ngũ của bạn (quyền **Quản lý máy chủ** hoặc **Quản lý tin nhắn**) không bao giờ bị nhắm tới.

### Cấu hình {#servers-config}

<SettingsPath to={['Bảo vệ', 'Automod', 'Máy chủ khác']} />

Bật bộ lọc bằng công tắc ở góc trên bên phải, rồi chọn một chế độ cho mỗi hành vi.

<Settings start="serverRefs" />

:::tip
Để chỉ cho phép lời mời của các đối tác, hãy đặt “**Lời mời**” ở “**Danh sách cho phép**” và thêm các đối tác của bạn vào danh sách cho phép. Một danh sách cho phép trống sẽ từ chối mọi lời mời đến các máy chủ khác.
:::

### Danh sách máy chủ {#servers-lists}

<SettingsPath to={['Bảo vệ', 'Automod', 'Máy chủ khác', 'Danh sách']} />

Màn hình này gộp, từ trên xuống dưới, danh sách chặn cùng hai [công tắc](#servers-switches) của nó, danh sách cho phép cùng hai công tắc của nó, rồi [lời mời kết bạn và nhóm](#servers-private). Mỗi danh sách có bộ chọn riêng, “**Danh sách chặn**” và “**Danh sách cho phép**”, kèm số máy chủ nó chứa.

1. Trong bộ chọn của danh sách, chọn “**Thêm máy chủ**”.
2. Dán một hoặc nhiều lời mời còn hiệu lực (ví dụ `discord.gg/vidu`), cách nhau bằng dấu phẩy, khoảng trắng hoặc xuống dòng.

RaidProtect đọc tên và mã định danh của từng máy chủ từ đó. Chỉ một mã định danh thì không được chấp nhận. Một lời mời không hợp lệ hoặc hết hạn sẽ được báo mà không chặn các lời mời khác. Một máy chủ đã có trong danh sách kia sẽ chuyển sang danh sách này.

Để gỡ máy chủ, hãy chọn chúng trong bộ chọn của danh sách tương ứng.

**Giới hạn:** 25 máy chủ mỗi danh sách, 50 mỗi danh sách với <PremiumTag />. Một bộ chọn thứ hai hiển thị phần còn lại của danh sách khi vượt 25 máy chủ. Nếu không có Premium, nó bị làm mờ và thông báo thêm 25 chỗ. Một máy chủ trở về gói miễn phí vẫn giữ các mục của mình.

#### Công tắc của danh sách {#servers-switches}

Bốn công tắc bổ sung cho các danh sách mà không chiếm chỗ. Mỗi công tắc được đọc như một mục của danh sách: “**Bao gồm**” thêm nó vào, “**Gỡ**” bỏ nó đi.

| Công tắc | Danh sách | Tác dụng với lời mời |
|---|---|---|
| “**Máy chủ 18+**” | Chặn | Từ chối lời mời đến máy chủ mà Discord đánh dấu 18+. |
| “**Máy chủ dưới 1.000 thành viên**” | Chặn | Từ chối lời mời đến các máy chủ nhỏ. |
| “**Máy chủ đã xác minh**” | Cho phép | Chấp nhận lời mời đến máy chủ được Discord xác minh (thương hiệu, nhà phát hành, nhà sáng tạo) và các máy chủ chính thức của Discord, như Discord Town Hall và Discord Developers. |
| “**Máy chủ trên 10.000 thành viên**” | Cho phép | Chấp nhận lời mời đến các máy chủ lớn. |

Các công tắc của danh sách chặn chỉ có tác dụng nếu “**Lời mời**” ở chế độ danh sách chặn, và các công tắc của danh sách cho phép chỉ khi nó ở chế độ danh sách cho phép. Một công tắc không có tác dụng sẽ báo điều đó dưới tên của nó.

Tin nhắn được chuyển tiếp, liên kết kênh và tag chỉ mang mã định danh của máy chủ: ngưỡng số thành viên và 18+ không áp dụng cho chúng. Còn máy chủ đã xác minh thì cũng có hiệu lực với các hành vi khác đang ở chế độ danh sách cho phép.

Với <PremiumTag />, hai ngưỡng số thành viên có thể tùy chỉnh: nút “**Cấu hình**” thay cho “**Bao gồm**” và mở một cửa sổ để bạn chọn công tắc và nhập số thành viên (tối đa 1.000.000). Nếu để trống, ngưỡng lấy giá trị mặc định, 1.000 cho máy chủ nhỏ và 10.000 cho máy chủ lớn.

#### Lời mời kết bạn và nhóm <span className="badge-premium">Premium</span> {#servers-private}

Một lời mời kết bạn hoặc nhóm riêng không dẫn đến máy chủ nào. Ở cuối màn hình danh sách, bộ chọn “**Lời mời kết bạn và nhóm**” quyết định số phận của chúng riêng, miễn là chế độ “**Lời mời**” không ở “**Tắt**”:

- “**Theo danh sách**” *(mặc định)*: được phép với danh sách chặn, bị xóa với danh sách cho phép.
- “**Luôn cho phép**”: được chấp nhận, bất kể danh sách.
- “**Luôn xóa**”: bị xóa, bất kể danh sách.

Không có Premium, chúng luôn theo danh sách.

### Hình phạt {#servers-sanction}

Mỗi tin nhắn bị từ chối đều bị xóa. Trong “**Hình phạt cho tin nhắn bị xóa**”, hãy chọn thêm một hình phạt cho tác giả, hoặc “**Chỉ xóa tin nhắn**”. Với timeout, jail hoặc cấm, hãy chọn cả thời lượng của nó.

Hình phạt được áp dụng tối đa một lần mỗi phút cho mỗi thành viên: một thành viên dán nhiều lời mời liên tiếp chỉ bị xử phạt một lần.

Nếu [AutoMod của Discord](./anti-spam.mdx#automod) đã chặn tin nhắn, sẽ không còn gì để xóa: chúng tôi chỉ áp dụng hình phạt của mình nếu nó nặng hơn hình phạt của Discord.

### Ngoại lệ {#servers-ignored}

Màn hình “**Ngoại lệ**” gom những gì bộ lọc luôn cho qua, tối đa 25 cho mỗi bộ chọn. Các tin nhắn liên quan không bị xóa cũng không bị xử phạt:

- “**Kênh và danh mục bị bỏ qua**”: mọi tin nhắn trong các kênh đó, các luồng của chúng và các kênh của những danh mục đó. Ví dụ, kênh hợp tác của bạn. Có thể chọn cả kênh thông báo và diễn đàn.
- “**Vai trò bị bỏ qua**”: mọi tin nhắn của một thành viên có một trong các vai trò này.
- “**Thành viên bị bỏ qua**”: mọi tin nhắn của các thành viên này. Tiện cho một thành viên trong đội ngũ của bạn đăng lời mời của đối tác mà không có quyền Quản lý tin nhắn.

Việc kiểm tra **tag máy chủ** hiển thị vẫn hoạt động trong các kênh bị bỏ qua: nó nhắm vào thành viên, không phải kênh mà họ viết.

### Nhật ký {#servers-logs}

Mỗi hình phạt và mỗi lần cách ly được ghi vào [nhật ký kiểm duyệt](./moderation.mdx#logs), kèm máy chủ và kênh liên quan. Một tin nhắn bị xóa mà không có hình phạt (“**Chỉ xóa tin nhắn**”) cũng được ghi.

Các hình phạt xuất hiện trong [lịch sử hình phạt](./sanctions.mdx), với một trong các lý do sau:

- “Lời mời đến một máy chủ bị từ chối”;
- “Lời mời kết bạn hoặc nhóm bị từ chối” <PremiumTag />;
- “Tin nhắn được chuyển tiếp hoặc liên kết kênh của một máy chủ bị từ chối”;
- “Tag của một máy chủ bị từ chối”.

## <BotIcon name="User" />Hồ sơ thành viên {#profile}

Các quy tắc **Hồ sơ thành viên** phát hiện những tên có vấn đề: ký hiệu để leo lên đầu danh sách thành viên, chữ cái cách điệu, bảng chữ cái khác, hoặc từ và regex do bạn chọn.

Thành viên bị **Discord cách ly**: chừng nào tên còn khớp, họ không thể viết, thả biểu cảm hay vào kênh thoại. Việc cách ly được gỡ ngay khi họ đổi tên.

Discord chỉ chấp nhận **một quy tắc hồ sơ mỗi máy chủ**, tối đa 10 regex và 1.000 từ. RaidProtect gom mọi quy tắc hồ sơ của bạn vào đó, tối đa **10 quy tắc**: “**Quy tắc hồ sơ của Discord**” cho biết chỗ đã dùng. Với <PremiumTag />, RaidProtect [tự áp dụng](#profile-raidprotect) những quy tắc không vừa.

<SettingsPath to={['Bảo vệ', 'Automod', 'Hồ sơ thành viên']} />

<Settings start="profileRules" />

### Thêm một quy tắc {#profile-add}

Chọn loại quy tắc trong menu “**Thêm một quy tắc…**”:

| Loại | Quy tắc phát hiện gì |
| --- | --- |
| **Danh sách từ** | Những tên chứa một trong các từ. Cùng giới hạn và cùng ký tự đại diện như với [tin nhắn](#rules-add). |
| **Regex** | Những tên mà một trong các regex tìm thấy một đoạn khớp. Tối đa 10, theo cú pháp của Discord. |
| **Hoisting** | Những tên bắt đầu bằng một ký hiệu (`!`, `.`, `(`…) để leo lên đầu danh sách thành viên. |
| **Ký tự đặc biệt trong tên** | Những tên viết bằng chữ cái cách điệu (𝓐, Ⓐ, Ａ, ᴀ), thoát khỏi tìm kiếm và bộ lọc. |
| **Bảng chữ cái được phép trong tên** | Những tên viết bằng bảng chữ cái khác với những bảng đã chọn (Latinh, Kirin, Hy Lạp, Do Thái, Ả Rập, Hàn, Nhật, Trung, Thái, Ấn Độ). Chữ số, dấu câu và emoji luôn được cho qua. |

Ba loại cuối là các quy tắc dựng sẵn, được RaidProtect duy trì như những quy tắc của [tin nhắn](#rules-catalog).

### Vai trò được miễn trừ và vai trò đổi tên {#profile-common}

Hai thiết lập áp dụng cho mọi quy tắc hồ sơ của bạn. Chúng được chọn ở đầu màn hình “**Hồ sơ thành viên**”:

| Thiết lập | Tác dụng |
| --- | --- |
| “**Vai trò được miễn trừ**” | Thành viên của chúng không bao giờ bị cách ly vì tên. Tối đa 20 vai trò. |
| “**Vai trò đổi tên**” | Được trao cho thành viên bị cách ly, và gỡ ngay khi tên của họ được sửa. Với quyền **Đổi biệt danh**, họ có thể tự sửa tên của mình. “**Tạo một cái cho tôi**” tạo một vai trò chỉ có quyền này. |

:::warning
Để trao vai trò đổi tên, RaidProtect cần quyền **Quản lý vai trò**, và vai trò của nó phải nằm trên vai trò đổi tên. Một vai trò có quyền kiểm duyệt, hoặc do một tích hợp quản lý, không bao giờ được trao. Màn hình sẽ báo nếu có vấn đề.
:::

### Cài đặt của một quy tắc {#profile-settings}

Nhấp vào một quy tắc trong “**Chỉnh sửa một quy tắc…**” để thiết lập tên, lý do, từ được phép của nó và, với quy tắc từ hoặc regex, các ví dụ.

Một quy tắc từ hoặc regex còn có thể đặt một “**Hình phạt bổ sung**” ngoài việc cách ly, với lý do làm căn cứ. “**Không có, chỉ cách ly**” thì không xử phạt. Các quy tắc dựng sẵn chỉ cách ly, không xử phạt.

Các quy tắc hồ sơ trải qua cùng các [bước kiểm tra](#rules-checks) và cùng cách [lưu](#rules-save) như các quy tắc tin nhắn.

### Tự động đổi tên <span className="badge-premium">Premium</span> {#profile-rename}

Với <PremiumTag />, RaidProtect có thể tự sửa biệt danh của một thành viên bị cách ly, và việc cách ly được gỡ. Công tắc “**Tự động đổi tên**” nằm trên màn hình của từng quy tắc trong ba quy tắc dựng sẵn:

| Quy tắc | RaidProtect làm gì |
| --- | --- |
| **Hoisting** | Gỡ các ký hiệu ở đầu biệt danh. |
| **Ký tự đặc biệt trong tên** | Thay các chữ cái cách điệu bằng chữ cái thông thường. |
| **Bảng chữ cái được phép trong tên** | Gỡ các chữ thuộc bảng chữ cái khác, hoặc lấy một tên khác của thành viên (tên hiển thị hoặc tên người dùng). |

Một thành viên chỉ được đổi tên sau khi bị quy tắc cách ly. Nếu không tìm được tên nào phù hợp, họ sẽ nhận [vai trò đổi tên](#profile-common) thay vào đó.

:::warning
RaidProtect cần quyền **Quản lý biệt danh** để đổi tên một thành viên. Nếu thiếu quyền này, việc đổi tên sẽ tạm dừng và màn hình cho biết điều đó.
:::

### Quy tắc hồ sơ do RaidProtect áp dụng <span className="badge-premium">Premium</span> {#profile-raidprotect}

Với <PremiumTag />, một quy tắc hồ sơ có thể có vai trò được miễn trừ riêng, ngoài những vai trò của mọi quy tắc: nhấp “**Chỉnh sửa**” bên cạnh “**Từ được phép & Ngoại lệ**”, trên màn hình của quy tắc. Discord không làm được điều này, nên RaidProtect tự áp dụng quy tắc đó, giống những quy tắc không vừa trong quy tắc hồ sơ của Discord.

Tên của thành viên được kiểm tra khi họ vào và mỗi lần đổi tên. Một tên bị từ chối khiến thành viên bị cách ly bằng [vai trò Jail](./sanctions.mdx#jail), và việc cách ly được gỡ ngay khi tên của họ hết vấn đề. Nếu chưa thiết lập vai trò Jail, các quy tắc này không cách ly ai: màn hình sẽ báo.

### Quy tắc hồ sơ của quản trị viên {#profile-adopt}

Nếu một quản trị viên hoặc một bot khác đã tạo quy tắc hồ sơ của máy chủ, nó chiếm chỗ duy nhất: các quy tắc của bạn không vào được khi nó còn tồn tại. Với <PremiumTag />, [RaidProtect vẫn áp dụng chúng](#profile-raidprotect).

Để tiếp quản nó, hãy chọn nó trong “**Tiếp nhận quy tắc…**”:

- các từ và regex của nó trở thành quy tắc của bạn;
- các vai trò được miễn trừ của nó trở thành vai trò của mọi quy tắc hồ sơ của bạn;
- bản gốc bị xóa khi lưu, ngay trước khi quy tắc của RaidProtect được tạo.

## <BotIcon name="Discord" />Bộ lọc của Discord {#discord}

**Bộ lọc của Discord** là ba bộ lọc của AutoMod Discord, được cấu hình từ RaidProtect. Chính Discord áp dụng chúng: tin nhắn bị chặn trước khi được gửi và không ai nhìn thấy nó.

- **Spam nhắc tên**: chặn tin nhắn nhắc đến quá nhiều thành viên và vai trò cùng lúc.
- **Spam**: chặn các tin nhắn mà Discord nhận diện là spam. Chỉ Discord quyết định thế nào là spam.
- **Từ bị gắn cờ**: chặn các từ trong những danh sách mà Discord luôn cập nhật.

<SettingsPath to={['Bảo vệ', 'Automod', 'Bộ lọc của Discord']} />

Chọn một bộ lọc, rồi bật nó bằng công tắc. Một bộ lọc chưa từng được thiết lập sẽ bắt đầu ở trạng thái tắt. RaidProtect cần quyền **Quản lý máy chủ** để tạo và chỉnh sửa các quy tắc AutoMod của Discord.

### Spam nhắc tên {#discord-mentions}

- “**Lượt nhắc mỗi tin nhắn**”: chọn tối đa 5, 10, 15, 20, 30 hoặc 50 lượt nhắc mỗi tin nhắn (mặc định 20), hoặc nhấp “**Tùy chỉnh**” để nhập bất kỳ số nào từ 1 đến 50. Mỗi thành viên và mỗi vai trò được tính một lần.
- “**Phát hiện raid nhắc tên**”: Discord cũng phát hiện các lượt nhắc dồn dập trải dài trên nhiều tin nhắn. Tính năng này được bật theo mặc định.

### Từ bị gắn cờ {#discord-words}

- “**Danh sách của Discord**”: chọn các danh sách cần chặn: “**Lời tục tĩu**”, “**Nội dung khiêu dâm**” và “**Lăng mạ và xúc phạm**”. Hai danh sách cuối được chọn theo mặc định.
- “**Từ được phép**”: những từ không bao giờ bị chặn, kể cả khi nằm trong một danh sách. Mỗi dòng một từ hoặc cách nhau bằng dấu phẩy, tối đa 60 ký tự mỗi từ và tối đa 1.000 từ. Ký tự đại diện `*` của Discord được chấp nhận.
- “**Từ bị chặn nhiều nhất**” <PremiumTag />: 20 từ trong các danh sách của Discord đã chặn nhiều tin nhắn nhất trong 30 ngày qua. Chọn chúng trong “**Cho phép**” để thêm vào các từ được phép của bạn. RaidProtect chỉ giữ từ, không bao giờ giữ tin nhắn.

#### Từ được RaidProtect cho phép {#discord-allowed-words}

Các danh sách của Discord chặn nhầm một số từ trong ngôn ngữ của máy chủ. Tùy chọn “**Từ được RaidProtect cho phép**” cho chúng qua: với tiếng Pháp, một danh sách cho phép “retard” và mọi dạng của nó. Hãy chọn nó trong cửa sổ từ được phép.

RaidProtect cập nhật các danh sách này: chúng theo phiên bản mới nhất với <PremiumTag />, hoặc khi bạn nhấp “**Cập nhật quy tắc**” nếu không có Premium.

### Thiết lập chung {#discord-common}

Mỗi bộ lọc có các thiết lập riêng:

| Thiết lập | Tác dụng |
|---|---|
| “**Ngoại lệ**” | Các vai trò (tối đa 20) và các kênh hoặc danh mục (tối đa 25) mà bộ lọc bỏ qua. Một danh mục bao gồm mọi kênh của nó. Discord không cho phép miễn trừ riêng một thành viên. |
| “**Thông báo cho tác giả**” | Thông báo mà Discord hiển thị cho tác giả của tin nhắn bị chặn. Để trống thì không hiển thị gì. |
| “**Kênh cảnh báo**” | Kênh mà Discord đăng một cảnh báo kèm tin nhắn bị chặn. Không có kênh thì không có cảnh báo. |
| “**Hình phạt**” | Hình phạt của RaidProtect được áp dụng khi Discord chặn một tin nhắn: cảnh cáo, timeout (mặc định 10 phút), jail, đuổi, softban hoặc cấm. “**Không có, chỉ chặn tin nhắn**” thì không xử phạt. |

Các thay đổi được gửi đến Discord khi bạn lưu.

### Quy tắc đã tạo sẵn trong Discord {#discord-existing}

Discord chỉ cho phép một bộ lọc mỗi loại trên mỗi máy chủ. Nếu bạn đã cấu hình một bộ lọc trong phần cài đặt máy chủ, RaidProtect tiếp nhận nó cùng các thiết lập và tên của nó: chỉ chỉnh sửa, không bao giờ thay thế.

## Câu hỏi thường gặp {#faq}

### Làm sao để chặn liên kết trên máy chủ Discord của tôi?

Trong `/settings` > Bảo vệ > Automod > Liên kết, bật “**Chặn liên kết**”, thêm các [tên miền được phép](#links-domains) của bạn rồi lưu. Để cho các liên kết qua và chỉ xóa liên kết nguy hiểm, hãy bật [phân tích liên kết](#links-scan) thay vào đó.

### Làm sao để cấm từ trên Discord?

Trong `/settings` > Bảo vệ > Automod > Tin nhắn, thêm một quy tắc “**Danh sách từ**”, viết mỗi dòng một từ rồi lưu. Discord sẽ chặn tin nhắn trước khi gửi. Với lời tục tĩu và nội dung khiêu dâm, bạn cũng có thể bật các danh sách dựng sẵn của Discord trong [Từ bị gắn cờ](#discord-words).

### Làm sao để chặn lời mời đến các máy chủ Discord khác?

Bật bộ lọc [Máy chủ khác](#servers) và đặt “**Lời mời**” ở “**Từ chối tất cả**”: Discord sẽ từ chối mọi lời mời trước khi gửi. Để cho một số máy chủ qua, hãy chọn “**Danh sách cho phép**” và thêm chúng vào danh sách.

### AutoMod của Discord và Automod của RaidProtect khác nhau thế nào?

AutoMod của Discord được tích hợp sẵn trong Discord và chặn tin nhắn trước khi gửi. Automod của RaidProtect thiết lập các bộ lọc đó giúp bạn và thêm bộ lọc riêng: hình ảnh lừa đảo, phần mở rộng tệp, phân tích liên kết và phân loại lời mời. RaidProtect khi đó xóa tin nhắn ngay sau khi gửi.

### Vì sao AutoMod không chặn một tin nhắn?

Discord không bao giờ nhắm đến các thành viên có quyền Quản trị viên hoặc Quản lý máy chủ: hãy thử với một tài khoản không có các quyền này. Sau đó kiểm tra bạn đã nhấp “**Lưu**”, vai trò hoặc kênh không nằm trong ngoại lệ, và quy tắc không bị đánh dấu “[**Không được áp dụng**](#rules-placement)”.

### Automod của RaidProtect có miễn phí không?

Có, mọi bộ lọc đều dùng miễn phí. [Premium](/premium) chủ yếu bổ sung giới hạn cao hơn (tên miền, máy chủ, quy tắc theo kênh), thêm các loại liên kết cần xóa, tự động đổi tên và các quy tắc không vừa với Discord.

### Đối tác của tôi vẫn chia sẻ được lời mời chứ?

Có. Hãy thêm họ vào danh sách cho phép của bộ lọc Máy chủ khác, hoặc để họ ngoài danh sách chặn. Bạn cũng có thể [bỏ qua kênh](#servers-ignored) nơi bạn đăng các đối tác của mình.

### Điều gì xảy ra khi một thành viên gỡ tag bị từ chối?

Việc cách ly của họ được gỡ tự động.

### Kiểm duyệt viên có bị lọc không?

Không. Các thành viên có quyền Quản lý máy chủ hoặc Quản lý tin nhắn không bao giờ bị bộ lọc Máy chủ khác nhắm đến.
