---
title: "Prefixkommandon på Discord (?ban, ?mute)"
sidebar_label: Meddelandekommandon
description: "Skriv ?ban eller ?mute i en Discord-kanal: aktivera RaidProtects prefixkommandon, välj prefix och ställ in behörigheterna."
keywords: ["utropstecken", "utan slash", "gamla kommandon", "prefix", "textkommandon"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Föredrar du att skriva `?ban` i en kanal i stället för att fylla i ett slash-kommando? RaidProtect godtar även prefixkommandon på Discord, som kallas **meddelandekommandon** i inställningarna.

<Anchor id="disabled" />Som standard är de avaktiverade och bara slash-kommandon (`/`) fungerar. Slash-kommandona finns kvar även när ett prefix är aktivt.

## <BotIcon name="Settings" />Välj prefix {#config}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. På fliken ”**Allmänt**” klickar du på ”**Redigera**” bredvid ”**Meddelandekommandon**”.
3. Välj ett prefix i listan (`?`, `!`, `>` eller `$`), eller skriv ditt eget i ”**Eget prefix**” (högst tre tecken, har företräde framför listan).
4. Markera ”**Radera vid användning**” om du vill att RaidProtect ska radera meddelandet som innehåller kommandot så fort det har läst det.

Om du vill stänga av meddelandekommandona väljer du ”**Av**” i samma lista.

<SettingsModal name="prefix" />

:::tip
Undvik ett prefix som redan används av en annan bot på din server: era kommandon skulle komma i konflikt.
:::

## <BotIcon name="SupportsCommand" />Kommandon som fungerar med prefix {#activated}

Tabellen använder prefixet `?`: byt ut det mot ditt eget. [Skrivreglerna](../commands.mdx#prefix) (alternativens ordning, varaktighet, orsak) finns i kommandolistan.

| Kommando | Andra namn |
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

## <BotIcon name="Key" />Tillämpa kommandobehörigheter {#permissions}

I Discord kan du under **Serverinställningar → Integrationer → RaidProtect** tillåta eller förbjuda varje kommando per roll, medlem eller kanal. Men Discord tillämpar de här behörigheterna bara på slash-kommandon.

Ett alternativ i RaidProtect utvidgar dem till meddelandekommandona och till sanktionerna i menyn ”**Sanktionera**” (högerklick på en medlem):

<SettingsPath to={['Allmänt', 'Behörigheter']} />

Klicka på ”**Ändra**” och markera sedan ”**Tillämpa integrationernas behörigheter**”.

<SettingsModal name="permissions" />

En medlem som får använda `/ban` kan då banna från menyn ”**Sanktionera**”, och en medlem som inte får använda `/ban` kan inte längre använda `?ban`. Alternativet är avstängt som standard.

:::warning
Menyn **Integrationer** i Discord finns bara i PC- och webbappen, inte på mobilen.
:::

## Vanliga frågor {#faq}

### Hur skriver man ett kommando med prefix på Discord?

Skriv prefixet, kommandots namn och sedan dess alternativ i ordning, utan alternativens namn. Till exempel `?warn @medlem du har brutit mot regel 3 igen`: allt som kommer efter medlemmen blir orsaken.

### Vad är skillnaden mellan ett slash-kommando och ett prefixkommando?

Med ett slash-kommando föreslår Discord varje alternativ i ett gränssnitt, så du behöver inte komma ihåg något. Ett prefixkommando skriver du i ett vanligt meddelande: du måste kunna syntaxen, men det går snabbare med tangentbordet.

### Fungerar alla RaidProtects kommandon med prefix?

Nej, bara de i [tabellen ovan](#activated). De andra, som `/sanctions`, `/modview`, `/snipe` eller `/audit`, kan bara användas som slash-kommandon.
