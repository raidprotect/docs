---
title: Meddelandekommandon
description: "Aktivera RaidProtects meddelandekommandon vid sidan av slash-kommandona, välj deras prefix och tillämpa Discords behörigheter på dem."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

## Prefix inaktiverat (standard) {#disabled}

Som standard använder RaidProtect bara slash-kommandon (`/`). Det ger en intuitiv användning som stämmer med Discords standarder.

## Meddelandekommandon (valfritt) {#activated}

Om du hellre skriver vissa kommandon i ett meddelande väljer du ett prefix, till exempel `?`. Då kan de här kommandona användas med det:

- [`?raidmode`](../features/raid-mode.md) och [`?joinlock`](../features/join-lock.mdx)
- [`?ban`](../features/moderation.mdx#ban), [`?tempban`](../features/moderation.mdx#tempban), [`?softban`](../features/moderation.mdx#softban) och [`?unban`](../features/moderation.mdx#unban)
- [`?kick`](../features/moderation.mdx#kick)
- [`?mute` | `?timeout` | `?tempmute`](../features/moderation.mdx#timeout) och [`?unmute` | `?untimeout` | `?untempmute`](../features/moderation.mdx#untimeout)
- [`?jail`](../features/moderation.mdx#jail), [`?tempjail`](../features/moderation.mdx#tempjail) och [`?unjail`](../features/moderation.mdx#unjail)
- [`?warn`](../features/moderation.mdx#warn)
- [`?slowmode` | `?slow`](../features/moderation.mdx#slowmode)
- [`?lock`](../features/channel-lock.md#lock) och [`?unlock`](../features/channel-lock.md#unlock)
- [`?clear` | `?clean`](../features/moderation.mdx#clear)
- [`?nick` | `?nickname` | `?rename` | `?setnick`](../features/moderation.mdx#nick)
- [`?userinfo` | `?ui`](../features/utilities.mdx#userinfo), [`?serverinfo` | `?ginfo`](../features/utilities.mdx#serverinfo) och [`?inviteinfo` | `?ii`](../features/utilities.mdx#inviteinfo)

## 💬 Välj prefix {#config}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. På fliken ”**Allmänt**” klickar du på ”**Redigera**” bredvid ”**Meddelandekommandon**”.
3. Välj ett prefix i listan (`?`, `!`, `>` eller `$`), eller skriv ditt eget i ”**Eget prefix**” (högst tre tecken, har företräde framför listan). Välj ”**Inaktiverad**” för att stänga av meddelandekommandona.
4. Markera ”**Radera vid användning**” om du vill att RaidProtect ska radera meddelandet som innehåller kommandot så fort det har läst det.

<SettingsModal name="prefix" />

:::note
Slash-kommandona (`/`) finns kvar även med ett prefix.
Undvik prefix som redan används av andra botar, för att undvika kommandokonflikter.
:::

## 🔒 Tillämpa kommandobehörigheter {#permissions}

Behörigheterna för RaidProtects kommandon ställs in i Discord: **Serverinställningar → Integrationer → RaidProtect**. Där kan du tillåta eller förbjuda varje kommando per roll, medlem eller kanal. Discord tillämpar dem bara på slash-kommandon.

För att de också ska gälla meddelandekommandon och sanktionerna som erbjuds i menyn ”**Sanktionera**” (högerklicka på en medlem):

1. Kör [kommandot `/settings`](../setup.md#settings).
2. På fliken ”**Allmänt**” klickar du på ”**Redigera**” bredvid ”**Behörigheter**”.
3. Markera ”**Tillämpa integrationernas behörigheter**”.

<SettingsModal name="permissions" />

En medlem som får använda `/ban` kan då banna från menyn ”**Sanktionera**”, och en medlem som inte får använda `/ban` kan inte längre använda `?ban`. Alternativet är avstängt som standard.

:::warning
Menyn **Integrationer** i Discord finns bara i PC- och webbappen, inte på mobilen.
:::
