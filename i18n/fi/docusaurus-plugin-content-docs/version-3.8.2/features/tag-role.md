---
title: Tagirooli
description: "RaidProtectin Tagirooli antaa automaattisesti roolin jäsenille, jotka näyttävät Discord-palvelimesi tagia, ja palkitsee heidän sitoutumisensa."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

<TagRoleConceptMockup />

Tagiroolilla voit antaa automaattisesti roolin jäsenille, jotka lisäävät [palvelimesi tagin](https://support.discord.com/hc/fi/articles/31444248479639-Tag-du-serveur) Discord-profiiliinsa. Kun annat roolin näille jäsenille, arvostat heidän sitoutumistaan ja kannustat heitä edustamaan palvelintasi aktiivisesti. Se on yksinkertainen mutta tehokas tapa vahvistaa yhteistä identiteettiä ja palkita yhteisösi uskollisimpia lähettiläitä.

## ❓ Tagiroolin toiminta {#working}

Toiminta on yksinkertaista. Heti kun jäsen lisää palvelimen tagin Discord-profiiliinsa, RaidProtect antaa hänelle automaattisesti tietyn roolin.
Jos jäsen poistaa tagin, rooli poistetaan häneltä.

Havaitsemme muutoksen jäsenen profiilin seuraavassa päivityksessä (lempinimi, avatar, banneri, roolit, tagi…).

:::info
Jos Tagi ei ole käytössä tai palvelimellasi ei vielä ole kyseistä toimintoa, Tagiroolilla ei ole mitään vaikutusta.
:::

## 🎖️ Tagiroolin asetukset {#config}

Asetukset tehdään muutamalla napsautuksella:
1. Suorita [`/settings`-komento](../setup.md#settings).
2. Avaa ”**Työkalut**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**Tagirooli**” vieressä.
4. Valitse olemassa oleva rooli valitsimesta tai napsauta ”**Luo minulle yksi**”: luomme `Tagi`-roolin ilman mitään oikeuksia.
5. Voit poistaa Tagiroolin käytöstä milloin tahansa napsauttamalla ”**Palauta**”-painiketta.

Jokainen Tagiroolin asetusten muutos kirjataan palvelimesi lokeihin.

<Settings start="tagrole" />

:::tip
Jäsenesi saavat roolin seuraavan profiilimuutoksensa yhteydessä (lempinimi, avatar, banneri, roolit, tagi…).
:::

### /tagrole-komento {#command}

Käytä komentoa: ```/tagrole```

Se avaa suoraan Tagiroolin asetusnäkymän ilman `/settings`-komentoa. Se on varattu jäsenille, joilla on ”**Hallinnoi rooleja**” -oikeus.

### Hylätyt roolit {#refused-roles}

Tagirooli annetaan automaattisesti kenelle tahansa jäsenelle, joten hylkäämme roolit, jotka voisivat aiheuttaa ongelmia.

- **Rooli, jota RaidProtect jo käyttää**: jail-rooli, mykistysrooli, captchan vahvistusrooli tai automaattinen rooli.
- **Sovelluksen tai palvelimen tehostuksen hallinnoima rooli**: Discord kieltää antamasta sitä manuaalisesti. Luo sen sijaan tavallinen rooli.
- **RaidProtectin roolin yläpuolella oleva rooli**: vedä RaidProtectin rooli sen yläpuolelle kohdassa **Palvelimen asetukset > Roolit**.
- **Korkeimman roolisi yläpuolella oleva rooli** (paitsi palvelimen omistajalle).
- **Rooli, jolla on arkaluonteisia oikeuksia**: Ylläpitäjä, Anna jäsenille porttikielto, Poista jäseniä palvelimelta, Hallinnoi palvelinta, kanavia, viestejä, rooleja, webhookeja, ilmaisuja, tapahtumia tai ketjuja.

### Varoituskehykset {#warnings}

Asetusnäkymä varoittaa, kun Tagirooli ei voi toimia:

- **Puuttuva oikeus**: RaidProtect tarvitsee ”**Hallinnoi rooleja**” -oikeuden. Varoitus ⚠️ näkyy myös kohdan ”**Tagirooli**” vieressä `/settings`-komennon Työkalut-välilehdellä.
- **Palvelimen tagi ei ole käytössä**: palvelimellasi ei ole otettu käyttöön [Palvelimen tagi](https://support.discord.com/hc/fi/articles/31444248479639-Tag-du-serveur) -toimintoa, joten Tagiroolilla ei ole toistaiseksi vaikutusta.

Korjauksen jälkeen napsauta ”**Päivitä**” tarkistaaksesi uudelleen.

## Usein kysytyt kysymykset {#faq}

### Miksi jäsenellä, jolla on tagi, ei vielä ole roolia?

Havaitsemme tagin jäsenen profiilin seuraavassa päivityksessä. Kunnes hän muuttaa jotain (lempinimi, avatar, roolit, tagi…), roolia ei anneta. Tuki voi tarvittaessa käynnistää täyden synkronoinnin.

### Miksi rooliani ei hyväksytä?

Tagirooli ei voi olla rooli, jota RaidProtect jo käyttää, sovelluksen hallinnoima rooli, RaidProtectin tai sinun yläpuolellasi oleva rooli, eikä rooli, jolla on arkaluonteisia oikeuksia. Virheen alla ”**Poista nämä oikeudet**” -painike poistaa ne roolilta puolestasi: tarvitset **Hallinnoi rooleja** -oikeuden ja tätä korkeamman roolin, etkä voi poistaa oikeutta, jota sinulla itselläsi ei ole. RaidProtectin täytyy myös pystyä muokkaamaan tätä roolia.

### Kuka voi määrittää Tagiroolin?

Ylläpitäjät `/settings`-komennosta ja jäsenet, joilla on ”Hallinnoi rooleja” -oikeus, `/tagrole`-komennolla.
