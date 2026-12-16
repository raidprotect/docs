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

## 🪜 Portaat {#tiers}

Portaat palkitsevat jäsenet, jotka pitävät palvelimen tagia: valitsemasi ajan jälkeen he saavat lisää rooleja.

Määritä ne komennolla `/tagrole` (tai avaa Tagirooli komennossa `/settings`) ja avaa rivi ”**Portaat**”.

- **Tagirooli**: ensimmäinen porras, annetaan heti, kun jäsen näyttää tagin.
- **Seuraavat portaat**: lisää rooli valitsimessa ja valitse sen pitoaika painikkeella ”**Muokkaa pitoaikoja**”. `0` antaa roolin heti, kun jäsen näyttää tagin. Muuten kirjoita kesto yksiköillä `m` (minuutit), `h` (tunnit), `d` (päivät), `w` (viikot), `mo` (kuukaudet) tai `y` (vuosi), enintään 1 vuosi (esimerkit: `1h`, `7d`, `1mo`). Poista rooli valitsimesta poistaaksesi sen portaan.
- **Portaat kertyvät tai korvautuvat**: jäsen pitää jokaisen saavuttamansa portaan tai vain korkeimman. Tagirooli säilyy kummassakin tapauksessa.
- **Armoaika**: jos jäsen ottaa tagin takaisin ennen tämän ajan päättymistä, hän pitää roolinsa ja tagiaikansa. Muuten hän menettää kaikki porrasroolit ja aloittaa alusta. Vaihtoehdot: ei mitään, 30 sekuntia, 1, 5, 15 tai 30 minuuttia, 1 tunti.
- <span className="badge-premium">Premium</span> **Porrasilmoitus**: viesti valitsemallasi kanavalla, joka mainitsee jäsenen, kun hän saavuttaa portaan. Viestiä voi mukauttaa muuttujilla, kuten `{user.mention}`, `{role.mention}` tai `{duration}`.

| | Ilmainen | Premium |
|---|---|---|
| Portaat tagiroolin lisäksi | 1 | 4 |
| Armoaika | Enintään 1 minuutti | Enintään 1 tunti |
| Porrasilmoitus | ❌ | ✅ |

Ilmaisen rajan ylittävät portaat säilyvät, jos palvelin menettää Premiumin, mutta ne eivät ole voimassa ennen kuin se palaa: näyttö ilmoittaa, mitä porrasta asia koskee.

Jäsen, jolla on jo tagirooli portaiden käyttöönottohetkellä, saa **30 päivää lainattua tagiaikaa**: häntä pidetään tagin kantajana 30 päivän ajalta.

Näyttö varoittaa myös, kun porrasroolia ei voi antaa: rooli **poistettu** Discordista (poista tämä porras), rooli, jota **sovellus hallinnoi** tai palvelimen tehostus, rooli **RaidProtectin roolin yläpuolella** tai ”**Hallinnoi rooleja**” -oikeus puuttuu.

### Jäsenen tagiaika {#seniority}

Tagiaika lasketaan siitä hetkestä, kun RaidProtect näkee jäsenellä tagin. Palvelimelta lähtevä jäsen menettää sen.

Painike ”**Jäsenen tagiaika**” asettaa tämän ajan käsin: valitse jäsen ja kuinka kauan hän on näyttänyt tagia (`0` aloittaa laskennan alusta tästä hetkestä). Hän saa portaat, jotka tämä aika saavuttaa, ja menettää muut. Jäsenen on näytettävä palvelimen tagia.

:::info
Jos RaidProtect ei enää voi antaa tagiroolia (”**Hallinnoi rooleja**” -oikeus poistettu, rooli sijoitettu sen yläpuolelle tai rooli, joka on saanut moderointioikeuden), Tagirooli keskeytetään: sen asetukset säilyvät, näyttö ja lokisi kertovat syyn, ja se jatkuu itsestään, kun ongelma on korjattu. Jos rooli on poistettu, valitse toinen. Poistettu porras säilyy jäsenillä, joilla se jo on: poista rooli tarvittaessa Discordista.
:::

## Usein kysytyt kysymykset {#faq}

### Miksi jäsenellä, jolla on tagi, ei vielä ole roolia?

Havaitsemme tagin jäsenen profiilin seuraavassa päivityksessä. Kunnes hän muuttaa jotain (lempinimi, avatar, roolit, tagi…), roolia ei anneta. Tuki voi tarvittaessa käynnistää täyden synkronoinnin.

### Miksi rooliani ei hyväksytä?

Tagirooli ei voi olla rooli, jota RaidProtect jo käyttää, sovelluksen hallinnoima rooli, RaidProtectin tai sinun yläpuolellasi oleva rooli, eikä rooli, jolla on arkaluonteisia oikeuksia. Virheen alla ”**Poista nämä oikeudet**” -painike poistaa ne roolilta puolestasi: tarvitset **Hallinnoi rooleja** -oikeuden ja tätä korkeamman roolin, etkä voi poistaa oikeutta, jota sinulla itselläsi ei ole. RaidProtectin täytyy myös pystyä muokkaamaan tätä roolia.

### Miten Tagiroolin portaat toimivat?

Tagirooli on ensimmäinen porras. Jokainen seuraava rooli annetaan valitsemasi tagin pitoajan jälkeen, enintään 1 vuoden kuluttua. Jos jäsen poistaa tagin ja ottaa sen takaisin ennen armoajan päättymistä, hän pitää roolinsa ja tagiaikansa; muuten hän aloittaa alusta. Ilmaisilla palvelimilla on 1 porras tagiroolin lisäksi ja enintään 1 minuutti armoaikaa, Premium-palvelimilla 4 porrasta ja 1 tunti. Katso [Portaat](#tiers).

### Kuka voi määrittää Tagiroolin?

Ylläpitäjät `/settings`-komennosta ja jäsenet, joilla on ”Hallinnoi rooleja” -oikeus, `/tagrole`-komennolla.
