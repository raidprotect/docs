---
title: Üzenetes parancsok
description: "Kapcsold be a RaidProtect üzenetes parancsait a slash parancsok mellé, válaszd ki az előtagjukat, és alkalmazd rájuk a Discord jogosultságait."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

## Kikapcsolt előtag (alapértelmezett) {#disabled}

Alapértelmezés szerint a RaidProtect csak a slash parancsokat (`/`) használja. Ez intuitív, a Discord szabványaival összhangban álló használatot biztosít.

## Üzenetes parancsok (opcionális) {#activated}

Ha inkább üzenetben gépelnél be egyes parancsokat, válassz egy előtagot, például a `?` jelet. Ezek a parancsok ezután használhatók vele:

- [`?raidmode`](../features/raid-mode.md) és [`?joinlock`](../features/join-lock.mdx)
- [`?ban`](../features/moderation.mdx#ban), [`?tempban`](../features/moderation.mdx#tempban), [`?softban`](../features/moderation.mdx#softban) és [`?unban`](../features/moderation.mdx#unban)
- [`?kick`](../features/moderation.mdx#kick)
- [`?mute` | `?timeout` | `?tempmute`](../features/moderation.mdx#timeout) és [`?unmute` | `?untimeout` | `?untempmute`](../features/moderation.mdx#untimeout)
- [`?jail`](../features/moderation.mdx#jail), [`?tempjail`](../features/moderation.mdx#tempjail) és [`?unjail`](../features/moderation.mdx#unjail)
- [`?warn`](../features/moderation.mdx#warn)
- [`?slowmode` | `?slow`](../features/moderation.mdx#slowmode)
- [`?lock`](../features/channel-lock.md#lock) és [`?unlock`](../features/channel-lock.md#unlock)
- [`?clear` | `?clean`](../features/moderation.mdx#clear)
- [`?nick` | `?nickname` | `?rename` | `?setnick`](../features/moderation.mdx#nick)
- [`?userinfo` | `?ui`](../features/utilities.mdx#userinfo), [`?serverinfo` | `?ginfo`](../features/utilities.mdx#serverinfo) és [`?inviteinfo` | `?ii`](../features/utilities.mdx#inviteinfo)

## 💬 Az előtag kiválasztása {#config}

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Az „**Általános**” lapon kattints a „**Szerkesztés**” gombra az „**Üzenetes parancsok**” mellett.
3. Válassz egy előtagot a listából (`?`, `!`, `>` vagy `$`), vagy add meg a sajátodat az „**Egyéni előtag**” mezőben (legfeljebb három karakter, elsőbbséget élvez a listával szemben). Az üzenetes parancsok kikapcsolásához válaszd a „**Kikapcsolva**” lehetőséget.
4. Jelöld be a „**Törlés végrehajtáskor**” mezőt, ha azt szeretnéd, hogy a RaidProtect törölje a parancsot tartalmazó üzenetet, amint beolvasta.

<SettingsModal name="prefix" />

:::note
A slash parancsok (`/`) előtaggal is elérhetők maradnak.
Kerüld azokat az előtagokat, amelyeket más botok már használnak, hogy elkerüld a parancsütközéseket.
:::

## 🔒 A parancsjogosultságok alkalmazása {#permissions}

A RaidProtect parancsainak jogosultságait a Discordban állíthatod be: **Szerverbeállítások → Integrációk → RaidProtect**. Itt szerepkörönként, tagonként vagy csatornánként engedélyezheted vagy tilthatod az egyes parancsokat. A Discord ezeket csak a slash parancsokra alkalmazza.

Hogy az üzenetes parancsokra és a „**Sanction User**” menü (jobb klikk egy tagon) által kínált szankciókra is érvényesek legyenek:

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Az „**Általános**” lapon kattints a „**Szerkesztés**” gombra a „**Jogosultságok**” mellett.
3. Jelöld be az „**Az integrációk jogosultságainak alkalmazása**” mezőt.

<SettingsModal name="permissions" />

Az a tag, akinek engedélyezett a `/ban` használata, ezután a „**Sanction User**” menüből is kitilthat, az a tag pedig, akinek tiltott a `/ban`, a `?ban` parancsot sem használhatja. A beállítás alapértelmezés szerint ki van kapcsolva.

:::warning
A Discord **Integrációk** menüje csak a PC-s és a webes alkalmazásban érhető el, mobilon nem.
:::
