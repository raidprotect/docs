---
title: "Discord पर प्रीफ़िक्स कमांड"
sidebar_label: मैसेज कमांड
description: "Discord चैनल में ?ban या ?mute लिखें: RaidProtect की प्रीफ़िक्स कमांड चालू करें, प्रीफ़िक्स चुनें और परमिशन सेट करें।"
keywords: ["विस्मयादिबोधक चिह्न", "बिना slash", "पुरानी commands", "prefix"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

स्लैश कमांड भरने की जगह चैनल में सीधे `?ban` लिखना पसंद है? RaidProtect Discord पर प्रीफ़िक्स कमांड भी मानता है, जिन्हें उसकी सेटिंग में **मैसेज कमांड** कहा गया है।

<Anchor id="disabled" />डिफ़ॉल्ट रूप से ये बंद रहती हैं और सिर्फ़ स्लैश (`/`) कमांड चलती हैं। प्रीफ़िक्स होने पर भी स्लैश कमांड उपलब्ध रहती हैं।

## <BotIcon name="Settings" />प्रीफ़िक्स चुनें {#config}

1. [`/settings` कमांड](../setup.md#settings) चलाएँ।
2. “**सामान्य**” टैब में “**मैसेज कमांड**” के बगल में “**बदलें**” पर क्लिक करें।
3. सूची में से एक प्रीफ़िक्स चुनें (`?`, `!`, `>` या `$`), या “**कस्टम प्रीफ़िक्स**” में अपना खुद का लिखें (ज़्यादा से ज़्यादा तीन अक्षर, सूची से इसे प्राथमिकता मिलती है)।
4. अगर आप चाहते हैं कि कमांड वाला मैसेज पढ़ते ही RaidProtect उसे हटा दे, तो “**कमांड चलते ही हटाएँ**” पर निशान लगाएँ।

मैसेज कमांड बंद करने के लिए उसी सूची में “**बंद**” चुनें।

<SettingsModal name="prefix" />

:::tip
ऐसा प्रीफ़िक्स न चुनें जो आपके सर्वर के किसी दूसरे बॉट में पहले से इस्तेमाल हो: उनकी कमांड आपस में टकराएँगी।
:::

## <BotIcon name="SupportsCommand" />प्रीफ़िक्स के साथ उपलब्ध कमांड {#activated}

तालिका में `?` प्रीफ़िक्स इस्तेमाल हुआ है: उसकी जगह अपना प्रीफ़िक्स लगाएँ। लिखने के [नियम](../commands.mdx#prefix) (विकल्पों का क्रम, अवधि, कारण) कमांड की सूची में दिए गए हैं।

| कमांड | दूसरे नाम |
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

## <BotIcon name="Key" />कमांड की परमिशन लागू करें {#permissions}

Discord में **सर्वर सेटिंग → इंटीग्रेशन → RaidProtect** से आप हर कमांड को रोल, मेंबर या चैनल के हिसाब से अनुमति या रोक सकते हैं। लेकिन Discord ये परमिशन सिर्फ़ स्लैश कमांड पर लागू करता है।

RaidProtect का एक विकल्प इन्हें मैसेज कमांड और “**यूज़र को सज़ा दें**” मेन्यू की सज़ाओं (किसी मेंबर पर राइट-क्लिक) तक बढ़ा देता है:

<SettingsPath to={['सामान्य', 'परमिशन']} />

“**बदलें**” पर क्लिक करें, फिर “**इंटीग्रेशन की परमिशन लागू करें**” पर निशान लगाएँ।

<SettingsModal name="permissions" />

तब जिस मेंबर को `/ban` इस्तेमाल करने की अनुमति है, वह “**यूज़र को सज़ा दें**” मेन्यू से बैन कर सकेगा, और जिस मेंबर के लिए `/ban` रोका गया है, वह `?ban` भी इस्तेमाल नहीं कर पाएगा। यह विकल्प डिफ़ॉल्ट रूप से बंद है।

:::warning
Discord का **इंटीग्रेशन** मेन्यू सिर्फ़ PC ऐप और वेब पर उपलब्ध है, मोबाइल पर नहीं।
:::

## अक्सर पूछे जाने वाले सवाल {#faq}

### Discord पर प्रीफ़िक्स के साथ कमांड कैसे लिखें?

प्रीफ़िक्स, कमांड का नाम और फिर उसके विकल्प क्रम से लिखें, विकल्पों के नाम के बिना। जैसे `?warn @मेंबर तुमने सर्वर का नियम 3 फिर तोड़ा`: मेंबर के बाद का सारा हिस्सा कारण बन जाता है।

### स्लैश कमांड और प्रीफ़िक्स कमांड में क्या फ़र्क है?

स्लैश कमांड में Discord हर विकल्प एक इंटरफ़ेस में सुझाता है: आपको कुछ याद नहीं रखना पड़ता। प्रीफ़िक्स कमांड एक सामान्य मैसेज में लिखी जाती है: इसमें सिंटैक्स आना ज़रूरी है, पर कीबोर्ड से यह तेज़ है।

### क्या RaidProtect की सभी कमांड प्रीफ़िक्स के साथ चलती हैं?

नहीं, सिर्फ़ [ऊपर की तालिका](#activated) वाली। `/sanctions`, `/modview`, `/snipe` या `/audit` जैसी बाकी कमांड सिर्फ़ स्लैश में इस्तेमाल होती हैं।
