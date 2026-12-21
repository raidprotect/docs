---
title: Automod
description: "RaidProtectin Automod säätää Discordin AutoModin (mainintaspämmi, spämmi, liputetut sanat, omat sanasi, regex-lausekkeet ja valmiit säännöt, jäsenten nimet) ja poistaa automaattisesti huijauskuvat, kielletyn tiedostopäätteen tiedostot ja viittaukset muihin Discord-palvelimiin: kutsut, välitetyt viestit, kanava- tai tapahtumalinkit ja palvelimen tagit."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtectin **Automod** kokoaa yhteen suodattimet, jotka poistavat ei-toivotun sisällön automaattisesti heti, kun se julkaistaan. Jokaisella suodattimella on oma rangaistuksensa viestin kirjoittajalle.

Suodattimet näytetään järjestyksessä Kuvat, Tiedostot, Viestit, Muut palvelimet, Jäsenprofiilit ja sitten Discordin suodattimet.

Avaa se näin:

1. Suorita [komento `/settings`](../setup.md#settings).
2. Avaa ”**Suojaus**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**Automod**” vieressä.

<Settings start="automod" />

:::tip
Niin kauan kuin suodatin on pois käytöstä, sen näkymän alareuna muistuttaa siitä: ”**Suodatin on pois käytöstä**: yllä olevat säännöt eivät ole voimassa”, ja mukana on ”**Ota käyttöön**”-painike.
:::

## 🖼️ Huijauskuvat {#images}

**Kuvat**-suodatin poistaa tunnetut huijauskuvat (kryptohuijaukset, väärät arvonnat, väärät kasinomainokset) ja rankaisee niiden kirjoittajaa. Se on **oletuksena käytössä**, mitään ei tarvitse määrittää.

Kaikki yksityiskohdat, rangaistus ja kuvaluettelo ovat [Huijauskuvat](./scam-images.md)-sivulla.

## 📎 Tiedostopäätteet {#files}

**Tiedostopäätteet**-suodatin poistaa tiedostot, joiden pääte on kielletty. Voit estää tiettyjä tiedostopäätteitä (estolista) tai sallia vain tietyt (sallittujen lista), koko palvelimella tai kanavakohtaisesti. Tiimiisi (oikeudet **Hallinnoi palvelinta** tai **Hallinnoi viestejä**) ei koskaan kohdisteta toimia.

Myös välitetyn viestin tiedostot lasketaan, ja ketju noudattaa kanavansa sääntöjä.

### Määritys {#files-config}

1. Napsauta Automodissa ”**Määritä**” kohdan ”**Tiedostot**” vieressä (Tiedostopäätteet-suodatin).
2. Ota suodatin käyttöön oikean yläkulman kytkimellä.
3. Valitse kohdassa ”**Koko palvelin**” tila: ”**Pois käytöstä**”, ”**Estolista**” tai ”**Sallittujen lista**”.
4. Valitse **ryhmiä** (Suoritettavat, Kuvat, Videot, Ääni, Arkistot, Asiakirjat) ja/tai kirjoita muita tiedostopäätteitä pilkuilla erotettuina, esimerkiksi `exe, msi`. Piste on valinnainen. Yksi sääntö hyväksyy enintään 50 vapaata tiedostopäätettä ryhmien lisäksi.

<Settings start="files" />

:::warning
Sallittujen lista ilman tiedostopäätteitä ei hyväksy yhtään tiedostoa: jokainen lähetetty tiedosto poistetaan.
:::

### Kanava- ja kategoriakohtaiset säännöt {#files-channels}

Valitse valitsimesta ”**Lisää, muokkaa tai poista kanava**” ”**Lisää kanava**”, jos haluat antaa säännön kanavalle, ketjulle tai kategorialle, tai jo määritetty kanava, jos haluat muuttaa sen sääntöä. Poistaaksesi säännön valitse tila ”**Poista**”. Kategorian sääntö koskee kaikkia sen kanavia.

Säännöt summautuvat, paitsi tiedostopäätteen kohdalla, jonka useat säännöt mainitsevat: **tarkin** sääntö ratkaisee (kanava, sitten kategoria, sitten palvelin). Esimerkiksi kanavalla sallittu `.exe` menee läpi palvelimen estolistasta huolimatta. Tiedostopääte, jota mikään sääntö ei mainitse, kulkee kaikkien sääntöjen läpi.

| | Ilmainen | <span className="badge-premium">Premium</span> |
|---|---|---|
| **Kanavakohtaiset säännöt** | 1 (ensimmäinen määritetty kanava) | 20 kanavaa tai kategoriaa |
| **Kategoriasääntö** | Ei | Kyllä |

Ilman Premiumia ylimääräiset säännöt säilytetään, mutta ne eivät ole käytössä.

### Vioittuneet tiedostot {#files-disguised}

Tiedosto, jonka nimi on vaihdettu esiintymään kuvana tai videona (`.png`-päätteeksi nimetty `.exe`), tunnistetaan: Discord ei osaa lukea sitä oikeana kuvana. Sallittujen lista hylkää sen aina. ”**Hylkää aina vioittuneet tiedostot**” -asetus poistaa sen myös kaikilla kanavilla, vaikka sallittujen listaa ei olisi.

### Rangaistus {#files-sanction}

Jokainen hylätty tiedosto poistetaan viestinsä mukana. Valitse kohdassa ”**Poistettujen viestien rangaistus**” lisäksi rangaistus kirjoittajalle tai ”**Vain viesti poistetaan**”. Rangaistus annetaan enintään kerran minuutissa jäsentä kohti.

Jokainen poistettu viesti kirjataan [moderointilokeihisi](./moderation.mdx#logs) tiedoston, kanavan ja kyseisen tiedostopäätteen kanssa. Rangaistukset näkyvät [rangaistushistoriassa](./sanctions.mdx) syyllä ”Tiedosto, jonka tiedostopääte on estetty”.

### Poikkeukset {#files-ignored}

Napsauta näkymän alareunassa ”**Muokkaa**” kohdan ”**Poikkeukset**” vieressä valitaksesi roolit ja jäsenet, joiden tiedostot menevät aina läpi, enintään 25 jokaiseen valitsimeen. Kanavalle kannattaa antaa pikemminkin [oma sääntö](#files-channels).

## ✉️ Viestit {#rules}

**Viestit**-säännöt estävät viesteistä sanoja, regex-lausekkeita tai RaidProtectin [valmiita sääntöjä](#rules-catalog). Kuten [Discordin suodattimet](#discord), ne kulkevat Discordin AutoModin kautta: viesti estetään ennen kuin se lähtee.

Discord sallii vain 6 sanasääntöä palvelinta kohti. RaidProtect sijoittaa niihin kaikki sääntösi, enintään **25 sääntöä**: ”**Tila Discordissa**” näyttää, kuinka moni kuudesta on käytössä, myös muiden ylläpitäjien tai muiden bottien säännöt. [Premiumilla](/fi/premium) RaidProtect [soveltaa itse](#rules-raidprotect) sääntöjä, jotka eivät mahdu niihin.

Avaa ne napsauttamalla Automodissa ”**Määritä**” kohdan ”**Viestit**” vieressä.

<Settings start="contentRules" />

### Säännön lisääminen {#rules-add}

Valitse säännön tyyppi valikosta ”**Lisää sääntö…**”:

| Tyyppi | Mitä sääntö estää |
| --- | --- |
| **Sanalista** | Viestit, joissa on jokin sanoista. Yksi sana tai ilmaus riviä kohti, kukin enintään 60 merkkiä, ja enintään 1000 sanaa. Discordin jokerimerkit hyväksytään: `sana*` estää sen, mikä alkaa ”sana”, ja `*sana*` kaiken, missä se esiintyy. |
| **Regex** | Viestit, joista jokin regex-lausekkeista löytää osuman. Yksi regex per rivi, enintään 10, kukin enintään 260 merkkiä, Discordin murteella (Rust): ilman eteen- tai taaksepäin katsovia väitteitä ja ilman takaisinviittauksia. Regex, jonka Discord hylkäisi, ilmoitetaan ennen tallennusta ongelmakohdan kera. Vain tottuneille: huonosti kirjoitettu regex estää tavallisia viestejä. Kokeile sitä ensin [regex101](https://regex101.com/?flavor=rust):ssä. |
| **Maininnat** | Viestiin kirjoitetut jäsenten ja roolien maininnat: kaikki paitsi valitut tai vain valitut (enintään 25 jäsentä ja 25 roolia). Vastauksen ping menee aina läpi, eivätkä `@everyone` ja `@here` kuulu tähän. |
| **Valmis sääntö** | Katso [Valmiit säännöt](#rules-catalog). |

Sanasääntöön voi lisätä myös regex-lausekkeita ja päinvastoin: sen näytössä on rivi ”**Estetyt sanat**” ja rivi ”**Regex**”, ja sääntö estää viestin heti, kun jompikumpi löytää jotakin. **Esimerkki** estettävästä viestistä on suositeltava: katso [Tarkistukset](#rules-checks).

Palvelimella on enintään 25 viestisääntöä. Jos haluat lisätä uuden, poista jokin toinen.

### Valmiit säännöt {#rules-catalog}

RaidProtect kirjoittaa ja ylläpitää nämä säännöt puolestasi:

| Sääntö | Mitä se estää |
| --- | --- |
| **Natiivit emojit** | Unicode-emojit (😀, 🎉…), liput mukaan lukien. Palvelinten mukautetut emojit menevät läpi. |
| **Sallitut aakkoset** | Viestit, jotka on kirjoitettu muulla kuin valituilla aakkosilla (latinalainen, kyrillinen, kreikkalainen, heprealainen, arabialainen, korealainen, japanilainen, kiinalainen, thai, intialainen). Numerot, välimerkit ja emojit menevät aina läpi. |
| **Zalgo** | Päällekkäisillä aksenteilla ylikuormitettu teksti, joka valuu viereisten viestien päälle. |
| **Näkymättömät merkit** | Näkymättömät välilyönnit, joilla kierretään suodattimia tai lähetetään tyhjiä viestejä. |
| **Linkit** | Viestit, joissa on linkki, myös piilotetut linkit sekä ilman `https://`-alkua kirjoitetut linkit huijareiden eniten käyttämiin verkkotunnuspäätteisiin (`.top`, `.cfd`, `.sbs`, `.xin`…). Valitsimen GIFit ja Discord-linkit kuuluvat näihin: lisää `*tenor.com*` tai `*discord.com/channels*` sallittuihin sanoihin, jotta ne menevät läpi. |
| **Muotoilu** | Valittu muotoilu: isot otsikot, pieni teksti, lainaukset, listat, koodilohkot, spoilerit, piilotetut linkit. |

Kun säännöstä on uusi versio, sen ”**Versio**”-rivi kertoo sen. Ilman Premiumia napsauta ”**Päivitä**”. [Premiumilla](/fi/premium) se siirtyy itse uusimpaan versioon.

### Säännön asetukset {#rules-settings}

Napsauta sääntöä kohdassa ”**Muokkaa sääntöä…**” säätääksesi:

| Asetus | Vaikutus |
| --- | --- |
| ”**Sallitut sanat ja poikkeukset**” | Sallitut sanat eivät koskaan laukaise sääntöä, vaikka niissä olisi estetty sana: enintään 100, kukin enintään 60 merkkiä, jokerimerkit `*` hyväksytään. Poikkeukset ovat roolit sekä kanavat tai kategoriat (kumpiakin enintään 25), joiden viestit menevät läpi. Kategoria kattaa kaikki kanavansa. Discord hyväksyy 20 roolia sääntöä kohti: jos niitä on enemmän, [RaidProtectin on sovellettava](#rules-raidprotect) sääntöä. Yksittäistä jäsentä ei voi vapauttaa. |
| ”**Nimi, viesti ja syy**” | Säännön nimi, estetyn viestin kirjoittajalle Discordin viestin sijaan näytettävä viesti ja rangaistuksiin liitettävä syy. Säännön oma viesti vie siltä yhden Discordin kuudesta säännöstä, jonka se jakaa vain samaa viestiä käyttävien sääntöjen kanssa. |
| ”**Rangaistus**” | RaidProtectin rangaistus, joka annetaan, kun sääntö estää viestin. Uusi sääntö alkaa 10 minuutin aikakatkaisulla. ”**Ei mitään, vain viesti estetään**” ei rankaise. Jos useampi sääntö estää saman viestin, raskain rangaistus on voimassa. |
| ”**Esimerkit**” | Viestejä, jotka säännön pitää estää, ja muita, samankaltaisia, jotka sen pitää päästää läpi. Enintään 10 kummassakin listassa. Kun läpi päästettävä viesti estetään, näyttö kertoo, mikä sana tai regex sen aiheutti. |

Säännön kuvauksen alla oleva rivi kertoo, missä sääntö toimii: ”**Discord, sääntö ”Viestit”**”, Premiumilla ”**RaidProtect**” tai ”**Ei sovelleta**” syyn kera (Discordin 6 sääntöä ovat täynnä, liikaa poikkeuksia, kuvio, jota Discord ei osaa lukea).

Kun Discordin 6 sääntöä ovat täynnä, paikat menevät vanhimmille säännöille. Ilman Premiumia luettelo kertoo tämän: poista käytöstä sääntö, joka voi odottaa, niin sen paikka siirtyy seuraavalle tallennettaessa. Jos omaksi otettu sääntö ei saa paikkaa, näyttö varoittaa, että alkuperäinen poistetaan Discordista ilman korvaajaa: tee sille tilaa tai poista se säilyttääksesi alkuperäisen.

### RaidProtectin soveltamat säännöt <span className="badge-premium">Premium</span> {#rules-raidprotect}

[Premiumilla](/fi/premium) RaidProtect soveltaa sääntöä, joka ei mahdu Discordiin, samoilla sanoilla, samoilla poikkeuksilla ja samalla rangaistuksella. Näin käy, kun:

- Discordin 6 sanasääntöä ovat täynnä;
- sääntö vapauttaa yli 20 roolia;
- Discord ei osaa lukea sen kuviota;
- [profiilisäännöllä](#profile-raidprotect) on omia poikkeuksia tai palvelimen profiilisääntö kuuluu ylläpitäjälle tai toiselle botille.

Discord estää viestin ennen kuin se lähtee. RaidProtect puolestaan poistaa sen heti lähettämisen jälkeen ja tarkistaa myös muokatut viestit. Säännöt eivät koskaan koske jäseniä, joilla on oikeus **Ylläpitäjä** tai **Hallinnoi palvelinta**, aivan kuten Discordissa.

Listan yläosan ”**Suoritusbudjetti**” näyttää, kuinka suuren osan nämä säännöt jo käyttävät. Sääntö, jonka vuoksi budjetti ylittyisi, hylätään: kevennä sitä tai poista jokin toinen käytöstä. Jos säännön tarkistaminen käy liian raskaaksi, RaidProtect katkaisee sen, ja säännön näyttö kertoo siitä: muokkaa sen kuviota käynnistääksesi sen uudelleen.

Jos palvelin menettää Premiumin, nämä säännöt säilyvät, mutta niitä ei enää sovelleta.

### Tarkistukset ennen tallennusta {#rules-checks}

Ennen tallennusta RaidProtect testaa jokaisen säännön:

- sen esimerkit ajetaan uudelleen jokaisen muutoksen jälkeen: sen pitää estää estettävät viestit ja päästää muut läpi;
- sitä kokeillaan tavallisiin viesteihin ja nimimerkkeihin useilla kielillä. Jos se estäisi niistä huomattavan osan, RaidProtect varoittaa esimerkkien kera ja kieltäytyy tallentamasta sitä tietyn rajan yli;
- sääntö, joka estäisi kaikki viestit tai joka on jo olemassa kahteen kertaan, hylätään.

Korjattava sääntö estää tallennuksen: näkymä kertoo, mikä sääntö ja miksi.

### Tallentaminen {#rules-save}

Muutoksesi odottavat, kunnes napsautat ”**Tallenna**”: silloin ne lähtevät Discordiin kerralla. ”**Hylkää muutokset**” palaa viimeksi tallennettuun versioon. Automodin näkymä muistuttaa tallentamattomista muutoksista ja siitä, kuka ne teki.

:::warning
RaidProtect tarvitsee oikeuden **Hallinnoi palvelinta** luodakseen AutoMod-sääntönsä ja oikeuden **Aseta jäsenille aikakatkaisu** antaakseen aikakatkaisuja.
:::

### Muiden ylläpitäjien säännöt {#rules-adopt}

RaidProtect ei muokkaa ylläpitäjän tai toisen botin luomia sanasääntöjä. Ne listataan kohdassa ”**Muiden ylläpitäjien säännöt**”.

Valitse sellainen kohdasta ”**Ota sääntö omaksesi…**” hallitaksesi sitä RaidProtectista: siitä tulee yksi sääntö sanoineen, regex-lausekkeineen, poikkeuksineen ja viesteineen, ja alkuperäinen poistetaan, kun RaidProtectin säännöt on luotu.

## 🔗 Muut palvelimet {#servers}

**Muut palvelimet** -suodatin valvoo kaikkea, mikä johtaa muille Discord-palvelimille: **kutsuja**, **välitettyjä viestejä**, **kanavalinkkejä** ja **tapahtumalinkkejä** sekä jäsentesi näyttämiä **palvelimen tageja**. Se estää holtittoman mainonnan sekä kilpailevat tai haitalliset palvelimet koskematta kumppaneihisi.

### Miten se toimii? {#servers-working}

Kolme toimintoa määritetään erikseen, ja kullekin valitaan jokin näistä tiloista:

- ”**Pois käytöstä**”: mitään ei suodateta.
- ”**Estolista**”: listalla olevat palvelimet hylätään, muut menevät läpi.
- ”**Sallittujen lista**”: vain listalla olevat palvelimet menevät läpi, kaikki muut hylätään.

| Toiminto | Mitä tapahtuu, jos se hylätään |
|---|---|
| **Kutsu** | Kutsun sisältävä viesti poistetaan. Myös `ptb.`- ja `canary.`-linkit lasketaan, ja embediin, komponenttiin tai välitettyyn viestiin piilotetut kutsut luetaan, samoin jälkikäteen muokatut viestit. |
| **Välitetty viesti tai kanavalinkki** | Viesti, joka on välitetty tältä palvelimelta tai joka sisältää linkin sen kanaviin tai tapahtumiin, poistetaan. |
| **Näkyvä palvelimen tagi** | Jäsen asetetaan **karanteeniin** [jail-roolilla](./sanctions.mdx#jail). Karanteeni päättyy heti, kun hän poistaa tagin. |

Oma palvelimesi pääsee aina läpi, millä tahansa kutsullaan, eikä tiimiisi (oikeudet **Hallinnoi palvelinta** tai **Hallinnoi viestejä**) koskaan kohdisteta toimia. Myös RaidProtectin palvelinten kutsut ja tagit pääsevät aina läpi.

### Määritys {#servers-config}

1. Napsauta Automodissa ”**Määritä**” kohdan ”**Muut palvelimet**” vieressä.
2. Ota suodatin käyttöön oikean yläkulman kytkimellä ja valitse sitten tila jokaiselle toiminnolle.

<Settings start="serverRefs" />

#### Kaveri- ja ryhmäkutsut <span className="badge-premium">Premium</span> {#servers-private}

Kaveri- tai yksityisryhmäkutsu ei johda mihinkään palvelimeen. [Listojen](#servers-lists) näkymän alareunan ”**Kaveri- ja ryhmäkutsut**”-valitsin määrittää niiden kohtalon erikseen, kun ”**Kutsu**”-tila ei ole ”**Pois käytöstä**”:

- ”**Seuraa listaa**” *(oletus)*: ne menevät läpi estolistalla ja poistetaan sallittujen listalla.
- ”**Aina sallittu**”: hyväksytään listasta riippumatta.
- ”**Aina poistetaan**”: poistetaan listasta riippumatta.

Ilman Premiumia ne seuraavat aina listaa.

:::tip
Jos poistut muokkaamasi suodattimen näkymästä ottamatta sitä käyttöön, RaidProtect ehdottaa sen käyttöönottoa ennen lähtöäsi (”**Jätä pois käytöstä**” on valmiiksi valittu).
:::

### Rangaistus {#servers-sanction}

Jokainen hylätty viesti poistetaan. Valitse kohdassa ”**Poistettujen viestien rangaistus**” lisäksi rangaistus kirjoittajalle tai ”**Vain viesti poistetaan**”. Aikakatkaisulle, mykistykselle, jailille tai porttikiellolle valitse myös kesto.

Rangaistus annetaan enintään kerran minuutissa jäsentä kohti: jäsentä, joka liittää useita kutsuja peräkkäin, rangaistaan vain kerran.

Jos [Discordin AutoMod](./anti-spam.mdx#automod) on jo estänyt viestin, poistettavaa ei ole: annamme oman rangaistuksemme vain, jos se on Discordin rangaistusta ankarampi.

### Poikkeukset {#servers-ignored}

”**Poikkeukset**”-näkymä kokoaa sen, minkä suodatin päästää aina läpi, enintään 25 jokaiseen valitsimeen:

- ”**Ohitetut kanavat ja kategoriat**”: esimerkiksi kumppanuuskanavasi. Mitään näiden kanavien, niiden ketjujen tai näiden kategorioiden kanavien viestiä ei poisteta eikä rangaista. Myös ilmoituskanavat ja foorumit voi valita.
- ”**Ohitetut roolit**”: mitään viestiä jäseneltä, jolla on jokin näistä rooleista, ei poisteta eikä rangaista.
- ”**Ohitetut jäsenet**”: mitään näiden jäsenten viestiä ei poisteta eikä rangaista. Kätevä tiimisi jäsenelle, joka julkaisee kumppaneidesi kutsuja ilman oikeutta Hallinnoi viestejä.

Näkyvän **palvelimen tagin** valvonta pysyy käytössä ohitetuilla kanavilla: se kohdistuu jäseneen, ei kanavaan, jolle hän kirjoittaa.

### Palvelinlistat {#servers-lists}

Listoilla on oma näkymänsä: napsauta suodattimen näkymässä ”**Määritä**” kohdan ”**Listat**” vieressä. Siinä on ylhäältä alas estolista ja sen kaksi kytkintä, sallittujen lista ja sen kaksi kytkintä sekä [kaveri- ja ryhmäkutsut](#servers-private).

Jokaisella listalla on oma valitsimensa, ”**Estolista**” ja ”**Sallittujen lista**”, ja siinä näkyy listan palvelinmäärä. Toinen valitsin näyttää listan jatkon 25 palvelimen jälkeen.

1. Valitse listan valitsimesta ”**Lisää palvelimia**”.
2. Liitä yksi tai useampi yhä voimassa oleva kutsu (esim. `discord.gg/esimerkki`), erotettuna pilkuilla, välilyönneillä tai rivinvaihdoilla: kunkin palvelimen nimi ja tunnus luetaan niistä. Pelkkää tunnusta ei hyväksytä. Virheellisestä tai vanhentuneesta kutsusta ilmoitetaan estämättä muita.

Jo listalla oleva palvelin vaihtaa yksinkertaisesti listaa. Poistaaksesi palvelimia valitse ne oman listansa valitsimesta.

**Rajat:** 25 palvelinta listaa kohti, 50 listaa kohti [Premiumilla](/fi/premium). Ilman Premiumia toinen valitsin on harmaana ja ilmoittaa 25 lisäpaikkaa. Palvelin, joka palaa ilmaiseen, säilyttää merkintänsä.

#### Listojen kytkimet {#servers-switches}

Neljä kytkintä täydentää listoja viemättä niistä tilaa. Jokainen luetaan kuten listan merkintä: ”**Ota mukaan**” lisää sen, ”**Poista**” poistaa sen. Estolistan alla:

- ”**18+ palvelimet**”: hylkää kutsut palvelimelle, jonka Discord on merkinnyt 18+.
- ”**Alle 1 000 jäsenen palvelimet**”: hylkää kutsut pieniin palvelimiin.

Sallittujen listan alla:

- ”**Vahvistetut palvelimet**”: hyväksyy kutsut Discordin vahvistamalle palvelimelle (brändit, julkaisijat, tekijät) ja Discordin viralliset palvelimet, kuten Discord Town Hall ja Discord Developers.
- ”**Yli 10 000 jäsenen palvelimet**”: hyväksyy kutsut suuriin palvelimiin.

Estolistan kytkimistä on hyötyä vain, jos ”**Kutsu**” on estolistalla, ja sallittujen listan kytkimistä vain, jos se on sallittujen listalla (vahvistetut palvelimet pätevät myös muihin sallittujen listalle asetettuihin toimintoihin). Kytkin, jolla ei ole vaikutusta, ilmoittaa siitä nimensä alla. Välitetyissä viesteissä, kanavalinkeissä ja tageissa on vain palvelimen tunnus: jäsenmääräkynnykset ja 18+ eivät koske niitä. Oma palvelimesi ja RaidProtectin palvelimet pääsevät aina läpi.

[Premiumilla](/fi/premium) molempia jäsenmääräkynnyksiä voi mukauttaa: ”**Määritä**”-painike korvaa ”**Ota mukaan**”-painikkeen ja avaa ikkunan, jossa valitset kytkimen ja kirjoitat jäsenmäärän (enintään 1 000 000). Tyhjänä kynnys palaa oletusarvoonsa, pienille palvelimille 1 000 ja suurille 10 000.

:::tip
Jos haluat sallia vain kumppaneidesi kutsut, aseta ”**Kutsu**” tilaan ”**Sallittujen lista**” ja lisää kumppanisi sallittujen listalle. Tyhjä sallittujen lista hylkää kaikki kutsut muille palvelimille.
:::

### Lokit {#servers-logs}

Jokainen rangaistus ja jokainen karanteeni kirjataan [moderointilokeihisi](./moderation.mdx#logs) palvelimen ja kanavan kanssa. Myös ilman rangaistusta poistettu viesti (”**Vain viesti poistetaan**”) kirjataan. Rangaistukset näkyvät [rangaistushistoriassa](./sanctions.mdx) syillä ”Kutsu estetylle palvelimelle”, ”Ystävä- tai ryhmäkutsu estetty” (Premium), ”Estetyn palvelimen välitetty viesti tai kanavalinkki” tai ”Estetyn palvelimen tagi”.

## 👤 Jäsenprofiilit {#profile}

**Jäsenprofiilit**-säännöt tunnistavat ongelmalliset nimet: symbolit, joilla nimi nousee jäsenluettelon kärkeen, tyyliteltyjä kirjaimia, muita aakkosia tai valitsemasi sanat ja regex-lausekkeet. Jäsen **asetetaan Discordin karanteeniin**: niin kauan kuin nimi täsmää, hän ei voi kirjoittaa, reagoida eikä liittyä äänikanavalle. Karanteeni päättyy heti, kun hän vaihtaa nimeä.

Discord sallii vain **yhden profiilisäännön palvelinta kohti**, enintään 10 regex-lauseketta ja 1 000 sanaa. RaidProtect sijoittaa siihen kaikki profiilisääntösi, enintään **10 sääntöä**: ”**Discordin profiilisääntö**” näyttää käytetyn tilan. [Premiumilla](/fi/premium) RaidProtect [soveltaa itse](#profile-raidprotect) niitä, jotka eivät mahdu siihen.

Avaa ne napsauttamalla Automodissa ”**Määritä**” kohdan ”**Jäsenprofiilit**” vieressä.

<Settings start="profileRules" />

### Säännön lisääminen {#profile-add}

Valitse säännön tyyppi valikosta ”**Lisää sääntö…**”:

| Tyyppi | Mitä sääntö tunnistaa |
| --- | --- |
| **Sanalista** | Nimet, joissa on jokin sanoista. Samat rajat ja samat jokerimerkit kuin [viesteissä](#rules-add). |
| **Regex** | Nimet, joista jokin regex-lausekkeista löytää osuman. Enintään 10, Discordin murteella. |
| **Hoisting** | Nimet, jotka alkavat symbolilla (`!`, `.`, `(`…) nousta jäsenluettelon kärkeen. |
| **Erikoismerkit nimessä** | Tyylitellyt kirjaimet nimessä (𝓐, Ⓐ, Ａ, ᴀ), jotka livahtavat haun ja suodattimien ohi. |
| **Sallitut aakkoset nimessä** | Nimet, jotka on kirjoitettu muilla kuin valituilla aakkosilla (latinalaiset, kyrilliset, kreikkalaiset, heprealaiset, arabialaiset, korealaiset, japanilaiset, kiinalaiset, thaimaalaiset, intialaiset). Numerot, välimerkit ja emojit menevät aina läpi. |

Kolme viimeistä ovat valmiita sääntöjä, joita RaidProtect ylläpitää samoin kuin [viestien](#rules-catalog) säännöt.

### Vapautetut roolit ja uudelleennimeämisrooli {#profile-common}

Kaksi asetusta koskee kaikkia profiilisääntöjäsi. Ne valitaan ”**Jäsenprofiilit**”-näytön yläosassa:

| Asetus | Vaikutus |
| --- | --- |
| ”**Vapautetut roolit**” | Niiden jäseniä ei koskaan aseteta karanteeniin nimen vuoksi. Enintään 20 roolia. |
| ”**Uudelleennimeämisrooli**” | Annetaan karanteenissa oleville jäsenille ja poistetaan heti, kun nimi on korjattu. **Vaihda lempinimeä** -oikeudella he voivat korjata nimensä itse. ”**Luo minulle yksi**” luo roolin, jolla on vain tämä oikeus. |

:::warning
Uudelleennimeämisroolin antamiseen RaidProtect tarvitsee **Hallitse rooleja** -oikeuden, ja sen roolin on oltava uudelleennimeämisroolin yläpuolella. Roolia, jolla on moderointioikeuksia tai jota integraatio hallinnoi, ei koskaan anneta. Näyttö varoittaa, jos jokin on ongelmana.
:::

### Säännön asetukset {#profile-settings}

Napsauta sääntöä kohdassa ”**Muokkaa sääntöä…**” säätääksesi sen nimeä, syytä, sallittuja sanoja ja sana- tai regex-säännön kohdalla myös esimerkkejä. Sana- tai regex-sääntö voi antaa karanteenin lisäksi ”**Lisärangaistuksen**”, jonka perusteena on syy. ”**Ei mitään, vain karanteeni**” ei rankaise. Valmiit säännöt asettavat karanteeniin ilman rangaistusta.

Profiilisäännöt käyvät läpi samat [tarkistukset](#rules-checks) ja saman [tallennuksen](#rules-save) kuin viestisäännöt.

### Automaattinen uudelleennimeäminen <span className="badge-premium">Premium</span> {#profile-rename}

[Premiumilla](/fi/premium) RaidProtect voi itse korjata karanteeniin asetetun jäsenen lempinimen, jolloin karanteeni päättyy. Kytkin ”**Automaattinen uudelleennimeäminen**” on jokaisen kolmen valmiin säännön näytöllä:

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

[Premiumilla](/fi/premium) profiilisäännöllä voi olla omia vapautettuja rooleja kaikkia sääntöjä koskevien lisäksi: napsauta säännön näytöllä ”**Muokkaa**” kohdan ”**Sallitut sanat ja poikkeukset**” vieressä. Discord ei osaa tehdä tätä, joten RaidProtect soveltaa sääntöä itse, kuten niitäkin, jotka eivät mahdu Discordin profiilisääntöön.

Jäsenten nimet tarkistetaan heidän liittyessään ja jokaisen muutoksen yhteydessä. Hylätty nimi asettaa jäsenen karanteeniin [Jail-roolilla](./sanctions.mdx#jail), ja karanteeni päättyy heti, kun nimi ei ole enää ongelma. Jos Jail-roolia ei ole määritetty, nämä säännöt eivät aseta ketään karanteeniin: näyttö ilmoittaa siitä.

### Ylläpitäjän profiilisääntö {#profile-adopt}

Jos ylläpitäjä tai toinen botti on jo luonut palvelimen profiilisäännön, se vie ainoan paikan: sääntösi eivät mahdu mukaan niin kauan kuin se on olemassa (Premiumilla [RaidProtect soveltaa niitä](#profile-raidprotect)). Valitse se kohdasta ”**Ota sääntö omaksesi…**”: sen sanoista ja regex-lausekkeista tulee sääntöjäsi, sen vapautetut roolit vapautetaan kaikista profiilisäännöistäsi, ja alkuperäinen poistetaan tallennettaessa, juuri ennen RaidProtectin säännön luomista.

## 🛡️ Discordin suodattimet {#discord}

**Discordin suodattimet** ovat Discordin AutoModin kolme suodatinta, jotka asetetaan RaidProtectista. Discord soveltaa niitä itse: viesti estetään ennen kuin se lähtee, eikä kukaan näe sitä.

- **Mainintaspämmi**: estää viestin, joka mainitsee liian monta jäsentä ja roolia kerralla.
- **Spämmi**: estää viestit, jotka Discord tunnistaa spämmiksi. Discord päättää itse, mikä on spämmiä.
- **Liputetut sanat**: estää sanat Discordin ylläpitämiltä listoilta.

Avaa ne napsauttamalla Automodissa ”**Määritä**” kohdan ”**Discordin suodattimet**” vieressä ja valitsemalla sitten suodatin. Jokainen suodatin otetaan käyttöön omalla kytkimellään. Suodatin, jota ei ole koskaan säädetty, on aluksi pois käytöstä.

:::warning
RaidProtect tarvitsee oikeuden **Hallinnoi palvelinta**, jotta se voi luoda ja muokata Discordin AutoMod-sääntöjä.
:::

### Mainintaspämmi {#discord-mentions}

- ”**Mainintoja viestissä**”: valitse enintään 5, 10, 15, 20, 30 tai 50 mainintaa viestiä kohti (oletus 20) tai napsauta ”**Mukautettu**” mille tahansa luvulle väliltä 1–50. Jokainen jäsen ja jokainen rooli lasketaan kerran.
- ”**Mainintaraidien tunnistus**”: Discord tunnistaa myös useaan viestiin jaetut mainintojen vyöryt. Se on oletuksena käytössä.

### Liputetut sanat {#discord-words}

- ”**Discordin listat**”: valitse estettävät listat, ”**Kirosanat**”, ”**Seksuaalinen sisältö**” ja ”**Haukkumasanat ja loukkaukset**”. Kaksi jälkimmäistä on oletuksena valittuina.
- ”**Sallitut sanat**”: sanat, joita ei koskaan estetä, vaikka ne olisivat jollakin listalla. Yksi sana per rivi tai pilkuilla erotettuina, enintään 60 merkkiä sanaa kohti ja enintään 1 000 sanaa. Discordin `*`-jokerimerkit kelpaavat.
- ”**RaidProtectin sallimat sanat**”: sanoja, jotka Discordin listat estävät virheellisesti palvelimen kielellä. Ranskaa varten yksi lista sallii ranskan sanan ”retard” (”myöhästyminen”) ja sen kaikki muodot. Valitse se sallittujen sanojen ikkunassa. RaidProtect pitää nämä listat ajan tasalla: ne siirtyvät uusimpaan versioon [Premiumilla](/fi/premium) tai ilman Premiumia silloin, kun napsautat ”**Päivitä säännöt**”.
- ”**Eniten estetyt sanat**” <span className="badge-premium">Premium</span>: 20 Discordin listojen sanaa, jotka ovat estäneet eniten viestejä viimeisten 30 päivän aikana. Valitse ne kohdasta ”**Salli**” lisätäksesi ne sallittuihin sanoihisi. RaidProtect säilyttää vain sanan, ei koskaan viestiä.

### Yhteiset asetukset {#discord-common}

Jokaisella suodattimella on omat asetuksensa:

| Asetus | Vaikutus |
|---|---|
| ”**Poikkeukset**” | Roolit (enintään 20) sekä kanavat tai kategoriat (enintään 25), jotka suodatin päästää läpi. Kategoria kattaa kaikki kanavansa. Discord ei salli yksittäisen jäsenen vapauttamista. |
| ”**Viesti kirjoittajalle**” | Viesti, jonka Discord näyttää estetyn viestin kirjoittajalle. Jätä tyhjäksi, niin viestiä ei näytetä. |
| ”**Hälytyskanava**” | Kanava, jolle Discord lähettää hälytyksen estetyn viestin kanssa. Ilman kanavaa hälytystä ei tule. |
| ”**Rangaistus**” | RaidProtectin rangaistus, joka annetaan, kun Discord estää viestin: varoitus, aikakatkaisu (oletuksena 10 minuuttia), mute, jail, poisto palvelimelta, softban tai porttikielto. ”**Ei mitään, vain viesti estetään**” ei rankaise. |

Muutokset lähetetään Discordiin, kun tallennat.

### Discordissa jo luodut säännöt {#discord-existing}

Discord sallii vain yhden kunkin tyypin suodattimen palvelinta kohti. Jos olet jo säätänyt sellaisen palvelimen asetuksissa, RaidProtect ottaa sen käyttöön asetuksineen ja nimineen: se muokkaa sitä eikä koskaan korvaa sitä.

## Usein kysytyt kysymykset {#faq}

### Voivatko kumppanini yhä jakaa kutsunsa?

Kyllä. Lisää heidät Muut palvelimet -suodattimen sallittujen listalle tai jätä heidät estolistan ulkopuolelle. Voit myös [ohittaa kanavan](#servers-ignored), jolla julkaiset kumppanuutesi.

### Mitä tapahtuu, kun jäsen poistaa estetyn tagin?

Hänen karanteeninsa päättyy automaattisesti.

### Suodatetaanko moderaattoreita?

Ei. Jäseniin, joilla on oikeus Hallinnoi palvelinta tai Hallinnoi viestejä, ei koskaan kohdisteta Muut palvelimet -suodattimen toimia.
