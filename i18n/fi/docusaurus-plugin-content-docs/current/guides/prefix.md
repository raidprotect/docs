---
title: "Etuliitekomennot Discordissa"
sidebar_label: Viestikomennot
description: "Kirjoita ?ban tai ?mute Discord-kanavalle: ota RaidProtectin etuliitekomennot käyttöön, valitse etuliite ja määritä oikeudet."
keywords: ["huutomerkki", "ilman kauttaviivaa", "vanhat komennot", "etuliite", "tekstikomennot"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Kirjoitatko mieluummin `?ban` kanavalle kuin täytät vinoviivakomennon? RaidProtect hyväksyy Discordissa myös etuliitekomennot, joita sen asetuksissa kutsutaan **viestikomennoiksi**.

<Anchor id="disabled" />Oletuksena ne ovat pois käytöstä ja toimivat vain vinoviivakomennot (`/`). Ne ovat käytettävissä myös etuliitteen kanssa.

## <BotIcon name="Settings" />Valitse etuliite {#config}

1. Suorita [`/settings`-komento](../setup.md#settings).
2. Napsauta ”**Yleiset**”-välilehdellä ”**Muokkaa**” kohdan ”**Viestikomennot**” vieressä.
3. Valitse etuliite luettelosta (`?`, `!`, `>` tai `$`) tai kirjoita oma kenttään ”**Oma etuliite**” (enintään kolme merkkiä, ohittaa luettelon valinnan).
4. Valitse ”**Poisto kutsuttaessa**”, jos haluat RaidProtectin poistavan komennon sisältävän viestin heti luettuaan sen.

Voit poistaa viestikomennot käytöstä valitsemalla samasta luettelosta ”**Pois käytöstä**”.

<SettingsModal name="prefix" />

:::tip
Vältä etuliitettä, jota jokin toinen palvelimesi botti jo käyttää: niiden komennot menisivät ristiin.
:::

## <BotIcon name="SupportsCommand" />Etuliitteellä käytettävät komennot {#activated}

Taulukossa käytetään etuliitettä `?`: korvaa se omallasi. [Kirjoitussäännöt](../commands.mdx#prefix) (asetusten järjestys, kesto, syy) löytyvät komentoluettelosta.

| Komento | Muut nimet |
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

## <BotIcon name="Key" />Komentojen oikeuksien soveltaminen {#permissions}

Discordissa **Palvelimen asetukset → Integraatiot → RaidProtect** antaa sinun sallia tai estää jokaisen komennon roolin, jäsenen tai kanavan mukaan. Discord soveltaa näitä oikeuksia kuitenkin vain vinoviivakomentoihin.

RaidProtectin asetus laajentaa ne viestikomentoihin ja ”**Rankaise**”-valikon rangaistuksiin (hiiren kakkospainike jäsenen päällä):

<SettingsPath to={['Yleiset', 'Oikeudet']} />

Napsauta ”**Muokkaa**” ja valitse sitten ”**Käytä integraatioiden oikeuksia**”.

<SettingsModal name="permissions" />

Jäsen, jolla on lupa käyttää `/ban`-komentoa, voi silloin antaa porttikiellon ”**Rankaise**”-valikosta, ja jäsen, jolta `/ban` on estetty, ei voi enää käyttää `?ban`-komentoa. Asetus on oletuksena pois käytöstä.

:::warning
Discordin **Integraatiot**-valikko on käytettävissä vain tietokone- ja verkkosovelluksessa, ei mobiilissa.
:::

## Usein kysytyt kysymykset {#faq}

### Miten kirjoitan komennon etuliitteellä Discordissa?

Kirjoita etuliite, komennon nimi ja sen jälkeen asetukset järjestyksessä ilman niiden nimiä. Esimerkiksi `?warn @jäsen rikoit taas palvelimen sääntöä 3`: kaikki jäsenen jälkeen tuleva on syy.

### Mitä eroa on vinoviivakomennolla ja etuliitekomennolla?

Vinoviivakomennossa Discord tarjoaa jokaisen asetuksen käyttöliittymässä, joten mitään ei tarvitse muistaa. Etuliitekomento kirjoitetaan tavallisena viestinä: syntaksi pitää tietää, mutta se on näppäimistöllä nopeampi.

### Toimivatko kaikki RaidProtectin komennot etuliitteellä?

Eivät, vain [yllä olevan taulukon](#activated) komennot. Muut, kuten `/sanctions`, `/modview`, `/snipe` tai `/audit`, toimivat vain vinoviivakomentoina.
