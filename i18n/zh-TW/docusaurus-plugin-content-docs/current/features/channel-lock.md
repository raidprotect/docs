---
title: "鎖定 Discord 頻道：/lock 與 /unlock"
heading: "鎖定頻道或分類"
sidebar_label: 頻道鎖定
description: "用 /lock 鎖定 Discord 頻道或整個類別，成員無法發言，可指定時長，或直到 /unlock 為止。"
keywords: ["禁止發言", "鎖定頻道", "關閉頻道", "lock", "unlock", "鎖頻"]
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : masquée pour le moment */}

爭吵升溫、垃圾訊息氾濫，或有公告需要保持顯眼？用 `/lock` 鎖定 Discord 頻道：成員仍可閱讀，但無法發言。用 `/unlock` 解除，或在您指定的時間後自動解除。

<InBrief>

- <BotIcon name="Locking" />**用途**：在需要讓場面冷靜下來時，禁止成員在頻道或類別中發言。
- <BotIcon name="Time" />**預設**：頻道會一直鎖定，直到 `/unlock`，除非您指定時長。
- <BotIcon name="SupportsCommand" />**指令**：`/lock` 與 `/unlock`

</InBrief>

## <BotIcon name="Locking" />鎖定頻道 {#lock}

<Command name="/lock [#channel] [duration] [reason] [--silent]" />

RaidProtect 會移除 `@everyone` 角色在該頻道及其討論串中傳送訊息的權限。

- **`[#channel]`**：頻道的提及或 [ID](../guides/id.mdx)。未指定時，我們會鎖定您執行指令的頻道。
- **`[duration]`**：經過這段時間後，頻道會[自動解除鎖定](#lock-duration)。
- **`[reason]`**：鎖定頻道的原因（*清理聊天*、*重要公告*等）。
- **`--silent`**：頻道中不會顯示任何公告，只有您會收到確認。

此指令支援文字、公告、語音、論壇、媒體、舞台頻道與類別，但不支援討論串。同一個頻道每 10 分鐘只能鎖定一次。

:::warning
`/lock` 只對 `@everyone` 生效。如果所有人都擁有的某個角色在該頻道有明確的發言權限，其成員仍然可以發言：請移除該角色的這項權限。

相反地，對於您團隊的角色，這項權限很有用：工作人員在 `/lock` 期間仍可發言。[稽核](./audit.md)不再將它標示為多餘。
:::

### 暫時鎖定 {#lock-duration}

加上 `[duration]`，例如 `15m`、`1h` 或 `2d`，RaidProtect 就會**自動解除頻道鎖定**，您不必費心記得。時長不能超過處罰的最長時長。

### 鎖定分類 {#lock-category}

提供類別而不是頻道：其所有可見頻道（不含討論串）會一次鎖定，對類別使用 `/unlock` 則一併解除。

已經禁止發言的頻道（規則、公告）會維持原樣，鎖定與解除時都一樣。類別的暫時鎖定到期時，只會有一行紀錄，列出類別名稱與解除鎖定的頻道數量。

## <BotIcon name="Key" />解除頻道鎖定 {#unlock}

<Command name="/unlock [#channel] [reason] [--silent]" />

RaidProtect 會將 `@everyone` 傳送訊息的權限還原為鎖定前的狀態。您可以提供 `[reason]`（*討論重新開放*、*公告結束*等）。使用 `--silent` 時，頻道中不會顯示任何公告。

`/lock` 與 `/unlock` 也可以[用前綴使用](../guides/prefix.md)。要修改頻道權限，RaidProtect 需要「**管理頻道**」與「**管理角色**」。

## <BotIcon name="Settings" />在頻道名稱中顯示鎖頭 {#config}

啟用此選項後，`/lock` 會將頻道改名為 `🔒-頻道名稱`，`/unlock` 則移除鎖頭。成員直接在清單中就能看到頻道狀態。此選項**預設為停用**。

1. 使用 [`/settings` 指令](../setup.md#settings)。
2. 開啟「**工具**」分頁。
3. 點擊「**頻道鎖定**」旁的「**啟用**」（或「**停用**」）。

<Settings start="home:utilities" />

重新命名需要「**管理頻道**」權限。

## 常見問題 {#faq}

### 如何在 Discord 鎖定頻道？

在要關閉的頻道輸入 `/lock`，或從其他頻道輸入 `/lock #頻道`。成員在您執行 `/unlock` 之前都無法發言。需要「**管理訊息**」權限。

### 如何暫時鎖定 Discord 頻道？

在指令中加上時長，例如 `/lock #一般 1h`。結束時 RaidProtect 會自動解除鎖定。

### 可以鎖定目前所在以外的頻道嗎？

可以，將頻道作為第一個參數：`/lock #一般 30m 突襲進行中`。

### 如何一次鎖定多個頻道？

把它們放進同一個類別，再對類別使用 `/lock`：所有可見頻道會一次鎖定。若要在攻擊期間讓整個伺服器停止發言，請改將 [DISCON](./discon.md) 設為第 1 級。

### 為什麼有些成員在鎖定的頻道中仍可發言？

鎖定只會移除 `@everyone` 角色的發言權。在該頻道中擁有明確發言權限的角色會保留該權限。

### 如何在鎖定的頻道名稱加上鎖頭？

在 `/settings` 的「工具」分頁中，啟用「頻道鎖定」。此選項預設為停用。
