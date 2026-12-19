---
title: Perehdytysprosessi ja captcha
description: "Määritä Discordin perehdytysprosessi niin, että RaidProtectin captcha toimii: tee vahvistuskanavasta näkyvä uusille jäsenille."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Jos `#vahvistus`-kanava ei ole oletuksena uusien jäsenten nähtävissä, he eivät pääse [captchan](../features/captcha.md) läpi ja jäävät jumiin. Tämä opas koskee **Discordin perehdytystä** (Palvelimen asetukset > Perehdytys). RaidProtectin tervetuloviestistä ja automaattisista rooleista kerrotaan sivulla [Saapuvat ja tervetulo](../features/onboarding.md).

Useimmissa tapauksissa RaidProtect korjaa ongelman puolestasi: aloita vaiheesta 1.

## 1️⃣ Anna RaidProtectin korjata {#auto-fix}

1. Suorita [`/settings`-komento](../setup.md#settings).
2. Avaa ”**Saapuvat**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**Captcha**” vieressä.
4. Jos kehys ilmoittaa, että vahvistuskanava **ei ole oletuksena näkyvä**, napsauta:
   - ”**Siirrä kategoriaan** _kategoria_” siirtääksesi kanavan kategoriaan, jonka uudet jäsenet jo näkevät;
   - tai ”**Luo uusi kategoria**”, jolloin luomme ”Tervetuloa”-kategorian ja lisäämme sen oletuskanaviin.

Kanavan oikeudet säilyvät siirrossa.

<Settings start="captcha" />

:::tip
Sama näkymä ilmoittaa myös `@Vahvistamaton`-roolin **vuodoista**: Discordin perehdytyksen antamat roolit, jotka ohittavat vahvistuksen, ja kanavat, jotka ovat yhä vahvistuksessa olevien jäsenten nähtävissä. ”**Korjaa**”-painike sulkee kyseiset kanavat. Katso [Captcha-näkymän hälytykset](../features/captcha.md#alerts).
:::

## 2️⃣ Tarkista kanavan oikeudet {#permissions}

RaidProtect asettaa itse `#vahvistus`-kanavan ja `@Vahvistamaton`-roolin oikeudet. Jos olet muuttanut niitä, tarkista ne:

1. Avaa `#vahvistus`-kanavan asetukset (napsauta hiiren kakkospainikkeella > **Muokkaa kanavaa**).
2. **Oikeudet**-välilehdellä:
   - Varmista, että `@everyone` **ei ole** oikeutta nähdä kanavaa.
   - Tarkista, että `@Vahvistamaton`-roolilla **on** oikeus **Näytä kanava** ja **Lue viestihistoriaa**.
   - `@Vahvistamaton` **ei saa** voida lähettää viestejä: vahvistus tehdään ”**Vahvista**”-painikkeella.

## 3️⃣ Tarkista tervetulokategoria {#default-category}

Jos haluat korjata asian käsin:

1. Siirry kohtaan **Palvelimen asetukset** > **Perehdytys**.
2. **Oletuskanavat**-osiossa varmista, että kategoria, jossa `#vahvistus` on, on merkitty uusille jäsenille näkyväksi.
3. Tarvittaessa siirrä `#vahvistus` merkittyyn kategoriaan.
4. Tallenna muutokset.

![Kuvakaappaus tervetulokategorian tarkistuksesta](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## 4️⃣ Päivitä asetukset RaidProtectissa {#refresh-config}

1. Suorita [`/settings`-komento](../setup.md#settings).
2. Avaa ”**Saapuvat**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**Captcha**” vieressä.
4. Jos kehys näkyy yhä, napsauta ”**Päivitä**” käynnistääksesi tarkistuksen uudelleen. Kun kehys katoaa, captcha toimii oikein.

## 5️⃣ Testaa testitilillä {#test-account}

Varmistaaksesi, että kaikki on asetettu oikein:

1. Liity palvelimelle toisella Discord-tilillä.
2. Tarkista, että `#vahvistus`-kanava näkyy saapuessa.
3. Napsauta ”**Vahvista**” ja ratkaise palapeli.
4. Vahvistuksen jälkeen tilillä pitäisi olla pääsy muihin kanaviin.

## 🛠️ Yleiset ongelmat ja ratkaisut {#common-issues}

| Ongelma | Ratkaisu |
|---------|----------|
| 🔴 `#vahvistus`-kanava pysyy näkymättömänä | Napsauta Captcha-näkymässä ”**Siirrä kategoriaan** _kategoria_” tai siirrä kanava Discordin perehdytyksen **merkittyyn kategoriaan**. |
| 🚫 `@Vahvistamaton`-rooli ei voi kirjoittaa | Normaalia: jäsen napsauttaa ”**Vahvista**”. |
| 🔓 Vahvistamaton jäsen näkee muita kanavia | Napsauta Captcha-näkymän vuotokehyksessä ”**Korjaa**” ja poista roolit, joita Discordin perehdytys antaa saapuessa. |
| ❌ Captcha ei toimi muutoksen jälkeen | Napsauta Captcha-näkymässä ”**Päivitä**” (`/settings`-komennon ”**Saapuvat**”-välilehti). |

---

✅ Näitä vaiheita noudattamalla vahvistusjärjestelmäsi on täysin toimintakunnossa: jäsenet otetaan turvallisesti vastaan ja botit sekä raidit estetään tehokkaasti.
