---
title: Kutsut
description: "RaidProtectin komento /invites näyttää Discord-palvelimesi kutsut 1 000 kutsun rajaa vasten tilastoineen, luo edistyneitä kutsuja ja pitää palvelimen rajan alla."
---

Discord ei hyväksy yli **1 000 kutsua** palvelinta kohti: kun tämä määrä on täynnä, kukaan ei voi luoda uusia, eivät jäsenesi eivätkä kumppanisi. Komento `/invites` näyttää, missä palvelimesi menee, kuka luo kutsuja ja mitkä niistä ovat oikeasti käytössä, ja se luo kutsuja asetuksilla, joita Discord ei tarjoa omassa käyttöliittymässään.

Käytä komentoa: ```/invites```

Vastaus on vain sinulle näkyvä: kukaan muu ei näe sitä, eikä siinä mainita ketään. Komento vaatii oletuksena oikeuden **Hallinnoi palvelinta**, ja RaidProtect tarvitsee sen myös kutsujen lukemiseen.

## 📊 Kutsujen tilastot {#stats}

”**Palvelimen kutsut**”-paneeli näyttää palvelimen kutsujen määrän suhteessa 1 000:een. Kun palvelin lähestyy rajaa tai on saavuttanut sen, huomautus ilmoittaa asiasta ja muistuttaa poistamaan tarpeettomat kutsut kohdassa Palvelimen asetukset > Kutsut.

Sen alla ”**Tilastot**”-osio erittelee:

| Tilasto | Mitä se näyttää |
|---|---|
| ”**Vanheneminen**” | Ilman vanhenemista olevien kutsujen osuus mittarina, vanhenevien ja vanhenemattomien kutsujen määrä sekä se, kuinka monta vanhenee 24 tunnin kuluessa. |
| ”**Käyttökerrat**” | Jo käytettyjen kutsujen osuus mittarina, käyttökertojen kokonaismäärä ja kutsujen määrä, joita ei ole koskaan käytetty. |
| ”**Käytetyimmät**” | 3 käytetyintä kutsua käyttökertoineen ja luojineen. Mukautettu URL näkyy listalla heti, kun sitä on käytetty vähintään kerran. |
| ”**Aktiivisimmat kutsujen luojat**” | 3 jäsentä, jotka ovat tuoneet eniten väkeä. Jokaisella rivillä on kaksi lukua: lihavoituna järjestyksen peruste ja suluissa toinen. Otsikon vieressä oleva painike järjestää joko ”**Kutsuttujen mukaan**” *(oletus, heidän kutsujensa käyttökertojen summa)* tai luotujen ”**Kutsujen mukaan**”. |

### 15 päivän kaavio {#chart}

Kaavio näyttää kunkin päivän aikana luodut kutsut viimeisen 15 päivän ajalta sekä kokonaismäärän, jakson ja huippupäivän. Se luetaan Discordin tarkastuslokista, joten myös sittemmin poistetut kutsut lasketaan mukaan. Ilman oikeutta **Näytä tapahtumaloki** RaidProtect näkee vain vielä aktiiviset kutsut, ja kaavio kertoo tämän.

