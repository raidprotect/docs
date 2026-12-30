---
title: "Discordin tietoturvatarkistus: palvelimen suojaus"
heading: "Tietoturvatarkistus: löydä palvelimesi heikkoudet"
sidebar_label: Tietoturvatarkistus
description: "Tarkista Discord-palvelimesi turvallisuus komennolla /audit: pisteet sadasta, luettelo puutteista ja painike, joka korjaa useimmat."
keywords: ["onko palvelin turvallinen", "turvatarkistus", "vaaralliset oikeudet", "haavoittuvuudet", "tietoturva-aukot", "diagnoosi"]
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

Yksi ylimääräinen oikeus `@everyone`-roolilla tai [suojaamaton ylläpitäjärooli](/learn/least-privilege) riittää vaarantamaan Discord-palvelimen, ja nämä puutteet jäävät helposti huomaamatta. RaidProtectin **tietoturvatarkistus** analysoi palvelimesi asetukset, luettelee puutteet ja ehdottaa useimpien korjaamista yhdellä napsautuksella.

<AuditMockup />

<InBrief>

- <BotIcon name="Search" />**Mihin sitä käytetään:** löytämään palvelimesi vaaralliset asetukset ja korjaamaan ne.
- <BotIcon name="TrendingUp" />**Tulos:** pisteet sadasta ja arvosana S:stä E:hen.
- <BotIcon name="SupportsCommand" />**Komento:** `/audit`

</InBrief>

## <BotIcon name="Search" />Tietoturvatarkistuksen suorittaminen {#working}

<Command name="/audit" />

Vain sinä näet raportin (tilapäinen vastaus). RaidProtect antaa palvelimellesi **kokonaispisteet sadasta**, arvosanan (**S**:stä **E**:hen) ja arvion:

| Pisteet | Arvio |
|---|---|
| 90 tai enemmän | **Erinomainen** |
| 70 tai enemmän | **Hyvä** |
| 40 tai enemmän | **Parannettavaa** |
| Alle 40 | **Kriittinen** |

Raportti on jaettu kolmeen luokkaan, joilla kullakin on omat pisteensä: **Palvelimen asetukset**, **Roolit** ja **Kanavat**.

- ”**Tiedot**” näyttää luokan jokaisen tarkistuksen tuloksen.
- ”**Takaisin**” palaa raporttiin.
- ”**Päivitä**” suorittaa analyysin uudelleen muutostesi jälkeen.

### Tehtävät tarkistukset {#checks}

**Suuntaa antavat** tarkistukset näkyvät raportissa, mutta eivät vaikuta pisteisiin.

| Luokka | Lasketaan pisteisiin | Suuntaa antavat |
|---|---|---|
| **Palvelimen asetukset** | Vahvistustaso, selkeän sisällön suodatin, kaksivaiheinen tunnistautuminen (2FA) moderointiin, oletusilmoitukset, raid-hälytykset | YV-lukko (julkinen palvelin), bottien määrä |
| **Roolit** | `@everyone`-oikeudet, itse otettavat roolit, kutsuilla annettavat roolit, ylläpitäjäroolit | Ylläpitäjäbotit |
| **Kanavat** | `@everyone`-kanavaoikeudet, tarpeettomat kanavaoikeudet | Tiimiroolien puheoikeudet, vanhat [webhookit](/learn/discord-webhook) |

Joitakin tarkennuksia näihin tarkistuksiin:

