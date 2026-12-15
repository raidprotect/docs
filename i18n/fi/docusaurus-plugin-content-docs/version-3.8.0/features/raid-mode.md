---
title: Anti-raid
description: "RaidProtectin RaidMode estää välittömästi massaliittymiset Discord-palvelimellasi ja käynnistyy automaattisesti heti, kun epäilyttävä aalto havaitaan."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

{/* <RaidModeMockup /> : vanhentunut versiosta 3.5.0 (näyttää poiston palvelimelta RaidModen ainoana toimintona) */}

## RaidMode {#raid-mode}

RaidProtectin **RaidMode** on hätätoiminto, joka käsittelee uudet käyttäjät, jotka yrittävät liittyä palvelimellesi [epäilyttävän liittymisaallon](/fi/learn/discord-raid) aikana, enintään 24 tunnin ajan. Suojabottimme ottaa sen käyttöön itse heti, kun se havaitsee aallon, ja voit myös käynnistää sen käsin. Valitset itse, mitä saapujille tehdään: estetäänkö kutsut, poistetaanko heidät palvelimelta vai ohjataanko heidät [captchaan](./captcha.md). Jos haluat sulkea palvelimen pysyvästi uusilta jäseniltä, käytä [komentoa `/joinlock`](./join-lock.mdx).

### ❓ Miten RaidMode toimii? {#working}

