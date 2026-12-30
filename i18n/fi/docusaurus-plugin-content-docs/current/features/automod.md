---
title: "Discordin AutoMod: estä linkit, sanat ja kuvat"
heading: "AutoMod: suodata linkit, sanat ja kuvat"
sidebar_label: Automod
description: "Estä linkit, kielletyt sanat, kutsut ja huijauskuvat Discord-palvelimellasi RaidProtectista säädettävällä AutoModilla."
keywords: ["kirosanat", "loukkaukset", "kielletyt sanat", "sanasuodatin", "estä sana", "estä linkit", "linkkien esto", "Discord-kutsut", "mainostaminen"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

[Huijauslinkki](/learn/discord-scams), haukkumasana tai kutsu toiselle palvelimelle voidaan julkaista mihin aikaan tahansa, vaikka yksikään moderaattori ei olisi paikalla. RaidProtectin **Automod** poistaa tällaiset sisällöt itse omilla suodattimillaan ja **Discordin AutoModin** suodattimilla, jotka on koottu samaan näkymään. Jokaisella suodattimella on oma rangaistuksensa viestin kirjoittajalle.

<InBrief>

- <BotIcon name="Filter" />**Mihin sitä käytetään:** estämään linkit, tiedostot, sanat, kutsut ja lempinimet, joita et halua palvelimellesi.
- <BotIcon name="ScamLens" />**Oletuksena:** [Kuvat](#images)-suodatin on käytössä. Muut otat käyttöön tarpeen mukaan.
- <BotIcon name="Settings" />**Mistä sen asetukset löytyvät:** <SettingsPath to={['Suojaus', 'Automod']} />

</InBrief>

## <BotIcon name="Filter" />Miten Automod toimii? {#working}

Kaksi työkalua on nimeltään lähes sama:

- **Discordin AutoMod** on osa Discordia. Se estää viestin **ennen lähettämistä**, joten kukaan ei näe sitä. RaidProtect luo ja säätää sen säännöt puolestasi.
- **RaidProtectin Automod** on näkymä, johon kaikki suodattimet on koottu. Niille, joita Discord ei tarjoa, RaidProtect lukee viestin ja poistaa sen **heti lähettämisen jälkeen**.

Suodattimet ovat tässä järjestyksessä, jossa näkymä ne näyttää:

| Suodatin | Mitä se kohdistuu | Kuka soveltaa |
| --- | --- | --- |
| [Kuvat](#images) | Tunnetut huijauskuvat | RaidProtect |
| [Tiedostot](#files) | Kielletyt tiedostopäätteet, kuten `.exe` | RaidProtect |
| [Linkit](#links) | Kaikki linkit tai vain vaaralliset | Discord estää, RaidProtect analysoi |
| [Viestit](#rules) | Sanat, regex-lausekkeet ja valmiit säännöt | Discord, ja RaidProtect <PremiumTag />-palvelimilla |
| [Muut palvelimet](#servers) | Kutsut, välitetyt viestit ja palvelimen tagit | RaidProtect, tai Discord, jos kaikki kutsut hylätään |
| [Jäsenten profiilit](#profile) | Ongelmalliset lempinimet | Discord, ja RaidProtect <PremiumTag />-palvelimilla |
| [Discordin suodattimet](#discord) | Spämmi, mainintaspämmi ja liputetut sanat | Discord |

## <BotIcon name="Settings" />Automodin määrittäminen {#config}

1. Suorita [komento `/settings`](../setup.md#settings).
2. Avaa ”**Suojaus**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**Automod**” vieressä.
4. Napsauta ”**Määritä**” säädettävän suodattimen vieressä.

<Settings start="automod" />

Niin kauan kuin suodatin on pois käytöstä, sen näkymän alareuna muistuttaa siitä: ”**Suodatin on pois käytöstä**: yllä olevat säännöt eivät ole voimassa.” Mukana on ”**Ota käyttöön**”-painike. Jos poistut muokkaamasi suodattimen näkymästä ottamatta sitä käyttöön, RaidProtect ehdottaa sen käyttöönottoa ennen lähtöäsi (”**Jätä pois käytöstä**” on valmiiksi valittu).

## <BotIcon name="ScamLens" />Huijauskuvat {#images}

**Kuvat**-suodatin on **oletuksena käytössä**, eikä sinun tarvitse säätää mitään.

<FeatureCard icon="ScamLens" to="/docs/features/scam-images">

ScamLens poistaa tunnetut huijauskuvat (kryptohuijaukset, väärät lahjajaot, väärät kasinomainokset) ja rankaisee niiden lähettäjää. Tutustu sen toimintaan, rangaistuksen valintaan ja kuvaluetteloon.

</FeatureCard>

## <BotIcon name="Rules" />Tiedostopäätteet {#files}

**Tiedostopäätteet**-suodatin poistaa tiedostot, joiden pääte on kielletty. Voit estää tietyt päätteet (estolista) tai sallia vain tietyt (sallittujen lista), koko palvelimella tai kanavakohtaisesti.

- Tiimiäsi (oikeus **Hallinnoi palvelinta** tai **Hallinnoi viestejä**) ei koskaan kohdisteta.
- Myös välitetyn viestin tiedostot lasketaan.
- Ketju noudattaa kanavansa sääntöjä.

### Määritys {#files-config}

<SettingsPath to={['Suojaus', 'Automod', 'Tiedostot']} />

1. Ota suodatin käyttöön oikean yläkulman kytkimellä.
2. Valitse kohdassa ”**Koko palvelin**” tila: ”**Pois käytöstä**”, ”**Estolista**” tai ”**Sallittujen lista**”.
3. Valitse **ryhmiä**: Suoritettavat, Kuvat, Videot, Äänet, Arkistot, Asiakirjat.
4. Tarvittaessa kirjoita muita päätteitä pilkuilla erotettuina, esimerkiksi `exe, msi`. Piste on valinnainen.

Yksi sääntö hyväksyy enintään 50 vapaata päätettä ryhmien lisäksi.

<Settings start="files" />

:::warning
Sallittujen lista ilman tiedostopäätteitä ei hyväksy yhtään tiedostoa: jokainen lähetetty tiedosto poistetaan.
:::

### Kanava- ja kategoriakohtaiset säännöt {#files-channels}

Valitsin ”**Lisää, muokkaa tai poista kanava**” hoitaa kaiken:

- **Säännön lisääminen:** valitse ”**Lisää kanava**” ja sitten kanava, ketju tai kategoria. Kategoriasääntö koskee kaikkia sen kanavia.
- **Säännön muokkaaminen:** valitse kanava, jolle on jo asetettu sääntö.
- **Säännön poistaminen:** valitse tila ”**Poista**”.

Säännöt summautuvat: pääte, jota mikään sääntö ei mainitse, läpäisee kaikki säännöt. Jos useampi sääntö mainitsee saman päätteen, ratkaisee **tarkin**: kanava, sitten kategoria, sitten palvelin. Esimerkiksi kanavalla sallittu `.exe` menee läpi palvelimen estolistasta huolimatta.

| | Ilmainen | <PremiumTag /> |
|---|---|---|
| **Kanavakohtaiset säännöt** | 1 (ensimmäinen määritetty kanava) | 20 kanavaa tai kategoriaa |
| **Kategoriasääntö** | Ei | Kyllä |

Ilman Premiumia ylimääräiset säännöt säilytetään, mutta ne eivät ole käytössä.

### Vioittuneet tiedostot {#files-disguised}

Nimeä muuttamalla kuvaksi tai videoksi naamioitu tiedosto (`.png`-nimellä oleva `.exe`) tunnistetaan: Discord ei osaa lukea sitä oikeana kuvana.

Sallittujen lista hylkää sen aina. Valinta ”**Hylkää aina vioittuneet tiedostot**” poistaa sen myös kaikilta kanavilta, vaikka sallittujen listaa ei olisi.

### Rangaistus {#files-sanction}

Jokainen hylätty tiedosto poistetaan viestinsä mukana. Valitse kohdassa ”**Poistettujen viestien rangaistus**” lisäksi rangaistus kirjoittajalle tai ”**Vain viesti poistetaan**”. Rangaistus annetaan enintään kerran minuutissa jäsentä kohti.

Jokainen poistettu viesti kirjataan [moderointilokeihisi](./moderation.mdx#logs), ja kirjaukseen merkitään tiedosto, kanava ja kyseessä oleva pääte. Rangaistukset näkyvät [rangaistushistoriassa](./sanctions.mdx) syynä ”Kielletyn päätteen tiedosto”.

### Poikkeukset {#files-ignored}

Napsauta näkymän alareunassa ”**Muokkaa**” kohdan ”**Poikkeukset**” vieressä valitaksesi roolit ja jäsenet, joiden tiedostot menevät aina läpi, enintään 25 jokaiseen valitsimeen. Kanavalle kannattaa antaa pikemminkin [oma sääntö](#files-channels).

## <BotIcon name="Search" />Linkit {#links}

**Linkit**-näkymä kokoaa kaiken, mikä koskee viesteissä julkaistuja linkkejä. Toimintatapoja on kaksi:

- **[Linkkien estäminen](#links-block):** kaikki linkit hylätään, paitsi ne, jotka sallit.
- **[Linkkien analyysi](#links-scan):** linkit menevät läpi, ja RaidProtect poistaa vain ongelmalliset.

Voit ottaa käyttöön molemmat: analyysi tarkistaa silloin sen, minkä esto päästää läpi (vapautetut roolit ja kanavat, sallitut verkkotunnukset). Yksi [sallittujen verkkotunnusten](#links-domains) lista koskee molempia.

<SettingsPath to={['Suojaus', 'Automod', 'Linkit']} />

<Settings start="links" />

### Estä linkit {#links-block}

Discord hylkää jokaisen viestin, jossa on linkki, ennen lähettämistä, paitsi jos linkki johtaa [sallittuihin verkkotunnuksiisi](#links-domains) tai [GIF-sivustoille](#links-gifs).

Tämä on Viestien [valmis sääntö](#rules-catalog) ”**Linkit**”: sillä on samat asetukset (poikkeukset, viesti kirjoittajalle, rangaistus), ja se lähtee Discordiin, kun napsautat ”**Tallenna**”.

#### GIF {#links-gifs}

Discordissa valittu GIF on todellisuudessa linkki. Siksi sääntö päästää läpi sivustot **Tenor**, **Klipy**, **Giphy** ja **Imgur**. Jos haluat estää jonkin näistä, poista sen valinta kohdasta ”**Sallitut GIF- ja kuvasivustot**” ja tallenna.

### Linkkien analyysi {#links-scan}

RaidProtect seuraa jokaisen julkaistun linkin perille asti, vaikka se olisi lyhennetty tai kirjoitettu ilman `https://`, ja vertaa sitä haitallisten sivustojen listoihin. Myös muokatut viestit tarkistetaan. Analyysi on oletuksena pois käytöstä.

<SettingsPath to={['Suojaus', 'Automod', 'Linkit', 'Linkkien analyysi']} />

1. Ota analyysi käyttöön oikean yläkulman kytkimellä.
2. Valitse kohdassa ”**Poistetut linkit**”, mitä RaidProtect poistaa.
3. Valitse kohdassa ”**Toiminto**”, mitä sen jälkeen tapahtuu.

<Settings start="linkScan" />

| Linkin tyyppi | Mitä se sisältää | Aluksi |
| --- | --- | --- |
| **Vaaralliset linkit** | Tietojenkalastelu, huijaus, virus tai IP-loggeri, joka tallentaa jäsenten IP-osoitteen. | Poistetaan |
| **Epäilyttävät linkit** | Jäljittelevät tunnettua sivustoa tai ohjaavat epätavallisesti. Ei todistetta: sivusto voi olla rehellinen. | Liputetaan |
| **Aikuissivustot** | Pornografia ja eroottinen sisältö. | Menevät läpi |
| **Järkyttävät sivustot (gore)** | Todellinen väkivalta ja vammat. | Menevät läpi |
| **Uhkapelit** <PremiumTag /> | Kasinot ja nettivedonlyönti. | Menevät läpi |
| **Treffisivustot** <PremiumTag /> | Tinder, Badoo, Meetic ja muut treffisivustot. | Menevät läpi |
| **Piratismi** <PremiumTag /> | Laittomasti jaetut elokuvat, sarjat, pelit ja ohjelmat. | Menevät läpi |
| **Lyhennetyt linkit ja uudelleenohjaukset** <PremiumTag /> | bit.ly ja muut tai linkki, joka johtaa toiselle sivustolle. | Menevät läpi |

- Vaarallinen tai epäilyttävä linkki, jonka **valinnan poistat**, liputetaan edelleen tiimillesi.
- Aikuissivustot ja järkyttävät sivustot sallitaan edelleen **18+ kanavilla**.
- **Lyhennetty linkki** seurataan aina: jos se johtaa vaaralliselle sivustolle, sitä käsitellään vaarallisena linkkinä ilman Premiumia.

### Toiminto {#links-action}

Toiminto koskee kaikkia valittuja linkkejä:

- ”**Vain viesti poistetaan**”: viesti poistuu ilman rangaistusta.
- ”**Poista ja lähetä hälytys**”: viesti poistuu, ja tiimisi valitsee rangaistuksen [hälytyksestä](#links-alerts).
- **Rangaistus:** viesti poistuu ja sen kirjoittajaa rangaistaan automaattisesti valitsemallasi kestolla. Jäsen saa enintään yhden rangaistuksen minuutissa.

Poistetun viestin kirjoittajalle kerrotaan asiasta kanavalla lyhyellä viestillä, joka poistuu 8 sekunnin kuluttua. Voit ottaa sen pois käytöstä kohdassa ”**Hälytykset**”.

### Hälytykset {#links-alerts}

Jokainen hälytys on [ilmoitus](./reports.md): se näyttää linkin, osoitteen, johon se johtaa, ja syyn. Tiimisi ottaa sen hoitaakseen ja voi sitten:

- valita rangaistuksen;
- poistaa viestin ”**Poista viesti**”-painikkeella (oikeus **Hallinnoi viestejä**);
- sallia sivuston jatkossa ”**Salli tämä verkkotunnus**”-painikkeella (oikeus **Hallinnoi palvelinta**).

Hälytykset saapuvat [ilmoituskanavallesi](./reports.md#config-channel) tai moderointilokeihisi, jos sinulla ei ole sellaista. Napsauta ”**Muokkaa**” kohdan ”**Hälytykset**” vieressä, niin voit valita toisen kanavan ja mainittavan roolin tai olla mainitsematta ketään. Maininta lähetetään enintään 5 minuutin välein.

### Sallitut verkkotunnukset {#links-domains}

Sama lista koskee estoa ja analyysia, aliverkkotunnukset mukaan lukien. Kirjoita verkkotunnukset muodossa `esimerkki.fi`, yksi per rivi tai pilkuilla erotettuina. Jokainen muutos tulee voimaan heti.

Analyysi ei koskaan poista sallittua verkkotunnusta, mutta pysyy valppaana:

- jos verkkotunnus on haitallisten sivustojen listalla, saat hälytyksen;
- jos se ohjaa toiselle sivustolle, tarkistetaan määränpää.

**Rajat:** 25 verkkotunnusta, 100 <PremiumTag />-palvelimilla.

### Kutsut {#links-invites}

Discordin kutsut asetetaan [Muut palvelimet](#servers) -näkymässä, ja Linkit-näkymä muistuttaa, mitä niille tapahtuu. Kun ”**Estä linkit**” on käytössä:

- jos Muut palvelimet lajittelee ne listalla, esto päästää ne läpi ja listasi ratkaisevat;
- muuten ne estetään kuten muutkin linkit.

Linkit-säännön valinta ”**Estä myös kutsut**” hylkää ne kaikki, myös ne, jotka listasi hyväksyvät.

### Testaa linkkiä {#links-test}

Analyysinäkymän alareunassa napsauta ”**Testaa linkkiä**” ja liitä osoite: RaidProtect seuraa sitä ja kertoo, mitä sille tekisi, poistamatta mitään.

### Poikkeukset {#links-ignored}

Oletuksena analyysi ei tarkista tiimiäsi (oikeus **Hallinnoi palvelinta** tai **Hallinnoi viestejä**) eikä botteja. Kohdassa ”**Poikkeukset**” voit:

- ottaa ne mukaan, palvelimen omistajaa lukuun ottamatta;
- valita kanavat, roolit ja jäsenet, joiden linkit menevät aina läpi.

Bottia ei koskaan rangaista, vain sen viesti poistetaan.

### Lisäasetukset <span className="badge-premium">Premium</span> {#links-advanced}

<PremiumTag />-palvelimilla jokaisella linkkityypillä on oma toimintonsa: liputa, poista, poista ja hälytä tai poista ja rankaise. Valitset myös 18+ kanavilla sallitut aiheet.

## <BotIcon name="Custom" />Viestit {#rules}

**Viestit**-säännöt estävät sanoja, regex-lausekkeita (tekstikuvioita) tai RaidProtectin [valmiita sääntöjä](#rules-catalog). Kuten [Discordin suodattimet](#discord), ne kulkevat Discordin AutoModin kautta: viesti estetään ennen lähettämistä.

Discord sallii vain **6 sanasääntöä palvelinta kohti**. RaidProtect mahduttaa niihin kaikki sääntösi, enintään **25 sääntöä**. ”**Tila Discordissa**” näyttää, montako kuudesta on käytössä, myös muiden ylläpitäjien tai bottien säännöt mukaan lukien. <PremiumTag />-palvelimilla RaidProtect [soveltaa itse](#rules-raidprotect) säännöt, jotka eivät mahdu.

<SettingsPath to={['Suojaus', 'Automod', 'Viestit']} />

<Settings start="contentRules" />

### Säännön lisääminen {#rules-add}

Valitse säännön tyyppi ”**Lisää sääntö…**”-valikosta:

| Tyyppi | Mitä sääntö estää |
| --- | --- |
| **Sanalista** | Viestit, jotka sisältävät jonkin sanoista tai ilmaisuista, yksi per rivi. |
| **Regex** | Viestit, joissa jokin regex-lausekkeista löytää osuman, yksi regex per rivi. Vain kokeneille: huonosti kirjoitettu regex estää tavallisia viestejä. |
| **Maininnat** | Viestiin kirjoitetut jäsen- ja rooli-maininnat: kaikki paitsi valitut tai vain valitut. |
| **Valmis sääntö** | Katso [Valmiit säännöt](#rules-catalog). |

- **Jokerimerkit:** `sana*` estää kaiken, mikä alkaa sanalla ”sana”, ja `*sana*` kaiken, mikä sen sisältää.
- **Sanat ja regex yhdessä:** sanasääntöön voi lisätä myös regex-lausekkeita ja päinvastoin. Sen näkymässä on rivi ”**Estetyt sanat**” ja rivi ”**Regex**”, ja se estää viestin heti, kun jompikumpi löytää jotakin.
- **Maininnat:** vastauksen ping menee aina läpi, eivätkä `@everyone` ja `@here` kuulu tähän.
- **Esimerkki:** suositeltavaa on lisätä estettävä viesti [tarkistuksia](#rules-checks) varten.

Jos viestisääntöjä on yli 25, poista yksi lisätäksesi toisen.

<details>
<summary>Sääntöjen rajat ja regex-syntaksi</summary>

| Kohde | Raja |
| --- | --- |
| **Estetyt sanat** | 1 000 per sääntö, enintään 60 merkkiä kukin |
| **Regex** | 10 per sääntö, enintään 260 merkkiä kukin |
| **Mainintasäännön jäsenet ja roolit** | 25 jäsentä ja 25 roolia |
| **Sallitut sanat** | 100 per sääntö, enintään 60 merkkiä kukin |
| **Poikkeukset** | 25 roolia ja 25 kanavaa tai kategoriaa |
| **Esimerkit** | 10 estettävää viestiä ja 10 läpipäästettävää |

Regex-lausekkeet kirjoitetaan Discordin murteella (Rust): ilman eteen- tai taaksepäin katsovia ehtoja ja takaviittauksia. Kokeile niitä ensin [regex101](https://regex101.com/?flavor=rust)-palvelussa. Regex, jonka Discord hylkäisi, ilmoitetaan ennen tallennusta ja ongelmakohta mainitaan.

</details>

### Valmiit säännöt {#rules-catalog}

RaidProtect kirjoittaa ja ylläpitää nämä säännöt puolestasi:

| Sääntö | Mitä se estää |
| --- | --- |
| **Natiivit emojit** | Unicode-emojit (😀, 🎉…), liput mukaan lukien. Palvelinten mukautetut emojit menevät läpi, samoin ne, jotka lisäät kohtaan ”**Sallitut emojit**”. |
| **Sallitut aakkoset** | Viestit, jotka on kirjoitettu muulla kuin valituilla aakkosilla (latinalainen, kyrillinen, kreikkalainen, heprealainen, arabialainen, korealainen, japanilainen, kiinalainen, thai, intialainen). Numerot, välimerkit ja emojit menevät aina läpi. |
| **Zalgo** | Päällekkäisillä aksenteilla ylikuormitettu teksti, joka valuu viereisten viestien päälle. |
| **Näkymättömät merkit** | Näkymättömät välilyönnit, joilla kierretään suodattimia tai lähetetään tyhjiä viestejä. |
| **Linkit** | Viestit, jotka sisältävät linkin, myös piilotetut linkit ja ilman `https://` kirjoitetut linkit huijauksissa eniten käytettyihin verkkotunnuspäätteisiin (`.top`, `.cfd`, `.sbs`, `.xin`…). |
| **Kutsut** | Kaikki Discord-kutsut paitsi palvelimesi oma mukautettu osoite. |
| **Muotoilu** | Valittu muotoilu: isot otsikot, pieni teksti, lainaukset, luettelot, koodilohkot, spoilerit, piilotetut linkit. |

Kaksi näistä säännöistä otetaan käyttöön myös muualla Automodissa:

- **Linkit** [Linkit](#links-block)-näkymästä. Se noudattaa [sallittuja verkkotunnuksiasi](#links-domains) ja päästää [GIFit](#links-gifs) läpi, ellet poista niiden sivuston valintaa.
- **Kutsut** [Muut palvelimet](#servers-working) -näkymän tilalla ”**Kaikki estetty**”.

Kun säännöstä on uusi versio, sen ”**Versio**”-rivi kertoo siitä. Ilman Premiumia napsauta ”**Päivitä**”. <PremiumTag />-palvelimilla se siirtyy uusimpaan versioon itse.

### Säännön asetukset {#rules-settings}

Napsauta sääntöä kohdassa ”**Muokkaa sääntöä…**” säätääksesi:

| Asetus | Vaikutus |
| --- | --- |
| ”**Sallitut sanat & Poikkeukset**” | Sanat, roolit ja kanavat, jotka sääntö päästää läpi. |
| ”**Nimi, viesti ja syy**” | Säännön nimi, estetyn viestin kirjoittajalle Discordin viestin sijaan näytettävä viesti sekä rangaistuksiin liitetty syy. |
| ”**Rangaistus**” | RaidProtectin rangaistus, joka annetaan, kun sääntö estää viestin. Uusi sääntö alkaa 10 minuutin aikakatkaisulla. ”**Ei mitään, vain viesti estetään**” ei rankaise. |
| ”**Esimerkit**” | Viestejä, jotka säännön tulee estää, ja muita, lähellä olevia, jotka sen tulee päästää läpi. Kun läpipäästettävä viesti estetään, näkymä mainitsee syyllisen sanan tai regexin. |

- **Sallitut sanat:** ne eivät koskaan laukaise sääntöä, vaikka niissä olisi estetty sana. Jokerimerkit `*` hyväksytään. Säännöillä Zalgo, Näkymättömät merkit ja Muotoilu niitä ei ole.
- **Poikkeukset:** valitse roolit sekä kanavat tai kategoriat, enintään 25 kumpaakin. Kategoria kattaa kaikki kanavansa. Yksittäistä jäsentä ei voi vapauttaa. Discord hyväksyy 20 roolia sääntöä kohti: jos niitä on enemmän, sääntöä on [sovellettava RaidProtectin](#rules-raidprotect) kautta.
- **Säännön oma viesti:** se vie yhden Discordin 6 säännöstä, jota jaetaan vain sääntöjen kanssa, joilla on sama viesti.
- **Useita sääntöjä samalle viestille:** raskain rangaistus astuu voimaan.

### Missä sääntöä sovelletaan {#rules-placement}

Säännön kuvauksen alla oleva rivi kertoo sen:

- ”**Discord, sääntö Viestit**”: Discord soveltaa sitä.
- ”**RaidProtect**”: RaidProtect soveltaa sitä <PremiumTag />-palvelimilla.
- ”**Ei sovelleta**” ja syy: Discordin 6 sääntöä ovat täynnä, poikkeuksia on liikaa tai kuvio on sellainen, jota Discord ei osaa lukea.

Kun Discordin 6 sääntöä ovat täynnä, paikat menevät vanhimmille säännöille. Ilman Premiumia luettelo huomauttaa siitä: poista käytöstä sääntö, joka voi odottaa, niin sen paikka siirtyy seuraavalle tallennettaessa.

### RaidProtectin soveltamat säännöt <span className="badge-premium">Premium</span> {#rules-raidprotect}

<PremiumCard only compact>

Sääntö, joka ei mahdu Discordiin, toteutetaan RaidProtectissa samoilla sanoilla, samoilla poikkeuksilla ja samalla rangaistuksella. Näin käy, kun:

- Discordin 6 sanasääntöä ovat täynnä;
- sääntö vapauttaa yli 20 roolia;
- Discord ei osaa lukea sen kuviota;
- [profiilisäännöllä](#profile-raidprotect) on omia poikkeuksia tai palvelimen profiilisääntö kuuluu ylläpitäjälle tai toiselle botille.

Discord estää viestin ennen kuin se lähtee. RaidProtect puolestaan poistaa sen heti lähettämisen jälkeen ja tarkistaa myös muokatut viestit. Säännöt eivät koskaan koske jäseniä, joilla on oikeus **Ylläpitäjä** tai **Hallinnoi palvelinta**, aivan kuten Discordissa.

Luettelon yläreunan ”**Suoritusbudjetti**” näyttää, kuinka suuren osan nämä säännöt jo käyttävät. Sääntö, joka ylittäisi sen, hylätään: kevennä sitä tai poista jokin toinen käytöstä. Jos säännön tarkistaminen käy liian raskaaksi, RaidProtect katkaisee sen ja sen näkymä kertoo siitä: muokkaa sen kuviota käynnistääksesi sen uudelleen.

Jos palvelin menettää Premiumin, nämä säännöt säilyvät, mutta niitä ei enää sovelleta.

</PremiumCard>

### Tarkistukset ennen tallennusta {#rules-checks}

Ennen tallennusta RaidProtect testaa jokaisen säännön:

- **Esimerkkiesi avulla** jokaisen muutoksen yhteydessä: sen on estettävä estettävät viestit ja päästettävä muut läpi.
- **Tavallisilla viesteillä ja lempinimillä** useilla kielillä. Jos se estäisi huomattavan osan niistä, RaidProtect varoittaa esimerkein ja kieltäytyy tallentamasta sitä tietyn rajan jälkeen.
- **Muihin sääntöihin verrattuna:** sääntö, joka estäisi kaikki viestit tai joka on jo olemassa kaksoiskappaleena, hylätään.

Korjattava sääntö estää tallennuksen: näkymä kertoo, mikä sääntö ja miksi.

### Tallentaminen {#rules-save}

Muutoksesi odottavat, kunnes napsautat ”**Tallenna**”: ne lähtevät silloin Discordiin kerralla. ”**Hylkää muutokset**” palauttaa viimeksi tallennetun version. Automod-näkymä muistuttaa tallentamattomista muutoksista ja kertoo, kuka ne teki.

:::warning
RaidProtect tarvitsee oikeuden **Hallinnoi palvelinta** luodakseen AutoMod-sääntönsä ja oikeuden **Aseta jäsenille aikakatkaisu** antaakseen aikakatkaisuja.
:::

### Muiden ylläpitäjien säännöt {#rules-adopt}

RaidProtect ei muokkaa ylläpitäjän tai toisen botin luomia sanasääntöjä. Ne listataan kohdassa ”**Muiden ylläpitäjien säännöt**”.

Valitse yksi kohdasta ”**Ota sääntö omaksesi…**”, niin voit hallita sitä RaidProtectista: siitä tulee yksi sääntö, jossa ovat sen sanat, regex-lausekkeet, poikkeukset ja viesti, ja alkuperäinen poistetaan, kun RaidProtectin säännöt on luotu.

Jos omaksuttu sääntö ei löydä paikkaa Discordista, näkymä varoittaa, että alkuperäinen poistetaan korvaamatta: tee sille tilaa tai poista se omaksumisesta säilyttääksesi alkuperäisen.

## <BotIcon name="Invite" />Muut palvelimet {#servers}

**Muut palvelimet** -suodatin valvoo kaikkea, mikä johtaa muille Discord-palvelimille: **kutsuja**, **välitettyjä viestejä**, **kanavalinkkejä** ja **tapahtumalinkkejä** sekä jäsentesi näyttämiä **palvelimen tageja**. Se estää holtittoman mainonnan sekä kilpailevat tai haitalliset palvelimet koskematta kumppaneihisi.

### Miten se toimii? {#servers-working}

Kolmea käyttäytymistä säädetään erikseen:

| Toiminto | Mitä tapahtuu, jos se hylätään |
|---|---|
| **Kutsu** | Kutsun sisältävä viesti poistetaan. |
| **Välitetty viesti tai kanavalinkki** | Viesti, joka on välitetty tältä palvelimelta tai joka sisältää linkin sen kanaviin tai tapahtumiin, poistetaan. |
| **Näkyvä palvelimen tagi** | Jäsen asetetaan **karanteeniin** [jail-roolilla](./sanctions.mdx#jail). Karanteeni päättyy heti, kun hän poistaa tagin. |

Jokainen noudattaa jotakin näistä tiloista:

| Tila | Vaikutus |
|---|---|
| ”**Pois käytöstä**” | Mitään ei suodateta. |
| ”**Estolista**” | Listan palvelimet hylätään, muut menevät läpi. |
| ”**Sallittujen lista**” | Vain listan palvelimet menevät läpi, kaikki muut hylätään. |
| ”**Kaikki estetty**”, vain kutsuille | Discord hylkää kaikki kutsut ennen lähettämistä listoistasi riippumatta. Tämä on [valmis sääntö](#rules-catalog) ”**Kutsut**”. |

**Mitä luetaan.** Myös `ptb.`- ja `canary.`-kutsulinkit lasketaan. Upotukseen, komponenttiin tai välitettyyn viestiin kätketyt kutsut luetaan, samoin jälkikäteen muokatut viestit.

**Mikä menee aina läpi.** Oma palvelimesi minkä tahansa kutsunsa kautta sekä RaidProtectin palvelinten kutsut ja tagit. Tiimiäsi (oikeus **Hallinnoi palvelinta** tai **Hallinnoi viestejä**) ei koskaan kohdisteta.

### Määritys {#servers-config}

<SettingsPath to={['Suojaus', 'Automod', 'Muut palvelimet']} />

Ota suodatin käyttöön oikean yläkulman kytkimellä ja valitse sitten tila jokaiselle käyttäytymiselle.

<Settings start="serverRefs" />

:::tip
Jos haluat sallia vain kumppaneidesi kutsut, aseta ”**Kutsu**” tilaan ”**Sallittujen lista**” ja lisää kumppanisi sallittujen listalle. Tyhjä sallittujen lista hylkää kaikki kutsut muille palvelimille.
:::

### Palvelinlistat {#servers-lists}

<SettingsPath to={['Suojaus', 'Automod', 'Muut palvelimet', 'Listat']} />

Tämä näkymä kokoaa ylhäältä alas estolistan ja sen kaksi [kytkintä](#servers-switches), sallittujen listan ja sen kaksi kytkintä sekä [kaveri- ja ryhmäkutsut](#servers-private). Jokaisella listalla on oma valitsimensa, ”**Estolista**” ja ”**Sallittujen lista**”, ja siinä näkyy sen palvelinten määrä.

1. Valitse listan valitsimesta ”**Lisää palvelimia**”.
2. Liitä yksi tai useampi vielä voimassa oleva kutsu (esim. `discord.gg/esimerkki`) pilkuilla, välilyönneillä tai rivinvaihdoilla erotettuina.

RaidProtect lukee niistä jokaisen palvelimen nimen ja tunnuksen. Pelkkää tunnusta ei hyväksytä. Virheellinen tai vanhentunut kutsu ilmoitetaan estämättä muita. Palvelin, joka on jo toisella listalla, vaihtaa listaa.

Poistaaksesi palvelimia valitse ne oman listansa valitsimesta.

**Rajat:** 25 palvelinta per lista, 50 per lista <PremiumTag />-palvelimilla. Toinen valitsin näyttää listan jatkon yli 25 palvelimen jälkeen. Ilman Premiumia se on harmaana ja ilmoittaa 25 lisäpaikasta. Palvelin, joka palaa ilmaiseen, säilyttää merkintänsä.

#### Listojen kytkimet {#servers-switches}

Neljä kytkintä täydentää listoja viemättä niistä tilaa. Jokainen luetaan listansa merkintänä: ”**Ota mukaan**” lisää sen, ”**Poista**” poistaa sen.

| Kytkin | Lista | Vaikutus kutsuihin |
|---|---|---|
| ”**18+ palvelimet**” | Esto | Hylkää kutsut palvelimelle, jonka Discord merkitsee 18+. |
| ”**Alle 1 000 jäsenen palvelimet**” | Esto | Hylkää kutsut pienille palvelimille. |
| ”**Vahvistetut palvelimet**” | Sallittu | Hyväksyy kutsut Discordin vahvistamalle palvelimelle (brändit, julkaisijat, tekijät) ja Discordin viralliset palvelimet, kuten Discord Town Hall ja Discord Developers. |
| ”**Yli 10 000 jäsenen palvelimet**” | Sallittu | Hyväksyy kutsut suurille palvelimille. |

Estolistan kytkimet toimivat vain, jos ”**Kutsu**” on estolistalla, ja sallittujen listan kytkimet vain, jos se on sallittujen listalla. Kytkin, jolla ei ole vaikutusta, ilmoittaa siitä nimensä alla.

Välitetyt viestit, kanavalinkit ja tagit sisältävät vain palvelimen tunnuksen: jäsenmäärän rajat ja 18+ eivät koske niitä. Vahvistetut palvelimet taas koskevat myös muita sallittujen listalla säädettyjä käyttäytymisiä.

<PremiumTag />-palvelimilla kaksi jäsenmäärän rajaa voi mukauttaa: ”**Määritä**”-painike korvaa ”**Ota mukaan**” -painikkeen ja avaa ikkunan, jossa valitset kytkimen ja kirjoitat jäsenmäärän (enintään 1 000 000). Tyhjänä raja palaa oletusarvoonsa, 1 000 pienille ja 10 000 suurille palvelimille.

#### Kaveri- ja ryhmäkutsut <span className="badge-premium">Premium</span> {#servers-private}

Kaveri- tai yksityisryhmän kutsu ei johda mihinkään palvelimeen. Listanäkymän alareunassa valitsin ”**Kaveri- ja ryhmäkutsut**” säätää niiden kohtalon erikseen, heti kun ”**Kutsu**”-tila ei ole ”**Pois käytöstä**”:

- ”**Seuraa listaa**” *(oletus)*: ne menevät läpi estolistalla ja poistetaan sallittujen listalla.
- ”**Aina sallittu**”: hyväksytään listasta riippumatta.
- ”**Aina poistetaan**”: poistetaan listasta riippumatta.

Ilman Premiumia ne seuraavat aina listaa.

### Rangaistus {#servers-sanction}

Jokainen hylätty viesti poistetaan. Valitse kohdassa ”**Poistettujen viestien rangaistus**” lisäksi rangaistus kirjoittajalle tai ”**Vain viesti poistetaan**”. Aikakatkaisulle, jailille tai porttikiellolle valitse myös kesto.

Rangaistus annetaan enintään kerran minuutissa jäsentä kohti: jäsentä, joka liittää useita kutsuja peräkkäin, rangaistaan vain kerran.

Jos [Discordin AutoMod](./anti-spam.mdx#automod) on jo estänyt viestin, poistettavaa ei ole: annamme oman rangaistuksemme vain, jos se on Discordin rangaistusta ankarampi.

### Poikkeukset {#servers-ignored}

”**Poikkeukset**”-näkymä kokoaa sen, minkä suodatin päästää aina läpi, enintään 25 jokaiseen valitsimeen. Kyseisiä viestejä ei poisteta eikä niistä rangaista:

- ”**Ohitetut kanavat ja kategoriat**”: kaikki viestit näillä kanavilla, niiden ketjuissa ja näiden kategorioiden kanavilla. Esimerkiksi kumppanuuskanavasi. Myös ilmoituskanavat ja foorumit voi valita.
- ”**Ohitetut roolit**”: kaikki viestit jäseneltä, jolla on jokin näistä rooleista.
- ”**Ohitetut jäsenet**”: kaikki näiden jäsenten viestit. Käytännöllinen tiimin jäsenelle, joka julkaisee kumppaniesi kutsuja ilman oikeutta Hallinnoi viestejä.

Näkyvän **palvelimen tagin** valvonta pysyy käytössä ohitetuilla kanavilla: se kohdistuu jäseneen, ei kanavaan, jolle hän kirjoittaa.

### Lokit {#servers-logs}

Jokainen rangaistus ja jokainen karanteeni kirjataan [moderointilokeihisi](./moderation.mdx#logs), ja mukaan merkitään kyseinen palvelin ja kanava. Rangaistuksetta poistettu viesti (”**Vain viesti poistetaan**”) kirjataan myös.

Rangaistukset näkyvät [rangaistushistoriassa](./sanctions.mdx) jollakin näistä syistä:

- ”Kutsu hylätylle palvelimelle”;
- ”Kaveri- tai ryhmäkutsu hylätty” <PremiumTag />;
- ”Välitetty viesti tai kanavalinkki hylätyltä palvelimelta”;
- ”Hylätyn palvelimen tagi”.

## <BotIcon name="User" />Jäsenten profiilit {#profile}

**Jäsenten profiilit** -säännöt tunnistavat ongelmalliset nimet: symbolit, joilla pyritään jäsenluettelon kärkeen, tyylitellyt kirjaimet, muut aakkoset tai valitsemasi sanat ja regex-lausekkeet.

Jäsen **asetetaan Discordin karanteeniin**: niin kauan kuin hänen nimensä täsmää, hän ei voi kirjoittaa, reagoida eikä liittyä äänikanavalle. Karanteeni poistuu heti, kun hän vaihtaa nimeä.

Discord sallii vain **yhden profiilisäännön palvelinta kohti**, enintään 10 regex-lauseketta ja 1 000 sanaa. RaidProtect mahduttaa siihen kaikki profiilisääntösi, enintään **10 sääntöä**: ”**Discordin profiilisääntö**” näyttää käytetyn tilan. <PremiumTag />-palvelimilla RaidProtect [soveltaa itse](#profile-raidprotect) ne, jotka eivät mahdu.

<SettingsPath to={['Suojaus', 'Automod', 'Jäsenten profiilit']} />

<Settings start="profileRules" />

### Säännön lisääminen {#profile-add}

Valitse säännön tyyppi ”**Lisää sääntö…**”-valikosta:

| Tyyppi | Mitä sääntö tunnistaa |
| --- | --- |
| **Sanalista** | Nimet, joissa on jokin sanoista. Samat rajat ja samat jokerimerkit kuin [viesteissä](#rules-add). |
| **Regex** | Nimet, joista jokin regex-lausekkeista löytää osuman. Enintään 10, Discordin murteella. |
| **Hoisting** | Nimet, jotka alkavat symbolilla (`!`, `.`, `(`…) nousta jäsenluettelon kärkeen. |
| **Erikoismerkit nimessä** | Tyylitellyt kirjaimet nimessä (𝓐, Ⓐ, Ａ, ᴀ), jotka livahtavat haun ja suodattimien ohi. |
| **Sallitut aakkoset nimessä** | Nimet, jotka on kirjoitettu muilla kuin valituilla aakkosilla (latinalaiset, kyrilliset, kreikkalaiset, heprealaiset, arabialaiset, korealaiset, japanilaiset, kiinalaiset, thaimaalaiset, intialaiset). Numerot, välimerkit ja emojit menevät aina läpi. |

Kolme viimeistä ovat valmiita sääntöjä, joita RaidProtect ylläpitää samoin kuin [viestien](#rules-catalog) säännöt.

### Vapautetut roolit ja uudelleennimeämisrooli {#profile-common}

Kaksi asetusta koskee kaikkia profiilisääntöjäsi. Ne valitaan ”**Jäsenten profiilit**” -näkymän yläreunasta:

| Asetus | Vaikutus |
| --- | --- |
| ”**Vapautetut roolit**” | Niiden jäseniä ei koskaan aseteta karanteeniin nimen vuoksi. Enintään 20 roolia. |
| ”**Uudelleennimeämisrooli**” | Annetaan karanteenissa oleville jäsenille ja poistetaan heti, kun nimi on korjattu. **Vaihda lempinimeä** -oikeudella he voivat korjata nimensä itse. ”**Luo minulle yksi**” luo roolin, jolla on vain tämä oikeus. |

:::warning
Uudelleennimeämisroolin antamiseen RaidProtect tarvitsee **Hallitse rooleja** -oikeuden, ja sen roolin on oltava uudelleennimeämisroolin yläpuolella. Roolia, jolla on moderointioikeuksia tai jota integraatio hallinnoi, ei koskaan anneta. Näyttö varoittaa, jos jokin on ongelmana.
:::

### Säännön asetukset {#profile-settings}

Napsauta sääntöä kohdassa ”**Muokkaa sääntöä…**” säätääksesi sen nimeä, syytä, sallittuja sanoja ja, sana- tai regex-säännöllä, sen esimerkkejä.

Sana- tai regex-sääntö voi antaa karanteenin lisäksi ”**Lisärangaistuksen**”, jonka syynä on säännön syy. ”**Ei mitään, vain karanteeni**” ei rankaise. Valmiit säännöt asettavat karanteeniin ilman rangaistusta.

Profiilisäännöt käyvät läpi samat [tarkistukset](#rules-checks) ja saman [tallennuksen](#rules-save) kuin viestisäännöt.

### Automaattinen uudelleennimeäminen <span className="badge-premium">Premium</span> {#profile-rename}

<PremiumTag />-palvelimilla RaidProtect voi korjata karanteeniin asetetun jäsenen lempinimen itse, jolloin karanteeni päättyy. ”**Automaattinen uudelleennimeäminen**” -kytkin on jokaisen kolmen valmiin säännön näkymässä:

| Sääntö | Mitä RaidProtect tekee |
| --- | --- |
| **Hoisting** | Poistaa symbolit lempinimen alusta. |
| **Erikoismerkit nimessä** | Korvaa tyylitellyt kirjaimet tavallisilla kirjaimilla. |
| **Sallitut aakkoset nimessä** | Poistaa muiden aakkosten kirjaimet tai ottaa käyttöön jäsenen toisen nimen (näyttönimen tai käyttäjänimen). |

Jäsen nimetään uudelleen vasta, kun sääntö on asettanut hänet karanteeniin. Jos kelvollista nimeä ei löydy, hän saa sen sijaan [uudelleennimeämisroolin](#profile-common).

:::warning
RaidProtect tarvitsee **Hallinnoi lempinimiä** -oikeuden, jotta se voi nimetä jäsenen uudelleen. Ilman sitä uudelleennimeäminen on tauolla, ja näyttö kertoo siitä.
:::

### RaidProtectin soveltamat profiilisäännöt <span className="badge-premium">Premium</span> {#profile-raidprotect}

<PremiumTag />-palvelimilla profiilisäännöllä voi olla omia vapautettuja rooleja kaikkien sääntöjen roolien lisäksi: napsauta säännön näkymässä ”**Muokkaa**” kohdan ”**Sallitut sanat & Poikkeukset**” vieressä. Discord ei osaa tätä, joten RaidProtect soveltaa tätä sääntöä itse, samoin kuin ne, jotka eivät mahdu Discordin profiilisääntöön.

Jäsenten nimet tarkistetaan heidän saapuessaan ja jokaisen muutoksen yhteydessä. Hylätty nimi asettaa jäsenen karanteeniin [Jail-roolilla](./sanctions.mdx#jail), ja karanteeni päättyy heti, kun nimi ei ole enää ongelma. Ilman määritettyä Jail-roolia nämä säännöt eivät aseta ketään karanteeniin: näkymä ilmoittaa siitä.

### Ylläpitäjän profiilisääntö {#profile-adopt}

Jos ylläpitäjä tai toinen botti on jo luonut palvelimen profiilisäännön, se vie ainoan paikan: sääntösi eivät mahdu siihen, kunnes se on olemassa. <PremiumTag />-palvelimilla [RaidProtect soveltaa niitä](#profile-raidprotect) silti.

Ottaaksesi sen haltuun valitse se kohdasta ”**Ota sääntö omaksesi…**”:

- sen sanoista ja regex-lausekkeista tulee sääntösi;
- sen vapautetuista rooleista tulee kaikkien profiilisääntöjesi roolit;
- alkuperäinen poistetaan tallennettaessa, juuri ennen RaidProtectin säännön luontia.

## <BotIcon name="Discord" />Discordin suodattimet {#discord}

**Discordin suodattimet** ovat Discordin AutoModin kolme suodatinta, jotka asetetaan RaidProtectista. Discord soveltaa niitä itse: viesti estetään ennen kuin se lähtee, eikä kukaan näe sitä.

- **Mainintaspämmi**: estää viestin, joka mainitsee liian monta jäsentä ja roolia kerralla.
- **Spämmi**: estää viestit, jotka Discord tunnistaa spämmiksi. Discord päättää itse, mikä on spämmiä.
- **Liputetut sanat**: estää sanat Discordin ylläpitämiltä listoilta.

<SettingsPath to={['Suojaus', 'Automod', 'Discordin suodattimet']} />

Valitse suodatin ja ota se käyttöön sen kytkimellä. Suodatin, jota ei ole koskaan säädetty, on aluksi pois käytöstä. RaidProtect tarvitsee oikeuden **Hallinnoi palvelinta** luodakseen ja muokatakseen Discordin AutoMod-sääntöjä.

### Mainintaspämmi {#discord-mentions}

- ”**Mainintoja viestissä**”: valitse enintään 5, 10, 15, 20, 30 tai 50 mainintaa viestiä kohti (oletus 20) tai napsauta ”**Mukautettu**” mille tahansa luvulle väliltä 1–50. Jokainen jäsen ja jokainen rooli lasketaan kerran.
- ”**Mainintaraidien tunnistus**”: Discord tunnistaa myös useaan viestiin jaetut mainintojen vyöryt. Se on oletuksena käytössä.

### Liputetut sanat {#discord-words}

- ”**Discordin listat**”: valitse estettävät listat, ”**Kirosanat**”, ”**Seksuaalinen sisältö**” ja ”**Haukkumasanat ja loukkaukset**”. Kaksi jälkimmäistä on oletuksena valittuina.
- ”**Sallitut sanat**”: sanat, joita ei koskaan estetä, vaikka ne olisivat jollakin listalla. Yksi sana per rivi tai pilkuilla erotettuina, enintään 60 merkkiä sanaa kohti ja enintään 1 000 sanaa. Discordin `*`-jokerimerkit kelpaavat.
- ”**Eniten estetyt sanat**” <PremiumTag />: 20 Discordin listojen sanaa, jotka ovat estäneet eniten viestejä viimeisen 30 päivän aikana. Valitse ne kohdasta ”**Salli**” lisätäksesi ne sallittuihin sanoihisi. RaidProtect säilyttää vain sanan, ei koskaan viestiä.

#### RaidProtectin sallimat sanat {#discord-allowed-words}

Discordin listat estävät joitakin sanoja virheellisesti palvelimen kielellä. Valinta ”**RaidProtectin sallimat sanat**” päästää ne läpi: suomen kielessä lista sallii esimerkiksi sanan ”viive” ja kaikki sen muodot. Valitse se sallittujen sanojen ikkunassa.

RaidProtect pitää nämä listat ajan tasalla: ne seuraavat uusinta versiota <PremiumTag />-palvelimilla tai kun napsautat ilman Premiumia ”**Päivitä säännöt**”.

### Yhteiset asetukset {#discord-common}

Jokaisella suodattimella on omat asetuksensa:

| Asetus | Vaikutus |
|---|---|
| ”**Poikkeukset**” | Roolit (enintään 20) sekä kanavat tai kategoriat (enintään 25), jotka suodatin päästää läpi. Kategoria kattaa kaikki kanavansa. Discord ei salli yksittäisen jäsenen vapauttamista. |
| ”**Viesti kirjoittajalle**” | Viesti, jonka Discord näyttää estetyn viestin kirjoittajalle. Jätä tyhjäksi, niin viestiä ei näytetä. |
| ”**Hälytyskanava**” | Kanava, jolle Discord lähettää hälytyksen estetyn viestin kanssa. Ilman kanavaa hälytystä ei tule. |
| ”**Rangaistus**” | RaidProtectin rangaistus, joka annetaan, kun Discord estää viestin: varoitus, aikakatkaisu (oletuksena 10 minuuttia), jail, poisto palvelimelta, softban tai porttikielto. ”**Ei mitään, vain viesti estetään**” ei rankaise. |

Muutokset lähetetään Discordiin, kun tallennat.

### Discordissa jo luodut säännöt {#discord-existing}

Discord sallii vain yhden kunkin tyypin suodattimen palvelinta kohti. Jos olet jo säätänyt sellaisen palvelimen asetuksissa, RaidProtect ottaa sen käyttöön asetuksineen ja nimineen: se muokkaa sitä eikä koskaan korvaa sitä.

## Usein kysytyt kysymykset {#faq}

### Miten estän linkit Discord-palvelimellani?

Ota kohdassa `/settings` > Suojaus > Automod > Linkit käyttöön ”**Estä linkit**”, lisää [sallitut verkkotunnuksesi](#links-domains) ja tallenna. Jos haluat päästää linkit läpi ja poistaa vain vaaralliset, ota sen sijaan käyttöön [linkkien analyysi](#links-scan).

### Miten kiellän sanoja Discordissa?

Avaa `/settings` > Suojaus > Automod > Viestit, lisää ”**Sanalista**”-sääntö, kirjoita yksi sana per rivi ja tallenna. Discord estää silloin viestin ennen lähettämistä. Loukkaaville ja seksuaalisille sisällöille voit ottaa käyttöön myös Discordin valmiit listat [liputetuissa sanoissa](#discord-words).

### Miten estän kutsut muille Discord-palvelimille?

Ota [Muut palvelimet](#servers)-suodatin käyttöön ja aseta ”**Kutsu**” tilaan ”**Kaikki estetty**”: Discord hylkää silloin kaikki kutsut ennen lähettämistä. Voit päästää tietyt palvelimet läpi valitsemalla ”**Sallittujen lista**” ja lisäämällä ne listalle.

### Mitä eroa on Discordin AutoModilla ja RaidProtectin Automodilla?

Discordin AutoMod on osa Discordia ja estää viestin ennen sen lähettämistä. RaidProtectin Automod säätää nämä suodattimet puolestasi ja lisää omansa: huijauskuvat, tiedostopäätteet, linkkien analyysin ja kutsujen lajittelun. RaidProtect poistaa silloin viestin heti lähettämisen jälkeen.

### Miksi AutoMod ei estä viestiä?

Discord ei koskaan kohdista suodattimia jäseniin, joilla on oikeus Ylläpitäjä tai Hallinnoi palvelinta: testaa tilillä, jolla ei ole näitä oikeuksia. Tarkista sitten, että olet napsauttanut ”**Tallenna**”, ettei rooli tai kanava ole poikkeuksissa ja ettei sääntöä ole merkitty ”[**Ei sovelleta**](#rules-placement)”.

### Onko RaidProtectin Automod ilmainen?

Kyllä, kaikkia suodattimia voi käyttää ilmaiseksi. [Premium](/premium) tuo lähinnä korkeammat rajat (verkkotunnukset, palvelimet, kanavakohtaiset säännöt), lisää poistettavia linkkityyppejä, automaattisen uudelleennimeämisen ja säännöt, jotka eivät mahdu Discordiin.

### Voivatko kumppanini silti jakaa kutsunsa?

Kyllä. Lisää heidät Muut palvelimet -suodattimen sallittujen listalle tai jätä heidät estolistan ulkopuolelle. Voit myös [ohittaa kanavan](#servers-ignored), jolla julkaiset kumppanuutesi.

### Mitä tapahtuu, kun jäsen poistaa hylätyn tagin?

Hänen karanteeninsa päättyy automaattisesti.

### Suodatetaanko moderaattoreita?

Ei. Jäseniin, joilla on oikeus Hallinnoi palvelinta tai Hallinnoi viestejä, ei koskaan kohdisteta Muut palvelimet -suodattimen toimia.
