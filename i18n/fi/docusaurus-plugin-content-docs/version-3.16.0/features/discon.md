---
title: DISCON
description: "RaidProtectin DISCON säätää Discord-palvelimesi vaaratason yhdellä napsautuksella: viisi tasoa, jotka tiukentavat suojauksia raidin aikana."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

**DISCON** on palvelimesi vaaratasosi, DEFCONin mallin mukaan. [Raidin](/fi/learn/discord-raid) aikana tiimisi ei enää tarvitse avata `/settings`-komentoa vaihtaakseen Discordin vahvistuksen, ottaakseen captchan käyttöön ja sulkeakseen yksityisviestit yksi kerrallaan: yksi napsautus DISCON-paneelissa, ja otamme kerralla käyttöön kaikki valitun tason suojaukset. Toinen napsautus, ja perumme sen, minkä olimme ottaneet käyttöön.

## ❓ Miten se toimii? {#working}

- **Viisi tasoa**: tasosta 5 (rauhallista) tasoon 1 (katastrofi). Mitä matalampi taso, sitä tiukempi suojaus.
- **Paneeli tiimille**: henkilökunnalle varattuun kanavaan julkaistu viesti, jossa on yksi painike kutakin tasoa kohti. Yksi napsautus riittää tason vaihtamiseen.
- **Palvelimellesi lasketut vaikutukset**: tason vaikutus riippuu määrityksestäsi (onko captcha määritetty, yhteisötila, Auto RaidModen toiminto). Määrityksessä ja paneelissa näkyvä tasojen asteikko kuvaa tarkasti, mitä palvelimellasi tapahtuu.
- **Siisti paluu**: tasoa laskettaessa perumme vain sen, minkä DISCON itse otti käyttöön. Käsin käyttöön ottamasi captcha, yksityisviestien lukitus tai RaidMode jäävät paikalleen.
- **Käsin tehtävä muutos**: taso ei koskaan vaihdu itsestään, tiimisi päättää.

## 🚦 Viisi tasoa {#levels}

| Taso | Nimi | Mitä otamme käyttöön |
|---|---|---|
| 🔵 **DISCON 5** | Kaikki hyvin | Discordin keskitason vahvistus, ei muuta. Tämä on oletustaso. |
| 🟢 **DISCON 4** | Valppaus | [Captcha](./captcha.md) käyttöön, jos se on määritetty (kanava ja rooli). Ilman captchaa Discordin vahvistus nostetaan korkeaksi. |
| 🟡 **DISCON 3** | Hälytys | Discordin korkein vahvistus, captcha käyttöön, jos se on määritetty, [yksityisviestien lukitus](./dm-lock.mdx). Captcha koskee **kaikkia** saapujia. |
| 🔴 **DISCON 2** | Kriittinen | Kaikki tason 3 toimet sekä **jäädytetty captcha**: kukaan ei pääse sisään. Ilman captchaa otamme sen sijaan käyttöön [RaidModen](./raid-mode.md). |
| ⚪ **DISCON 1** | Katastrofi | Kaikki tason 2 toimet sekä **lukitus**: @everyone ei voi enää kirjoittaa, reagoida, puhua äänikanavalla eikä käyttää komentoja. |

### Discordin vahvistus {#verification}

Jokainen taso asettaa palvelimesi Discord-vahvistustason: keskitaso tasoilla 5 ja 4 (tasolla 4 korkea, jos captchaa ei ole määritetty), korkein tasosta 3 tasoon 1.

### Captcha sisäänpääsyssä ja jäädytetty captcha {#captcha}

