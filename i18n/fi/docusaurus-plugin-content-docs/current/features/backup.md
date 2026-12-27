---
title: "Discord-palvelimen varmuuskopio: luo ja palauta"
heading: "Varmuuskopiot: palauta palvelimesi ongelman jälkeen"
sidebar_label: Varmuuskopiot
description: "Varmuuskopioi Discord-palvelimesi RaidProtectilla ja palauta se raidin jälkeen tai peruuta jäsenen tekemät muutokset muutamalla napsautuksella."
keywords: ["backup", "palvelimen palautus", "poistetun kanavan palautus", "poistetut kanavat", "nuke", "tuhottu palvelin", "petturimoderaattori", "kopioi palvelin", "kumoa"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import BackupMockup from '@site/src/components/DiscordMessage/mockups/backup';

Raidi, [kaapattu tiimitili](/learn/hacked-account) vai vahinko? RaidProtectin varmuuskopiolla palautat Discord-palvelimesi ennalleen ilman, että kaikkea tarvitsee tehdä käsin uudelleen.

<BackupMockup />

<InBrief>

- <BotIcon name="Backup" />**Mihin tämä on:** saada kanavat, roolit ja niiden oikeudet takaisin raidin tai virheen jälkeen.
- <BotIcon name="Time" />**Oletus:** automaattinen varmuuskopio antaa palata 2 päivää taaksepäin. Se käynnistyy ensimmäisellä `/backup`-komennollasi.
- <BotIcon name="Settings" />**Mistä löydät:** `/backup` tai <SettingsPath to={['Työkalut', 'Varmuuskopiot']} />

</InBrief>

| Tilanteesi | Mitä tehdä |
| --- | --- |
| Jäsen [rikkoi kaiken](/learn/discord-nuke), tai kanava poistettiin vahingossa | [Palaa taaksepäin](#undo): vain valitut muutokset perutaan. |
| Koko palvelin on kärsinyt | [Palauta varmuuskopio](#restore): palvelin palaa tietyn päivän tilaan. |
| Valmistelet suurta muutosta | [Luo varmuuskopio](#create) ennen aloittamista. |

## <BotIcon name="Info" />Miten se toimii? {#working}

RaidProtect säilyttää kaksi asiaa puolestasi:

- **Palvelimen tila** 2 päivän takaa: tämä on [automaattinen varmuuskopio](#automatic). Se käynnistyy ensimmäisellä `/backup`-komennollasi.
- **Jokainen sen jälkeen tehty muutos** tekijöineen ja päivämäärineen: tämä mahdollistaa [taaksepäin palaamisen](#undo). Mitään ei tarvitse ottaa käyttöön.

Voit lisätä niiden rinnalle omia varmuuskopioita. RaidProtect ei koskaan palauta mitään itsestään: **esikatselu** näyttää, mikä muuttuu, eikä mikään liiku ennen kuin vahvistat.

<Command name="/backup" />

Kaikki tapahtuu tässä komennossa. Kokeile napsauttamalla painikkeita:

<Settings start="backup" />

## <BotIcon name="Backup" />Luo varmuuskopio {#create}

1. Napsauta `/backup`-näkymässä ”**Luo**”.
2. Anna sille nimi ja lähetä.

Se säilyy, kunnes poistat sen. Sinulla on oikeus **1 varmuuskopioon**, tai **5**:een <PremiumTag />-palvelimella.

| Tallentuu | Ei tallennu |
| --- | --- |
| Kategoriat, kanavat ja niiden oikeudet | Viestit |
| Roolit, niiden oikeudet ja järjestys | Jäsenet ja heidän roolinsa |
| Palvelimen asetukset | |
| Emojit, tarrat ja äänet | |

### Varmuuskopion tiedot {#card}

Napsauta ”**Avaa**”, niin näet, mitä varmuuskopio sisältää ja mikä palvelimella on muuttunut sen jälkeen. Valikosta ”**…**” voit nimetä sen uudelleen tai poistaa sen.

## <BotIcon name="Time" />Automaattinen varmuuskopio {#automatic}

Jokaisella palvelimella on yksi. Se etenee joka päivä, jotta sinulla on aina tuore tila saatavilla, vaikka et olisi koskaan luonut varmuuskopiota.

**Avaa `/backup` kerran heti nyt**: se käynnistää sen.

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

## <BotIcon name="Rollback" />Palaa taaksepäin {#undo}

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

Kaikki, mitä hän on sen jälkeen muuttanut, on jo valittu: jäljellä on vain esikatselun tarkistus.

### Suodattimet {#undo-filters}

Kolme suodatinta toimivat yhdessä. Tarkan ajanjakson saat napsauttamalla ”**Valitse päivämäärät…**” ja kirjoittamalla esimerkiksi `14/12 18:00`, `eilen 18:00` tai `3 tuntia sitten`.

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
Uudelleen luotu kanava palaa **ilman viestejään**. Uudelleen luodun [webhookin](/learn/discord-webhook) osoite muuttuu: korvaa vanha osoite kaikkialla, missä sitä käytit.
:::

<details>
<summary>Valittu muutos ei näy esikatselussa?</summary>

Esikatselu kertoo, kuinka monta muutosta jätetään pois ja miksi:

- palvelin on jo ennallaan;
- muokattua kanavaa tai roolia ei enää ole: valitse myös sen poisto, niin saat sen takaisin;
- rooli on RaidProtectin roolin yläpuolella: nosta RaidProtectin roolia ja napsauta sitten ”**Päivitä**”;
- sen perumiseen puuttuu tietoja.

</details>

<details>
<summary>Muutosluettelo on tyhjä?</summary>

RaidProtect lukee muutokset Discordin tarkastuslokista: se tarvitsee oikeuden ”**Näytä tarkastusloki**”. Sinun ei tarvitse ottaa [lokeja](./logs.md) käyttöön.

</details>

## <BotIcon name="Refresh" />Palauta varmuuskopio {#restore}

1. Napsauta `/backup`-näkymässä varmuuskopion vieressä ”**Avaa**” ja sitten ”**Palauta**”.
2. Valitse [tila](#modes).
3. Lue esikatselu ja vahvista.

<Settings start="backupRestore" />

### Minkä tilan valitsen? {#modes}

| Tila | Luo puuttuvat uudelleen | Palauttaa muokatut ennalleen | Poistaa uudet |
| --- | :---: | :---: | :---: |
| **Luo puuttuvat uudelleen** | Kyllä | Ei | Ei |
| **Luo uudelleen ja palauta** | Kyllä | Kyllä | Ei |
| **Korvaa palvelin** | Kyllä | Kyllä | Kyllä |

Jos epäröit, valitse ”**Luo uudelleen ja palauta**”: mitään ei poisteta.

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
| Kanavalla on asetus ”**Hallinnoi oikeuksia**” | Anna RaidProtectille oikeus ”**Ylläpitäjä**”: Discord vaatii sen. |
| Kyseessä on botin tai tehostusten rooli | Ei mitään: vain Discord voi luoda sen uudelleen. |

RaidProtect ei koskaan poista omia rooliaan eikä yhteisöpalvelimen sääntökanavaa ja päivityskanavaa.

</details>

<details>
<summary>Esikatselu mainitsee vaaralliset oikeudet?</summary>

Rooli saa arkaluonteisia oikeuksia, joskus jopa **kaikki palvelimen jäsenet** (`@everyone`). Jatka vain, jos tiedät, mistä ne tulevat.

</details>

<details>
<summary>Emoji tai kuva ei palautunut?</summary>

RaidProtect ei kopioi kuvia. Ne palautuvat niin kauan kuin Discord säilyttää alkuperäisen tiedoston. Muuten tulos kertoo sen.

</details>

## <BotIcon name="Activity" />Toiminnon aikana {#progress}

RaidProtect tekee muutokset yksi kerrallaan. Voit sulkea viestin: kaikki jatkuu, ja yhteenveto tulee [RaidProtectin lokeihin](./moderation.mdx#logs). Voit myös perua, mutta jo tehty jää voimaan.

<details>
<summary>Miksi se ei käynnisty heti?</summary>

Palvelimella pyörii vain yksi toiminto kerrallaan, ja jono on yhteinen kaikille palvelimille. Myös palvelin, joka on tehnyt paljon muutoksia tunnin sisällä, odottaa hetken: näkymä kertoo aloitusajan, ja kaikki käynnistyy ilman sinua. [Premium](/premium)-palvelimet menevät edelle ja etenevät nopeammin.

</details>

<details>
<summary>Tuloksessa on epäonnistumisia?</summary>

Tulos kertoo jokaisen epäonnistumisen syyn. Korjaa se, mikä estää, ja käynnistä esikatselu uudelleen: se näyttää vain sen, mikä on vielä tekemättä.

</details>

### RaidProtectin asetukset seuraavat mukana {#rewire}

Poistettu ja uudelleen luotu lokikanava tai Jail-rooli? RaidProtect käyttää uutta versiota, eikä mitään tarvitse säätää. Vain yksi poikkeus: jos [captchan](./captcha.md) kanava oli kadonnut, ota captcha uudelleen käyttöön `/settings`-komennossa.

## <BotIcon name="Key" />Kuka voi palauttaa? {#access}

Oletuksena **vain palvelimen omistaja** voi palauttaa, palata ajassa taaksepäin tai poistaa varmuuskopion. Hän voi sallia sen kaikille ylläpitäjille kohdassa `/backup` > ”**Kuka voi palauttaa**”.

Ylläpitäjät voivat aina luoda varmuuskopion ja nähdä muutosluettelon.

:::warning
Kaapattu ylläpitäjätili voisi korvata koko palvelimen. Avaa palautus vain, jos luotat jokaiseen ylläpitäjään.
:::

## <BotIcon name="AuditLogs" />Historia {#history}

”**Historia**”-painike komennossa `/backup` näyttää 10 viimeisintä palautusta ja taaksepäin palaamista: kuka, milloin ja tulos. [Palvelimen lokit](./logs.md) kirjaavat myös jokaisen luodun tai poistetun varmuuskopion.

## Usein kysytyt kysymykset {#faq}

### Miten poistetun Discord-kanavan saa takaisin?

Käytä `/backup` ja avaa ”**Automaattinen varmuuskopio**”. Napsauta ”**Näytä muutokset**”, valitse kanavan poisto, tarkista esikatselu ja napsauta sitten ”**Peruuta muutokset**”. Kanava luodaan uudelleen oikeuksineen mutta ilman viestejä. Voit palata 2 päivää taaksepäin, [Premiumilla](/premium) 30. Oletuksena [vain palvelimen omistaja](#access) voi tehdä sen.

### Saako poistetun Discord-kanavan viestit takaisin?

Ei. Varmuuskopio sisältää palvelimen kanavat, roolit, oikeudet ja asetukset, ei koskaan viestejä. Uudelleen luotu kanava palaa tyhjänä.

### Miten Discord-palvelimesta tehdään varmuuskopio?

Käytä `/backup`, napsauta ”**Luo**”, anna varmuuskopiolle nimi ja lähetä. Se säilyy, kunnes poistat sen. Lisäksi RaidProtect päivittää automaattisen varmuuskopion joka päivä, kun olet avannut `/backup` kerran.

### Mitä tehdä, jos tiimin tili on kaapattu?

Poista ensin jäseneltä oikeudet tai anna hänelle porttikielto. Avaa sitten `/backup`-komennossa ”**Automaattinen varmuuskopio**” ja suodata muutokset kyseisen jäsenen mukaan: voit [perua kaiken, minkä hän on muuttanut](#undo-member), koskematta muuhun palvelimeen.

### Onko palvelimen varmuuskopio ilmainen?

Kyllä. Sinulla on oikeus 1 itse luotuun varmuuskopioon sekä automaattiseen varmuuskopioon, joka ulottuu 2 päivän taakse. [Premiumilla](/premium) pääset 5 varmuuskopioon ja 30 päivään, ja toimintosi menevät jonossa edelle.
