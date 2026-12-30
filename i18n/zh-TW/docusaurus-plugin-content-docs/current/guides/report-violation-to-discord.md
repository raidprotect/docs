---
title: "如何向 Discord 檢舉訊息或帳號"
heading: "向 Discord 檢舉訊息、帳號或伺服器"
sidebar_label: 向 Discord 檢舉違規
description: "向 Discord 檢舉訊息、個人檔案或伺服器，一步一步來：在哪裡點擊、要保留哪些證據，以及之後會發生什麼事。"
keywords: ["向Discord檢舉", "聯絡Discord", "Trust and Safety", "騷擾", "威脅"]
---

import Figure from '@site/src/components/learn/visuals/Figure';
import {ReportScene} from '@site/src/components/learn/visuals/defence';

有使用者騷擾您的成員、散布非法內容或公開私人資訊嗎？封鎖他能保護您的伺服器，但他的帳號在其他地方仍然可用。請向 Discord 的**信任與安全**團隊檢舉：違規屬實時，他可能會被警告，最嚴重會被刪除帳號。

## <BotIcon name="Warning" />哪些違規該檢舉？ {#types-of-violations}

- **應向 Discord 檢舉**：**危害社群**的行為（垃圾訊息、宣傳非法內容等）以及**嚴重侵害個人**的行為（公開個資、騷擾）。
- **不必經過 Discord 處理**：較輕微的行為，可以將使用者從您的伺服器**封鎖**，或在整個 Discord [封鎖他](https://support.discordapp.com/hc/zh-tw/articles/217916488-Blocage-et-param%C3%A8tres-de-confidentialit%C3%A9)。
- **如果您不是伺服器的管理員**：也請通知該伺服器的管理團隊，他們有責任處理。

Discord 的規則寫在[社群守則](https://discord.com/guidelines)中。[服務條款](https://discord.com/terms)更偏法律用語，也比較難讀。

## <BotIcon name="Report" />從 Discord 檢舉 {#report-to-tns}

這是最快的方式：Discord 會直接收到該訊息，連同作者與時間。

<Figure caption="檢舉入口在訊息的選單裡。">
  <ReportScene />
</Figure>

### 一則訊息 {#report-message}

1. 在訊息上按**右鍵**，手機上則**長按**。
2. 選擇「**檢舉訊息**」。
3. 選擇違規類型，在下一個畫面補充說明，然後送出。

:::warning
**先檢舉，再刪除。** 訊息一旦被刪除，就無法再檢舉。停權其作者並同時刪除其近期訊息，效果也一樣。
:::

### 一個個人檔案 {#report-profile}

暱稱、頭像或自我介紹違反規則嗎？開啟該使用者的個人檔案，點擊**三個點**，再點「**檢舉個人檔案**」。勾選有問題的部分。

### 一個伺服器 {#report-server}

在手機上，點按**伺服器名稱**，然後向下捲動到「**檢舉伺服器**」。如果找不到這個選項，可以檢舉該伺服器中的多則訊息：它們才是違規的證據。

## <BotIcon name="Search" />保留證據 {#evidence}

<Anchor id="recover-evidences" />請保留每則訊息的**連結**，尤其是重複發生的行為或需要提出申訴時：在訊息上按右鍵，再選「**複製訊息連結**」。也請記下該帳號的 [ID](./id.mdx)，即使對方改了暱稱，ID 也不會變。

單獨一張截圖對 Discord 來說證明力不高，因為太容易偽造。不過它對您的團隊仍然有用。

:::danger
若有立即的危險，請先聯絡您所在國家的緊急服務。Discord 無法代替他們採取行動。
:::

## <BotIcon name="Info" />檢舉歐盟境內的非法內容 {#dsa}

如果您住在歐盟，也可以透過 **[discord.com/report](https://discord.com/report)** 表單檢舉非法內容。表單會要求提供訊息連結。

## <BotIcon name="Time" />之後會怎樣？ {#discord-response}

- **您的檢舉是匿名的。** Discord 不會告訴對方是誰檢舉了他。
- **處理時間取決於嚴重程度。** 對於歐盟表單，Discord 的目標是嚴重案件 24 到 48 小時內處理，其他案件大約一週。
- **不一定會收到回覆。** Discord 可能會刪除內容、警告或停權帳號，但不會告訴您細節。
- **請勿把同一份檢舉送出很多次：** 重複的檢舉會拖慢處理。

在此期間，請保護好您的伺服器：[停權](../features/moderation.mdx#ban)該帳號，並透過[紀錄](../features/logs.md)留下記錄。
