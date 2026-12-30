import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: 'Lịch Mùa Vọng',
    day: 'Ngày {n}',
    newBadge: 'Ô mới',
    title: 'Lịch Mùa Vọng RaidProtect',
    subtitle: 'Mỗi ngày một tính năng mới, từ 1 đến 24 tháng 12.',
    close: 'Đóng',
    pick: 'Mở ô của hôm nay, hoặc quay lại một ô đã mở.',
    locked: 'Mở vào ngày {n} tháng 12',
    soon: 'Ô này chưa thể mở. Hãy quay lại vào tối nay hoặc ngày mai.',
    christmas: 'Giáng sinh vui vẻ! Cảm ơn bạn đã đồng hành cùng chúng tôi suốt tháng này.',
    christmasLocked: 'Một bất ngờ đang chờ bạn vào ngày 25 tháng 12.',
    changelog: 'Xem toàn bộ nhật ký thay đổi',
    notify: 'Nhận thông báo',
    embedTitle: 'Mở các ô của lịch',
    embedText: 'Xem lại từng tính năng mới theo từng ngày, và mở ô của hôm nay.',
    embedCta: 'Mở lịch',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: 'Ngoại lệ cho bộ lọc Máy chủ khác',
      items: [
        'Bộ lọc [Máy chủ khác](/docs/features/automod#servers) giờ bỏ qua được cả **vai trò** và **thành viên**, ngoài các kênh.',
        'Mọi thứ được thiết lập trên màn hình [Ngoại lệ](/docs/features/automod#servers-ignored) mới.',
        'Màn hình cấu hình [hình phạt](/docs/features/sanctions#config) trở nên gọn hơn.',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: 'Captcha chuyển sang dạng tương tác',
      items: [
        'Captcha nhập mã nhường chỗ cho [captcha tương tác](/blog/3.7.0-interactive-captcha) trên mọi máy chủ.',
        'Nếu Activity không mở được, thành viên [xác minh trong trình duyệt](/docs/features/captcha#fallback).',
        'Bạn chọn Activity sẽ [xin sự đồng ý](/docs/features/captcha#consent) của ai.',
        'Các lượt đuổi theo [thời gian chờ trước khi đuổi](/docs/features/captcha#timeout) vẫn được thực hiện khi bot khởi động lại.',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'Danh sách máy chủ rộng hơn',
      items: [
        '[Danh sách máy chủ](/docs/features/automod#servers-lists) có màn hình riêng và tăng từ 25 lên 50 chỗ với **Premium**.',
        'Các [công tắc](/docs/features/automod#servers-switches) mới: máy chủ đã xác minh, máy chủ lớn, máy chủ 18+ và máy chủ nhỏ.',
        'Mỗi danh sách [ScamLens](/docs/features/scam-images#list-sanction) có hình phạt riêng (**Premium**).',
        'Nút **Thử captcha** ở đầu màn hình Captcha.',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'Tin nhắn chào mừng hoàn toàn mới',
      items: [
        'Cửa sổ [Giao diện](/docs/features/onboarding#welcome-look): embed hoặc bố cục mới, và nền của thẻ chào mừng.',
        '[Nhiều văn bản chào mừng](/docs/features/onboarding#welcome-text), chọn ngẫu nhiên mỗi khi có người vào.',
        'Các hành động của hướng dẫn máy chủ trở thành [nút một lần nhấp](/docs/features/onboarding#welcome-buttons).',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: 'Captcha không cần Activity',
      items: [
        '[Captcha trong Discord](/docs/features/captcha#keypad): thành viên nhập mã của một hình ảnh trên bàn phím xáo trộn.',
        'Thử thách mới trong [Activity](/docs/features/captcha#activity): nối các điểm theo thứ tự.',
        'Tin nhắn của captcha tự đăng lại nếu bị xóa.',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: 'Biết mọi thứ về một vai trò, một kênh hay một emoji',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) hiển thị mọi thứ về một vai trò, kể cả các quyền nguy hiểm.',
        '[`/channel info`](/docs/features/utilities#channel-info) cho biết ai thấy một kênh và báo các quyền rủi ro của @everyone.',
        '[`/emojis info`](/docs/features/utilities#emojis-info) và [`/emojis roles`](/docs/features/utilities#emojis-roles) cho biết chi tiết một emoji và các vai trò của nó.',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: 'Kiểm soát lời mời của bạn',
      items: [
        '[`/invites`](/docs/features/invites) cho biết máy chủ đang ở mức nào so với giới hạn 1 000 lời mời của Discord.',
        'Các lời mời được dùng nhiều nhất, người tạo của chúng và một [biểu đồ](/docs/features/invites#chart) 15 ngày.',
        '[Lời mời nâng cao](/docs/features/invites#create): thời hạn, lượt dùng, vai trò khi vào, danh sách người.',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: 'Dọn dẹp sau một hình phạt',
      items: [
        'Tùy chọn `delete-invites` [xóa lời mời của thành viên bị phạt](/docs/features/sanctions#delete-invites), tự động với **Premium**.',
        '[Giới hạn tự động của lời mời](/docs/features/invites#auto-limit) (**Premium**) giải phóng chỗ trước khi chạm mức tối đa.',
        'Màn hình [Thứ bậc vai trò](/docs/setup#hierarchy) liệt kê các vai trò mà RaidProtect không thể quản lý.',
        '[Chống spam](/docs/features/anti-spam#config) trở thành một menu, một mục cho mỗi loại spam.',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'Kiểm duyệt theo đội ngũ',
      items: [
        'Phản hồi của `/sanctions` và `/modview` có thể được [chia sẻ trong kênh](/docs/features/sanctions#public) bằng nút **Đăng công khai**.',
        '[`/sanctions clear`](/docs/features/sanctions#clear) xóa hồ sơ của một thành viên, hoặc của cả máy chủ đối với chủ sở hữu.',
        '[Biểu tượng 🔒 trước biệt danh](/docs/features/sanctions#jail-nickname) của các thành viên bị jail.',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: "Hình phạt qua những con số",
      items: [
        "[`/sanctions stats`](/docs/features/sanctions#stats): các hình phạt của máy chủ trong 7 ngày đến 12 tháng, dưới dạng biểu đồ.",
        "Nút **Chuyển thành giam** [gỡ một lệnh cấm](/docs/features/sanctions#ban-to-jail) và đưa thành viên vào jail khi họ quay lại.",
        "`/sanctions search` tìm một hình phạt theo lý do của nó, và [`/sanctions clear`](/docs/features/sanctions#clear) nhận thêm bộ lọc.",
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: "Quay lại captcha",
      items: [
        "[`/reverify`](/docs/features/captcha#reverify): gửi một thành viên quay lại captcha, họ lấy lại vai trò sau khi được xác minh.",
        "**Premium**: [nhắc nhở người chưa xác minh](/docs/features/captcha#reminder) gửi thông báo cho những ai chưa giải captcha.",
        "[Tin nhắn chào mừng](/docs/features/onboarding#welcome-mention) bị xóa nếu thành viên rời đi sớm.",
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "Tất cả log của máy chủ bạn",
      items: [
        "[Nhật ký máy chủ](/docs/features/logs) mới có mặt trên mọi máy chủ: năm nhóm, mỗi nhóm một kênh riêng.",
        "Mỗi nhật ký cho biết [ai đã thực hiện](/docs/features/logs#families) và hiển thị trước và sau của một thay đổi.",
        "**Premium**: nhật ký thoại, định dạng Gọn và 24 giờ [tin nhắn trong bộ nhớ](/docs/features/logs#cache).",
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: "ScamLens nhanh nhạy hơn",
      items: [
        "Ảnh lừa đảo được nhận diện sẽ bị [xóa và xử phạt](/docs/features/scam-images#sanction) ngay lập tức.",
        "Ảnh giống một vụ lừa đảo đã biết nhưng chưa chắc chắn sẽ bị xóa mà không xử phạt và được sao chép vào nhật ký.",
        "Vụ lừa đảo được nhận diện sau hơn 15 phút kể từ khi gửi sẽ cho biết ai đã đăng, ở đâu và vì sao không có hình phạt nào được áp dụng, kèm hai nút **Xử phạt** và **Bỏ qua**.",
        "Các [nhật ký](/docs/features/logs) của cùng một kênh được gộp vào một tin nhắn duy nhất.",
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: "Cấp bậc cho Vai trò Tag",
      items: [
        "[Vai trò Tag](/docs/features/tag-role#tiers) có các **cấp bậc**: thành viên giữ tag của máy chủ càng lâu thì càng nhận được nhiều vai trò.",
        "1 cấp bậc ở bản miễn phí ngoài vai trò của tag, 4 với **Premium**, và có thể chỉnh thâm niên bằng tay cho từng thành viên.",
        "Thời gian ân hạn giữ lại các vai trò khi tag bị gỡ: 1 phút, tối đa 1 giờ với **Premium**.",
        "[ScamLens](/docs/features/scam-images): chỉ một nhật ký cho mỗi vụ lừa đảo, được cập nhật sau mỗi tin nhắn bị xóa.",
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: "Chống spam cho lời mời",
      items: [
        "[Chống spam](/docs/features/anti-spam) cho lời mời: thành viên tạo quá nhiều lời mời cùng lúc sẽ bị phạt, và các lời mời của họ bị xóa.",
        "Các bot (theo dõi lời mời, đối tác) được bỏ qua theo mặc định.",
        "Nhiều thay đổi cài đặt hơn được ghi vào nhật ký của RaidProtect, kèm giá trị trước và sau.",
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: "RaidProtect nói 30 ngôn ngữ",
      items: [
        "RaidProtect có mặt trong mọi [ngôn ngữ](/docs/language) của Discord: thêm 19 ngôn ngữ, tổng cộng 30.",
        "[Chống spam](/docs/features/anti-spam) cho chủ đề: thành viên tạo quá nhiều chủ đề hoặc bài đăng diễn đàn cùng lúc sẽ bị phạt, và các chủ đề của họ bị xóa.",
        "[Nhật ký](/docs/features/logs): nhiều loại nhật ký của một nhóm được chuyển sang kênh khác trong một lần.",
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "Bộ lọc AutoMod của Discord trong RaidProtect",
      items: [
        "[Bộ lọc của Discord](/docs/features/automod#discord) được thiết lập từ `/settings`: spam nhắc đến, spam và từ bị gắn cờ.",
        "Với mỗi bộ lọc: ngoại lệ, tin nhắn gửi tác giả, kênh cảnh báo và hình phạt của RaidProtect.",
        "Bộ lọc đã được thiết lập trong Discord sẽ được tiếp quản cùng cài đặt của nó, không bao giờ bị thay thế.",
        "Bộ chọn màu của Discord cho [tin nhắn chào mừng](/docs/features/onboarding#welcome-color), và menu \"...\" trong `/display` và chi tiết hình phạt.",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "Sao lưu máy chủ với /backup",
      items: [
        "[`/backup`](/docs/features/backup) lưu lại kênh, vai trò, quyền, cài đặt, emoji, sticker và âm thanh của máy chủ.",
        "1 bản sao lưu khi không có Premium, 5 bản với Premium, được giữ cho đến khi bạn xóa.",
        "[Khôi phục](/docs/features/backup#restore) tạo lại những gì còn thiếu hoặc thay thế máy chủ, sau một bản xem trước.",
        "Chủ máy chủ chọn [ai có thể khôi phục](/docs/features/backup#access): chỉ mình họ, hoặc cả quản trị viên.",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "Quy tắc AutoMod của riêng bạn cho tin nhắn",
      items: [
        "Chặn [từ, regex hoặc quy tắc dựng sẵn](/docs/features/automod#rules): bảng chữ cái, zalgo, liên kết, emoji…",
        "Tối đa 100 quy tắc, được Discord áp dụng trước khi gửi, mỗi quy tắc có ngoại lệ, thông báo và hình phạt riêng.",
        "Mỗi quy tắc được [kiểm tra trước khi lưu](/docs/features/automod#rules-checks) trên các ví dụ và tin nhắn thông thường.",
        "Một [nhật ký](/docs/features/logs#families) khi các kênh được sắp xếp lại, và thành viên được nhắc trong nhật ký hiển thị bằng tên.",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "AutoMod cũng theo dõi tên",
      items: [
        "Các [quy tắc hồ sơ](/docs/features/automod#profile) cách ly những tên đứng đầu danh sách, cách điệu hoặc viết bằng bảng chữ cái khác.",
        "Một [vai trò đổi tên](/docs/features/automod#profile-common) cho phép thành viên bị cách ly sửa biệt danh.",
        "[Từ bị chặn nhiều nhất](/docs/features/automod#discord-words) bởi các danh sách của Discord, cho phép chỉ bằng một cú nhấp (Premium).",
        "Một quy tắc tin nhắn gom cả từ và regex, và quy tắc Liên kết bắt cả các liên kết không có https://.",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "AutoMod đã hoàn thiện",
      items: [
        "[Vai trò đổi tên](/docs/features/automod#profile-common) được chọn trên màn hình hồ sơ, và RaidProtect có thể tạo vai trò này cho bạn.",
        "[Từ được RaidProtect cho phép](/docs/features/automod#discord-words) giúp những từ bị Discord chặn nhầm được cho qua.",
        "[Tự động đổi tên](/docs/features/automod#profile-rename) sửa biệt danh của các thành viên bị cách ly vì tên của họ (Premium).",
        "Khi các chỗ tại Discord đã đầy, RaidProtect [tự áp dụng các quy tắc của bạn](/docs/features/automod#rules-raidprotect) (Premium).",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "RaidProtect kiểm tra liên kết",
      items: [
        "Tính năng [phân tích liên kết](/docs/features/automod#links-scan) lần theo từng liên kết đến tận đích và đối chiếu với các danh sách trang web độc hại.",
        "Liên kết nguy hiểm, đáng ngờ, trang web người lớn hoặc gây sốc: [xóa, cảnh báo đội ngũ của bạn hoặc xử phạt](/docs/features/automod#links-action).",
        "Còn nghi ngờ? Dán một liên kết vào [Thử một liên kết](/docs/features/automod#links-test) để biết RaidProtect sẽ xử lý nó ra sao.",
        "[Hình ảnh lừa đảo](/docs/features/scam-images) cũng được kiểm tra ở định dạng WebP, kể cả ảnh động.",
        "Một bảng [`/display`](/docs/features/display#plain) có thể hiển thị không có khung để hòa vào kênh của bạn.",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "Quay lại trạng thái cũ của máy chủ",
      items: [
        "[Bản sao lưu tự động](/docs/features/backup#automatic) giữ trạng thái máy chủ của 2 ngày trước (30 ngày với Premium). Bản này bắt đầu từ lần `/backup` đầu tiên của bạn.",
        "Với [hoàn tác thay đổi](/docs/features/backup#undo), bạn chỉ hoàn tác những thay đổi mình chọn.",
        "Tài khoản bị chiếm quyền? Chọn thành viên đó, và [mọi thứ họ đã thay đổi](/docs/features/backup#undo-member) đã được chọn sẵn.",
        "Lọc thêm [theo khoảng thời gian hoặc loại](/docs/features/backup#undo-filters), như “hôm qua 18:00” hoặc chỉ các vai trò.",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "Leo thang hình phạt",
      items: [
        "[Leo thang hình phạt](/docs/features/sanctions#escalation) thay bạn áp dụng hình phạt tiếp theo. Ví dụ: 3 lần cảnh cáo, timeout một giờ, rồi 5 lần cảnh cáo, timeout một ngày.",
        "Chỉnh [từng mốc phạt](/docs/features/sanctions#escalation-steps): hình phạt cần tính, số lần cần đạt và điều xảy ra tiếp theo. 3 mốc, hoặc 10 với Premium.",
        "Nhật ký cho biết mốc đã đạt và những hình phạt dẫn đến nó.",
        "Quy tắc chặn liên kết [giờ đã cho qua GIF](/docs/features/automod#links-gifs) của Tenor, Klipy, Giphy và Imgur.",
      ],
    },
  },
};

export default locale;
