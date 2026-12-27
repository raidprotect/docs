---
title: "Change RaidProtect's language"
sidebar_label: Language
description: "Change RaidProtect's language on your Discord server: 30 languages, or your server's own language followed automatically."
keywords: ["translate", "english", "french", "change language", "bot language"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect speaks every language of Discord. You choose the one your members see in its public messages, or let it follow your server's language.

- **Public messages** (logs, captcha, reports...): they are shown in the language chosen for the server.
- **Private or temporary messages**: they are shown in the language of the person using the bot, which they can [choose themselves](#me).

## <BotIcon name="Settings" />Change the bot's language {#change}

1. Run the [`/settings` command](./setup.md#settings).
2. In the "**General**" tab, click "**Edit**" next to "**Language**".
3. Choose the language you want, then confirm. Languages in the Latin alphabet are in the first list, the others in the second one, "**Other languages**".

<SettingsModal name="lang" />

The change is immediate and appears in the server's logs.

### Follow the server's language {#follow}

The first option, "**Follow the server language**", uses the main language set in Discord's Community settings. This is the default setting.

## <BotIcon name="User" />Choose the language of your replies {#me}

<Command name="/me" />

By default, RaidProtect replies to you in the language of your Discord app. To change it, run `/me` and pick a language from the list. It applies to your replies on every server, and changes nothing for other members.

To go back to the default, choose "**Follow Discord's language**".

## <BotIcon name="Language" />Available languages {#supported}

| List | Languages |
|---|---|
| **Latin alphabet** | French, English, Spanish, German, Brazilian Portuguese, Italian, Turkish, Vietnamese, Indonesian, Czech, Danish, Croatian, Lithuanian, Hungarian, Dutch, Norwegian, Polish, Romanian, Finnish, Swedish |
| "**Other languages**" | Japanese, Simplified Chinese, Traditional Chinese, Korean, Russian, Ukrainian, Bulgarian, Greek, Hindi, Thai |

A member who uses British English or Latin American Spanish receives English or Spanish.

A language is missing? [Suggest it or vote](https://suggestions.raidprotect.bot) for those already proposed.

## Frequently asked questions {#faq}

### How do I set RaidProtect to English?

In `/settings`, "**General**" tab, click "**Edit**" next to "**Language**", then choose English. You can also choose the language during installation, with `/setup`.

### Why does the bot answer me in a different language than the server's?

Private or temporary replies are shown in the language of the person using the bot, not the server's. Only public messages follow the language chosen in `/settings`. To choose yours, run [`/me`](#me).
