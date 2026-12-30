---
title: "Discord 垃圾訊息帳號：加入時自動封鎖"
heading: "封鎖被 Discord 標記的帳號"
sidebar_label: Discord 標記的帳號
description: "當 Discord 標記的垃圾訊息帳號加入伺服器時，自動隔離、踢出或停權。"
keywords: ["可疑帳號", "垃圾帳號", "垃圾訊息發送者標記", "被標記的帳號"]
---

Discord 會標記部分垃圾訊息帳號，卻仍讓它們加入伺服器。透過 **Discord 標記的帳號** 功能，RaidProtect 會處罰這些帳號：在它們加入時，以及已在伺服器內的成員被標記時。

<PremiumCard only />

<InBrief>

- <BotIcon name="Warning" />**用途：** 在已知的垃圾訊息帳號打擾成員之前先將其隔開。
- <BotIcon name="Sanctions" />**預設：** 啟用功能後，被標記的帳號會被隔離。
- <BotIcon name="Settings" />**設定位置：** <SettingsPath to={['新成員加入', 'Discord 標記的帳號']} />

</InBrief>

## <BotIcon name="Warning" />RaidProtect 如何辨識被標記的帳號？ {#working}

這些標記是 Discord 自己加在帳號上的。RaidProtect 讀取 Discord 公開的標記，不需額外請求。標記共有兩種，您可以為每一種選擇處罰：

| 標記 | 說明 | 持續時間 |
|---|---|---|
| 「**帳號被標記為垃圾訊息發送者**」 | Discord 會在警告後面隱藏該帳號的訊息。 | 標記會一直保留，直到 Discord 移除。 |
| 「**異常的私訊活動**」 | 該帳號大量傳送私人訊息。 | Discord 會自行移除，通常在數小時內。 |

<ExperimentCard title="異常私訊活動">

此標記為實驗性功能，僅在 RaidProtect 的 Beta 版提供。

</ExperimentCard>

## <BotIcon name="Settings" />設定處罰 {#config}

1. 使用 [`/settings` 指令](../setup.md#settings)。
2. 開啟「**新成員加入**」分頁。
3. 點擊「**Discord 標記的帳號**」旁的「**設定**」。
4. 啟用此功能，然後為每種標記選擇處罰。

沒有 Premium 時，畫面仍可查看，但不會施加任何處罰。

### 處罰 {#actions}

| 處罰 | 效果 |
|---|---|
| 「**不做任何事**」 | 忽略該標記。 |
| 「**隔離**」，預設 | 成員會獲得[監禁角色](./sanctions.mdx#jail)。當 Discord 移除標記時，隔離即解除。 |
| 「**踢出**」 | 成員會被踢出；若回來時仍被標記，會再次被踢出。 |
| 「**停權**」 | 對於垃圾訊息發送者帳號標記為永久；對於私訊活動，則持續到標記結束。 |

- **隔離需要監禁角色**，須在「**管理**」分頁 >「**處罰**」中設定。沒有它，RaidProtect 會拒絕啟用並告知您。
- **`/unjail` 無法解除隔離**：隔離會在 Discord 移除標記，或您停用此功能時結束。
- **同時有兩個標記**：會施加兩者中較重的處罰。

這些處罰會出現在 [`/sanctions`](./sanctions.mdx#search) 中，管理人員顯示為「**Discord 標記**」。

### 絕不會針對的對象 {#exempt}

- **機器人**；
- **團隊**：擁有「**管理伺服器**」或「**管理訊息**」權限的成員（管理員也包含在內）。

### 所需權限 {#permissions}

RaidProtect 的角色必須**高於**該成員最高的角色，且 RaidProtect 必須擁有對應處罰的權限。否則不會施加處罰。

| 處罰 | RaidProtect 所需權限 |
|---|---|
| 隔離 | 「**管理角色**」 |
| 踢出 | 「**踢出成員**」 |
| 停權 | 「**停權成員**」 |

## 常見問題 {#faq}

### 如何封鎖 Discord 上的垃圾訊息帳號？

使用 [Premium](/premium) 伺服器，在 `/settings` 的「**新成員加入**」分頁啟用「**Discord 標記的帳號**」，再選擇隔離、踢出或停權。帳號一加入就會受到處罰。若成員發送垃圾訊息但未被 Discord 標記，請使用[防洗版](./anti-spam.mdx)。

### Discord 為什麼會把帳號標記為垃圾訊息發送者？

這是 Discord 的決定，與 RaidProtect 無關。被標記為垃圾訊息發送者的帳號，其訊息會被隱藏在警告後面。「**異常私訊活動**」標記針對的是大量傳送私人訊息的帳號。

### RaidProtect 能移除垃圾訊息標記嗎？

不能，只有 Discord 能移除。標記消失時，RaidProtect 會解除隔離。

### 為什麼被標記的成員沒有受到處罰？

請確認此功能已啟用、伺服器是 Premium、處罰不是「**不做任何事**」，且該成員不是機器人，也不屬於團隊。RaidProtect 的角色也必須高於他的角色。

### 有成員被隔離了，要如何釋放他？

不能使用 `/unjail`：隔離會在 Discord 移除標記時解除。若您認為是誤判，請停用此功能，或將該標記的處罰改為「**不做任何事**」。

### 如果我的伺服器失去 Premium 會怎樣？

不會再施加任何處罰，進行中的隔離會在該成員下一則訊息或下一次更新時解除。
