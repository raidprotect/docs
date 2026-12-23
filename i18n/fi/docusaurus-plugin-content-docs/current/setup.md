---
title: Asennus
description: "Asenna ja määritä RaidProtect Discord-palvelimellesi muutamassa minuutissa /setup-ohjatulla toiminnolla ja sen jälkeen /settings-hallintapaneelilla."
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"RaidProtectin määrittäminen Discord-palvelimella","description":"Asenna ja määritä RaidProtect-suojabotti komennoilla /setup ja /settings.","step":[{"@type":"HowToStep","position":1,"name":"Suorita /setup","text":"Kirjoita /setup kanavalle, jolla botti on käytössä, ja avaa asennusohjattu toiminto."},{"@type":"HowToStep","position":2,"name":"Valitse moduulit","text":"Valitse asennettavat ominaisuudet valikosta ”Valitse asennettavat moduulit” ja napsauta ”Ota käyttöön”."},{"@type":"HowToStep","position":3,"name":"Tarkista yhteenveto","text":"Botti näyttää yhteenvedon siitä, mitä se luo ja ottaa käyttöön. Napsauta uudelleen ”Ota käyttöön”, niin muutokset otetaan käyttöön."},{"@type":"HowToStep","position":4,"name":"Hienosäädä /settings-komennolla","text":"Voit käyttää /settings-komentoa milloin tahansa: hallintapaneelissa asetukset on jaettu viiteen välilehteen, joita ovat Yleiset, Saapuvat, Suojaus, Moderointi ja Työkalut."}]}).replace(/</g, '\\u003c')}</script>
</Head>

