---
title: HoneyPot
description: "RaidProtectin HoneyPot on spämmiä torjuva ansakanava, joka tunnistaa ja rankaisee automaattisesti kaapatut tilit ja spämmibotit Discord-palvelimellasi."
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<HoneypotMockup />

RaidProtectin **HoneyPot** (eli ansakanava) on spämmiä torjuva toiminto: kanava, jolle **[kenenkään ei pitäisi kirjoittaa](/fi/learn/honeypot-warming)**. Koska oikeat jäsenet tietävät välttää tätä kanavaa, sinne kirjoittavat vain **[kaapatut tilit](/fi/learn/token-grabber)** tai spämmibotit: RaidProtect rankaisee ne automaattisesti.

:::info
**ScamLens on sinulla jo oletuksena.** [ScamLens](./scam-images.md)-huijauksentorjunta on käytössä palvelimellasi ilman mitään asetuksia: se on erikoistunut **huijauskuviin**, ja se tunnistaa ja poistaa ne sekä rankaisee vaarantunutta tiliä erittäin luotettavasti. Kuvahuijauksiin ScamLens riittää siis hyvin. HoneyPot on hyödyllisin, kun haluat maksimaalisen turvallisuuden ja haluat estää **muunlaisen spämmin**: linkkispämmin, tekstiraidit ja botit.
:::

## ❓ Miten se toimii? {#working}

