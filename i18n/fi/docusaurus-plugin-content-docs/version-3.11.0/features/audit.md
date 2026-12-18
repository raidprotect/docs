---
title: Tietoturvatarkastus
description: "RaidProtectin komento /audit analysoi Discord-palvelimesi turvallisuuden, löytää asetusten heikkoudet ja tarjoaa niiden korjaamista yhdellä napsautuksella."
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

<AuditMockup />

Komento `/audit` analysoi Discord-palvelimesi asetukset ja tunnistaa tietoturvan heikkoudet: liian väljät oikeudet, riittämätön vahvistustaso, [suojaamattomat ylläpitäjäroolit](/fi/learn/least-privilege) ja niin edelleen. Sen jälkeen se tarjoutuu korjaamaan useimmat ongelmat yhdellä napsautuksella.

Käytä komentoa: ```/audit```

:::info
Komento on varattu jäsenille, joilla on oikeus `Ylläpitäjä`. Raportti näkyy vain sinulle (vain sinulle näkyvä vastaus).
:::

## ❓ Tarkastuksen toiminta {#working}

RaidProtect antaa palvelimellesi **kokonaispisteet asteikolla 100**, arvosanan (**S**:stä **E**:hen) ja arvion: **Erinomainen** (90 tai enemmän), **Hyvä** (70 tai enemmän), **Parannettavaa** (40 tai enemmän) tai **Kriittinen** (alle 40).

Raportti on jaettu kolmeen luokkaan, joilla kullakin on omat pisteensä:

- **Palvelimen asetukset**
- **Roolit**
- **Kanavat**

Napsauta luokan ”**Tiedot**”-painiketta nähdäksesi jokaisen tarkistuksen tuloksen ja palaa raporttiin napsauttamalla ”**Takaisin**”. ”**Päivitä**”-painike käynnistää analyysin uudelleen muutostesi jälkeen.

### Tehtävät tarkistukset {#checks}

| Luokka | Tarkistus |
|---|---|
| Palvelimen asetukset | **Vahvistustaso** |
| Palvelimen asetukset | **Selkeän sisällön suodatin** |
| Palvelimen asetukset | **Kaksivaiheinen todennus (2FA) moderointiin** |
| Palvelimen asetukset | **Oletusilmoitukset** |
| Palvelimen asetukset | **Raid-hälytykset** |
| Palvelimen asetukset | **DM Lock (julkinen palvelin)** * |
| Palvelimen asetukset | **Bottien määrä** * |
| Roolit | **@everyone-oikeudet** |
| Roolit | **Itse hankittavat roolit** |
| Roolit | **Kutsuilla annettavat roolit** |
| Roolit | **Ylläpitäjäroolit** |
| Roolit | **Ylläpitäjä-botit** * |
| Kanavat | **@everyone-kanavaoikeudet** |
| Kanavat | **Tarpeettomat kanavaoikeudet** |
| Kanavat | **Tiimiroolien puheoikeudet** * |
| Kanavat | **Vanhat webhookit** * |

Tarkistukset, joissa on `*`, ovat **ohjeellisia**: ne näkyvät raportissa, mutta eivät vaikuta pisteisiin. **DM Lock (julkinen palvelin)** näkyy vain yhteisö- tai julkisilla palvelimilla.

Joitakin tarkennuksia näihin tarkistuksiin:

