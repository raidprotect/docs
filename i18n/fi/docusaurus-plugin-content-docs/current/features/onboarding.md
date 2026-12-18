---
title: Saapujat ja vastaanotto
description: "RaidProtectin vastaanotto toivottaa uudet jäsenet tervetulleiksi Discord-palvelimellesi, antaa heille roolit ja suodattaa liian uudet tilit."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtectin **vastaanotto** huolehtii Discord-palvelimesi uusista jäsenistä heti heidän saapuessaan: **tervetuloviesti** ja heidän nimellään varustettu kortti, **automaattiset roolit** sekä **tilin vähimmäisikä**, joka pitää loitolla tilit, jotka on luotu tilaisuutta varten ja joita käytetään usein [raideissa](/fi/learn/discord-raid). Nämä kolme asetusta löytyvät komennon `/settings` välilehdeltä ”**Saapuvat**” [captchan](./captcha.md) ja [Auto RaidModen](./raid-mode.md) vierestä.

## ❓ Miten tämä toimii? {#working}

Kun käyttäjä liittyy palvelimellesi, [raid-tila](./raid-mode.md#action), [tilin vähimmäisikä](#minage) ja sen jälkeen [captcha](./captcha.md) ovat voimassa ennen hänen hyväksymistään. Hyväksymisen jälkeen hän saa [automaattiset roolinsa](#autorole) ja [tervetuloviestinsä](#welcome-message).

## 👋 Tervetuloviesti {#welcome-message}

Tervetuloviesti lähetetään valitsemallesi kanavalle, kun jäsen hyväksytään palvelimelle. Siinä on jokaiselle jäsenelle luotu **tervetulokortti** (hänen avatarinsa, ”Tervetuloa palvelimelle” ja palvelimen nimi sekä hänen jäsennumeronsa ilman botteja), ja sitä edeltää kirjoittamasi teksti, jos olet kirjoittanut sellaisen. Bottien tunnistamiseen RaidProtect tarvitsee oikeuden **Hallinnoi palvelinta**: ilman sitä tervetuloviestin näkymä varoittaa sinua, ja kortin numero sekä `{server.human_count}` laskevat myös botit.

<Settings start="welcome" />

### Tervetuloviestin ottaminen käyttöön {#welcome-config}

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa välilehti ”**Saapuvat**”.
3. Napsauta ”**Määritä**” kohdan ”**Tervetuloviesti**” vieressä.
4. Valitse kohdassa ”**Tervetulokanava**” tekstikanava, jolle viesti lähetetään. Kanavan valitseminen ottaa viestin käyttöön.

Painike ”**Poista kanava**”, joka näkyy valitsimen alla, kun kanava on valittu, poistaa kanavan: viestiä ei silloin enää julkaista julkisesti, vain [captchan Activityn](./captcha.md#activity) tervetulokortti pysyy käytössä.

Näkymän oikeassa yläkulmassa oleva kytkin ottaa tervetuloviestin käyttöön tai poistaa sen käytöstä. Viestin esikatselu näkyy näkymän alla ja päivittyy jokaisen muutoksen jälkeen.

:::info
Tervetulokanava ei voi olla captchan, jailin, HoneyPotin eikä DISCONin kanava. Jos kanava poistetaan, asetus tyhjennetään.
:::

### Teksti ja muuttujat {#welcome-text}

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa välilehti ”**Saapuvat**”.
3. Napsauta ”**Määritä**” kohdan ”**Tervetuloviesti**” vieressä.
4. Napsauta kohdassa ”**Viestin sisältö**” ”**Teksti**”.
5. Kirjoita viestisi kenttään ”**Viesti 1**” (enintään 400 merkkiä viestiä kohden) ja vahvista. Jätä kaikki kentät tyhjiksi, jos haluat lähettää vain kortin: viesti lähtee silloin ilman tekstiä, ja kortti ja [painikkeet](#welcome-buttons) näkyvät yksin ilman värillistä palkkia.

<SettingsModal name="welcomeText" />

**Useita satunnaisesti valittavia viestejä:** täytä myös ”**Viesti 2**” vaihdellaksesi vastaanottoa. Jokainen saapuja saa yhden täytetyistä viesteistä satunnaisesti, ja näkymän esikatselu näyttää ensimmäisen. Ilmaisversiossa viestejä on 2 ja [Premiumilla](/fi/premium) 4 (”**Viesti 3 (Premium)**” ja ”**Viesti 4 (Premium)**”).

Niin kauan kuin et ole koskaan asettanut tekstiä, viesti käyttää oletustekstiä ”Tervetuloa `{user.mention}` palvelimelle **`{server.name}`**! 🎉” palvelimen kielellä. Voit käyttää seuraavia muuttujia:

| Muuttuja | Korvataan |
|---|---|
| `{user.mention}` | Jäsenen maininnalla |
| `{user.name}` | Hänen käyttäjänimellään |
| `{user.displayname}` | Hänen näyttönimellään |
| `{user.id}` | Hänen [tunnuksellaan](../guides/id.mdx) |
| `{user.created}` | Hänen tilinsä luontipäivällä suhteellisessa muodossa (esimerkiksi ”3 vuotta sitten”) |
| `{server.name}` | Palvelimen nimellä |
| `{server.member_count}` | Palvelimen jäsenmäärällä |
| `{server.human_count}` | Palvelimen jäsenmäärällä ilman botteja |
| `{server.id}` | Palvelimen tunnuksella |

:::tip
`{user.created}` auttaa tiimiäsi huomaamaan yhdellä silmäyksellä saman päivän aikana luodun tilin, esimerkiksi: ”Tervetuloa `{user.mention}`, tili luotu `{user.created}`.”
:::

### Ulkoasu {#welcome-look}

Painike ”**Ulkoasu**” kohdassa ”**Viestin sisältö**” avaa ikkunan, jossa on kaksi asetusta:

<SettingsModal name="welcomeLook" />

| Asetus | Vaihtoehdot |
|---|---|
| ”**Viestin muoto**” | ”**Embed**” *(oletus)*: perinteinen muoto, teksti ja kortti embedissä. ”**Components V2**”: teksti, kortti ja painikkeet yhdessä lohkossa Discordin uudella ulkoasulla. |
| ”**Kortin tausta**” | ”**RaidProtect**” *(oletus)*: RaidProtectin liukuväri. ”**Yksivärinen vaalea**” tai ”**Yksivärinen tumma**”: yksivärinen tausta ilman liukuväriä. ”**Mukautettu väri**” (**Premium**): valitsemasi väri värinvalitsimella ”**Taustaväri (premium)**”. |

Ilman Premiumia mukautettua väriä ei tallenneta, mutta muut valintasi tallennetaan.

### Asetukset {#welcome-mention}

Rivi ”**Asetukset**” tiivistää viestin asetukset. Napsauta ”**Säädä**” muuttaaksesi niitä ikkunassa:

<SettingsModal name="welcomeOptions" />

- ”**Mainitse jäsen**”, oletuksena valittu: maininta ilmoittaa jäsenelle, kun hänen tervetuloviestinsä julkaistaan. Se mainitsee vain saapujat, ei koskaan @everyone-ryhmää eikä rooleja.
- ”**Poista tervetuloviesti, jos jäsen lähtee pian**”, oletuksena ei valittu: jos jäsen poistuu palvelimelta 30 minuutin kuluessa (24 tunnin kuluessa [Premiumilla](/fi/premium)), hänen tervetuloviestinsä poistetaan. Ryhmänä tapahtuvat poistumiset, esimerkiksi raidin jälkeen, käsitellään yhdessä.

### Painikkeet {#welcome-buttons}

Voit lisätä viestin alle painikkeita, jotka johtavat palvelimen kanavalle, esimerkiksi ”Lue säännöt”.

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa välilehti ”**Saapuvat**”.
3. Napsauta ”**Määritä**” kohdan ”**Tervetuloviesti**” vieressä.
4. Valitse kohdassa ”**Hallinnoi painikkeita**” ”**Lisää painike**”.
5. Anna painikkeelle nimi, valitse linkitettävä kanava ja halutessasi **emoji**: tavallinen emoji tai tämän palvelimen emoji (`<:nimi:tunnus>`, `:nimi:` tai sen tunnus). Virheellinen emoji ei estä tallennusta: painike luodaan ilman emojia.

Painikkeen muokkaamiseksi tai poistamiseksi valitse se samasta luettelosta.

Jos palvelimellasi on palvelinopas (Server Guide), jossa on toimintoja, ”**Hallinnoi painikkeita**” tarjoaa myös vaihtoehdon ”**Lisää palvelinoppaasta**” (”Käyttää palvelinoppaasi toimintoja”). Ikkuna ”**Palvelinoppaan painikkeet**” luettelee oppaan toiminnot: jokaisesta valitusta toiminnosta tulee painike sen kanavalle, toiminnon otsikolla ja emojilla. Jo olemassa oleva painike samalle kanavalle korvataan. Kokonaismäärä pysyy alla olevassa rajassa: sen ylittyessä mitään ei tallenneta, ja viesti ilmoittaa enimmäismäärän.

**Rajat:** 2 painiketta ilmaisversiossa, 4 painiketta [premium](/fi/premium)-versiossa. Jos Premium päättyy, vain kaksi ensimmäistä painiketta jää näkyviin.

### Väri <span className="badge-premium">Premium</span> {#welcome-color}

[Premiumilla](/fi/premium) napsauta kohdassa ”**Viestin sisältö**” ”**Väri**” valitaksesi viestin vasemmalla puolella olevan palkin värin: luettelosta RaidProtectin väri tai mikä tahansa väri värinvalitsimella ”**Mukautettu väri**”. Jos muutat sitä, se korvaa luettelon värin. Ilman valintaa viesti käyttää botin lempinimen väriä, jos olet [mukauttanut](/fi/premium) sen, muuten oletusväriä. Tervetulokortti saa saman värisävyn.

### Tulva ja raidit {#welcome-raid}

- **Ryhmittely:** kun monta jäsentä saapuu samaan aikaan, saapumiset ryhmitellään, jotta kanava ei täyty.
- **Tauko raidin aikana:** niin kauan kuin RaidProtectin [raid-tila](./raid-mode.md) tai [Join lock](./join-lock.mdx) on käytössä, tervetuloviestejä ei lähetetä.

## 🏷️ Automaattiset roolit {#autorole}

Automaattiset roolit annetaan jokaiselle uudelle jäsenelle heti saapumisen yhteydessä tai [captchan](./captcha.md) läpäisyn jälkeen, jos se on käytössä. Ne korvaavat captchan entisen automaattisen roolin, jonka asetus on siirretty automaattisesti.

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa välilehti ”**Saapuvat**”.
3. Napsauta ”**Määritä**” kohdan ”**Automaattiset roolit**” vieressä.
4. Valitse yksi tai useampi rooli.

Poistaaksesi kaikki automaattiset roolit napsauta ”**Palauta**”.

<Settings start="autorole" />

**Rajat:** 3 roolia ilmaisversiossa, 10 roolia [premium](/fi/premium)-versiossa.

:::warning
Valitse roolit ilman oikeuksia: saapuessa annettavan roolin ei pitäisi antaa mitään valtaa. RaidProtect hylkää integraation hallinnoimat roolit, roolit, jotka ovat sen oman tai sinun roolisi yläpuolella, roolit, jotka antavat moderointioikeuden, sekä captchan vahvistamattoman roolin. Se varoittaa sinua, jos valittu rooli saa myöhemmin oikeuksia. Kun valitulla roolilla on kiellettyjä oikeuksia, virheilmoituksessa on painike ”**Poista nämä oikeudet**” (”**Korjaa @rooli**”, jos rooleja on useita), joka poistaa ne puolestasi samoilla ehdoilla kuin [tagiroolin](./tag-role.md) kohdalla: oikeus **Hallinnoi rooleja**, korkeammalla oleva rooli, eikä oikeutta, jota sinulla itselläsi ei ole.
:::
:::info
Jos palvelimesi käyttää automaattiseen rooliinsa toista bottia, se saattaa antaa roolin ennen captchaa. Korvaa se RaidProtectin automaattisilla rooleilla.
:::

## 🤖 Bottien saapuminen {#bots}

Tämä on RaidProtectin **antibot**: se valvoo palvelimellesi liittyviä botteja.

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa välilehti ”**Saapuvat**”.
3. Napsauta ”**Määritä**” kohdan ”**Botit**” vieressä.

- **Bottien roolit**: annetaan jokaiselle botille heti saapuessa **[automaattisten roolien](#autorole) sijaan**. Jos roolia ei ole valittu, botit saavat automaattiset roolit. **Rajat:** 1 rooli ilmaisversiossa, 15 [Premiumilla](/fi/premium).
- **Poista luvattomat botit**: jokainen lisätty botti poistetaan palvelimelta, ellei sitä ole [sallittu](#bypass-bot) etukäteen. Oletuksena pois käytöstä.
- **Bottien saapumisen hallinta**: kuka voi ottaa poiston käyttöön tai pois käytöstä ja sallia botin komennolla `/bypass bot`: ”**Vain omistaja**”, ”**Todennetut ylläpitäjät**” (Ylläpitäjä-oikeus ja palvelimella avoin [Authentication Manager](./authentication-manager.mdx) -istunto) tai ”**Ylläpitäjät**” (Ylläpitäjä-oikeus riittää). Palvelimen omistaja voi aina, ja vain hän muuttaa tätä asetusta. Oletus: vain omistaja palvelimilla, joilla RaidProtect oli jo, todennetut ylläpitäjät uusilla.

RaidProtect hylkää integraation hallinnoimat roolit, roolit, jotka ovat sen oman tai sinun roolisi yläpuolella, sekä roolit, jotka antavat oikeuden **Ylläpitäjä**. Rooli, jolla on moderointioikeus, hyväksytään varoituksen kanssa: varaa se luotettaville boteille.

### Botin salliminen {#bypass-bot}

Käytä komentoa: ```/bypass bot [bot]```

Korvaa `[bot]` sallittavalla botilla: se voi liittyä palvelimelle **kerran** seuraavien 10 minuutin aikana ilman, että se poistetaan. Ilman bottia komento luettelee tällä hetkellä sallitut botit. Jokainen lupa kirjataan lokeihisi.

:::info
RaidProtect tarvitsee oikeuden ”**Poista jäseniä palvelimelta**” ja botin roolin yläpuolella olevan roolin poistaakseen botin. Muuten loki kertoo siitä ja botti jää.
:::

## 🎂 Tilin vähimmäisikä {#minage}

Turvallisuuden parantamiseksi voit vaatia uusien jäsenten Discord-tileille vähimmäisiän. Juuri ennen raidia luodut tilit eivät pääse sisään. Suodatin koskee jokaista saapumista.

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa välilehti ”**Saapuvat**”.
3. Napsauta ”**Määritä**” kohdan ”**Tilin vähimmäisikä**” vieressä.
4. Valitse kohdassa ”**Tilin vähimmäisikä**” 2 tuntia, 12 tuntia, 1 päivä tai 2 päivää tai ”**Mukautettu arvo**” (esimerkiksi `0v 3d 1h`, enintään 10 vuotta).
5. Valitse kohdassa ”**Toiminto**”, mitä liian uusille tileille tapahtuu.

Poistaaksesi suodattimen käytöstä napsauta ”**Palauta**”. RaidProtect tarvitsee oikeuden `KICK_MEMBERS`.

<Settings start="minage" />

### Toiminnot {#minage-action}

| Toiminto | Vaikutus liian uuteen tiliin |
|---|---|
| ”**Poista palvelimelta**” (oletus) | Se poistetaan jokaisella yrityksellä, kunnes tili on riittävän vanha. |
| ”**Karanteeni vaadittuun ikään asti**” | Se pääsee sisään näkemättä palvelinta ([jail-roolin](./sanctions.mdx#jail) kautta) ja vapautuu karanteenista heti, kun sillä on vaadittu ikä, ilmoitettuna päivänä. |
| ”**Pidätä sisäänkäynnillä**” | Se jumittuu [captchaan](./captcha.md), jonka se voi ratkaista vasta iän täytyttyä. |

Tili saa yksityisviestin päivästä, jolloin sillä on pääsy palvelimelle. Poistot, karanteenit ja porttikiellot kirjataan lokikanavalle.

:::info
- ”**Karanteeni vaadittuun ikään asti**” vaatii jail-roolin, joka määritetään välilehdellä ”**Moderointi**” > ”**Rangaistukset**”. Ilman sitä RaidProtect ehdottaa sen määrittämistä tai vaihtoehtoa ”**Porttikielto vaadittuun ikään asti**”: tili poistuu palvelimelta ja sen porttikielto puretaan automaattisesti oikeana päivänä.
- ”**Pidätä sisäänkäynnillä**” vaatii käytössä olevan [captchan](./captcha.md).
:::

### 🎫 Vähimmäisiän ohitus {#bypass-minage}

Käytä komentoa: ```/bypass minage [user]```

Korvaa `[user]` halutulla [tunnuksella](../guides/id.mdx): hänellä on 10 minuuttia aikaa liittyä palvelimelle ilman, että vaadittu ikä estää häntä. Voit myös käyttää komentoa määrittämättä käyttäjää nähdäksesi ohituksen saaneiden käyttäjien nykyisen luettelon. Komento purkaa myös liian uuden tilin karanteenin. `/unjail` ei pura sitä: se kertoo, mitä komentoa on käytettävä.

## Usein kysytyt kysymykset {#faq}

### Milloin tervetuloviesti lähetetään?

Kun jäsen hyväksytään: heti saapuessaan, jos captcha ei koske häntä, muuten captchan läpäisyn jälkeen. Sitä ei lähetetä raidin tai Join lockin aikana.

### Voiko tervetulokortin poistaa?

Ei, tervetulokortti liitetään jokaiseen tervetuloviestiin. Voit sen sijaan vaihtaa sen taustan [Ulkoasussa](#welcome-look): RaidProtectin liukuväri, yksivärinen vaalea tai tumma tausta tai valitsemasi väri Premiumilla.

### Montako automaattista roolia voi antaa?

3 roolia ilmaisversiossa ja 10 Premiumilla. Roolit, joilla on moderointioikeus, hylätään.

### Annetaanko automaattiset roolit ennen captchaa?

Ei. Kun captcha koskee jäsentä, hänen automaattiset roolinsa annetaan captchan läpäisyn jälkeen.

### Mikä vähimmäisikä kannattaa valita?

Muutaman tunnin ja yhden päivän välinen arvo riittää torjumaan useimmat raidia varten luodut tilit häiritsemättä oikeita jäseniä. [Komento `/setup`](../setup.md) asettaa oletukseksi 6 tuntia.

### Annetaanko liian uudelle tilille porttikielto?

Ei, ei oletuksena: se poistetaan palvelimelta jokaisella yrityksellä. Voit myös asettaa sen karanteeniin vaadittuun ikään asti tai pidättää sen captchan taakse. Väliaikainen porttikielto on vain varakeino, kun jail-roolia ei ole määritetty.
