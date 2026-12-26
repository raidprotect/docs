---
title: "Discord 防突襲機器人：保護伺服器"
heading: "防突襲：封鎖大批帳號湧入"
sidebar_label: 防突襲
description: "RaidProtect 的防突襲會偵測湧入伺服器的帳號人潮並自動封堵。設定、指令與常見問題一次看。"
keywords: ["攻擊", "raid", "大量加入", "炸群攻擊", "防炸群"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

[Discord 突襲](/learn/discord-raid)是指一大批帳號在幾秒內湧入您的伺服器，對成員洗版或騷擾。RaidProtect 的**防突襲**會偵測這波人潮並自動擋下，即使沒有任何管理員在線也一樣。您可以決定機器人如何處理新加入者：封鎖邀請、踢出，或送往[驗證碼](./captcha.md)。

<RaidModeMockup />

<InBrief>

- <BotIcon name="AntiraidWhite" />**用途**：擋下大量帳號湧入，人潮過後再重新開放伺服器。
- <BotIcon name="Time" />**預設值**：10 秒內有 10 人加入即啟動，持續 5 分鐘。
- <BotIcon name="Settings" />**設定位置**：<SettingsPath to={['新成員加入', 'Auto RaidMode']} />

</InBrief>

## <BotIcon name="AntiraidWhite" />防突襲如何運作？ {#raid-mode}

<Anchor id="working" />突襲期間，帳號湧入的速度比管理員封鎖的速度更快。因此 RaidProtect 不會逐一處理，而是讓伺服器進入**突襲模式**，一次處理所有新加入者。

1. **偵測人潮**。「**Auto RaidMode**」會統計 10 秒內的加入人數，超過您設定的門檻就啟動突襲模式。
2. **擋下新加入者**。預設由 Discord 關閉邀請，您也可以選擇[其他處理方式](#action)。
3. **處理這波人潮**。已經進入的帳號會被踢出，若您選擇驗證碼類的處理方式，則會被送回驗證碼之後。
4. **重新開放伺服器**。突襲模式會在[您設定的時長](#duration)後關閉，最長 24 小時。

每次啟動與停用，紀錄頻道都會發布一則訊息。期間[歡迎訊息](./onboarding.md#welcome-message)會暫停，以免歡迎頻道被洗滿。

## <BotIcon name="Settings" />設定自動防突襲 {#config}

1. 使用 [`/settings` 指令](../setup.md#settings)。
2. 開啟「**新成員加入**」分頁。
3. 點擊「**Auto RaidMode**」旁的「**設定**」。
4. 使用右上角的開關將它啟用。

以下所有設定都在這個畫面中。RaidProtect 需要「**管理伺服器**」權限。

<Settings start="antiraid" />

### 加入人數 {#threshold}

<SettingsPath to={['新成員加入', 'Auto RaidMode', '成員數 / 10 秒']} />

可選擇 10 秒內 10、15、20 或 30 位成員，或使用「**自訂值**」。多數伺服器設在 10 到 20 之間即可。如果您的伺服器常有大量成員同時加入，請調高這個數字：否則一則公告或一次合作活動，就可能在沒有突襲的情況下觸發突襲模式（誤判）。

### 時長 {#duration}

<SettingsPath to={['新成員加入', 'Auto RaidMode', '時長']} />

可選擇 1、2、5 或 10 分鐘，或使用「**自訂值**」，範圍從 10 秒到 24 小時（例如 `5m 30s`）。預設的突襲模式持續 5 分鐘。

### 突襲期間的處理方式 {#action}

<SettingsPath to={['新成員加入', 'Auto RaidMode', '突襲期間的處理方式']} />

| 處理方式 | 新帳號會怎樣 | 適用條件 |
|---|---|---|
| 「**封鎖邀請**」（預設） | Discord 關閉伺服器邀請，沒有人能進入。 | 免費，需要社群功能 |
| 「**踢出新加入的成員**」 | 每位新加入者都會被踢出，並收到私訊，邀請他在突襲結束後回來。 | <PremiumTag /> |
| 「**傳送驗證碼**」 | 新加入者必須通過驗證碼才能進入。 | 免費，需啟用驗證碼 |
| 「**突襲期間凍結驗證碼**」 | 新加入者要等這波人潮結束後才能通過驗證碼。 | 免費，需啟用驗證碼 |

:::warning
「**封鎖邀請**」需要 Discord 的社群功能。[請確認您的伺服器已啟用社群。](../guides/community.md)其他處理方式不需要。

如果您選了驗證碼類的處理方式，但驗證碼無法使用，RaidProtect 會先踢出這波人潮，再封鎖邀請。
:::

:::tip
選擇驗證碼類的處理方式時，請將[驗證碼的觸發方式](./captcha.md#trigger)設為「**自動**」：這樣您的新成員只有在突襲期間才需要通過驗證碼。
:::

#### 踢出新加入的成員 <span className="badge-premium">Premium</span> {#kick-mode}

<PremiumCard only compact>

「**踢出新加入的成員**」不需要 Discord 社群功能即可運作。它取代了舊的「**踢出模式**」開關。若 Premium 到期，處理方式會回到「**封鎖邀請**」。

</PremiumCard>

### 突襲期間關閉私訊 {#close-dm}

<SettingsPath to={['新成員加入', 'Auto RaidMode', '關閉私訊']} />

突襲者常趁機透過私訊向您的成員發送[詐騙](/learn/token-grabber)與釣魚訊息。啟用此選項後，Auto RaidMode 一啟動，伺服器成員之間的私訊就會關閉，結束時再恢復為先前的設定。

只有在處理方式為「**封鎖邀請**」時才會生效。若要長期關閉私訊，請使用[私訊鎖定](./dm-lock.mdx)。

## <BotIcon name="Alert" />手動啟動或停止突襲模式 {#enable}

發現突襲在門檻之下悄悄開始，或預期會有攻擊？不必等待偵測。

<Command name="/raidmode [status] [duration]" />

- **不帶選項**時，指令會顯示突襲模式的狀態，並附上啟動或停止的按鈕。
- <Anchor id="disable" />**`[status]`**：`True` 啟動，`False` 停止。
- **`[duration]`**：例如 `30m` 或 `2h`，最長 24 小時。未指定時長時，套用 Auto RaidMode 的時長。

手動突襲模式套用與 Auto RaidMode 相同的[處理方式](#action)。這個指令也可以[用前綴使用](../guides/prefix.md)。

若要讓伺服器對新成員關閉超過 24 小時，請改用 `/joinlock` 的[加入鎖定](./join-lock.mdx)。

## <BotIcon name="User" />突襲期間讓特定成員加入 {#bypass-raid}

在等待您信任的人嗎？給他 10 分鐘，讓他不被踢出就能加入伺服器。

<Command name="/bypass raid [user]" />

請將 `[user]` 換成對方的 [ID](../guides/id.mdx)。不帶使用者時，指令會顯示已獲准的成員清單，同時最多 7 位。

:::warning
這個指令只適用於「**踢出新加入的成員**」。如果邀請被封鎖，Discord 不會讓任何人進入。若使用驗證碼類處理方式，請使用[驗證碼的略過功能](./captcha.md#bypass)。
:::

## <BotIcon name="Calendar" />拒絕太新的帳號 {#minage}

突襲者常用當天剛建立的帳號。您可以全年拒絕這類帳號，而不只是在突襲期間。

<FeatureCard icon="Calendar" title="帳號最低年齡" to="/docs/features/onboarding#minage">

選擇所需的帳號年齡，以及太新的帳號會怎樣：踢出、隔離到達到所需年齡為止，或在驗證碼之後等待。

</FeatureCard>

### 允許新帳號加入 {#bypass-minage}

<Command name="/bypass minage [user]" />

完整說明請見[最低年齡的略過功能](./onboarding.md#bypass-minage)。

## 常見問題 {#faq}

### 我的 Discord 伺服器遭到突襲，該怎麼辦？

請立刻用 `/raidmode` 啟動突襲模式，擋下新的加入者。如果已經進入的突襲者正在洗版，請用 [`/lock`](./channel-lock.md) 鎖定受影響的頻道，或將 [DISCON](./discon.md) 調到第 1 級，取消 `@everyone` 的發言權限。情況平息後，封鎖剩下的帳號，並用[備份](./backup.md)修復受損的頻道或身分組。

### 如何保護 Discord 伺服器免受突襲？

啟用 Auto RaidMode，要求[帳號最低年齡](./onboarding.md#minage)，並在入口加上[驗證碼](./captcha.md)。至於仍然進來的人，由 [Antispam](./anti-spam.mdx) 處理他們的訊息。

### RaidProtect 的防突襲是免費的嗎？

是的。自動偵測、`/raidmode` 指令、封鎖邀請，以及兩種驗證碼處理方式都是免費的。只有「**踢出新加入的成員**」僅限 [Premium](/premium) 伺服器使用。

### 突襲模式在沒有突襲時啟動了，該如何避免？

通常是因為許多成員同時加入，例如公告發布後。請用 `/raidmode` 停止它，然後在 Auto RaidMode 的設定中調高[加入人數](#threshold)。

### 防突襲和 Antispam 有什麼差別？

防突襲監控的是**加入**：它擋下一大批湧入伺服器的帳號。[Antispam](./anti-spam.mdx) 監控的是**訊息**：它處罰發送過多訊息的成員。

### 突襲模式會自動啟動嗎？

是的。預設情況下，只要 10 秒內有 10 位使用者加入您的伺服器，就會啟動突襲模式。這個門檻可以在 Auto RaidMode 的設定中調整。

### 突襲模式會對新加入者做什麼？

視所選的處理方式而定：封鎖邀請（預設）、踢出新加入者（[Premium](/premium)）、將他們送往驗證碼，或讓他們在凍結的驗證碼之後等待，直到這波人潮結束。

### 如何手動啟動突襲模式？

擁有踢出權限的使用者執行 `/raidmode` 指令。隨後紀錄頻道會發布一則訊息告知已啟動，並對新加入者套用所選的處理方式。

### 突襲模式會自動停用嗎？

是的。它會在 `/raidmode` 所設的時長後關閉，若沒有設定，則依 Auto RaidMode 的時長（預設 5 分鐘，最長 24 小時）。您也可以用同一個指令提前停止。

### 需要啟用 Discord 社群嗎？

只有「**封鎖邀請**」處理方式需要，因為它使用 Discord 的邀請關閉功能。「**踢出新加入的成員**」、「**傳送驗證碼**」和「**突襲期間凍結驗證碼**」則無需社群即可運作。

### 突襲期間可以讓合法成員加入嗎？

可以，當處理方式為「**踢出新加入的成員**」時，使用 `/bypass raid [使用者]` 指令：該成員有 10 分鐘可以加入而不被踢出（同時最多 7 位略過的使用者）。若使用驗證碼類處理方式，請使用 `/bypass captcha [使用者]`。