- **YV-lukko (julkinen palvelin):** näkyy vain yhteisö- tai julkisilla palvelimilla.
- **Itse otettavat roolit:** roolit, jotka jäsen saa ilman moderaattoria. Raportti kertoo lähteen: Discordin tervetulo-oppaan, RaidProtectin [automaattisen roolin](./onboarding.md#autorole), boostin, tilauksen, integraation tai linkitetyn roolin.
- **Tiimiroolien puheoikeudet:** rooli, jolla on moderointioikeus ja jolla on joillakin kanavilla puheoikeuksia (kirjoittaa, puhua…), jotka on jo katettu muualla. Säilytämme ne, koska ne jättävät tiimille puheoikeuden [`/lock`](./channel-lock.md)-komennon aikana tai [DISCONin](./discon.md) tasolla 1. Tarkista, että jokainen listattu rooli on todella tiimirooli: muuten se pääsee lukituksista.

### Kun tarkistus ei näe kaikkea {#incomplete}

- **Puuttuva oikeus:** jos RaidProtectilta puuttuu oikeuksia toimiakseen oikein, pisteiden lisäksi näytetään varoitus. Tarkistus, joka vaatii puuttuvaa oikeutta (esimerkiksi Hallinnoi webhookeja), ilmoitetaan arvioimattomaksi.
- **Näkymätön kanava:** jos RaidProtect ei näe joitakin kanavia, raportissa on ruutu ”**Analyysi on vajaa**”. Näitä kanavia ei analysoida, ja pisteet koskevat vain muuta.

## <BotIcon name="Custom" />Korjaa puutteet yhdellä napsautuksella {#fix}

Tarkistuksissa, jotka voidaan korjata automaattisesti, on ”**Korjaa**”-painike:

| Tarkistus | Tehtävä korjaus |
|---|---|
| Vahvistustaso | Asettaa palvelimen vahvistustasoksi **Keskitaso** (”Keskitaso” tai korkeampi läpäisee, ”Matala” antaa varoituksen, ”Ei mitään” hylkäyksen) |
| Selkeän sisällön suodatin | Ottaa suodattimen käyttöön **kaikille jäsenille** |
| Oletusilmoitukset | Asettaa oletusilmoituksiksi **vain @maininnat** |
| `@everyone`-oikeudet | Poistaa arkaluonteiset oikeudet `@everyone`-roolilta |
| Tarpeettomat kanavaoikeudet | Avaa siivottavien kanavien listan, sitten ”**Korjaa kaikki**” |

**Ylläpitäjärooleille** ei ole automaattista korjausta: tarkastus ehdottaa niiden suojaamista ”**Lisää**”- tai ”**Lisää kaikki**”-painikkeilla, jotka lisäävät ne [Authentication Manageriin](./authentication-manager.mdx).

:::warning
Korjausten tekemiseen RaidProtectilla on oltava oikeudet `Hallinnoi palvelinta` ja `Hallinnoi rooleja`.
:::

### Tarpeettomat kanavaoikeudet {#redundant}

Kanavaoikeus on **tarpeeton**, kun se ei muuta mitään: se on jo annettu palvelimen tasolla, jo annettu kanavan `@everyone`-oikeudella tai kyseessä on kielto, jolla ei ole vaikutusta. Kun haluat muuttaa sitä, se pitää muuttaa useassa paikassa, jotta se todella vaikuttaa, ja yksi on helppo unohtaa.

Lista erittelee kanava kanavalta jokaisen oikeuden ja syyn, miksi se on tarpeeton:

- Kanavan ”**Ohita**”-painike poistaa kanavan listalta, pisteistä ja ”**Korjaa kaikki**”-toiminnosta. Voit palauttaa sen ”**Ohitetut kohteet**”-näkymästä.
- Kategorian korjaaminen korjaa myös siihen synkronoidut kanavat.
- **Ylläpitäjä**-roolin oikeudet on listattu erikseen kohdassa ”**Ei vaikutusta Ylläpitäjä-roolille**”: Discord ohittaa ne, emmekä poista niitä koskaan, koska ne tulevat voimaan, jos tämä rooli menettää Ylläpitäjä-oikeuden.

Analyysi ottaa huomioon käynnissä olevat lukitukset, jotka on tehty komennolla [`/lock`](./channel-lock.md) tai [DISCONilla](./discon.md).

## <BotIcon name="Success" />Tietoisen varoituksen sivuuttaminen {#ignore}

Jotkin varoitukset vastaavat tietoisia valintoja: luotettu ylläpitäjärooli, `@everyone`-roolille tietoisesti jätetty oikeus ja niin edelleen.

1. Avaa luokan ”**Tiedot**”.
2. Napsauta ”**Merkitse kunnossa olevaksi**”.
3. Valitse kohde ja sitten ”**Ohita**”.

Ohitettu varoitus poistuu raportista, eikä se enää vaikuta pisteisiisi. ”**Ohitetut kohteet**”-painike näyttää niiden luettelon milloin tahansa: ”**Palauta**” palauttaa yhden analyysiin, ”**Palauta kaikki**” kaikki.

## Usein kysytyt kysymykset {#faq}

### Mistä tiedän, onko Discord-palvelimeni hyvin suojattu?

Suorita RaidProtectin komento `/audit`. Se tarkistaa palvelimen asetukset, roolit ja kanavat ja antaa pisteet sadasta: 90:stä alkaen ne ovat erinomaiset, alle 40 kriittiset. Tarvitset oikeuden `Ylläpitäjä`.

### Miten suojaan Discord-palvelimeni?

Aloita [keskeisistä asetuksista](/learn/secure-discord-server), jotka tarkistus osittain käy läpi: vahvistustaso ”**Keskitaso**” tai korkeampi, selkeän sisällön suodatin käytössä kaikille jäsenille, moderointiin vaadittu kaksivaiheinen tunnistautuminen ja ei arkaluonteisia oikeuksia `@everyone`-roolilla. Suojaa sitten ylläpitäjäroolisi [Authentication Managerilla](./authentication-manager.mdx).

### Mitkä oikeudet kannattaa poistaa `@everyone`-roolilta Discordissa?

Kaikki, jotka palvelevat hallintaa tai moderointia, koska jokainen palvelimen jäsen hyötyy niistä: Ylläpitäjä, Hallinnoi palvelinta, Hallinnoi rooleja, Hallinnoi kanavia, Hallinnoi webhookeja, Hallinnoi viestejä, Hallinnoi ketjuja, Hallinnoi lempinimiä, Hallinnoi ilmaisuja, Hallinnoi tapahtumia, Anna porttikielto jäsenille, Poista jäseniä, Aseta jäsenille aikakatkaisu, Näytä tarkastusloki ja Mainitse `@everyone`. Tämä on [vähimpien oikeuksien](/learn/least-privilege) periaate. Tarkistus löytää ne kohdassa ”**`@everyone`-oikeudet**”, ja ”**Korjaa**”-painike poistaa ne. Se tarkistaa myös `@everyone`-roolille kanavakohtaisesti annetut oikeudet.

### Miksi tarkistus näyttää ”Analyysi on vajaa”?

RaidProtect ei näe joitakin palvelimesi kanavia. Niitä ei analysoida, ja pisteet koskevat vain muuta. Anna RaidProtectille pääsy näille kanaville ja napsauta sitten ”**Päivitä**”.

### Miksi vahvistustaso ”Keskitaso” riittää?

Taso ”Keskitaso” sulkee jo pois alle 5 minuuttia sitten luodut tilit, mikä estää useimmat kertakäyttötilit. Siksi ”**Korjaa**”-painike asettaa tämän tason.

### Miksi tarkistus ei poista ylläpitäjäroolieni kanavaoikeuksia?

Discord ohittaa kanavaoikeudet roolilta, jolla on Ylläpitäjä-oikeus. Listaamme ne erikseen poistamatta niitä: ne tulevat takaisin voimaan, jos tämä rooli menettää Ylläpitäjä-oikeuden.

### Voinko jättää kanavan pois tarpeettomien oikeuksien analyysistä?

Kyllä: napsauta ”**Ohita**” kanavan vieressä tarpeettomien oikeuksien listassa. Kanava ei enää vaikuta pisteisiin, ja voit palauttaa sen ohitetuista kohteista.
