---
title: "Discord-kanavan lukitseminen: /lock ja /unlock"
heading: "Lukitse kanava tai kategoria"
sidebar_label: Kanavien lukitus
description: "Lukitse Discord-kanava tai koko kategoria komennolla /lock: kukaan ei voi kirjoittaa, valitsemasi ajan tai kunnes annat /unlock."
keywords: ["estä kirjoittaminen", "lukitse kanava", "sulje kanava", "lock", "unlock", "vain luku"]
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : piilotettu toistaiseksi */}

Riita kärjistyy, spämmiä, ilmoitus, jonka haluat pitää näkyvissä? Komennolla `/lock` lukitset Discord-kanavan: jäsenet voivat yhä lukea sitä mutta eivät kirjoittaa. Se avautuu komennolla `/unlock` tai itsestään valitsemasi ajan jälkeen.

<InBrief>

- <BotIcon name="Locking" />**Mihin sitä käytetään:** estämään jäseniä kirjoittamasta kanavalle tai kategoriaan, kunnes tilanne rauhoittuu.
- <BotIcon name="Time" />**Oletuksena:** kanava pysyy lukittuna komentoon `/unlock` asti, ellet anna kestoa.
- <BotIcon name="SupportsCommand" />**Komennot:** `/lock` ja `/unlock`

</InBrief>

## <BotIcon name="Locking" />Kanavan lukitseminen {#lock}

<Command name="/lock [#channel] [duration] [reason] [--silent]" />

RaidProtect poistaa `@everyone`-roolilta oikeuden lähettää viestejä kanavalla ja sen ketjuissa.

- **`[#channel]`:** kanavan maininta tai [tunnus](../guides/id.mdx). Ilman kanavaa lukitsemme sen kanavan, jolla komennon annat.
- **`[duration]`:** kanava [avautuu itsestään](#lock-duration) tämän ajan jälkeen.
- **`[reason]`:** miksi kanava on lukittu (*chatin siivous*, *tärkeä ilmoitus*…).
- **`--silent`:** kanavalla ei ilmoiteta mitään, vain sinä saat vahvistuksen.

Komento hyväksyy tekstikanavat, ilmoituskanavat, äänikanavat, foorumit, mediakanavat, stage-kanavat ja kategoriat, mutta ei ketjuja. Saman kanavan voi lukita vain kerran 10 minuutissa.

:::warning
`/lock` vaikuttaa vain `@everyone`-rooliin. Jos roolilla, joka kaikilla on, on nimenomainen oikeus kirjoittaa tälle kanavalle, sen jäsenet voivat yhä keskustella: poista siltä tämä oikeus.

Tiimisi rooleille tämä oikeus on päinvastoin hyödyllinen: tiimi säilyttää puheoikeuden `/lock`-komennon aikana. [Tarkistus](./audit.md) ei enää ilmoita sitä tarpeettomaksi.
:::

### Tilapäinen lukitus {#lock-duration}

Lisää `[duration]`, esimerkiksi `15m`, `1h` tai `2d`, ja RaidProtect **avaa kanavan automaattisesti**. Sinun ei tarvitse ajatella sitä. Kesto ei voi ylittää rangaistuksen enimmäiskestoa.

### Kategorian lukitseminen {#lock-category}

Anna kanavan sijaan kategoria: kaikki sen näkyvät kanavat (ketjuja lukuun ottamatta) lukitaan kerralla, ja `/unlock` kategorialle avaa ne yhdessä.

Kanava, johon ei jo voi kirjoittaa (säännöt, ilmoitukset), jätetään ennalleen sekä lukittaessa että avattaessa. Kun kategorian tilapäinen lukitus päättyy, yksi lokirivi nimeää kategorian ja avattujen kanavien määrän.

## <BotIcon name="Key" />Kanavan avaaminen {#unlock}

<Command name="/unlock [#channel] [reason] [--silent]" />

RaidProtect palauttaa `@everyone`-roolille viestien lähettämisen oikeudet sellaisina kuin ne olivat ennen lukitusta. Voit antaa `[reason]`-syyn (*keskustelu avattu uudelleen*, *ilmoitus päättynyt*…). Valinnalla `--silent` kanavalla ei ilmoiteta mitään.

`/lock` ja `/unlock` toimivat myös [etuliitteellä](../guides/prefix.md). Kanavan oikeuksien muuttamiseen RaidProtect tarvitsee oikeudet ”**Hallinnoi kanavia**” ja ”**Hallinnoi rooleja**”.

## <BotIcon name="Settings" />Lukon näyttäminen kanavan nimessä {#config}

Tällä asetuksella `/lock` nimeää kanavan uudelleen muotoon `🔒-kanavan-nimi` ja `/unlock` poistaa lukon. Jäsenesi näkevät kanavan tilan suoraan luettelosta. Se on **oletuksena pois käytöstä**.

1. Suorita [`/settings`-komento](../setup.md#settings).
2. Avaa ”**Työkalut**”-välilehti.
3. Napsauta ”**Ota käyttöön**” (tai ”**Poista käytöstä**”) kohdan ”**Kanavan lukitus**” vieressä.

<Settings start="home:utilities" />

Uudelleennimeäminen vaatii ”**Hallinnoi kanavia**” -oikeuden.

## Usein kysytyt kysymykset {#faq}

### Miten lukitsen kanavan Discordissa?

Kirjoita `/lock` lukittavalla kanavalla tai `/lock #kanava` toiselta kanavalta. Jäsenet eivät voi enää kirjoittaa sinne, ennen kuin annat `/unlock`. Tarvitset oikeuden ”**Hallinnoi viestejä**”.

### Miten lukitsen Discord-kanavan tilapäisesti?

Lisää komentoon kesto, esimerkiksi `/lock #yleinen 1h`. RaidProtect avaa kanavan itse lopuksi.

### Voiko lukita muunkin kanavan kuin sen, jolla on?

Kyllä, anna kanava ensimmäisenä argumenttina: `/lock #yleinen 30m Raidi käynnissä`.

### Miten lukitsen useita kanavia kerralla?

Laita ne kategoriaan ja lukitse kategoria komennolla `/lock`: kaikki sen näkyvät kanavat lukitaan kerralla. Jos haluat hiljentää koko palvelimen hyökkäyksen aikana, nosta [DISCON](./discon.md) mieluummin tasolle 1.

### Miksi jotkut jäsenet voivat yhä kirjoittaa lukittuun kanavaan?

Lukitus poistaa puheoikeuden vain `@everyone`-roolilta. Rooli, jolla on nimenomainen oikeus kirjoittaa tälle kanavalle, säilyttää sen.

### Miten lisään lukon lukittujen kanavien nimiin?

Ota `/settings`-komennon Työkalut-välilehdellä käyttöön ”Kanavan lukitus”. Asetus on oletuksena pois käytöstä.
