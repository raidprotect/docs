---
title: Viestikomennot
description: "Ota RaidProtectin viestikomennot käyttöön slash-komentojen rinnalla, valitse etuliite ja sovella niihin Discordin oikeuksia."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

## Etuliite pois käytöstä (oletus) {#disabled}

Oletuksena RaidProtect käyttää vain vinoviivakomentoja (`/`). Näin käyttö on luontevaa ja Discordin standardien mukaista.

## Viestikomennot (valinnainen) {#activated}

Jos haluat mieluummin kirjoittaa tiettyjä komentoja viestiin, valitse etuliite, esimerkiksi `?`. Nämä komennot ovat silloin käytettävissä sen kanssa:

- [`?raidmode`](../features/raid-mode.md) ja [`?joinlock`](../features/join-lock.mdx)
- [`?ban`](../features/moderation.mdx#ban), [`?tempban`](../features/moderation.mdx#tempban), [`?softban`](../features/moderation.mdx#softban) ja [`?unban`](../features/moderation.mdx#unban)
- [`?kick`](../features/moderation.mdx#kick)
- [`?mute` | `?timeout` | `?tempmute`](../features/moderation.mdx#timeout) ja [`?unmute` | `?untimeout` | `?untempmute`](../features/moderation.mdx#untimeout)
- [`?jail`](../features/moderation.mdx#jail), [`?tempjail`](../features/moderation.mdx#tempjail) ja [`?unjail`](../features/moderation.mdx#unjail)
- [`?warn`](../features/moderation.mdx#warn)
- [`?slowmode` | `?slow`](../features/moderation.mdx#slowmode)
- [`?lock`](../features/channel-lock.md#lock) ja [`?unlock`](../features/channel-lock.md#unlock)
- [`?clear` | `?clean`](../features/moderation.mdx#clear)
- [`?nick` | `?nickname` | `?rename` | `?setnick`](../features/moderation.mdx#nick)
- [`?userinfo` | `?ui`](../features/utilities.mdx#userinfo), [`?serverinfo` | `?ginfo`](../features/utilities.mdx#serverinfo) ja [`?inviteinfo` | `?ii`](../features/utilities.mdx#inviteinfo)

## 💬 Etuliitteen valinta {#config}

1. Suorita [`/settings`-komento](../setup.md#settings).
2. Napsauta ”**Yleiset**”-välilehdellä ”**Muokkaa**” kohdan ”**Viestikomennot**” vieressä.
3. Valitse etuliite luettelosta (`?`, `!`, `>` tai `$`) tai kirjoita oma kohtaan ”**Oma etuliite**” (enintään kolme merkkiä, ensisijainen luetteloon nähden). Valitse ”**Pois käytöstä**” poistaaksesi viestikomennot käytöstä.
4. Valitse ”**Poisto kutsuttaessa**”, jos haluat RaidProtectin poistavan komennon sisältävän viestin heti luettuaan sen.

<SettingsModal name="prefix" />

:::note
Vinoviivakomennot (`/`) ovat edelleen käytettävissä etuliitteen kanssa.
Vältä etuliitteitä, joita muut botit jo käyttävät, jotta komennot eivät mene ristiin.
:::

## 🔒 Komentojen oikeuksien soveltaminen {#permissions}

RaidProtectin komentojen oikeudet asetetaan Discordissa: **Palvelimen asetukset → Integraatiot → RaidProtect**. Voit sallia tai estää jokaisen komennon roolin, jäsenen tai kanavan mukaan. Discord soveltaa niitä vain vinoviivakomentoihin.

Jotta ne koskisivat myös viestikomentoja ja ”**Rankaise**”-valikon tarjoamia rangaistuksia (jäsenen napsautus hiiren kakkospainikkeella):

1. Suorita [`/settings`-komento](../setup.md#settings).
2. Napsauta ”**Yleiset**”-välilehdellä ”**Muokkaa**” kohdan ”**Oikeudet**” vieressä.
3. Valitse ”**Käytä integraatioiden oikeuksia**”.

<SettingsModal name="permissions" />

Jäsen, jolla on lupa käyttää `/ban`-komentoa, voi silloin antaa porttikiellon ”**Rankaise**”-valikosta, ja jäsen, jolta `/ban` on estetty, ei voi enää käyttää `?ban`-komentoa. Asetus on oletuksena pois käytöstä.

:::warning
Discordin **Integraatiot**-valikko on käytettävissä vain tietokone- ja verkkosovelluksessa, ei mobiilissa.
:::
