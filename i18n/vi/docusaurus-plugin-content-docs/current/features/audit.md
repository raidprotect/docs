---
title: "Kiểm tra bảo mật máy chủ Discord bằng /audit"
heading: "Kiểm tra bảo mật: tìm lỗ hổng của máy chủ"
sidebar_label: Kiểm tra bảo mật
description: "Kiểm tra độ an toàn của máy chủ Discord với /audit: điểm trên 100, danh sách lỗ hổng và nút sửa hầu hết chúng chỉ với một cú nhấp."
keywords: ["server an toàn", "kiểm tra bảo mật", "quyền nguy hiểm", "lỗ hổng", "chẩn đoán server"]
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

Chỉ cần thừa một quyền ở `@everyone` hoặc một [vai trò quản trị viên không được bảo vệ](/learn/least-privilege) là máy chủ Discord đã gặp nguy hiểm, và những lỗ hổng này rất dễ bị bỏ sót. **Kiểm tra bảo mật** của RaidProtect phân tích cấu hình máy chủ của bạn, liệt kê các lỗ hổng và đề xuất sửa hầu hết chỉ với một cú nhấp.

<AuditMockup />

<InBrief>

- <BotIcon name="Search" />**Công dụng:** tìm các thiết lập nguy hiểm của máy chủ và sửa chúng.
- <BotIcon name="TrendingUp" />**Kết quả:** điểm trên 100 và một hạng, từ S đến E.
- <BotIcon name="SupportsCommand" />**Lệnh:** `/audit`

</InBrief>

## <BotIcon name="Search" />Chạy kiểm tra bảo mật {#working}

<Command name="/audit" />

Chỉ bạn thấy báo cáo (phản hồi ẩn). RaidProtect chấm cho máy chủ của bạn một **điểm tổng trên 100**, kèm một hạng (từ **S** đến **E**) và một đánh giá:

| Điểm | Đánh giá |
|---|---|
| Từ 90 trở lên | **Xuất sắc** |
| Từ 70 trở lên | **Tốt** |
| Từ 40 trở lên | **Cần cải thiện** |
| Dưới 40 | **Nghiêm trọng** |

Báo cáo chia thành ba nhóm, mỗi nhóm có điểm riêng: **Cấu hình máy chủ**, **Vai trò** và **Kênh**.

- “**Chi tiết**” hiển thị kết quả của từng mục kiểm tra trong một nhóm.
- “**Quay lại**” trở về báo cáo.
- “**Làm mới**” chạy lại phân tích sau khi bạn thay đổi.

### Các mục kiểm tra được thực hiện {#checks}

Các mục kiểm tra **mang tính tham khảo** có trong báo cáo nhưng không ảnh hưởng đến điểm.

| Nhóm | Tính vào điểm | Tham khảo |
|---|---|---|
| **Cấu hình máy chủ** | Mức độ xác minh, bộ lọc nội dung phản cảm, xác thực hai yếu tố (2FA) cho kiểm duyệt, thông báo mặc định, cảnh báo raid | DM Lock (máy chủ công khai), số lượng bot |
| **Vai trò** | Quyền của `@everyone`, vai trò tự nhận, vai trò được cấp qua lời mời, vai trò quản trị viên | Bot quản trị viên |
| **Kênh** | Quyền kênh của `@everyone`, quyền kênh dư thừa | Quyền biểu đạt của vai trò đội ngũ, [webhook](/learn/discord-webhook) cũ |

Một vài chi tiết về các mục kiểm tra này:

