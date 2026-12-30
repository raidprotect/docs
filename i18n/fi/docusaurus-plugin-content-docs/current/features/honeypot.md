---
title: "Discord HoneyPot: houkutuskanava spämmääjiä vastaan"
heading: "HoneyPot: houkutuskanava spämmääjiä vastaan"
sidebar_label: HoneyPot
description: "Luo Discord-palvelimellesi houkutuskanava: sinne kirjoittavat kaapatut tilit ja spämmibotit saavat rangaistuksen ja niiden viestit poistetaan."
keywords: ["ansakanava", "bottiansa", "syöttikanava", "hunajapurkki", "spämmibotit kiinni"]
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

[Kaapattu tili](/learn/token-grabber) tai spämmibotti lähettää usein saman viestin palvelimen jokaiselle kanavalle. RaidProtectin **HoneyPot** käyttää tätä saadakseen sen kiinni: se on anti-spam-houkutuskanava, jolle **[kenenkään ei pidä kirjoittaa](/learn/honeypot-warming)**. Oikeat jäsenesi välttävät sitä, ja ne, jotka silti kirjoittavat sinne, saavat rangaistuksen automaattisesti.

<HoneypotMockup />

<InBrief>

- <BotIcon name="HoneyPotWhite" />**Mihin sitä käytetään:** [kaapattujen tilien](/learn/hacked-account) ja botien pyydystämiseen, jotka spämmäävät linkkejä tai tekstiä.
- <BotIcon name="Sanctions" />**Oletus:** käyttöön otettuna se antaa heti softbanin.
- <BotIcon name="Settings" />**Mistä asetetaan:** <SettingsPath to={['Suojaus', 'HoneyPot']} />

</InBrief>

## <BotIcon name="HoneyPotWhite" />Miten houkutuskanava toimii? {#working}

Kun otat HoneyPotin käyttöön, RaidProtect luo tekstikanavan **palvelimesi aivan ylimmäksi**, ja kanavalle arvotaan selkeä nimi. Kanavalla on kolme ominaisuutta:

