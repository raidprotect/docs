---
title: Nhật ký máy chủ
description: "Nhật ký của RaidProtect theo dõi mọi thứ diễn ra trên máy chủ Discord của bạn: kênh, vai trò, thành viên, tin nhắn, thoại, emoji và biểu cảm, kèm người thực hiện mỗi hành động."
---

**Nhật ký máy chủ** lưu lại dấu vết những gì diễn ra trên máy chủ của bạn: ai đã tạo một kênh, đổi một vai trò, xóa một tin nhắn hoặc ngắt kết nối một thành viên khỏi kênh thoại. Mỗi nhật ký bắt đầu bằng người thực hiện (“@modo đã tạo kênh #chung.”) và hiển thị trạng thái trước và sau của một thay đổi.

:::info Thử nghiệm: Logging Update
Nhật ký máy chủ thuộc **Logging Update**. Trong khi chờ phát hành, chúng đang thử nghiệm, ở dạng bản beta công khai cho các máy chủ [Premium](/vi/premium).
:::

## ⚙️ Cấu hình nhật ký {#config}

1. Dùng [lệnh `/settings`](../setup.md#settings).
2. Mở thẻ “**Kiểm duyệt**”.
3. Nhấp vào “**Cấu hình**” bên cạnh “**Nhật ký**”.
4. Mở “**Nhật ký máy chủ**”, rồi chọn một kênh cho mỗi nhóm.

Trong mỗi nhóm có hai danh sách:

- **Loại được gửi**: bỏ chọn một loại để không gửi nó đi đâu nữa.
- **Loại ở kênh khác**: cho một loại một kênh riêng. Một loại không có kênh riêng sẽ theo kênh của nhóm.

**Giới hạn:** 3 kênh nhật ký khác nhau ở phiên bản miễn phí, 15 với [Premium](/vi/premium). Không có Premium, chỉ 3 kênh đầu tiên nhận nhật ký: các kênh khác bị tạm dừng và thiết lập của chúng được giữ lại.

Các kênh “**Chung**”, “**Kiểm duyệt**” và “**Captcha**” của [nhật ký kiểm duyệt](./moderation.mdx#logs) không thay đổi.

## 📚 Các nhóm nhật ký {#families}

| Nhóm | Những gì được ghi lại |
| --- | --- |
| **Kênh và vai trò** | Danh mục, kênh, kênh thoại và chủ đề được tạo, sửa, xóa, tham gia, rời đi hoặc có thành viên bị loại, kể cả quyền. Vai trò (và thứ tự mới của chúng) và webhook. |
| **Máy chủ** | Bot được thêm hoặc gỡ cùng vai trò của chúng, tích hợp, quy tắc AutoMod của Discord (kèm các từ và cụm từ được thêm hoặc gỡ) và sự kiện đã lên lịch. Máy chủ được chỉnh sửa: một dòng trước/sau cho mỗi thiết lập thay đổi (tên, mô tả, biểu tượng, biểu ngữ, mức xác minh, kênh tin nhắn hệ thống, kênh AFK và kênh nội quy, liên kết tùy chỉnh, chuyển quyền sở hữu…). Các thành viên quan tâm đến một sự kiện dành riêng cho [Premium](/vi/premium). |
| **Thành viên** | Lượt vào (kèm tuổi tài khoản) và lượt rời (kèm ngày vào và các vai trò), lời mời được tạo hoặc xóa, chấp nhận nội quy, vai trò được thêm hoặc gỡ, biệt danh, ảnh đại diện máy chủ, thành viên không hoạt động bị loại và lượt boost. |
| **Tin nhắn** | Tin nhắn bị xóa, kèm người đã xóa, tin nhắn được sửa, xóa hàng loạt, tin nhắn được ghim hoặc bỏ ghim. |
| **Thoại** <span className="badge-premium">Premium</span> | Lượt vào, lượt rời kèm thời lượng phiên, đổi kênh, micro, âm thanh, camera và chia sẻ màn hình. Các hành động của đội ngũ (tắt tiếng, tắt nghe, di chuyển, ngắt kết nối) được tách riêng, kèm người thực hiện. Sân khấu được bắt đầu, sửa hoặc kết thúc, và thành viên lên phát biểu hoặc giơ tay. |
| **Emoji và biểu cảm** | Emoji, sticker và âm thanh soundboard được tạo, sửa hoặc xóa. Các biểu cảm được thêm hoặc gỡ dành riêng cho [Premium](/vi/premium) và bị bỏ chọn theo mặc định. |

Một tin nhắn được sửa hiển thị trạng thái trước và sau. Với một tin nhắn dài, chỉ những dòng thay đổi được hiển thị.

Khi người thực hiện một hành động đã đưa ra **lý do** (hiển thị trong nhật ký kiểm tra của Discord), lý do đó xuất hiện trong nhật ký. Các nhật ký liên quan đến một vai trò có một nút “**Vai trò**” để mở thông tin [`/roleinfo`](./utilities.mdx#roleinfo) của vai trò đó, các nhật ký liên quan đến một kênh hoặc một chủ đề có một nút “**Kênh**” dẫn tới [`/channel info`](./utilities.mdx#channel-info), và các nhật ký liên quan đến một emoji có một nút “**Emoji**” dẫn tới [`/emojis info`](./utilities.mdx#emojis-info).

Các tin nhắn do chính RaidProtect xóa (chống spam, HoneyPot, chống lừa đảo, `/clear`) vẫn nằm trong nhật ký của mô-đun liên quan, không bị trùng lặp.

## 🎨 Định dạng nhật ký {#format}

Chọn định dạng trong “**Định dạng nhật ký**”, trên cùng màn hình đó.

| Định dạng | Hiển thị |
| --- | --- |
| **Mặc định** | Giờ, biểu tượng, các lượt nhắc kèm tên, rồi đến chi tiết. |
| **Khung** | Một khung màu cho mỗi nhật ký, với tiêu đề và chi tiết. |
| **Gọn** <span className="badge-premium">Premium</span> | Một dòng cho mỗi nhật ký: giờ, biểu tượng và các lượt nhắc. |

Một máy chủ mất Premium sẽ quay về định dạng Mặc định. Lựa chọn của nó được giữ lại cho lần quay lại.

## 🔘 Nút của nhật ký {#buttons}

Tùy loại nhật ký, có các nút đi kèm: “**Xem kênh**”, “**Xem tin nhắn**”, “**Xem sự kiện**”, “**Xem emoji**” (liên kết), và “**Thông tin thành viên**”. “**Thông tin thành viên**” mở hồ sơ kiểm duyệt của thành viên ([`/modview`](./moderation.mdx)) trong một cửa sổ lấy lại các nội dung của nó; hộp “**Gửi cho tôi hồ sơ đầy đủ, kèm các hành động**”, ở cuối cửa sổ, gửi lại toàn bộ hồ sơ vào cuộc trò chuyện, kèm các nút của nó. Bạn cần có quyền truy cập lệnh `/modview`.

## 💾 Tin nhắn trong bộ nhớ {#cache}

Để tìm lại nội dung của một tin nhắn bị xóa, RaidProtect giữ các tin nhắn gần đây trong bộ nhớ: **30 phút** ở phiên bản miễn phí, **24 giờ** với [Premium](/vi/premium). Quá thời gian đó, nhật ký cho biết nội dung đã không được lưu giữ. Cùng khoảng thời gian này áp dụng cho `/snipe` và phần snipe của `/modview`: với Logging Update, chúng hiển thị các tin nhắn trong khoảng đó thay vì một giờ.

Với Premium, các tệp đính kèm của tin nhắn bị xóa cũng được sao chép vào nhật ký (10 MB mỗi tệp, 100 MB mỗi máy chủ, các tệp cũ nhất bị thay thế trước).
