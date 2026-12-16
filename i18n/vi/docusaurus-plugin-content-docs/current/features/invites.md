---
title: Lời mời
description: "Lệnh /invites của RaidProtect hiển thị các lời mời của máy chủ Discord của bạn so với giới hạn 1 000, kèm thống kê của chúng, tạo các lời mời nâng cao và giữ máy chủ dưới giới hạn."
---

Discord không chấp nhận quá **1 000 lời mời** mỗi máy chủ: khi đạt đến con số này, không ai có thể tạo thêm nữa, kể cả thành viên lẫn đối tác của bạn. Lệnh `/invites` cho bạn biết máy chủ của bạn đang ở mức nào, ai tạo lời mời và lời mời nào thực sự được dùng, đồng thời tạo các lời mời với những thiết lập mà giao diện của Discord không cung cấp.

Dùng lệnh: ```/invites```

Phản hồi là tạm thời: chỉ mình bạn thấy, và không nhắc đến ai trong đó. Lệnh mặc định yêu cầu quyền **Quản lý máy chủ**, và RaidProtect cũng cần quyền này để đọc các lời mời.

## 📊 Thống kê lời mời {#stats}

Bảng “**Lời mời của máy chủ**” hiển thị số lời mời của máy chủ trên tổng 1 000. Khi máy chủ sắp chạm hoặc đã chạm giới hạn, một khung thông báo điều đó và nhắc bạn xóa các lời mời không cần thiết trong Cài đặt máy chủ > Lời mời.

Bên dưới, mục “**Thống kê**” cho biết chi tiết:

| Thống kê | Nội dung hiển thị |
|---|---|
| “**Thời hạn**” | Tỷ lệ lời mời không hết hạn, dưới dạng thanh đo, số lời mời có và không có thời hạn, và số lời mời hết hạn trong 24 giờ tới. |
| “**Lượt dùng**” | Tỷ lệ lời mời đã được dùng, dưới dạng thanh đo, tổng số lượt dùng và số lời mời chưa từng được dùng. |
| “**Được dùng nhiều nhất**” | 3 lời mời được dùng nhiều nhất, kèm số lượt dùng và người tạo của chúng. URL tùy chỉnh xuất hiện ở đây ngay khi nó đã được dùng ít nhất một lần. |
| “**Người tạo nhiều nhất**” | 3 thành viên đã mời được nhiều người nhất. Mỗi dòng cho cả hai con số: con số dùng để xếp hạng được in đậm, con số còn lại nằm trong ngoặc đơn. Nút bên cạnh tiêu đề xếp hạng hoặc “**Theo người được mời**” *(mặc định, tổng số lượt dùng các lời mời của họ)*, hoặc “**Theo lời mời**” đã tạo. |

### Biểu đồ 15 ngày {#chart}

Một biểu đồ hiển thị số lời mời được tạo mỗi ngày trong 15 ngày gần nhất, kèm tổng số, khoảng thời gian và ngày cao điểm. Dữ liệu được đọc từ nhật ký kiểm tra của Discord, nên các lời mời đã bị xóa sau đó cũng được tính. Nếu thiếu quyền **Xem nhật ký kiểm tra của máy chủ**, RaidProtect chỉ thấy các lời mời còn hoạt động, và biểu đồ sẽ ghi rõ điều này.