- **Kaikki voivat kirjoittaa sinne**, myös jäsenet, jotka eivät ole vielä suorittaneet captchaa, ja jäsenet, joilla on [Jail-rooli](./sanctions.mdx#jail). Tämä on tarkoituksellista: kaapatun tilin tai botin ei pidä päästä välttämään ansaa.
- **Varoitusviesti** (”ÄLÄ LÄHETÄ TÄNNE VIESTEJÄ”) lähetetään kanavan luonnin yhteydessä, ja siinä on ”**Translate**”-painike, jotta jokainen voi lukea sen omalla kielellään.
- **Merkittyjen tilien laskuri** ilmestyy painikkeena ”**Translate**”-painikkeen viereen heti, kun ensimmäinen tili jää kiinni.

Heti kun jäsen kirjoittaa tälle kanavalle:

1. RaidProtect antaa **valitsemasi rangaistuksen** (porttikielto, softban, poisto palvelimelta, aikakatkaisu tai jail) lähettämättä sille yksityisviestiä.
2. **Jäsenen viimeisten 10 minuutin aikana lähettämät viestit** poistetaan koko palvelimelta, jotta spämmi pysähtyy, jos se on jo levinnyt muille kanaville.
3. Toiminto lisätään automaattisen moderoinnin lokiin (syy: *Spämmi kaapatun käyttäjätilin kautta*).

Jos olet valinnut [viiveen ennen rangaistusta](#grace), jäsenellä on ensin mahdollisuus kertoa, että kyse oli erehdyksestä.

## <BotIcon name="Settings" />HoneyPotin käyttöönotto {#config}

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

### Avaa näkymä komennolla /honeypot {#command}

Komento `/honeypot` avaa tämän näkymän suoraan ilman `/settings`-komentoa.

<Command name="/honeypot" />

### Rangaistuksen valinta {#sanction}

<SettingsPath to={['Suojaus', 'HoneyPot', 'Annettava rangaistus']} />

Oletuksena HoneyPot antaa **softbanin**. Se on hyvä kompromissi: se siivoaa viestit ja poistaa kaapatun tilin palvelimelta, mutta sen oikea omistaja voi palata, kun tili on suojattu. Käytettävissä on myös muita [rangaistuksia](/learn/discord-sanctions):

| Rangaistus | Vaikutus | Valittavat kestot | Saatavuus |
|---|---|---|---|
| **Porttikielto** | Poistaa jäsenen palvelimelta ja poistaa hänen viimeaikaiset viestinsä. Väliaikainen (oletuksena 1 päivä). | Pysyvä, 1 päivä, 7 päivää, 30 päivää | Ilmainen |
| **Softban** | Antaa porttikiellon ja poistaa sen: viestit poistuvat, mutta jäsen voi palata | Ei | Ilmainen |
| **Poisto palvelimelta (kick)** | Poistaa jäsenen, joka voi palata vapaasti | Ei | <PremiumTag /> |
| **Aikakatkaisu** | Estää jäsentä puhumasta valitun ajan (enintään 28 päivää ilman Mute-roolia) | 5 minuuttia, 1 tunti, 1 päivä, 28 päivää | <PremiumTag /> |
| **Jail** | Antaa palvelimellesi määritetyn [Jail-roolin](./sanctions.mdx#jail) | Pysyvä, 1 tunti, 1 päivä, 7 päivää | <PremiumTag /> |

Kestollisissa rangaistuksissa valitse kesto ”**Kesto**”-valitsimesta (oletus 1 päivä) tai ”**Mukautettu arvo**”, jos haluat kirjoittaa oman (esimerkiksi `5m`, `1h`, `2d`; vähintään 1 minuutti). Valitsin on harmaana softbanille ja poistolle palvelimelta.

**Pysyvä** porttikielto tai jail ei pääty itsestään. Jos vaihdat rangaistusta, valittu kesto säilyy, kun se on edelleen mahdollinen (pysyvästä ei tule aikakatkaisua).

Vain **porttikielto** ja **softban** antavat Discordin poistaa kaapatun tilin viestit natiivisti **koko palvelimelta** yhdellä kertaa.

<PremiumCard only>

Muissa rangaistuksissa (poisto palvelimelta, aikakatkaisu, jail) RaidProtect poistaa viestit itse.

</PremiumCard>

:::info Kun rangaistus muuttuu
- **Jail** ilman määritettyä roolia muuttuu **aikakatkaisuksi**. Valitsin kertoo tämän rangaistuksen alla.
- Jos palvelimellasi on [Mute-rooli](./sanctions.mdx#mute), [Mute-kynnystäsi](./sanctions.mdx#mute-threshold) pidempi aikakatkaisu toteutetaan sillä.
- Jos palvelimesi menettää Premiumin, Premium-rangaistus palaa automaattisesti **softbaniksi** seuraavalla laukeamiskerralla.
:::

### Viive ennen rangaistusta {#grace}

<SettingsPath to={['Suojaus', 'HoneyPot', 'Viive ennen rangaistusta']} />

Hyvässä uskossa oleva jäsen voi kirjoittaa HoneyPotiin vahingossa. **Viive ennen rangaistusta** antaa hänelle aikaa ilmoittaa siitä ennen rangaistusta. Valitse ”**Välitön rangaistus**” (oletus) tai ”**Kysy ensin, rangaistus … jälkeen**” (30 sekuntia, 1 minuutti, 2 minuuttia tai 5 minuuttia).

Kun viive on käytössä:

- viesti **poistetaan** ja jäsen **mainitaan** houkutuskanavalla ”**Se oli erehdys**”-painikkeen kanssa;
- vain tämä jäsen voi napsauttaa painiketta. Jos hän napsauttaa ajoissa, rangaistusta ei anneta;
- jos painiketta ei napsauteta ennen viiveen päättymistä, rangaistus annetaan.

:::info
Spämmibotti lähettää yleensä saman tekstin kaikkialle. Tili, joka lähettää **saman viestin** muualle, saa rangaistuksen **heti**, odottamatta.
:::

### Ohitetut jäsenet {#ignore}

<SettingsPath to={['Suojaus', 'HoneyPot', 'Ohitetut jäsenet']} />

Valitse, **ketä ei rangaista**, kun HoneyPotiin tulee viesti:

- ”**Ei kukaan (paitsi jäsenet, joita ei voi moderoida)**” *(oletus)*: kaikki saavat rangaistuksen, myös henkilökunta. Vain jäsenet, joita botti ei voi moderoida (rooli RaidProtectia ylempänä), säästetään automaattisesti.
- ”**Henkilökunta (Ylläpitäjä / Hallinnoi palvelinta / Hallinnoi kanavia)**”: jäseniä, joilla on oikeus `Ylläpitäjä`, `Hallinnoi palvelinta` tai `Hallinnoi kanavia`, ei rangaista.
- ”**Antispamin ohittamat jäsenet**”: RaidProtect käyttää uudelleen [anti-spamin](./anti-spam.mdx#ignore) ohitettuja rooleja ja jäseniä. Jos tämä lista on tyhjä, ohitetaan jäsenet, joilla on oikeus `Ylläpitäjä`, `Hallinnoi palvelinta` tai `Hallinnoi viestejä`.

RaidProtect **ei koskaan rankaise itseään eikä muita botteja**: botit eivät laukaise HoneyPotia.

## <BotIcon name="ScamLens" />HoneyPot ja ScamLens: kumpi tekee mitä? {#scamlens-combo}

**[ScamLens](./scam-images.md)** on RaidProtectin huijauksilta suojaava toiminto. Se on oletuksena käytössä palvelimellasi ilman mitään asetuksia: se analysoi kuvat, poistaa tunnetut huijaukset (krypto, väärennetyt arvonnat, väärennetyt kasinotarjoukset) ja rankaisee vaarantunutta tiliä erittäin luotettavasti.

Kuvahuijauksiin ScamLens siis riittää hyvin. HoneyPot täydentää sitä, jos haluat maksimaalisen turvan ja estää **muunlaisen spämmin**. Kun molemmat ovat käytössä:

- **ScamLens toimii ensin.** Jos HoneyPotiin lähetetty kuva on jo tunnettu, ScamLens poistaa viestin ja rankaisee vaarantunutta tiliä, eikä HoneyPotin rangaistus tule sen lisäksi. Jos ScamLens poistaa viestin antamatta rangaistusta, HoneyPot rankaisee heti ilman [viivettä](#grace).
- **HoneyPot ottaa vastuulleen** kaiken muun: uudet kuvat, joita ei vielä tunneta, linkkispämmin, massamaininnat, tekstiraidit ja botit.
- **Jokainen HoneyPotin pyydystämä uusi kuva vahvistaa ScamLensiä**, joka voi sen jälkeen estää kuvan kaikilla suojatuilla palvelimilla.
- **ScamLens seuraa HoneyPotiasi**: niin kauan kuin et anna sille omaa asetusta, se käyttää HoneyPotisi [rangaistusta ja kestoa](./scam-images.md#config).

## Usein kysytyt kysymykset {#faq}

### Miten estän spämmibotit Discordissa?

Ota HoneyPot käyttöön `/settings`-komennon Suojaus-välilehdellä: botti, joka lähettää viestejä kaikille kanaville, kirjoittaa myös houkutuskanavalle ja saa rangaistuksen automaattisesti. [Anti-spam](./anti-spam.mdx) hoitaa jäsenet, jotka lähettävät liikaa viestejä muilla kanavilla, ja [ScamLens](./scam-images.md) huijauskuvat.

### Miten luon HoneyPot-kanavan Discordiin?

Sinun ei tarvitse luoda kanavaa itse. Anna komento `/honeypot` ja napsauta ”**Ota käyttöön**”: RaidProtect luo houkutuskanavan palvelimen ylimmäksi, asettaa sen oikeudet ja lähettää sinne varoitusviestin.

### Onko HoneyPot ilmainen?

Kyllä. Houkutuskanava on ilmainen, ja rangaistuksena ovat softban tai porttikielto. Poisto palvelimelta, aikakatkaisu ja jail on varattu [Premium](/premium)-palvelimille.

### Onko HoneyPotista hyötyä, jos minulla on jo ScamLens?

Kuvahuijauksiin ScamLens riittää hyvin: se on oletuksena käytössä, ja se tunnistaa, poistaa ja rankaisee ne itse. HoneyPot on hyödyllisin muunlaisen spämmin estämisessä, kuten linkkispämmissä, tekstiraideissa ja boteissa.

### Minkä rangaistuksen HoneyPot antaa?

Oletuksena softbanin. Voit valita toisen rangaistuksen: porttikielto ja softban ovat ilmaisia, kun taas poisto palvelimelta, aikakatkaisu ja jail on varattu Premium-palvelimille. HoneyPotin porttikielto kestää oletuksena 1 päivän, ja kestoa voi muuttaa.

### Mitä teen, jos jäsen kirjoitti HoneyPotiin vahingossa?

Ota viive ennen rangaistusta käyttöön: viesti poistetaan, jäsen mainitaan, ja hänellä on 30 sekunnista 5 minuuttiin aikaa napsauttaa ”**Se oli erehdys**”. Jos hän napsauttaa ajoissa, hän ei saa rangaistusta. Tili, joka on lähettänyt saman viestin muualle, saa sen sijaan rangaistuksen heti.

### Saako henkilökunta rangaistuksen, jos he kirjoittavat HoneyPotiin?

Se riippuu asetuksesta ”**Ohitetut jäsenet**”. Oletuksena kaikki saavat rangaistuksen, myös henkilökunta. RaidProtect ei koskaan rankaise itseään, eikä botit laukaise ansaa.

### Mitä HoneyPotiin jääneen tilin viesteille tapahtuu?

Rangaistuksen lisäksi jäsenen viimeisten 10 minuutin aikana lähettämät viestit poistetaan koko palvelimelta, jotta spämmi pysähtyy, jos se on ehtinyt levitä muille kanaville.
