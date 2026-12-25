import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: '圣诞倒数日历',
    day: '第 {n} 天',
    newBadge: '新的一格',
    title: 'RaidProtect 圣诞倒数日历',
    subtitle: '12 月 1 日至 24 日，每天一项新功能。',
    close: '关闭',
    pick: '打开今天的格子，或回顾已经打开的格子。',
    locked: '12 月 {n} 日开放',
    soon: '这一格还不能打开，请今晚或明天再来。',
    christmas: '圣诞快乐！感谢您整个月的关注。',
    christmasLocked: '12 月 25 日有一份惊喜等着您。',
    changelog: '查看完整更新日志',
    notify: '接收通知',
    embedTitle: '打开日历的格子',
    embedText: '逐日查看每一项新功能，并打开今天的格子。',
    embedCta: '打开日历',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: '其他服务器过滤器支持例外',
      items: [
        '[其他服务器](/docs/features/automod#servers)过滤器除了频道，现在还可以忽略**角色**和**成员**。',
        '所有设置都在新的[例外](/docs/features/automod#servers-ignored)界面中完成。',
        '[处罚](/docs/features/sanctions#config)设置界面变得更加紧凑。',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: '验证码改为交互式',
      items: [
        '在所有服务器上，代码验证码已被[交互式验证码](/blog/3.7.0-interactive-captcha)取代。',
        '如果 Activity 无法打开，成员可以[在浏览器中完成验证](/docs/features/captcha#fallback)。',
        '您可以选择 Activity 向哪些人[征求同意](/docs/features/captcha#consent)。',
        '即使机器人重启，[踢出前的时限](/docs/features/captcha#timeout)到期后的踢出依然有效。',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: '服务器名单容量更大',
      items: [
        '[服务器名单](/docs/features/automod#servers-lists)有了专属界面，使用 **Premium** 时名额从 25 个增加到 50 个。',
        '新的[名单开关](/docs/features/automod#servers-switches)：已验证服务器、大型服务器、18+ 服务器和小型服务器。',
        '每个 [ScamLens](/docs/features/scam-images#list-sanction) 名单都有自己的处罚（**Premium**）。',
        '验证码界面顶部新增 **测试验证码** 按钮。',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: '全新的欢迎消息',
      items: [
        '新的[外观](/docs/features/onboarding#welcome-look)窗口：嵌入框或新版布局，以及欢迎卡片的背景。',
        '[多条欢迎文本](/docs/features/onboarding#welcome-text)，每有成员加入时随机抽取一条。',
        '服务器指南中的操作可以变成[一键按钮](/docs/features/onboarding#welcome-buttons)。',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: '无需 Activity 的验证码',
      items: [
        '[Discord 内验证码](/docs/features/captcha#keypad)：成员在打乱顺序的键盘上输入图片中的代码。',
        '[Activity](/docs/features/captcha#activity) 中新增一种挑战：按顺序连接各点。',
        '验证码消息被删除后会自动重新发布。',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: '全面了解一个角色、频道或表情',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) 显示一个角色的全部信息，包括危险权限。',
        '[`/channel info`](/docs/features/utilities#channel-info) 显示谁可以查看频道，并标出 @everyone 的危险权限。',
        '[`/emojis info`](/docs/features/utilities#emojis-info) 和 [`/emojis roles`](/docs/features/utilities#emojis-roles) 显示表情的详情及其角色。',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: '掌控您的邀请',
      items: [
        '[`/invites`](/docs/features/invites) 显示您距离 Discord 1,000 个邀请上限还有多远。',
        '使用最多的邀请、其创建者，以及一张 15 天的[图表](/docs/features/invites#chart)。',
        '[高级邀请](/docs/features/invites#create)：有效期、使用次数、加入时授予的角色、用户列表。',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: '处罚之后的清理',
      items: [
        '`delete-invites` 选项会[删除被处罚成员的邀请](/docs/features/sanctions#delete-invites)，使用 **Premium** 时可自动执行。',
        '邀请的[自动上限](/docs/features/invites#auto-limit)（**Premium**）会在达到上限前腾出空间。',
        '[层级](/docs/setup#hierarchy)界面列出 RaidProtect 无法管理的角色。',
        '[Antispam](/docs/features/anti-spam#config) 变成了一个菜单，每种垃圾信息类型对应一项。',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: '团队协作管理',
      items: [
        '`/sanctions` 和 `/modview` 的回复可以通过 **公开** 按钮[在频道中共享](/docs/features/sanctions#public)。',
        '[`/sanctions clear`](/docs/features/sanctions#clear) 可清空某个成员的处罚记录，服务器所有者还可清空整个服务器的记录。',
        '被监禁成员的[昵称前会加上 🔒](/docs/features/sanctions#jail-nickname)。',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: "处罚数据一览",
      items: [
        "[`/sanctions stats`](/docs/features/sanctions#stats)：以图表查看服务器在 7 天至 12 个月内的处罚。",
        "**转为监禁** 按钮会[解除封禁](/docs/features/sanctions#ban-to-jail)，并在成员回归时将其监禁。",
        "`/sanctions search` 可按原因找到处罚，[`/sanctions clear`](/docs/features/sanctions#clear) 支持筛选条件。",
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: "重新验证",
      items: [
        "[`/reverify`](/docs/features/captcha#reverify)：将成员送回验证码，验证通过后恢复其身份组。",
        "**Premium**：[未验证提醒](/docs/features/captcha#reminder)会通知尚未完成验证码的成员。",
        "成员很快离开时，[欢迎消息](/docs/features/onboarding#welcome-mention)会被删除。",
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "服务器的所有日志",
      items: [
        "全新的[服务器日志](/docs/features/logs)面向所有服务器开放：五大类别，各自发送到独立频道。",
        "每条日志都会显示[操作者](/docs/features/logs#families)，并展示修改前后的内容。",
        "**Premium**：语音日志、紧凑格式，以及 24 小时的[消息缓存](/docs/features/logs#cache)。",
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: "更灵敏的 ScamLens",
      items: [
        "识别出的诈骗图片会被立即[删除并处罚](/docs/features/scam-images#sanction)。",
        "与已知诈骗相似但不确定的图片会被删除，不予处罚，并复制到日志中。",
        "发送超过 15 分钟后才识别出的诈骗，会说明发布者、发布位置以及未自动处理的原因，并附有 **处罚** 和 **忽略** 按钮。",
        "同一频道的[日志](/docs/features/logs)会合并为一条消息。",
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: "标签角色的等级",
      items: [
        "[标签角色](/docs/features/tag-role#tiers)新增**等级**：成员佩戴服务器标签的时间越长，获得的角色越多。",
        "免费版在标签角色之外有 1 个等级，**Premium** 有 4 个，还可以为每位成员手动设置资历。",
        "移除标签时，宽限时间会让成员暂时保留角色：1 分钟，**Premium** 最长 1 小时。",
        "[ScamLens](/docs/features/scam-images)：每起诈骗事件只有一条日志，每删除一条消息就会更新。",
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: "邀请的 Antispam",
      items: [
        "邀请的 [Antispam](/docs/features/anti-spam)：一次创建过多邀请的成员会受到处罚，其邀请也会被删除。",
        "机器人（邀请追踪、合作）默认被忽略。",
        "更多设置变更会写入 RaidProtect 的日志，并附上变更前后的值。",
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: "RaidProtect 支持 30 种语言",
      items: [
        "RaidProtect 现已支持 Discord 的所有[语言](/docs/language)：新增 19 种，共 30 种。",
        "子区的 [Antispam](/docs/features/anti-spam)：一次创建过多子区或论坛帖子的成员会受到处罚，其子区也会被删除。",
        "[日志](/docs/features/logs)：同一类别的多种日志类型可一次改发到另一个频道。",
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "在 RaidProtect 中使用 Discord 的 AutoMod 过滤器",
      items: [
        "[Discord 过滤器](/docs/features/automod#discord)可在 `/settings` 中设置：提及刷屏、垃圾信息和标记词语。",
        "每个过滤器：例外、给作者的消息、警报频道和 RaidProtect 处罚。",
        "已在 Discord 中设置的过滤器会连同其设置一起接管，绝不会被替换。",
        "[欢迎消息](/docs/features/onboarding#welcome-color)使用 Discord 的颜色选择器，`/display` 和处罚详情中新增“...”菜单。",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "使用 /backup 备份服务器",
      items: [
        "[`/backup`](/docs/features/backup)会保存服务器的频道、角色、权限、设置、表情符号、贴纸和音效。",
        "没有 Premium 时 1 个备份，使用 Premium 时 5 个，会一直保留到您删除为止。",
        "[恢复](/docs/features/backup#restore)在预览之后重新创建缺少的内容，或替换服务器。",
        "所有者可以选择[谁可以恢复](/docs/features/backup#access)：仅自己，或也包括管理员。",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "为消息编写您自己的 AutoMod 规则",
      items: [
        "拦截[词语、正则表达式或现成规则](/docs/features/automod#rules)：文字、zalgo、链接、表情符号…",
        "最多 100 条规则，由 Discord 在发送前执行，每条都有自己的例外、消息和处罚。",
        "每条规则都会[在保存前](/docs/features/automod#rules-checks)用示例和普通消息进行测试。",
        "频道重新排列时会有一条[日志](/docs/features/logs#families)，日志中提及的成员会显示其名称。",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "AutoMod 也会留意名称",
      items: [
        "[资料规则](/docs/features/automod#profile)会隔离排到列表顶部的名称、花式名称或使用其他文字的名称。",
        "[改名角色](/docs/features/automod#profile-common)让被隔离的成员自己修改昵称。",
        "Discord 列表[拦截最多的词语](/docs/features/automod#discord-words)，一键即可允许（Premium）。",
        "一条消息规则可以同时包含词语和正则表达式，链接规则也会拦截不带 https:// 的链接。",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "AutoMod 已全部完成",
      items: [
        "[改名身份组](/docs/features/automod#profile-common)可在资料界面中选择，RaidProtect 也可以为您创建。",
        "[RaidProtect 允许的词语](/docs/features/automod#discord-words)会放行被 Discord 误拦的词语。",
        "[自动改名](/docs/features/automod#profile-rename)会修正因名称被隔离的成员的昵称（Premium）。",
        "当 Discord 的名额已满时，RaidProtect 会[自己执行您的规则](/docs/features/automod#rules-raidprotect)（Premium）。",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "RaidProtect 检查链接",
      items: [
        "[链接分析](/docs/features/automod#links-scan)会追踪每个链接直至其最终目的地，并将其与恶意网站列表进行比对。",
        "危险链接、可疑链接、成人网站或猎奇血腥网站：[删除、向您的团队发送警报或施加处罚](/docs/features/automod#links-action)。",
        "拿不准？在[测试链接](/docs/features/automod#links-test)中粘贴一个链接，即可了解 RaidProtect 会如何处理它。",
        "[诈骗图片](/docs/features/scam-images)也会以 WebP 格式检查，动图同样如此。",
        "[`/display`](/docs/features/display#plain) 面板可以不使用容器显示，融入您的频道。",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "RaidProtect 帮您回退服务器",
      items: [
        "[自动备份](/docs/features/backup#automatic)会保留服务器 2 天前的状态（Premium 为 30 天）。它从您首次使用 `/backup` 时开始。",
        "有了[回退](/docs/features/backup#undo)，只撤销您选择的更改。",
        "账号被盗？选择该成员，[他做出的所有更改](/docs/features/backup#undo-member)就已经被勾选。",
        "还可以[按时间段或类型](/docs/features/backup#undo-filters)筛选，比如“昨天 18 点”，或者只看身份组。",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "处罚逐级升级",
      items: [
        "[处罚升级](/docs/features/sanctions#escalation)替您执行下一个处罚。例如：3 次警告超时 1 小时，5 次警告超时 1 天。",
        "设置[每个档位](/docs/features/sanctions#escalation-steps)：要计数的处罚、需达到的次数以及接下来怎么做。3 个档位，Premium 版 10 个。",
        "日志会注明达到的档位以及导致达到该档位的处罚。",
        "拦截链接的规则现在会[放行 Tenor、Klipy、Giphy 和 Imgur 的 GIF](/docs/features/automod#links-gifs)。",
      ],
    },
  },
};

export default locale;
