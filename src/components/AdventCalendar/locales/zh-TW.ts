import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: '聖誕倒數月曆',
    day: '第 {n} 天',
    newBadge: '新的一格',
    title: 'RaidProtect 聖誕倒數月曆',
    subtitle: '12 月 1 日至 24 日，每天一項新功能。',
    close: '關閉',
    pick: '打開今天的格子，或回顧已經打開的格子。',
    locked: '12 月 {n} 日開放',
    soon: '這一格還不能打開，請今晚或明天再來。',
    christmas: '聖誕快樂！感謝您整個月的關注。',
    christmasLocked: '12 月 25 日有一份驚喜等著您。',
    changelog: '查看完整更新日誌',
    notify: '接收通知',
    embedTitle: '打開月曆的格子',
    embedText: '逐日查看每一項新功能，並打開今天的格子。',
    embedCta: '打開月曆',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: '其他伺服器過濾器加入例外',
      items: [
        '[其他伺服器](/docs/features/automod#servers)過濾器除了頻道，現在也能忽略**身分組**和**成員**。',
        '所有設定都在新的[例外](/docs/features/automod#servers-ignored)畫面中完成。',
        '[處罰](/docs/features/sanctions#config)的設定畫面變得更精簡。',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: '驗證碼改為互動式',
      items: [
        '在所有伺服器上，輸入代碼的驗證碼已改為[互動式驗證碼](/blog/3.7.0-interactive-captcha)。',
        '若 Activity 無法開啟，成員可以[在瀏覽器中完成驗證](/docs/features/captcha#fallback)。',
        '您可以選擇 Activity 要向誰[徵求同意](/docs/features/captcha#consent)。',
        '即使機器人重新啟動，[踢出前的時間](/docs/features/captcha#timeout)到期後的踢出依然有效。',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: '伺服器清單容量更大',
      items: [
        '[伺服器清單](/docs/features/automod#servers-lists)有了自己的畫面，使用 **Premium** 時名額從 25 個增加到 50 個。',
        '新的[清單開關](/docs/features/automod#servers-switches)：已驗證伺服器、大型伺服器、18+ 伺服器與小型伺服器。',
        '每份 [ScamLens](/docs/features/scam-images#list-sanction) 清單都有各自的處罰（**Premium**）。',
        '驗證碼畫面頂端新增 **測試驗證碼** 按鈕。',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: '全新的歡迎訊息',
      items: [
        '新的[外觀](/docs/features/onboarding#welcome-look)視窗：嵌入框或新版面配置，以及歡迎卡片的背景。',
        '[多段歡迎文字](/docs/features/onboarding#welcome-text)，每次有成員加入時隨機抽選一段。',
        '伺服器指南中的操作可以變成[一鍵按鈕](/docs/features/onboarding#welcome-buttons)。',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: '不需要 Activity 的驗證碼',
      items: [
        '[Discord 內驗證碼](/docs/features/captcha#keypad)：成員在順序打亂的按鍵板上輸入圖片中的代碼。',
        '[Activity](/docs/features/captcha#activity) 新增一種挑戰：依序連接各點。',
        '驗證碼訊息被刪除後會自動重新發布。',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: '完整了解身分組、頻道或表情符號',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) 顯示身分組的所有資訊，包括危險權限。',
        '[`/channel info`](/docs/features/utilities#channel-info) 顯示誰能看到頻道，並標示 @everyone 的危險權限。',
        '[`/emojis info`](/docs/features/utilities#emojis-info) 與 [`/emojis roles`](/docs/features/utilities#emojis-roles) 顯示表情符號的詳細資訊及其身分組。',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: '掌握您的邀請',
      items: [
        '[`/invites`](/docs/features/invites) 顯示您距離 Discord 1,000 個邀請的上限還有多遠。',
        '使用次數最多的邀請、其建立者，以及 15 天的[圖表](/docs/features/invites#chart)。',
        '[進階邀請](/docs/features/invites#create)：有效期限、使用次數、加入時指派的身分組、使用者清單。',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: '處罰之後的清理',
      items: [
        '`delete-invites` 選項會[刪除被處罰成員的邀請連結](/docs/features/sanctions#delete-invites)，使用 **Premium** 時可自動執行。',
        '邀請的[自動上限](/docs/features/invites#auto-limit)（**Premium**）會在達到上限前騰出空間。',
        '[層級](/docs/setup#hierarchy)畫面列出 RaidProtect 無法管理的身分組。',
        '[Antispam](/docs/features/anti-spam#config) 改為選單，每種垃圾訊息類型各有一個項目。',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: '團隊協作管理',
      items: [
        '`/sanctions` 與 `/modview` 的回覆可以透過 **公開發布** 按鈕[分享到頻道中](/docs/features/sanctions#public)。',
        '[`/sanctions clear`](/docs/features/sanctions#clear) 可清空某位成員的處罰紀錄，伺服器擁有者還能清空整個伺服器的紀錄。',
        '被監禁成員的[暱稱前會加上 🔒](/docs/features/sanctions#jail-nickname)。',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: "處罰數據一覽",
      items: [
        "[`/sanctions stats`](/docs/features/sanctions#stats)：以圖表查看伺服器在 7 天至 12 個月內的處罰。",
        "**轉為監禁** 按鈕會[解除停權](/docs/features/sanctions#ban-to-jail)，並在成員回來時將其監禁。",
        "`/sanctions search` 可依原因找到處罰，[`/sanctions clear`](/docs/features/sanctions#clear) 支援篩選條件。",
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: "重新驗證",
      items: [
        "[`/reverify`](/docs/features/captcha#reverify)：將成員送回驗證碼，驗證通過後恢復其身分組。",
        "**Premium**：[未驗證提醒](/docs/features/captcha#reminder)會通知尚未完成驗證碼的成員。",
        "成員很快離開時，[歡迎訊息](/docs/features/onboarding#welcome-mention)會被刪除。",
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "伺服器的所有日誌",
      items: [
        "全新的[伺服器日誌](/docs/features/logs)向所有伺服器開放：五大類別，各自發送到獨立頻道。",
        "每條日誌都會顯示[操作者](/docs/features/logs#families)，並呈現修改前後的內容。",
        "**Premium**：語音日誌、精簡格式，以及 24 小時的[訊息快取](/docs/features/logs#cache)。",
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: "更靈敏的 ScamLens",
      items: [
        "辨識出的詐騙圖片會被立即[刪除並處罰](/docs/features/scam-images#sanction)。",
        "與已知詐騙相似但不確定的圖片會被刪除，不予處罰，並複製到日誌中。",
        "傳送超過 15 分鐘後才辨識出的詐騙，會說明發布者、發布位置以及未自動處理的原因，並附有 **處罰** 和 **忽略** 按鈕。",
        "同一頻道的[日誌](/docs/features/logs)會合併為一則訊息。",
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: "標籤角色的階層",
      items: [
        "[標籤角色](/docs/features/tag-role#tiers)新增**階層**：成員配戴伺服器標籤的時間越長，獲得的身分組越多。",
        "免費版在標籤角色之外有 1 個階層，**Premium** 有 4 個，還可以為每位成員手動設定資歷。",
        "移除標籤時，寬限時間會讓成員暫時保留身分組：1 分鐘，**Premium** 最長 1 小時。",
        "[ScamLens](/docs/features/scam-images)：每起詐騙事件只有一則日誌，每刪除一則訊息就會更新。",
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: "邀請的 Antispam",
      items: [
        "邀請的 [Antispam](/docs/features/anti-spam)：一次建立過多邀請的成員會受到處罰，其邀請也會被刪除。",
        "機器人（邀請追蹤、合作）預設會被忽略。",
        "更多設定變更會寫入 RaidProtect 的紀錄，並附上變更前後的值。",
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: "RaidProtect 支援 30 種語言",
      items: [
        "RaidProtect 現已支援 Discord 的所有[語言](/docs/language)：新增 19 種，共 30 種。",
        "討論串的 [Antispam](/docs/features/anti-spam)：一次建立過多討論串或論壇貼文的成員會受到處罰，其討論串也會被刪除。",
        "[紀錄](/docs/features/logs)：同一類別的多種紀錄類型可一次改傳到另一個頻道。",
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "在 RaidProtect 中使用 Discord 的 AutoMod 過濾器",
      items: [
        "[Discord 過濾器](/docs/features/automod#discord)可在 `/settings` 中設定：提及洗版、垃圾訊息和標記字詞。",
        "每個過濾器：例外、給作者的訊息、警示頻道和 RaidProtect 處分。",
        "已在 Discord 中設定的過濾器會連同其設定一起接管，絕不會被取代。",
        "[歡迎訊息](/docs/features/onboarding#welcome-color)使用 Discord 的顏色選擇器，`/display` 和處分詳情中新增「...」選單。",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "使用 /backup 備份伺服器",
      items: [
        "[`/backup`](/docs/features/backup)會儲存伺服器的頻道、身分組、權限、設定、表情符號、貼圖與音效。",
        "沒有 Premium 時 1 個備份，使用 Premium 時 5 個，會一直保留到您刪除為止。",
        "[還原](/docs/features/backup#restore)在預覽之後重新建立缺少的內容，或取代伺服器。",
        "擁有者可以選擇[誰可以還原](/docs/features/backup#access)：僅限自己，或也包括管理員。",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "為訊息撰寫您自己的 AutoMod 規則",
      items: [
        "封鎖[字詞、正規表示式或現成規則](/docs/features/automod#rules)：文字系統、zalgo、連結、表情符號…",
        "最多 100 條規則，由 Discord 在送出前套用，每條都有自己的例外、訊息與處罰。",
        "每條規則都會[在儲存前](/docs/features/automod#rules-checks)用範例與一般訊息進行測試。",
        "頻道重新排列時會有一則[紀錄](/docs/features/logs#families)，紀錄中提及的成員會顯示其名稱。",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "AutoMod 也會留意名稱",
      items: [
        "[檔案規則](/docs/features/automod#profile)會隔離排到清單頂端的名稱、花式名稱或使用其他文字系統的名稱。",
        "[改名身分組](/docs/features/automod#profile-common)讓被隔離的成員自己修改暱稱。",
        "Discord 清單[封鎖最多的字詞](/docs/features/automod#discord-words)，一鍵即可允許（Premium）。",
        "一條訊息規則可以同時包含字詞與正規表示式，連結規則也會封鎖不帶 https:// 的連結。",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "AutoMod 已全部完成",
      items: [
        "[改名身分組](/docs/features/automod#profile-common)可在檔案畫面中選擇，RaidProtect 也可以為您建立。",
        "[RaidProtect 允許的字詞](/docs/features/automod#discord-words)會放行被 Discord 誤封的字詞。",
        "[自動改名](/docs/features/automod#profile-rename)會修正因名稱被隔離的成員的暱稱（Premium）。",
        "當 Discord 的名額已滿時，RaidProtect 會[自行執行您的規則](/docs/features/automod#rules-raidprotect)（Premium）。",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "RaidProtect 檢查連結",
      items: [
        "[連結分析](/docs/features/automod#links-scan)會追蹤每個連結直到其最終目的地，並與惡意網站清單進行比對。",
        "危險連結、可疑連結、成人網站或驚悚網站：[刪除、向您的團隊發送警示或施加處罰](/docs/features/automod#links-action)。",
        "不確定？在[測試連結](/docs/features/automod#links-test)中貼上一個連結，即可了解 RaidProtect 會如何處理它。",
        "[詐騙圖片](/docs/features/scam-images)也會以 WebP 格式檢查，動圖同樣如此。",
        "[`/display`](/docs/features/display#plain) 面板可以不使用容器顯示，融入您的頻道。",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "RaidProtect 幫您回溯伺服器",
      items: [
        "[自動備份](/docs/features/backup#automatic)會保留伺服器 2 天前的狀態（Premium 為 30 天）。它從您首次使用 `/backup` 時開始。",
        "有了[回溯變更](/docs/features/backup#undo)，只復原您選擇的變更。",
        "帳號被盜？選擇該成員，[他做出的所有變更](/docs/features/backup#undo-member)就已經被勾選。",
        "還可以[依時間範圍或類型](/docs/features/backup#undo-filters)篩選，例如「昨天 18 點」，或只看身分組。",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "處罰逐級加重",
      items: [
        "[處罰升級](/docs/features/sanctions#escalation)替您套用下一個處罰。例如：3 次警告超時 1 小時，5 次警告超時 1 天。",
        "設定[每個階段](/docs/features/sanctions#escalation-steps)：要計次的處罰、需達到的次數以及接下來的處置。3 個階段，Premium 版 10 個。",
        "紀錄會註明達到的階段，以及導致達到該階段的處罰。",
        "封鎖連結的規則現在會[放行 Tenor、Klipy、Giphy 和 Imgur 的 GIF](/docs/features/automod#links-gifs)。",
      ],
    },
  },
};

export default locale;
