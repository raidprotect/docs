---
title: "Viestin tai tilin ilmoittaminen Discordille"
heading: "Viestin, tilin tai palvelimen ilmoittaminen Discordille"
sidebar_label: Rikkomuksen ilmoittaminen Discordille
description: "Ilmoita viesti, profiili tai palvelin Discordille vaihe vaiheelta: mistä napsautat, mitä todisteita säilytät ja mitä tapahtuu sen jälkeen."
keywords: ["ilmoita Discordille", "yhteys Discordiin", "Trust and Safety", "häirintä", "uhkailu"]
---

import Figure from '@site/src/components/learn/visuals/Figure';
import {ReportScene} from '@site/src/components/learn/visuals/defence';

Käyttäjä ahdistelee jäseniäsi, levittää laitonta sisältöä tai julkaisee yksityisiä tietoja? Porttikielto suojaa palvelintasi, mutta hänen tilinsä pysyy aktiivisena muualla. Ilmoita hänestä Discordin **Trust & Safety** -tiimille: jos rikkomus todetaan, hän saa varoituksen ja pahimmillaan tilinsä poistetaan.

## <BotIcon name="Warning" />Mitkä rikkomukset kannattaa ilmoittaa? {#types-of-violations}

- **Ilmoita Discordille:** **yhteisölle haitallinen** toiminta (spämmi, laittoman sisällön mainostus…) ja **vakavat henkilöön kohdistuvat teot** (doxxaus, ahdistelu).
- **Hoida ilman Discordia:** lievemmissä tapauksissa **anna käyttäjälle porttikielto** palvelimeltasi tai [estä hänet](https://support.discordapp.com/hc/fi/articles/217916488-Blocage-et-param%C3%A8tres-de-confidentialit%C3%A9) koko Discordissa.
- **Jos et ole palvelimen moderaattori:** ilmoita asiasta myös sen moderointitiimille, jonka kuuluu toimia.

Discordin säännöt on kuvattu sen [yhteisöohjeissa](https://discord.com/guidelines). Sen [käyttöehdot](https://discord.com/terms) ovat juridisempia ja vaikeampia lukea.

## <BotIcon name="Report" />Ilmoittaminen Discordista {#report-to-tns}

Tämä on nopein tapa: Discord saa viestin suoraan, kirjoittajan ja päivämäärän kanssa.

<Figure caption="Ilmoitus tehdään viestin valikosta.">
  <ReportScene />
</Figure>

### Viesti {#report-message}

1. Napsauta viestiä **hiiren kakkospainikkeella**, tai paina sitä **pitkään** mobiilissa.
2. Valitse ”**Ilmoita viesti**”.
3. Valitse rikkomus, tarkenna sitä seuraavalla näytöllä ja lähetä.

:::warning
**Ilmoita ennen poistamista.** Kun viesti on poistettu, et voi enää ilmoittaa sitä. Kirjoittajalle annettu porttikielto, jolla poistetaan hänen viimeaikaiset viestinsä, vaikuttaa samoin.
:::

### Profiili {#report-profile}

Rikkooko nimimerkki, avatar tai esittely sääntöjä? Avaa profiili, napsauta **kolmea pistettä** ja valitse ”**Ilmoita profiili**”. Valitse, mikä on ongelma.

### Palvelin {#report-server}

Mobiilissa napauta **palvelimen nimeä** ja vieritä kohtaan ”**Ilmoita palvelin**”. Jos et löydä vaihtoehtoa, ilmoita useita palvelimen viestejä: ne osoittavat rikkomuksen.

## <BotIcon name="Search" />Todisteiden säilyttäminen {#evidence}

<Anchor id="recover-evidences" />Säilytä jokaisen viestin **linkki**, varsinkin toistuvissa tapauksissa tai valitusta varten: napsauta viestiä hiiren kakkospainikkeella ja valitse ”**Kopioi viestin linkki**”. Kirjoita ylös myös tilin [tunnus](./id.mdx), joka pysyy samana, vaikka nimimerkki vaihtuu.

Pelkkä kuvakaappaus ei todista Discordille paljon, koska sen voi helposti väärentää. Se on silti hyödyllinen tiimillesi.

:::danger
Välittömässä vaaratilanteessa ota ensin yhteys oman maasi hätäpalveluihin. Discord ei voi puuttua asiaan heidän sijastaan.
:::

## <BotIcon name="Info" />Laittoman sisällön ilmoittaminen Euroopan unionissa {#dsa}

Jos asut Euroopan unionissa, voit ilmoittaa laittoman sisällön myös lomakkeella **[discord.com/report](https://discord.com/report)**. Se pyytää viestin linkkiä.

## <BotIcon name="Time" />Entä sen jälkeen? {#discord-response}

- **Ilmoituksesi on anonyymi.** Discord ei kerro ilmoituksen kohteelle, kuka sen teki.
- **Aika riippuu vakavuudesta.** Euroopan lomakkeella Discord tähtää 24–48 tuntiin vakavissa tapauksissa ja noin viikkoon muissa.
- **Vastausta ei aina tule.** Discord voi poistaa sisällön, varoittaa tiliä tai jäädyttää sen kertomatta yksityiskohtia.
- **Älä lähetä samaa ilmoitusta kymmenen kertaa:** kaksoiskappaleet hidastavat käsittelyä.

Suojaa sillä välin palvelimesi: [anna tilille porttikielto](../features/moderation.mdx#ban) ja säilytä jälki [lokien](../features/logs.md) avulla.
