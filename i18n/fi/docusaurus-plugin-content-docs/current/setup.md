---
title: "RaidProtectin asennus Discord-palvelimelle"
sidebar_label: Asennus
description: "Asenna RaidProtect Discord-palvelimellesi muutamassa minuutissa: /setup-ohjattu toiminto ottaa suositellut suojaukset käyttöön ja /settings säätää loput."
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"RaidProtectin asentaminen Discord-palvelimelle","description":"Asenna ja määritä RaidProtect-suojabotti komennoilla /setup ja /settings.","step":[{"@type":"HowToStep","position":1,"name":"Suorita /setup","text":"Kirjoita /setup kanavalle, jolla botti on käytössä, ja avaa asennusohjattu toiminto."},{"@type":"HowToStep","position":2,"name":"Valitse suojaukset","text":"Käy läpi osiot Yleiset, Saapujat, Suojaus ja Moderointi. Palvelimellesi suositellut suojaukset on jo valittu: muokkaa niitä tarpeen mukaan."},{"@type":"HowToStep","position":3,"name":"Vahvista yhteenveto","text":"Botti näyttää yhteenvedon siitä, mitä se luo, muuttaa ja määrittää. Napsauta ”Asenna”, niin muutokset otetaan käyttöön."},{"@type":"HowToStep","position":4,"name":"Hienosäädä /settings-komennolla","text":"Voit käyttää /settings-komentoa milloin tahansa: hallintapaneelissa asetukset on jaettu viiteen välilehteen, joita ovat Yleiset, Saapuvat, Suojaus, Moderointi ja Työkalut."}]}).replace(/</g, '\\u003c')}</script>
</Head>

