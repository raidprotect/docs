---
title: Toimintahäiriöt
description: "Onko RaidProtectissa ongelma? Täältä löydät ratkaisut yleisimpiin toimintahäiriöihin, jotta bottisi toimii taas kuten pitää."
---

Onko RaidProtectissa ongelma? Ratkaisu löytyy todennäköisesti täältä.

Joskus kaikki ei toimi odotetulla tavalla. Tässä ovat **yleisimmät ongelmat**, joihin voit törmätä, ja ohjeet niiden ratkaisemiseen. 🤗 

Jos tämä sivu ei vastaa kohtaamaasi ongelmaan, [**ota rohkeasti yhteyttä tukeemme**](https://raidprotect.bot/discord), joka auttaa mielellään!

## Botti näyttää virheen, kun annan komennon {#commands}

Jos komento ei suoriudu onnistuneesti, **RaidProtect voi näyttää virheen** odotetun tuloksen sijaan. Useimmiten viestissä on vihje, mutta se voi olla myös yleisluontoisempi viesti. Näin ratkaiset ongelman useimmissa tapauksissa. 🧐 

- **Tee, mitä viestissä kehotetaan.** Jotkin virheet selittävät ongelman selvästi. Jos botti pyytää sinua tekemään jotakin, tee se.

- **Tarkista komennon parametrit.** Komento on voitu kirjoittaa väärin, joten katso ohjeesta, miten sitä käytetään. Muista, että hakasulkeita ([]) ei kirjoiteta mukaan.

- **Tarkista botin oikeudet.** Sillä pitää olla oikeus **Ylläpitäjä**, ja sen pitää olla roolijärjestyksessä ylläpitäjien tasolla.

- **Yritä komentoa uudelleen.** Joskus ongelma ratkeaa itsestään, vaikka syytä ei tiedetä.

Jos virhe jatkuu näistä neuvoista huolimatta, [ota yhteyttä tukeemme](https://raidprotect.bot/discord), jotta voimme auttaa. 🤝 

## Botin lokikanavaa ei luotu itsestään {#logs}

Ilmoittaakseen tekemistään toimista RaidProtect tarvitsee lokikanavan. Kanava luodaan automaattisesti, kun botti liittyy palvelimelle ensimmäisen kerran, mutta joskus kanavaa ei synny. Näin korjaat ongelman. ⚙️ 

- **Varmista, että botilla on Ylläpitäjä-oikeus.** Botin moitteettoman toiminnan vuoksi sille on annettava oikeus Ylläpitäjä. Jos näin ei ole, avaa roolien asetukset ja anna tämä oikeus RaidProtect-roolille. Sen jälkeen botti täytyy vielä alustaa käsin, jotta kaikki toimii (katso heti seuraava kohta)!

- **Tarkista, että botti on alustettu oikein.** Tämä tehdään normaalisti automaattisesti, mutta voit pakottaa alustuksen [komennolla `/setup`](../setup.md#install). Lokikanavan pitäisi luoda automaattisesti.

- **Määritä kanava käsin.** Jos mikään ei toimi, ei hätää: voit valita lokikanavan itse! Anna [komento `/settings`](../setup.md#settings), avaa ”**Työkalut**”-välilehti ja napsauta ”**RaidProtect-lokit**”-kohdan vieressä olevaa ”**Määritä**”-painiketta. Voit valita yleiskanavan sekä halutessasi erillisen kanavan moderoinnille ja toisen captchalle: jos jätät ne tyhjiksi, nämä kaksi käyttävät yleiskanavaa.

## Käyttäjä spämmäsi, mutta botti ei rangaissut häntä {#anti-spam}

[Anti-spam](../features/anti-spam.mdx) on yksi RaidProtectin tärkeimmistä toiminnoista, ja voi olla harmillista, jos se ei toimi. Mutta ei huolta, useimmiten kyse ei ole mistään vakavasta. 😇 

- **Jos anti-spam kehottaa lopettamaan spämmin**, mutta ei anna rangaistusta, syynä on todennäköisesti oikeuksien puute. Muista, että botilla pitää olla oikeus Ylläpitäjä ja sen pitää olla roolijärjestyksessä ylläpitäjien tasolla. Komennon `/settings` [”**Hierarkia**”](../setup.md#hierarchy)-näkymä listaa roolit, jotka ovat sen yläpuolella.

- **Tarkista anti-spamin asetukset.** Se on todella yksinkertaista, mutta jotkut unohtavat, että ovat ohittaneet kanavan. Kanava, jonka nimessä on ”spam”, ohitetaan myös aina.

- **Aja simulaatio.** Anti-spamin ”**Viestit**”-näkymän ”**Simuloi**”-painike kertoo tietylle jäsenelle, kanavalle ja spämmityypille, laukeaisiko anti-spam, ja jos ei, miksi (moduuli pois päältä, kanava tai rooli ohitettu, jäsen botin yläpuolella…). [Komento `/feedback`](../features/utilities.mdx#feedback) tarjoaa myös tämän diagnoosin, kun ilmoitat anti-spamin bugista.

- **Tarkista spämmääjän oikeudet.** Henkilökunnan jäsenet (Ylläpitäjä, Hallinnoi palvelinta, Hallinnoi viestejä) ohitetaan, kunhan et ole itse ohittanut yhtään roolia tai jäsentä. Jos testaat anti-spamia omalla palvelimellasi, se ei siis välttämättä havaitse sinua.

- **Onko spämmi tarpeeksi pitkä?** Anti-spam reagoi viestien määrään, ei yksittäiseen viestiin. Älä kiirehdi, ja tarkista, ettei kyseisen [laukaisimen](../features/anti-spam.mdx#triggers) rangaistusta ole poistettu käytöstä.

Jos spämmiä ei silti havaita, [ota yhteyttä tukipalvelimellamme](https://raidprotect.bot/discord) ja liitä mukaan **kuvakaappaus ongelmasta**.

## Käyttäjät pääsevät palvelimelle suorittamatta captchaa {#captcha}

Tämä ongelma on melko yleinen, mutta riippuu **palvelimesi asetuksista**. Katsotaan, miten se korjataan. 🏥 

- **Onko sinulla automaattinen rooli?** Jos olet määrittänyt botin (muun kuin RaidProtectin) antamaan roolin palvelimelle saapuville, se voi häiritä captchaa. Korvaa se [RaidProtectin automaattisilla rooleilla](../features/onboarding.md#autorole), jotka annetaan captchan suorittamisen jälkeen.

- **Oletko ottanut captchan käyttöön?** Se on valinnainen toiminto: ota se käyttöön [`/settings`](../setup.md#settings)-komennon ”**Saapuvat**”-välilehdellä. Lisätietoja löydät [captchan omalta sivulta](../features/captcha.md#config).

- **Mikä on sen laukaisu?** Tilassa ”**Automaattinen**” captcha otetaan käyttöön vain raidin tai korkean [DISCON](../features/discon.md)-tason aikana: muulloin saapujat pääsevät suoraan sisään. Valitse ”**Aina**”, jotta jokainen saapuja suorittaa captchan.

- **Kiertääkö jokin rooli tai kanava sen?** Captchan näkymä ilmoittaa kanavat, jotka vahvistusrooli vielä näkee, sekä roolit, jotka antavat pääsyn palvelimelle ilman captchaa, ja tarjoaa korjauspainikkeen.

## Komento /snipe ei löydä yhtään viestiä {#snipe}

[Komento `/snipe`](../features/moderation.mdx#snipe) lukee viestejä, joita RaidProtect pitää muistissa 30 minuutin ajan (24 tuntia [Premiumilla](/fi/premium)). Ilman aktiivista anti-spamia tai ilmoituksia tämä välimuisti on oletuksena pois päältä: ota ”**Viestien välimuisti**” käyttöön [`/settings`](../setup.md#settings)-komennon ”**Työkalut**”-välilehdellä. Vain käyttöönoton jälkeen poistetut viestit voidaan hakea.

## Käyttäjät voivat yhä puhua, kun lukitsen kanavan {#lock}

Lukituskomento vaikuttaa taianomaiselta, mutta sillä on myös heikkoutensa. Kuten [tässä dokumentaatiossa on todettu](../features/channel-lock.md#lock), komento **vaikuttaa vain @everyone-rooliin**. Tämä tarkoittaa, että jos lukittavalla kanavalla jollakin roolilla on nimenomainen oikeus puhua, rooli voi puhua siitä huolimatta. Kuva kertoo enemmän kuin tuhat sanaa, joten tässä on konkreettinen esimerkki. 🔍 

![Kuvakaappaus kanavan lukituksen asetuksista](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