- **Havaitseminen:** **Auto RaidMode** ottaa RaidModen käyttöön, kun palvelimellesi liittyy liian monta käyttäjää yhtä aikaa. Oletuksena se laukeaa 10 liittymisestä 10 sekunnin aikana.
- **Reagointi:** RaidModen aikana saapujia käsitellään valitsemasi [raidin aikaisen toiminnon](#action) mukaan. Myös tilit, jotka kuuluvat tilan käynnistäneeseen aaltoon, käsitellään: ne poistetaan palvelimelta tai ohjataan takaisin captchan taakse captcha-toiminnoilla.
- **Päättyminen:** RaidMode sammuu itsestään [määritetyn keston](#duration) jälkeen, oletuksena 5 minuutin kuluttua.
- **Lokit:** lokikanavalle lähetetään viesti jokaisesta käyttöönotosta ja käytöstä poistosta.
- **Vastaanotto:** [tervetuloviesti](./onboarding.md#welcome-message) vaikenee aallon ajaksi, jotta tervetulokanava ei täyty.

:::warning
Toiminnolla ”**Estä kutsut**” (oletus) Discordin yhteisötoiminnot ovat välttämättömiä RaidModelle. [Tarkista oppaastamme, onko yhteisö otettu käyttöön palvelimellasi.](../guides/community.md) Muut toiminnot toimivat ilman yhteisötilaa.
:::

#### Käyttöönotto {#enable}

Käyttäjä, jolla on oikeus poistaa jäseniä palvelimelta, voi ottaa RaidModen käyttöön käsin.

Käytä komentoa: ```/raidmode [status] [duration]```

- Ilman valintoja komento näyttää RaidModen tilan sekä painikkeen, jolla sen voi ottaa käyttöön tai poistaa käytöstä.
- Korvaa `[status]` arvolla **True** ottaaksesi sen käyttöön ja arvolla **False** poistaaksesi sen käytöstä.
- Korvaa `[duration]` haluamallasi kestolla (esimerkiksi `30m` tai `2h`, enintään 24 tuntia). Ilman kestoa käytämme Auto RaidModen kestoa.

Lokikanavalle lähetetään automaattisesti viesti, joka ilmoittaa käyttöönotosta. Käsin käynnistetty RaidMode käyttää samaa [toimintoa](#action) kuin Auto RaidMode.

#### Käytöstä poisto {#disable}

RaidMode sammuu itsestään keston päätyttyä. Voit myös pysäyttää sen aiemmin komennolla `/raidmode`, kun uhka on ohi. 😇

:::info
Komentoa `raidmode` voi [käyttää etuliitteellä](../guides/prefix.md).
:::

### 🚨 Automaattisen RaidModen määritys {#config}

Jos palvelimellesi liittyy usein paljon uusia jäseniä samanaikaisesti, kynnystä kannattaa muuttaa väärien hälytysten välttämiseksi. Kaikki asetukset ovat samassa näkymässä.

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa ”**Saapuvat**”-välilehti.
3. Napsauta ”**Auto RaidMode**”-kohdan vieressä olevaa ”**Määritä**”-painiketta.

Näkymän oikeassa yläkulmassa oleva kytkin ottaa Auto RaidModen käyttöön tai poistaa sen käytöstä. RaidProtect tarvitsee oikeuden `MANAGE_GUILD`.

<Settings start="antiraid" />

#### Jäsenmäärän kynnys {#threshold}

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa ”**Saapuvat**”-välilehti.
3. Napsauta ”**Auto RaidMode**”-kohdan vieressä olevaa ”**Määritä**”-painiketta.
4. Valitse kohdassa ”**Jäseniä / 10 sekuntia**” 10, 15, 20 tai 30 jäsentä tai ”**Mukautettu arvo**”.

Kynnystä lasketaan 10 sekunnin ikkunassa. Oletusarvo on 10 jäsentä.

:::note
Suosittelemme arvoa 10–20 jäsentä 10 sekunnissa, jotta järjestelmä toimii hyvin.
:::

#### RaidModen kesto {#duration}

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa ”**Saapuvat**”-välilehti.
3. Napsauta ”**Auto RaidMode**”-kohdan vieressä olevaa ”**Määritä**”-painiketta.
4. Valitse kohdassa ”**Kesto ennen sammumista**” 1, 2, 5 tai 10 minuuttia tai ”**Mukautettu arvo**” väliltä 10 sekuntia–24 tuntia (esimerkiksi `5m 30s`).

Oletuskesto on 5 minuuttia.

#### Toiminto raidin aikana {#action}

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa ”**Saapuvat**”-välilehti.
3. Napsauta ”**Auto RaidMode**”-kohdan vieressä olevaa ”**Määritä**”-painiketta.
4. Valitse kohdassa ”**Toimi raidin aikana**” toiminto, joka kohdistetaan saapujiin.

| Toiminto | Vaikutus saapujiin | Saatavuus |
|---|---|---|
| ”**Estä kutsut**” (oletus) | Discord sulkee palvelimen kutsut, eikä kukaan uusi pääse sisään. | Ilmainen, vaatii yhteisön |
| ”**Poista saapuvat**” | Jokainen saapuja poistetaan palvelimelta ja saa yksityisviestin, jossa häntä kehotetaan palaamaan, kun RaidMode on poistettu käytöstä. | [Premium](/fi/premium) |
| ”**Ohjaa captchaan**” | Saapujat suorittavat captchan sen sijaan, että heidät poistettaisiin palvelimelta. | Ilmainen, vaatii käytössä olevan captchan |
| ”**Captcha jäädytetty raidin ajaksi**” | Saapujat odottavat captchan takana ja suorittavat sen aallon jälkeen. | Ilmainen, vaatii käytössä olevan captchan |

:::tip
Captcha-toiminnoilla aseta [captchan laukaisu](./captcha.md#trigger) tilaan **Automaattinen**: silloin captcha vaaditaan vain raidien aikana, ja saapujat pääsevät muulloin suoraan sisään.
:::

#### Poistotila <span className="badge-premium">Premium</span> {#kick-mode}

Entinen ”**Poistotila**”-kytkin on nyt [raidin aikaisen toiminnon](#action) vaihtoehto ”**Poista saapuvat**”. Se on edelleen varattu [**Premium**](/fi/premium)-palvelimille ja toimii ilman Discordin yhteisöä. Jos Premium päättyy, toiminto palaa vaihtoehtoon ”**Estä kutsut**”. Samoin captcha-toiminto, jonka captcha ei ole käytettävissä, palaa tavalliseen tilaan (aalto poistetaan palvelimelta, sitten kutsut estetään), ei koskaan poistoon.

#### Yksityisviestien sulkeminen automaattisesti {#close-dm}

Voit määrittää **Auto RaidModen** **sulkemaan palvelimen yksityisviestit automaattisesti** heti, kun se käynnistyy. Tämä lisää suojakerroksen raidin ajaksi: uudet tilit eivät voi enää ottaa yksityisesti yhteyttä jäseniisi [kalastellakseen](/fi/learn/token-grabber) heidän tietojaan tai huijatakseen heitä.

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa ”**Saapuvat**”-välilehti.
3. Napsauta ”**Auto RaidMode**”-kohdan vieressä olevaa ”**Määritä**”-painiketta.
4. Napsauta ”**Sulje yksityisviestit**”-kohdan vieressä olevaa ”**Ota käyttöön**”-painiketta.

Kun RaidMode päättyy, yksityisviestit palaavat aiempaan asetukseensa.

:::info
Tämä vaihtoehto koskee vain toimintoa ”**Estä kutsut**”, joka käyttää Discordin turvallisuustoimia. Se täydentää [pysyvää yksityisviestien sulkemista](./dm-lock.mdx): ilman pysyvää sulkemista yksityisviestit suljetaan vain raidin ollessa käynnissä.
:::

### 🎫 RaidModen ohitus {#bypass-raid}

Odotatko oikeaa jäsentä, vaikka raid on käynnissä? Salli hänen liittyä RaidModesta huolimatta:

Käytä komentoa: ```/bypass raid [user]```

Korvaa `[user]` halutulla [tunnuksella](../guides/id.mdx). Tällä käyttäjällä on 10 minuuttia aikaa liittyä palvelimeen niin, ettei RaidMode poista häntä. Voit myös käyttää komentoa ilman käyttäjää nähdäksesi ohituslistan nykyiset käyttäjät (enintään 7 käyttäjää samanaikaisesti).

:::warning
RaidModen ohitus koskee vain toimintoa ”**Poista saapuvat**”: kutsutasolla estettyä käyttäjää ei voi ohittaa. Käytä captcha-toiminnoilla sen sijaan [captchan ohitusta](./captcha.md#bypass).
:::

## Vähimmäisikä {#minage}

Tilin vähimmäisiällä on oma osionsa sivulla [Saapujat ja vastaanotto](./onboarding.md#minage): iän asetus, toiminnon valinta (poisto palvelimelta, jail vaaditun iän täyttymiseen asti, pidätys sisäänkäynnillä) ja ohitus.

### 🎂 Tilin vähimmäisiän ohitus {#bypass-minage}

Käytä komentoa ```/bypass minage [user]```, joka on kuvattu kohdassa [vähimmäisiän ohitus](./onboarding.md#bypass-minage).

## Usein kysytyt kysymykset {#faq}

### Käynnistyykö RaidMode automaattisesti?

Kyllä. Oletuksena otamme RaidModen käyttöön heti, kun palvelimellesi liittyy 10 käyttäjää 10 sekunnin aikana. Tämä kynnys on muutettavissa Auto RaidModen asetuksissa.

### Mitä RaidMode tekee uusille saapujille?

Se riippuu valitusta toiminnosta: kutsujen esto (oletus), saapujien poisto palvelimelta ([Premium](/fi/premium)), saapujien ohjaus captchaan tai saapujien odotus jäädytetyn captchan takana aallon loppuun asti.

### Miten RaidModen voi ottaa käyttöön käsin?

Käyttäjä, jolla on oikeus poistaa jäseniä palvelimelta, antaa komennon `/raidmode`. Lokikanavalle lähetetään sitten viesti, joka ilmoittaa käyttöönotosta, ja valittu toiminto kohdistuu saapujiin.

### Sammuuko RaidMode itsestään?

Kyllä. Se sammuu komennossa `/raidmode` valitun keston jälkeen tai muuten Auto RaidModen keston jälkeen (oletuksena 5 minuuttia, enintään 24 tuntia). Voit pysäyttää sen aiemmin samalla komennolla.

### Pitääkö Discordin yhteisö ottaa käyttöön?

Vain toiminnolle ”**Estä kutsut**”, joka käyttää Discordin kutsujen sulkemista. Toiminnot ”**Poista saapuvat**”, ”**Ohjaa captchaan**” ja ”**Captcha jäädytetty raidin ajaksi**” toimivat ilman sitä.

### Voiko oikean jäsenen päästää liittymään raidin aikana?

Kyllä, komennolla `/bypass raid [user]`, kun toiminto on ”**Poista saapuvat**”: jäsenellä on silloin 10 minuuttia aikaa liittyä niin, ettei häntä poisteta (enintään 7 ohituskäyttäjää samanaikaisesti). Käytä captcha-toiminnoilla komentoa `/bypass captcha [user]`.