- **DM Lock (máy chủ công khai)**: chỉ xuất hiện trên máy chủ cộng đồng hoặc công khai.
- **Vai trò tự nhận**: là những vai trò thành viên có được mà không cần người kiểm duyệt. Báo cáo cho biết nguồn của chúng: màn hình chào mừng của Discord, [vai trò tự động](./onboarding.md#autorole) của RaidProtect, boost, đăng ký, tích hợp hoặc vai trò liên kết.
- **Quyền biểu đạt của vai trò đội ngũ**: một vai trò có quyền kiểm duyệt và, ở một số kênh, có các quyền biểu đạt (viết, nói…) vốn đã được cấp ở nơi khác. Chúng tôi giữ lại vì chúng cho phép đội ngũ phát biểu trong lúc [`/lock`](./channel-lock.md) hoặc ở cấp 1 của [DISCON](./discon.md). Hãy kiểm tra từng vai trò được liệt kê có đúng là vai trò đội ngũ không: nếu không, nó sẽ thoát khỏi việc khóa.

### Khi kiểm tra không thấy hết {#incomplete}

- **Thiếu quyền:** nếu RaidProtect thiếu quyền để hoạt động đúng, một cảnh báo hiện ra bên cạnh điểm. Mục kiểm tra cần một quyền còn thiếu (ví dụ Quản lý webhook) được đánh dấu là chưa đánh giá.
- **Kênh không nhìn thấy:** nếu RaidProtect không thấy một số kênh, báo cáo hiện một khung “**Phân tích chưa đầy đủ**”. Các kênh đó không được phân tích và điểm chỉ tính trên phần còn lại.

## <BotIcon name="Custom" />Sửa lỗ hổng chỉ với một cú nhấp {#fix}

Các mục kiểm tra có thể được sửa tự động sẽ hiển thị nút “**Sửa**”:

| Mục kiểm tra | Cách sửa được áp dụng |
|---|---|
| Mức độ xác minh | Đặt mức độ xác minh của máy chủ thành **Trung bình** (“Trung bình” trở lên là đạt, “Thấp” cho một cảnh báo, “Không có” là không đạt) |
| Bộ lọc nội dung phản cảm | Bật bộ lọc cho **tất cả thành viên** |
| Thông báo mặc định | Đặt thông báo mặc định thành **chỉ @mentions** |
| Quyền của `@everyone` | Gỡ các quyền nhạy cảm khỏi vai trò `@everyone` |
| Quyền kênh dư thừa | Mở danh sách các kênh cần dọn, rồi “**Sửa tất cả**” |

Với **vai trò quản trị viên**, không có cách sửa tự động: bản kiểm tra đề xuất bảo vệ chúng bằng các nút “**Tích hợp**” hoặc “**Tích hợp tất cả**”, vốn thêm chúng vào [Authentification Manager](./authentication-manager.mdx).

:::warning
Để áp dụng các cách sửa, RaidProtect phải có các quyền `Quản lý máy chủ` và `Quản lý vai trò`.
:::

### Quyền kênh dư thừa {#redundant}

Một quyền kênh là **dư thừa** khi nó không thay đổi gì: nó đã được cấp ở cấp máy chủ, đã được cấp bởi quyền `@everyone` của kênh, hoặc là một lệnh từ chối không có tác dụng. Khi bạn muốn đổi nó, bạn phải sửa ở nhiều nơi thì mới thực sự có hiệu lực, và rất dễ bỏ sót một nơi.

Danh sách nêu chi tiết, từng kênh một, mỗi quyền và lý do nó dư thừa:

- Nút “**Bỏ qua**” của một kênh gỡ nó khỏi danh sách, khỏi điểm và khỏi “**Sửa tất cả**”. Bạn có thể khôi phục nó từ “**Mục đã bỏ qua**”.
- Sửa một danh mục cũng sửa các kênh được đồng bộ với nó.
- Quyền của một vai trò **Quản trị viên** được liệt kê riêng, trong “**Không có tác dụng với vai trò Administrateur**”: Discord bỏ qua chúng, và chúng tôi không bao giờ gỡ chúng, vì chúng sẽ có hiệu lực nếu vai trò đó mất quyền Quản trị viên.

Phân tích có tính đến các lần khóa đang diễn ra, bằng [`/lock`](./channel-lock.md) hoặc bằng [DISCON](./discon.md).

## <BotIcon name="Success" />Bỏ qua một cảnh báo có chủ ý {#ignore}

Một số cảnh báo là lựa chọn có chủ đích: một vai trò quản trị viên đáng tin, một quyền được để lại cho `@everyone` một cách có chủ ý, v.v.

1. Mở “**Chi tiết**” của nhóm.
2. Nhấp “**Đánh dấu là OK**”.
3. Chọn mục, rồi “**Bỏ qua**”.

Cảnh báo đã bỏ qua biến mất khỏi báo cáo và không còn ảnh hưởng đến điểm. Nút “**Mục đã bỏ qua**” hiển thị danh sách bất cứ lúc nào: “**Khôi phục**” đưa một mục trở lại phân tích, “**Khôi phục tất cả**” đưa tất cả trở lại.

## Câu hỏi thường gặp {#faq}

### Làm sao biết máy chủ Discord của tôi có an toàn không?

Chạy lệnh `/audit` của RaidProtect. Lệnh kiểm tra cấu hình máy chủ, vai trò và kênh, rồi cho điểm trên 100: từ 90 là xuất sắc, dưới 40 là nghiêm trọng. Bạn cần quyền `Quản trị viên`.

### Làm sao bảo mật máy chủ Discord?

Hãy bắt đầu với [các thiết lập thiết yếu](/learn/secure-discord-server), mà kiểm tra bảo mật xem xét một phần: mức độ xác minh “**Trung bình**” trở lên, bộ lọc nội dung phản cảm bật cho mọi thành viên, xác thực hai yếu tố bắt buộc với kiểm duyệt và không có quyền nhạy cảm nào ở `@everyone`. Sau đó hãy bảo vệ các vai trò quản trị viên bằng [Authentication Manager](./authentication-manager.mdx).

### Nên gỡ những quyền nào của `@everyone` trên Discord?

Tất cả quyền dùng để quản lý hoặc kiểm duyệt, vì mọi thành viên của máy chủ đều hưởng chúng: Quản trị viên, Quản lý máy chủ, Quản lý vai trò, Quản lý kênh, Quản lý webhook, Quản lý tin nhắn, Quản lý luồng, Quản lý biệt danh, Quản lý biểu cảm, Quản lý sự kiện, Cấm thành viên, Đuổi thành viên, Timeout thành viên, Xem nhật ký kiểm tra và Nhắc đến `@everyone`. Đây là nguyên tắc [đặc quyền tối thiểu](/learn/least-privilege). Kiểm tra bảo mật phát hiện chúng ở mục “**Quyền của `@everyone`**”, và nút “**Sửa**” sẽ gỡ chúng. Nó cũng kiểm tra các quyền cấp cho `@everyone` ở từng kênh.

### Vì sao kiểm tra bảo mật hiện “Phân tích chưa đầy đủ”?

RaidProtect không thấy một số kênh của máy chủ bạn. Các kênh đó không được phân tích và điểm chỉ tính trên phần còn lại. Hãy cho RaidProtect quyền truy cập các kênh đó, rồi nhấp “**Làm mới**”.

### Vì sao mức độ xác minh “Trung bình” là đủ?

Mức “Trung bình” đã loại các tài khoản được tạo cách đây chưa đến 5 phút, điều này chặn phần lớn các tài khoản dùng một lần. Vì vậy đó là mức mà nút “**Sửa**” áp dụng.

### Vì sao kiểm tra bảo mật không gỡ quyền kênh của các vai trò quản trị viên?

Discord bỏ qua quyền kênh của một vai trò có quyền Quản trị viên. Chúng tôi liệt kê riêng mà không gỡ chúng: chúng sẽ có hiệu lực trở lại nếu vai trò đó mất quyền Quản trị viên.

### Tôi có thể loại một kênh khỏi phân tích quyền dư thừa không?

Có: nhấp vào “**Bỏ qua**” bên cạnh kênh trong danh sách quyền dư thừa. Kênh đó không còn được tính vào điểm và bạn có thể khôi phục nó từ các mục đã bỏ qua.
