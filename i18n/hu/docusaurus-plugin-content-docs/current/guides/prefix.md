---
title: "Parancsok előtaggal Discordon: ?ban, ?mute és társai"
sidebar_label: Üzenetes parancsok
description: "Írd be: ?ban vagy ?mute egy Discord csatornában. Kapcsold be a RaidProtect előtagos parancsait, válaszd ki az előtagot, és állítsd be a jogosultságokat."
keywords: ["felkiáltójel", "perjel nélkül", "régi parancsok", "prefix"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Inkább beírnád, hogy `?ban` egy csatornában, mint hogy kitölts egy slash parancsot? A RaidProtect az előtagos parancsokat is elfogadja Discordon, a beállításaiban **üzenetes parancsoknak** hívjuk őket.

<Anchor id="disabled" />Alapértelmezés szerint ki vannak kapcsolva, és csak a slash (`/`) parancsok működnek. Ezek előtaggal is elérhetők maradnak.

## <BotIcon name="Settings" />Az előtag kiválasztása {#config}

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Az „**Általános**” lapon kattints a „**Szerkesztés**” gombra az „**Üzenetes parancsok**” mellett.
3. Válassz előtagot a listából (`?`, `!`, `>` vagy `$`), vagy add meg a sajátodat az „**Egyéni előtag**” mezőben (legfeljebb három karakter, elsőbbséget élvez a listával szemben).
4. Jelöld be a „**Törlés végrehajtáskor**” mezőt, ha azt szeretnéd, hogy a RaidProtect törölje a parancsot tartalmazó üzenetet, amint beolvasta.

Az üzenetes parancsok kikapcsolásához válaszd a „**Kikapcsolva**” lehetőséget ugyanabban a listában.

<SettingsModal name="prefix" />

:::tip
Kerüld a szervereden már egy másik bot által használt előtagot: a parancsaik ütköznének.
:::

## <BotIcon name="SupportsCommand" />Előtaggal elérhető parancsok {#activated}

A táblázat a `?` előtagot használja: cseréld a sajátodra. Az [írási szabályok](../commands.mdx#prefix) (az opciók sorrendje, időtartam, indok) a parancslistában találhatók.

| Parancs | Más nevek |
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

## <BotIcon name="Key" />Parancsjogosultságok érvényesítése {#permissions}

A Discordban a **Szerverbeállítások → Integrációk → RaidProtect** menüben engedélyezhetsz vagy tilthatsz le minden parancsot szerepkör, tag vagy csatorna szerint. A Discord azonban ezeket a jogosultságokat csak a slash parancsokra alkalmazza.

A RaidProtect egyik opciója kiterjeszti őket az üzenetes parancsokra és a „**Sanction User**” menü szankcióira (jobb klikk egy tagra):

<SettingsPath to={['Általános', 'Jogosultságok']} />

Kattints a „**Szerkesztés**” gombra, majd jelöld be az „**Az integrációk jogosultságainak alkalmazása**” mezőt.

<SettingsModal name="permissions" />

Az a tag, akinek engedélyezett a `/ban` használata, ezután a „**Sanction User**” menüből is kitilthat, az a tag pedig, akinek tiltott a `/ban`, a `?ban` parancsot sem használhatja. A beállítás alapértelmezés szerint ki van kapcsolva.

:::warning
A Discord **Integrációk** menüje csak a PC-s és a webes alkalmazásban érhető el, mobilon nem.
:::

## Gyakori kérdések {#faq}

### Hogyan írjak parancsot előtaggal Discordon?

Írd be az előtagot, a parancs nevét, majd az opcióit sorrendben, a nevük nélkül. Például: `?warn @tag ismét megszegted a szerver 3. szabályát`. Minden, ami a tag után következik, az indok lesz.

### Mi a különbség a slash parancs és az előtagos parancs között?

Slash parancsnál a Discord egy felületen kínálja fel az egyes opciókat, így nem kell semmit megjegyezned. Az előtagos parancsot egy hagyományos üzenetben írod: ismerned kell a szintaxisát, de billentyűzettel gyorsabb.

### A RaidProtect minden parancsa működik előtaggal?

Nem, csak a [fenti táblázatban](#activated) szereplők. A többi, például a `/sanctions`, `/modview`, `/snipe` vagy `/audit`, csak slash parancsként használható.
