---
title: मैसेज कमांड
description: "स्लैश कमांड के साथ RaidProtect के मैसेज कमांड चालू करें, उनका प्रीफ़िक्स चुनें और उन पर Discord की परमिशन लागू करें।"
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

## प्रीफ़िक्स बंद (डिफ़ॉल्ट) {#disabled}

डिफ़ॉल्ट रूप से RaidProtect सिर्फ़ स्लैश कमांड (`/`) इस्तेमाल करता है। इससे इस्तेमाल सहज रहता है और Discord के मानकों के अनुरूप भी।

## मैसेज कमांड (वैकल्पिक) {#activated}

अगर आप कुछ कमांड मैसेज में टाइप करना पसंद करते हैं, तो कोई प्रीफ़िक्स चुनें, जैसे `?`। तब ये कमांड उसके साथ इस्तेमाल किए जा सकते हैं:

- [`?raidmode`](../features/raid-mode.md) और [`?joinlock`](../features/join-lock.mdx)
- [`?ban`](../features/moderation.mdx#ban), [`?tempban`](../features/moderation.mdx#tempban), [`?softban`](../features/moderation.mdx#softban) और [`?unban`](../features/moderation.mdx#unban)
- [`?kick`](../features/moderation.mdx#kick)
- [`?mute` | `?timeout` | `?tempmute`](../features/moderation.mdx#timeout) और [`?unmute` | `?untimeout` | `?untempmute`](../features/moderation.mdx#untimeout)
- [`?jail`](../features/moderation.mdx#jail), [`?tempjail`](../features/moderation.mdx#tempjail) और [`?unjail`](../features/moderation.mdx#unjail)
- [`?warn`](../features/moderation.mdx#warn)
- [`?slowmode` | `?slow`](../features/moderation.mdx#slowmode)
- [`?lock`](../features/channel-lock.md#lock) और [`?unlock`](../features/channel-lock.md#unlock)
- [`?clear` | `?clean`](../features/moderation.mdx#clear)
- [`?nick` | `?nickname` | `?rename` | `?setnick`](../features/moderation.mdx#nick)
- [`?userinfo` | `?ui`](../features/utilities.mdx#userinfo), [`?serverinfo` | `?ginfo`](../features/utilities.mdx#serverinfo) और [`?inviteinfo` | `?ii`](../features/utilities.mdx#inviteinfo)

## 💬 प्रीफ़िक्स चुनें {#config}

1. [`/settings` कमांड](../setup.md#settings) चलाएँ।
2. “**सामान्य**” टैब में “**मैसेज कमांड**” के बगल में “**बदलें**” पर क्लिक करें।
3. सूची (`?`, `!`, `>` या `$`) से कोई प्रीफ़िक्स चुनें, या “**कस्टम प्रीफ़िक्स**” में अपना खुद का लिखें (ज़्यादा से ज़्यादा तीन अक्षर, सूची पर प्राथमिकता रखता है)। मैसेज कमांड बंद करने के लिए “**बंद**” चुनें।
4. अगर आप चाहते हैं कि कमांड वाला मैसेज पढ़ते ही RaidProtect उसे हटा दे, तो “**कमांड चलते ही हटाएँ**” पर निशान लगाएँ।

<SettingsModal name="prefix" />

:::note
प्रीफ़िक्स होने पर भी स्लैश कमांड (`/`) उपलब्ध रहते हैं।
कमांड के टकराव से बचने के लिए ऐसे प्रीफ़िक्स न चुनें जिन्हें दूसरे बॉट पहले से इस्तेमाल करते हैं।
:::

## 🔒 कमांड की परमिशन लागू करें {#permissions}

RaidProtect के कमांड की परमिशन Discord में तय होती हैं: **सर्वर सेटिंग → इंटीग्रेशन → RaidProtect**। वहाँ आप हर कमांड को रोल, मेंबर या चैनल के हिसाब से अनुमति दे सकते हैं या रोक सकते हैं। Discord इन्हें सिर्फ़ स्लैश कमांड पर लागू करता है।

इन्हें मैसेज कमांड पर और “**यूज़र को सज़ा दें**” मेन्यू (किसी मेंबर पर राइट-क्लिक) से दी जाने वाली सज़ाओं पर भी लागू करने के लिए:

1. [`/settings` कमांड](../setup.md#settings) चलाएँ।
2. “**सामान्य**” टैब में “**परमिशन**” के बगल में “**बदलें**” पर क्लिक करें।
3. “**इंटीग्रेशन की परमिशन लागू करें**” पर निशान लगाएँ।

<SettingsModal name="permissions" />

तब जिस मेंबर को `/ban` इस्तेमाल करने की अनुमति है, वह “**यूज़र को सज़ा दें**” मेन्यू से बैन कर सकेगा, और जिस मेंबर के लिए `/ban` रोका गया है, वह `?ban` भी इस्तेमाल नहीं कर पाएगा। यह विकल्प डिफ़ॉल्ट रूप से बंद है।

:::warning
Discord का **इंटीग्रेशन** मेन्यू सिर्फ़ PC ऐप और वेब पर उपलब्ध है, मोबाइल पर नहीं।
:::
