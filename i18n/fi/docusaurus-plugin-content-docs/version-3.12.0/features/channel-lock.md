---
title: Kanavien lukitus
description: "RaidProtectin /lock-komento lukitsee kanavan hetkessä viestien lähettämisen estämiseksi, joko tilapäisesti tai kunnes lukitus puretaan."
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : piilotettu toistaiseksi */}

Joskus kanava täytyy lukita tilapäisesti, jotta käyttäjät eivät voi lähettää siihen viestejä. Lukituskomennolla se käy lasten leikkinä!

## 🔒 Kanavan lukitseminen {#lock}

Käytä komentoa: ```/lock [#channel] [duration] [reason] [--silent]```

Komento poistaa **@everyone**-roolilta viestien lähettämisen ja viestien lähettämisen ketjuissa -oikeudet kohdekanavalla, jolloin kukaan käyttäjä ei voi kirjoittaa sinne.

- Korvaa `[#channel]` lukittavan kanavan maininnalla tai [tunnuksella](../guides/id.mdx). Ilman kanavaa lukitsemme sen kanavan, jolla annat komennon. Tekstikanavat, ilmoituskanavat, äänikanavat, foorumit, mediakanavat, Stage-kanavat ja kategoriat kelpaavat. Ketjut eivät kelpaa.
- Korvaa `[reason]` kertoaksesi, miksi kanava on lukittu (esim. *chatin siivous*, *tärkeä tiedote* jne.).
- Lisää `--silent`, jos et halua ilmoittaa mitään kanavalla: vain sinä saat vahvistuksen.

:::info
Saman kanavan voi lukita vain kerran 10 minuutissa.
:::

### Kategorian lukitseminen {#lock-category}

Kategorian lukitseminen lukitsee kerralla myös kaikki sen näkyvät kanavat (ketjuja lukuun ottamatta), ja `/unlock` kategoriaan purkaa niiden lukituksen yhdessä. Kanava, johon kirjoittaminen on jo estetty (säännöt, ilmoitukset), jätetään ennalleen sekä lukittaessa että lukitusta purettaessa. Kun kategorian tilapäinen lukitus päättyy, yksi lokirivi nimeää kategorian ja kertoo, kuinka monen kanavan lukitus purettiin.

### Tilapäinen lukitus {#lock-duration}

`[duration]`-parametrilla **kanavan lukitus puretaan automaattisesti** annetun ajan kuluttua (esim. `15m`, `1h`, `2d`). Hyödyllinen nopeaan rauhoittamiseen, kun ei tarvitse muistaa avata kanavaa käsin. Kesto rajataan rangaistuksen enimmäiskestoon.

## 🔓 Kanavan lukituksen purkaminen {#unlock}

Käytä komentoa: ```/unlock [#channel] [reason] [--silent]```

Komento palauttaa **@everyone**-roolille viestien lähettämisen oikeudet sellaisina kuin ne olivat ennen lukitusta, jolloin käyttäjät voivat taas kirjoittaa kanavalle. Korvaa `[reason]` kertoaksesi, miksi lukitus puretaan (esim. *keskustelu avattu uudelleen*, *tiedote päättynyt* jne.). Valinnalla `--silent` kanavalla ei ilmoiteta mitään.

:::warning
Jotta lukitus toimii oikein, millään kaikille avoimella roolilla ei saa olla nimenomaista oikeutta kirjoittaa tälle kanavalle. Muuten näiden roolien jäsenet voivat edelleen keskustella. Tiimisi rooleille asetetut sallinnat sen sijaan ovat hyödyllisiä: ne antavat tiimille puheoikeuden `/lock`-komennon aikana, eikä [auditointi](./audit.md) enää ilmoita niitä tarpeettomiksi.
:::
:::info
`lock`- ja `unlock`-komentoja voi [käyttää etuliitteellä](../guides/prefix.md). Ne vaativat ”**Hallinnoi viestejä**” -oikeuden. RaidProtect tarvitsee ”**Hallinnoi kanavia**”- ja ”**Hallinnoi rooleja**” -oikeudet muokatakseen kanavan oikeuksia.
:::

## ✏️ Riippulukon asetukset {#config}

Voit valita, nimetäänkö lukitut kanavat uudelleen riippulukolla: `/lock` nimeää kanavan silloin `🔒-kanavan-nimi`, ja `/unlock` poistaa etuliitteen. Näin kanavan tila näkyy suoraan kanavaluettelossa. Tämä asetus on **oletuksena pois käytöstä**.

Riippulukon käyttöönotto tai käytöstä poisto:
1. Suorita [`/settings`-komento](../setup.md#settings).
2. Avaa ”**Työkalut**”-välilehti.
3. Napsauta ”**Ota käyttöön**” (tai ”**Poista käytöstä**”) kohdan ”**Kanavan lukitus**” vieressä. Painike toimii kytkimenä, yksi napsautus riittää.

<Settings start="home:utilities" />

:::info
Uudelleennimeäminen vaatii ”**Hallinnoi kanavia**” -oikeuden.
:::

## Usein kysytyt kysymykset {#faq}

### Voiko lukita muunkin kanavan kuin sen, jolla on?

Kyllä, anna kanava ensimmäisenä argumenttina: `/lock #yleinen 30m Raidi käynnissä`.

### Miksi jotkin jäsenet voivat yhä kirjoittaa lukittuun kanavaan?

Lukitus poistaa puheoikeuden vain @everyone-roolilta. Rooli, jolla on nimenomainen oikeus kirjoittaa tälle kanavalle, säilyttää sen.

### Miten lukittujen kanavien nimeen lisätään riippulukko?

Ota `/settings`-komennon Työkalut-välilehdellä käyttöön ”Kanavan lukitus”. Asetus on oletuksena pois käytöstä.
