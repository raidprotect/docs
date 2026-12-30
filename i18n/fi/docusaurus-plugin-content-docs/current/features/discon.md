---
title: "DISCON: Discord-palvelimesi hälytystaso"
heading: "DISCON: palvelimesi hälytystaso"
sidebar_label: DISCON
description: "Säädä Discord-palvelimesi vaaratasoa yhdellä napsautuksella: DISCONissa on 5 tasoa, jotka kiristävät suojauksia raidin aikana ja purkavat ne sen jälkeen."
keywords: ["hälytystaso", "hätätilanne", "palvelimeen hyökätään", "paniikkitila", "vaara", "DEFCON"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

[Raidin](/learn/discord-raid) aikana tiimilläsi ei ole aikaa avata `/settings`-komentoa ja vaihtaa Discordin vahvistusta, ottaa captchaa käyttöön ja sulkea yksityisviestejä yksi kerrallaan. **DISCON** on Discord-palvelimesi vaaratasi DEFCONin mallin mukaan: yksi napsautus paneelista, ja RaidProtect ottaa kerralla käyttöön valitun tason kaikki suojaukset. Toinen napsautus laskee tasoa, ja se purkaa sen, minkä se oli ottanut käyttöön.

<InBrief>

- <BotIcon name="Alert" />**Mihin tämä on:** kiristää kaikki palvelimen suojaukset yhdellä napsautuksella ja palata sitten normaaliin.
- <BotIcon name="Time" />**Oletus:** palvelin on tasolla 5, ”Kaikki hyvin”.
- <BotIcon name="Settings" />**Mistä säädetään:** <SettingsPath to={['Suojaus', 'DISCON']} />

</InBrief>

## <BotIcon name="Activity" />Miten se toimii? {#working}

- **Viisi tasoa**: tasosta 5 (rauhallista) tasoon 1 (katastrofi). Mitä matalampi taso, sitä tiukempi suojaus.
- **Paneeli tiimille**: viesti vain henkilökunnalle varatulla kanavalla, jossa on yksi painike per taso. Napsautus vaihtaa tasoa.
- **Palvelimellesi lasketut vaikutukset**: tason vaikutus riippuu määrityksestäsi (onko captcha määritetty, yhteisötila, Auto RaidModen toiminto). Määrityksessä ja paneelissa näkyvä tasojen asteikko kuvaa tarkasti, mitä palvelimellasi tapahtuu.
- **Paluu aiempaan tilaan**: tasoa laskettaessa poistamme käytöstä vain sen, minkä DISCON itse otti käyttöön. Käsin käyttöön ottamasi captcha, yksityisviestien lukitus tai RaidMode jäävät paikalleen.
- **Vaihto on aina käsin**: taso ei muutu koskaan itsestään, tiimisi päättää.

## <BotIcon name="Alert" />Viisi tasoa {#levels}

| Taso | Nimi | Mitä otamme käyttöön |
|---|---|---|
| 🔵 **DISCON 5** | Kaikki hyvin | Discordin keskitason vahvistus, ei muuta. Tämä on oletustaso. |
| 🟢 **DISCON 4** | Valppaus | [Captcha](./captcha.md) käyttöön, jos se on määritetty (kanava ja rooli). Ilman captchaa Discordin vahvistus nostetaan korkeaksi. |
| 🟡 **DISCON 3** | Hälytys | Discordin korkein vahvistus, captcha käyttöön, jos se on määritetty, [yksityisviestien lukitus](./dm-lock.mdx). Captcha koskee **kaikkia** saapujia. |
| 🔴 **DISCON 2** | Kriittinen | Kaikki tason 3 toimet sekä **jäädytetty captcha**: kukaan ei pääse sisään. Ilman captchaa otamme sen sijaan käyttöön [RaidModen](./raid-mode.md). |
| ⚪ **DISCON 1** | Katastrofi | Kaikki tason 2 toimet sekä **lukitus**: `@everyone` ei voi enää kirjoittaa, reagoida, puhua äänikanavalla eikä käyttää komentoja. |

### Discordin vahvistus {#verification}

Jokainen taso asettaa palvelimesi Discord-vahvistustason: keskitaso tasoilla 5 ja 4 (tasolla 4 korkea, jos captchaa ei ole määritetty), korkein tasosta 3 tasoon 1.

### Captcha sisäänpääsyssä ja jäädytetty captcha {#captcha}

- **Taso 4**: otamme captchan käyttöön, jos se on määritetty, vaikka olisit poistanut sen käytöstä, koskematta sen kanavaan tai rooliin. Se noudattaa silloin [laukaisun](./captcha.md#trigger) asetustasi: **Automaattinen**-tilassa se ei vielä koske ketään raidin ulkopuolella.
- **Taso 3**: captcha koskee kaikkia saapujia laukaisusta riippumatta (katso [etusija laukaisimiin nähden](#priority)).
- **Tasot 2 ja 1**: otamme captchan käyttöön ja **jäädytämme** sen. Saapuvat saavat vahvistusroolin ja odottavat: he eivät voi ratkaista tehtävää, kun palvelin on tasolla 2 tai 1. Kun hälytys puretaan, he suorittavat captchan normaalisti ilman, että heidän tarvitsee liittyä uudelleen. Tasoa laskettaessa palautamme captchan siihen tilaan, jossa se oli aiemmin.

### Yksityisviestien lukitus {#dm-lock}

Tasosta 3 alkaen otamme käyttöön [yksityisviestien lukituksen](./dm-lock.mdx): huijaukset kulkevat yksityisviestien kautta, kun palvelinta suljetaan. Se vaatii [yhteisötilan](../guides/community.md) ja RaidProtectille oikeuden ”**Hallinnoi palvelinta**”. Ilman näitä edellytyksiä taso otetaan silti käyttöön, ja varoitus kertoo, ettei yksityisviestien estoa voitu ottaa käyttöön.

### Tason 1 lukitus {#lockdown}

Tasolla 1 poistamme `@everyone`-roolilta ilmaisuoikeudet: viestien lähettäminen (myös ketjuissa), reaktioiden lisääminen, ketjujen luominen, ääniviestien lähettäminen, tiedostojen liittäminen, puhuminen äänikanavalla ja sovelluskomentojen käyttö. Ne palautetaan täsmälleen ennalleen tasoa laskettaessa.

## <BotIcon name="Captcha" />Tasojen 2 ja 1 edellytykset {#requirements}

Jotta tasot 2 ja 1 todella pidättelevät saapujia sisäänkäynnillä, toisen näistä kahdesta ehdosta on täytyttävä:

- **Määritetty captcha** (vahvistuskanava ja -rooli): tämä on suositeltu ratkaisu. Jäädytetty captcha pidättelee kaikkia ja päästää sitten oikeat jäsenet sisään, kun tilanne on rauhoittunut. [Määritä captcha](./captcha.md#config).
- **Muussa tapauksessa Auto RaidModen toiminto ”Poista saapuvat”** <PremiumTag />: ilman captchaa otamme käyttöön RaidModen, ja sen toiminto ratkaisee saapuvien kohtalon. Toiminnolla ”**Estä kutsut**” (oletusasetus) DISCONin avaama RaidMode ei poista ketään. Aseta se [Auto RaidModen asetuksissa](./raid-mode.md#config).

Tason 1 lukitus vaatii myös, että RaidProtect voi muokata `@everyone`-roolia (oikeus ”**Hallinnoi rooleja**”). Jos se ei onnistu, varoitus ilmoittaa siitä.

## <BotIcon name="Locking" />Mitä taso 1 ei lukitse {#lockdown-leaks}

Lukitus koskee vain `@everyone`-roolia. Jäsen säilyttää siis puheoikeutensa, jos jokin muu lähde antaa sen:

- **Ilman moderaattoria saatu rooli**, jolla itsellään on nämä oikeudet: Discordin perehdytyksen kysymysten roolit, RaidProtectin [automaattiset roolit](./onboarding.md#autorole).
- **Kanavan lupa**, joka on asetettu jollekin näistä rooleista.
- **Kanavalle asetettu `@everyone`-lupa** (esimerkiksi ”Lähetä viestejä” sallittu kanavalla `#yleinen`).

DISCON-määritys luettelee nämä pääsyt oranssissa laatikossa. Voit estää ne poistamalla nämä oikeudet kyseisiltä rooleilta ja jättämällä ne `@everyone`-roolille palvelimen tasolla: palvelimen oikeus riittää, ja kanavan lupa muuttuu tarpeettomaksi.

:::tip
Tiimisi roolit voivat pitää omat kanavaluvat: niiden ansiosta he voivat jatkaa moderointia lukituksen aikana.
:::

## <BotIcon name="Filter" />Etusija automaattisiin laukaisimiin nähden {#priority}

[Captchalla](./captcha.md#trigger) on laukaisuasetus (Automaattinen, Älykäs, Jatkuva). **Tasosta 3** alkaen DISCON ohittaa tämän asetuksen: captcha koskee **kaikkia** saapujia ilman tapauskohtaista arviointia. DISCON on tiimisi päätös: se voittaa automaattisen laukaisimen.

Tätä varten captchan täytyy olla [määritetty](./captcha.md#config) kanavineen ja rooleineen. Jos se on vain poistettu käytöstä, otamme sen käyttöön hälytyksen ajaksi. Jos sitä ei ole koskaan määritetty, DISCON ei voi pakottaa sitä: Discordin vahvistusta kiristetään, ja tasoilla 2 ja 1 [RaidMode](./raid-mode.md) ottaa vastuun.

## <BotIcon name="Settings" />Määritä DISCON {#config}

1. Suorita [komento `/settings`](../setup.md#settings).
2. Avaa ”**Suojaus**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**DISCON**” vieressä.
4. Valitse paneelin kanava (teksti- tai äänikanava) valitsimesta tai napsauta ”**Luo paneelin kanava**”.
5. Valinnaisesti ([Premium](/premium)) valitse tilan äänikanava tai napsauta ”**Luo tilakanava**”.

Määrityksen alla näet nykyisen tason, viisi tasopainiketta ja **tasojen asteikon**, joka kuvaa, mitä kukin taso tekee palvelimellasi.

<Settings start="discon" />

### Paneelin kanava {#panel-channel}

Paneelin painikkeet eivät vaadi mitään oikeuksia: **kanavan pääsy toimii tarkistuksena**. Valitse siis tiimillesi varattu kanava.

- Koko palvelimelle näkyvä kanava hylätään: kuka tahansa jäsen voisi vaihtaa siellä tasoa.
- Äänikanavakin käy: paneeli julkaistaan silloin sen sisäänrakennettuun tekstikanavaan.
- ”**Luo paneelin kanava**” luo kanavan `#discon`, joka on näkymätön `@everyone`-roolille. Avaa se sen jälkeen tiimisi rooleille.

### Tilan äänikanava <span className="badge-premium">Premium</span> {#voice}

<PremiumCard only compact>

Äänikanava, jonka nimi näyttää nykyisen tason ja jonka näkee yhdellä silmäyksellä kanavaluettelosta: `🔵 DISCON 5`, `🟢 DISCON 4`, `🟡 DISCON 3`, `🔴 DISCON 2`, `⚪ DISCON 1`. Kukaan ei voi yhdistää siihen. ”**Luo tilakanava**” luo sen paneelin kanavan viereen samoilla oikeuksilla.

Discord rajoittaa kanavan nimeämistä uudelleen noin 2 kertaan 10 minuutissa. Jos vaihdat tasoa nopeammin, äänikanavan nimi voi myöhästyä: luota silloin paneeliin.

</PremiumCard>

## <BotIcon name="Display" />DISCON-paneeli {#panel}

Paneeli on valittuun kanavaan julkaistu viesti. Se näyttää nykyisen tason, viiden tason selitteen vaikutuksineen palvelimellasi ja viisi tasopainiketta. Sen väri seuraa nykyistä tasoa.

Vaihda tasoa napsauttamalla vastaavaa painiketta. Jos tasoa voidaan soveltaa vain osittain (captchaa ei ole määritetty, yhteisötila puuttuu, oikeus puuttuu), varoitus, joka näkyy vain sinulle, kertoo siitä.

DISCON-paneeli on myös [`/display staff`-komennon varattu paikka](./display.mdx#staff): voit lisätä siihen lohkoja komennolla `/display staff`, mutta sen kanava määritetään vain DISCON-määrityksestä.

## <BotIcon name="Logs" />DISCONin lokit {#logs}

Jokainen tason vaihto kirjataan [palvelinlokeihisi](./moderation.mdx#logs) sen tehneen jäsenen kanssa:

- ”**Vaaratasoa** korotettiin tasosta 5 tasoon 3, tekijä @Moderaattori.”
- ”**Vaaratasoa** laskettiin tasosta 3 tasoon 5, tekijä @Moderaattori.”

## Usein kysytyt kysymykset {#faq}

### Miten koko Discord-palvelin lukitaan raidin aikana?

Aseta DISCON tasolle 1 paneelista tai `/settings`-komennolla. `@everyone` ei voi enää kirjoittaa, reagoida, puhua äänikanavalla eikä käyttää komentoja, ja oikeudet palautetaan täsmälleen ennalleen tasoa laskettaessa. Jos haluat sulkea vain tiettyjä kanavia, käytä [`/lock`](./channel-lock.md).

### Mikä DISCON-taso kannattaa valita?

Pysy tasolla 5, kun kaikki on hyvin, ja siirry tasolle 4 varmuuden vuoksi. Tasolla 3 kaikki saapujat suorittavat captchan ja yksityisviestit on suljettu. Tasolla 2 kukaan ei pääse sisään, jos captcha on määritetty. Taso 1 estää lisäksi `@everyone`-roolia kirjoittamasta.

### Onko DISCON ilmainen?

Kyllä, paneeli ja viisi tasoa ovat ilmaisia. Tilan äänikanava on varattu [Premiumille](/premium), samoin Auto RaidModen toiminto ”**Poista saapuvat**”, josta on hyötyä tasoilla 2 ja 1, jos sinulla ei ole captchaa.

### Kuka voi vaihtaa DISCON-tasoa?

Kuka tahansa, joka näkee paneelin kanavan. Painikkeet eivät tarkista mitään oikeuksia: suodattimena toimii tiimille varattu kanava. Ylläpitäjät voivat vaihtaa tasoa myös komennolla `/settings`.

### Vaihtuuko DISCON-taso automaattisesti raidin aikana?

Ei. DISCONia ohjaa aina tiimisi. [Auto RaidMode](./raid-mode.md) on edelleen automaattinen suojaus saapujien aaltoja vastaan.

### Mitä tapahtuu, kun palataan tasolle 5?

Palautamme keskitason vahvistuksen ja perumme sen, minkä DISCON oli ottanut käyttöön: captchan, captchan tilan, yksityisviestien lukituksen, RaidModen ja lukituksen. Se, minkä olit itse ottanut käyttöön ennen tason nostamista, jää paikalleen.

### Toimiiko taso 2 ilman captchaa?

Kyllä, mutta se ottaa silloin käyttöön RaidModen, joka poistaa saapujat vain, jos Auto RaidModen toiminto on ”Poista saapuvat”. Jotta taso 2 pidättelisi kaikkia, määritä captcha.

### Miksi jotkut jäsenet voivat yhä kirjoittaa tasolla 1?

Lukitus poistaa puheoikeuden vain `@everyone`-roolilta. Saapujan rooli tai kanavan lupa, joka antaa kirjoitusoikeuden, antaa sen silti. DISCON-määritys luettelee nämä pääsyt, jotta voit poistaa ne.

### Onko tilan äänikanava pakollinen?

Ei, se on valinnainen ja varattu Premiumille. Paneeli riittää tason ohjaamiseen ja näyttämiseen.
