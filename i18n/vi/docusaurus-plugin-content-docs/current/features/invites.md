---
title: Lời mời
description: "Lệnh /invites của RaidProtect hiển thị các lời mời của máy chủ Discord của bạn so với giới hạn 1 000, kèm thống kê của chúng, và tạo các lời mời nâng cao."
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
| “**Được dùng nhiều nhất**” | 3 lời mời được dùng nhiều nhất, kèm số lượt dùng và người tạo của chúng. |
| “**Người tạo nhiều nhất**” | 3 thành viên đã mời được nhiều người nhất. Mỗi dòng cho cả hai con số: con số dùng để xếp hạng được in đậm, con số còn lại nằm trong ngoặc đơn. Nút bên cạnh tiêu đề xếp hạng hoặc “**Theo người được mời**” *(mặc định, tổng số lượt dùng các lời mời của họ)*, hoặc “**Theo lời mời**” đã tạo. |

### Biểu đồ 15 ngày {#chart}

Một biểu đồ hiển thị số lời mời được tạo mỗi ngày trong 15 ngày gần nhất, kèm tổng số, khoảng thời gian và ngày cao điểm. Dữ liệu được đọc từ nhật ký kiểm tra của Discord, nên các lời mời đã bị xóa sau đó cũng được tính. Nếu thiếu quyền **Xem nhật ký kiểm tra của máy chủ**, RaidProtect chỉ thấy các lời mời còn hoạt động, và biểu đồ sẽ ghi rõ điều này.

:::tip
Có nhiều lời mời không hết hạn và chưa từng được dùng? Chính chúng làm đầy giới hạn. Hãy xóa chúng trong Cài đặt máy chủ > Lời mời, và thay vào đó hãy tạo các lời mời có thời hạn.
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

## Câu hỏi thường gặp {#faq}

### Điều gì xảy ra khi một máy chủ đạt 1 000 lời mời?

Discord từ chối mọi lời mời mới: thành viên, đội ngũ hay đối tác của bạn đều không thể tạo thêm cho đến khi bạn xóa bớt. `/invites` cảnh báo bạn khi sắp chạm giới hạn.

### Tại sao biểu đồ không hiển thị các lời mời đã bị xóa?

RaidProtect đọc chúng từ nhật ký kiểm tra của Discord, việc này cần quyền **Xem nhật ký kiểm tra của máy chủ**. Nếu không có quyền đó, chỉ các lời mời còn hoạt động được tính.

### Có thể dành riêng một lời mời cho một số người không?

Có: khi tạo, hãy điền danh sách người dùng bằng ID của họ, hoặc đính kèm một tệp. Chỉ những người dùng này mới có thể tham gia bằng lời mời đó.

### Làm sao kiểm tra một lời mời của máy chủ khác?

Dùng [`/inviteinfo`](./utilities.mdx#inviteinfo): lệnh này phân tích một lời mời trước khi bạn nhấp vào nó.
