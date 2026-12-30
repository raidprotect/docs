---
title: "Discordin raidinesto: suojaa palvelimesi raideilta"
heading: "RaidMode: estä massasaapumiset"
sidebar_label: RaidMode
description: "RaidProtectin raidinesto tunnistaa tilien aallot Discord-palvelimellasi ja estää ne automaattisesti. Asetukset, komennot ja usein kysytyt kysymykset."
keywords: ["hyökkäys", "raid", "massaliittyminen", "bottiraid", "palvelin hyökkäyksen kohteena", "raidisuojaus", "anti-raid"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

[Discord-raidi](/learn/discord-raid) on tilien aalto, joka liittyy palvelimellesi muutamassa sekunnissa spämmätäkseen tai häiritäkseen jäseniäsi. RaidProtectin **raidinesto** tunnistaa aallon ja pysäyttää sen itse, vaikka yksikään moderaattori ei olisi paikalla. Sinä valitset, mitä botti tekee saapuville: estää kutsut, poistaa heidät palvelimelta tai ohjaa heidät [captchaan](./captcha.md).

<RaidModeMockup />

<InBrief>

- <BotIcon name="AntiraidWhite" />**Mihin tämä on:** pysäyttää tilien massaliittyminen ja avata palvelin uudelleen, kun aalto on ohi.
- <BotIcon name="Time" />**Oletus:** se käynnistyy 10 liittymisestä 10 sekunnissa ja kestää 5 minuuttia.
- <BotIcon name="Settings" />**Mistä säädetään:** <SettingsPath to={['Saapuvat', 'Auto RaidMode']} />

</InBrief>

## <BotIcon name="AntiraidWhite" />Miten raidinesto toimii? {#raid-mode}

<Anchor id="working" />Raidin aikana tilit saapuvat nopeammin kuin moderaattorisi ehtivät antaa niille porttikieltoja. RaidProtect ei siksi käsittele niitä yksitellen: se siirtää palvelimen **RaidModeen**, joka vaikuttaa kaikkiin saapuviin kerralla.

1. **Se tunnistaa aallon.** **Auto RaidMode** laskee liittymiset 10 sekunnin ajalta. Kun raja ylittyy, se ottaa RaidModen käyttöön.
2. **Se pysäyttää saapuvat.** Oletuksena Discord sulkee kutsut. Voit valita [toisen toiminnon](#action).
3. **Se käsittelee aallon.** Jo sisään päässeet tilit poistetaan palvelimelta, tai ne ohjataan takaisin captchan taakse, jos valitsit captcha-toiminnon.
4. **Se avaa palvelimen uudelleen.** RaidMode päättyy [valitun keston](#duration) jälkeen, enintään 24 tunnin kuluttua.

Lokikanavasi viesti kertoo jokaisesta käyttöönotosta ja käytöstä poistosta. [Tervetuloviesti](./onboarding.md#welcome-message) on sillä välin tauolla, jotta tervetulokanava ei täyty.

## <BotIcon name="Settings" />Määritä automaattinen raidinesto {#config}

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa ”**Saapuvat**”-välilehti.
3. Napsauta ”**Auto RaidMode**”-kohdan vieressä olevaa ”**Määritä**”-painiketta.
4. Ota se käyttöön oikean yläkulman kytkimellä.

Kaikki alla olevat asetukset ovat tässä näkymässä. RaidProtect tarvitsee oikeuden **Hallinnoi palvelinta**.

<Settings start="antiraid" />

### Liittymisten määrä {#threshold}

<SettingsPath to={['Saapuvat', 'Auto RaidMode', 'Jäseniä / 10 sekuntia']} />

Valitse 10, 15, 20 tai 30 jäsentä 10 sekunnissa tai ”**Mukautettu arvo**”. Useimmille palvelimille sopii 10 ja 20 väliltä. Jos palvelimellesi liittyy usein monta jäsentä yhtä aikaa, nosta lukua: muuten pelkkä ilmoitus tai kumppanuus voi käynnistää RaidModen ilman, että kyse on raidista (väärä hälytys).

### Kesto {#duration}

<SettingsPath to={['Saapuvat', 'Auto RaidMode', 'Kesto ennen sammumista']} />

Valitse 1, 2, 5 tai 10 minuuttia tai ”**Mukautettu arvo**” väliltä 10 sekuntia ja 24 tuntia (esimerkiksi `5m 30s`). Oletuksena RaidMode kestää 5 minuuttia.

### Toiminto raidin aikana {#action}

<SettingsPath to={['Saapuvat', 'Auto RaidMode', 'Toimi raidin aikana']} />

| Toiminto | Mitä uusille tileille tapahtuu | Saatavuus |
|---|---|---|
| ”**Estä kutsut**” (oletus) | Discord sulkee palvelimen kutsut, kukaan ei pääse sisään. | Ilmainen, yhteisö vaaditaan |
| ”**Poista saapuvat**” | Jokainen saapuva poistetaan palvelimelta, ja hän saa yksityisviestin, joka kehottaa palaamaan raidin jälkeen. | <PremiumTag /> |
| ”**Ohjaa captchaan**” | Saapuvien täytyy läpäistä captcha päästäkseen sisään. | Ilmainen, aktiivinen captcha vaaditaan |
| ”**Captcha jäädytetty raidin ajaksi**” | Saapuvat odottavat aallon loppuun ennen kuin suorittavat captchan. | Ilmainen, aktiivinen captcha vaaditaan |

:::warning
”**Estä kutsut**” vaatii Discordin yhteisöominaisuudet. [Tarkista, että yhteisö on otettu käyttöön palvelimellasi.](../guides/community.md) Muut toiminnot toimivat ilman sitä.

Jos valitset captcha-toiminnon, vaikka captchaa ei voi käyttää, RaidProtect poistaa aallon palvelimelta ja estää sitten kutsut.
:::

:::tip
Captcha-toiminnon kanssa aseta [captchan laukaisuksi](./captcha.md#trigger) **Automaattinen**: uudet jäsenet suorittavat sen silloin vain raidin aikana.
:::

#### Poista saapuvat <span className="badge-premium">Premium</span> {#kick-mode}

<PremiumCard only compact>

Toiminto ”**Poista saapuvat**” toimii ilman Discord-yhteisöä. Se korvaa aiemman ”**Poistotila**”-kytkimen. Jos Premium päättyy, toiminnoksi palaa ”**Estä kutsut**”.

</PremiumCard>

### Sulje yksityisviestit raidin aikana {#close-dm}

<SettingsPath to={['Saapuvat', 'Auto RaidMode', 'Sulje yksityisviestit']} />

Raidaajat käyttävät usein tilaisuutta lähettää jäsenillesi [huijauksia](/learn/token-grabber) ja tietojenkalastelua yksityisviesteinä. Tällä valinnalla palvelimen jäsenten väliset yksityisviestit suljetaan heti, kun Auto RaidMode käynnistyy, ja ne palautuvat aiempaan asetukseensa lopuksi.

Se toimii vain toiminnolla ”**Estä kutsut**”. Jos haluat sulkea yksityisviestit pysyvästi, käytä [yksityisviestien lukitusta](./dm-lock.mdx).

## <BotIcon name="Alert" />Ota RaidMode käyttöön tai pysäytä se käsin {#enable}

Näetkö raidin alkavan rajan alapuolella tai odotatko hyökkäystä? Älä odota tunnistusta.

<Command name="/raidmode [status] [duration]" />

- **Ilman valintaa** komento näyttää RaidModen tilan sekä painikkeen sen käynnistämiseen tai pysäyttämiseen.
- <Anchor id="disable" />**`[status]`**: `True` käynnistää sen ja `False` pysäyttää sen.
- **`[duration]`**: esimerkiksi `30m` tai `2h`, enintään 24 tuntia. Ilman kestoa käytetään Auto RaidModen kestoa.

Käsin käynnistetty RaidMode käyttää samaa [toimintoa](#action) kuin Auto RaidMode. Komentoa voi käyttää myös [etuliitteellä](../guides/prefix.md).

Jos haluat sulkea palvelimen uusilta jäseniltä yli 24 tunniksi, käytä mieluummin [Join lockia](./join-lock.mdx) komennolla `/joinlock`.

## <BotIcon name="User" />Päästä jäsen sisään raidin aikana {#bypass-raid}

Odotatko luotettavaa henkilöä? Anna hänelle 10 minuuttia liittyä palvelimelle ilman, että hänet poistetaan.

<Command name="/bypass raid [user]" />

Korvaa `[user]` hänen [tunnisteellaan](../guides/id.mdx). Ilman käyttäjää komento näyttää sallittujen jäsenten luettelon, enintään 7 yhtä aikaa.

:::warning
Tämä komento on tarpeen vain toiminnolla ”**Poista saapuvat**”. Jos kutsut on estetty, Discord ei päästä ketään sisään. Captcha-toiminnon kanssa käytä [captchan ohitusta](./captcha.md#bypass).
:::

## <BotIcon name="Calendar" />Hylkää liian uudet tilit {#minage}

Raidit käyttävät usein samana päivänä luotuja tilejä. Voit hylätä ne ympäri vuoden, ei vain aallon aikana.

<FeatureCard icon="Calendar" title="Tilin vähimmäisikä" to="/docs/features/onboarding#minage">

Valitse vaadittava ikä ja se, mitä liian nuorille tileille tapahtuu: poisto palvelimelta, karanteeni vaadittuun ikään asti tai odotus captchan takana.

</FeatureCard>

### Salli uusi tili {#bypass-minage}

<Command name="/bypass minage [user]" />

Kaikki selitetään kohdassa [vähimmäisiän ohitus](./onboarding.md#bypass-minage).

## Usein kysytyt kysymykset {#faq}

### Discord-palvelimelleni tehdään raidi, mitä teen?

Ota RaidMode heti käyttöön komennolla `/raidmode`, jotta liittymiset pysähtyvät. Jos jo sisään päässeet raidaajat spämmäävät, lukitse kohteena olevat kanavat komennolla [`/lock`](./channel-lock.md) tai siirrä [DISCON](./discon.md) tasolle 1, jolloin `@everyone` ei voi enää kirjoittaa. Kun tilanne on rauhoittunut, anna jäljelle jääneille tileille porttikielto ja korjaa vahingoittuneet kanavat tai roolit [varmuuskopioilla](./backup.md).

### Miten suojaan Discord-palvelimeni raideilta?

Ota Auto RaidMode käyttöön, vaadi [tilin vähimmäisikä](./onboarding.md#minage) ja lisää sisäänkäynnille [captcha](./captcha.md). [Anti-spam](./anti-spam.mdx) hoitaa niiden viestit, jotka pääsevät silti läpi.

### Onko RaidProtectin raidinesto ilmainen?

Kyllä. Automaattinen tunnistus, `/raidmode`-komento, kutsujen esto ja kummatkin captcha-toiminnot ovat ilmaisia. Vain toiminto ”**Poista saapuvat**” on varattu [Premium](/premium)-palvelimille.

### RaidMode käynnistyi ilman raidia, miten sen estän?

Moni jäsen liittyi yhtä aikaa, esimerkiksi ilmoituksen jälkeen. Pysäytä se komennolla `/raidmode` ja nosta sitten [liittymisten määrää](#threshold) Auto RaidModen asetuksissa.

### Mitä eroa on raidinestolla ja anti-spamilla?

Raidinesto valvoo **liittymisiä**: se pysäyttää palvelimelle liittyvien tilien aallon. [Anti-spam](./anti-spam.mdx) valvoo **viestejä**: se rankaisee jäsentä, joka lähettää niitä liikaa.

### Käynnistyykö RaidMode automaattisesti?

Kyllä. Oletuksena otamme RaidModen käyttöön heti, kun 10 käyttäjää liittyy palvelimellesi 10 sekunnin aikana. Tämä raja on säädettävissä Auto RaidModen asetuksissa.

### Mitä RaidMode tekee uusille saapujille?

Se riippuu valitusta toiminnosta: kutsujen esto (oletus), saapujien poisto palvelimelta ([Premium](/premium)), saapujien ohjaus captchaan tai saapujien odotus jäädytetyn captchan takana aallon loppuun asti.

### Miten RaidModen voi ottaa käyttöön käsin?

Käyttäjä, jolla on oikeus poistaa jäseniä palvelimelta, antaa komennon `/raidmode`. Lokikanavalle lähetetään sitten viesti, joka ilmoittaa käyttöönotosta, ja valittu toiminto kohdistuu saapujiin.

### Sammuuko RaidMode itsestään?

Kyllä. Se päättyy `/raidmode`-komennossa valitun keston jälkeen tai muuten Auto RaidModen keston jälkeen (oletuksena 5 minuuttia, enintään 24 tuntia). Voit pysäyttää sen aiemmin samalla komennolla.

### Pitääkö Discordin yhteisö ottaa käyttöön?

Vain toiminnolle ”**Estä kutsut**”, joka käyttää Discordin kutsujen sulkemista. Toiminnot ”**Poista saapuvat**”, ”**Ohjaa captchaan**” ja ”**Captcha jäädytetty raidin ajaksi**” toimivat ilman sitä.

### Voiko oikean jäsenen päästää liittymään raidin aikana?

Kyllä, komennolla `/bypass raid [user]`, kun toiminto on ”**Poista saapuvat**”: jäsenellä on silloin 10 minuuttia aikaa liittyä niin, ettei häntä poisteta (enintään 7 ohituskäyttäjää samanaikaisesti). Käytä captcha-toiminnoilla komentoa `/bypass captcha [user]`.
