---
title: Language
description: "Change RaidProtect's language to match your community: the bot speaks every Discord language, or follows your server's."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect allows you to choose the language used by the bot to best suit your Discord community.

**Public Messages:** The configured language applies to public messages sent by RaidProtect in your server (logs, captcha, reports, etc.).

**Ephemeral Messages:** These private or temporary messages remain displayed in the language of the user interacting with the bot.

## 🌐 List of supported languages {#supported}

- **French**
- **English**
- **Spanish**
- **German**
- **Brazilian Portuguese**
- **Italian**
- **Turkish**
- **Vietnamese**
- **Indonesian**
- **Czech**
- **Danish**
- **Croatian**
- **Lithuanian**
- **Hungarian**
- **Dutch**
- **Norwegian**
- **Polish**
- **Romanian**
- **Finnish**
- **Swedish**
- **Japanese**
- **Simplified Chinese**
- **Traditional Chinese**
- **Korean**
- **Russian**
- **Ukrainian**
- **Bulgarian**
- **Greek**
- **Hindi**
- **Thai**

These are all of Discord's languages: a member who uses British English or Latin American Spanish gets English or Spanish.

## ⚙️ Changing the bot's language {#change}

1. Run the [`/settings` command](./setup.md#settings).
2. In the "**General**" tab, click "**Edit**" next to "**Language**".
3. Choose the desired language, then confirm. Languages in the Latin alphabet are in the first list, the others (Japanese, Chinese, Korean, Russian, Ukrainian, Bulgarian, Greek, Hindi, Thai) in the second, "**Other languages**".

<SettingsModal name="lang" />

The change is immediate and appears in the server's logs.

### Follow the server's language {#follow}

The first option, "**Follow the server language**", uses the main language set in Discord's Community settings. This is the default setting.

:::info
RaidProtect's language support is constantly evolving! [Suggest](https://suggestions.raidprotect.bot) languages you'd like to see on the bot or [vote](https://suggestions.raidprotect.bot) for proposed languages to have them added.
:::
