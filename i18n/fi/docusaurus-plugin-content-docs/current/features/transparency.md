---
title: "Moderoinnin läpinäkyvyys Discordissa"
heading: "Läpinäkyvyys: näytä moderointisi jäsenillesi"
sidebar_label: Läpinäkyvyys
description: "Näytä jäsenillesi, miten Discord-palvelintasi moderoidaan: säännölliset yhteenvedot, kanavalla julkaistut rangaistukset ja komento /transparency."
keywords: ["julkiset rangaistukset", "ilmoita bannit", "näytä rangaistukset", "julkinen modiloki", "läpinäkyvyys"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

Discord-palvelimella jäsenesi eivät näe, mitä moderointitiimisi tekee. RaidProtectin **Läpinäkyvyys** näyttää sen heille, ilman että sinun tarvitsee kirjoittaa raporttia.

<TransparencyMockup />

<InBrief>

- <BotIcon name="Search" />**Mihin sitä käytetään:** näytetään jäsenille, montako rangaistusta annetaan, mitä ne ovat ja halutessasi kuka ne antoi.
- <BotIcon name="Settings" />**Mistä se määritetään:** <SettingsPath to={['Moderointi', 'Läpinäkyvyys']} />

</InBrief>

## <BotIcon name="Info" />Miten Läpinäkyvyys toimii? {#working}

Siinä on kolme osaa, joita voit yhdistellä:

| Osa | Mitä jäsenesi näkevät |
|---|---|
| [Säännölliset yhteenvedot](#recaps) | Numeroihin perustuva moderoinnin yhteenveto, joka julkaistaan säännöllisin väliajoin kanavalla. |
| [Julkinen modlog](#modlog) | Jokainen moderointitoimi yksitellen kanavalla. |
| [Komento `/transparency`](#command) | Viimeisin raportti, näytetään pyydettäessä. |

## <BotIcon name="Settings" />Läpinäkyvyyden määrittäminen {#config}

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa ”**Moderointi**”-välilehti.
3. Napsauta ”**Läpinäkyvyys**”-kohdan vieressä olevaa ”**Määritä**”-painiketta.

Näkymästä pääset kohtiin ”**Säännölliset yhteenvedot**” ja ”**Julkinen modlog**” sekä ”**Komento /transparency**”-kytkimeen.

<Settings start="transparency" />

## <BotIcon name="Calendar" />Säännölliset yhteenvedot {#recaps}

Yhteenveto on numeroihin perustuva tiivistelmä moderointitoimista, joka julkaistaan automaattisesti kanavalla valitsemallasi tiheydellä. Se sisältää:

- **moderointitoimien kokonaismäärän** jaksolla;
- erittelyn rangaistustyypeittäin (porttikiellot, softbanit, poistot palvelimelta, aikakatkaisut, mykistykset, jail-rangaistukset, varoitukset ja muut toimet);
- **[ScamLensin](./scam-images.md) estämien huijausten** määrän;
- jaon **automaattisiin** toimiin ja **tiimin tekemiin** toimiin.

### Yhteenvedon luominen {#create-recap}

<SettingsPath to={['Moderointi', 'Läpinäkyvyys', 'Säännölliset yhteenvedot']} />

1. Napsauta ”**Lisää**” vapaan paikan vieressä.
2. Uuden yhteenvedon näkymä avautuu: määritä sen **tiheys**, **julkaisukanava** ja tarvittaessa **mainittava** rooli ja napsauta sitten otsikon oikealla puolella ”**Ota käyttöön**”.

Jos haluat palata yhteenvetoon myöhemmin, napsauta listassa sen vieressä ”**Muokkaa**”.

<Settings start="recaps" />

Uusi yhteenveto luodaan pois käytöstä. Oletuksena se on viikoittainen ja julkaistaan noin kello 08:00 julkisen modlogin kanavalla.

Käytettävissä olevat tiheydet ovat: **Viikoittain**, **Joka toinen viikko**, **Kuukausittain**, **Neljännesvuosittain** ja **Vuosittain**. Kahta samantiheyksistä yhteenvetoa ei voi julkaista samalle kanavalle.

Yhteenvedon näkymässä voit myös:

- nimetä yhteenvedon uudelleen (”**Nimeä uudelleen**”; jätä kenttä tyhjäksi, jos haluat käyttää tiheyden nimeä);
- säätää sen julkaisun ajankohtaa (”**Ajankohta**”, katso alla);
- napsauttaa ”**Syötä /transparency**”, jolloin siitä tulee [komennon `/transparency`](#command) lähde;
- poistaa sen (”**Poista**”).

Voit luoda **1 yhteenvedon** tai **5** <PremiumTag />-versiolla (esimerkiksi viikoittainen yhteenveto tiimille ja julkinen kuukausittainen yhteenveto).

### Julkaisun ajankohta {#recap-schedule}

1. Napsauta yhteenvedon näkymässä ”**Ajankohta**”.
2. Valitse ikkunassa ”**Julkaisun kellonaika**” (paikallinen aika, `00:00`–`23:00`).

<SettingsModal name="recapSchedule" />

| Versio | Julkaisuhetki |
|---|---|
| Ilmainen | 12 tunnin aikavälillä valitsemastasi ajasta alkaen |
| <PremiumTag /> | Valittuun aikaan, 1 tunnin tarkkuudella |

Valittu kellonaika noudattaa **palvelimen aikavyöhykettä**, joka näkyy ”**Ajankohta**”-rivin alla. Se asetetaan vain kerran koko palvelimelle:

<SettingsPath to={['Yleiset', 'Aikavyöhyke']} />

Napsauta ”**Muokkaa**” ja valitse poikkeama kohdasta ”**Aikavyöhyke (UTC)**” tai kirjoita ”**Oma aikavyöhyke**”, kuten `Europe/Helsinki`. Se on ensisijainen ja hoitaa kesäajan automaattisesti.

<SettingsModal name="timezone" />

## <BotIcon name="Logs" />Julkinen modlog {#modlog}

Julkinen modlog julkaisee **jokaisen moderointitoimen** jäsentesi näkemälle kanavalle, ja mukana on vain ne tiedot, jotka valitset näytettäväksi.

<SettingsPath to={['Moderointi', 'Läpinäkyvyys', 'Julkinen modlog']} />

1. Valitse kanava tai napsauta ”**Luo minulle yksi**” (RaidProtect luo `public-modlog`-kanavan, joka on `@everyone`-roolille vain luettava).
2. Valitse kohdassa ”**Näytettävät tiedot**”: ”**Syy**”, ”**Moderaattori**”, ”**Kesto**”, ”**Rangaistu jäsen**” (oletus: Syy ja Kesto).
3. Valitse kohdassa ”**Julkaistavat rangaistukset**”: ”**Manuaaliset (tiimi)**” ja/tai ”**Automaattiset (RaidProtect)**” (oletus: molemmat).
4. Napsauta näkymän otsikon oikealla puolella ”**Ota käyttöön**”.

<Settings start="modlog" />

Kun toimi on automaattinen ja moderaattorin näyttäminen on käytössä, modlog näyttää moderaattorin nimen tilalla ”RaidProtect”.

Modlogin viestit eivät ilmoita kenellekään: rangaistu jäsen ja moderaattori eivät saa mainintaa.

## <BotIcon name="Search" />Komento `/transparency` {#command}

<Command name="/transparency" />

Kuka tahansa jäsen voi käyttää sitä katsoakseen **viimeisimmän läpinäkyvyysraportin**, eli viimeksi päättyneen jakson raportin. Vastauksen näkee vain hän itse.

- Komento on otettava käyttöön Läpinäkyvyys-näkymän ”**Komento /transparency**”-kytkimellä.
- Jos sinulla on useita yhteenvetoja, yhteenvedon ”**Syötä /transparency**”-painike nimeää sen komennon käyttämäksi lähteeksi. Tämä yhteenveto on merkitty listassa ⭐-merkillä.

## Usein kysytyt kysymykset {#faq}

### Miten rangaistukset näytetään jäsenille Discordissa?

Ota käyttöön [julkinen modlog](#modlog): RaidProtect julkaisee jokaisen moderointitoimen valitsemallasi kanavalla niillä tiedoilla, jotka merkitset. Jos haluat näyttää vain lukuja, ajasta mieluummin [säännöllinen yhteenveto](#recaps).

### Onko Läpinäkyvyys ilmainen?

Kyllä. Ilmaisversioon kuuluu 1 yhteenveto, joka julkaistaan 12 tunnin aikavälillä. [Premiumilla](/premium) niitä voi ajastaa 5, ja ne julkaistaan tunnin tarkkuudella.

### Saako rangaistu jäsen ilmoituksen julkisesta modlogista?

Ei. Modlogin viestit eivät mainitse rangaistua jäsentä eikä moderaattoria.

### Montako yhteenvetoa voin ajastaa?

Vain yhden ilmaisversiossa ja jopa viisi [Premiumilla](/premium).

### Mihin aikaan yhteenveto julkaistaan?

Valitsemanasi kellonaikana, `/settings`-komennon ”**Yleiset**”-välilehdellä asetetun palvelimen aikavyöhykkeen mukaan. Ilmaisversiossa julkaisu tapahtuu 12 tunnin aikavälillä tästä ajasta alkaen, Premiumilla tunnin tarkkuudella.

### Näkevätkö jäseneni, kuka heitä on rangaissut?

Vain jos valitset julkisen modlogin näytettävistä tiedoista ”**Moderaattori**”. Automaattisen toimen kohdalla modlog näyttää silloin RaidProtectin.