- **Taso 4**: otamme captchan käyttöön, jos se on määritetty, vaikka olisit poistanut sen käytöstä, koskematta sen kanavaan tai rooliin. Se noudattaa silloin [laukaisun](./captcha.md#trigger) asetustasi: **Automaattinen**-tilassa se ei vielä koske ketään raidin ulkopuolella.
- **Taso 3**: captcha koskee kaikkia saapujia laukaisusta riippumatta (katso [etusija laukaisimiin nähden](#priority)).
- **Tasot 2 ja 1**: otamme captchan käyttöön ja **jäädytämme** sen. Saapujat saavat vahvistusroolin ja odottavat oven takana: he eivät voi ratkaista tehtävää niin kauan kuin taso on voimassa. Kun taso on laskettu, he suorittavat captchan normaalisti ilman, että heidän tarvitsee liittyä uudelleen. Tasoa laskettaessa palautamme captchan siihen tilaan, jossa se oli ennen.

### Yksityisviestien lukitus {#dm-lock}

Tasosta 3 alkaen otamme käyttöön [yksityisviestien lukituksen](./dm-lock.mdx): huijaukset kulkevat yksityisviestien kautta, kun palvelinta suljetaan. Se vaatii [yhteisötilan](../guides/community.md) ja RaidProtectille oikeuden ”**Hallinnoi palvelinta**”. Ilman näitä edellytyksiä taso otetaan silti käyttöön, ja varoitus kertoo, ettei yksityisviestien estoa voitu ottaa käyttöön.

### Tason 1 lukitus {#lockdown}

Tasolla 1 poistamme **@everyone**-roolilta ilmaisuoikeudet: viestien lähettäminen (myös ketjuissa), reaktioiden lisääminen, ketjujen luominen, ääniviestien lähettäminen, tiedostojen liittäminen, puhuminen äänikanavalla ja sovelluskomentojen käyttö. Ne palautetaan täsmälleen ennalleen tasoa laskettaessa.

## 🧩 Tasojen 2 ja 1 edellytykset {#requirements}

Jotta tasot 2 ja 1 todella pidättelevät saapujia sisäänkäynnillä, toisen näistä kahdesta ehdosta on täytyttävä:

- **Määritetty captcha** (vahvistuskanava ja -rooli): tämä on suositeltu ratkaisu. Jäädytetty captcha pidättelee kaikkia ja päästää sitten oikeat jäsenet sisään, kun tilanne on rauhoittunut. [Määritä captcha](./captcha.md#config).
- **Muuten Auto RaidModen toiminto ”Poista saapuvat”**: ilman captchaa otamme käyttöön RaidModen, ja sen toiminto ratkaisee saapujien kohtalon. Toiminnolla ”**Estä kutsut**” (oletusasetus) DISCONin avaama RaidMode ei poista ketään. Määritä se [Auto RaidModen määrityksessä](./raid-mode.md#config).

Tason 1 lukitus vaatii myös, että RaidProtect voi muokata @everyone-roolia (oikeus ”**Hallinnoi rooleja**”). Jos se ei onnistu, varoitus ilmoittaa siitä.

## 🔓 Mitä taso 1 ei lukitse {#lockdown-leaks}

Lukitus koskee vain **@everyone**-roolia. Jäsen säilyttää siis puheoikeutensa, jos jokin muu lähde antaa sen:

- **Ilman moderaattoria saatu rooli**, jolla itsellään on nämä oikeudet: Discordin perehdytyksen kysymysten roolit, RaidProtectin [automaattiset roolit](./onboarding.md#autorole).
- **Kanavan lupa**, joka on asetettu jollekin näistä rooleista.
- **Kanavalle asetettu @everyone-lupa** (esimerkiksi ”Lähetä viestejä” sallittu kanavalla `#yleinen`).

DISCON-määritys luettelee nämä pääsyt oranssissa laatikossa. Voit estää ne poistamalla nämä oikeudet kyseisiltä rooleilta ja jättämällä ne @everyone-roolille palvelimen tasolla: palvelimen oikeus riittää, ja kanavan lupa muuttuu tarpeettomaksi.

:::tip
Tiimisi roolit voivat pitää omat kanavaluvat: niiden ansiosta he voivat jatkaa moderointia lukituksen aikana.
:::

## ⚖️ Etusija automaattisiin laukaisimiin nähden {#priority}

[Captchalla](./captcha.md#trigger) on laukaisuasetus (Automaattinen, Älykäs, Aina). **Tasosta 3** alkaen DISCON menee tämän asetuksen edelle: captcha koskee **kaikkia** saapujia ilman tapauskohtaista arviointia. DISCON on tiimisi päätös, eikä automaattinen laukaisin kiistä sitä.

Tätä varten captchan on oltava [määritetty](./captcha.md#config) kanavineen ja rooleineen. Jos se on vain poistettu käytöstä, otamme sen käyttöön hälytyksen ajaksi. Jos sitä ei ole koskaan määritetty, DISCON ei voi pakottaa sitä: Discordin vahvistusta tiukennetaan, ja tasoilla 2 ja 1 [RaidMode](./raid-mode.md) ottaa vastuun.

## 🛠️ DISCONin määritys {#config}

1. Suorita [komento `/settings`](../setup.md#settings).
2. Avaa ”**Suojaus**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**DISCON**” vieressä.
4. Valitse paneelin kanava (teksti- tai äänikanava) valitsimesta tai napsauta ”**Luo paneelin kanava**”.
5. Valinnaisesti ([Premium](/fi/premium)) valitse tilan äänikanava tai napsauta ”**Luo tilakanava**”.

Määrityksen alla näet nykyisen tason, viisi tasopainiketta ja **tasojen asteikon**, joka kuvaa, mitä kukin taso tekee palvelimellasi.

<Settings start="discon" />

### Paneelin kanava {#panel-channel}

Paneelin painikkeet eivät vaadi mitään oikeuksia: **kanavan pääsy toimii tarkistuksena**. Valitse siis tiimillesi varattu kanava.

- Koko palvelimelle näkyvä kanava hylätään: kuka tahansa jäsen voisi vaihtaa siellä tasoa.
- Äänikanavakin käy: paneeli julkaistaan silloin sen sisäänrakennettuun tekstikanavaan.
- ”**Luo paneelin kanava**” luo kanavan `#discon`, joka on näkymätön @everyone-roolille. Avaa se sen jälkeen tiimisi rooleille.

### Tilan äänikanava <span className="badge-premium">Premium</span> {#voice}

Äänikanava, jonka nimi näyttää nykyisen tason ja jonka näkee yhdellä silmäyksellä kanavaluettelosta: `🔵 DISCON 5`, `🟢 DISCON 4`, `🟡 DISCON 3`, `🔴 DISCON 2`, `⚪ DISCON 1`. Kukaan ei voi yhdistää siihen. ”**Luo tilakanava**” luo sen paneelin kanavan viereen samoilla oikeuksilla.

:::info
Discord rajoittaa kanavan nimeämisen uudelleen noin 2 kertaan 10 minuutissa. Jos vaihdat tasoa nopeammin, äänikanavan nimi voi jäädä jälkeen: paneeli on ensisijainen lähde.
:::

## 📟 DISCON-paneeli {#panel}

Paneeli on valittuun kanavaan julkaistu viesti. Se näyttää nykyisen tason, viiden tason selitteen vaikutuksineen palvelimellasi ja viisi tasopainiketta. Sen väri seuraa nykyistä tasoa.

Vaihda tasoa napsauttamalla vastaavaa painiketta. Jos taso voidaan ottaa käyttöön vain osittain (captchaa ei ole määritetty, yhteisötila puuttuu, oikeus puuttuu), tilapäinen varoitus ilmoittaa siitä.

DISCON-paneeli on myös [`/display staff`-komennon varattu paikka](./display.mdx#staff): voit lisätä siihen lohkoja komennolla `/display staff`, mutta sen kanava määritetään vain DISCON-määrityksestä.

## 📑 DISCONin lokit {#logs}

Jokainen tason vaihto kirjataan [palvelinlokeihisi](./moderation.mdx#logs) sen tehneen jäsenen kanssa:

- ”**Vaaratasoa** korotettiin tasosta 5 tasoon 3, tekijä @Moderaattori.”
- ”**Vaaratasoa** laskettiin tasosta 3 tasoon 5, tekijä @Moderaattori.”

## Usein kysytyt kysymykset {#faq}

### Kuka voi vaihtaa DISCON-tasoa?

Kuka tahansa, joka näkee paneelin kanavan. Painikkeet eivät tarkista mitään oikeuksia: suodattimena toimii tiimille varattu kanava. Ylläpitäjät voivat vaihtaa tasoa myös komennolla `/settings`.

### Vaihtuuko DISCON-taso automaattisesti raidin aikana?

Ei. DISCONia ohjaa aina tiimisi. [Auto RaidMode](./raid-mode.md) on edelleen automaattinen suojaus saapujien aaltoja vastaan.

### Mitä tapahtuu, kun palataan tasolle 5?

Palautamme keskitason vahvistuksen ja perumme sen, minkä DISCON oli ottanut käyttöön: captchan, captchan tilan, yksityisviestien lukituksen, RaidModen ja lukituksen. Se, minkä olit itse ottanut käyttöön ennen tason nostamista, jää paikalleen.

### Toimiiko taso 2 ilman captchaa?

Kyllä, mutta se ottaa silloin käyttöön RaidModen, joka poistaa saapujat vain, jos Auto RaidModen toiminto on ”Poista saapuvat”. Jotta taso 2 pidättelisi kaikkia, määritä captcha.

### Miksi jotkut jäsenet voivat yhä kirjoittaa tasolla 1?

Lukitus poistaa puheoikeuden vain @everyone-roolilta. Saapujan rooli tai kanavan lupa, joka antaa kirjoitusoikeuden, antaa sen silti. DISCON-määritys luettelee nämä pääsyt, jotta voit poistaa ne.

### Onko tilan äänikanava pakollinen?

Ei, se on valinnainen ja varattu Premiumille. Paneeli riittää tason ohjaamiseen ja näyttämiseen.