- **Itse hankittavat roolit**: koskee rooleja, jotka jäsen saa ilman moderaattoria, lähteen kera: Discordin perehdytys, RaidProtectin [automaattinen rooli](./onboarding.md#autorole), tehostus, tilaus, integraatio tai linkitetty rooli.
- **Tiimiroolien puheoikeudet**: rooli, jolla on moderointioikeus ja jolla on joillakin kanavilla puheoikeuksia (kirjoittaminen, puhuminen…), jotka on jo katettu muualla. Säilytämme ne, koska ne jättävät tiimille puheoikeuden [`/lock`](./channel-lock.md)-komennon tai [DISCONin](./discon.md) tason 1 aikana. Tarkista vain, että jokainen listattu rooli on todella tiimirooli: muuten se välttää lukitukset.

Jos RaidProtectilta puuttuu toimintaansa tarvittavia oikeuksia, pisteiden lisäksi näytetään erillinen varoitus. Tarkistus, joka vaatii puuttuvan oikeuden (esimerkiksi Hallinnoi webhookeja), merkitään arvioimattomaksi.

:::info
Jos RaidProtect ei näe joitakin palvelimesi kanavia, raportissa näkyy ”**Analyysi on vajaa**”-huomautus: näitä kanavia ei analysoida, ja pisteet koskevat vain muuta.
:::

## 🔧 Heikkouksien korjaus yhdellä napsautuksella {#fix}

Tarkistuksissa, jotka voidaan korjata automaattisesti, on ”**Korjaa**”-painike:

| Tarkistus | Tehtävä korjaus |
|---|---|
| Vahvistustaso | Asettaa palvelimen vahvistustasoksi **Keskitaso** (”Keskitaso” tai korkeampi läpäisee, ”Matala” antaa varoituksen, ”Ei mitään” hylkäyksen) |
| Selkeän sisällön suodatin | Ottaa suodattimen käyttöön **kaikille jäsenille** |
| Oletusilmoitukset | Asettaa oletusilmoituksiksi **vain @maininnat** |
| @everyone-oikeudet | Poistaa arkaluonteiset oikeudet @everyone-roolilta |
| Tarpeettomat kanavaoikeudet | Avaa siivottavien kanavien listan, sitten ”**Korjaa kaikki**” |

**Ylläpitäjärooleille** ei ole automaattista korjausta: tarkastus ehdottaa niiden suojaamista ”**Lisää**”- tai ”**Lisää kaikki**”-painikkeilla, jotka lisäävät ne [Authentication Manageriin](./authentication-manager.mdx).

:::warning
Korjausten tekemiseen RaidProtectilla on oltava oikeudet `Hallinnoi palvelinta` ja `Hallinnoi rooleja`.
:::

### Tarpeettomat kanavaoikeudet {#redundant}

Kanavaoikeus on **tarpeeton**, kun se ei muuta mitään: se on jo myönnetty palvelintasolla, jo myönnetty kanavan @everyone-oikeudella tai kyseessä on kielto ilman vaikutusta. Silloin oikeutta on muutettava useassa paikassa, jotta se todella vaikuttaa, mikä luo sokeita pisteitä.

Lista erittelee kanava kanavalta jokaisen oikeuden ja syyn, miksi se on tarpeeton:

- Kanavan ”**Ohita**”-painike poistaa kanavan listalta, pisteistä ja ”**Korjaa kaikki**”-toiminnosta. Voit palauttaa sen ”**Ohitetut kohteet**”-näkymästä.
- Kategorian korjaaminen korjaa myös siihen synkronoidut kanavat.
- **Ylläpitäjä**-roolin oikeudet on listattu erikseen kohdassa ”**Ei vaikutusta Ylläpitäjä-roolille**”: Discord ohittaa ne, emmekä poista niitä koskaan, koska ne tulevat voimaan, jos tämä rooli menettää Ylläpitäjä-oikeuden.

Analyysi ottaa huomioon käynnissä olevat lukitukset, jotka on tehty komennolla [`/lock`](./channel-lock.md) tai [DISCONilla](./discon.md).

## ✅ Tietoisen hälytyksen ohittaminen {#ignore}

Jotkin hälytykset vastaavat tietoisia valintoja: luotettu ylläpitäjärooli, oikeus, joka on tietoisesti jätetty `@everyone`-roolille, ja niin edelleen. ”**Merkitse kunnossa olevaksi**”-painike, joka on luokan tiedoissa, antaa valita kohteen ja ohittaa sen painikkeella ”**Ohita**”.

Ohitettu hälytys katoaa raportista eikä enää vaikuta pisteisiisi. Voit milloin tahansa tarkastella ohitettujen kohteiden listaa (”**Ohitetut kohteet**”-painike) ja palauttaa minkä tahansa niistä painikkeella ”**Palauta**” tai ”**Palauta kaikki**”.

## Usein kysytyt kysymykset {#faq}

### Miksi vahvistustaso ”Keskitaso” riittää?

Taso ”Keskitaso” sulkee jo pois alle 5 minuuttia sitten luodut tilit, mikä estää useimmat kertakäyttötilit. Siksi ”**Korjaa**”-painike asettaa tämän tason.

### Miksei tarkastus poista ylläpitäjäroolieni kanavaoikeuksia?

Discord ohittaa kanavaoikeudet roolilta, jolla on Ylläpitäjä-oikeus. Listaamme ne erikseen poistamatta niitä: ne tulevat takaisin voimaan, jos tämä rooli menettää Ylläpitäjä-oikeuden.

### Voinko jättää kanavan pois tarpeettomien oikeuksien analyysistä?

Kyllä: napsauta ”**Ohita**” kanavan vieressä tarpeettomien oikeuksien listassa. Kanava ei enää vaikuta pisteisiin, ja voit palauttaa sen ohitetuista kohteista.
