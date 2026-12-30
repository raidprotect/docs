---
title: "Discord-ilmoitus: anna jäsenten hälyttää"
heading: "Ilmoitukset: anna jäsentesi hälyttää sinua"
sidebar_label: Ilmoitukset
description: "Anna jäsentesi ilmoittaa viestistä tai profiilista Discord-palvelimellasi. Moderaattorisi saavat hälytyksen ja käsittelevät sen yhdeltä kanavalta."
keywords: ["valitus", "ilmianna jäsen", "ilmoita viestistä", "pingaa modit", "hälytä moderaattorit", "report"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

Moderaattorisi eivät voi lukea kaikkia Discord-palvelimesi kanavia jatkuvasti, mutta jäsenesi näkevät ongelmat. RaidProtectin **ilmoituksella** he hälyttävät tiimisi epäilyttävästä viestistä tai jäsenestä hiiren kakkospainikkeella, painikkeella tai komennolla `/report`. Jokainen hälytys saapuu kanavalle, jolla moderaattorisi voivat käsitellä sen ja antaa rangaistuksen.

<ReportsMockup />

<InBrief>

- <BotIcon name="Report" />**Mihin sitä käytetään:** saat yhteen paikkaan kaiken, minkä jäsenesi pitävät epäilyttävänä.
- <BotIcon name="ChannelText" />**Oletus:** hälytykset saapuvat yleiselle lokikanavallesi ja mainitsevat `@here`.
- <BotIcon name="Settings" />**Mistä se määritetään:** <SettingsPath to={['Moderointi', 'Ilmoitukset']} />

</InBrief>

## <BotIcon name="Report" />Miten viesti tai jäsen ilmoitetaan? {#working}

Kun ilmoitukset on [otettu käyttöön](#config), jäsenillä on 4 tapaa. Hiiren kakkospainikkeen tai komennon jälkeen avautuu ikkuna, jossa kerrotaan syy.

1. **Kakkospainike viestin päällä:** valitse ”**Sovellukset**” ja sitten ”**Ilmoita viesti**”.
2. **Kakkospainike profiilin päällä:** valitse ”**Sovellukset**” ja sitten ”**Ilmoita käyttäjä**”.
3. **Tietopaneelin painike:** jos ”Ilmoitus”-ominaisuus on käytössä [`/display public` -paneelissa](./display.mdx), ”**Ilmianna jäsen**”-painike näkyy suoraan paneelin alla.
4. **Komento `/report`:** sitä voi käyttää millä tahansa palvelimen kanavalla.

<Command name="/report (member)" />

Korvaa `(member)` haluamallasi käyttäjällä.

### Mitä jäsen voi ilmoittaa {#content}

Jäsenen kohdalla, kun ilmoitus tehdään profiilin kakkospainikkeella tai `/report`-komennolla, ikkuna kysyy myös, mikä on ongelma: profiilikuva, käyttäjänimi, esittely, toiminta äänikanavalla tai toiminta yksityisviesteissä.

Se tarjoaa myös vaihtoehdon ”**Viestit palvelimella**”. Ilmoituksen ketjuun otetaan silloin kanavan viimeisimmät viestit, **myös poistetut viestit**: ne merkitään poistetuiksi, ja ilmoitettu jäsen näkyy lihavoituna. RaidProtect palaa yhtä kauas kuin [muistissa olevat viestit](./logs.md#cache) ulottuvat: 30 minuuttia tai 24 tuntia <PremiumTag />-palvelimella.

:::info
Ilmoitusten käyttöönotto ottaa käyttöön myös [viestien välimuistin](./moderation.mdx#snipe): sen ansiosta ilmoitettu sisältö voidaan liittää hälytykseen.
:::

## <BotIcon name="Settings" />Ilmoitusten määrittäminen {#config}

1. Suorita [komento `/settings`](../setup.md#settings).
2. Avaa ”**Moderointi**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**Ilmoitukset**” vieressä.
4. Napsauta ”**Ota käyttöön**” näkymän otsikon oikealla puolella, niin ilmoitusjärjestelmä käynnistyy.

Kaikki alla olevat asetukset ovat tässä näkymässä.

<Settings start="reports" />

### Määritä kanava {#config-channel}

<SettingsPath to={['Moderointi', 'Ilmoitukset', 'Ilmoitusten vastaanotto']} />

Napsauta ”**Muokkaa**” ja valitse haluamasi kanava (_esim. #ilmoitukset tai #reports_). Voit myös valita ”**Luo kanava puolestani**”, jolloin RaidProtect luo yksityisen `ilmoitukset`-kanavan.

Jos et valitse kanavaa tai valitset lokikanavan, ilmoitukset seuraavat yleistä lokikanavaasi.

<SettingsModal name="reportChannel" />

:::warning
Kanavan on oltava varattu moderaattoreille ja ylläpitäjille, jotta ilmoitusten käsittely onnistuu oikein.
:::

### Määritä ilmoitusrooli {#config-role}

<SettingsPath to={['Moderointi', 'Ilmoitukset', 'Ilmoitusrooli']} />

Napsauta ”**Muokkaa**” ja valitse mainittava rooli (_esim. @Moderaattori tai @Ilmoitukset_) tai valitse ”**Muu maininta**”: `@everyone`, `@here` tai ”**Luo rooli puolestani**” (RaidProtect luo roolin `Uusi ilmoitus`).

Ilman määritettyä roolia mainitaan `@here`.

<SettingsModal name="reportRole" />

### Ilmoitusten ryhmittely {#group}

<SettingsPath to={['Moderointi', 'Ilmoitukset', 'Ryhmittely']} />

Kun useat ilmoitukset koskevat samaa jäsentä, voit saada ne yhdessä tai erikseen. Napsauta ”**Ota käyttöön**” tai ”**Poista käytöstä**”:

- **Käytössä** *(oletus)*: ne ryhmitellään yhdeksi hälytykseksi. Seuraavat ilmoitukset lisätään siihen, esimerkiksi ”**3 viestiä ja 1 profiili ilmoitettu 2 käyttäjältä**”.
- **Pois käytöstä**: jokainen ilmoitus luo oman hälytyksensä.

<a id="config-notify"></a>

### Ilmoittajan ilmoitus {#notify}

<SettingsPath to={['Moderointi', 'Ilmoitukset', 'Ilmoittajan ilmoitus']} />

Napsauta ”**Muokkaa**” valitaksesi, mitä ilmoituksen tehnyt jäsen saa yksityisviestinä, kun hänen ilmoituksensa on käsitelty:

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

<SettingsPath to={['Moderointi', 'Ilmoitukset', 'Luotettu rooli']} />

<PremiumCard only compact>

”**Luotettu rooli**” antaa luotettavimpien jäsentesi toimia heti hätätilanteessa. Kun jäsen, jolla on tämä rooli, tekee ilmoituksen, hän voi valita ”**Ennaltaehkäisevä toimi**”: ilmoitettu käyttäjä saa **24 tunnin ennaltaehkäisevän aikakatkaisun**, kunnes moderaattori käsittelee ilmoituksen.

Napsauta ”**Muokkaa**” ja valitse rooli tai valitse ”**Luo rooli puolestani**” (RaidProtect luo roolin `Luotettu ilmoittaja`). Jätä kenttä tyhjäksi poistaaksesi luotetun roolin käytöstä.

Ennaltaehkäisevän aikakatkaisun toiminta:

- Se on **hiljainen**: ilmoitettu käyttäjä ei saa yksityisviestiä, ennen kuin moderaattori on vahvistanut rangaistuksen.
- Sen syy on ”**Ennaltaehkäisevä rangaistus:**” ja sen perässä ilmoituksen syy.
- Jos ilmoitus koskee viestiä, viesti poistetaan.
- Hälytys merkitään kiireelliseksi: maininnan edessä on ”**🛑 Kiireellinen ilmoitus**”.
- Rangaistus on sidottu ilmoitukseen: sen käsittelevä moderaattori voi vahvistaa tai peruuttaa sen.

</PremiumCard>

### Ilmoittajien maine {#bad-reporters}

<SettingsPath to={['Moderointi', 'Ilmoitukset', 'Vääret ilmoittajat']} />

Jotkut jäsenet ilmoittavat aiheetta kerta toisensa jälkeen. Napsauta ”**Muokkaa**” avataksesi ”**Ilmoittajien maine**”-ikkunan ja päättääksesi, mitä tehdä, kun liian moni heidän ilmoituksistaan hylätään:

| Asetus | Tehtävä | Arvot | Oletus |
|---|---|---|---|
| **Raja** | Hylättyjen ilmoitusten määrä ennen toimea | 3, 5, 6, 10 tai 15 | ”**Pois käytöstä**” |
| **Aikaikkuna** | Laskentajakso | 7, 14, 30, 60 tai 90 päivää | 30 päivää |
| **Toiminto** | Mitä tapahtuu, kun raja on saavutettu | Katso alla | ”**Ilmoita moderaattoreille**” |
| **Rangaistus** | Väärälle ilmoittajalle annettava rangaistus | Varoitus, aikakatkaisu, poisto palvelimelta tai porttikielto | Varoitus |

Mahdolliset toiminnot:

- ”**Ilmoita moderaattoreille**”: lähetetään hälytys, jossa on ”**Estä ilmoitukset**”-painike ja rangaistuspainike (esim. ”**Varoita ilmoittajaa**”).
- ”**Estä automaattisesti**”: jäsen ei voi enää lähettää ilmoituksia.
- ”**Rankaise automaattisesti**”: määritetty rangaistus annetaan.
- ”**Estä ja rankaise**”: yhdistää kaksi edellistä toimintoa.

<SettingsModal name="reportBad" />

Voit myös estää jäsenen tekemästä ilmoituksia milloin tahansa [`/block`-komennolla](./utilities.mdx#block).

:::info
Jos palvelimellasi on [Mute-rooli](./sanctions.mdx#mute), [Mute-kynnystäsi](./sanctions.mdx#mute-threshold) pidempi aikakatkaisu toteutetaan sillä.
:::

## <BotIcon name="Sanctions" />Ilmoitusten käsittely {#manage}

Jokainen ilmoitus saapuu määritetylle kanavalle hälytyksenä, jossa on useita toimintoja:

- ”**Ota käsittelyyn**” kertoo muille moderaattoreille, että hoidat tämän ilmoituksen. Painike muuttuu silloin muotoon ”**Käsittelyssä**”.
- ”**Rankaise tätä jäsentä…**” on valikko, joka on käytettävissä, kun ilmoitus on otettu käsittelyyn. Se antaa ilmoitetulle käyttäjälle rangaistuksen suoraan, poistumatta ilmoituskanavalta.
- ”**Ratkaistu**” merkitsee ilmoituksen hyväksytyksi rankaisematta ilmoitettua käyttäjää. Käytä sitä, jos ilmoitus on pätevä mutta tilanne on jo hoidettu: huomautus, kirjoittajan itse poistama viesti…
- ”**Hylkää**” hylkää ilmoituksen, joka ei ole aiheellinen. Hylkäykset lasketaan [ilmoittajien maineeseen](#bad-reporters).

:::note
Varmista, että moderaattorisi osaavat käyttää näitä toimintoja, ja kannusta aktiivisia jäseniäsi ilmoittamaan vastuullisesti.
:::

## Usein kysytyt kysymykset {#faq}

### Miten jäsen tai viesti ilmoitetaan?

Jäsen voi napsauttaa viestiä tai profiilia hiiren kakkospainikkeella, valita ”**Sovellukset**” ja sitten ”**Ilmoita viesti**” tai ”**Ilmoita käyttäjä**”. Hän voi myös käyttää tietopaneelin painiketta tai komentoa `/report (jäsen)` millä tahansa kanavalla: syy kirjoitetaan sen jälkeen ikkunaan.

### Miten Discord-palvelimelle lisätään ilmoituspainike?

Luo [tietopaneeli](./display.mdx) komennolla `/display public` ja ota käyttöön ”Ilmoitus”-ominaisuus. ”**Ilmianna jäsen**”-painike näkyy paneelin alla valitsemallasi kanavalla.

### Minne ilmoitukset saapuvat?

Ne lähetetään määrittämällesi ilmoituskanavalle tai, jos sellaista ei ole, yleiselle lokikanavallesi. Kanavan on oltava varattu moderaattoreille ja ylläpitäjille, jotta ilmoitusten käsittely onnistuu oikein.

### Mikä rooli mainitaan jokaisen ilmoituksen yhteydessä?

Määrittämäsi ilmoitusrooli tai `@everyone`. Ilman asetusta RaidProtect mainitsee `@here`.

### Saako ilmoittaja tiedon jatkosta?

Kyllä, oletuksena: hän saa yksityisviestin, kun hänen ilmoituksensa on käsitelty. Voit myös kertoa hänelle lopputuloksen ja moderaattorin nimen tai olla lähettämättä mitään [Ilmoittajan ilmoitus](#notify) -asetuksella.

### Voiko ilmoitetun jäsenen poistetut viestit nähdä?

Kyllä, jos ilmoitus koskee kohtaa ”**Viestit palvelimella**”: ketjuun otetaan kanavan viimeisimmät viestit, myös poistetut, enintään 30 minuutin ajalta (24 tuntia [Premium](/premium)-palvelimella).

### Miten vääriä ilmoituksia rajoitetaan?

Asetus ”**Vääret ilmoittajat**” kohdistuu jäseniin, joiden ilmoituksia hylätään säännöllisesti. Määrität rajan ja laskenta-ajan sekä toiminnon: ilmoita moderaattoreille, estä ilmoitukset, rankaise tai molemmat. Voit myös estää jäsenen manuaalisesti [`/block`-komennolla](./utilities.mdx#block).

### Ovatko RaidProtectin ilmoitukset ilmaisia?

Kyllä. Vain [luotettu rooli](#trusted-role) ja viestimuistin pidennys 24 tuntiin on varattu [Premium](/premium)-palvelimille.
