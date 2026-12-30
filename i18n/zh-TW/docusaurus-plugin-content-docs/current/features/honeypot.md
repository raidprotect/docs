---
title: "Discord HoneyPot：用陷阱頻道擋下垃圾訊息帳號"
heading: "HoneyPot：對付垃圾訊息的陷阱頻道"
sidebar_label: HoneyPot
description: "在 Discord 伺服器建立陷阱頻道：被盜帳號與垃圾訊息機器人一發文就會被處罰，訊息也會被刪除。"
keywords: ["陷阱頻道", "抓機器人", "誘餌", "蜜罐"]
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

[被盜帳號](/learn/token-grabber)或垃圾訊息機器人，常會在 Discord 伺服器的每個頻道發同一則訊息。RaidProtect 的 **HoneyPot** 就利用這一點來抓住它們：這是一個 Antispam 陷阱頻道，**[沒有人應該在裡面發言](/learn/honeypot-warming)**。真正的成員會避開它，仍然在裡面發文的帳號會被自動處罰。

<HoneypotMockup />

<InBrief>

- <BotIcon name="HoneyPotWhite" />**用途**：抓住發送連結或文字垃圾訊息的[被盜帳號](/learn/hacked-account)與機器人。
- <BotIcon name="Sanctions" />**預設值**：啟用後，立即施加軟停權。
- <BotIcon name="Settings" />**設定位置**：<SettingsPath to={['防護', 'HoneyPot']} />

</InBrief>

## <BotIcon name="HoneyPotWhite" />陷阱頻道如何運作？ {#working}

當您啟用 HoneyPot 時，RaidProtect 會在您伺服器的**最上方**建立一個文字頻道，並隨機取一個清楚的名稱。這個頻道有三個特點：

