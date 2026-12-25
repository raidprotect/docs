---
title: "Discordin perehdytys ja captcha: näin ne toimivat yhdessä"
sidebar_label: Perehdytysprosessi ja captcha
description: "Näkyykö vahvistuskanava uusille jäsenille? Määritä Discordin perehdytysprosessi niin, että he pääsevät läpäisemään captchan."
keywords: ["Discordin onboarding", "aloituskysymykset", "oletuskanavat", "tervetulonäyttö"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Discordin **perehdytys** määrää, mitkä kanavat uudet jäsenet näkevät. Jos `#vahvistus` ei kuulu niihin, he eivät löydä [captchaa](../features/captcha.md) ja jäävät jumiin sisäänkäynnille. Useimmissa tapauksissa RaidProtect korjaa ongelman puolestasi: aloita vaiheesta 1.

Perehdytys löytyy kohdasta **Palvelimen asetukset** > **Perehdytys**. RaidProtectin tervetuloviestistä ja automaattisista rooleista kerrotaan sivulla [Saapuvat ja tervetulo](../features/onboarding.md).

## <BotIcon name="Settings" />Vaihe 1: anna RaidProtectin korjata {#auto-fix}

1. Suorita [`/settings`-komento](../setup.md#settings).
2. Avaa ”**Saapuvat**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**Captcha**” vieressä.
4. Jos kehys ilmoittaa, että vahvistuskanava **ei ole oletuksena näkyvä**, napsauta:
   - ”**Siirrä kategoriaan** _kategoria_” siirtääksesi kanavan kategoriaan, jonka uudet jäsenet jo näkevät;
   - tai ”**Luo uusi kategoria**”, jolloin luomme ”Tervetuloa”-kategorian ja lisäämme sen oletuskanaviin.

Kanavan oikeudet säilyvät siirrossa.

<Settings start="captcha" />

Sama näkymä ilmoittaa myös `@Vahvistamaton`-roolin **vuodoista**: Discordin perehdytyksen antama rooli, joka ohittaa vahvistuksen, tai kanava, jonka vahvistuksessa olevat jäsenet yhä näkevät. ”**Korjaa**”-painike sulkee kyseiset kanavat. Katso [Captcha-näkymän hälytykset](../features/captcha.md#alerts).

## <BotIcon name="Key" />Vaihe 2: tarkista kanavan oikeudet {#permissions}

RaidProtect asettaa itse `#vahvistus`-kanavan ja `@Vahvistamaton`-roolin oikeudet. Jos olet muuttanut niitä, tarkista ne:

1. Napsauta `#vahvistus`-kanavaa hiiren kakkospainikkeella ja valitse ”**Muokkaa kanavaa**”.
2. Avaa ”**Oikeudet**”-välilehti ja varmista, että:
   - `@everyone` **ei ole** oikeutta nähdä kanavaa;
   - `@Vahvistamaton`-roolilla **on** oikeudet **Näytä kanava** ja **Lue viestihistoriaa**;
   - `@Vahvistamaton` **ei voi** lähettää viestejä. Se on normaalia: vahvistus tehdään ”**Vahvista**”-painikkeella.

## <BotIcon name="ChannelText" />Vaihe 3: tarkista oletuskanavat {#default-category}

Jos haluat korjata asian käsin ilman vaihetta 1:

1. Avaa **Palvelimen asetukset** > **Perehdytys**.
2. **Oletuskanavat**-osiossa varmista, että kategoria, jossa `#vahvistus` on, on valittu.
3. Jos ei ole, valitse se tai siirrä `#vahvistus` valittuun kategoriaan.
4. Tallenna muutokset.

![Kuvakaappaus tervetulokategorian tarkistuksesta](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## <BotIcon name="Refresh" />Vaihe 4: käynnistä vahvistus uudelleen RaidProtectissa {#refresh-config}

<SettingsPath to={['Saapujat', 'Captcha']} />

Jos kehys näkyy yhä, napsauta ”**Päivitä**”. Kun kehys katoaa, captcha toimii oikein.

## <BotIcon name="User" />Vaihe 5: testaa toisella tilillä {#test-account}

1. Liity palvelimelle toisella Discord-tilillä.
2. Tarkista, että `#vahvistus`-kanava näkyy saapuessa.
3. Napsauta ”**Vahvista**” ja ratkaise palapeli.
4. Tarkista, että tilillä on nyt pääsy muihin kanaviin.

## <BotIcon name="Warning" />Yleiset ongelmat ja ratkaisut {#common-issues}

| Ongelma | Ratkaisu |
|---------|----------|
| `#vahvistus`-kanava pysyy näkymättömänä | Napsauta Captcha-näkymässä ”**Siirrä kategoriaan** _kategoria_” tai siirrä kanava Discordin perehdytyksen **valittuun kategoriaan**. |
| `@Vahvistamaton`-rooli ei voi kirjoittaa | Normaalia: jäsen napsauttaa ”**Vahvista**”. |
| Vahvistamaton jäsen näkee muita kanavia | Napsauta Captcha-näkymän vuotokehyksessä ”**Korjaa**” ja poista roolit, joita Discordin perehdytys antaa saapuessa. |
| Captcha ei toimi muutoksen jälkeen | Napsauta Captcha-näkymässä ”**Päivitä**”. |

Muissa captcha-ongelmissa katso [toimintahäiriöt](./malfunctions.md#captcha).
