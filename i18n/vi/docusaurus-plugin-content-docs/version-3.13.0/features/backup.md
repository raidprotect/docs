---
title: Sao lưu
description: "Sao lưu của RaidProtect lưu lại cấu trúc máy chủ Discord của bạn (kênh, vai trò, quyền, thiết lập, emoji) và khôi phục chỉ với vài cú nhấp sau một cuộc raid hoặc một sai sót."
---

Một **bản sao lưu** lưu lại cấu trúc máy chủ của bạn tại một thời điểm: danh mục, kênh, vai trò, quyền của kênh, cài đặt máy chủ, emoji, sticker và âm thanh. Sau một cuộc raid, một tài khoản nhân viên bị chiếm quyền hoặc một thao tác nhầm, bạn khôi phục nó ngay từ Discord: RaidProtect tạo lại những gì còn thiếu, hoặc đưa cả máy chủ về như cũ.

## ⚙️ Mở phần sao lưu {#open}

1. Dùng lệnh `/backup`, hoặc [lệnh `/settings`](../setup.md#settings) rồi mở thẻ “**Tiện ích**”.
2. Trong `/settings`, nhấp vào “**Cấu hình**” bên cạnh “**Sao lưu**”.

Menu liệt kê các bản sao lưu của máy chủ, mỗi bản gồm tên, ngày, số kênh và số vai trò, mã định danh (như `b_4J3`) và người đã tạo. Một biểu tượng xuất hiện sau tên của bản sao lưu khi máy chủ đã thay đổi kể từ đó. Menu cũng cho biết [ai có thể khôi phục](#access) và [lịch sử khôi phục](#history).

Tạo và đổi tên một bản sao lưu cần quyền “**Quản trị viên**”. Chỉ những người có thể [khôi phục](#access) nó mới xóa được nó.

## 💾 Tạo một bản sao lưu {#create}

1. Trong `/backup`, nhấp vào “**Tạo**”.
2. Đặt tên cho bản sao lưu, hoặc để trống ô này để nó mang tên “Sao lưu”: ngày của bản sao lưu luôn hiện bên cạnh.

Một bản sao lưu được giữ cho đến khi bạn xóa nó.

**Giới hạn:** 1 bản sao lưu khi không có Premium, 5 bản với [Premium](/vi/premium). Khi đã đạt giới hạn, hãy xóa một bản sao lưu để tạo bản khác.

| Được lưu trong bản sao lưu | Không được lưu |
| --- | --- |
| Danh mục và kênh, kèm quyền của chúng (overrides) | Tin nhắn |
| Vai trò, kèm quyền và thứ tự của chúng | Thành viên và vai trò của họ |
| Cài đặt máy chủ (tên, thông báo, kênh hệ thống…) | Quyền sở hữu máy chủ |
| Emoji, sticker và âm thanh | Các tệp mà Discord không còn giữ |

RaidProtect không sao chép hình ảnh: một emoji, sticker, âm thanh hay biểu tượng máy chủ sẽ trở lại miễn là Discord còn giữ tệp gốc. Nếu không, kết quả khôi phục sẽ cho bạn biết.

## 🔎 Chi tiết một bản sao lưu {#card}

Nhấp vào “**Mở**” bên cạnh một bản sao lưu để xem ngày của nó, người đã tạo và nội dung (danh mục, kênh, vai trò).

Phần “**Từ bản sao lưu này**” đếm những gì đã thay đổi trên máy chủ kể từ đó: kênh và vai trò được tạo, bị xóa hoặc bị sửa, cài đặt máy chủ bị sửa, thứ tự kênh hoặc vai trò bị đổi, emoji, sticker và âm thanh bị sửa.

Có ba nút:

- “**Khôi phục**” mở [bản xem trước khôi phục](#restore), ở chế độ “**Tạo lại và đưa về như trước**”. Một thành viên không thể khôi phục sẽ thấy lý do ở phía trên bản sao lưu, và nút bị làm mờ.
- “**Đổi tên**” thay đổi tên của bản sao lưu.
- “**Xóa**” gỡ bản sao lưu sau khi bạn xác nhận. Một bản sao lưu đã xóa không thể lấy lại. Chỉ những người có thể khôi phục mới có nút này.

## ♻️ Khôi phục một bản sao lưu {#restore}

Việc khôi phục luôn bắt đầu bằng một **bản xem trước**: RaidProtect so sánh máy chủ với bản sao lưu và liệt kê những gì nó sẽ làm, mà không thay đổi gì.

### Ba chế độ {#modes}

Chọn chế độ trong menu “**Chế độ**” của bản xem trước:

| Chế độ | RaidProtect làm gì |
| --- | --- |
| **Tạo lại những gì còn thiếu** | Tạo lại các danh mục, kênh, vai trò, emoji, sticker và âm thanh đã bị xóa. Không có gì bị xóa hay đổi tên: những gì được tạo sau bản sao lưu vẫn được giữ. |
| **Tạo lại và đưa về như trước** | Tạo lại những gì còn thiếu và đưa những gì đang có về như trong bản sao lưu: tên, quyền, thứ tự kênh và vai trò, cài đặt máy chủ. Không có gì bị xóa. |
| **Thay thế máy chủ** | Đưa máy chủ về giống bản sao lưu: tạo lại những gì còn thiếu, trả lại như cũ những gì đã bị sửa, xóa những gì được tạo sau đó và khôi phục thứ tự kênh và vai trò. Biểu tượng, biểu ngữ và các hình ảnh của máy chủ cũng trở lại. |

Để thay thế máy chủ, hãy gõ lại tên máy chủ, rồi nhấp vào “**Xác nhận**”, hoặc vào “**Giữ nguyên máy chủ**” để bỏ qua.

:::danger
Việc thay thế không thể hoàn tác. Một kênh bị xóa sẽ mất tin nhắn, và một vai trò bị xóa sẽ bị gỡ khỏi các thành viên của nó.
:::

### Chỉ khôi phục một phần {#partial}

Trong bản xem trước, menu “**Mục**” giới hạn việc khôi phục ở các vai trò, kênh và danh mục mà bạn chọn. Một kênh kéo theo danh mục của nó. Phần còn lại của máy chủ không bị đụng đến.

Emoji, sticker, âm thanh và hình ảnh của máy chủ chỉ trở lại khi khôi phục toàn bộ.

### Những gì bản xem trước báo {#blocked}

Trước khi bắt đầu bất cứ điều gì, bản xem trước cho biết những gì sẽ không làm được:

- một vai trò nằm trên vai trò của RaidProtect không thể được tạo lại, sửa hay xóa. Hãy nâng vai trò của RaidProtect lên, rồi nhấp vào “**Làm mới**”;
- một vai trò nằm trên vai trò cao nhất của bạn thì bạn không thể tạo lại, sửa hay xóa. Chủ sở hữu máy chủ, hoặc một thành viên có vai trò cao hơn, có thể làm việc đó;
- các vai trò của RaidProtect giữ nguyên quyền hiện tại và không bao giờ bị xóa;
- vai trò của một bot, một tích hợp hoặc của lượt boost không thể tạo lại: chỉ Discord tạo ra nó;
- một máy chủ cộng đồng luôn giữ kênh quy tắc và kênh cập nhật của nó;
- RaidProtect không cấp một quyền mà chính nó không có, và không gỡ một quyền mà nó không có;
- nếu có kênh đặt quyền “**Quản lý quyền**” trong overrides của chúng, RaidProtect cần quyền “**Quản trị viên**”: Discord chỉ cho phép quản trị viên làm việc này. Hãy cấp quyền đó cho vai trò của RaidProtect trong Cài đặt máy chủ > Vai trò, rồi chạy lại bản xem trước.

Bản xem trước cũng cảnh báo khi một vai trò được tạo lại hoặc bị sửa sẽ nhận các quyền nguy hiểm, nhất là khi **tất cả thành viên của máy chủ** (@everyone) nhận chúng. Chỉ tiếp tục nếu bạn biết các quyền này đến từ đâu.

Bản xem trước cũng cho biết khi nào một kênh được tạo lại sẽ trống, và những thiết lập nào của RaidProtect sẽ theo những gì được tạo lại.

### Các thiết lập của RaidProtect đi theo {#rewire}

Khi một kênh hoặc vai trò mà RaidProtect đang dùng được tạo lại, thiết lập nhắm đến nó sẽ chuyển sang bản được tạo lại: vai trò jail hoặc vai trò mute của [hình phạt](./sanctions.mdx), các kênh của [nhật ký](./logs.md), kênh và vai trò của [captcha](./captcha.md), các vai trò và kênh bị bỏ qua bởi [chống spam](./anti-spam.mdx) và [automod](./automod.md), cùng những thiết lập khác. Kết quả cho biết có bao nhiêu thiết lập đã đi theo.

Nếu kênh captcha đã biến mất, captcha đã tự tắt: hãy bật lại trong `/settings`.

### Trong lúc khôi phục {#progress}

RaidProtect thực hiện khoảng một thay đổi mỗi giây, từng bước một: vai trò, danh mục và kênh, quyền của kênh, thứ tự, cài đặt máy chủ, rồi emoji, sticker và âm thanh. Việc khôi phục vẫn tiếp tục nếu bạn đóng tin nhắn. Bản tóm tắt sẽ đến trong tin nhắn (tối đa 14 phút) và trong kênh [nhật ký RaidProtect](./moderation.mdx#logs), kèm chi tiết những gì đã làm: vai trò và kênh được tạo lại, đưa về như trước hoặc bị xóa, thứ tự được khôi phục…

- “**Hủy khôi phục**” dừng việc này lại. Những gì đã làm xong vẫn giữ nguyên.
- Mỗi máy chủ chỉ khôi phục một lần tại một thời điểm.
- Các lần khôi phục đi qua một hàng đợi chung, nơi các máy chủ Premium được ưu tiên.
- Không có Premium, 10 phút một lần khôi phục. Với [Premium](/vi/premium), không phải chờ.

Nếu Discord từ chối nhiều thay đổi liên tiếp (chẳng hạn một quyền bị gỡ khỏi RaidProtect), việc khôi phục sẽ dừng lại. Kết quả liệt kê các lỗi và lý do: hãy sửa điều đang cản trở, rồi chạy lại bản xem trước để tìm phần còn lại.

## 🔐 Ai có thể khôi phục {#access}

Một lần khôi phục sẽ tạo lại, sửa hoặc xóa kênh và vai trò. Theo mặc định, **chỉ chủ máy chủ** mới có thể bắt đầu một lần khôi phục.

Chủ máy chủ có thể mở quyền này cho quản trị viên từ “**Ai có thể khôi phục**”, trong `/backup`:

| Lựa chọn | Ai khôi phục |
| --- | --- |
| **Chỉ chủ máy chủ** | Không ai khác ngoài chủ máy chủ. Đây là thiết lập mặc định. |
| **Quản trị viên** | Chủ máy chủ và tất cả quản trị viên của máy chủ. |

:::warning
Một tài khoản quản trị viên bị chiếm quyền có thể thay thế máy chủ bằng một bản sao lưu. Chỉ mở quyền khôi phục cho những quản trị viên bạn tin tưởng.
:::

Những người có thể khôi phục một bản sao lưu cũng là những người duy nhất có thể xóa nó.

## 📜 Lịch sử khôi phục {#history}

Nút “**Lịch sử**” trong `/backup` hiển thị 10 lần khôi phục gần nhất của máy chủ, từ mới nhất đến cũ nhất: bản sao lưu và chế độ đã dùng, số thay đổi đã thực hiện và số lỗi, người đã bắt đầu và thời điểm.

Mỗi lần khôi phục có một mã định danh (như `r_8KQ2ZD`), được ghi trong lý do của các thay đổi trong nhật ký hoạt động của Discord.

[Nhật ký máy chủ](./logs.md) ghi lại mỗi bản sao lưu được tạo hoặc bị xóa. Các lần khôi phục được gửi vào kênh [nhật ký RaidProtect](./moderation.mdx#logs).
