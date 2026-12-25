---
title: "RaidProtect ei toimi: mitä tehdä?"
sidebar_label: Toimintahäiriöt
description: "Komentovirhe, anti-spam ei reagoi, captcha ohitetaan: ratkaisut RaidProtectin yleisimpiin ongelmiin Discordissa."
keywords: ["ei vastaa", "ei toimi", "lakkasi toimimasta", "bugi", "offline", "ongelma", "puuttuva oikeus"]
---

RaidProtect näyttää virheen, ei rankaise spämmääjää tai päästää jäseniä sisään ilman captchaa? Tälle sivulle on koottu Discord-palvelimien yleisimmät ongelmat ja ohjeet niiden ratkaisemiseen.

Tarkista ensin kaksi asiaa, jotka auttavat useimmissa alla olevista tapauksista:
- RaidProtectilla on oikeus **Ylläpitäjä**;
- sen rooli on ylläpitäjien roolin tasolla. [”**Hierarkia**”](../setup.md#hierarchy)-näkymä komennossa `/settings` listaa roolit, jotka ovat sen yläpuolella.

Jos ongelmasi ei ole tällä sivulla tai ratkaisu ei riitä, [ota yhteyttä tukeemme](https://raidprotect.bot/discord).

## Botti näyttää virheen, kun annan komennon {#commands}

Virheilmoitus kertoo usein, mikä on vialla, mutta se voi olla myös yleisluontoinen. Kokeile tässä järjestyksessä:

1. **Noudata annettuja ohjeita.** Jos botti pyytää tekemään jotain, tee se.
2. **Tarkista komennon parametrit.** Katso [komentoluettelosta](../commands.mdx), miten komento kirjoitetaan. Hakasulkeita (`[]`) ei kirjoiteta.
3. **Tarkista botin oikeudet**: oikeus **Ylläpitäjä** ja rooli ylläpitäjien tasolla.
4. **Yritä komentoa uudelleen.** Ongelma voi olla ohimenevä.

Virhe jatkuu? [Ota yhteyttä tukeemme](https://raidprotect.bot/discord).

## Botin lokikanavaa ei luotu itsestään {#logs}

RaidProtect ilmoittaa toimistaan lokikanavalla. Se luo kanavan, kun se liittyy palvelimellesi ensimmäisen kerran. Jos kanavaa ei ole:

1. **Anna botille Ylläpitäjä-oikeus.** Avaa palvelimesi roolien asetukset ja anna oikeus RaidProtect-roolille.
2. **Käynnistä asennus uudelleen** [`/setup`-komennolla](../setup.md#install): lokikanava luodaan sen mukana.
3. **Valitse kanava itse**, jos mikään ei auta: <SettingsPath to={['Työkalut', 'RaidProtect-lokit']} />, ”**Määritä**”-painike.

Tässä näkymässä valitset yleiskanavan sekä halutessasi erillisen kanavan moderoinnille ja toisen captchalle. Jos jätät ne tyhjiksi, nämä kaksi käyttävät yleiskanavaa.

## Käyttäjä spämmäsi, mutta botti ei rangaissut häntä {#anti-spam}

Aloita simulaatiolla. Napsauta [anti-spamin](../features/anti-spam.mdx) ”**Viestit**”-näkymässä ”**Simuloi**”. RaidProtect kertoo tietylle jäsenelle, kanavalle ja spämmityypille, laukeaisiko anti-spam, ja jos ei, miksi (moduuli pois päältä, kanava tai rooli ohitettu, jäsen botin yläpuolella…). [Komento `/feedback`](../features/utilities.mdx#feedback) tarjoaa myös tämän diagnoosin, kun ilmoitat anti-spamin bugista.

Mahdolliset syyt:

- **Botti pyytää lopettamaan spämmin, mutta ei anna rangaistusta.** Siltä puuttuu todennäköisesti oikeus: sillä pitää olla Ylläpitäjä-oikeus ja rooli ylläpitäjien tasolla. [”**Hierarkia**”](../setup.md#hierarchy)-näkymä komennossa `/settings` listaa roolit, jotka ovat sen yläpuolella.
- **Kanava on ohitettu.** Tarkista anti-spamin asetuksista ohitetut kanavat. Myös kanava, jonka nimessä on ”spam”, ohitetaan, kun ”**Ohita ”spam”-kanavat**”-kytkin on [päällä](../features/anti-spam.mdx#ignore).
- **Spämmääjä kuuluu henkilökuntaan.** Jäsenet, joilla on Ylläpitäjä, Hallinnoi palvelinta tai Hallinnoi viestejä, ohitetaan, kunhan et ole itse ohittanut yhtään roolia tai jäsentä. Jos testaat anti-spamia omalla palvelimellasi, se ei siis välttämättä havaitse sinua.
- **Spämmi on liian lyhyt.** Anti-spam reagoi viestien määrään, ei yksittäiseen viestiin.
- **Rangaistus on poistettu käytöstä.** Tarkista kyseisen [laukaisimen](../features/anti-spam.mdx#triggers) rangaistus.

Jos spämmiä ei edelleenkään havaita, [ota meihin yhteyttä tukipalvelimellamme](https://raidprotect.bot/discord) ja liitä mukaan **kuvakaappaus ongelmasta**.

## Käyttäjät pääsevät palvelimelle suorittamatta captchaa {#captcha}

Syy löytyy useimmiten **palvelimesi asetuksista**:

- **Onko captcha käytössä?** Se on valinnainen toiminto. Ota se käyttöön kohdassa <SettingsPath to={['Saapujat', 'Captcha']} /> noudattamalla [captchan sivun](../features/captcha.md#config) ohjeita.
- **Mikä on sen laukaisu?** Tilassa ”**Automaattinen**” captcha otetaan käyttöön vain raidin tai korkean [DISCON](../features/discon.md)-tason aikana: muulloin saapujat pääsevät suoraan sisään. Valitse ”**Aina**”, jotta jokainen saapuja suorittaa captchan.
- **Antaako jokin toinen botti roolin saapuessa?** Rooli voi avata kanavasi ennen captchaa. Korvaa se [RaidProtectin automaattisilla rooleilla](../features/onboarding.md#autorole), jotka annetaan captchan läpäisyn jälkeen.
- **Ohittaako jokin rooli tai kanava sen?** Captcha-näkymä ilmoittaa kanavista, jotka vahvistusrooli yhä näkee, ja rooleista, jotka antavat pääsyn palvelimelle ilman captchaa. Korjaa ne painikkeella.

Eikö vahvistuskanava näy uusille jäsenille? Seuraa oppaita [Discordin perehdytys ja captcha](./onboarding.md).

## Komento /snipe ei löydä yhtään viestiä {#snipe}

[Komento `/snipe`](../features/moderation.mdx#snipe) lukee viestit, joita RaidProtect pitää muistissa 30 minuuttia (24 tuntia [Premiumissa](/premium)). Jos anti-spam tai ilmoitukset eivät ole käytössä, mitään ei oletuksena säilytetä.

Ota ”**Viestien välimuisti**” käyttöön kohdassa <SettingsPath to={['Työkalut', 'Viestien välimuisti']} />. Vain käyttöönoton jälkeen poistetut viestit voidaan hakea takaisin.

## Käyttäjät voivat yhä puhua, kun lukitsen kanavan {#lock}

[Komento `/lock`](../features/channel-lock.md#lock) **vaikuttaa vain `@everyone`-rooliin**. Jos jollakin toisella roolilla on nimenomainen oikeus kirjoittaa kanavalla, sen jäsenet voivat yhä puhua.

Aseta kanavan oikeuksissa ”**Lähetä viestejä**” tälle roolille vinoviivalle (/) vihreän valintamerkin sijaan:

![Kuvakaappaus kanavan lukituksen asetuksista](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
