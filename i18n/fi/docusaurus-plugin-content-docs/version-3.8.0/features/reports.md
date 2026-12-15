---
title: Ilmoitukset
description: "RaidProtectin ilmoitusjärjestelmä antaa yhteisösi ilmoittaa epäilyttävästä sisällöstä ja jäsenistä, ja moderaattoreillesi se tarjoaa selkeän hallinnan."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

<ReportsMockup />

RaidProtectin ilmoitusjärjestelmä antaa yhteisösi ilmoittaa moderaattoreille minkä tahansa epäilyttävän viestin tai jäsenen muutamalla napsautuksella: hiiren kakkospainikkeella, erillisellä painikkeella tai komennolla `/report`. Se määritetään niin, että tiimisi voi käsitellä ilmoitukset mahdollisimman sujuvasti.

## ❓ Miten ilmoitukset toimivat? {#working}
Jäsenet voivat ilmoittaa sisällöstä neljällä päätavalla.

1. **Napsautus hiiren kakkospainikkeella viestiä**
Jäsen voi napsauttaa hiiren kakkospainikkeella viestiä, jonka hän katsoo rikkovan sääntöjä, valita **`Sovellukset`** ja napsauttaa sitten **`Ilmoita viesti`**. Avautuu ikkuna, jossa hän kertoo ilmoituksen syyn.

