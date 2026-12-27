---
title: "在 Discord 伺服器安裝 RaidProtect 防護機器人"
sidebar_label: 安裝
description: "幾分鐘內在 Discord 伺服器安裝 RaidProtect：/setup 精靈啟用建議的防護，/settings 調整其餘設定。"
keywords: ["安裝機器人", "邀請機器人", "新增機器人", "設定教學", "開始使用", "第一次使用"]
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"在 Discord 伺服器上安裝 RaidProtect","description":"使用 /setup 與 /settings 指令安裝並設定 RaidProtect 防護機器人。","step":[{"@type":"HowToStep","position":1,"name":"執行 /setup","text":"在機器人可用的頻道中輸入 /setup，開啟安裝精靈。"},{"@type":"HowToStep","position":2,"name":"選擇防護","text":"依序瀏覽一般、新成員加入、防護與管理各區段。為您的伺服器建議的防護已經勾選：請依需要調整。"},{"@type":"HowToStep","position":3,"name":"確認摘要","text":"機器人會顯示它將建立、修改與設定的項目摘要。點擊「安裝」即可套用。"},{"@type":"HowToStep","position":4,"name":"使用 /settings 調整","text":"隨時使用 /settings：儀表板將設定整理為五個分頁，一般、新成員加入、防護、管理與工具。"}]}).replace(/</g, '\\u003c')}</script>
</Head>

