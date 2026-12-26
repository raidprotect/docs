---
title: "Discordin tervetuloviesti ja automaattiset roolit"
heading: "Saapuvat: toivota tervetulleeksi ja seulo uudet jäsenet"
sidebar_label: Saapuvat ja tervetuloviesti
description: "Toivota uudet jäsenet tervetulleiksi Discord-palvelimellesi viestillä ja kortilla, anna heille automaattinen rooli ja suodata uudet tilit pois."
keywords: ["tervetuloviesti", "liittymisviesti", "lähtöviesti", "autorole", "automaattinen rooli", "tilin ikä", "uudet tilit", "profiilikuva"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Uuden jäsenen pitää tuntea itsensä odotetuksi Discord-palvelimellasi ja saada oikea rooli, ilman että kenenkään tiimistäsi tarvitsee huolehtia siitä. RaidProtect lähettää hänelle **tervetuloviestin**, jossa on hänen nimellään oleva kortti, ja antaa hänelle **automaattiset roolit**. Se valvoo myös lisättyjä **botteja** ja pitää loitolla **tilit, jotka on luotu tätä tilaisuutta varten** ja joita käytetään usein [raideissa](/learn/discord-raid).

<InBrief>

- <BotIcon name="User" />**Mihin sitä käytetään:** toivottamaan jokainen uusi jäsen tervetulleeksi, antamaan hänelle roolit ja hylkäämään liian uudet tilit.
- <BotIcon name="Time" />**Oletuksena:** tervetuloviestiä ei lähetetä, ennen kuin olet valinnut kanavan.
- <BotIcon name="Settings" />**Mistä sen asetukset löytyvät:** <SettingsPath to={['Saapuvat']} />, [captchan](./captcha.md) ja [Auto RaidModen](./raid-mode.md) vierestä.

</InBrief>

## <BotIcon name="User" />Mitä tapahtuu, kun jäsen saapuu? {#working}

RaidProtect tarkistaa ensin tilin ja toivottaa sitten tervetulleeksi. Hylätty tili ei siis saa automaattista roolia eikä tervetuloviestiä.

1. **Se valvoo saapumista.** [Raid-tila](./raid-mode.md#action), [tilin vähimmäisikä](#minage) ja sitten [captcha](./captcha.md) toimivat, jos ne ovat käytössä.
2. **Se toivottaa jäsenen tervetulleeksi.** Kun jäsen on hyväksytty, hän saa [automaattiset roolinsa](#autorole) ja [tervetuloviestinsä](#welcome-message).

## <BotIcon name="ChannelText" />Tervetuloviesti {#welcome-message}

Tervetuloviesti lähetetään valitsemallesi kanavalle, kun jäsen hyväksytään palvelimelle. Siinä on kirjoittamasi teksti, jos olet kirjoittanut sellaisen, ja jokaiselle jäsenelle luotu **tervetulokortti**: hänen avatarinsa, ”Tervetuloa palvelimelle” ja palvelimen nimi sekä hänen jäsennumeronsa, botteja lukuun ottamatta.

<Settings start="welcome" />

### Tervetuloviestin ottaminen käyttöön {#welcome-config}

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa välilehti ”**Saapuvat**”.
3. Napsauta ”**Määritä**” kohdan ”**Tervetuloviesti**” vieressä.
4. Valitse kohdassa ”**Tervetulokanava**” tekstikanava, jolle viesti lähetetään. Kanavan valitseminen ottaa viestin käyttöön.

Tervetulokanava ei voi olla captchan, jailin, HoneyPotin eikä DISCONin kanava. Jos kanava poistetaan, asetus tyhjennetään.

Näkymän oikeassa yläkulmassa oleva kytkin ottaa tervetuloviestin käyttöön tai poistaa sen käytöstä. Viestin esikatselu näkyy näkymän alla ja päivittyy jokaisen muutoksen jälkeen.

Painike ”**Poista kanava**”, joka näkyy valitsimen alla, kun kanava on valittu, poistaa kanavan: viestiä ei silloin enää julkaista julkisesti, vain [captchan Activityn](./captcha.md#activity) tervetulokortti pysyy käytössä.

:::info
Bottien tunnistamiseen RaidProtect tarvitsee oikeuden **Hallinnoi palvelinta**. Ilman sitä tervetuloviestin näkymä varoittaa siitä, ja kortin numero sekä `{server.human_count}` laskevat myös botit.
:::

### Teksti ja muuttujat {#welcome-text}

<SettingsPath to={['Saapuvat', 'Tervetuloviesti', 'Viestin sisältö', 'Teksti']} />

Kirjoita viestisi kohtaan ”**Viesti 1**” (enintään 400 merkkiä viestiä kohti) ja vahvista. Jätä kaikki kentät tyhjiksi, jos haluat lähettää vain kortin: viesti lähtee silloin ilman tekstiä, ja kortti sekä [painikkeet](#welcome-buttons) näkyvät yksinään ilman värillistä palkkia.

<SettingsModal name="welcomeText" />

**Useita satunnaisesti valittavia viestejä:** täytä myös ”**Viesti 2**” vaihdellaksesi vastaanottoa. Jokainen saapuja saa yhden täytetyistä viesteistä satunnaisesti, ja näkymän esikatselu näyttää ensimmäisen. Ilmaisversiossa viestejä on 2 ja [Premiumilla](/premium) 4 (”**Viesti 3 (Premium)**” ja ”**Viesti 4 (Premium)**”).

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

<SettingsPath to={['Saapuvat', 'Tervetuloviesti', 'Viestin sisältö', 'Ulkoasu']} />

”**Ulkoasu**”-painike avaa ikkunan, jossa on kaksi asetusta:

<SettingsModal name="welcomeLook" />

| Asetus | Vaihtoehdot |
|---|---|
| ”**Viestin muoto**” | ”**Embed**” *(oletus)*: perinteinen muoto, teksti ja kortti embedissä. ”**Components V2**”: teksti, kortti ja painikkeet yhdessä lohkossa Discordin uudella ulkoasulla. |
| ”**Kortin tausta**” | ”**RaidProtect**” *(oletus)*: RaidProtectin liukuväri. ”**Yksivärinen vaalea**” tai ”**Yksivärinen tumma**”: yksivärinen tausta ilman liukuväriä. ”**Mukautettu väri**” (<PremiumTag />): valitsemasi väri värinvalitsimella ”**Taustaväri (premium)**”. |

Ilman Premiumia mukautettua väriä ei tallenneta, mutta muut valintasi tallennetaan.

### Asetukset {#welcome-mention}

<SettingsPath to={['Saapuvat', 'Tervetuloviesti', 'Asetukset']} />

Rivi ”**Asetukset**” tiivistää viestin asetukset. Napsauta ”**Säädä**” muuttaaksesi niitä ikkunassa:

<SettingsModal name="welcomeOptions" />

- ”**Mainitse jäsen**”, oletuksena valittu: maininta ilmoittaa jäsenelle, kun hänen tervetuloviestinsä julkaistaan. Se mainitsee vain saapujat, ei koskaan `@everyone`-ryhmää eikä rooleja.
- ”**Poista tervetuloviesti, jos jäsen lähtee pian**”, oletuksena ei valittu: jos jäsen poistuu palvelimelta 30 minuutin kuluessa (24 tunnin kuluessa [Premiumilla](/premium)), hänen tervetuloviestinsä poistetaan. Ryhmänä tapahtuvat poistumiset, esimerkiksi raidin jälkeen, käsitellään yhdessä.

### Painikkeet {#welcome-buttons}

<SettingsPath to={['Saapuvat', 'Tervetuloviesti', 'Hallinnoi painikkeita']} />

Viestin alle voi lisätä painikkeita, jotka johtavat palvelimen kanavalle, esimerkiksi ”Lue säännöt”. Valitse ”**Lisää painike**”, anna sille nimi ja valitse kanava, johon se linkittää.

Voit antaa sille myös **emojin**: tavallisen emojin tai tämän palvelimen emojin (`<:nimi:id>`, `:nimi:` tai sen tunnus). Virheellinen emoji ei estä tallennusta: painike luodaan ilman emojia.

Painikkeen muokkaamiseksi tai poistamiseksi valitse se samasta luettelosta.

Jos palvelimellasi on palvelinopas (Server Guide), jossa on toimintoja, ”**Hallinnoi painikkeita**” tarjoaa myös vaihtoehdon ”**Lisää palvelinoppaasta**” (”Käyttää palvelinoppaasi toimintoja”). Ikkuna ”**Palvelinoppaan painikkeet**” luettelee oppaan toiminnot: jokaisesta valitusta toiminnosta tulee painike sen kanavalle, toiminnon otsikolla ja emojilla. Jo olemassa oleva painike samalle kanavalle korvataan. Kokonaismäärä pysyy alla olevassa rajassa: sen ylittyessä mitään ei tallenneta, ja viesti ilmoittaa enimmäismäärän.

**Rajat:** 2 painiketta ilmaisversiossa, 4 painiketta [premium](/premium)-versiossa. Jos Premium päättyy, vain kaksi ensimmäistä painiketta jää näkyviin.

### Väri <span className="badge-premium">Premium</span> {#welcome-color}

<PremiumCard only compact>

Anna tervetuloviestille oma värisi: vasemman reunan palkki ja kortti saavat saman sävyn.

Napsauta kohdassa ”**Viestin sisältö**” kohtaa ”**Väri**” ja ota väri luettelosta tai valitse omasi kohdasta ”**Mukautettu väri**”.

Jos et valitse mitään, viesti saa [mukautetun bottisi](/premium) värin tai muuten oletusvärin.

</PremiumCard>

### Tulva ja raidit {#welcome-raid}

- **Ryhmittely:** kun monta jäsentä saapuu samaan aikaan, saapumiset ryhmitellään, jotta kanava ei täyty.
- **Tauko raidin aikana:** niin kauan kuin RaidProtectin [raid-tila](./raid-mode.md) tai [Join lock](./join-lock.mdx) on käytössä, tervetuloviestejä ei lähetetä.

## <BotIcon name="Role" />Automaattiset roolit {#autorole}

Automaattiset roolit annetaan jokaiselle uudelle jäsenelle heti saapumisen yhteydessä tai [captchan](./captcha.md) läpäisyn jälkeen, jos se on käytössä. Ne korvaavat captchan entisen automaattisen roolin, jonka asetus on siirretty automaattisesti.

<SettingsPath to={['Saapuvat', 'Automaattiset roolit']} />

Valitse yksi tai useampi rooli. Poistaaksesi kaikki automaattiset roolit napsauta ”**Palauta**”.

<Settings start="autorole" />

**Rajat:** 3 roolia ilmaisversiossa, 10 roolia [premium](/premium)-versiossa.

**Valitse roolit ilman oikeuksia:** saapuessa annettu rooli ei saisi antaa mitään valtaa. RaidProtect hylkää:

- integraation hallinnoimat roolit;
- roolit, jotka ovat sen tai sinun oman roolisi yläpuolella;
- roolit, jotka antavat moderointioikeuden;
- captchan vahvistamattoman roolin.

Se varoittaa, jos valittu rooli saa oikeuksia myöhemmin. Kun valitulla roolilla on hylättyjä oikeuksia, virheruudussa on painike ”**Poista nämä oikeudet**” (”**Korjaa @rooli**”, jos rooleja on useita), joka poistaa ne puolestasi. Ehdot ovat samat kuin [Tagirooleilla](./tag-role.md): oikeus **Hallinnoi rooleja**, korkeammalla oleva rooli eikä oikeutta, jota sinulla ei itselläsi ole.

:::warning
Jos palvelimesi käyttää automaattiseen rooliinsa toista bottia, se saattaa antaa roolin ennen captchaa. Korvaa se RaidProtectin automaattisilla rooleilla.
:::

## <BotIcon name="Bots" />Bottien saapuminen {#bots}

RaidProtectin **antibot** valvoo palvelimellesi liittyviä botteja.

<SettingsPath to={['Saapuvat', 'Botit']} />

- **Bottien roolit:** annetaan jokaiselle botille heti saapuessa [automaattisten roolien](#autorole) **sijaan**. Ilman valittua roolia botit saavat automaattiset roolit. **Rajat:** 1 rooli ilmaisversiossa, 15 [Premiumilla](/premium).
- **Poista luvattomat botit:** jokainen lisätty botti poistetaan, ellei sitä ole [sallittu](#bypass-bot) etukäteen. Oletuksena pois käytöstä.
- **Bottien saapumisen hallinta:** kuka voi ottaa poiston käyttöön tai pois käytöstä ja sallia botin komennolla `/bypass bot`.

| Bottien saapumisen hallinta | Kuka sen voi tehdä |
|---|---|
| ”**Vain omistaja**” | Palvelimen omistaja. |
| ”**Todennetut ylläpitäjät**” | Jäsenet, joilla on Ylläpitäjä-oikeus ja avoin [Authentication Manager](./authentication-manager.mdx) -istunto palvelimella. |
| ”**Ylläpitäjät**” | Jäsenet, joilla on Ylläpitäjä-oikeus, ilman istuntoa. |

Oletuksena se on vain omistaja palvelimilla, joilla RaidProtect oli jo, ja todennetut ylläpitäjät uusilla. Palvelimen omistaja voi sen aina, ja vain hän muuttaa tätä asetusta.

Bottien rooleiksi RaidProtect hylkää integraation hallinnoimat roolit, sen tai sinun oman roolisi yläpuolella olevat roolit sekä roolit, jotka antavat oikeuden **Ylläpitäjä**. Moderointioikeuden sisältävä rooli hyväksytään varoituksella: varaa se luotettaville boteille.

### Botin salliminen {#bypass-bot}

<Command name="/bypass bot [bot]" />

Tämä komento noudattaa [bottien saapumisen hallintaa](#bots): oletuksena sinun on oltava palvelimen omistaja tai todennettu ylläpitäjä. Korvaa `[bot]` sallittavalla botilla: se voi liittyä palvelimelle **kerran** seuraavan 10 minuutin aikana ilman, että se poistetaan. Ilman bottia komento luettelee tällä hetkellä sallitut botit. Jokainen lupa kirjataan lokeihisi.

:::info
RaidProtect tarvitsee oikeuden ”**Poista jäseniä palvelimelta**” ja botin roolin yläpuolella olevan roolin poistaakseen botin. Muuten loki kertoo siitä ja botti jää.
:::

## <BotIcon name="Calendar" />Tilin vähimmäisikä {#minage}

Raideissa käytetään usein juuri ennen luotuja tilejä. Vaadi uusien jäsenten Discord-tileiltä vähimmäisikä: liian uudet tilit poistetaan tai pidätetään. Suodatin koskee jokaista saapumista, ei vain raidin aikana.

<SettingsPath to={['Saapuvat', 'Tilin vähimmäisikä']} />

1. Valitse kohdassa ”**Tilin vähimmäisikä**” 2 tuntia, 12 tuntia, 1 päivä tai 2 päivää tai ”**Mukautettu arvo**” (esimerkiksi `0y 3d 1h`, enintään 10 vuotta).
2. Valitse kohdassa ”**Toiminto**”, mitä liian uusille tileille tapahtuu.

Poistaaksesi suodattimen käytöstä napsauta ”**Palauta**”. RaidProtect tarvitsee oikeuden `KICK_MEMBERS`.

<Settings start="minage" />

### Toiminnot {#minage-action}

| Toiminto | Vaikutus liian uuteen tiliin |
|---|---|
| ”**Poista palvelimelta**” (oletus) | Se poistetaan jokaisella yrityksellä, kunnes tili on riittävän vanha. |
| ”**Karanteeni vaadittuun ikään asti**” | Se pääsee sisään näkemättä palvelinta ([jail-roolin](./sanctions.mdx#jail) kautta) ja vapautuu karanteenista heti, kun sillä on vaadittu ikä, ilmoitettuna päivänä. |
| ”**Pidätä sisäänkäynnillä**” | Se jumittuu [captchaan](./captcha.md), jonka se voi ratkaista vasta iän täytyttyä. |

Tili saa yksityisviestin päivästä, jolloin sillä on pääsy palvelimelle. Poistot, karanteenit ja porttikiellot kirjataan lokikanavalle.

Kaksi toimintoa vaatii toisen asetuksen:

- ”**Karanteeni vaadittuun ikään asti**” vaatii Jail-roolin, joka määritetään välilehdellä ”**Moderointi**” > ”**Rangaistukset**”. Ilman sitä RaidProtect ehdottaa sen määrittämistä tai valitsemaan sen sijaan ”**Porttikielto vaadittuun ikään asti**”: tili poistuu palvelimelta ja sen porttikielto poistuu automaattisesti oikeana päivänä.
- ”**Pidätä sisäänkäynnillä**” vaatii käytössä olevan [captchan](./captcha.md).

### Liian uuden tilin salliminen {#bypass-minage}

<Command name="/bypass minage [user]" />

Korvaa `[user]` jäsenen [tunnuksella](../guides/id.mdx): hänellä on 10 minuuttia aikaa liittyä palvelimelle, ilman että vaadittu ikä estää häntä. Ilman käyttäjää komento näyttää tällä hetkellä sallittujen käyttäjien luettelon.

Komento poistaa myös liian uuden tilin karanteenin. `/unjail` ei poista sitä: se kertoo, mitä komentoa on käytettävä.

## Usein kysytyt kysymykset {#faq}

### Miten Discordiin saa tervetuloviestin?

RaidProtectilla anna `/settings`, avaa välilehti ”**Saapuvat**” ja napsauta ”**Määritä**” kohdan ”**Tervetuloviesti**” vieressä. Valitse kanava: viesti otetaan käyttöön oletustekstillä ja jäsenen nimellä olevalla kortilla. Voit sitten muuttaa [tekstiä](#welcome-text), [ulkoasua](#welcome-look) ja [painikkeita](#welcome-buttons).

### Miten Discordissa annetaan rooli automaattisesti uusille jäsenille?

Avaa `/settings`-komennossa välilehti ”**Saapuvat**”, napsauta ”**Määritä**” kohdan ”**Automaattiset roolit**” vieressä ja valitse roolit. Jokainen uusi jäsen saa ne heti saapuessaan tai [captchan](./captcha.md) läpäistyään, jos se on käytössä.

### Miksi tervetuloviestiä ei lähetetä?

Tarkista, että kytkin on päällä ja että kanava on valittu: jos kanava on poistettu, asetus tyhjennetään. Captchan kanssa viesti lähtee vasta captchan läpäisyn jälkeen. Se on myös tauolla raidin tai [Join lockin](./join-lock.mdx) aikana.

### Miten estän bottien lisäämisen Discord-palvelimelle?

Ota käyttöön ”**Poista luvattomat botit**” [bottien saapumisen](#bots) asetuksissa: jokainen lisätty botti poistetaan, ellet ole sallinut sitä ennen komennolla `/bypass bot [botti]`.

### Onko tervetuloviesti ilmainen?

Kyllä, kortin, 2 satunnaisesti valittavan viestin ja 2 painikkeen kanssa. [Premium](/premium) nostaa määrän 4 viestiin ja 4 painikkeeseen sekä lisää viestin värin ja mukautetun värin kortin taustalle.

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