2. **Napsautus hiiren kakkospainikkeella profiilia**
Samalla tavalla jäsen voi napsauttaa hiiren kakkospainikkeella profiilia, jota hän pitää ongelmallisena, valita **`Sovellukset`** ja napsauttaa sitten **`Ilmoita käyttäjä`**. Avautuu ikkuna, jossa hän voi tarkentaa, mitä ilmoittaa (profiilikuva, käyttäjänimi, esittely, toiminta äänikanavalla, toiminta yksityisviesteissä) ja mikä on syy. Ikkunassa on myös ”**Viestit palvelimella**”: ilmoituksen ketjuun otetaan silloin kanavan viimeisimmät viestit, **myös poistetut viestit** (merkittyinä poistetuiksi, ilmoitettu jäsen lihavoituna), [muistissa olevien viestien](./logs.md#cache) aikaikkunasta (30 minuuttia, Premiumilla 24 tuntia).

3. **Painike tietopaneelissa**
Jos ”Ilmoitus”-ominaisuus on käytössä [tietopaneelissa (`/display public`)](./display.mdx), paneelin alla on suoraan käytettävissä ”**Ilmianna jäsen**”-painike, jolla jäsenet voivat ilmoittaa käyttäjän nopeasti.

4. **Vinoviivakomento**
Jäsenet voivat ilmoittaa käyttäjän myös komennolla **`/report`** millä tahansa palvelimen kanavalla.

Käytä komentoa: ```/report (member)```

Korvaa `(member)` haluamallasi käyttäjällä. Syy kirjoitetaan sen jälkeen ikkunaan, kuten profiilin napsautuksessa hiiren kakkospainikkeella.

:::info
Ilmoitusten käyttöönotto ottaa käyttöön myös [viestien välimuistin](./moderation.mdx#snipe): RaidProtect pitää viestit muistissa 30 minuuttia (24 tuntia [Premiumilla](/fi/premium)), jotta ilmoitettu sisältö voidaan liittää hälytykseen.
:::

## 🚩 Ilmoitusten määritys {#config}

Ilmoitukset saapuvat **ilmoituskanavalle**. Jos et valitse sellaista, ne lähetetään yleiselle lokikanavallesi. Kaikki asetukset ovat samassa näkymässä:

1. Suorita [komento `/settings`](../setup.md#settings).
2. Avaa ”**Moderointi**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**Ilmoitukset**” vieressä.
4. Napsauta ”**Ota käyttöön**” näkymän otsikon oikealla puolella, niin ilmoitusjärjestelmä käynnistyy.

<Settings start="reports" />

### Määritä kanava {#config-channel}

1. Suorita [komento `/settings`](../setup.md#settings).
2. Avaa ”**Moderointi**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**Ilmoitukset**” vieressä.
4. Napsauta ”**Muokkaa**” kohdan ”**Ilmoitusten vastaanotto**” vieressä.
5. Valitse ikkunassa haluamasi kanava (_esim. #ilmoitukset_) tai valitse ”**Luo kanava puolestani**”, jolloin RaidProtect luo yksityisen kanavan `ilmoitukset`.

Jos et valitse kanavaa tai valitset lokikanavan, ilmoitukset seuraavat yleistä lokikanavaasi.

<SettingsModal name="reportChannel" />

### Määritä ilmoitusrooli {#config-role}

1. Suorita [komento `/settings`](../setup.md#settings).
2. Avaa ”**Moderointi**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**Ilmoitukset**” vieressä.
4. Napsauta ”**Muokkaa**” kohdan ”**Ilmoitusrooli**” vieressä.
5. Valitse ikkunassa haluamasi rooli (_esim. @Moderaattori tai @Ilmoitusten seuranta_) tai valitse jokin ”**Muu maininta**”: `@everyone`, `@here` tai ”**Luo rooli puolestani**” (RaidProtect luo roolin `Uusi ilmoitus`).

Ilman määritettyä roolia mainitaan `@here`.

<SettingsModal name="reportRole" />

:::warning
Kanavan on oltava varattu moderaattoreille ja ylläpitäjille, jotta ilmoitusten käsittely onnistuu oikein.
:::

### Ilmoitusten ryhmittely {#group}

”**Ryhmittely**”-kytkin määrää, miten useat samaan jäseneen kohdistuvat ilmoitukset esitetään:

- **Käytössä** *(oletus)*: samaan jäseneen kohdistuvat ilmoitukset ryhmitellään yhdeksi hälytykseksi.
- **Pois käytöstä**: jokainen ilmoitus luo oman erillisen hälytyksensä.

Napsauta Ilmoitukset-näkymässä ”**Ota käyttöön**” tai ”**Poista käytöstä**” kohdan ”**Ryhmittely**” vieressä.

<a id="config-notify"></a>

### Ilmoittajan ilmoitus {#notify}

”**Muokkaa**”-painike kohdan ”**Ilmoittajan ilmoitus**” vieressä avaa ikkunan, jossa valitset, mitä ilmoituksen tehnyt jäsen saa yksityisviestinä, kun hänen ilmoituksensa on käsitelty:

| Taso | Vaikutus |
|---|---|
| **Pois käytöstä** | Ilmoittajat eivät saa mitään ilmoitusta. |
| **Vain käsittely** *(oletus)* | Ilmoittajalle kerrotaan, että hänen ilmoituksensa on käsitelty. |
| **Tuloksen kanssa** | Kerrotaan, hyväksyttiinkö vai hylättiinkö ilmoitus. |
| **Moderaattorin kanssa** | Kerrotaan myös, kuka moderaattori käsitteli ilmoituksen. |

Ilmoittaja saa vain yhden viestin ilmoitusta kohti, vaikka se olisi ryhmitelty muiden kanssa.

<SettingsModal name="reportNotify" />

<a id="config-trusted-role"></a>

### Luotettu rooli <span className="badge-premium">Premium</span> {#trusted-role}

”**Luotettu rooli**” antaa luotettavimpien jäsentesi toimia heti hätätilanteessa: kun tämän roolin jäsen tekee ilmoituksen, hän voi valita ”**Ennaltaehkäisevä toimi**” -vaihtoehdon, jolloin ilmoitetulle käyttäjälle annetaan **24 tunnin ennaltaehkäisevä aikakatkaisu**, kunnes moderaattori käsittelee ilmoituksen.

1. Suorita [komento `/settings`](../setup.md#settings).
2. Avaa ”**Moderointi**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**Ilmoitukset**” vieressä.
4. Napsauta ”**Muokkaa**” kohdan ”**Luotettu rooli**” vieressä.
5. Valitse ikkunassa rooli tai valitse ”**Luo rooli puolestani**” (RaidProtect luo roolin `Luotettu ilmoittaja`). Jätä kenttä tyhjäksi, jos haluat poistaa luotetun roolin käytöstä.

Ennaltaehkäisevän aikakatkaisun toiminta:

- Ennaltaehkäisevä aikakatkaisu on **hiljainen**: ilmoitettu käyttäjä ei saa yksityisviestiä, ennen kuin moderaattori on vahvistanut rangaistuksen.
- Sen syy on ”**Ennaltaehkäisevä rangaistus:**” ja sen perässä ilmoituksen syy.
- Jos ilmoitus koskee viestiä, viesti poistetaan.
- Hälytys merkitään kiireelliseksi: maininnan edessä on ”**🛑 Kiireellinen ilmoitus**”.
- Rangaistus on sidottu ilmoitukseen: sen käsittelevä moderaattori voi vahvistaa tai peruuttaa sen.

:::info
Tämä ominaisuus on varattu [**Premium**](/fi/premium)-palvelimille.
:::

### Ilmoittajien maine {#bad-reporters}

”**Muokkaa**”-painike kohdan ”**Vääret ilmoittajat**” vieressä avaa ”**Ilmoittajien maine**” -ikkunan, jolla voi puuttua jäseniin, joiden ilmoitukset hylätään säännöllisesti:

- **Kynnys**: hylättyjen ilmoitusten määrä ennen toimintoa (3, 5, 6, 10 tai 15; oletuksena ”**Pois käytöstä**”).
- **Aikaikkuna**: laskentajakso (7, 14, 30, 60 tai 90 päivää; oletuksena 30 päivää).
- **Toiminto**, kun kynnys täyttyy:
  - ”**Ilmoita moderaattoreille**” *(oletus)*: lähetetään hälytys, jossa on ”**Estä ilmoitukset**” -painike ja rangaistuspainike (esim. ”**Varoita ilmoittajaa**”).
  - ”**Estä automaattisesti**”: jäsen ei voi enää lähettää ilmoituksia.
  - ”**Rankaise automaattisesti**”: määritetty rangaistus annetaan.
  - ”**Estä ja rankaise**”: yhdistää kaksi edellistä toimintoa.
- **Rangaistus**: väärälle ilmoittajalle annettava rangaistus (oletuksena Varoitus, Aikakatkaisu, Mykistys, Poisto palvelimelta tai Porttikielto).

<SettingsModal name="reportBad" />

:::info
Jos [mykistysroolia](./sanctions.mdx#mute) ei ole määritetty, mykistys muuttuu aikakatkaisuksi.
:::

:::tip
Voit myös estää jäsenen ilmoitukset käsin milloin tahansa [komennolla `/block`](./utilities.mdx#block).
:::

## Hallinnoi ilmoituksia {#manage}

Jokainen ilmoitus saapuu määritetylle kanavalle hälytyksenä, jossa on useita toimintoja:

- **🙋 Ota käsittelyyn:** Napsauta ”**Ota käsittelyyn**” kertoaksesi muille moderaattoreille, että hoidat tämän ilmoituksen. Painikkeen nimeksi tulee silloin ”**Käsittelyssä**”.

- **✅ Ratkaistu:** Jos ilmoitus on aiheellinen mutta rangaistusta ei tarvita (asia hoidettu muuten: huomautus, kirjoittaja poisti viestin itse...), napsauta ”**Ratkaistu**”. Ilmoitus merkitään hyväksytyksi ilmoitettua käyttäjää rankaisematta. Jos haluat rangaista, käytä alla olevaa ”**Rankaise tätä jäsentä…**” -valikkoa.

- **❌ Hylkää:** Jos ilmoitus ei ole aiheellinen, napsauta ”**Hylkää**”. Hylkäykset lasketaan [ilmoittajien maineeseen](#bad-reporters).

- **⚖️ Rankaise:** ”**Rankaise tätä jäsentä…**” -valikko, joka on käytettävissä, kun ilmoitus on otettu käsittelyyn, antaa rangaista ilmoitettua käyttäjää suoraan poistumatta ilmoituskanavalta.

Kun [ryhmittely](#group) on käytössä, samaan jäseneen kohdistuvat seuraavat ilmoitukset lisätään olemassa olevaan hälytykseen (esimerkiksi ”**3 viestiä ja 1 profiili ilmoitettu 2 käyttäjän toimesta**”) uuden luomisen sijaan.

:::note
Varmista, että moderaattorisi on koulutettu käyttämään tätä ominaisuutta, ja kannusta aktiivisia jäseniäsi käyttämään sitä vastuullisesti!
:::

## Usein kysytyt kysymykset {#faq}

### Miten ilmoitan jäsenen tai viestin?

Jäsen voi napsauttaa hiiren kakkospainikkeella viestiä tai profiilia, valita ”Sovellukset” ja sitten ”Ilmoita viesti” tai ”Ilmoita käyttäjä”. Hän voi myös käyttää tietopaneelin painiketta tai komentoa `/report (member)` millä tahansa kanavalla: syy kirjoitetaan sen jälkeen ikkunaan.

### Minne ilmoitukset saapuvat?

Ne lähetetään määrittämällesi ilmoituskanavalle tai, jos sellaista ei ole, yleiselle lokikanavallesi. Kanavan on oltava varattu moderaattoreille ja ylläpitäjille, jotta ilmoitusten käsittely onnistuu oikein.

### Mikä rooli mainitaan jokaisessa ilmoituksessa?

Määrittämäsi ilmoitusrooli tai `@everyone`. Ilman asetusta RaidProtect mainitsee `@here`.

### Miten väärien ilmoitusten määrää voi rajoittaa?

”Vääret ilmoittajat” -asetus kohdistuu jäseniin, joiden ilmoitukset hylätään säännöllisesti. Määrität kynnyksen ja laskentajakson ja sen jälkeen toiminnon: ilmoita moderaattoreille, estä ilmoitukset, rankaise tai molemmat. Voit myös estää jäsenen käsin [komennolla `/block`](./utilities.mdx#block).
