---
title: "如何在 Discord 伺服器啟用社群"
sidebar_label: 啟用社群
description: "四個步驟啟用 Discord 社群功能，解鎖 RaidProtect 的私訊鎖定與邀請封鎖。"
keywords: ["社群伺服器", "啟用社群", "社群功能", "社群模式"]
---

社群是 Discord 的一種模式，會為您的伺服器開放更多安全設定。RaidProtect 的部分防護需要它。本指南說明如何啟用。

需要社群的功能：
- [私訊鎖定](../features/dm-lock.mdx)；
- [突襲模式](../features/raid-mode.md)與[加入鎖定](../features/join-lock.mdx)，**僅限**突襲期間的處理方式為「**封鎖邀請**」時（預設值）。

[驗證碼](../features/captcha.md)以及突襲模式的其他處理方式（「**踢出新加入的成員**」、「**傳送驗證碼**」、「**突襲期間凍結驗證碼**」）無需啟用社群即可運作。

## <BotIcon name="ServerOwner" />開始之前 {#requirement}

您必須是 Discord 伺服器的管理員。

## <BotIcon name="Succeed" />啟用社群 {#steps}

1. **開啟伺服器設定。** 點擊左上角的伺服器名稱，再點擊「**伺服器設定**」。

2. **開啟側邊欄的「啟用社群」分頁**，然後點擊「**開始使用**」。若分頁名稱是「**社群總覽**」，表示已啟用，無需任何操作。

   ![Discord 啟用社群的截圖](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

3. **依照 Discord 的引導操作**：
   - 為所有成員啟用電子郵件驗證；
   - 啟用明確內容篩選；
   - 選擇規則頻道與公告頻道；
   - 同意社群伺服器使用規範。

4. **點擊「完成設定」。** 完成後，您的伺服器上會顯示「社群」徽章。

## <BotIcon name="Settings" />啟用 RaidProtect 的防護 {#use}

社群已啟用？現在可以用 [`/settings` 指令](../setup.md#settings)設定原本需要它的防護：

- **[私訊鎖定](../features/dm-lock.mdx)**：<SettingsPath to={['防護', '私訊鎖定']} />，點擊「**編輯**」。
- **[突襲模式](../features/raid-mode.md#config)**：<SettingsPath to={['新成員加入', 'Auto RaidMode']} />，點擊「**設定**」。

如果出現提示要求您啟用社群的區塊，請點擊「**重新整理**」：啟用社群後，該區塊就會消失。

## 常見問題 {#faq}

### 啟用社群會讓 Discord 伺服器公開嗎？

不會。Discord 在啟用頁面上也有說明：社群不會讓您的伺服器出現在伺服器探索的搜尋結果中。

### 不啟用社群也能使用 RaidProtect 嗎？

可以。[驗證碼](../features/captcha.md)無需社群即可運作，[突襲模式](../features/raid-mode.md#action)只要選擇「**封鎖邀請**」以外的處理方式也一樣。但[私訊鎖定](../features/dm-lock.mdx)一律需要社群。