- **所有人都能在其中發言**，包括尚未通過驗證碼的成員，以及擁有[監禁角色](./sanctions.mdx#jail)的成員。這是刻意的：被盜帳號或機器人不應能避開陷阱。
- 建立頻道時會發布**一則警告訊息**（「請勿在此發送任何訊息」），並附有「**Translate**」按鈕，讓每個人都能以自己的語言閱讀。
- 一旦抓到第一個帳號，「**Translate**」旁就會出現一個按鈕形式的**被檢舉帳號計數器**。

只要有成員在這個頻道發文：

1. RaidProtect 會施加**您選擇的處罰**（停權、軟停權、踢出、超時或監禁），且不會傳私訊給對方。
2. 該成員**在過去 10 分鐘內發送的訊息**會在整個伺服器被刪除，以便在垃圾訊息已蔓延到其他頻道時加以制止。
3. 這項操作會加入自動管理紀錄（原因：*透過被盜使用者帳號發送垃圾訊息*）。

如果您選擇了[處罰前延遲](#grace)，成員會先有機會表示這是誤會。

## <BotIcon name="Settings" />設定 HoneyPot {#config}

1. 使用 [`/settings` 指令](../setup.md#settings)。
2. 開啟「**防護**」分頁。
3. 點擊「**HoneyPot**」旁的「**設定**」。
4. 點擊右上角的「**啟用**」：RaidProtect 會建立頻道、設定權限並發布警告訊息。

<Settings start="honeypot" />

頻道建立後，您可以：

- **重新產生頻道**（「**HoneyPot 頻道**」旁的按鈕）：刪除舊頻道，並以新名稱建立新頻道。如果您認為有成員洩漏了陷阱頻道的名稱，好讓其他帳號避開它，這項功能就很有用。
- **停用**（右上角的開關）：刪除頻道並停止此功能。

:::warning 所需權限
RaidProtect 需要 `管理頻道` 和 `停權成員` 權限。沒有這些權限時，會顯示錯誤提示區塊，且按鈕會呈現灰色。
:::

### 用 /honeypot 開啟畫面 {#command}

`/honeypot` 指令會直接開啟這個畫面，不必經過 `/settings`。

<Command name="/honeypot" />

### 選擇處罰 {#sanction}

<SettingsPath to={['防護', 'HoneyPot', '套用的處罰']} />

HoneyPot 預設施加**軟停權**。這是個不錯的折衷：它會清除訊息並踢出被盜帳號，但帳號的真正主人在帳號安全後可以回來。您也可以選擇其他[處罰](/learn/discord-sanctions)：

| 處罰 | 效果 | 可選時長 | 可用性 |
|---|---|---|---|
| **停權** | 將成員移出伺服器並刪除其近期訊息。為臨時處罰（預設 1 天）。 | 永久、1 天、7 天、30 天 | 免費 |
| **軟停權** | 先停權再解除：刪除訊息，但成員可以回來 | 無 | 免費 |
| **踢出** | 將成員移出伺服器，他可以自由回來 | 無 | <PremiumTag /> |
| **超時** | 在所選的一段時間內禁止成員發言（沒有禁言角色時最長 28 天） | 5 分鐘、1 小時、1 天、28 天 | <PremiumTag /> |
| **監禁** | 給予伺服器上設定的[監禁角色](./sanctions.mdx#jail) | 永久、1 小時、1 天、7 天 | <PremiumTag /> |

有時長的處罰，請在「**時長**」選單中選擇（預設 1 天），或選「**自訂值**」輸入您自己的時長（例如 `5m`、`1h`、`2d`；最短 1 分鐘）。軟停權與踢出的選單會變灰。

**永久**停權或監禁不會自行解除。更換處罰時，若所選時長仍然適用就會保留（永久不會變成超時）。

只有**停權**和**軟停權**能讓 Discord 一次性在**整個伺服器**原生刪除被盜帳號的訊息。

<PremiumCard only>

對於其他處罰（踢出、超時、監禁），RaidProtect 需要自行刪除訊息。

</PremiumCard>

:::info 處罰改變時
- 未設定角色的**監禁**會變成**超時**。選單會在處罰下方註明。
- 如果您的伺服器有[禁言角色](./sanctions.mdx#mute)，超過[禁言閾值](./sanctions.mdx#mute-threshold)的超時會改由該角色處理。
- 如果您的伺服器失去 Premium，Premium 處罰會在下次觸發時自動恢復為**軟停權**。
:::

### 處罰前延遲 {#grace}

<SettingsPath to={['防護', 'HoneyPot', '處罰前延遲']} />

善意的成員可能不小心在 HoneyPot 發言。**處罰前延遲**讓他在被處罰之前有時間說明。您可以選擇「**立即處罰**」（預設），或「**先詢問，後處罰**」（延遲 30 秒、1 分鐘、2 分鐘或 5 分鐘）。

啟用延遲時：

- 訊息會被**刪除**，陷阱頻道中會**提及**該成員，並附上「**這是誤會**」按鈕；
- 只有該成員能點擊按鈕。若他在時限內點擊，就不會施加任何處罰；
- 若在延遲結束前沒有點擊，處罰就會生效。

:::info
垃圾訊息機器人通常會在各處發布相同的文字。在其他地方發布**相同訊息**的帳號會被**立即**處罰，不必等待。
:::

### 忽略的成員 {#ignore}

<SettingsPath to={['防護', 'HoneyPot', '忽略的成員']} />

選擇在 HoneyPot 發言時，**哪些人不會被處罰**：

- 「**無人（無法處罰的成員除外）**」*（預設）*：所有人都會被處罰，包括工作人員。只有機器人無法管理的成員（角色位階高於 RaidProtect）會被自動排除。
- 「**工作人員（管理員 / 管理伺服器 / 管理頻道）**」：擁有 `管理員`、`管理伺服器` 或 `管理頻道` 權限的成員不會被處罰。
- 「**Antispam 忽略的成員**」：RaidProtect 沿用 [Antispam](./anti-spam.mdx#ignore) 所忽略的角色和成員。如果該清單為空，則擁有 `管理員`、`管理伺服器` 或 `管理訊息` 權限的成員會被忽略。

無論如何，RaidProtect **絕不會處罰自己或其他機器人**：機器人不會觸發 HoneyPot。

## <BotIcon name="ScamLens" />HoneyPot 與 ScamLens：各司其職？ {#scamlens-combo}

**[ScamLens](./scam-images.md)** 是 RaidProtect 的防詐騙功能。它在您的伺服器上預設啟用，不需要任何設定：它會分析圖片，刪除已知的詐騙圖片（加密貨幣、假抽獎、假賭場優惠），並處罰被盜的帳號，可靠度非常高。

因此，對於圖片詐騙，ScamLens 已經綽綽有餘。如果您想要最高等級的安全，並擋下**其他類型的垃圾訊息**，HoneyPot 是很好的補充。兩者同時啟用時：

- **ScamLens 先行**。如果在 HoneyPot 發出的圖片已是已知圖片，就由 ScamLens 刪除訊息並處罰被盜帳號；HoneyPot 的處罰不會再重複施加。若 ScamLens 只刪除訊息而沒有處罰，HoneyPot 會立刻處罰，不經[延遲](#grace)。
- **HoneyPot 接手**處理其餘所有情況：尚未被辨識的新圖片、連結垃圾訊息、大量提及、文字突襲、機器人。
- **每張被 HoneyPot 抓到的新圖片都會豐富 ScamLens**，之後它就能在所有受保護的伺服器上封鎖這張圖片。
- **ScamLens 跟隨您的 HoneyPot**：只要您沒有為它設定專屬的設定，它就會套用您 HoneyPot 的[處罰與時長](./scam-images.md#config)。

## 常見問題 {#faq}

### 如何在 Discord 擋下垃圾訊息機器人？

在 `/settings` 的「防護」分頁啟用 HoneyPot：在每個頻道發文的機器人也會在陷阱頻道發文，並被自動處罰。[Antispam](./anti-spam.mdx) 負責在其他頻道發送過多訊息的成員，[ScamLens](./scam-images.md) 則負責詐騙圖片。

### 如何在 Discord 建立 HoneyPot 頻道？

您不需要自己建立頻道。執行 `/honeypot` 指令，然後點擊「**啟用**」：RaidProtect 會在伺服器頂端建立陷阱頻道、設定權限，並在其中發布警告訊息。

### HoneyPot 是免費的嗎？

是的。陷阱頻道免費，處罰可選軟停權或停權。踢出、超時與監禁僅限 [Premium](/premium) 伺服器使用。

### 已經有 ScamLens，還需要 HoneyPot 嗎？

對於圖片詐騙，ScamLens 就綽綽有餘：它預設啟用，能自行偵測、刪除並處罰。HoneyPot 主要用於阻擋其他類型的垃圾訊息，例如連結垃圾訊息、文字突襲和機器人。

### HoneyPot 會施加什麼處罰？

預設為軟停權。您可以選擇其他處罰：停權和軟停權免費，而踢出、超時和監禁僅限 Premium 伺服器使用。HoneyPot 的停權預設持續 1 天，您可以修改此時長。

### 成員不小心在 HoneyPot 發言，該怎麼辦？

請啟用處罰前延遲：訊息會被刪除，成員會被提及，並有 30 秒到 5 分鐘的時間點擊「**這是誤會**」。若他在時限內點擊，就不會被處罰。不過，在別處發出相同訊息的帳號會被立即處罰。

### 工作人員在 HoneyPot 發言會被處罰嗎？

取決於「**忽略的成員**」選項。預設所有人都會被處罰，包括工作人員。RaidProtect 絕不會處罰自己，機器人也絕不會觸發陷阱。

### 被 HoneyPot 抓到的帳號，訊息會怎麼處理？

除了處罰之外，該成員在過去 10 分鐘內發送的訊息也會在整個伺服器上被刪除，以便在垃圾訊息已蔓延到其他頻道時加以制止。
