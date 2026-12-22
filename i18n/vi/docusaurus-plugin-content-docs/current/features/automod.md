---
title: Automod
description: "Automod của RaidProtect cấu hình AutoMod của Discord (spam nhắc tên, spam, từ bị gắn cờ, từ của riêng bạn, regex và quy tắc dựng sẵn, tên thành viên), phân tích các liên kết và tự động gỡ các hình ảnh lừa đảo, các tệp có phần mở rộng bị từ chối và các tham chiếu đến máy chủ Discord khác: lời mời, tin nhắn được chuyển tiếp, liên kết kênh hoặc sự kiện và tag máy chủ."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

**Automod** của RaidProtect gom các bộ lọc tự động gỡ nội dung không mong muốn ngay khi nó được đăng. Mỗi bộ lọc có hình phạt riêng cho tác giả tin nhắn.

Các bộ lọc được hiển thị theo thứ tự Hình ảnh, Tệp, Liên kết, Tin nhắn, Máy chủ khác, Hồ sơ thành viên, rồi Bộ lọc của Discord.

Để mở nó:

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Bảo vệ**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Automod**”.

<Settings start="automod" />

:::tip
Khi một bộ lọc đang tắt, cuối màn hình của nó sẽ nhắc bạn: “**Bộ lọc đang tắt**: các quy tắc ở trên không được áp dụng”, kèm một nút “**Bật**”.
:::

## 🖼️ Hình ảnh lừa đảo {#images}

Bộ lọc **Hình ảnh** xóa các hình ảnh lừa đảo đã biết (lừa đảo crypto, giveaway giả, khuyến mãi sòng bạc giả) và xử phạt tác giả của chúng. Bộ lọc này **được bật mặc định**, không cần cấu hình gì.

Toàn bộ chi tiết, hình phạt và danh mục hình ảnh nằm ở trang [Hình ảnh lừa đảo](./scam-images.md).

## 📎 Phần mở rộng tệp {#files}

Bộ lọc **Phần mở rộng tệp** xóa các tệp có phần mở rộng bị từ chối. Bạn có thể chặn một số phần mở rộng (danh sách chặn) hoặc chỉ cho phép một số (danh sách cho phép), trên toàn máy chủ hoặc theo từng kênh. Đội ngũ của bạn (quyền **Quản lý máy chủ** hoặc **Quản lý tin nhắn**) không bao giờ bị nhắm đến.

Các tệp của một tin nhắn được chuyển tiếp cũng được tính, và một luồng theo các quy tắc của kênh chứa nó.

### Cấu hình {#files-config}

1. Trong Automod, nhấp vào “**Cấu hình**” bên cạnh “**Tệp**” (bộ lọc Phần mở rộng tệp).
2. Bật bộ lọc bằng công tắc ở phía trên bên phải.
3. Dưới “**Toàn máy chủ**”, chọn một chế độ: “**Tắt**”, “**Danh sách chặn**” hoặc “**Danh sách cho phép**”.
4. Đánh dấu các **nhóm** (Tệp thực thi, Hình ảnh, Video, Âm thanh, Tệp nén, Tài liệu) và/hoặc nhập các phần mở rộng khác cách nhau bằng dấu phẩy, ví dụ `exe, msi`. Dấu chấm là tùy chọn. Một quy tắc chấp nhận tối đa 50 phần mở rộng tự do, ngoài các nhóm.

<Settings start="files" />

:::warning
Một danh sách cho phép không có phần mở rộng nào sẽ không chấp nhận tệp nào: mọi tệp được gửi đều bị xóa.
:::

### Quy tắc theo kênh và theo danh mục {#files-channels}

Trong bộ chọn “**Thêm, sửa hoặc gỡ kênh**”, chọn “**Thêm kênh**” để đặt một quy tắc cho một kênh, một luồng hoặc một danh mục, hoặc chọn một kênh đã được thiết lập để đổi quy tắc của nó. Để gỡ một quy tắc, hãy chọn chế độ “**Xóa**”. Quy tắc của một danh mục áp dụng cho tất cả các kênh của nó.

Các quy tắc cộng dồn với nhau, trừ khi một phần mở rộng được nhiều quy tắc nêu tên: khi đó quy tắc **cụ thể nhất** quyết định (kênh, rồi danh mục, rồi máy chủ). Ví dụ, một tệp `.exe` được cho phép trong một kênh sẽ được qua dù máy chủ có danh sách chặn. Một phần mở rộng không được quy tắc nào nêu tên thì được qua mọi quy tắc.

| | Miễn phí | <span className="badge-premium">Premium</span> |
|---|---|---|
| **Quy tắc theo kênh** | 1 (kênh đầu tiên được thiết lập) | 20 kênh hoặc danh mục |
| **Quy tắc danh mục** | Không | Có |

Không có Premium, các quy tắc vượt mức vẫn được giữ lại nhưng không hoạt động.

### Tệp bị hỏng {#files-disguised}

Một tệp bị đổi tên để giả làm hình ảnh hoặc video (một tệp `.exe` đổi tên thành `.png`) sẽ bị nhận ra: Discord không đọc được nó như một hình ảnh thật. Danh sách cho phép luôn từ chối nó. Tùy chọn “**Luôn từ chối các tệp bị hỏng**” cũng xóa nó trong mọi kênh, kể cả khi không có danh sách cho phép.

### Hình phạt {#files-sanction}

Mỗi tệp bị từ chối đều bị xóa cùng tin nhắn của nó. Trong “**Hình phạt cho tin nhắn bị xóa**”, hãy chọn thêm một hình phạt cho tác giả, hoặc “**Chỉ xóa tin nhắn**”. Hình phạt được áp dụng tối đa một lần mỗi phút cho mỗi thành viên.

