---
title: Läpinäkyvyys
description: "RaidProtectin Läpinäkyvyys näyttää jäsenillesi, miten palvelinta moderoidaan: säännölliset yhteenvedot, julkinen modlog ja komento /transparency."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

<TransparencyMockup />

Läpinäkyvyyden avulla voit näyttää jäsenillesi, miten palvelinta moderoidaan. Se koostuu kolmesta toisiaan täydentävästä osasta: **säännöllisistä moderoinnin yhteenvedoista**, **julkisesta modlogista** ja **komennosta `/transparency`**.

## 🛠️ Läpinäkyvyyden määritys {#config}

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa ”**Moderointi**”-välilehti.
3. Napsauta ”**Läpinäkyvyys**”-kohdan vieressä olevaa ”**Määritä**”-painiketta.

Näkymästä pääset kohtiin ”**Säännölliset yhteenvedot**” ja ”**Julkinen modlog**” sekä ”**Komento /transparency**”-kytkimeen.

<Settings start="transparency" />

## 📊 Säännölliset yhteenvedot {#recaps}

Yhteenveto on tiivistelmä moderointitoimista, joka julkaistaan automaattisesti kanavalle valitsemallasi tiheydellä.

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa ”**Moderointi**”-välilehti.
3. Napsauta ”**Läpinäkyvyys**”-kohdan vieressä olevaa ”**Määritä**”-painiketta.
4. Napsauta ”**Säännölliset yhteenvedot**”-kohdan vieressä olevaa ”**Määritä**”-painiketta.
5. Napsauta vapaan paikan vieressä ”**Lisää**”.
6. Uuden yhteenvedon näkymä avautuu: aseta sen **tiheys**, julkaisun **kanava** ja tarvittaessa **mainittava** rooli, ja napsauta sitten otsikon oikealla puolella ”**Ota käyttöön**”.

Jos haluat palata yhteenvetoon myöhemmin, napsauta listassa sen vieressä ”**Muokkaa**”.

<Settings start="recaps" />

Uusi yhteenveto luodaan pois käytöstä olevana, viikoittaisena ja julkaistavaksi noin 08:00, julkisen modlogin kanavalle. Valittavissa olevat tiheydet ovat: **Viikoittain** (oletus), **Joka toinen viikko**, **Kuukausittain**, **Neljännesvuosittain** ja **Vuosittain**. Kahta samalla tiheydellä olevaa yhteenvetoa ei voi julkaista samalle kanavalle.

Yhteenvedon näkymässä voit myös:

- nimetä yhteenvedon uudelleen (”**Nimeä uudelleen**”; jätä kenttä tyhjäksi, jos haluat käyttää tiheyden nimeä);
- säätää sen julkaisun ajankohtaa (”**Ajankohta**”, katso alla);
- napsauttaa ”**Syötä /transparency**”, jolloin siitä tulee [komennon `/transparency`](#command) lähde;
- poistaa sen (”**Poista**”).

Yhteenveto sisältää:
- **moderointitoimien kokonaismäärän** jaksolla;
- erittelyn rangaistustyypeittäin (porttikiellot, softbanit, poistot palvelimelta, aikakatkaisut, mykistykset, jail-rangaistukset, varoitukset ja muut toimet);
- **[ScamLensin](./scam-images.md) estämien huijausten** määrän;
- jaon **automaattisiin** toimiin ja **tiimin tekemiin** toimiin.

**Rajat:** 1 yhteenveto ilmaisversiossa, 5 yhteenvetoa [Premium](/fi/premium)-versiossa (esimerkiksi viikoittainen yhteenveto tiimille ja julkinen kuukausittainen yhteenveto).

### Julkaisun ajankohta {#recap-schedule}

1. Napsauta yhteenvedon näkymässä ”**Ajankohta**”.
2. Valitse ikkunassa ”**Julkaisun kellonaika**” (paikallinen aika, `00:00`–`23:00`).

<SettingsModal name="recapSchedule" />

| Versio | Julkaisuhetki |
|---|---|
| Ilmainen | 12 tunnin aikavälillä valitsemastasi ajasta alkaen |
| [Premium](/fi/premium) | Noin valitsemanasi aikana, tunnin tarkkuudella |

Valittu kellonaika noudattaa **palvelimen aikavyöhykettä**, joka näkyy ”**Ajankohta**”-rivin alla. Se asetetaan vain kerran koko palvelimelle ”**Yleiset**”-välilehdellä:

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa ”**Yleiset**”-välilehti.
3. Napsauta ”**Aikavyöhyke**”-kohdan vieressä olevaa ”**Muokkaa**”-painiketta.
4. Valitse poikkeamasi kohdasta ”**Aikavyöhyke (UTC)**” tai kirjoita ”**Oma aikavyöhyke**”, esimerkiksi `Europe/Paris`, joka on ensisijainen ja hoitaa kesäajan automaattisesti.

<SettingsModal name="timezone" />

## 📢 Julkinen modlog {#modlog}

Julkinen modlog julkaisee **jokaisen moderointitoimen** jäsentesi näkemälle kanavalle, ja mukana on vain ne tiedot, jotka valitset näytettäväksi.

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa ”**Moderointi**”-välilehti.
3. Napsauta ”**Läpinäkyvyys**”-kohdan vieressä olevaa ”**Määritä**”-painiketta.
4. Napsauta ”**Julkinen modlog**”-kohdan vieressä olevaa ”**Määritä**”-painiketta.
5. Valitse kanava tai napsauta ”**Luo minulle yksi**” (RaidProtect luo kanavan `public-modlog`, jota @everyone voi vain lukea).
6. Valitse kohdassa ”**Näytettävät tiedot**”: ”**Syy**”, ”**Moderaattori**”, ”**Kesto**”, ”**Rangaistu jäsen**” (oletus: Syy ja Kesto).
7. Valitse kohdassa ”**Julkaistavat rangaistukset**”: ”**Manuaaliset (tiimi)**” ja/tai ”**Automaattiset (RaidProtect)**” (oletus: molemmat).
8. Napsauta näkymän otsikon oikealla puolella ”**Ota käyttöön**”.

<Settings start="modlog" />

Kun toiminto on automaattinen ja moderaattorin näyttäminen on käytössä, modlog näyttää moderaattorin nimen paikalla ”RaidProtect”.

Modlogin viestit eivät ilmoita kenellekään: rangaistu jäsen ja moderaattori eivät saa mainintaa.

## 📜 Komento `/transparency` {#command}

Käytä komentoa: ```/transparency```

Sen avulla kuka tahansa jäsen voi katsoa päättyneen jakson **viimeisimmän läpinäkyvyysraportin** (vain jäsenelle näkyvä vastaus).

- Komento on otettava käyttöön Läpinäkyvyys-näkymän ”**Komento /transparency**”-kytkimellä.
- Jos sinulla on useita yhteenvetoja, yhteenvedon ”**Syötä /transparency**”-painike nimeää sen komennon käyttämäksi lähteeksi. Tämä yhteenveto on merkitty listassa ⭐-merkillä.

## Usein kysytyt kysymykset {#faq}

### Montako yhteenvetoa voin ajastaa?

Vain yhden ilmaisversiossa ja jopa viisi [Premiumilla](/fi/premium).

### Mihin aikaan yhteenveto julkaistaan?

Valitsemanasi kellonaikana, `/settings`-komennon ”**Yleiset**”-välilehdellä asetetun palvelimen aikavyöhykkeen mukaan. Ilmaisversiossa julkaisu tapahtuu 12 tunnin aikavälillä tästä ajasta alkaen, Premiumilla tunnin tarkkuudella.

### Näkevätkö jäseneni, kuka heitä on rangaissut?

Vain jos valitset julkisen modlogin näytettävistä tiedoista ”**Moderaattori**”. Automaattisen toimen kohdalla modlog näyttää silloin RaidProtectin.
