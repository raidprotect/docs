---
title: "Discord 防詐騙：封鎖詐騙圖片"
heading: "用 ScamLens 封鎖詐騙圖片"
sidebar_label: 詐騙圖片
description: "ScamLens 會刪除伺服器中的詐騙圖片，並處罰被盜帳號。預設啟用。"
keywords: ["詐騙", "scam", "假圖片", "假抽獎", "MrBeast", "加密貨幣", "賭場", "釣魚連結", "圖片"]
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Discord 伺服器的成員突然貼出假贈獎或賭場促銷：這通常是[被盜帳號](/learn/token-grabber)在散布詐騙。RaidProtect 的防詐騙功能 **ScamLens** 會分析貼出的圖片，刪除已知的**詐騙圖片**，並處罰發送它們的帳號。

<AntiScamMockup />

<InBrief>

- <BotIcon name="ScamLens" />**用途：** 在成員受騙之前，移除[詐騙](/learn/discord-scams)圖片（加密貨幣、假贈獎、假賭場促銷）。
- <BotIcon name="Time" />**預設：** RaidProtect 加入您的伺服器後立即啟用，不需設定。
- <BotIcon name="Settings" />**設定位置：** <SettingsPath to={['防護', 'Automod', '圖片']} />

</InBrief>

## <BotIcon name="ScamLens" />如何運作？ {#working}

ScamLens 會把每張貼出的圖片與已知的詐騙比對。編輯訊息時新增的圖片，也會像新訊息的圖片一樣被分析。

接下來取決於結果：