Mỗi tin nhắn bị xóa đều được ghi trong [nhật ký kiểm duyệt](./moderation.mdx#logs) của bạn, kèm tệp, kênh và phần mở rộng liên quan. Các hình phạt xuất hiện trong [lịch sử hình phạt](./sanctions.mdx) với lý do “Tệp có phần mở rộng bị từ chối”.

### Ngoại lệ {#files-ignored}

Ở cuối màn hình, nhấp vào “**Chỉnh sửa**” bên cạnh “**Ngoại lệ**” để chọn các vai trò và thành viên có tệp luôn được qua, tối đa 25 cho mỗi bộ chọn. Với một kênh, hãy đặt cho nó [quy tắc riêng](#files-channels).

## 🌐 Liên kết {#links}

Màn hình **Liên kết** gom mọi thứ liên quan đến liên kết được đăng trong tin nhắn: chặn, phân tích, phân loại lời mời, và một danh sách tên miền được phép duy nhất.

Có hai cách làm:

- **[Chặn liên kết](#links-block)**: mọi liên kết đều bị từ chối, trừ những liên kết bạn cho phép.
- **[Phân tích liên kết](#links-scan)**: các liên kết được cho qua, và RaidProtect chỉ xóa những liên kết có vấn đề.

Bạn có thể bật cả hai: khi đó, tính năng phân tích kiểm tra những gì tính năng chặn cho qua (vai trò và kênh được miễn trừ, tên miền được phép).

Để mở màn hình này, nhấp vào “**Cấu hình**” bên cạnh “**Liên kết**” trong Automod.

<Settings start="links" />

### Chặn liên kết {#links-block}

Discord từ chối mọi tin nhắn chứa liên kết trước khi gửi, trừ liên kết đến các [tên miền được phép](#links-domains) của bạn. Đây là [quy tắc dựng sẵn](#rules-catalog) “**Liên kết**” của mục Tin nhắn: nó có cùng các cài đặt (ngoại lệ, thông báo cho tác giả, hình phạt) và được gửi tới Discord khi bạn nhấp vào “**Lưu**”.

GIF từ bộ chọn của Discord được tính là liên kết. Hãy thêm `tenor.com` vào các tên miền được phép để cho GIF qua.

### Phân tích liên kết {#links-scan}

RaidProtect lần theo từng liên kết được đăng đến tận đích, kể cả khi nó được rút gọn hoặc viết không có `https://`, và đối chiếu với các danh sách trang web độc hại. Các tin nhắn bị sửa cũng được kiểm tra. Tính năng phân tích mặc định tắt:

1. Trong màn hình Liên kết, nhấp vào “**Cấu hình**” bên cạnh “**Phân tích liên kết**”.
2. Bật tính năng bằng công tắc ở phía trên bên phải.
3. Trong “**Liên kết bị xóa**”, đánh dấu những gì RaidProtect sẽ xóa.
4. Trong “**Hành động**”, chọn điều xảy ra tiếp theo.

<Settings start="linkScan" />

| Loại liên kết | Nội dung | Ban đầu |
| --- | --- | --- |
| **Liên kết nguy hiểm** | Phishing, lừa đảo, virus, hoặc IP logger, công cụ ghi lại địa chỉ IP của thành viên. | Bị xóa |
| **Liên kết đáng ngờ** | Bắt chước một trang web nổi tiếng hoặc chuyển hướng bất thường. Không có bằng chứng: trang web có thể vẫn đàng hoàng. | Được báo |
| **Trang web người lớn** | Khiêu dâm và gợi dục. | Được qua |
| **Trang web gây sốc (máu me)** | Bạo lực có thật, thương tích. | Được qua |
| **Cờ bạc** <span className="badge-premium">Premium</span> | Sòng bạc và cá cược trực tuyến. | Được qua |
| **Trang hẹn hò** <span className="badge-premium">Premium</span> | Tinder, Badoo, Meetic và các trang hẹn hò khác. | Được qua |
| **Vi phạm bản quyền** <span className="badge-premium">Premium</span> | Phim, series, trò chơi và phần mềm được chia sẻ trái phép. | Được qua |
| **Liên kết rút gọn và chuyển hướng** <span className="badge-premium">Premium</span> | bit.ly và các dịch vụ tương tự, hoặc liên kết dẫn đến một trang web khác. | Được qua |

Liên kết nguy hiểm hoặc đáng ngờ mà bạn bỏ đánh dấu vẫn được báo cho đội ngũ của bạn. Trang web người lớn và trang web gây sốc vẫn được phép trong các kênh 18+. Liên kết rút gọn luôn được lần theo: nếu nó dẫn đến một trang web nguy hiểm, nó được xử lý như một liên kết nguy hiểm, không cần Premium.

### Hành động {#links-action}

Hành động áp dụng cho mọi liên kết được đánh dấu:

- “**Chỉ xóa tin nhắn**”: tin nhắn biến mất, không kèm hình phạt.
- “**Xóa và gửi cảnh báo**”: tin nhắn biến mất, và đội ngũ của bạn chọn hình phạt từ [cảnh báo](#links-alerts).
- **Một hình phạt**: tin nhắn biến mất và tác giả tự động bị xử phạt, với thời lượng do bạn chọn. Mỗi thành viên nhận tối đa một hình phạt mỗi phút.

Tác giả của tin nhắn bị xóa được thông báo trong kênh bằng một tin nhắn ngắn, tự xóa sau 8 giây. Bạn có thể tắt thông báo này trong “**Cảnh báo**”.

### Cảnh báo {#links-alerts}

Mỗi cảnh báo là một [báo cáo](./reports.md): nó hiển thị liên kết, địa chỉ mà liên kết dẫn đến và lý do. Đội ngũ của bạn tiếp nhận cảnh báo, chọn hình phạt, xóa tin nhắn bằng “**Xóa tin nhắn**”, hoặc cho trang web qua trong tương lai bằng “**Cho phép tên miền này**”.

Xóa tin nhắn cần quyền **Quản lý tin nhắn**, cho phép một tên miền cần quyền **Quản lý máy chủ**.

Các cảnh báo đến [kênh báo cáo](./reports.md#config-channel) của bạn, hoặc nhật ký kiểm duyệt nếu bạn không có kênh đó. Nhấp vào “**Chỉnh sửa**” bên cạnh “**Cảnh báo**” để chọn kênh khác, vai trò cần mention, hoặc không mention ai. Mention được gửi tối đa 5 phút một lần.

### Tên miền được phép {#links-domains}

Một danh sách duy nhất dùng cho cả tính năng chặn và phân tích, bao gồm cả tên miền phụ. Hãy viết tên miền theo dạng `example.com`, mỗi dòng một tên miền hoặc phân tách bằng dấu phẩy. Mỗi thay đổi được áp dụng ngay.

Tính năng phân tích không bao giờ xóa một tên miền được phép. Nếu tên miền có trong một danh sách trang web độc hại, bạn nhận được cảnh báo. Nếu nó chuyển hướng đến một trang web khác, đích đến mới là thứ được kiểm tra.

**Giới hạn:** 25 tên miền, 100 với [Premium](/vi/premium).

### Lời mời {#links-invites}

Lời mời Discord được cấu hình trong [Máy chủ khác](#servers), và màn hình Liên kết nhắc lại cách chúng được xử lý. Khi “**Chặn liên kết**” đang bật:

- nếu Máy chủ khác phân loại lời mời bằng một danh sách, tính năng chặn cho chúng qua và các danh sách của bạn quyết định;
- nếu không, chúng bị chặn như các liên kết khác.

Tùy chọn “**Chặn cả lời mời**”, trong quy tắc Liên kết, từ chối tất cả lời mời, kể cả những lời mời mà danh sách của bạn chấp nhận.

### Thử một liên kết {#links-test}

Ở cuối màn hình phân tích, nhấp vào “**Thử một liên kết**” và dán địa chỉ: RaidProtect lần theo liên kết và cho bạn biết nó sẽ xử lý ra sao, mà không xóa gì.

### Ngoại lệ {#links-ignored}

Theo mặc định, tính năng phân tích không kiểm tra đội ngũ của bạn (quyền **Quản lý máy chủ** hoặc **Quản lý tin nhắn**) lẫn các bot. Trong “**Ngoại lệ**”, bạn có thể đưa họ vào diện kiểm tra, trừ chủ sở hữu máy chủ, và chọn các kênh, vai trò và thành viên có liên kết luôn được qua. Bot không bao giờ bị xử phạt, chỉ tin nhắn của nó bị xóa.

### Cài đặt nâng cao <span className="badge-premium">Premium</span> {#links-advanced}

Với [Premium](/vi/premium), mỗi loại liên kết có hành động riêng: báo, xóa, xóa và cảnh báo, hoặc xóa và xử phạt. Bạn cũng chọn các chủ đề được phép trong các kênh 18+.

## ✉️ Tin nhắn {#rules}

Các quy tắc **Tin nhắn** chặn từ, regex hoặc các [quy tắc dựng sẵn](#rules-catalog) của RaidProtect trong tin nhắn. Giống như [Bộ lọc của Discord](#discord), chúng chạy qua AutoMod của Discord: tin nhắn bị chặn trước khi được gửi.

Discord chỉ chấp nhận 6 quy tắc từ khóa cho mỗi máy chủ. RaidProtect xếp tất cả quy tắc của bạn vào đó, tối đa **25 quy tắc**: “**Chỗ trống tại Discord**” cho biết bao nhiêu trong 6 quy tắc đang được dùng, kể cả quy tắc của quản trị viên khác hoặc bot khác. Với [Premium](/vi/premium), RaidProtect [tự áp dụng](#rules-raidprotect) những quy tắc không còn chỗ.

Để mở chúng, nhấp vào “**Cấu hình**” bên cạnh “**Tin nhắn**” trong Automod.

<Settings start="contentRules" />

### Thêm một quy tắc {#rules-add}

Chọn loại quy tắc trong menu “**Thêm một quy tắc…**”:

| Loại | Quy tắc chặn gì |
| --- | --- |
| **Danh sách từ** | Tin nhắn chứa một trong các từ. Mỗi dòng một từ hoặc cụm từ, mỗi mục tối đa 60 ký tự và tối đa 1.000 từ. Ký tự đại diện của Discord được chấp nhận: `từ*` chặn những gì bắt đầu bằng “từ”, `*từ*` chặn mọi thứ chứa nó. |
| **Regex** | Tin nhắn mà một trong các regex tìm thấy một đoạn khớp. Mỗi dòng một regex, tối đa 10 regex, mỗi regex tối đa 260 ký tự, theo cú pháp của Discord (Rust): không có kiểm tra phía trước hoặc phía sau và không có tham chiếu ngược. Một regex mà Discord sẽ từ chối được báo trước khi lưu, kèm đoạn gây lỗi. Dành cho người đã quen: một regex viết sai sẽ chặn cả những tin nhắn bình thường. Hãy thử nó trước trên [regex101](https://regex101.com/?flavor=rust). |
| **Lượt nhắc** | Lượt nhắc thành viên và vai trò được viết trong tin nhắn: tất cả trừ những mục đã chọn, hoặc chỉ những mục đã chọn (tối đa 25 thành viên và 25 vai trò). Ping của một câu trả lời luôn được cho qua, còn `@everyone` và `@here` không bị ảnh hưởng. |
| **Quy tắc dựng sẵn** | Xem [Quy tắc dựng sẵn](#rules-catalog). |

Một quy tắc từ khóa cũng có thể nhận regex, và ngược lại: màn hình của nó có một dòng “**Từ bị chặn**” và một dòng “**Regex**”, và nó chặn tin nhắn ngay khi một trong hai tìm thấy gì đó. Nên có một **ví dụ** về tin nhắn cần chặn: xem [Kiểm tra](#rules-checks).

Một máy chủ có tối đa 25 quy tắc tin nhắn. Để thêm quy tắc nữa, hãy xóa một quy tắc khác.

### Quy tắc dựng sẵn {#rules-catalog}

RaidProtect viết và duy trì các quy tắc này cho bạn:

| Quy tắc | Nó chặn gì |
| --- | --- |
| **Emoji gốc** | Emoji Unicode (😀, 🎉…), kể cả cờ. Emoji tùy chỉnh của máy chủ được cho qua, cũng như những emoji bạn thêm vào “**Emoji được phép**”. |
| **Bảng chữ cái được phép** | Tin nhắn viết bằng bảng chữ cái khác với những bảng đã chọn (Latinh, Kirin, Hy Lạp, Do Thái, Ả Rập, Hàn, Nhật, Trung, Thái, Ấn Độ). Chữ số, dấu câu và emoji luôn được cho qua. |
| **Zalgo** | Văn bản bị chồng chất dấu, tràn sang các tin nhắn bên cạnh. |
| **Ký tự vô hình** | Các khoảng trắng vô hình dùng để lách bộ lọc hoặc gửi tin nhắn trống. |
| **Liên kết** | Tin nhắn chứa liên kết, kể cả liên kết ẩn và liên kết viết không có `https://` tới các đuôi tên miền bị lừa đảo dùng nhiều nhất (`.top`, `.cfd`, `.sbs`, `.xin`…). Quy tắc này cũng bật được từ màn hình [Liên kết](#links-block) và tuân theo các [tên miền được phép](#links-domains) của bạn. |
| **Lời mời** | Mọi lời mời Discord, trừ địa chỉ tùy chỉnh của máy chủ của bạn. Quy tắc này cũng được bật bằng chế độ “**Từ chối tất cả**” của [Máy chủ khác](#servers-working). |
| **Định dạng văn bản** | Định dạng đã chọn: tiêu đề lớn, chữ nhỏ, trích dẫn, danh sách, khối mã, spoiler, liên kết ẩn. |

Khi một quy tắc có phiên bản mới, dòng “**Phiên bản**” sẽ cho biết. Không có Premium, hãy nhấp vào “**Cập nhật**”. Với [Premium](/vi/premium), quy tắc tự chuyển sang phiên bản mới nhất.

### Cài đặt của một quy tắc {#rules-settings}

Nhấp vào một quy tắc trong “**Chỉnh sửa một quy tắc…**” để điều chỉnh:

| Cài đặt | Tác dụng |
| --- | --- |
| “**Từ được phép & Ngoại lệ**” | Từ được phép không bao giờ kích hoạt quy tắc, kể cả khi chúng chứa một từ bị chặn: tối đa 100, mỗi từ tối đa 60 ký tự, chấp nhận ký tự đại diện `*`. Các quy tắc Zalgo, Ký tự vô hình và Định dạng văn bản không có từ được phép. Ngoại lệ là các vai trò và các kênh hoặc danh mục (tối đa 25 cho mỗi loại) có tin nhắn được cho qua. Một danh mục bao gồm tất cả các kênh của nó. Discord chấp nhận 20 vai trò cho mỗi quy tắc: vượt quá số đó, quy tắc phải do [RaidProtect áp dụng](#rules-raidprotect). Không thể miễn trừ riêng một thành viên. |
| “**Tên, thông báo và lý do**” | Tên của quy tắc, thông báo hiển thị cho tác giả của tin nhắn bị chặn thay cho thông báo của Discord, và lý do kèm theo các hình phạt. Một thông báo riêng cho quy tắc sẽ chiếm một trong 6 quy tắc của Discord, chỉ dùng chung với các quy tắc có cùng thông báo. |
| “**Hình phạt**” | Hình phạt RaidProtect áp dụng khi quy tắc chặn một tin nhắn. Một quy tắc mới bắt đầu với timeout 10 phút. “**Không có, chỉ chặn tin nhắn**” không xử phạt. Nếu nhiều quy tắc chặn cùng một tin nhắn, hình phạt nặng nhất được áp dụng. |
| “**Ví dụ**” | Những tin nhắn quy tắc phải chặn, và những tin nhắn khác, gần giống, mà nó phải cho qua. Tối đa 10 trong mỗi danh sách. Khi một tin nhắn cần cho qua lại bị chặn, màn hình nêu rõ từ hoặc regex gây ra việc đó. |

Dưới phần mô tả của quy tắc, một dòng cho biết nó chạy ở đâu: “**Discord, quy tắc “Tin nhắn”**”, “**RaidProtect**” với Premium, hoặc “**Không được áp dụng**” kèm lý do (6 quy tắc của Discord đã đầy, quá nhiều ngoại lệ, một mẫu mà Discord không đọc được).

Khi 6 quy tắc của Discord đã đầy, các chỗ trống được dành cho những quy tắc cũ nhất. Khi không có Premium, danh sách sẽ báo điều đó: hãy tắt một quy tắc có thể chờ, và chỗ của nó sẽ chuyển cho quy tắc kế tiếp khi lưu. Nếu một quy tắc được tiếp nhận không tìm được chỗ, màn hình cảnh báo rằng quy tắc gốc sẽ bị xóa khỏi Discord mà không có gì thay thế: hãy nhường chỗ cho nó, hoặc gỡ nó ra để giữ lại quy tắc gốc.

### Quy tắc do RaidProtect áp dụng <span className="badge-premium">Premium</span> {#rules-raidprotect}

Với [Premium](/vi/premium), một quy tắc không còn chỗ tại Discord sẽ do RaidProtect áp dụng, với cùng các từ, cùng ngoại lệ và cùng hình phạt. Điều này xảy ra khi:

- 6 quy tắc từ khóa của Discord đã đầy;
- quy tắc miễn trừ hơn 20 vai trò;
- Discord không đọc được mẫu của quy tắc;
- một [quy tắc hồ sơ](#profile-raidprotect) có ngoại lệ riêng, hoặc quy tắc hồ sơ của máy chủ thuộc về một quản trị viên hay một bot khác.

Discord chặn tin nhắn trước khi được gửi. Còn RaidProtect xóa tin nhắn ngay sau đó, và kiểm tra cả những tin nhắn được chỉnh sửa. Các thành viên có quyền **Quản trị viên** hoặc **Quản lý máy chủ** không bao giờ bị nhắm tới, giống như ở Discord.

“**Ngân sách thực thi**”, ở đầu danh sách, cho biết phần mà các quy tắc này đã dùng. Quy tắc nào khiến vượt mức sẽ bị từ chối: hãy làm nó nhẹ hơn, hoặc tắt một quy tắc khác. Nếu việc kiểm tra một quy tắc trở nên quá nặng, RaidProtect sẽ ngắt nó và màn hình của quy tắc cho biết điều đó: hãy sửa mẫu của nó để chạy lại.

Nếu máy chủ mất Premium, các quy tắc này được giữ lại nhưng không còn được áp dụng.

### Kiểm tra trước khi lưu {#rules-checks}

Trước khi lưu, RaidProtect kiểm tra từng quy tắc:

- các ví dụ của nó được chạy lại sau mỗi thay đổi: nó phải chặn các tin nhắn cần chặn và cho qua những tin nhắn còn lại;
- nó được thử trên các tin nhắn và biệt danh thông thường, bằng nhiều ngôn ngữ. Nếu nó sẽ chặn một phần đáng kể trong số đó, RaidProtect cảnh báo bạn kèm ví dụ, và từ chối lưu khi vượt quá một giới hạn;
- một quy tắc sẽ chặn mọi tin nhắn, hoặc trùng với một quy tắc đã có, sẽ bị từ chối.

Một quy tắc cần sửa sẽ ngăn việc lưu: màn hình cho biết quy tắc nào và vì sao.

### Lưu {#rules-save}

Các thay đổi của bạn chờ cho đến khi bạn nhấp vào “**Lưu**”: khi đó chúng được gửi tới Discord trong một lần. “**Hủy các thay đổi**” quay về phiên bản đã lưu gần nhất. Màn hình Automod nhắc lại các thay đổi chưa lưu, kèm người đã thực hiện chúng.

:::warning
RaidProtect cần quyền **Quản lý máy chủ** để tạo các quy tắc AutoMod của mình, và quyền **Loại trừ tạm thời thành viên** để áp dụng timeout.
:::

### Quy tắc của quản trị viên khác {#rules-adopt}

RaidProtect không sửa các quy tắc từ khóa do một quản trị viên hoặc một bot khác tạo. Chúng được liệt kê trong “**Quy tắc của quản trị viên khác**”.

Chọn một quy tắc trong “**Tiếp nhận một quy tắc…**” để quản lý nó từ RaidProtect: nó trở thành một quy tắc duy nhất, với từ, regex, ngoại lệ và thông báo của nó, và quy tắc gốc bị xóa khi các quy tắc của RaidProtect đã được tạo.

## 🔗 Máy chủ khác {#servers}

Bộ lọc **Máy chủ khác** kiểm soát những gì dẫn đến các máy chủ Discord khác: **lời mời**, **tin nhắn được chuyển tiếp**, **liên kết kênh** và **liên kết sự kiện**, cũng như **tag máy chủ** mà các thành viên của bạn hiển thị. Nó chặn quảng cáo bừa bãi và các máy chủ đối thủ hoặc độc hại, mà không động đến các đối tác của bạn.

### Cách hoạt động {#servers-working}

Ba hành vi được chỉnh riêng, mỗi hành vi ở một trong các chế độ sau:

- “**Tắt**”: không lọc gì.
- “**Danh sách chặn**”: các máy chủ trong danh sách bị từ chối, các máy chủ khác được qua.
- “**Danh sách cho phép**”: chỉ các máy chủ trong danh sách được qua, tất cả các máy chủ khác bị từ chối.
- “**Từ chối tất cả**”, chỉ dành cho lời mời: Discord từ chối mọi lời mời trước khi gửi, không xét đến các danh sách của bạn. Đây là [quy tắc dựng sẵn](#rules-catalog) “**Lời mời**”.

| Hành vi | Điều xảy ra nếu bị từ chối |
|---|---|
| **Lời mời** | Tin nhắn chứa lời mời bị xóa. Các liên kết `ptb.` và `canary.` cũng được tính, và những lời mời ẩn trong embed, thành phần hoặc tin nhắn chuyển tiếp đều được đọc, cũng như các tin nhắn bị sửa sau đó. |
| **Tin chuyển tiếp hoặc liên kết kênh** | Tin nhắn được chuyển tiếp từ máy chủ đó, hoặc chứa liên kết đến một trong các kênh hoặc sự kiện của nó, bị xóa. |
| **Tag máy chủ được hiển thị** | Thành viên bị **cách ly** bằng [vai trò Jail](./sanctions.mdx#jail). Việc cách ly được gỡ ngay khi họ bỏ tag. |

Máy chủ của chính bạn luôn được qua, bằng bất kỳ lời mời nào của nó, và đội ngũ của bạn (quyền **Quản lý máy chủ** hoặc **Quản lý tin nhắn**) không bao giờ bị nhắm đến. Lời mời và tag của các máy chủ của RaidProtect cũng luôn được qua.

### Cấu hình {#servers-config}

1. Trong Automod, nhấp vào “**Cấu hình**” bên cạnh “**Máy chủ khác**”.
2. Bật bộ lọc bằng công tắc ở phía trên bên phải, rồi chọn một chế độ cho từng hành vi.

<Settings start="serverRefs" />

#### Lời mời kết bạn và nhóm <span className="badge-premium">Premium</span> {#servers-private}

Một lời mời kết bạn hoặc nhóm riêng không dẫn đến máy chủ nào. Ở cuối màn hình [danh sách](#servers-lists), bộ chọn “**Lời mời kết bạn và nhóm**” quy định riêng cách xử lý chúng, miễn là chế độ “**Lời mời**” không để ở “**Tắt**”:

- “**Theo danh sách**” *(mặc định)*: được phép với danh sách chặn, bị xóa với danh sách cho phép.
- “**Luôn cho phép**”: được chấp nhận, bất kể danh sách.
- “**Luôn xóa**”: bị xóa, bất kể danh sách.

Không có Premium, chúng luôn theo danh sách.

:::tip
Nếu bạn rời màn hình của một bộ lọc mà bạn đã sửa nhưng chưa bật, RaidProtect đề nghị bạn bật nó trước khi rời đi (“**Để tắt**” được chọn sẵn).
:::

### Hình phạt {#servers-sanction}

Mỗi tin nhắn bị từ chối đều bị xóa. Trong “**Hình phạt cho tin nhắn bị xóa**”, hãy chọn thêm một hình phạt cho tác giả, hoặc “**Chỉ xóa tin nhắn**”. Với timeout, mute, jail hoặc cấm, hãy chọn cả thời lượng của nó.

Hình phạt được áp dụng tối đa một lần mỗi phút cho mỗi thành viên: một thành viên dán nhiều lời mời liên tiếp chỉ bị xử phạt một lần.

Nếu [AutoMod của Discord](./anti-spam.mdx#automod) đã chặn tin nhắn, sẽ không còn gì để xóa: chúng tôi chỉ áp dụng hình phạt của mình nếu nó nặng hơn hình phạt của Discord.

### Ngoại lệ {#servers-ignored}

Màn hình “**Ngoại lệ**” gom những gì bộ lọc luôn cho đi qua, tối đa 25 cho mỗi bộ chọn:

- “**Kênh và danh mục bị bỏ qua**”: ví dụ kênh đối tác của bạn. Không tin nhắn nào trong các kênh này, trong các luồng của chúng hay trong các kênh của các danh mục này bị xóa hay bị xử phạt. Các kênh thông báo và diễn đàn cũng có thể được chọn.
- “**Vai trò bị bỏ qua**”: không tin nhắn nào của một thành viên mang một trong các vai trò này bị xóa hay bị xử phạt.
- “**Thành viên bị bỏ qua**”: không tin nhắn nào của các thành viên này bị xóa hay bị xử phạt. Tiện cho một thành viên đội ngũ của bạn đăng lời mời của các đối tác mà không có quyền Quản lý tin nhắn.

Việc kiểm tra **tag máy chủ** hiển thị vẫn hoạt động trong các kênh bị bỏ qua: nó nhắm vào thành viên, không phải kênh mà họ viết.

### Danh sách máy chủ {#servers-lists}

Các danh sách có màn hình riêng: trong màn hình của bộ lọc, nhấp vào “**Cấu hình**” bên cạnh “**Danh sách**”. Màn hình này gom, từ trên xuống dưới, danh sách chặn và hai công tắc của nó, danh sách cho phép và hai công tắc của nó, rồi đến [lời mời kết bạn và nhóm](#servers-private).

Mỗi danh sách có bộ chọn riêng, “**Danh sách chặn**” và “**Danh sách cho phép**”, kèm số máy chủ nó chứa. Một bộ chọn thứ hai hiển thị phần tiếp theo của danh sách khi vượt quá 25 máy chủ.

1. Trong bộ chọn của danh sách, chọn “**Thêm máy chủ**”.
2. Dán một hoặc nhiều lời mời còn hiệu lực (ví dụ `discord.gg/vidu`), phân tách bằng dấu phẩy, dấu cách hoặc xuống dòng: tên và ID của từng máy chủ sẽ được đọc từ đó. ID đơn lẻ không được chấp nhận. Một lời mời không hợp lệ hoặc đã hết hạn sẽ được báo mà không chặn các lời mời khác.

Một máy chủ đã có sẽ đơn giản chuyển sang danh sách khác. Để gỡ máy chủ, hãy chọn chúng trong bộ chọn của danh sách chứa chúng.

**Giới hạn:** 25 máy chủ mỗi danh sách, 50 mỗi danh sách với [Premium](/vi/premium). Không có Premium, bộ chọn thứ hai bị làm mờ và thông báo thêm 25 chỗ; một máy chủ trở lại gói miễn phí vẫn giữ các mục của mình.

#### Công tắc của danh sách {#servers-switches}

Bốn công tắc bổ sung cho các danh sách mà không chiếm chỗ trong đó. Mỗi công tắc được hiểu như một mục của danh sách chứa nó: “**Bao gồm**” thêm nó vào, “**Gỡ**” bỏ nó ra. Dưới danh sách chặn:

- “**Máy chủ 18+**”: từ chối các lời mời đến máy chủ mà Discord đánh dấu 18+.
- “**Máy chủ dưới 1 000 thành viên**”: từ chối các lời mời đến các máy chủ nhỏ.

Dưới danh sách cho phép:

- “**Máy chủ đã xác minh**”: chấp nhận các lời mời đến máy chủ được Discord xác minh (thương hiệu, nhà phát hành, nhà sáng tạo) và các máy chủ chính thức của Discord, như Discord Town Hall và Discord Developers.
- “**Máy chủ trên 10 000 thành viên**”: chấp nhận các lời mời đến các máy chủ lớn.

Các công tắc của danh sách chặn chỉ có tác dụng nếu “**Lời mời**” ở danh sách chặn, và các công tắc của danh sách cho phép chỉ có tác dụng nếu nó ở danh sách cho phép (máy chủ đã xác minh cũng áp dụng cho các hành vi khác đặt ở danh sách cho phép). Một công tắc không có tác dụng sẽ báo điều đó dưới tên của nó. Tin nhắn chuyển tiếp, liên kết kênh và tag chỉ mang ID của máy chủ: ngưỡng thành viên và 18+ không áp dụng cho chúng. Máy chủ của bạn và các máy chủ của RaidProtect luôn được qua.

Với [Premium](/vi/premium), hai ngưỡng thành viên có thể tùy chỉnh: nút “**Cấu hình**” thay cho “**Bao gồm**” và mở một cửa sổ nơi bạn đánh dấu công tắc và nhập số thành viên (tối đa 1 000 000). Nếu để trống, ngưỡng trở về giá trị mặc định, 1 000 cho máy chủ nhỏ và 10 000 cho máy chủ lớn.

:::tip
Để chỉ cho phép lời mời của các đối tác, hãy đặt “**Lời mời**” ở “**Danh sách cho phép**” và thêm các đối tác của bạn vào danh sách cho phép. Một danh sách cho phép trống sẽ từ chối mọi lời mời đến các máy chủ khác.
:::

### Nhật ký {#servers-logs}

Mỗi hình phạt và mỗi lần cách ly đều được ghi trong [nhật ký kiểm duyệt](./moderation.mdx#logs) của bạn, kèm máy chủ và kênh liên quan. Một tin nhắn bị xóa mà không có hình phạt (“**Chỉ xóa tin nhắn**”) cũng được ghi lại. Các hình phạt xuất hiện trong [lịch sử hình phạt](./sanctions.mdx), với các lý do “Lời mời đến một máy chủ bị từ chối”, “Lời mời kết bạn hoặc nhóm bị từ chối” (Premium), “Tin nhắn chuyển tiếp hoặc liên kết kênh của một máy chủ bị từ chối” hoặc “Tag của một máy chủ bị từ chối”.

## 👤 Hồ sơ thành viên {#profile}

Các quy tắc **Hồ sơ thành viên** phát hiện những cái tên có vấn đề: ký hiệu để leo lên đầu danh sách thành viên, chữ cái cách điệu, bảng chữ cái khác, hoặc từ và regex do bạn chọn. Thành viên bị **Discord cách ly**: chừng nào tên còn khớp, họ không thể viết, thả biểu cảm hay vào kênh thoại. Việc cách ly được gỡ ngay khi họ đổi tên.

Discord chỉ chấp nhận **một quy tắc hồ sơ cho mỗi máy chủ**, tối đa 10 regex và 1.000 từ. RaidProtect xếp tất cả quy tắc hồ sơ của bạn vào đó, tối đa **10 quy tắc**: “**Quy tắc hồ sơ của Discord**” cho biết chỗ đã dùng. Với [Premium](/vi/premium), RaidProtect [tự áp dụng](#profile-raidprotect) những quy tắc không còn chỗ.

Để mở chúng, nhấp vào “**Cấu hình**” bên cạnh “**Hồ sơ thành viên**” trong Automod.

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

Hai thiết lập áp dụng cho tất cả quy tắc hồ sơ của bạn. Chúng được chọn ở đầu màn hình “**Hồ sơ thành viên**”:

| Thiết lập | Tác dụng |
| --- | --- |
| “**Vai trò được miễn trừ**” | Thành viên của chúng không bao giờ bị cách ly vì tên. Tối đa 20 vai trò. |
| “**Vai trò đổi tên**” | Được trao cho thành viên bị cách ly, và gỡ ngay khi tên của họ được sửa. Với quyền **Đổi biệt danh**, họ có thể tự sửa tên của mình. “**Tạo một cái cho tôi**” tạo một vai trò chỉ có quyền này. |

:::warning
Để trao vai trò đổi tên, RaidProtect cần quyền **Quản lý vai trò**, và vai trò của nó phải nằm trên vai trò đổi tên. Một vai trò có quyền kiểm duyệt, hoặc do một tích hợp quản lý, không bao giờ được trao. Màn hình sẽ báo nếu có vấn đề.
:::

### Cài đặt của một quy tắc {#profile-settings}

Nhấp vào một quy tắc trong “**Chỉnh sửa một quy tắc…**” để điều chỉnh tên, lý do, các từ được phép và, với quy tắc từ khóa hoặc regex, các ví dụ của nó. Một quy tắc từ khóa hoặc regex cũng có thể áp dụng một “**Hình phạt bổ sung**” ngoài việc cách ly, với lý do làm nội dung ghi chú. “**Không có, chỉ cách ly**” không xử phạt. Các quy tắc dựng sẵn chỉ cách ly, không xử phạt.

Các quy tắc hồ sơ trải qua cùng các [bước kiểm tra](#rules-checks) và cùng cách [lưu](#rules-save) như các quy tắc tin nhắn.

### Tự động đổi tên <span className="badge-premium">Premium</span> {#profile-rename}

Với [Premium](/vi/premium), RaidProtect có thể tự sửa biệt danh của một thành viên bị cách ly, nhờ đó việc cách ly được gỡ. Công tắc “**Tự động đổi tên**” nằm trên màn hình của từng quy tắc trong ba quy tắc dựng sẵn:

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

Với [Premium](/vi/premium), một quy tắc hồ sơ có thể có các vai trò được miễn trừ riêng, ngoài các vai trò được miễn trừ khỏi mọi quy tắc: nhấp vào “**Chỉnh sửa**” bên cạnh “**Từ được phép & Ngoại lệ**” trên màn hình của quy tắc. Discord không làm được điều này, nên RaidProtect tự áp dụng quy tắc đó, giống như những quy tắc không còn chỗ trong quy tắc hồ sơ của Discord.

Tên của thành viên được kiểm tra khi họ tham gia và mỗi khi thay đổi. Một tên bị từ chối sẽ khiến thành viên bị cách ly bằng [vai trò Jail](./sanctions.mdx#jail), và việc cách ly được gỡ ngay khi tên của họ không còn vấn đề. Nếu chưa cấu hình vai trò Jail, các quy tắc này không cách ly ai: màn hình sẽ báo điều đó.

### Quy tắc hồ sơ của quản trị viên {#profile-adopt}

Nếu một quản trị viên hoặc một bot khác đã tạo quy tắc hồ sơ của máy chủ, nó chiếm chỗ duy nhất: các quy tắc của bạn không vào được chừng nào nó còn tồn tại (với Premium, [RaidProtect áp dụng chúng](#profile-raidprotect)). Chọn nó trong “**Tiếp nhận quy tắc…**”: từ và regex của nó trở thành các quy tắc của bạn, các vai trò được miễn trừ của nó được miễn trừ khỏi tất cả quy tắc hồ sơ của bạn, và quy tắc gốc bị xóa khi lưu, ngay trước khi quy tắc của RaidProtect được tạo.

## 🛡️ Bộ lọc của Discord {#discord}

**Bộ lọc của Discord** là ba bộ lọc của AutoMod Discord, được cấu hình từ RaidProtect. Chính Discord áp dụng chúng: tin nhắn bị chặn trước khi được gửi và không ai nhìn thấy nó.

- **Spam nhắc tên**: chặn tin nhắn nhắc đến quá nhiều thành viên và vai trò cùng lúc.
- **Spam**: chặn các tin nhắn mà Discord nhận diện là spam. Chỉ Discord quyết định thế nào là spam.
- **Từ bị gắn cờ**: chặn các từ trong những danh sách mà Discord luôn cập nhật.

Để mở chúng, nhấp vào “**Cấu hình**” bên cạnh “**Bộ lọc của Discord**” trong Automod, rồi chọn một bộ lọc. Mỗi bộ lọc được bật bằng công tắc riêng. Một bộ lọc chưa từng được cấu hình sẽ bắt đầu ở trạng thái tắt.

:::warning
RaidProtect cần quyền **Quản lý máy chủ** để tạo và chỉnh sửa các quy tắc AutoMod của Discord.
:::

### Spam nhắc tên {#discord-mentions}

- “**Lượt nhắc mỗi tin nhắn**”: chọn tối đa 5, 10, 15, 20, 30 hoặc 50 lượt nhắc mỗi tin nhắn (mặc định 20), hoặc nhấp “**Tùy chỉnh**” để nhập bất kỳ số nào từ 1 đến 50. Mỗi thành viên và mỗi vai trò được tính một lần.
- “**Phát hiện raid nhắc tên**”: Discord cũng phát hiện các lượt nhắc dồn dập trải dài trên nhiều tin nhắn. Tính năng này được bật theo mặc định.

### Từ bị gắn cờ {#discord-words}

- “**Danh sách của Discord**”: chọn các danh sách cần chặn: “**Lời tục tĩu**”, “**Nội dung khiêu dâm**” và “**Lăng mạ và xúc phạm**”. Hai danh sách cuối được chọn theo mặc định.
- “**Từ được phép**”: những từ không bao giờ bị chặn, kể cả khi nằm trong một danh sách. Mỗi dòng một từ hoặc cách nhau bằng dấu phẩy, tối đa 60 ký tự mỗi từ và tối đa 1.000 từ. Ký tự đại diện `*` của Discord được chấp nhận.
- “**Từ được RaidProtect cho phép**”: những từ mà danh sách của Discord chặn nhầm trong ngôn ngữ của máy chủ. Với tiếng Pháp, một danh sách cho phép “retard” (nghĩa là “sự chậm trễ” trong tiếng Pháp) và mọi dạng của từ này. Hãy đánh dấu chọn danh sách trong cửa sổ từ được phép. RaidProtect luôn cập nhật các danh sách này: chúng theo phiên bản mới nhất với [Premium](/vi/premium), hoặc khi bạn nhấp vào “**Cập nhật quy tắc**” nếu không có Premium.
- “**Từ bị chặn nhiều nhất**” <span className="badge-premium">Premium</span>: 20 từ trong các danh sách của Discord đã chặn nhiều tin nhắn nhất trong 30 ngày qua. Chọn chúng trong “**Cho phép**” để thêm vào từ được phép của bạn. RaidProtect chỉ giữ từ đó, không bao giờ giữ tin nhắn.

### Thiết lập chung {#discord-common}

Mỗi bộ lọc có các thiết lập riêng:

| Thiết lập | Tác dụng |
|---|---|
| “**Ngoại lệ**” | Các vai trò (tối đa 20) và các kênh hoặc danh mục (tối đa 25) mà bộ lọc bỏ qua. Một danh mục bao gồm mọi kênh của nó. Discord không cho phép miễn trừ riêng một thành viên. |
| “**Thông báo cho tác giả**” | Thông báo mà Discord hiển thị cho tác giả của tin nhắn bị chặn. Để trống thì không hiển thị gì. |
| “**Kênh cảnh báo**” | Kênh mà Discord đăng một cảnh báo kèm tin nhắn bị chặn. Không có kênh thì không có cảnh báo. |
| “**Hình phạt**” | Hình phạt của RaidProtect được áp dụng khi Discord chặn một tin nhắn: cảnh cáo, timeout (mặc định 10 phút), mute, jail, đuổi, softban hoặc cấm. “**Không có, chỉ chặn tin nhắn**” thì không xử phạt. |

Các thay đổi được gửi đến Discord khi bạn lưu.

### Quy tắc đã tạo sẵn trong Discord {#discord-existing}

Discord chỉ cho phép một bộ lọc mỗi loại trên mỗi máy chủ. Nếu bạn đã cấu hình một bộ lọc trong phần cài đặt máy chủ, RaidProtect tiếp nhận nó cùng các thiết lập và tên của nó: chỉ chỉnh sửa, không bao giờ thay thế.

## Câu hỏi thường gặp {#faq}

### Làm sao để chặn liên kết trên máy chủ Discord của tôi?

Trong `/settings` > Bảo vệ > Automod > Liên kết, bật “**Chặn liên kết**”, thêm các [tên miền được phép](#links-domains) của bạn rồi lưu. Để cho các liên kết qua và chỉ xóa liên kết nguy hiểm, hãy bật [phân tích liên kết](#links-scan) thay vào đó.

### Các đối tác của tôi có còn chia sẻ được lời mời của họ không?

Có. Hãy thêm họ vào danh sách cho phép của bộ lọc Máy chủ khác, hoặc để họ ngoài danh sách chặn. Bạn cũng có thể [bỏ qua kênh](#servers-ignored) nơi bạn đăng các đối tác của mình.

### Điều gì xảy ra khi một thành viên bỏ tag bị từ chối?

Việc cách ly của họ được gỡ tự động.

### Người kiểm duyệt có bị lọc không?

Không. Các thành viên có quyền Quản lý máy chủ hoặc Quản lý tin nhắn không bao giờ bị bộ lọc Máy chủ khác nhắm đến.
