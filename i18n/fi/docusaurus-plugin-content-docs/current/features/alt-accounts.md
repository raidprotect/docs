---
title: "Kaksoistilit Discordissa: tunnista ja rankaise"
heading: "Kaksoistilit: tunnista ja rankaise"
sidebar_label: Kaksoistilit
description: "Tunnista kaksoistilit Discord-palvelimellasi, linkitä ne komennolla /alt ja estä porttikiellon saanutta jäsentä palaamasta toisella tilillä."
keywords: ["alt-tili", "toinen tili", "kakkostili", "kaksoistili", "bannin kiertäminen", "bannattu palasi", "porttikiellon kierto"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Annat jäsenelle porttikiellon Discord-palvelimeltasi, ja hän palaa seuraavana päivänä toisella tilillä. RaidProtectin **kaksoistilit** antavat tiimillesi mahdollisuuden ilmoittaa, että useat tilit kuuluvat samalle henkilölle. Yhden tilin [rangaistukset](./sanctions.mdx) ulottuvat silloin myös muille.

<ExperimentCard title="Identity Update">

**Identity Update** on kokeilu, joka on tarkoitettu vain <PremiumTag />-palvelimille.

</ExperimentCard>

<InBrief>

- <BotIcon name="User" />**Mihin sitä käytetään:** linkitetään saman henkilön tilit, jotta hän ei kierrä rangaistuksiaan.
- <BotIcon name="Alert" />**Oletus:** captchassa todennäköinen kaksoistili hälyttää tiimiäsi. Botti linkittää itse vain tilit, joiden varmuus on ”**Vahva**”.
- <BotIcon name="Settings" />**Mistä asetetaan:** <SettingsPath to={['Moderointi', 'Kaksoistilit']} />

</InBrief>

## <BotIcon name="User" />Miten kaksoistilit toimivat? {#working}

**Ryhmä** kokoaa tilit, joita tiimisi pitää samana henkilönä. Ryhmät kuuluvat vain palvelimellesi: mitään ei jaeta muiden palvelinten kanssa. Tili liittyy ryhmään kahdella tavalla:

- **Tiimisi kautta** [`/alt`-komennolla](#alt).
- **Captchan kautta**: [captchan Activity](./captcha.md#activity-alts) voi linkittää itse kaksi tiliä, joiden se on varma olevan sama henkilö, tai [hälyttää tiimiäsi](#alerts) todennäköisestä linkistä. Se perustuu laitteeseen, [ei koskaan IP-osoitteeseen](#ip).

Kun tilit on linkitetty:

- **Jaetut rangaistukset** <PremiumTag />: porttikielto, poisto palvelimelta, mykistys, vangitseminen (jail) ja aikakatkaisu ulottuvat ryhmän muihin tileihin sen [tilan](#modes) mukaan, jonka valitset kullekin rangaistukselle. Rangaistus pysyy kohteena olevan tilin nimissä, muut saavat siitä tilan. Myös Discordin AutoModin asettamat aikakatkaisut ja mykistykset ulottuvat muihin.
- **Yhteinen kumoaminen**: yhden tilin rangaistuksen kumoaminen kumoaa sen kaikilta.
- **Ryhmähaku**: tilin [rangaistusten haku](./sanctions.mdx#search) näyttää myös ryhmän muiden tilien rangaistukset.
- **Lokit**: linkitykset, poistot ja pääasiallisen tilin vaihdokset kirjataan [moderointilokeihin](./moderation.mdx#logs). Rangaistuksen lokissa mainitaan linkitetyt tilit käyttäjänimineen, ja embed-muodossa siinä on ”**Linkitetyt tilit**”-painike, joka avaa rangaistun jäsenen `/alt`-paneelin.

Rangaistus ei **koskaan** ulotu tileihin, jotka moderoivat palvelinta (ylläpito, palvelimen hallinta, porttikiellon antaminen, jäsenten poistaminen tai sulkeminen), omistajaan eikä botteihin.

**Rajat:** tilien määrälle ryhmässä tai ryhmien määrälle ei ole rajaa. Rangaistus ulottuu **10 linkitettyyn tiliin** kerralla: seuraavat saavat rangaistuksen seuraavasta viestistään tai saapuessaan, ja rangaistuksen alla oleva painike rankaisee ne heti.

## <BotIcon name="Invite" />Tilien linkitys komennolla /alt {#alt}

<Command name="/alt [user] [other]" />

<Settings start="alt:panel" />

- **Ilman asetuksia** komento näyttää palvelimen linkitettyjen tilien ryhmien luettelon. ”**Linkitä tilejä**”-painike linkittää siellä kaksi palvelimen jäsentä tai kaksi palvelimella olematonta tiliä tunnusten perusteella.
- **Asetuksella `[user]`** se näyttää tämän tilin ryhmän tai pelkän tilin, jos se ei ole linkitetty muihin. Jokainen tili näkyy tilansa kanssa (porttikiellossa, palvelimella, ei palvelimella, karanteenissa), pääasiallinen tili ensimmäisenä.
- **Asetuksilla `[user]` ja `[other]`** se linkittää suoraan kaksi tiliä, jotka ilmoitetaan samaksi henkilöksi.

Korvaa `[user]` ja `[other]` haluamiesi tilien maininnalla tai [tunnuksella](../guides/id.mdx). Botteja ei voi linkittää. `/alt`-komennon painikkeet vaativat saman oikeuden kuin komento.

Jos jokin ryhmän tileistä on jo porttikiellossa, linkitetyt tilit jakavat saman porttikiellon <PremiumTag />. RaidProtect ehdottaa, että annat ”**Anna myös porttikielto**” muille tileille, ”**Poista porttikielto**” porttikiellossa olevalta tililtä kaikille tai päätät ”**Myöhemmin**”.

### Ryhmän hallinta {#manage-group}

Ryhmän paneelista ”**Linkitä jäsen**” lisää tilin: palvelimen jäsenen tai palvelimella olemattoman tilin Discord-tunnuksen. Jokaisella tilillä on myös oma ”...”-valikkonsa:

- ”**Pääasiallinen tili**” tekee siitä tilin, joka jää voimaan, kun [Yksi tili per henkilö](#single-account) on käytössä.
- ”**Avaa sen /alt**” näyttää sen paneelin.
- ”**Poista ryhmästä**” katkaisee linkin. Ryhmästä poistettua tiliä ei enää käsitellä samana henkilönä, mutta jos se sai ryhmän mukana porttikiellon, se pysyy porttikiellossa.

Löydät jäsenen linkitetyt tilit myös [`/modview`-moderointinäkymästä](./moderation.mdx#modview) ”**Hallinnoi**”-painikkeella.

## <BotIcon name="Settings" />Kaksoistilien asetukset {#config}

1. Suorita [komento `/settings`](../setup.md#settings).
2. Avaa ”**Moderointi**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**Kaksoistilit**” vieressä.

<Settings start="alts" />

Näkymä aukeaa asetukseen [Yksi tili per henkilö](#single-account), minkä jälkeen tulevat linkitettyjen tilien rangaistukset.

### Linkitettyjen tilien rangaistukset <span className="badge-premium">Premium</span> {#modes}

<SettingsPath to={['Moderointi', 'Kaksoistilit', 'Linkitettyjen tilien rangaistukset']} />

<PremiumCard only compact>

Valitse jokaiselle rangaistukselle, miten se ulottuu ryhmään: napsauta ”**Muokkaa**” ja valitse sitten tila kullekin. Näkymän ”**Aseta kaikille…**”-valitsin asettaa saman tilan kaikille rangaistuksille kerralla.

</PremiumCard>

<SettingsModal name="altsModes" />

| Tila | Vaikutus | Koskevat rangaistukset |
|---|---|---|
| ”**Heti**” *(oletus)* | Porttikielto: kaikki linkitetyt tilit saavat porttikiellon heti, olivatpa ne paikalla tai eivät. Poisto palvelimelta: palvelimella olevat linkitetyt tilit poistetaan myös. Mykistys, jail ja aikakatkaisu: paikalla olevat tilit saavat rangaistuksen heti, muut saapuessaan. | Kaikki |
| ”**Paikalla olevat heti, muut saapuessaan**” | Paikalla olevat tilit saavat porttikiellon heti, poissa olevat saavat sen, jos ne liittyvät palvelimelle porttikiellon aikana. | Porttikielto |
| ”**Ansa**” | Vain kohteena oleva tili saa rangaistuksen. Ryhmän toinen tili, joka saapuu tai kirjoittaa rangaistuksen aikana, katsotaan kiertämiseksi ja saa [kiertämisen rangaistuksen](#evasion). | Kaikki paitsi poisto palvelimelta |
| ”**Pois käytöstä**” | Rangaistus koskee vain valittua tiliä. | Kaikki |

### Ryhmärangaistus {#group-sanction}

Kun rangaistus ulottuu useaan tiliin, historia ([`/sanctions`](./sanctions.mdx#search), `/modview`) näyttää **yhden ryhmärangaistuksen**, esimerkiksi ”**Ryhmän porttikielto**”. Se listaa kyseiset tilit (”**Tilit**”) ja kunkin tilan.

- Ryhmärangaistuksen kumoaminen, poistaminen tai muokkaaminen (syy, kesto) vaikuttaa kaikkiin tileihin kerralla.
- Jokaisella tilillä on oma rivinsä, jossa lukee ”Osa ryhmärangaistusta”. Se on ainoa, jonka tili näkee komennossa `/my-sanctions`.

### Kiertämisen rangaistus {#evasion}

<SettingsPath to={['Moderointi', 'Kaksoistilit', 'Kiertämisen rangaistus']} />

Se koskee linkitettyä tiliä ”**Ansa**”-tilassa: tili saapuu palvelimelle tai kirjoittaa sinne ryhmänsä rangaistuksen aikana. Napsauta ”**Muokkaa**” ja valitse ”**Rangaistus**” sekä tarvittaessa sen ”**Kesto**”:

- ”**Rangaistuksen loppuosa**” *(oletus)*: tili jakaa ryhmän rangaistuksen sen loppuun asti, ilman omaa rangaistusta.
- **Rangaistus** (Porttikielto, Poisto palvelimelta, Mykistys, Jail tai Aikakatkaisu): se annetaan tilin nimiin omalla kestollaan ja koskee sen jälkeen koko ryhmää. Mykistys tai jail palaa, jos tili poistuu palvelimelta ja liittyy uudelleen. Jätä kesto tyhjäksi pysyvää rangaistusta varten (esim. `1h`, `3d`, `2w`).

<SettingsModal name="altsEvasion" />

:::info
Aikakatkaisu vaatii aina keston, enintään 28 päivää. Mykistys ja jail vaativat, että niiden [rooli](./sanctions.mdx#config) on määritetty.
:::

### Yksi tili per henkilö {#single-account}

<SettingsPath to={['Moderointi', 'Kaksoistilit', 'Yksi tili per henkilö']} />

Napsauta ”**Ota käyttöön**”, jotta vain kunkin ryhmän **pääasiallinen tili** liikkuu palvelimella. Muut tilit asetetaan **karanteeniin** [jail-roolilla](./sanctions.mdx#jail) (rangaistus ”**Karanteeni**” historiassa). Ne pääsevät sieltä pois itsestään, jos niistä tulee pääasiallinen tili tai ne poistetaan ryhmästä.

:::info
Tämä asetus vaatii [jail-roolin](./sanctions.mdx#jail). Jos sellaista ei ole, ikkuna ehdottaa ”**Ota käyttöön ja määritä jail**”: asetus otetaan käyttöön, ja toissijaiset tilit asetetaan karanteeniin heti, kun rooli on olemassa.
:::

Vaihtaaksesi ryhmän pääasiallisen tilin käytä komentoa `/alt` jollakin tileistä ja sitten ”**Muokkaa ryhmän tiliä**” -valitsinta.

RaidProtect muistaa, tuleeko linkki tiimiltäsi vai botilta ([captcha](./captcha.md#activity-alts)). Botin tekemän linkin vahvistaminen käsin tekee siitä tiimisi linkin, eikä tiimisi tekemä linkki muutu koskaan takaisin botin linkiksi.

### Kaksoistilihälytykset {#alerts}

<SettingsPath to={['Moderointi', 'Kaksoistilit', 'Kaksoistilihälytykset']} />

Tiimisi saa hälytyksen kahdessa tapauksessa:

- **Captchassa**, kun saapuja liittyy todennäköisesti palvelimesi jäseneen. Tiimisi valitsee, linkitetäänkö. Automaattisesti tehty linkki ei hälytä.
- **Rangaistuksen yhteydessä**, kun RaidProtect tuntee rangaistun jäsenen todennäköisiä kaksoistilejä. Ne ilmoitetaan rangaistuksen vahvistuksessa tai hälytyksellä ”**Todennäköinen kaksoistili: … (rangaistu jäsen)**”.

Napsauta ”**Kynnykset**” tai ”**Kanava ja rooli**” näiden hälytysten säätämiseksi. Rivin yhteenveto kuvaa jokaisen kynnyksen ja nimeää kanavan ja roolin.

**Kynnykset:**

| Asetus | Arvot | Oletus |
|---|---|---|
| ”**Hälytyskynnys**” | ”**Ei koskaan**” (epäilyt jäävät captchan lokeihin), ”**Heikko**”, ”**Todennäköinen**” tai ”**Vahva**”: varmuus, josta alkaen tiimi hälytetään | Todennäköinen |
| ”**Automaattisen linkityksen kynnys**” | ”**Todennäköinen**”, ”**Vahva**” tai ”**Ei koskaan automaattisesti**”: varmuus, josta alkaen captcha linkittää itse. Tiimiä ja jo muodostettuja ryhmiä ei koskaan linkitetä automaattisesti | Vahva |

Hälytyskynnys pysyy tiukasti automaattisen linkityksen kynnyksen alapuolella.

**Kanava ja rooli:**

- ”**Hälytyskanava**”: valinnainen. Jos kanavaa ei ole valittu, hälytykset menevät [ilmoitusten](./reports.md) kanavalle ja sitten captchan lokeihin ilman mainintaa.
- ”**Maininta**”: rooli, `@everyone` tai `@here`. Rooli saa ilmoituksen ensimmäisestä epäillystä, sitten viiden hälytyksen välein tai tunnin välein.
- ”**Luo kanava**” ja ”**Luo rooli**”: RaidProtect luo kanavan #kaksoistilihalytykset, joka on suljettu `@everyone`-roolilta, ja roolin ”Kaksoistilihälytykset”. Valittu ruutu voittaa valitun kanavan tai roolin.

**Hälytyksen käsittely:** jokaisella todennäköisellä tilillä on oma rivinsä ja ”...”-valikkonsa. Valitse ”**Linkitä**” tai ”**Pidä linkittämättömänä**” epäilyn kohdalla, ”**Poista linkitys**” tai ”**Pidä linkitettynä**” automaattisesti tehdyn linkin kohdalla. Valinta korvaa valikon lopputuloksella ja ratkaisijan nimellä. Hälytys on käsitelty, kun kaikki sen rivit on käsitelty.

## Usein kysytyt kysymykset {#faq}

### Miten tiedän, onko jäsenellä kaksoistili Discordissa?

RaidProtectin [captcha](./captcha.md#activity-alts) ilmoittaa tiimillesi saapujasta, jota todennäköisesti pitää sama henkilö kuin palvelimesi jäsentä. Jos haluat nähdä jäseneen jo linkitetyt tilit, käytä komentoa `/alt` hänen maininnallaan tai [tunnuksellaan](../guides/id.mdx).

### Miten estän porttikiellon saanutta jäsentä palaamasta toisella tilillä?

Linkitä hänen tilinsä komennolla `/alt`. Tilassa ”**Heti**” yhden tilin porttikielto antaa porttikiellon myös kaikille muille, jopa niille, jotka eivät ole palvelimella. Rangaistusten ulottaminen on varattu [Premium](/premium)-palvelimille.

### Miten kiellän kaksoistilit Discord-palvelimella?

Ota käyttöön [Yksi tili per henkilö](#single-account): vain kunkin ryhmän pääasiallinen tili säilyttää pääsyn palvelimelle, muut asetetaan karanteeniin Jail-roolilla. Asetus vaikuttaa linkitettyihin tileihin, olivatpa ne tiimisi tai captchan linkittämiä.

### Jaetaanko kaksoistilit palvelinten kesken?

Ei. Ryhmät ovat palvelimesi omia, eikä mitään jaeta muiden palvelinten kanssa.

### Käyttääkö RaidProtect IP-osoitetta kaksoistilien tunnistamiseen? {#ip}

Ei. Emme koskaan hae IP-osoitetta: botti ei saa sitä Discordilta, ja [captchan Activity](./captcha.md#privacy) kulkee Discordin välityspalvelimen kautta, joka ei välitä sitä eteenpäin. Tiimisi linkittää kaksoistilit komennolla `/alt` tai ne havaitaan laitteen tarkistuksella, joka tehdään jäsenen suostumuksella. Pelkästään laitteeseen perustuvaa linkkiä ei koskaan oteta käyttöön automaattisesti: se ehdotetaan tiimillesi. Lue lisää artikkelistamme [captchasta ja vahvistuksesta Discordissa](/learn/captcha-discord#alts).

### Mitä tapahtuu, kun poistan porttikiellon yhdeltä tileistä?

Yhden tilin rangaistuksen kumoaminen kumoaa sen kaikilta ryhmän tileiltä.

### Voinko linkittää tilin, joka ei ole palvelimellani?

Kyllä. Napsauta `/alt`-paneelissa ”**Linkitä jäsen**” ja kirjoita sen Discord-tunnus.

### Kuka voi käyttää /alt-komentoa?

Jäsenet, joilla on oikeus **Anna jäsenille porttikielto**.