:::tip
Onko sinulla paljon vanhenemattomia kutsuja, joita ei ole koskaan käytetty? Ne täyttävät rajan. Poista ne kohdassa Palvelimen asetukset > Kutsut ja luo mieluummin kutsuja, jotka vanhenevat. [Automaattinen raja](#auto-limit) hoitaa tämän puolestasi.
:::

## ➕ Luo kutsu {#create}

”**Luo kutsu**”-painike paneelin otsikon vieressä avaa muokkaimen. Säädä kutsu sen valikoilla ja napsauta sitten ”**Luo**”.

| Asetus | Vaihtoehdot |
|---|---|
| ”**Kanava**” | Kanava, jolle kutsutut saapuvat: teksti-, ilmoitus-, ääni-, stage-, foorumi- tai mediakanava. |
| ”**Vanheneminen**” | 30 minuuttia, 1 tunti, 6 tuntia, 12 tuntia, 1 päivä, 7 päivää *(oletus)* tai Ei koskaan, tai ”**Mukautettu**”: kesto 1 minuutista 7 päivään, esimerkiksi `2h30m` tai `3d`. |
| ”**Käyttökertojen enimmäismäärä**” | Ei rajaa *(oletus)*, 1, 5, 10, 25, 50 tai 100 käyttökertaa, tai ”**Mukautettu**”: luku väliltä 1–100. |
| ”**Liittyessä annettavat roolit**” | Roolit, jotka tämän kutsun kautta liittyvä jäsen saa. |
| ”**Tilapäinen jäsenyys**” | Kun tämä on käytössä, tämän kutsun kautta saapunut jäsen poistetaan palvelimelta, kun hän katkaisee yhteyden, ellei hän ole saanut roolia sillä välin. |
| ”**Käyttäjälista**” | Valinnainen: vain nämä käyttäjät voivat käyttää kutsua. Se täytetään napsauttamalla ”**Luo**”. |

**Käyttäjälista:** luonnin yhteydessä avautuvassa ikkunassa liitä pilkuilla erotettuja [tunnuksia](../guides/id.mdx) tai liitä mukaan `.csv`- tai `.txt`-tiedosto, jossa on yksi tunnus riviä kohden, myös käyttäjille, jotka eivät ole palvelimella. Jätä tyhjäksi, jos haluat kaikkien voivan käyttää kutsua. Discord ottaa listan käyttöön taustalla, joten sen voimaantulo voi kestää hetken.

Kun kutsu on luotu, RaidProtect tekee yhteenvedon sen asetuksista: kanava, vanheneminen, käyttökerrat, roolit ja käyttäjälista.

:::warning Hylätyt roolit
Kutsu ei koskaan anna roolia, jolla on arkaluonteinen oikeus (ylläpito, hallinta, moderointi…), vaikka kutsun luoja olisi omistaja: [turvallisuustarkastus](./audit.md) ilmoittaisi tällaisesta kutsusta heti. Muokkain hylkää roolin ja nimeää oikeudet, jotka sen aiheuttavat.
:::

:::info
Kutsun luomiseen tarvitset oikeuden **Luo kutsu** valitulla kanavalla, ja myös RaidProtect tarvitsee sen. Painike on harmaana, kun palvelimella on 1 000 kutsua.
:::

## 🔢 Automaattinen raja <span className="badge-premium">Premium</span> {#auto-limit}

Kun 1 000 kutsun raja on täynnä, kukaan ei voi luoda uusia: ei jäsen, joka haluaa tuoda ystävän äänikanavalleen, ei tiimisi eikä kumppanisi. Automaattinen raja pitää palvelimen Discordin 1 000 kutsun alapuolella: jokainen voi aina luoda kutsun tarvittaessa, ilman että kenenkään tarvitsee siivota.

Valitse `/invites`-paneelissa raja ”**Automaattinen raja**”-osion valitsimesta: ”**Pois käytöstä**” *(oletus)*, enintään 999, 990 tai 950 kutsua.

Rajan ylittyessä jokainen uusi kutsu poistaa vanhan, olipa se luotu komennolla `/invites`, Discordista tai toisella botilla:

- **vanhimmat ja vähiten käytetyt poistetaan ensin.** 300 päivää vanha kutsu, jota ei ole koskaan käytetty, poistuu paljon ennen yhtä vanhaa kutsua, jota on käytetty 50 kertaa;
- **ei poisteta koskaan:** mukautettu URL, alle yhden päivän ikäinen kutsu, RaidProtectin kutsu palvelimellesi ja juuri luotu kutsu.

Jokainen poisto kirjataan Discordin tarkastuslokiin. Jos sinulla on palvelimen [lokien](./logs.md) kanava, RaidProtect tiivistää sinne jokaisen ajon: poistetut kutsut ja kuinka moni jää rajan yläpuolelle, koska tarpeeksi vanhoja kutsuja ei ole.

:::tip
Ylittääkö palvelin jo valitsemasi rajan? Paneeli kertoo sen: seuraavan luonnin yhteydessä RaidProtect poistaa vanhimmat ja vähiten käytetyt kutsut palatakseen rajan alle.
:::

:::warning
Ilman oikeutta **Hallinnoi palvelinta** RaidProtect ei voi poistaa yhtään kutsua, ja paneeli ilmoittaa tämän.
:::

## 🛡️ Kutsujen anti-spam {#antispam}

Jäsen, joka luo liian monta kutsua lyhyessä ajassa, saa rangaistuksen, ja purskeen kutsut poistetaan. Asetus aukeaa komennosta `/invites` tai komennon `/settings` anti-spamista: katso [Kutsujen anti-spam](./anti-spam.mdx#invites).

## 🧹 Kutsujen Prune <span className="badge-experiment">Kokeilu</span> {#prune}

Prune on testauksessa muutamalla palvelimella. ”**Prune**”-painike paneelin alla poistaa kerralla kutsut, jotka täyttävät **kaikki** valitut ehdot:

| Ehto | Mitä se valitsee |
|---|---|
| ”**Kutsun luoja**” | ”**Poistunut palvelimelta**”, ”**Ei yhtään roolia**” tai ”**Ei yhtään roolia listalta**”: valitse silloin roolit. Oletuksena ”**Luojalla ei väliä**”. |
| ”**Kutsun kanava**” | Vain tälle kanavalle johtavat kutsut. |
| ”**Ei koskaan käytetty**” | Kutsut, joita ei ole koskaan käytetty. |
| ”**Ei vanhene**” | Kutsut, jotka eivät koskaan vanhene. |
| ”**Tilapäinen jäsenyys**” | Tilapäisen jäsenyyden kutsut. |
| ”**Ikä ja käyttökerrat**” | Kutsut, jotka ovat vanhempia kuin tietty määrä päiviä, tai joita on käytetty yli tietyn määrän. |

”**Esikatselu**” laskee asiaan kuuluvat kutsut ja näyttää muutaman luojineen, käyttökertoineen ja kanavineen. Mitään ei poisteta, ennen kuin napsautat ”**Poista N kutsua**”. Poisto jatkuu, vaikka sulkisit viestin: yhteenveto tulee viestiin ja palvelimen lokeihin. Mukautettua URL:ää ei koskaan poisteta.

| | Ilmainen | <span className="badge-premium">Premium</span> |
|---|---|---|
| Tiheys | Yksi prune viikossa | Yksi prune päivässä |
| Kutsuja per prune | Enintään 100: vähiten käytetyt, sitten vanhimmat | Ei rajaa |

## Usein kysytyt kysymykset {#faq}

### Mitä tapahtuu, kun palvelimella on 1 000 kutsua?

Discord hylkää kaikki uudet kutsut: eivät jäsenesi, tiimisi eivätkä kumppanisi voi luoda enää yhtään, ennen kuin olet poistanut joitakin. `/invites` varoittaa rajan lähestyessä. Poista tarpeettomat kutsut kohdassa Palvelimen asetukset > Kutsut tai ota käyttöön [automaattinen raja](#auto-limit), jotta et enää koskaan saavuta sitä.

### Miksi kaavio ei näytä poistettuja kutsuja?

RaidProtect lukee ne Discordin tarkastuslokista, mikä vaatii oikeuden **Näytä tapahtumaloki**. Ilman sitä lasketaan vain vielä aktiiviset kutsut.

### Voiko kutsun varata tietyille henkilöille?

Kyllä: täytä luonnin yhteydessä käyttäjälista heidän tunnuksillaan tai liitä tiedosto mukaan. Vain nämä käyttäjät voivat liittyä tällä kutsulla.

### Pysyvätkö porttikiellossa olevan jäsenen kutsut aktiivisina?

Kyllä, kunnes joku poistaa ne: ne tuovat edelleen väkeä. RaidProtect voi [poistaa rangaistun jäsenen kutsut](./sanctions.mdx#delete-invites) pyynnöstä tai Premiumilla jokaisen valitsemasi rangaistuksen jälkeen.

### Miten tarkistan toisen palvelimen kutsun?

Käytä komentoa [`/inviteinfo`](./utilities.mdx#inviteinfo): komento analysoi kutsun, ennen kuin napsautat sitä.