剛把 RaidProtect 加入 Discord 伺服器嗎？只要兩個指令就能完成設定：[`/setup`](#install) 一次安裝建議的防護，之後隨時可以用 [`/settings`](#settings) 調整所有設定。

<InviteCard />

## <BotIcon name="Info" />從哪裡開始 {#etapes}

全新的伺服器請依照以下順序：

1. **檢查機器人的位置**。RaidProtect 需要**管理員**權限，以及與管理員同等位置的身分組：它無法處罰[位階比它高](#hierarchy)的成員。
2. **執行 [`/setup`](#install)**，選擇要安裝的防護。看過摘要後，RaidProtect 會建立紀錄頻道，以及所需的頻道與身分組。
3. **設定新成員加入**：在 [`/settings`](#settings) 的「**新成員加入**」分頁，設定[驗證碼](./features/captcha.md)、[Auto RaidMode](./features/raid-mode.md) 與[新成員歡迎](./features/onboarding.md)。
4. **設定處罰**：在「**管理**」分頁設定[監禁與禁言角色](./features/sanctions.mdx)。RaidProtect 的[紀錄頻道](./features/moderation.mdx#logs)可在「**工具**」分頁確認。
5. **設定 [Antispam](./features/anti-spam.mdx)**：在「**防護**」分頁，選一個預設組合就足以開始。

:::info Discord 社群
只有少數設定需要 Discord 的[社群模式](./guides/community.md)，例如 Auto RaidMode 的邀請封鎖與[私訊鎖定](./features/dm-lock.mdx)。驗證碼不需要。
:::

## <BotIcon name="Succeed" />用 /setup 安裝防護 {#install}

<Command name="/setup" />

精靈會一個區段一個區段地引導您。在最後的摘要之前，不會建立或修改任何內容，只有語言例外，選擇後立即生效。

### 跟著精靈操作 {#recommended}

<Settings start="setup:0" />

1. <Anchor id="wizard" />執行 `/setup`。如果 RaidProtect 缺少權限，或有身分組的位置比它高，精靈會告訴您。出現「**重新檢查**」按鈕時，請先修正再點擊它。
2. 用「**下一步**」依序瀏覽**一般**、**新成員加入**、**防護**與**管理**區段。在每個區段勾選想要的防護。想在同一個畫面看到全部，請點擊「**精簡檢視**」。
3. 點擊「**繼續**」，查看將建立、修改或設定的項目摘要。
4. 點擊「**安裝**」套用。

精靈會依伺服器的規模、是否公開、是否為社群伺服器或有標籤，先勾選建議的防護，並告訴您原因。以下是每個區段提供的項目與起始設定：

| 區段 | 防護 | 起始設定 |
|---|---|---|
| **一般** | 伺服器[語言](./language.md) | 您 Discord 伺服器的語言 |
| | [訊息指令](./guides/prefix.md) | 前綴 `?` |
| **新成員加入** | [Auto RaidMode](./features/raid-mode.md) | 10 秒內加入 10 位成員 |
| | [驗證碼](./features/captcha.md) | `#驗證` 頻道與 `@未驗證` 身分組 |
| | [帳號最短註冊時長](./features/onboarding.md#minage) | 6 小時 |
| | [歡迎訊息](./features/onboarding.md#welcome-message) | 在您選擇的頻道 |
| **防護** | [Antispam](./features/anti-spam.mdx) | 啟用 |
| | [其他伺服器](./features/automod.md#servers) | 刪除前往其他伺服器的邀請 |
| | [HoneyPot](./features/honeypot.md) | 一個陷阱頻道 |
| | [預防性慢速模式](./features/slowmode.md) <PremiumTag /> | 在您選擇的頻道 |
| | [私訊鎖定](./features/dm-lock.mdx) | 啟用 |
| **管理** | [檢舉](./features/reports.md) | 啟用 |
| | [標籤角色](./features/tag-role.md) | `@Tag` 身分組 |

[DISCON](./features/discon.md) 也在精靈中說明：它永遠啟用，不需要安裝。[自動身分組](./features/onboarding.md#autorole)則不在精靈中：請到 `/settings` 的「**新成員加入**」分頁設定。

### RaidProtect 會在您的伺服器上變更什麼 {#changes}

除了您選擇的防護，安裝還會：

- **建立 `#raidprotect-logs` 頻道**（若不存在），僅管理員與新增機器人的人看得到；
- **移除 `@everyone` 的[危險權限](/learn/discord-permissions)**：管理員、停權成員、踢出成員、管理伺服器、管理頻道、管理角色、管理訊息、管理 Webhook 與討論串、提及 `@everyone`、暫時禁言成員。

最後，[安全稽核](./features/audit.md)的預覽會顯示還能改進的地方。捷徑可以讓您測試驗證碼、自訂歡迎訊息，或開啟所有設定。

### 之後重新執行 /setup {#rerun}

您可以在已設定好的伺服器上重新執行 `/setup`，或用來繼續失敗的步驟。已啟用的防護會預先勾選，不會重做：現有的驗證碼面板與已啟用的私訊鎖定都會保留。

:::warning 停用防護
在 `/setup` 中取消勾選防護並不會停用它。要關閉它，請使用 [`/settings`](#settings)。
:::

## <BotIcon name="Settings" />用 /settings 修改設定 {#settings}

<Command name="/settings" />

這個指令會開啟 RaidProtect 的儀表板，以只有您看得到的暫時訊息顯示。

### 儀表板 {#menu}

請在下方瀏覽，按鈕都可以點擊：

<Settings start="home:arrivals" />

每一行都會顯示該設定的目前值和一個按鈕：「**設定**」會開啟專屬畫面，「**編輯**」會開啟輸入視窗。任何變更都會立即生效。

| 分頁 | 可以設定的內容 |
|---|---|
| **一般** | [語言](./language.md)、[訊息指令](./guides/prefix.md)、[權限](./guides/prefix.md#permissions)、伺服器[時區](#timezone)與[身分組層級](#hierarchy) |
| **新成員加入** | [Auto RaidMode](./features/raid-mode.md)、[驗證碼](./features/captcha.md)、[帳號最短註冊時長](./features/onboarding.md#minage)、[自動身分組](./features/onboarding.md#autorole)與[歡迎訊息](./features/onboarding.md#welcome-message) |
| **防護** | [DISCON](./features/discon.md)、[Antispam](./features/anti-spam.mdx)、[Automod](./features/automod.md)（[圖片過濾](./features/scam-images.md)、[連結](./features/automod.md#links)、[其他伺服器](./features/automod.md#servers)與[檔案副檔名](./features/automod.md#files)）、[HoneyPot](./features/honeypot.md)、[預防性慢速模式](./features/slowmode.md)、[Authentication Manager](./features/authentication-manager.mdx)與[私訊鎖定](./features/dm-lock.mdx) |
| **管理** | [處罰](./features/sanctions.mdx)、[管理政策](./features/sanctions.mdx#escalation)、[多帳號](./features/alt-accounts.md)（Identity Update，僅限 Premium 伺服器的實驗功能）、[伺服器紀錄](./features/logs.md)、[檢舉](./features/reports.md)與[透明度](./features/transparency.md) |
| **工具** | [備份](./features/backup.md)、[標籤角色](./features/tag-role.md)、[頻道鎖定](./features/channel-lock.md)、[值勤身分組](./features/moderation.mdx#onduty)、[RaidProtect 紀錄](./features/moderation.mdx#logs)與訊息快取 |

僅限 [Premium](/premium) 的畫面仍然可以瀏覽。更新之後，**新**標記會在兩週內標示剛推出的設定，其分頁在您開啟之前也會有標記。

<details>
<summary>按鈕變灰或操作被拒絕</summary>

即使 RaidProtect 沒有**管理頻道**或**管理角色**權限，`/settings` 也能開啟。需要這些權限的每個操作（「**幫我建立一個**」、啟用驗證碼或選擇其頻道、HoneyPot、監禁、檢舉的頻道）會拒絕執行，並說明缺少哪些權限。

在驗證碼畫面中，只要 RaidProtect 還沒有**踢出成員**與**管理角色**權限，頻道選單與「**建立**」、「**啟用**」按鈕就會變灰。

</details>

### 身分組層級 {#hierarchy}

Discord 只允許機器人管理位於它最高身分組之下的身分組。如果某個身分組高於 RaidProtect，機器人就無法給予或移除它，也無法處罰擁有它的成員。「**層級**」畫面會顯示相關的身分組：

<SettingsPath to={['一般', '層級']} />

點擊「**檢查**」。

<Settings start="hierarchy" />

畫面會先顯示 RaidProtect 最高身分組的位置，接著列出：

- **無法運作的設定**：位於 RaidProtect 之上、但它必須指派或移除的身分組，例如監禁身分組或自動身分組，並附上使用該身分組的設定。
- **位於 RaidProtect 之上的身分組**：各自附上成員數。RaidProtect 無法處罰這些成員。
- **由整合管理的身分組**：機器人、加成或訂閱所用的身分組。沒有人會手動給予它們；位於 RaidProtect 之上時，只會讓它無法處罰擁有這些身分組的成員。

**修正方式**：開啟伺服器設定 > 身分組，將 RaidProtect 的身分組拖曳到它必須管理的身分組之上，然後點擊「**重新檢查**」。「**如何提升 RaidProtect 的位置**」會提醒這些步驟。

:::info
除非您是伺服器擁有者，否則只能將身分組移到您自己的最高身分組之下。
:::

### 時區 {#timezone}

<SettingsPath to={['一般', '時區']} />

RaidProtect 所有在固定時間發布的內容都用它，例如[透明度彙總](./features/transparency.md#recaps)。點擊「**編輯**」，然後選擇您的 UTC 時差，或輸入時區識別碼，例如 `Europe/Paris`，夏令時間就會自動處理。未設定時，伺服器使用 UTC。

### 重置設定 {#reset}

在 `/settings` 中開啟該設定，然後點擊「**重置**」。它會立即重置，不需確認。只有破壞性的操作（例如刪除驗證碼）才會要求您確認。

### 自訂機器人 <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

儀表板底部的「**自訂**」按鈕可以改變 RaidProtect 在您伺服器上的外觀：暱稱、頭像、橫幅、字型、暱稱的效果與顏色。

接受的圖片格式為 PNG、JPEG、GIF 或 WebP，最大 10 MB。若 Premium 結束，頭像、橫幅與暱稱樣式會恢復為 RaidProtect 的預設，暱稱則會保留。

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />您的伺服器該怎麼設定？ {#quelle-config}

`/setup` 精靈已涵蓋大部分重點。若想更進一步，或想用 AI 規劃您的安裝，請從您擔心的問題出發：

| 您的問題 | 該設定什麼 |
|---|---|
| [突襲](/learn/discord-raid)：一大批帳號同時湧入 | [Auto RaidMode](./features/raid-mode.md) 會在攻擊期間封鎖或過濾新成員。[DISCON](./features/discon.md) 讓您一鍵強化整個伺服器。 |
| [垃圾訊息](/learn/spam-discord)、廣告、詐騙連結 | [Antispam](./features/anti-spam.mdx) 會自動處罰。[HoneyPot](./features/honeypot.md) 能誘捕垃圾訊息帳號。 |
| 大量加入的[機器人](/learn/self-bot) | [驗證碼](./features/captcha.md)要求每位新成員證明自己是真人。[帳號最短註冊時長](./features/onboarding.md#minage)會擋下前一天才建立的帳號。 |
| 圖片詐騙（[假抽獎、釣魚](/learn/discord-scams)） | [圖片過濾](./features/scam-images.md)會偵測並刪除它們。 |
| [炸服](/learn/discord-nuke)風險，或管理團隊帳號被盜 | 套用[最小權限原則](/learn/least-privilege)，並使用 [Authentication Manager](./features/authentication-manager.mdx)。 |
| 一個能協助您管理的社群 | 啟用[檢舉](./features/reports.md)。 |

接著再依您的伺服器調整[處罰](./features/sanctions.mdx)（踢出、超時、停權、監禁）。

設定遇到問題？請參閱[故障排除](./guides/malfunctions.md)，或加入我們的[支援伺服器](https://raidprotect.bot/discord)。

## 常見問題 {#faq}

### 如何把 RaidProtect 加入 Discord 伺服器？

從我們的官方網站[邀請 RaidProtect](https://raidprotect.bot/invite)，授予它管理員權限，然後執行 `/setup`。市面上有以相同名稱流傳的機器人複製品：請不要使用其他連結。

### 誰能使用 /setup 和 /settings？

這兩個指令僅限伺服器管理員使用。

### 為什麼 RaidProtect 需要管理員權限？

它讓機器人能自動管理您所有的頻道。也請把它的身分組放在與管理員同等的位置：Discord 不允許它處罰身分組比自己高的成員。

### 如何停用 RaidProtect 的某項功能？

開啟 `/settings`，進入該功能所在的分頁並停用它。重新執行 `/setup` 並取消勾選防護是不夠的。
