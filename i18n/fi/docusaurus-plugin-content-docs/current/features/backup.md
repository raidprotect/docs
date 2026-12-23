---
title: Varmuuskopiot
description: "Varmuuskopioi Discord-palvelimesi RaidProtectilla (kanavat, roolit, oikeudet, asetukset, emojit), palauta se raidin jälkeen ja peruuta jäsenen tekemät muutokset muutamalla napsautuksella."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Raid, kaapattu tiimitili vai vahinko? Komennolla `/backup` palautat palvelimesi entiseen tilaansa tekemättä kaikkea käsin uudelleen.

| Tilanteesi | Mitä tehdä |
| --- | --- |
| Jäsen on sotkenut kaiken tai kanava poistettiin vahingossa | [Palaa ajassa taaksepäin](#undo): vain valitsemasi muutokset perutaan. |
| Koko palvelin on kärsinyt | [Palauta varmuuskopio](#restore): palvelin palaa tietyn päivän tilaan. |
| Valmistelet suurta muutosta | [Luo varmuuskopio](#create) ennen aloittamista. |

## ❓ Miten tämä toimii? {#working}

RaidProtect säilyttää puolestasi kaksi asiaa:

- **Palvelimen tilan** 2 päivän takaa: se on [automaattinen varmuuskopio](#automatic). Se alkaa ensimmäisestä `/backup`-komennostasi.
- **Jokaisen muutoksen sen jälkeen**, tekijän ja päivämäärän kanssa: näin voit [palata ajassa taaksepäin](#undo). Mitään ei tarvitse ottaa käyttöön.

Voit lisätä omia varmuuskopioita. RaidProtect ei koskaan palauta mitään omin päin: **esikatselu** näyttää, mikä muuttuu, eikä mikään liiku ennen kuin olet vahvistanut.

Kaikki tapahtuu komennossa `/backup` tai kohdassa `/settings` > Työkalut > Varmuuskopiot. Kokeile napsauttamalla painikkeita:

<Settings start="backup" />

## 💾 Varmuuskopion luominen {#create}

1. Napsauta `/backup`-näkymässä ”**Luo**”.
2. Anna sille nimi ja lähetä.

Se säilyy, kunnes poistat sen. Sinulla voi olla **1 varmuuskopio** tai **5** <PremiumTag />-tilauksella

| Tallentuu | Ei tallennu |
| --- | --- |
| Kategoriat, kanavat ja niiden oikeudet | Viestit |
| Roolit, niiden oikeudet ja järjestys | Jäsenet ja heidän roolinsa |
| Palvelimen asetukset | |
| Emojit, tarrat ja äänet | |

### Varmuuskopion tiedot {#card}

Napsauta ”**Avaa**”, niin näet, mitä varmuuskopio sisältää ja mikä palvelimella on muuttunut sen jälkeen. Valikosta ”**…**” voit nimetä sen uudelleen tai poistaa sen.

## 🕒 Automaattinen varmuuskopio {#automatic}

Jokaisella palvelimella on yksi. Se etenee joka päivä, jotta sinulla on aina tuore tila saatavilla, vaikka et olisi koskaan luonut varmuuskopiota.

**Avaa `/backup` kerran jo nyt**: se käynnistää varmuuskopion.

| | Ilman Premiumia | <PremiumTag /> |
| --- | --- | --- |
| Voit palata taaksepäin | 2 päivää | 30 päivää |

- Se ei kuulu varmuuskopioiden rajaasi.
- Jos RaidProtect potkitaan pois raidin aikana, löydät sen uudelleen kutsuessasi botin takaisin. Tämä toimii vain, jos `/backup` on jo avattu kerran.
- Vaikka se avattaisiin ensimmäisen kerran vasta raidin jälkeen, se näyttää silti palvelimen ennen viimeisten 2 päivän muutoksia (30 Premiumilla).

<details>
<summary>Miksi valikossa lukee ”Valmisteilla”?</summary>

RaidProtect lukee palvelintasi heti sen jälkeen, kun `/backup` on avattu ensimmäisen kerran. Odota hetki ja avaa valikko sitten uudelleen.

</details>

## ⏪ Palaaminen ajassa taaksepäin {#undo}

Taaksepäin palaaminen peruu **vain valitsemasi muutokset**. Muu palvelin pysyy ennallaan.

1. Avaa `/backup`-näkymässä ”**Automaattinen varmuuskopio**”.
2. Suodata tarvittaessa jäsenen, ajanjakson tai tyypin mukaan ja napsauta sitten ”**Näytä muutokset**”.
3. Valitse perutettavat muutokset. Suodattimen kanssa ne on jo valittu.
4. Napsauta ”**Näytä esikatselu**” nähdäksesi, mikä muuttuu.
5. Napsauta ”**Peruuta muutokset**”.

<Settings start="backupAuto" />

### Kaapatun tilin jälkeen {#undo-member}

1. **Poista jäseneltä oikeudet tai anna hänelle porttikielto.** Muuten hän voi aloittaa uudelleen, kun RaidProtect korjaa.
2. Valitse kohdassa ”**Suodata jäsenen mukaan**” hänen tilinsä.
3. Kerro kohdassa ”**Suodata ajanjakson mukaan**”, milloin kaikki alkoi.

Kaikki, mitä hän on sen jälkeen muuttanut, on jo valittu: sinun tarvitsee vain tarkistaa esikatselu.

### Suodattimet {#undo-filters}

Kolme suodatinta voi yhdistää. Tarkkaa ajanjaksoa varten napsauta ”**Valitse päivämäärät…**” ja kirjoita vain `14/12 18:00`, `eilen 18:00` tai `3 tuntia sitten`.

Yksi taaksepäin palaaminen peruu **enintään 500 muutosta**. Jos niitä on enemmän, aloita toinen tai [palauta varmuuskopio](#restore).

### Mitä voi perua {#undo-kinds}

| Voi perua | Ei voi perua |
| --- | --- |
| Luodut, poistetut tai muokatut kanavat, kategoriat ja roolit | Poistetut viestit |
| Palvelimen asetukset | Potkitut tai porttikieltoon asetetut jäsenet |
| Emojit, tarrat, äänet, webhookit ja tapahtumat | Poistetut botit ja integraatiot |
| Jäsenelle annetut tai häneltä poistetut roolit, lempinimet | Poistetut kutsut, ketjut ja AutoMod-säännöt |
| Lisätyt botit, kutsut, ketjut ja AutoMod-säännöt | |

:::warning
Uudelleen luotu kanava palaa **ilman viestejään**. Uudelleen luodun webhookin osoite vaihtuu: korvaa vanha kaikkialla, missä sitä käytit.
:::

<details>
<summary>Valittu muutos ei näy esikatselussa?</summary>

Esikatselu kertoo, kuinka monta muutosta jätetään pois ja miksi:

- palvelin on jo entisellään;
- muokattua kanavaa tai roolia ei enää ole: valitse myös sen poisto, niin saat sen takaisin;
- rooli on RaidProtectin roolin yläpuolella: nosta RaidProtectin roolia ja napsauta sitten ”**Päivitä**”;
- sen perumiseen puuttuu tietoja.

</details>

<details>
<summary>Muutosluettelo on tyhjä?</summary>

RaidProtect lukee muutokset Discordin tarkastuslokista: se tarvitsee oikeuden ”**Näytä tarkastusloki**”. Sinun ei tarvitse ottaa [lokeja](./logs.md) käyttöön.

</details>

## ♻️ Varmuuskopion palauttaminen {#restore}

1. Napsauta `/backup`-näkymässä varmuuskopion vieressä ”**Avaa**” ja sitten ”**Palauta**”.
2. Valitse [tila](#modes).
3. Lue esikatselu ja vahvista.

<Settings start="backupRestore" />

### Minkä tilan valitsen? {#modes}

| Tila | Luo puuttuvat uudelleen | Palauttaa muokatut ennalleen | Poistaa uudet |
| --- | :---: | :---: | :---: |
| **Luo puuttuvat uudelleen** | ✅ | ❌ | ❌ |
| **Luo uudelleen ja palauta** | ✅ | ✅ | ❌ |
| **Korvaa palvelin** | ✅ | ✅ | ✅ |

Jos olet epävarma, pidä ”**Luo uudelleen ja palauta**”: mitään ei poisteta.

:::danger
”**Korvaa palvelin**” -tilaa ei voi perua. Poistettu kanava menettää viestinsä, ja poistettu rooli poistuu sen jäseniltä. RaidProtect pyytää siksi kirjoittamaan palvelimen nimen ennen aloittamista.
:::

### Vain osan palauttaminen {#partial}

Esikatselussa ”**Elementit**”-valikosta voit valita vain tietyt roolit, kanavat tai kategoriat. Palvelimen emojit, tarrat, äänet ja kuvat palautuvat vain täydellä palautuksella.

<details>
<summary>Esikatselu kertoo, ettei jotakin elementtiä voi palauttaa?</summary>

| Mikä estää | Mitä tehdä |
| --- | --- |
| Rooli on RaidProtectin roolin yläpuolella | Nosta RaidProtectin roolia ja napsauta sitten ”**Päivitä**”. |
| Rooli on omasi yläpuolella | Pyydä omistajaa tai ylempänä olevaa jäsentä. |
| RaidProtectilla ei ole oikeutta, joka pitäisi antaa takaisin | Anna se RaidProtectin roolille. |
| Kanava säätää oikeutta ”**Hallinnoi käyttöoikeuksia**” | Anna RaidProtectille oikeus ”**Ylläpitäjä**”: Discord vaatii sen. |
| Se on botin tai tehostusten rooli | Ei mitään: vain Discord voi luoda sen uudelleen. |

RaidProtect ei koskaan poista omia rooliaan eikä yhteisöpalvelimen sääntökanavaa ja päivityskanavaa.

</details>

<details>
<summary>Esikatselu mainitsee vaaralliset oikeudet?</summary>

Rooli saa arkaluonteisia oikeuksia, joskus jopa **kaikki palvelimen jäsenet** (@everyone). Jatka vain, jos tiedät, mistä ne tulevat.

</details>

<details>
<summary>Emoji tai kuva ei palautunut?</summary>

RaidProtect ei kopioi kuvia. Ne palautuvat niin kauan kuin Discord säilyttää alkuperäisen tiedoston. Muuten tulos kertoo sen.

</details>

## ⏳ Toiminnon aikana {#progress}

RaidProtect tekee muutokset yksi kerrallaan. Voit sulkea viestin: kaikki jatkuu, ja yhteenveto saapuu [RaidProtectin lokeihin](./moderation.mdx#logs). Voit myös peruuttaa, mutta jo tehty pysyy tehtynä.

<details>
<summary>Miksi se ei käynnisty heti?</summary>

Palvelimella toimii vain yksi toiminto kerrallaan, ja kaikki palvelimet jakavat yhteisen jonon. Palvelin, joka on jo tehnyt paljon muutoksia viimeisen tunnin aikana, odottaa myös hieman: näkymä kertoo aloitusajan, ja kaikki käynnistyy ilman, että sinun tarvitsee tehdä mitään. [Premium](/fi/premium)-palvelimet pääsevät edelle ja etenevät nopeammin.

</details>

<details>
<summary>Tuloksessa on epäonnistumisia?</summary>

Tulos kertoo jokaisen epäonnistumisen syyn. Korjaa se, mikä estää, ja käynnistä sitten esikatselu uudelleen: se näyttää vain sen, mitä on vielä jäljellä.

</details>

### RaidProtectin asetukset seuraavat mukana {#rewire}

Poistettiinko lokikanava tai jail-rooli ja luotiin se uudelleen? RaidProtect käyttää uutta versiota, eikä sinun tarvitse säätää mitään. Ainoa poikkeus: jos [captchan](./captcha.md) kanava oli kadonnut, ota captcha uudelleen käyttöön kohdassa `/settings`.

## 🔐 Kuka voi palauttaa? {#access}

Oletuksena **vain palvelimen omistaja** voi palauttaa, palata ajassa taaksepäin tai poistaa varmuuskopion. Hän voi sallia sen kaikille ylläpitäjille kohdassa `/backup` > ”**Kuka voi palauttaa**”.

Ylläpitäjät voivat aina luoda varmuuskopion ja nähdä muutosluettelon.

:::warning
Kaapattu ylläpitäjätili voisi korvata koko palvelimen. Avaa palautus vain, jos luotat jokaiseen ylläpitäjään.
:::

## 📜 Historia {#history}

`/backup`-näkymän ”**Historia**”-painike näyttää 10 viimeisintä palautusta ja ajassa taaksepäin paluuta: kuka, milloin ja tulos. [Palvelimen lokit](./logs.md) kirjaavat myös jokaisen luodun tai poistetun varmuuskopion.
