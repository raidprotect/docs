---
title: Commando's via berichten
description: "Schakel de berichtcommando's van RaidProtect in naast de slash-commando's, kies hun prefix en pas de machtigingen van Discord erop toe."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

## Prefix uitgeschakeld (standaard) {#disabled}

Standaard gebruikt RaidProtect alleen slash-commando's (`/`). Dat zorgt voor intuïtief gebruik dat aansluit bij de standaarden van Discord.

## Commando's via berichten (optioneel) {#activated}

Als je sommige commando's liever in een bericht typt, kies dan een prefix, bijvoorbeeld `?`. Deze commando's zijn dan met die prefix te gebruiken:

- [`?raidmode`](../features/raid-mode.md) en [`?joinlock`](../features/join-lock.mdx)
- [`?ban`](../features/moderation.mdx#ban), [`?tempban`](../features/moderation.mdx#tempban), [`?softban`](../features/moderation.mdx#softban) en [`?unban`](../features/moderation.mdx#unban)
- [`?kick`](../features/moderation.mdx#kick)
- [`?mute` | `?timeout` | `?tempmute`](../features/moderation.mdx#timeout) en [`?unmute` | `?untimeout` | `?untempmute`](../features/moderation.mdx#untimeout)
- [`?jail`](../features/moderation.mdx#jail), [`?tempjail`](../features/moderation.mdx#tempjail) en [`?unjail`](../features/moderation.mdx#unjail)
- [`?warn`](../features/moderation.mdx#warn)
- [`?slowmode` | `?slow`](../features/moderation.mdx#slowmode)
- [`?lock`](../features/channel-lock.md#lock) en [`?unlock`](../features/channel-lock.md#unlock)
- [`?clear` | `?clean`](../features/moderation.mdx#clear)
- [`?nick` | `?nickname` | `?rename` | `?setnick`](../features/moderation.mdx#nick)
- [`?userinfo` | `?ui`](../features/utilities.mdx#userinfo), [`?serverinfo` | `?ginfo`](../features/utilities.mdx#serverinfo) en [`?inviteinfo` | `?ii`](../features/utilities.mdx#inviteinfo)

## 💬 De prefix kiezen {#config}

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Klik in het tabblad “**Algemeen**” op “**Bewerken**” naast “**Commando's via berichten**”.
3. Kies een prefix uit de lijst (`?`, `!`, `>` of `$`) of voer je eigen prefix in bij “**Eigen prefix**” (maximaal drie tekens, gaat voor op de lijst). Kies “**Uitgeschakeld**” om de commando's via berichten uit te zetten.
4. Vink “**Verwijderen bij uitvoeren**” aan als je wilt dat RaidProtect het bericht met het commando verwijdert zodra het is gelezen.

<SettingsModal name="prefix" />

:::note
De slash-commando's (`/`) blijven beschikbaar, ook met een prefix.
Vermijd prefixen die al door andere bots worden gebruikt, om conflicten tussen commando's te voorkomen.
:::

## 🔒 De machtigingen van commando's toepassen {#permissions}

De machtigingen van de commando's van RaidProtect stel je in via Discord: **Serverinstellingen → Integraties → RaidProtect**. Daar kun je elk commando per rol, lid of kanaal toestaan of verbieden. Discord past ze alleen toe op slash-commando's.

Om ze ook toe te passen op commando's via berichten en op de sancties van het menu “**Gebruiker sanctioneren**” (rechtsklikken op een lid):

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Klik in het tabblad “**Algemeen**” op “**Bewerken**” naast “**Machtigingen**”.
3. Vink “**Machtigingen van integraties toepassen**” aan.

<SettingsModal name="permissions" />

Een lid dat `/ban` mag gebruiken, kan dan bannen via het menu “**Gebruiker sanctioneren**”, en een lid voor wie `/ban` verboden is, kan `?ban` niet meer gebruiken. De optie staat standaard uit.

:::warning
Het menu **Integraties** van Discord is alleen beschikbaar in de pc-app en op het web, niet op mobiel.
:::