RaidProtect määritetään kahdella komennolla: [`/setup`](#install) on ohjattu toiminto, joka asentaa olennaiset suojaukset kerralla, ja [`/settings`](#settings) on hallintapaneeli, jossa säädät kaiken muun milloin tahansa. Tämä opas kertoo, miten niitä käytetään.

## Mistä aloittaa {#etapes}

Jos palvelimesi lähtee tyhjästä, suosittelemme tätä järjestystä:

1. **Suorita [`/setup`](#install)** ja valitse asennettavat moduulit. RaidProtect luo lokikanavan sekä tarvittavat kanavat ja roolit ja ottaa muutokset käyttöön yhteenvedon jälkeen.
2. **Avaa [`/settings`](#settings)-komennon ”Saapuvat”-välilehti**: määritä [captcha](./features/captcha.md), [Auto RaidMode](./features/raid-mode.md) ja [uusien jäsenten vastaanotto](./features/onboarding.md).
3. **Avaa ”Moderointi”-välilehti**: tarkista lokikanava ja [rangaistukset](./features/sanctions.mdx) (jail- ja mykistysroolit).
4. **Määritä [anti-spam](./features/anti-spam.mdx)** ”Suojaus”-välilehdellä: esiasetus riittää alkuun.

:::info Discord-yhteisö
Discordin [yhteisötila](./guides/community.md) vaaditaan vain muutamaan asetukseen, kuten Auto RaidModen kutsujen estoon ja [yksityisviestien lukitukseen](./features/dm-lock.mdx). Captcha toimii ilman sitä.
:::

## Ohjattu asennus {#install}

Komento `/setup` on varattu ylläpitäjille. Se asentaa valitsemasi moduulit kerralla hyväksi havaituilla oletusarvoilla, joita voit myöhemmin säätää `/settings`-komennolla.

### 🔧 Valitse moduulit {#recommended}

1. Suorita komento `/setup`.
2. Valitse valikossa ”**Valitse asennettavat moduulit**” haluamasi ominaisuudet: viestikomennot, Auto RaidMode, Captcha, tilin vähimmäisikä, anti-spam, ilmoitukset, tagirooli, yksityisviestien lukitus ja HoneyPot. Jo käytössä olevat moduulit on valmiiksi valittu.
3. Napsauta ”**Ota käyttöön**”.
4. Botti kokoaa yhteen, mitä se luo tai ottaa uudelleen käyttöön. Napsauta uudelleen ”**Ota käyttöön**” vahvistaaksesi tai ”**Takaisin**” muuttaaksesi valintaa.

<Settings start="setup" />

Vahvistuksen jälkeen RaidProtect tekee seuraavat asiat:

- luo kanavan `#raidprotect-logs`, jos sitä ei ole. Se näkyy ylläpitäjille ja botin lisänneelle henkilölle;
- poistaa `@everyone`-roolilta vaaralliset oikeudet (Ylläpitäjä, Anna jäsenille porttikielto, Poista jäseniä palvelimelta, Hallinnoi palvelinta, kanavia, rooleja, viestejä, webhookeja ja ketjuja, Mainitse @everyone, @here ja kaikki roolit, Aseta jäsenille aikakatkaisu);
- ottaa käyttöön jokaisen valitun moduulin oletusarvoillaan: etuliite `?`, Auto RaidMode 10 jäsenellä 10 sekunnissa, captcha kanavalla `#vahvistus` ja roolilla `@Vahvistamaton`, tilin vähimmäisikä 6 tuntia, anti-spam ja ilmoitukset käyttöön, rooli `@Tagi`, yksityisviestien lukitus ja [HoneyPotin](./features/honeypot.md) ansakanava.

:::tip Moduulin poistaminen käytöstä
Moduulin valinnan poistaminen `/setup`-komennossa ei poista sitä käytöstä. Jos haluat sammuttaa ominaisuuden, käytä [`/settings`](#settings)-komentoa.
:::

[Automaattiset roolit ja tervetuloviesti](./features/onboarding.md) eivät kuulu ohjattuun toimintoon: määritä ne `/settings`-komennon ”**Saapuvat**”-välilehdellä.

### 🧭 Uusi asennusohjattu toiminto {#wizard}

Uusi `/setup`-ohjattu toiminto korvaa moduuliluettelon opastetulla kululla:

- **Osio kerrallaan**: Yleiset (palvelimen kieli mukaan lukien), Saapuvat, Suojaus ja Moderointi, yksi vaihe kerrallaan. **Tiivis näkymä** kokoaa kaiken yhdelle näytölle, yhden napsautuksen päähän.
- **Palvelimeesi sopivat ehdotukset**: palvelimen koon sekä sen mukaan, onko se julkinen, yhteisöpalvelin tai onko sillä tagi, ohjattu toiminto valitsee valmiiksi suositellut suojaukset ja kertoo syyn.
- **Enemmän moduuleja**: [tervetuloviesti](./features/onboarding.md#welcome-message) (kanavineen), [Muut palvelimet](./features/automod.md#servers) -suodatin, joka poistaa kutsut muille palvelimille, sekä [ennakoiva slowmode](./features/slowmode.md) ([Premium](/fi/premium)) valitsemallasi kanavalla. [DISCON](./features/discon.md) esitellään siellä: se on aina käytössä, mitään ei tarvitse asentaa.
- **Tarkistus ennen aloittamista**: se ilmoittaa RaidProtectilta puuttuvat oikeudet ja RaidProtectin rooliin nähden ylempänä olevat roolit, ja mukana on ”**Tarkista uudelleen**”-painike.
- **Yhteenveto** siitä, mitä luodaan, muutetaan tai määritetään. Mitään ei oteta käyttöön ennen kuin napsautat ”**Asenna**”.
- **Jo määritetty palvelin tarkistetaan, ei tehdä uudelleen**: olemassa oleva captcha-paneeli ja jo käytössä oleva yksityisviestien lukitus säilyvät.
- **Ja sitten**: asennus päättyy [tietoturva-auditoinnin](./features/audit.md) esikatseluun, ja mukana on pikavalinnat captchan testaamiseen, tervetuloviestin mukauttamiseen tai kaikkien asetusten avaamiseen. Epäonnistuneen vaiheen voi ottaa uudelleen suorittamalla `/setup` uudelleen.

## Muuta määrityksiä {#settings}

Komento `/settings` avaa RaidProtectin hallintapaneelin. Se on varattu ylläpitäjille ja näkyy tilapäisenä yksityisviestinä, jonka näet vain sinä.

### 🔍 Hallintapaneeli {#menu}

Asetukset on jaettu viiteen välilehteen:

- **Yleiset**: [kieli](./language.md), [viestikomennot](./guides/prefix.md), [oikeudet](./guides/prefix.md#permissions), palvelimen aikavyöhyke ja [roolihierarkia](#hierarchy).
- **Saapuvat**: [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [tilin vähimmäisikä](./features/onboarding.md#minage), [automaattiset roolit](./features/onboarding.md#autorole) ja [tervetuloviesti](./features/onboarding.md#welcome-message).
- **Suojaus**: [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [Automod](./features/automod.md) ([kuvasuodatin](./features/scam-images.md), [linkit](./features/automod.md#links), [muut palvelimet](./features/automod.md#servers) ja [tiedostopäätteet](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [ennakoiva slowmode](./features/slowmode.md), [Authentification Manager](./features/authentication-manager.mdx) ja [yksityisviestien lukitus](./features/dm-lock.mdx).
- **Moderointi**: [rangaistukset](./features/sanctions.mdx), [kaksoistilit](./features/alt-accounts.md)\*, lokit, [ilmoitukset](./features/reports.md) ja [läpinäkyvyys](./features/transparency.md).
- **Työkalut**: [tagirooli](./features/tag-role.md), [kanavan lukitus](./features/channel-lock.md), [päivystysrooli](./features/moderation.mdx#onduty) ja viestien välimuisti.

\* Kuuluu Identity Updateen, on kokeilussa ja jo käytettävissä beetassa.

Jokaisella rivillä näkyvät asetuksen nykyinen arvo ja painike: ”**Määritä**” avaa oman näkymänsä ja ”**Muokkaa**” avaa syöttöikkunan. Jokainen muutos otetaan käyttöön heti.

`/settings` avautuu, vaikka RaidProtectilla ei olisi oikeuksia **Hallinnoi kanavia** tai **Hallinnoi rooleja**. Jokainen toiminto, joka niitä tarvitsee (”**Luo minulle yksi**”, captchan käyttöönotto tai sen kanavan valinta, HoneyPotin, jailin ja ilmoitusten kanava), kieltäytyy silloin ja nimeää puuttuvat oikeudet. Captcha-näkymässä kanavanvalitsin sekä ”**Luo**”- ja ”**Ota käyttöön**”-painikkeet ovat harmaina, kunnes RaidProtectilla on **Poista jäseniä palvelimelta** ja **Hallinnoi rooleja**.

Päivityksen jälkeen **Uusi**-merkki näyttää kahden viikon ajan juuri tulleet asetukset ja niiden välilehden, kunnes olet avannut sen.

Tutustu hallintapaneeliin alla, painikkeita voi napsauttaa:

<Settings start="home:arrivals" />

:::info Premium-ominaisuudet
[Premiumille](/fi/premium) varatut näkymät voi silti avata katsottaviksi.
:::

### 🕒 Aikavyöhyke {#timezone}

Aikavyöhykettä käytetään kaikkeen, minkä RaidProtect julkaisee kiinteään aikaan, kuten [läpinäkyvyysyhteenvetoihin](./features/transparency.md#recaps).

1. Suorita komento `/settings`.
2. Napsauta ”**Yleiset**”-välilehdellä ”**Muokkaa**” kohdan ”**Aikavyöhyke**” vieressä.
3. Valitse UTC-poikkeamasi tai kirjoita aikavyöhykkeen tunnus, kuten `Europe/Helsinki`, jolloin kesäaika hoituu automaattisesti.

Ilman asetusta palvelin on UTC-ajassa.

### 🪜 Roolihierarkia {#hierarchy}

Discord antaa botin hallita vain rooleja, jotka ovat sen korkeimman roolin alapuolella. RaidProtect ei voi antaa eikä poistaa roolia, joka on sen yläpuolella, eikä rangaista jäsentä, jolla se on. ”**Hierarkia**”-näkymä kertoo tilanteen:

1. Suorita komento `/settings`.
2. Napsauta ”**Yleiset**”-välilehdellä ”**Tarkista**” kohdan ”**Hierarkia**” vieressä.

<Settings start="hierarchy" />

Näkymä kertoo RaidProtectin korkeimman roolin sijainnin ja sen jälkeen:

- **Asetukset, jotka eivät voi toimia**: RaidProtectin yläpuolella olevat roolit, joita sen kuitenkin pitää antaa tai poistaa, kuten jail-rooli tai automaattinen rooli, sekä asetus, joka niitä käyttää.
- **RaidProtectin yläpuolella olevat roolit**: kunkin jäsenmäärän kanssa. RaidProtect ei voi rangaista näitä jäseniä.
- **Integraation hallinnoimat roolit**: botin, tehostusten tai tilauksen roolit. Kukaan ei anna niitä käsin, ja RaidProtectin yläpuolella ne vain estävät sitä rankaisemasta jäseniä, joilla ne ovat.

Korjataksesi tilanteen avaa Palvelimen asetukset > Roolit, vedä RaidProtectin rooli hallittavien roolien yläpuolelle ja napsauta sitten ”**Tarkista uudelleen**”. ”**Kuinka nostaa RaidProtect ylemmäs**” muistuttaa näistä vaiheista.

:::info
Voit siirtää roolin vain oman korkeimman roolisi alapuolelle, ellet ole palvelimen omistaja.
:::

### 🔄 Palauta asetus {#reset}

1. Siirry haluamaasi asetukseen.
2. Napsauta ”**Palauta**”.

Palautus otetaan käyttöön heti ilman vahvistusta. Vain tuhoavat toiminnot, kuten captchan poistaminen, pyytävät vahvistusta.

### 🎨 Mukauta bottia <span className="badge-premium">Premium</span> {#customize}

Hallintapaneelin alareunan ”**Mukauta**”-painike muuttaa RaidProtectin ulkoasua palvelimellasi: nimimerkki, avatar, banneri, fontti sekä nimimerkin tehoste ja värit.

<Settings start="customize" />

Hyväksytyt kuvat ovat PNG-, JPEG-, GIF- tai WebP-muodossa, enintään 10 MB. Jos Premium päättyy, avatar, banneri ja nimimerkin tyyli palaavat RaidProtectin omiksi, nimimerkki säilyy.

## Mikä määritys sopii palvelimellesi? {#quelle-config}

`/setup`-ohjattu toiminto kattaa jo olennaisen. Jos lähdet tyhjästä tai valmistelet asennustasi tekoälyn avulla, etsi palvelimeesi sopiva kohta: jokainen tarve osoittaa siihen vastaavaan ominaisuuteen.

- **[Raideja](/fi/learn/discord-raid), tilien aaltoja, jotka saapuvat kerralla**: [Auto RaidMode](./features/raid-mode.md) estää tai suodattaa saapujat hyökkäyksen ajaksi, ja [DISCONilla](./features/discon.md) voit tiukentaa koko palvelimen suojausta yhdellä napsautuksella.
- **[Spämmiä](/fi/learn/spam-discord), mainontaa, huijauslinkkejä**: [anti-spam](./features/anti-spam.mdx) rankaisee automaattisesti, ja [HoneyPot](./features/honeypot.md) ansoittaa spämmitilit.
- **[Botteja](/fi/learn/self-bot), jotka liittyvät joukolla**: [captcha](./features/captcha.md) saa jokaisen saapujan todistamaan olevansa ihminen, ja [tilin vähimmäisikä](./features/onboarding.md#minage) torjuu edellisenä päivänä luodut tilit.
- **Kuvilla tehdyt huijaukset** (väärät arvonnat, tietojenkalastelu): [kuvasuodatin](./features/scam-images.md) tunnistaa ja poistaa ne.
- **[Nuken](/fi/learn/discord-nuke) riski tai kaapatut henkilökunnan tilit**: noudata [vähimpien oikeuksien periaatetta](/fi/learn/least-privilege) ja ota käyttöön [Authentification Manager](./features/authentication-manager.mdx).
- **Yhteisö, joka voi auttaa moderoinnissa**: ota käyttöön [ilmoitukset](./features/reports.md).

Säädä sen jälkeen [rangaistukset](./features/sanctions.mdx) (poistaminen palvelimelta, aikakatkaisu, porttikielto, jail) palvelimellesi sopiviksi.

:::info Ongelma määrityksessä?
Jos kohtaat ongelman, katso [Toimintahäiriöt](./guides/malfunctions.md)-osio tai liity [tukipalvelimellemme](https://raidprotect.bot/discord) saadaksesi apua.
:::