Lisäsitkö juuri RaidProtectin Discord-palvelimellesi? Kaksi komentoa riittää sen määrittämiseen: [`/setup`](#install) asentaa suositellut suojaukset kerralla, ja [`/settings`](#settings) antaa sinun säätää kaiken sen jälkeen, milloin haluat. Eikö botti ole vielä palvelimellasi? [Kutsu se](https://raidprotect.bot/invite) ensin.

## <BotIcon name="Info" />Mistä aloittaa {#etapes}

Jos palvelin on aivan alussa, noudata tätä järjestystä:

1. **Tarkista botin paikka.** RaidProtect tarvitsee oikeuden **Ylläpitäjä** ja roolin ylläpitäjien tasolla: se ei voi rangaista jäseniä, jotka ovat [sen yläpuolella](#hierarchy).
2. **Suorita [`/setup`](#install)** ja valitse asennettavat suojaukset. RaidProtect luo lokikanavan sekä tarvittavat kanavat ja roolit, kun olet nähnyt yhteenvedon.
3. **Määritä saapuvat** [`/settings`](#settings)-komennon ”**Saapuvat**”-välilehdellä: [captcha](./features/captcha.md), [Auto RaidMode](./features/raid-mode.md) ja [uusien jäsenten vastaanotto](./features/onboarding.md).
4. **Määritä rangaistukset** ”**Moderointi**”-välilehdellä: [Jail- ja Mute-roolit](./features/sanctions.mdx). RaidProtectin [lokikanava](./features/moderation.mdx#logs) tarkistetaan ”**Työkalut**”-välilehdellä.
5. **Määritä [anti-spam](./features/anti-spam.mdx)** ”**Suojaus**”-välilehdellä: yksi esiasetus riittää alkuun.

:::info Discord-yhteisö
Vain muutama asetus vaatii Discordin [yhteisötilan](./guides/community.md), kuten Auto RaidModen kutsujen esto ja [yksityisviestien lukitus](./features/dm-lock.mdx). Captcha toimii ilman sitä.
:::

## <BotIcon name="Succeed" />Asenna suojaukset /setup-komennolla {#install}

<Command name="/setup" />

Ohjattu toiminto opastaa osio kerrallaan. Mitään ei luoda tai muuteta ennen lopullista yhteenvetoa, paitsi kieli, joka otetaan käyttöön heti, kun valitset sen.

### Seuraa ohjattua toimintoa {#recommended}

{/* <Settings start="setup" /> : vanhentunut versiosta 3.6.0 lähtien (näyttää vanhan moduuliluettelon, jonka ohjattu toiminto korvasi) */}

1. <Anchor id="wizard" />Käytä komentoa `/setup`. Jos RaidProtectilta puuttuu oikeuksia tai roolit ovat sen oman roolin yläpuolella, ohjattu toiminto ilmoittaa siitä. Kun ”**Tarkista uudelleen**”-painike tulee näkyviin, korjaa asia ja napsauta sitä.
2. Käy läpi osiot **Yleiset**, **Saapujat**, **Suojaus** ja **Moderointi** painikkeella ”**Seuraava**”. Valitse kussakin haluamasi suojaukset. Jos haluat nähdä kaiken yhdellä näytöllä, napsauta ”**Tiivis näkymä**”.
3. Napsauta ”**Jatka**”, niin näet yhteenvedon siitä, mitä luodaan, muutetaan tai määritetään.
4. Ota se käyttöön napsauttamalla ”**Asenna**”.

Ohjattu toiminto valitsee jo palvelimellesi suositellut suojaukset sen koon mukaan sekä sen mukaan, onko se julkinen, yhteisöpalvelin tai onko sillä tagi, ja kertoo syyn. Tässä on, mitä kukin osio ehdottaa ja mistä asetuksesta aloitetaan:

| Osio | Suojaus | Aloitusasetus |
|---|---|---|
| **Yleiset** | Palvelimen [kieli](./language.md) | Discord-palvelimesi kieli |
| | [Viestikomennot](./guides/prefix.md) | Etuliite `?` |
| **Saapujat** | [Auto RaidMode](./features/raid-mode.md) | 10 jäsentä 10 sekunnissa |
| | [Captcha](./features/captcha.md) | Kanava `#vahvistus` ja rooli `@Vahvistamaton` |
| | [Tilin vähimmäisikä](./features/onboarding.md#minage) | 6 tuntia |
| | [Tervetuloviesti](./features/onboarding.md#welcome-message) | Valitsemallasi kanavalla |
| **Suojaus** | [Anti-spam](./features/anti-spam.mdx) | Käytössä |
| | [Muut palvelimet](./features/automod.md#servers) | Poistaa kutsut muille palvelimille |
| | [HoneyPot](./features/honeypot.md) | Yksi ansakanava |
| | [Ennakoiva slowmode](./features/slowmode.md) <PremiumTag /> | Valitsemallasi kanavalla |
| | [Yksityisviestien lukitus](./features/dm-lock.mdx) | Käytössä |
| **Moderointi** | [Ilmoitukset](./features/reports.md) | Käytössä |
| | [Tagirooli](./features/tag-role.md) | Rooli `@Tag` |

[DISCON](./features/discon.md) selitetään myös ohjatussa toiminnossa: se on aina käytössä, eikä mitään tarvitse asentaa. [Automaattiset roolit](./features/onboarding.md#autorole) eivät sen sijaan ole siinä: määritä ne `/settings`-komennon ”**Saapuvat**”-välilehdellä.

### Mitä RaidProtect muuttaa palvelimellasi {#changes}

Valittujen suojausten lisäksi asennus:

- **luo kanavan `#raidprotect-logs`**, jos sitä ei ole, ja se näkyy ylläpitäjille ja botin lisänneelle henkilölle;
- **poistaa `@everyone`-roolilta vaaralliset oikeudet**: Ylläpitäjä, Anna jäsenille porttikielto, Poista jäseniä palvelimelta, Hallinnoi palvelinta, kanavia, rooleja, viestejä, webhookeja ja ketjuja, Mainitse `@everyone` sekä Aseta jäsenille aikakatkaisu.

Lopuksi [tietoturvatarkastuksen](./features/audit.md) esikatselu näyttää, mitä voisi vielä parantaa. Pikakuvakkeilla voit testata captchan, mukauttaa tervetuloviestin tai avata kaikki asetukset.

### Suorita /setup myöhemmin uudelleen {#rerun}

Voit suorittaa `/setup`-komennon uudelleen jo määritetyllä palvelimella tai jatkaaksesi epäonnistunutta vaihetta. Käytössä olevat suojaukset on jo valittu, eikä niitä tehdä uudelleen: käytössä oleva captcha-paneeli ja jo aktiivinen yksityisviestien lukitus säilyvät.

:::warning Suojauksen poistaminen käytöstä
Suojauksen valinnan poistaminen `/setup`-komennossa ei poista sitä käytöstä. Sammuta se [`/settings`](#settings)-komennolla.
:::

## <BotIcon name="Settings" />Muuta määrityksiä /settings-komennolla {#settings}

<Command name="/settings" />

Tämä komento avaa RaidProtectin hallintapaneelin tilapäisessä viestissä, jonka näet vain sinä.

### Hallintapaneeli {#menu}

Tutustu siihen alla, painikkeet ovat napsautettavissa:

<Settings start="home:arrivals" />

Jokaisella rivillä näkyvät asetuksen nykyinen arvo ja painike: ”**Määritä**” avaa oman näkymänsä ja ”**Muokkaa**” avaa syöttöikkunan. Jokainen muutos otetaan käyttöön heti.

| Välilehti | Mitä siellä säädetään |
|---|---|
| **Yleiset** | palvelimen [kieli](./language.md), [viestikomennot](./guides/prefix.md), [oikeudet](./guides/prefix.md#permissions), [aikavyöhyke](#timezone) ja [roolihierarkia](#hierarchy) |
| **Saapuvat** | [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [tilin vähimmäisikä](./features/onboarding.md#minage), [automaattiset roolit](./features/onboarding.md#autorole) ja [tervetuloviesti](./features/onboarding.md#welcome-message) |
| **Suojaus** | [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [Automod](./features/automod.md) ([kuvasuodatin](./features/scam-images.md), [linkit](./features/automod.md#links), [muut palvelimet](./features/automod.md#servers) ja [tiedostopäätteet](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [ennakoiva slowmode](./features/slowmode.md), [Authentication Manager](./features/authentication-manager.mdx) ja [yksityisviestien lukitus](./features/dm-lock.mdx) |
| **Moderointi** | [Rangaistukset](./features/sanctions.mdx), [moderointikäytännöt](./features/sanctions.mdx#escalation), [kaksoistilit](./features/alt-accounts.md) (Identity Update, Premium-palvelimille varattu kokeilu), [palvelimen lokit](./features/logs.md), [ilmoitukset](./features/reports.md) ja [läpinäkyvyys](./features/transparency.md) |
| **Työkalut** | [Varmuuskopiot](./features/backup.md), [tagirooli](./features/tag-role.md), [kanavan lukitus](./features/channel-lock.md), [palveluksessa oleva rooli](./features/moderation.mdx#onduty), [RaidProtect-lokit](./features/moderation.mdx#logs) ja viestien välimuisti |

[Premiumille](/premium) varatut näkymät ovat silti avattavissa. Päivityksen jälkeen **Uusi**-merkki näyttää kahden viikon ajan juuri tulleet asetukset sekä niiden välilehden, kunnes olet avannut sen.

<details>
<summary>Painike on harmaana tai toiminto evätään</summary>

`/settings` avautuu, vaikka RaidProtectilla ei olisi oikeuksia **Hallinnoi kanavia** tai **Hallinnoi rooleja**. Jokainen toiminto, joka niitä tarvitsee (”**Luo minulle yksi**”, captchan käyttöönotto tai sen kanavan valinta, HoneyPotin, Jailin ja ilmoitusten kanava), evätään silloin ja puuttuvat oikeudet nimetään.

Captcha-näkymässä kanavanvalitsin sekä painikkeet ”**Luo**” ja ”**Ota käyttöön**” ovat harmaina, kunnes RaidProtectilla on **Poista jäseniä palvelimelta** ja **Hallinnoi rooleja**.

</details>

### Roolihierarkia {#hierarchy}

Discord antaa botin hallita vain rooleja, jotka ovat sen ylimmän roolin alapuolella. Jos rooli on RaidProtectin yläpuolella, botti ei voi antaa sitä, poistaa sitä eikä rangaista jäsentä, jolla se on. ”**Hierarkia**”-näkymä näyttää, mitkä roolit asiaan liittyvät:

<SettingsPath to={['Yleiset', 'Hierarkia']} />

Napsauta ”**Tarkista**”.

<Settings start="hierarchy" />

Näkymä kertoo RaidProtectin korkeimman roolin sijainnin ja sen jälkeen:

- **Asetukset, jotka eivät voi toimia**: RaidProtectin yläpuolella olevat roolit, joita sen kuitenkin pitää antaa tai poistaa, kuten jail-rooli tai automaattinen rooli, sekä asetus, joka niitä käyttää.
- **RaidProtectin yläpuolella olevat roolit**: kunkin jäsenmäärän kanssa. RaidProtect ei voi rangaista näitä jäseniä.
- **Integraation hallitsemat roolit**: botin, tehostusten tai tilauksen roolit. Kukaan ei anna niitä käsin; RaidProtectin yläpuolella ne estävät sitä vain rankaisemasta jäseniä, joilla ne ovat.

**Korjaaksesi** avaa Palvelimen asetukset > Roolit ja vedä RaidProtectin rooli niiden roolien yläpuolelle, joita sen pitää hallita. Napsauta sitten ”**Tarkista uudelleen**”. ”**Kuinka nostaa RaidProtect ylemmäs**” muistuttaa näistä vaiheista.

:::info
Voit siirtää roolin vain oman korkeimman roolisi alapuolelle, ellet ole palvelimen omistaja.
:::

### Aikavyöhyke {#timezone}

<SettingsPath to={['Yleiset', 'Aikavyöhyke']} />

Sitä käytetään kaikessa, minkä RaidProtect julkaisee kiinteänä kellonaikana, kuten [läpinäkyvyyden yhteenvedoissa](./features/transparency.md#recaps). Napsauta ”**Muokkaa**” ja valitse sitten UTC-poikkeamasi tai kirjoita aikavyöhyketunniste, kuten `Europe/Paris`, jolloin kesäaika huomioidaan automaattisesti. Ilman asetusta palvelin on UTC-ajassa.

### Palauta asetus {#reset}

Avaa asetus `/settings`-komennossa ja napsauta ”**Palauta**”. Se palautetaan heti ilman vahvistusta. Vain tuhoavat toiminnot, kuten captchan poisto, pyytävät vahvistusta.

### Mukauta bottia <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

Hallintapaneelin alareunan ”**Mukauta**”-painike muuttaa RaidProtectin ulkoasua palvelimellasi: nimimerkki, avatar, banneri, fontti sekä nimimerkin tehoste ja värit.

Hyväksytyt kuvat ovat PNG-, JPEG-, GIF- tai WebP-muodossa, enintään 10 Mt. Jos Premium päättyy, avatar, banneri ja nimimerkin tyyli palautuvat RaidProtectin omiksi; nimimerkki säilyy.

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />Mikä määritys palvelimellesi sopii? {#quelle-config}

`/setup`-ohjattu toiminto kattaa jo olennaisen. Jos haluat mennä pidemmälle tai valmistella asennuksen tekoälyn kanssa, lähde siitä, mikä huolestuttaa sinua:

| Ongelmasi | Mitä säätää |
|---|---|
| [Raidit](/learn/discord-raid): tilien aallot, jotka saapuvat kerralla | [Auto RaidMode](./features/raid-mode.md) estää tai suodattaa saapuvat hyökkäyksen ajaksi. [DISCONin](./features/discon.md) avulla kiristät koko palvelimen yhdellä napsautuksella. |
| [Spämmi](/learn/spam-discord), mainokset, huijauslinkit | [Anti-spam](./features/anti-spam.mdx) rankaisee automaattisesti. [HoneyPot](./features/honeypot.md) kaappaa spämmitilit ansaan. |
| [Botit](/learn/self-bot), jotka liittyvät joukolla | [Captcha](./features/captcha.md) saa jokaisen saapujan todistamaan olevansa ihminen. [Tilin vähimmäisikä](./features/onboarding.md#minage) torjuu edellisenä päivänä luodut tilit. |
| Kuvahuijaukset (väärät arvonnat, tietojenkalastelu) | [Kuvasuodatin](./features/scam-images.md) tunnistaa ja poistaa ne. |
| [Nuken](/learn/discord-nuke) riski tai kaapatut tiimitilit | Noudata [vähimpien oikeuksien periaatetta](/learn/least-privilege) ja käytä [Authentication Manageria](./features/authentication-manager.mdx). |
| Yhteisö, joka voi auttaa moderoinnissa | Ota [ilmoitukset](./features/reports.md) käyttöön. |

Säädä sen jälkeen [rangaistukset](./features/sanctions.mdx) (poistaminen palvelimelta, aikakatkaisu, porttikielto, jail) palvelimellesi sopiviksi.

Määritysongelma? Katso [toimintahäiriöt](./guides/malfunctions.md) tai liity [tukipalvelimellemme](https://raidprotect.bot/discord).

## Usein kysytyt kysymykset {#faq}

### Miten RaidProtect lisätään Discord-palvelimelle?

[Kutsu RaidProtect](https://raidprotect.bot/invite) virallisen sivustomme kautta, anna sille Ylläpitäjä-oikeus ja suorita `/setup`. Botin kopioita kiertää samalla nimellä: älä käytä muuta linkkiä.

### Kuka voi käyttää komentoja /setup ja /settings?

Molemmat komennot on varattu palvelimen ylläpitäjille.

### Miksi RaidProtect tarvitsee Ylläpitäjä-oikeuden?

Sen avulla se voi moderoida automaattisesti kaikkia kanaviasi. Aseta myös sen rooli ylläpitäjien tasolle: Discord ei anna sen rangaista jäsentä, jonka rooli on sen oman roolin yläpuolella.

### Miten RaidProtectin ominaisuuden saa pois käytöstä?

Avaa `/settings`, siirry ominaisuuden välilehdelle ja poista se käytöstä. Pelkkä `/setup`-komennon uudelleen suorittaminen ja suojauksen valinnan poistaminen ei riitä.
