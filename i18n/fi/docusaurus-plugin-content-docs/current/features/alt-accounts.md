---
title: Kaksoistilit
description: "RaidProtectin kaksoistilit yhdistävät saman henkilön tilit Discord-palvelimellasi: yhden tilin porttikielto koskee myös muita, eikä sitä voi kiertää."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

**Kaksoistilien** avulla tiimisi voi ilmoittaa, että useat Discord-tilit kuuluvat samalle henkilölle. Yhden tilin [rangaistukset](./sanctions.mdx) laajenevat silloin muihin: porttikieltoon asetettu jäsen ei palaa toisella tilillä kiertämään rangaistustaan.

<ExperimentCard title="Identity Update">

Kaksoistilit kuuluvat **Identity Updateen**, joka on kokeilussa ja jo käytettävissä beetassa.

</ExperimentCard>

## ❓ Miten se toimii? {#working}

- **Yksi ryhmä per henkilö**: ryhmä kokoaa tilit, joita tiimisi pitää samana henkilönä. Ryhmät ovat palvelimesi omia: mitään ei jaeta muiden palvelinten kanssa.
- **Jaetut rangaistukset** ([Premium](/fi/premium)): porttikielto, poisto palvelimelta, mykistys, jail ja aikakatkaisu laajenevat ryhmän muihin tileihin sen [tilan](#modes) mukaan, jonka valitset kullekin rangaistukselle. Rangaistus pysyy kohteena olevan tilin nimissä, muut saavat sen tilan. Se ei koskaan laajene palvelinta moderoiviin tileihin (ylläpito, palvelimen hallinta, porttikielto, jäsenten poisto tai aikakatkaisu), omistajaan eikä botteihin. Ilman Premiumia tilit voi linkittää ja niitä voi tarkastella, mutta mikään rangaistus ei laajene: rangaistuksen lokissa mainitaan silloin jäsenen muut tilit.
- **Yhteinen kumoaminen**: minkä tahansa tilin rangaistuksen kumoaminen kumoaa sen kaikilta, Premiumilla tai ilman.
- **Ryhmähaku**: tilin [rangaistusten haku](./sanctions.mdx#search) näyttää myös ryhmän muiden tilien rangaistukset.
- **Discordin AutoMod**: Discordin AutoModin antamat aikakatkaisut ja mykistykset laajenevat myös linkitettyihin tileihin.
- **Captchan havaitsemat**: [captchan Activity](./captcha.md#activity-alts) voi itse linkittää kaksi tiliä, jotka se tietää samaksi henkilöksi, tai [hälyttää tiimisi](#alerts) todennäköisestä linkistä. Se perustuu laitteeseen, [ei koskaan IP-osoitteeseen](#ip).
- **Lokit**: linkitykset, poistot ja pääasiallisen tilin vaihdokset kirjataan [moderointilokeihin](./moderation.mdx#logs). Rangaistuksen lokissa mainitaan linkitetyt tilit käyttäjänimineen, ja embed-muodossa siinä on ”**Linkitetyt tilit**”-painike, joka avaa rangaistun jäsenen `/alt`-paneelin.

**Rajat:** tilien määrälle ryhmässä tai ryhmien määrälle ei ole rajaa. Rangaistus laajenee kerralla **10 linkitettyyn tiliin**: seuraavat saavat rangaistuksen seuraavasta viestistään tai saapuessaan, ja rangaistuksen alla oleva painike rankaisee ne heti.

## 🔗 Linkitä tilejä /alt-komennolla {#alt}

Käytä komentoa: ```/alt [user] [other]```

- Ilman asetuksia: näyttää palvelimen linkitettyjen tilien ryhmien luettelon. ”**Linkitä tilejä**”-painike linkittää kaksi palvelimen jäsentä tai kaksi palvelimella olematonta tiliä tunnuksilla.
- Asetuksella `[user]`: näyttää kyseisen tilin ryhmän tai pelkän tilin, jos se ei ole linkitetty mihinkään toiseen. Jokainen tili näkyy tilansa kanssa (porttikiellossa palvelimelta, palvelimella, ei palvelimella, karanteenissa), pääasiallinen tili ensimmäisenä.
- Asetuksilla `[user]` ja `[other]`: linkittää suoraan kaksi tiliä, jotka ilmoitetaan samaksi henkilöksi.

Jos jokin ryhmän tileistä on jo porttikiellossa ([Premium](/fi/premium)), linkitetyt tilit jakavat saman porttikiellon: RaidProtect ehdottaa, että annat ”**Anna myös porttikielto**” muille tileille, ”**Poista porttikielto**” porttikiellossa olevalta tililtä kaikille tai päätät ”**Myöhemmin**”.

Korvaa `[user]` ja `[other]` haluamiesi tilien maininnalla tai [tunnuksella](../guides/id.mdx). Botteja ei voi linkittää.

Ryhmän paneelissa:

- ”**Linkitä jäsen**” lisää ryhmään tilin: palvelimen jäsenen tai palvelimella olemattoman tilin Discord-tunnuksen.
- Jokaisella tilillä on oma ”...”-valikkonsa: ”**Pääasiallinen tili**” tekee siitä tilin, joka jää, kun [Yksi tili per henkilö](#single-account) on käytössä, ”**Avaa sen /alt**” näyttää sen paneelin ja ”**Poista ryhmästä**” katkaisee linkin. Poistettua tiliä ei enää käsitellä samana henkilönä, mutta jos se sai porttikiellon ryhmän mukana, se pysyy porttikiellossa.

Löydät jäsenen linkitetyt tilit myös [`/modview`-moderointinäkymästä](./moderation.mdx#modview) ”**Hallinnoi**”-painikkeella.

:::info
Komento `/alt` ja sen painikkeet vaativat oikeuden **Anna jäsenille porttikielto**.
:::

## 🛠️ Kaksoistilien määritys {#config}

1. Suorita [komento `/settings`](../setup.md#settings).
2. Avaa ”**Moderointi**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**Kaksoistilit**” vieressä.

<Settings start="alts" />

Näkymä avautuu ilmaiseen asetukseen [Yksi tili per henkilö](#single-account), minkä jälkeen tulevat linkitettyjen tilien rangaistukset, Premiumiksi merkittyinä silloin, kun ne sitä ovat.

### Linkitettyjen tilien rangaistukset <span className="badge-premium">Premium</span> {#modes}

Valitse jokaiselle rangaistukselle, miten se laajenee ryhmään:

1. Napsauta Kaksoistilit-näkymässä ”**Muokkaa**” kohdan ”**Linkitettyjen tilien rangaistukset**” vieressä.
2. Valitse ikkunassa tila jokaiselle rangaistukselle.

Näkymän ”**Aseta kaikille…**” -valitsin asettaa saman tilan kaikille rangaistuksille kerralla.

<SettingsModal name="altsModes" />

| Tila | Vaikutus | Koskevat rangaistukset |
|---|---|---|
| ”**Heti**” *(oletus)* | Porttikielto: kaikki linkitetyt tilit saavat porttikiellon heti, olivatpa ne paikalla tai eivät. Poisto palvelimelta: palvelimella olevat linkitetyt tilit poistetaan myös. Mykistys, jail ja aikakatkaisu: paikalla olevat tilit saavat rangaistuksen heti, muut saapuessaan. | Kaikki |
| ”**Paikalla olevat heti, muut saapuessaan**” | Paikalla olevat tilit saavat porttikiellon heti, poissa olevat saavat sen, jos ne liittyvät palvelimelle porttikiellon aikana. | Porttikielto |
| ”**Ansa**” | Vain kohteena oleva tili saa rangaistuksen. Ryhmän toinen tili, joka saapuu tai kirjoittaa rangaistuksen aikana, katsotaan kiertämiseksi ja saa [kiertämisen rangaistuksen](#evasion). | Kaikki paitsi poisto palvelimelta |
| ”**Pois käytöstä**” | Rangaistus koskee vain valittua tiliä. | Kaikki |

### Ryhmärangaistus {#group-sanction}

Kun rangaistus laajenee useaan tiliin, se näkyy historiassa ([`/sanctions`](./sanctions.mdx#search), `/modview`) **yhtenä ryhmärangaistuksena** (esimerkiksi ”**Ryhmän porttikielto**”), joka luettelee kyseiset tilit (”**Tilit**”) kunkin tilan kanssa. Jokaisella tilillä on oma rivinsä, joka on merkitty ”Osa ryhmärangaistusta”. Ryhmärangaistuksen peruuttaminen, poistaminen tai muokkaaminen (syy, kesto) koskee kaikkia tilejä kerralla. Tili näkee komennossa `/my-sanctions` vain oman rivinsä.

### Kiertämisen rangaistus {#evasion}

Kiertämisen rangaistus koskee ”**Ansa**”-tilassa otettua linkitettyä tiliä: se saapuu palvelimelle tai kirjoittaa siellä ryhmänsä rangaistuksen aikana.

1. Napsauta Kaksoistilit-näkymässä ”**Muokkaa**” kohdan ”**Kiertämisen rangaistus**” vieressä.
2. Valitse ikkunassa ”**Rangaistus**” ja tarvittaessa sen ”**Kesto**”.

<SettingsModal name="altsEvasion" />

- ”**Rangaistuksen loppuosa**” *(oletus)*: tili jakaa ryhmän rangaistuksen sen loppuun asti, ilman omaa rangaistusta.
- **Rangaistus** (Porttikielto, Poisto palvelimelta, Mykistys, Jail tai Aikakatkaisu): se annetaan tilin nimiin omalla kestollaan ja koskee sen jälkeen koko ryhmää. Mykistys tai jail palaa, jos tili poistuu palvelimelta ja liittyy uudelleen. Jätä kesto tyhjäksi pysyvää rangaistusta varten (esim. `1h`, `3d`, `2w`).

:::info
Aikakatkaisu vaatii aina keston, enintään 28 päivää. Mykistys ja jail vaativat, että niiden [rooli](./sanctions.mdx#config) on määritetty.
:::

### Yksi tili per henkilö {#single-account}

Tämän asetuksen kanssa, joka on ilmainen kuten captchan tekemä havainnointikin, vain kunkin ryhmän **pääasiallinen tili** liikkuu palvelimella. Muut tilit asetetaan **karanteeniin** [jail-roolilla](./sanctions.mdx#jail) (rangaistus ”**Karanteeni**” historiassa). Ne pääsevät siitä pois itsestään, jos niistä tulee pääasiallinen tili tai jos ne poistetaan ryhmästä.

1. Suorita [komento `/settings`](../setup.md#settings).
2. Avaa ”**Moderointi**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**Kaksoistilit**” vieressä.
4. Napsauta ”**Ota käyttöön**” kohdan ”**Yksi tili per henkilö**” vieressä.

:::info
Tämä asetus vaatii [jail-roolin](./sanctions.mdx#jail). Jos sellaista ei ole, ikkuna ehdottaa ”**Ota käyttöön ja määritä jail**”: asetus otetaan käyttöön, ja toissijaiset tilit asetetaan karanteeniin heti, kun rooli on olemassa.
:::

Vaihtaaksesi ryhmän pääasiallisen tilin käytä komentoa `/alt` jollakin tileistä ja sitten ”**Muokkaa ryhmän tiliä**” -valitsinta.

RaidProtect muistaa, tuleeko linkki tiimiltäsi vai botilta ([captcha](./captcha.md#activity-alts)). Botin tekemän linkin vahvistaminen käsin tekee siitä tiimisi linkin, eikä tiimisi tekemä linkki muutu koskaan takaisin botin linkiksi.

### Kaksoistilihälytykset {#alerts}

Captchassa saapuja, joka on todennäköisesti linkitetty palvelimesi jäseneen, hälyttää tiimisi, joka linkittää tai ei. Automaattisesti tehty linkki ei hälytä. Myös jäsenestä, jota rankaiset ja jonka todennäköisistä kaksoistileistä RaidProtect tietää, ilmoitetaan sinulle rangaistuksen vahvistuksessa tai hälytyksellä ”**Todennäköinen kaksoistili: … (rangaistu jäsen)**”.

1. Suorita [komento `/settings`](../setup.md#settings).
2. Avaa ”**Moderointi**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**Kaksoistilit**” vieressä.
4. Napsauta rivillä ”**Kaksoistilihälytykset**” ”**Kynnykset**” tai ”**Kanava ja rooli**”. Rivin yhteenveto kuvaa jokaisen kynnyksen ja nimeää kanavan ja roolin.

**Kynnykset:**

| Asetus | Arvot | Oletus |
|---|---|---|
| ”**Hälytyskynnys**” | ”**Ei koskaan**” (epäilyt jäävät captchan lokeihin), ”**Heikko**”, ”**Todennäköinen**” tai ”**Vahva**”: varmuus, josta alkaen tiimi hälytetään | Todennäköinen |
| ”**Automaattisen linkityksen kynnys**” | ”**Todennäköinen**”, ”**Vahva**” tai ”**Ei koskaan automaattisesti**”: varmuus, josta alkaen captcha linkittää itse. Tiimiä ja jo muodostettuja ryhmiä ei koskaan linkitetä automaattisesti | Vahva |

Hälytyskynnys pysyy tiukasti automaattisen linkityksen kynnyksen alapuolella.

**Kanava ja rooli:** valitse ”**Hälytyskanava**” (valinnainen: muuten [ilmoitusten](./reports.md) kanava, sitten captchan lokit, ilman mainintaa) ja ”**Maininta**”: rooli, @everyone tai @here. ”**Luo kanava**”- ja ”**Luo rooli**” -valintaruudut antavat RaidProtectin luoda kanavan #kaksoistilihalytykset, joka on suljettu @everyone-roolilta, ja roolin ”Kaksoistilihälytykset”. Valittu ruutu voittaa valitun kanavan tai roolin. Roolille ilmoitetaan ensimmäisestä epäillystä, sitten 5 hälytyksen tai tunnin välein.

Hälytyksessä jokaisella todennäköisellä tilillä on oma rivinsä ja oma ”...”-valikkonsa: ”**Linkitä**” tai ”**Pidä linkittämättömänä**” epäilyksen kohdalla, ”**Poista linkitys**” tai ”**Pidä linkitettynä**” automaattisesti tehdyn linkin kohdalla. Valinta korvaa valikon lopputuloksella ja päättäneen nimellä. Hälytys on käsitelty, kun kaikki sen rivit on käsitelty.

## Usein kysytyt kysymykset {#faq}

### Jaetaanko kaksoistilit palvelinten kesken?

Ei. Ryhmät ovat palvelimesi omia, eikä mitään jaeta muiden palvelinten kanssa.

### Käyttääkö RaidProtect IP-osoitetta kaksoistilien havaitsemiseen? {#ip}

Ei. Emme koskaan hae IP-osoitetta: botti ei saa sitä Discordilta, ja [captchan Activity](./captcha.md#privacy) kulkee Discordin välityspalvelimen kautta, joka ei välitä sitä eteenpäin. Tiimisi linkittää kaksoistilit komennolla `/alt` tai ne havaitaan laitteen tarkistuksella, joka tehdään jäsenen suostumuksella. Pelkästään laitteeseen perustuvaa linkkiä ei koskaan oteta käyttöön automaattisesti: se ehdotetaan tiimillesi. Lue lisää artikkelistamme [captchasta ja vahvistuksesta Discordissa](/fi/learn/captcha-discord#alts).

### Mitä tapahtuu, kun poistan yhden tilin porttikiellon?

Yhden tilin rangaistuksen kumoaminen kumoaa sen kaikilta ryhmän tileiltä.

### Voinko linkittää tilin, joka ei ole palvelimellani?

Kyllä. Napsauta `/alt`-paneelissa ”**Linkitä jäsen**” ja kirjoita sen Discord-tunnus.

### Kuka voi käyttää /alt-komentoa?

Jäsenet, joilla on oikeus **Anna jäsenille porttikielto**.
