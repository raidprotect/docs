---
title: "Commando's met prefix op Discord"
sidebar_label: Commando's via berichten
description: "Typ ?ban of ?mute in een Discord-kanaal: schakel de prefixcommando's van RaidProtect in, kies het prefix en stel de machtigingen in."
keywords: ["uitroepteken", "zonder slash", "oude commando's", "prefix", "tekstcommando's"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Typ je liever `?ban` in een kanaal dan een slash-commando in te vullen? RaidProtect accepteert op Discord ook commando's met een prefix, in zijn instellingen **commando's via berichten** genoemd.

<Anchor id="disabled" />Standaard staan ze uit en werken alleen slash-commando's (`/`). Die blijven ook met een prefix beschikbaar.

## <BotIcon name="Settings" />Het prefix kiezen {#config}

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Klik in het tabblad “**Algemeen**” op “**Bewerken**” naast “**Commando's via berichten**”.
3. Kies een prefix in de lijst (`?`, `!`, `>` of `$`), of vul je eigen in bij “**Eigen prefix**” (maximaal drie tekens, gaat voor op de lijst).
4. Vink “**Verwijderen bij uitvoeren**” aan als je wilt dat RaidProtect het bericht met het commando verwijdert zodra het is gelezen.

Om de commando's via berichten uit te zetten, kies je “**Uitgeschakeld**” in dezelfde lijst.

<SettingsModal name="prefix" />

:::tip
Vermijd een prefix dat al door een andere bot op je server wordt gebruikt: hun commando's zouden botsen.
:::

## <BotIcon name="SupportsCommand" />Beschikbare commando's met een prefix {#activated}

De tabel gebruikt het prefix `?`: vervang het door het jouwe. De [schrijfregels](../commands.mdx#prefix) (volgorde van de opties, duur, reden) staan in de lijst met commando's.

| Commando | Andere namen |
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

## <BotIcon name="Key" />De machtigingen van commando's toepassen {#permissions}

In Discord kun je met **Serverinstellingen → Integraties → RaidProtect** elk commando per rol, lid of kanaal toestaan of verbieden. Maar Discord past deze machtigingen alleen toe op slash-commando's.

Een optie van RaidProtect breidt ze uit naar de commando's via berichten en naar de sancties van het menu “**Gebruiker sanctioneren**” (rechtsklik op een lid):

<SettingsPath to={['Algemeen', 'Machtigingen']} />

Klik op “**Bewerken**” en vink “**Machtigingen van integraties toepassen**” aan.

<SettingsModal name="permissions" />

Een lid dat `/ban` mag gebruiken, kan dan bannen via het menu “**Gebruiker sanctioneren**”, en een lid voor wie `/ban` verboden is, kan `?ban` niet meer gebruiken. De optie staat standaard uit.

:::warning
Het menu **Integraties** van Discord is alleen beschikbaar in de pc-app en op het web, niet op mobiel.
:::

## Veelgestelde vragen {#faq}

### Hoe schrijf ik een commando met een prefix op Discord?

Typ het prefix, de naam van het commando en dan de opties in volgorde, zonder hun naam. Bijvoorbeeld `?warn @lid je hebt weer regel 3 van de server overtreden`: alles na het lid wordt de reden.

### Wat is het verschil tussen een slash-commando en een commando met prefix?

Bij een slash-commando biedt Discord je elke optie in een interface aan: je hoeft niets te onthouden. Een commando met prefix schrijf je in een gewoon bericht: je moet de syntaxis kennen, maar het gaat sneller met het toetsenbord.

### Werken alle commando's van RaidProtect met een prefix?

Nee, alleen die in de [tabel hierboven](#activated). De andere, zoals `/sanctions`, `/modview`, `/snipe` of `/audit`, gebruik je alleen als slash-commando.
