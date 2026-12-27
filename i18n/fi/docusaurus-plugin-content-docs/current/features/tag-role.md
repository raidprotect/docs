---
title: "Discord-tagirooli: palkitse tagisi näyttävät jäsenet"
heading: "Tagirooli: palkitse tagisi käyttäjiä"
sidebar_label: Tagirooli
description: "Anna automaattisesti rooli jäsenille, jotka näyttävät Discord-palvelimesi tagin, ja lisää sitten muita rooleja niille, jotka pitävät sitä pitkään."
keywords: ["palvelintagi", "klaanitagi", "tagirooli", "käytä tagia", "palkinto"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

Jäsen, joka näyttää [palvelimesi tagin](https://support.discord.com/hc/fi/articles/31444248479639-Tag-du-serveur) Discord-profiilissaan, edustaa yhteisöäsi. RaidProtectin **Tagirooli** antaa hänelle automaattisesti roolin vastineeksi. Näin kiität uskollisimpia jäseniäsi ja [kannustat muitakin tekemään samoin](https://dfr.gg/blog/2025/05/09/revolution-boosts-tags-serveur-publics#tags).

<TagRoleConceptMockup />

<InBrief>

- <BotIcon name="TagWhite" />**Mihin sitä käytetään:** annetaan rooli jäsenille, jotka näyttävät palvelimen tagin, ja poistetaan se niiltä, jotka poistavat tagin.
- <BotIcon name="Settings" />**Mistä se määritetään:** `/tagrole` tai <SettingsPath to={['Työkalut', 'Tagirooli']} />

</InBrief>

## <BotIcon name="TagWhite" />Miten Tagirooli toimii? {#working}

Kun jäsen lisää palvelimen tagin Discord-profiiliinsa, RaidProtect antaa hänelle valitsemasi roolin. Jos hän poistaa tagin, rooli poistetaan häneltä.

Näemme muutoksen jäsenen profiilin seuraavassa päivityksessä: lempinimi, avatar, banneri, roolit, tagi… Jäsen, jolla oli tagi jo ennen asetustasi, saa siis roolin seuraavan profiilimuutoksensa yhteydessä.

Tagiroolilla ei ole vaikutusta, jos palvelimellasi ei vielä ole Discordin Tagi-ominaisuutta tai se ei ole käytössä.

## <BotIcon name="Settings" />Tagiroolin määrittäminen {#config}

1. Suorita [`/settings`-komento](../setup.md#settings).
2. Avaa ”**Työkalut**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**Tagirooli**” vieressä.
4. Valitse olemassa oleva rooli valitsimesta tai napsauta ”**Luo minulle yksi**”: luomme `Tagi`-roolin ilman mitään oikeuksia.

Poistaaksesi Tagiroolin käytöstä napsauta ”**Palauta**”. Jokainen asetusmuutos kirjataan palvelimesi lokeihin.

<Settings start="tagrole" />

### /tagrole-komento {#command}

<Command name="/tagrole" />

Se avaa Tagiroolin asetusnäkymän suoraan, ilman `/settings`-komentoa.

### Hylätyt roolit {#refused-roles}

Tagirooli annetaan automaattisesti kenelle tahansa jäsenelle, joten hylkäämme roolit, jotka voisivat aiheuttaa ongelmia.

- **Rooli, jota RaidProtect jo käyttää**: jail-rooli, mykistysrooli, captchan vahvistusrooli tai automaattinen rooli.
- **Sovelluksen tai palvelimen tehostuksen hallinnoima rooli**: Discord kieltää antamasta sitä manuaalisesti. Luo sen sijaan tavallinen rooli.
- **RaidProtectin roolin yläpuolella oleva rooli**: vedä RaidProtectin rooli sen yläpuolelle kohdassa **Palvelimen asetukset > Roolit**.
- **Korkeimman roolisi yläpuolella oleva rooli** (paitsi palvelimen omistajalle).
- **Rooli, jolla on [arkaluonteisia oikeuksia](/learn/discord-permissions)**: Ylläpitäjä, Porttikielto, Poisto palvelimelta, palvelimen, kanavien, viestien, roolien, webhookien, ilmaisujen, tapahtumien tai ketjujen hallinta. Virheen alla oleva ”**Poista nämä oikeudet**”-painike poistaa ne puolestasi.

### Varoituskehykset {#warnings}

Asetusnäkymä varoittaa, kun Tagirooli ei voi toimia:

- **Puuttuva oikeus**: RaidProtect tarvitsee ”**Hallinnoi rooleja**” -oikeuden. Varoitus ⚠️ näkyy myös kohdan ”**Tagirooli**” vieressä `/settings`-komennon Työkalut-välilehdellä.
- **Palvelimen tagi ei ole käytössä**: palvelimellasi ei ole otettu käyttöön [Palvelimen tagi](https://support.discord.com/hc/fi/articles/31444248479639-Tag-du-serveur) -toimintoa, joten Tagiroolilla ei ole toistaiseksi vaikutusta.

Korjauksen jälkeen napsauta ”**Päivitä**” tarkistaaksesi uudelleen.

### Kun Tagirooli on keskeytetty {#suspended}

Jos RaidProtect ei enää voi antaa tagiroolia (”**Hallinnoi rooleja**” -oikeus poistettu, rooli on sen yläpuolella tai se on saanut moderointioikeuden), Tagirooli keskeytetään. Asetus säilyy, näkymä ja lokisi kertovat syyn, ja toiminto jatkuu itsestään, kun ongelma on korjattu. Jos rooli on poistettu, valitse toinen.

## <BotIcon name="TrendingUp" />Tasot {#tiers}

Tasot palkitsevat jäseniä, jotka pitävät palvelimen tagia: valitsemasi näyttöajan jälkeen he saavat muita rooleja.

Määritä ne komennolla `/tagrole` (tai avaa Tagirooli komennossa `/settings`) ja avaa rivi ”**Tasot**”.

- **Tagirooli**: ensimmäinen taso, joka annetaan heti, kun jäsen näyttää tagin.
- **Seuraavat tasot**: lisää rooli valitsimeen ja valitse sen näyttöaika ”**Muokkaa näyttöaikoja**”-painikkeella. `0` antaa roolin heti, kun jäsen näyttää tagin. Muuten kirjoita kesto yksiköillä `m` (minuutit), `h` (tunnit), `d` (päivät), `w` (viikot), `mo` (kuukaudet) tai `y` (vuosi), enintään 1 vuosi (esimerkkejä: `1h`, `7d`, `1mo`). Poista rooli valitsimesta poistaaksesi sen tason.
- **Kertyvät tai korvautuvat tasot**: jäsen pitää jokaisen saavuttamansa tason tai vain korkeimman. Tagirooli säilyy molemmissa tapauksissa.
- **Armoaika**: jos jäsen ottaa tagin takaisin ennen tämän ajan päättymistä, hän pitää roolinsa ja tagiaikansa. Muuten hän menettää kaikki tasoroolit ja aloittaa alusta. Vaihtoehdot: ei lainkaan, 30 sekuntia, 1, 5, 15 tai 30 minuuttia, 1 tunti.
- **Tasojen ilmoitus** <PremiumTag />: viesti valitsemallesi kanavalle, joka mainitsee jäsenen, kun hän saavuttaa uuden tason. Viestiä voi mukauttaa muuttujilla, kuten `{user.mention}`, `{role.mention}` tai `{duration}`.

| | Ilmainen | <PremiumTag /> |
|---|---|---|
| Tasot tagiroolin lisäksi | 1 | 4 |
| Armoaika | Enintään 1 minuutti | Enintään 1 tunti |
| Tasojen ilmoitus | Ei | Kyllä |

Ilmaisen rajan ylittävät tasot säilyvät, jos palvelin menettää Premiumin, mutta ne eivät ole käytössä, kunnes se palaa: näkymä osoittaa kyseisen tason.

Poistettu taso jää jäsenille, jotka ovat jo saaneet sen: poista rooli tarvittaessa Discordissa.

Jäsen, jolla on jo tagirooli hetkellä, jona otat tasot käyttöön, saa **30 päivää lainattua tagiaikaa**: hänen katsotaan näyttäneen tagia 30 päivää.

Näkymä varoittaa myös, kun tasoroolia ei voi antaa: Discordissa **poistettu** rooli (poista kyseinen taso), **sovelluksen tai palvelimen tehostuksen hallinnoima** rooli, **RaidProtectin roolin yläpuolella** oleva rooli tai puuttuva ”**Hallinnoi rooleja**” -oikeus.

### Jäsenen tagiaika {#seniority}

Tagiaika lasketaan siitä hetkestä, kun RaidProtect näkee jäsenellä tagin. Palvelimelta lähtevä jäsen menettää sen.

”**Jäsenen tagiaika**”-painike asettaa tagiajan käsin: valitse jäsen ja kuinka kauan hän on näyttänyt tagia (`0` aloittaa ajan alusta tästä hetkestä). Hän saa tasot, jotka tämä aika täyttää, ja menettää muut. Jäsenen on näytettävä palvelimen tagi.

## Usein kysytyt kysymykset {#faq}

### Miten roolin antaa jäsenille, jotka näyttävät Discord-palvelimeni tagin?

Anna `/tagrole` ja valitse sitten olemassa oleva rooli tai napsauta ”**Luo minulle yksi**”. RaidProtect antaa sen jälkeen tämän roolin jokaiselle jäsenelle, joka näyttää palvelimen tagin, ja poistaa sen niiltä, jotka poistavat tagin.

### Mitä tapahtuu, jos jäsen poistaa tagin?

Hän menettää roolin. Armoajalla hän pitää roolinsa ja tagiaikansa, jos hän ottaa tagin takaisin ennen ajan päättymistä. Muuten hän aloittaa alusta.

### Onko Tagirooli ilmainen?

Kyllä, 1 tasolla tagiroolin lisäksi ja enintään 1 minuutin armoajalla. [Premium](/premium) nostaa rajat 4 tasoon ja 1 tuntiin sekä lisää tasojen ilmoituksen kanavalle.

### Miksi jäsenellä, jolla on tagi, ei vielä ole roolia?

Havaitsemme tagin jäsenen profiilin seuraavassa päivityksessä. Kunnes hän muuttaa jotain (lempinimi, avatar, roolit, tagi…), roolia ei anneta. Tuki voi tarvittaessa käynnistää täyden synkronoinnin.

### Miksi rooliani ei hyväksytä?

Tagirooli ei voi olla roolia, jota RaidProtect jo käyttää, sovelluksen hallinnoima rooli, RaidProtectin tai sinun yläpuolellasi oleva rooli eikä rooli, jolla on arkaluonteisia oikeuksia. Virheen alla ”**Poista nämä oikeudet**”-painike poistaa ne roolilta puolestasi: tarvitset **Hallinnoi rooleja** -oikeuden ja tätä korkeamman roolin, etkä voi poistaa oikeutta, jota sinulla itselläsi ei ole. RaidProtectin on myös voitava muokata tätä roolia.

### Miten Tagiroolin tasot toimivat?

Tagirooli on ensimmäinen taso. Jokainen seuraava rooli annetaan valitsemasi tagin näyttöajan jälkeen, enintään 1 vuoden kuluttua. Jos jäsen poistaa tagin ja ottaa sen takaisin ennen armoajan päättymistä, hän pitää roolinsa ja tagiaikansa; muuten hän aloittaa alusta. Ilmaisilla palvelimilla on 1 taso tagiroolin lisäksi ja enintään 1 minuutti armoaikaa, Premium-palvelimilla 4 tasoa ja 1 tunti. Katso [Tasot](#tiers).

### Kuka voi määrittää Tagiroolin?

Ylläpitäjät `/settings`-komennosta ja jäsenet, joilla on ”Hallinnoi rooleja” -oikeus, `/tagrole`-komennolla.