Kun otat HoneyPotin käyttöön, RaidProtect luo tekstikanavan **palvelimesi aivan ylimmäksi**, ja kanavalle arvotaan selkeä nimi. Kanavalla on kolme ominaisuutta:
- **Kaikki voivat kirjoittaa sinne**, myös jäsenet, jotka eivät ole vielä suorittaneet captchaa, ja jäsenet, joilla on [Jail-rooli](./sanctions.mdx#jail). Tämä on tarkoituksellista: kaapatun tilin tai botin ei pidä päästä välttämään ansaa.
- **Varoitusviesti** (”ÄLÄ LÄHETÄ TÄNNE VIESTEJÄ”) lähetetään kanavan luonnin yhteydessä, ja siinä on ”**Translate**”-painike, jotta jokainen voi lukea sen omalla kielellään.
- **Merkittyjen tilien laskuri** ilmestyy painikkeena ”**Translate**”-painikkeen viereen heti, kun ensimmäinen tili jää kiinni.

Heti kun jäsen kirjoittaa tälle kanavalle:
- RaidProtect antaa **valitsemasi rangaistuksen** (porttikielto, softban, poisto palvelimelta, aikakatkaisu, jail tai mykistys) lähettämättä hänelle yksityisviestiä.
- **Jäsenen viimeisten 10 minuutin aikana lähettämät viestit** poistetaan koko palvelimelta, jotta spämmi pysähtyy, jos se on ehtinyt levitä muille kanaville.
- Toiminto lisätään automaattisen moderoinnin lokiin (syy: *Spämmi kaapatun käyttäjätilin kautta*).

Jos olet valinnut [viiveen ennen rangaistusta](#grace), jäsenellä on ensin mahdollisuus kertoa, että kyse oli erehdyksestä.

## 🛠️ HoneyPotin käyttöönotto {#config}

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa ”**Suojaus**”-välilehti.
3. Napsauta ”**HoneyPot**”-kohdan vieressä olevaa ”**Määritä**”-painiketta.
4. Napsauta oikeassa yläkulmassa ”**Ota käyttöön**”: RaidProtect luo kanavan, määrittää oikeudet ja lähettää varoitusviestin.

<Settings start="honeypot" />

Kun kanava on luotu, voit:
- **Luoda kanavan uudelleen** (painike ”**HoneyPot-kanava**”-kohdan vieressä): poistaa vanhan kanavan ja luo uuden, jolla on uusi nimi. Hyödyllinen, jos epäilet jäsenen jakaneen ansakanavan nimen, jotta muut tilit voisivat välttää sen.
- **Poistaa käytöstä** (kytkin oikeassa yläkulmassa): poistaa kanavan ja lopettaa toiminnon.

:::warning Vaaditut oikeudet
RaidProtect tarvitsee oikeudet `Hallinnoi kanavia` ja `Anna jäsenille porttikielto`. Ilman niitä näkyviin tulee virheilmoitus ja painikkeet pysyvät harmaina.
:::

### Rangaistuksen valinta {#sanction}

Oletuksena HoneyPot antaa **softbanin**. Valitsimessa ”**Annettava rangaistus**” on useita [rangaistuksia](/fi/learn/discord-sanctions):

| Rangaistus | Vaikutus | Saatavuus |
|---|---|---|
| **Porttikielto** | Poistaa jäsenen palvelimelta ja poistaa hänen viimeisimmät viestinsä. Väliaikainen (oletuksena 1 päivä). | Ilmainen |
| **Softban** | Antaa porttikiellon ja poistaa sen heti: viestit poistuvat, mutta jäsen voi palata | Ilmainen |
| **Poisto palvelimelta (Kick)** | Poistaa jäsenen palvelimelta, ja hän voi palata vapaasti | Premium |
| **Aikakatkaisu** | Estää jäsentä puhumasta valitun ajan (enintään 28 päivää) | Premium |
| **Jail** | Antaa palvelimellesi määritetyn [Jail-roolin](./sanctions.mdx#jail) | Premium |
| **Mykistys** | Antaa palvelimellesi määritetyn [mykistysroolin](./sanctions.mdx#mute) | Premium |

Kestollisille rangaistuksille (porttikielto, aikakatkaisu, jail, mykistys) valitse kesto ”**Kesto**”-valitsimesta (oletuksena 1 päivä) tai ”**Mukautettu arvo**”, jolla kirjoitat oman kestosi (esimerkiksi `5m`, `1h`, `2d`; vähintään 1 minuutti). Valitsin on harmaana softbanille ja poistolle palvelimelta, joilla ei ole kestoa.

Valitsimen ehdotukset riippuvat rangaistuksesta:

| Rangaistus | Ehdotetut kestot |
|---|---|
| **Porttikielto** | Pysyvä, 1 päivä, 7 päivää, 30 päivää |
| **Jail** | Pysyvä, 1 tunti, 1 päivä, 7 päivää |
| **Mykistys** | 5 minuuttia, 1 tunti, 1 päivä, 7 päivää |
| **Aikakatkaisu** | 5 minuuttia, 1 tunti, 1 päivä, 28 päivää |

Porttikielto ja jail voivat olla **pysyviä**: rangaistus ei pääty itsestään. Kun vaihdat rangaistusta, valittu kesto säilyy, jos se on edelleen mahdollinen (pysyvä kesto ei siirry aikakatkaisulle eikä mykistykselle, ja aikakatkaisu pysyy alle 28 päivässä).

:::tip
**Softban** on hyvä kompromissi: se siivoaa viestit ja poistaa kaapatun tilin, mutta oikea omistaja voi palata, kun hän on suojannut tilinsä.
:::

:::info
Vain **porttikielto** ja **softban** antavat Discordin poistaa kaapatun tilin viestit natiivisti **koko palvelimelta** yhdellä kertaa.  
Muissa rangaistuksissa (poisto palvelimelta, aikakatkaisu, jail, mykistys) RaidProtect poistaa viestit itse: ne on varattu [Premium](/fi/premium)-palvelimille.
:::

:::info
- **Jail** tai **mykistys** ilman määritettyä roolia muuttuu **aikakatkaisuksi**. Valitsin kertoo tämän rangaistuksen alla.
- Jos palvelimesi menettää Premiumin, Premium-rangaistus palaa automaattisesti **softbaniksi** seuraavalla laukeamiskerralla.
:::

### Viive ennen rangaistusta {#grace}

Vilpittömässä mielessä toimiva jäsen voi kirjoittaa HoneyPotiin erehdyksessä. **Viive ennen rangaistusta** antaa hänelle aikaa ilmoittaa asiasta ennen kuin hän saa rangaistuksen.

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa ”**Suojaus**”-välilehti.
3. Napsauta ”**HoneyPot**”-kohdan vieressä olevaa ”**Määritä**”-painiketta.
4. Valitse kohdassa ”**Viive ennen rangaistusta**” joko ”**Välitön rangaistus**” (oletus) tai ”**Kysy ensin, rangaistus … jälkeen**” (30 sekuntia, 1 minuutti, 2 minuuttia tai 5 minuuttia).

Kun viive on käytössä:
- viesti **poistetaan** ja jäsen **mainitaan** ansakanavalla, ja mukana on ”**Se oli erehdys**”-painike;
- vain tämä jäsen voi napsauttaa painiketta. Jos hän napsauttaa ajoissa, rangaistusta ei anneta;
- jos painiketta ei napsauteta ennen viiveen päättymistä, rangaistus annetaan.

:::info
Spämmibotti lähettää yleensä saman tekstin kaikkialle. Tili, joka lähettää **saman viestin** muualle, saa rangaistuksen **heti**, odottamatta.
:::

### Ohitetut jäsenet {#ignore}

Voit valita, **ketä ei rangaista**, kun joku kirjoittaa HoneyPotiin, ”**Ohitetut jäsenet**”-valitsimesta:
- ”**Ei kukaan (paitsi jäsenet, joita ei voi moderoida)**” *(oletus)*: kaikki saavat rangaistuksen, myös henkilökunta. Vain jäsenet, joita botti ei voi moderoida (rooli RaidProtectia ylempänä), säästetään automaattisesti.
- ”**Henkilökunta (Ylläpitäjä / Hallinnoi palvelinta / Hallinnoi kanavia)**”: jäseniä, joilla on oikeus `Ylläpitäjä`, `Hallinnoi palvelinta` tai `Hallinnoi kanavia`, ei rangaista.
- ”**Antispamin ohittamat jäsenet**”: RaidProtect käyttää uudelleen [anti-spamin](./anti-spam.mdx#ignore) ohitettuja rooleja ja jäseniä. Jos tämä lista on tyhjä, ohitetaan jäsenet, joilla on oikeus `Ylläpitäjä`, `Hallinnoi palvelinta` tai `Hallinnoi viestejä`.

:::info
RaidProtect **ei koskaan rankaise itseään eikä muita botteja**. Botit eivät laukaise HoneyPotia.
:::

## ℹ️ Komento /honeypot {#command}

Komento `/honeypot` avaa HoneyPotin asetusnäkymän suoraan ilman `/settings`-komentoa. Se vaatii oikeuden `Hallinnoi palvelinta`.

Käytä komentoa: ```/honeypot```

## 🤝 HoneyPot ja ScamLens toimivat yhdessä paremmin {#scamlens-combo}

RaidProtectissa on jo valmiina **[ScamLens](./scam-images.md)**, joka analysoi kuvat ja poistaa ne, jotka ovat tunnettuja huijauksia (kryptovaluutat, väärennetyt arvonnat, väärennetyt kasinomainokset).

Nämä kaksi toimivat käsi kädessä:
- **ScamLens käsittelee ensin.** Jos HoneyPotiin lähetetty kuva on jo tunnettu, ScamLens poistaa viestin ja rankaisee vaarantunutta tiliä, eikä HoneyPotin rangaistusta anneta sen lisäksi. Jos ScamLens poistaa viestin rankaisematta, HoneyPot rankaisee heti ilman [viivettä](#grace).
- **HoneyPot ottaa vastuulleen** kaiken muun: uudet kuvat, joita ei vielä tunneta, linkkispämmin, massamaininnat, tekstiraidit ja botit.
- **Jokainen HoneyPotin pyydystämä uusi kuva vahvistaa ScamLensiä**, joka voi sen jälkeen estää kuvan kaikilla suojatuilla palvelimilla.
- **ScamLens seuraa HoneyPotiasi**: niin kauan kuin et anna sille omaa asetusta, se käyttää HoneyPotisi [rangaistusta ja kestoa](./scam-images.md#config).

ScamLens on jo oletuksena käytössä palvelimellasi. **HoneyPotin käyttöönotto ei riko mitään**: se vain täydentää jo olemassa olevaa ja auttaa RaidProtectia suojaamaan koko yhteisöä paremmin.

## Usein kysytyt kysymykset {#faq}

### Onko HoneyPotista hyötyä, jos minulla on jo ScamLens?

Kuvahuijauksiin ScamLens riittää hyvin: se on oletuksena käytössä, ja se tunnistaa, poistaa ja rankaisee ne itse. HoneyPot on hyödyllisin muunlaisen spämmin estämisessä, kuten linkkispämmissä, tekstiraideissa ja boteissa.

### Minkä rangaistuksen HoneyPot antaa?

Oletuksena softbanin. Voit valita toisen rangaistuksen: porttikielto ja softban ovat ilmaisia, kun taas poisto palvelimelta, aikakatkaisu, jail ja mykistys on varattu Premium-palvelimille. HoneyPotin porttikielto kestää oletuksena 1 päivän, ja kestoa voi muuttaa.

### Jäsen kirjoitti HoneyPotiin erehdyksessä, mitä teen?

Ota käyttöön viive ennen rangaistusta: viesti poistetaan, jäsen mainitaan, ja hänellä on 30 sekunnista 5 minuuttiin aikaa napsauttaa ”Se oli erehdys”. Jos hän napsauttaa ajoissa, hän ei saa rangaistusta. Tili, joka on lähettänyt saman viestin muualle, saa kuitenkin rangaistuksen heti.

### Saako henkilökunta rangaistuksen, jos se kirjoittaa HoneyPotiin?

Se riippuu asetuksesta ”Ohitetut jäsenet”. Oletuksena kaikki saavat rangaistuksen, myös henkilökunta. RaidProtect ei koskaan rankaise itseään, eivätkä botit koskaan laukaise ansaa.

### Mitä HoneyPotiin jääneen tilin viesteille tapahtuu?

Rangaistuksen lisäksi jäsenen viimeisten 10 minuutin aikana lähettämät viestit poistetaan koko palvelimelta, jotta spämmi pysähtyy, jos se on ehtinyt levitä muille kanaville.
