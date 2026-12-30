---
title: "Discord 前綴指令：用 ?ban、?mute 管理伺服器"
sidebar_label: 訊息指令
description: "在 Discord 頻道直接輸入 ?ban 或 ?mute：啟用 RaidProtect 的前綴指令，選擇前綴並設定權限。"
keywords: ["驚嘆號", "不用斜線", "舊指令", "前綴"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

比起填寫斜線指令，您更喜歡在頻道裡直接輸入 `?ban` 嗎？RaidProtect 也支援 Discord 的前綴指令，在設定中稱為**訊息指令**。

<Anchor id="disabled" />預設為停用，只有斜線指令（`/`）可用。即使設定了前綴，斜線指令仍然可以使用。

## <BotIcon name="Settings" />選擇前綴 {#config}

1. 使用 [`/settings` 指令](../setup.md#settings)。
2. 在「**一般**」分頁中，點擊「**訊息指令**」旁的「**編輯**」。
3. 從清單中選擇前綴（`?`、`!`、`>` 或 `$`），或在「**自訂前綴**」輸入您自己的前綴（最多三個字元，優先於清單）。
4. 如果希望 RaidProtect 在讀取到含有指令的訊息後立即將其刪除，請勾選「**刪除指令訊息**」。

若要關閉訊息指令，請在同一份清單中選擇「**停用**」。

<SettingsModal name="prefix" />

:::tip
請避免使用伺服器中其他機器人已在用的前綴：它們的指令會互相衝突。
:::

## <BotIcon name="SupportsCommand" />前綴可用的指令 {#activated}

表格以前綴 `?` 為例：請換成您自己的前綴。[書寫規則](../commands.mdx#prefix)（選項順序、時長、原因）請參閱指令清單。

| 指令 | 其他名稱 |
|---|---|
| [`?raidmode`](../features/raid-mode.md) | |
| [`?joinlock`](../features/join-lock.mdx) | |
| [`?ban`](../features/moderation.mdx#ban) | |
| [`?tempban`](../features/moderation.mdx#tempban) | |
| [`?softban`](../features/moderation.mdx#softban) | |
| [`?unban`](../features/moderation.mdx#unban) | |
| [`?kick`](../features/moderation.mdx#kick) | |
| [`?mute`](../features/moderation.mdx#timeout) | `?timeout`, `?tempmute` |
| [`?unmute`](../features/moderation.mdx#untimeout) | `?untimeout`, `?untempmute` |
| [`?jail`](../features/moderation.mdx#jail) | |
| [`?tempjail`](../features/moderation.mdx#tempjail) | |
| [`?unjail`](../features/moderation.mdx#unjail) | |
| [`?warn`](../features/moderation.mdx#warn) | |
| [`?slowmode`](../features/moderation.mdx#slowmode) | `?slow` |
| [`?lock`](../features/channel-lock.md#lock) | |
| [`?unlock`](../features/channel-lock.md#unlock) | |
| [`?clear`](../features/moderation.mdx#clear) | `?clean` |
| [`?nick`](../features/moderation.mdx#nick) | `?nickname`, `?rename`, `?setnick` |
| [`?userinfo`](../features/utilities.mdx#userinfo) | `?ui` |
| [`?serverinfo`](../features/utilities.mdx#serverinfo) | `?ginfo` |
| [`?inviteinfo`](../features/utilities.mdx#inviteinfo) | `?ii` |

## <BotIcon name="Key" />套用指令權限 {#permissions}

在 Discord 的**伺服器設定 → 整合 → RaidProtect** 中，您可以依身分組、成員或頻道，允許或禁止每個指令。但 Discord 只會對斜線指令套用這些權限。

RaidProtect 有一個選項，可以把這些權限延伸到訊息指令，以及「**處罰使用者**」選單（在成員上按右鍵）中的處罰：

<SettingsPath to={['一般', '權限']} />

點擊「**編輯**」，然後勾選「**套用整合設定的權限**」。

<SettingsModal name="permissions" />

如此一來，被允許使用 `/ban` 的成員就能從「**處罰使用者**」選單進行停權，而被禁止使用 `/ban` 的成員也無法再使用 `?ban`。此選項預設為停用。

:::warning
Discord 的**整合**選單僅在電腦版和網頁版應用程式中提供，手機版沒有。
:::

## 常見問題 {#faq}

### 如何在 Discord 用前綴輸入指令？

輸入前綴、指令名稱，再依序輸入選項（不必寫選項名稱）。例如 `?warn @成員 你又違反了伺服器規則 3`：成員之後的所有內容都會成為原因。

### 斜線指令和前綴指令有什麼差別？

斜線指令由 Discord 在介面中提示每個選項，您不必記任何東西。前綴指令寫在一般訊息中，需要知道語法，但用鍵盤輸入更快。

### RaidProtect 的所有指令都能用前綴嗎？

不行，只有[上方表格](#activated)中的指令。其他指令，例如 `/sanctions`、`/modview`、`/snipe` 或 `/audit`，只能用斜線指令。