:::tip
Có nhiều lời mời không hết hạn và chưa từng được dùng? Chính chúng làm đầy giới hạn. Hãy xóa chúng trong Cài đặt máy chủ > Lời mời, và thay vào đó hãy tạo các lời mời có thời hạn. [Giới hạn tự động](#auto-limit) sẽ lo việc này cho bạn.
:::

## ➕ Tạo một lời mời {#create}

Nút “**Tạo lời mời**”, bên cạnh tiêu đề của bảng, mở một trình chỉnh sửa. Hãy chỉnh lời mời bằng các menu của nó, rồi nhấp vào “**Tạo**”.

| Thiết lập | Lựa chọn |
|---|---|
| “**Kênh**” | Kênh mà khách được mời sẽ vào: văn bản, thông báo, thoại, sân khấu, diễn đàn hoặc media. |
| “**Thời hạn**” | 30 phút, 1 giờ, 6 giờ, 12 giờ, 1 ngày, 7 ngày *(mặc định)* hoặc Không bao giờ, hoặc “**Tùy chỉnh**”: một khoảng thời gian từ 1 phút đến 7 ngày, ví dụ `2h30m` hoặc `3d`. |
| “**Số lượt dùng tối đa**” | Không giới hạn *(mặc định)*, 1, 5, 10, 25, 50 hoặc 100 lượt dùng, hoặc “**Tùy chỉnh**”: một số từ 1 đến 100. |
| “**Vai trò cấp khi vào**” | Các vai trò mà một thành viên tham gia qua lời mời này sẽ nhận được. |
| “**Tư cách thành viên tạm thời**” | Khi bật, một thành viên vào qua lời mời này sẽ bị đuổi khi ngắt kết nối, trừ khi đã nhận một vai trò trong thời gian đó. |
| “**Danh sách người dùng**” | Không bắt buộc: chỉ những người dùng này mới có thể dùng lời mời. Danh sách được điền khi nhấp vào “**Tạo**”. |

**Danh sách người dùng:** trong cửa sổ mở ra khi tạo, hãy dán các [ID](../guides/id.mdx) cách nhau bằng dấu phẩy, hoặc đính kèm một tệp `.csv` hoặc `.txt` với mỗi dòng một ID, kể cả với người dùng không có trong máy chủ. Để trống để mọi người đều có thể dùng. Discord áp dụng danh sách ở chế độ nền: có thể mất vài giây mới có hiệu lực.

Sau khi lời mời được tạo, RaidProtect tóm tắt các thiết lập của nó: kênh, thời hạn, lượt dùng, vai trò và danh sách người dùng.

:::warning Vai trò bị từ chối
Một lời mời không bao giờ cấp một vai trò mang quyền nhạy cảm (quản trị viên, quản lý, kiểm duyệt…), kể cả khi chính chủ sở hữu tạo lời mời: [kiểm tra bảo mật](./audit.md) sẽ báo ngay một lời mời như vậy. Trình chỉnh sửa từ chối vai trò đó và nêu tên các quyền liên quan.
:::

:::info
Để tạo một lời mời, bạn cần quyền **Tạo lời mời** trong kênh đã chọn, và RaidProtect cũng vậy. Nút bị làm mờ khi máy chủ đã đạt 1 000 lời mời.
:::

## 🔢 Giới hạn tự động <span className="badge-premium">Premium</span> {#auto-limit}

Khi đã đạt 1 000 lời mời, không ai có thể tạo thêm nữa: không phải thành viên muốn rủ một người bạn vào kênh thoại của mình, không phải đội ngũ của bạn, cũng không phải đối tác của bạn. Giới hạn tự động giữ máy chủ dưới mức 1 000 của Discord: ai cũng vẫn có thể tạo lời mời khi cần, mà không ai phải dọn dẹp.

Trong bảng của `/invites`, hãy chọn giới hạn trong bộ chọn của mục “**Giới hạn tự động**”: “**Đã tắt**” *(mặc định)*, tối đa 999, 990 hoặc 950 lời mời.

Khi vượt giới hạn, mỗi lời mời mới sẽ xóa một lời mời cũ, dù lời mời đó được tạo bằng `/invites`, từ Discord hay bởi một bot khác:

- **lời mời cũ nhất và ít được dùng nhất bị xóa trước.** Một lời mời đã 300 ngày tuổi và chưa từng được dùng sẽ bị xóa trước rất lâu so với một lời mời cùng tuổi đã được dùng 50 lần;
- **không bao giờ bị xóa**: URL tùy chỉnh, lời mời chưa đầy một ngày tuổi, lời mời của RaidProtect cho máy chủ của bạn, và lời mời vừa được tạo.

Mỗi lần xóa đều được ghi vào nhật ký kiểm tra của Discord. Nếu bạn có một kênh [nhật ký](./logs.md) máy chủ, RaidProtect sẽ tóm tắt mỗi lượt tại đó: các lời mời đã bị xóa, và số lời mời vẫn còn vượt giới hạn vì không có đủ lời mời đủ cũ.

:::tip
Máy chủ đã vượt giới hạn bạn chọn? Bảng sẽ cho biết: ở lần tạo lời mời tiếp theo, RaidProtect sẽ xóa các lời mời cũ nhất và ít được dùng nhất để quay về dưới giới hạn.
:::

:::warning
Nếu thiếu quyền **Quản lý máy chủ**, RaidProtect không thể xóa lời mời nào, và bảng sẽ báo điều đó.
:::

## 🛡️ Chống spam lời mời {#antispam}

Một thành viên tạo quá nhiều lời mời trong thời gian ngắn sẽ bị phạt, và các lời mời trong loạt đó bị xóa. Thiết lập này mở được từ `/invites` hoặc từ chống spam trong `/settings`: xem [Chống spam lời mời](./anti-spam.mdx#invites).

## 🧹 Prune lời mời <span className="badge-experiment">Thử nghiệm</span> {#prune}

Prune đang được thử nghiệm trên một số máy chủ. Nút “**Prune**”, bên dưới bảng, xóa cùng lúc các lời mời thỏa **tất cả** điều kiện đã chọn:

| Điều kiện | Lời mời được chọn |
|---|---|
| “**Người tạo lời mời**” | “**Đã rời máy chủ**”, “**Không có vai trò nào**”, hoặc “**Không có vai trò nào trong danh sách**”: khi đó hãy chọn các vai trò. Mặc định là “**Bất kỳ người tạo nào**”. |
| “**Kênh của lời mời**” | Chỉ các lời mời dẫn đến kênh này. |
| “**Chưa từng dùng**” | Các lời mời chưa từng được dùng. |
| “**Không hết hạn**” | Các lời mời không bao giờ hết hạn. |
| “**Tạm thời**” | Các lời mời cấp tư cách thành viên tạm thời. |
| “**Độ cũ và lượt dùng**” | Các lời mời cũ hơn một số ngày, hoặc được dùng nhiều hơn một số lần. |

“**Xem trước**” đếm các lời mời bị ảnh hưởng và hiển thị một vài lời mời trong số đó, kèm người tạo, lượt dùng và kênh của chúng. Không có gì bị xóa trước khi bạn nhấp vào “**Xóa N lời mời**”. Việc xóa vẫn tiếp tục dù bạn đóng tin nhắn: bản tóm tắt sẽ gửi vào tin nhắn và vào nhật ký của máy chủ. URL tùy chỉnh không bao giờ bị xóa.

| | Miễn phí | <span className="badge-premium">Premium</span> |
|---|---|---|
| Tần suất | Một lượt prune mỗi tuần | Một lượt prune mỗi ngày |
| Số lời mời mỗi lượt prune | Tối đa 100: ít được dùng nhất trước, rồi đến cũ nhất | Không giới hạn |

## Câu hỏi thường gặp {#faq}

### Điều gì xảy ra khi một máy chủ đạt 1 000 lời mời?

Discord từ chối mọi lời mời mới: thành viên, đội ngũ hay đối tác của bạn đều không thể tạo thêm cho đến khi bạn xóa bớt. `/invites` cảnh báo bạn khi sắp chạm giới hạn. Hãy xóa các lời mời không cần thiết trong Cài đặt máy chủ > Lời mời, hoặc bật [giới hạn tự động](#auto-limit) để không bao giờ chạm đến giới hạn nữa.

### Tại sao biểu đồ không hiển thị các lời mời đã bị xóa?

RaidProtect đọc chúng từ nhật ký kiểm tra của Discord, việc này cần quyền **Xem nhật ký kiểm tra của máy chủ**. Nếu không có quyền đó, chỉ các lời mời còn hoạt động được tính.

### Có thể dành riêng một lời mời cho một số người không?

Có: khi tạo, hãy điền danh sách người dùng bằng ID của họ, hoặc đính kèm một tệp. Chỉ những người dùng này mới có thể tham gia bằng lời mời đó.

### Lời mời của một thành viên bị cấm có còn hoạt động không?

Có, chừng nào chưa ai xóa chúng: chúng vẫn tiếp tục đưa người mới vào máy chủ. RaidProtect có thể [xóa các lời mời của một thành viên bị phạt](./sanctions.mdx#delete-invites), khi được yêu cầu hoặc, với Premium, sau mỗi hình phạt bạn chọn.

### Làm sao kiểm tra một lời mời của máy chủ khác?

Dùng [`/inviteinfo`](./utilities.mdx#inviteinfo): lệnh này phân tích một lời mời trước khi bạn nhấp vào nó.