| 結果 | 訊息 | 作者 |
|---|---|---|
| **確定相符** | 立即刪除 | 受到處罰。處罰紀錄會註明受影響的頻道。 |
| **不確定相符** | 為了預防而刪除 | 不立即處罰：[由您的團隊決定](#incident)。 |
| **之後才確認為詐騙** | 在那時刪除 | 不自動處罰：[由您的團隊決定](#confirmed-later)。 |

處罰原因為「偵測到詐騙（加密貨幣圖片）」。在 <PremiumTag /> 伺服器上，被處罰的成員還會收到一則私訊。

訊息的文字不用來辨認詐騙，只用來找出被編輯過的詐騙訊息的副本：同一位作者在其他頻道貼出的相同文字，會連同它一起被刪除。

ScamLens 只處理**圖片**。其他類型的垃圾訊息由 [Antispam](./anti-spam.mdx) 和 [HoneyPot](./honeypot.md) 處理。

### 不確定相符 {#incident}

同一位成員因預防而被刪除的訊息會組成一個**事件**，記錄在單一則管理紀錄中。它會在第一則訊息後一分鐘發出，除非這位成員在這段時間內已被處罰。之後每出現新訊息就會補充：受影響的頻道、以劇透遮蓋的圖片。

紀錄中的「**處罰**」與「**忽略**」按鈕讓您的團隊決定，需要 `使成員暫時禁言` 權限。若 ScamLens 在最後一則訊息後的 15 分鐘內確認為詐騙，處罰會自動套用，並記錄在紀錄中。

### 之後才確認為詐騙 {#confirmed-later}

RaidProtect 會刪除訊息，但不會自行處罰。您的管理紀錄中會有一張卡片，註明預計的處罰，並附有「**處罰**」與「**忽略**」按鈕。需要 `使成員暫時禁言` 權限才能決定。訊息送出超過 24 小時後，就不會再發送卡片。

## <BotIcon name="Settings" />設定 ScamLens {#config}

ScamLens 是 [Automod](./automod.md) 的過濾器之一，在「**圖片過濾器**」畫面中設定。

1. 使用 [`/settings` 指令](../setup.md#settings)。
2. 開啟「**防護**」分頁。
3. 點擊「**Automod**」旁的「**設定**」。
4. 點擊「**圖片**」旁的「**設定**」。

<Settings start="imageFilter" />

### 啟用或停用 ScamLens {#toggle}

在「**圖片過濾器**」畫面中，點擊右上角的「**停用**」（或「**啟用**」）。每次變更都會記錄在您的紀錄中。

### 選擇處罰及其時長 {#sanction}

| 選單 | 可選項目 | 「**預設**」 |
|---|---|---|
| 「**套用的處罰**」 | 停權、軟停權、監禁、踢出、超時或警告 | 若已啟用，沿用您 [HoneyPot](./honeypot.md#sanction) 的處罰，否則為超時 |
| 「**處罰時長**」 | 5 分鐘、1 小時、1 天，或「**自訂值**」（例如 `30m`、`2h`、`7d`） | 若已啟用，沿用您 HoneyPot 的時長，否則為 **1 天** |

在此選擇的時長專屬於 ScamLens，獨立於 Antispam 與 HoneyPot。它也適用於之後才到達的處罰。

- 未設定角色的**監禁**會變成**超時**。
- 如果您的伺服器有[禁言角色](./sanctions.mdx#mute)，超過[禁言閾值](./sanctions.mdx#mute-threshold)的超時會改由該角色處理。
- 宣告處罰的公開訊息，沿用 [Antispam](./anti-spam.mdx#public-message) 的「**公開處罰訊息**」設定，有 <PremiumTag /> 時可以停用。

## <BotIcon name="Custom" />圖片目錄 <span className="badge-premium">Premium</span> {#catalog}

由我們維護的全球「Crypto Scam」目錄，會套用在所有伺服器上。

<PremiumCard only compact>

除了這份目錄，您還可以封鎖**自己的圖片**，無論內容為何：假 Nitro 的截圖、針對您社群的詐騙素材、您伺服器禁止的圖片……

**上限**：每個伺服器 2 份清單，每次上傳 10 張圖片。

</PremiumCard>

### 建立清單 {#lists}

<SettingsPath to={['防護', 'Automod', '圖片', '圖片目錄']} />

1. 點擊「**建立清單**」並為它命名。
2. 選擇清單的「**驗證頻道**」。
3. 點擊「**新增圖片**」，最多上傳 10 張圖片。結果會註明已新增的圖片、歸入的變體、略過的重複項目，以及被拒絕的圖片。

清單中的圖片一旦再次出現在您的伺服器，就會被刪除，其作者會受到[過濾器的處罰](#sanction)，若您為清單另外設定了處罰，則受到[清單的處罰](#list-sanction)。處罰原因會註明清單名稱（「清單「_名稱_」中的圖片」）。沒有處罰時，刪除會記錄在您的管理紀錄中，並附上頻道與清單。

### 清單的處罰 {#list-sanction}

每份清單都有自己的畫面。點擊清單旁的「**調整**」，然後選擇「**此清單的處罰**」，必要時再選擇其時長。「**與過濾器相同**」（預設）沿用圖片過濾器的處罰。

### 刪除清單 {#delete-list}

在清單畫面中，「**刪除清單**」會在確認後將它清除。此操作無法復原：其參考圖片不再被偵測，其專屬處罰也會消失。已施加的處罰會保留。以 Premium 建立的清單，即使訂閱結束後仍可刪除。

### 驗證頻道 {#review}

當某張圖片與您清單中的圖片相似但沒有確定相符時，我們會在該清單的**驗證頻道**中提示（「需要驗證，清單……」），並附上兩個按鈕：

- 「**確認，這是禁止內容**」：圖片會加入目錄，訊息被刪除，其作者受到處罰。
- 「**排除，這是正常內容**」：此圖片之後不會再觸發驗證。

需要 `管理伺服器` 權限才能決定。沒有驗證頻道時，您不會收到不確定相符的通知。

## <BotIcon name="Activity" />透明度 {#reports}

ScamLens 攔截的每個詐騙：

- 會出現在您伺服器的[透明度回顧](./transparency.md#recaps)中（「ScamLens 攔截了 X 個詐騙」）；
- 會計入 [HoneyPot](./honeypot.md) 的被通報帳號計數器；
- 並強化所有使用 RaidProtect 的**伺服器**的防護。

### 我們的月報 {#recaps}

我們每個月都會發布[**威脅氣象**](/blog/tags/threats)，公開回顧 ScamLens 的活動。數字為自 [2026 年 2 月 14 日上線](/blog/scamlens-early-activation)以來的累計，涵蓋所有受 RaidProtect 保護的伺服器：

| 報告 | 已刪除的詐騙圖片 | 已識別的被盜帳號 |
|---|---|---|
| [1 個月回顧](/blog/scamlens-1-month-recap) *（2026 年 3 月）* | 260,000 | 15,000 |
| [2026 年 4 月](/blog/threat-weather-april-2026) | 1,400,000 | 40,000 |
| [2026 年 5 月](/blog/threat-weather-may-2026) | 2,300,000 | 80,000 |
| [2026 年 6 月](/blog/threat-weather-june-2026) | 4,000,000 | 160,000 |

## 常見問題 {#faq}

### 如何封鎖 Discord 上的詐騙圖片？

將 RaidProtect 加入您的伺服器：ScamLens 一加入就會啟用。它會刪除已知的詐騙圖片，並處罰貼出圖片的帳號，不需要任何設定。

### 為什麼我伺服器的成員會貼出賭場或加密貨幣圖片？

他的帳號通常已被[盜用](/learn/token-grabber)：有別人正在利用它散布詐騙。ScamLens 會刪除這些圖片，並[處罰該帳號](#sanction)。

### ScamLens 免費嗎？

是的。偵測已知詐騙圖片、刪除與處罰都是免費的，且預設啟用。只有用來封鎖您自己圖片的[圖片目錄](#catalog)，僅限 [Premium](/premium) 伺服器。

### 如何在 Discord 伺服器封鎖特定的某張圖片？

有 [Premium](/premium) 時，建立一份[圖片清單](#lists)並把圖片加進去。這張圖片一旦再次出現在您的伺服器就會被刪除，其作者會受到您選擇的處罰。

### 需要設定 ScamLens 嗎？

不需要。ScamLens 在 RaidProtect 加入您的伺服器時就預設啟用。您無需設定任何項目就能立即受到保護。

### ScamLens 會封鎖圖片以外的東西嗎？

不會，ScamLens 只處理圖片。預設會封鎖已知的詐騙圖片。Premium 伺服器還可以透過圖片目錄加入自己的圖片。其他類型的垃圾訊息由 [Antispam](./anti-spam.mdx) 和 [HoneyPot](./honeypot.md) 處理。

### 詐騙圖片會受到什麼處罰？

預設情況下，ScamLens 會套用您 [HoneyPot](./honeypot.md#sanction) 的處罰與時長；若未啟用 HoneyPot，則為 1 天的超時。您可以在 `/settings` 的防護分頁、Automod 模組、圖片過濾器畫面中選擇其他處罰與時長。

### 如何停用 ScamLens？

在 `/settings` 的防護分頁中，點擊 Automod 旁的「**設定**」，再點擊圖片旁的「設定」，然後使用圖片過濾器畫面右上角的開關。
