---
title: Varmuuskopiot
description: "RaidProtectin varmuuskopiot tallentavat Discord-palvelimesi rakenteen (kanavat, roolit, oikeudet, asetukset, emojit) ja palauttavat sen muutamalla napsautuksella raidin tai virheen jälkeen."
---

**Varmuuskopio** tallentaa palvelimesi rakenteen tietyllä hetkellä: kategoriat, kanavat, roolit, kanavien oikeudet, palvelimen asetukset, emojit, tarrat ja äänet. Raidin, kaapatun tiimitilin tai virhetoiminnon jälkeen palautat sen Discordista: RaidProtect luo uudelleen sen, mikä puuttuu, tai palauttaa koko palvelimen entiseen tilaansa.

## ⚙️ Varmuuskopioiden avaaminen {#open}

1. Suorita komento `/backup` tai [komento `/settings`](../setup.md#settings) ja avaa sitten ”**Työkalut**”-välilehti.
2. Napsauta `/settings`-näkymässä ”**Määritä**” kohdan ”**Varmuuskopiot**” vieressä.

Valikko listaa palvelimen varmuuskopiot. Jokaisesta näkyvät nimi, päivämäärä, kanavien ja roolien määrä, tunniste (esimerkiksi `b_4J3`) ja sen luonut henkilö. Varmuuskopion nimen perässä näkyy kuvake, kun palvelin on muuttunut sen jälkeen. Valikko näyttää myös [kuka voi palauttaa](#access) ja [palautusten historian](#history).

Varmuuskopion luominen ja uudelleennimeäminen vaatii oikeuden ”**Ylläpitäjä**”. Poistaminen on varattu niille, jotka voivat [palauttaa](#access) sen.

## 💾 Varmuuskopion luominen {#create}

1. Napsauta `/backup`-näkymässä ”**Luo**”.
2. Anna sille nimi tai jätä kenttä tyhjäksi, jolloin sen nimeksi tulee ”Varmuuskopio”: päivämäärä näkyy aina sen vieressä.

Varmuuskopio säilyy, kunnes poistat sen.

**Rajat:** 1 varmuuskopio ilman Premiumia, 5 [Premiumilla](/fi/premium). Kun raja on täynnä, poista varmuuskopio, jotta voit luoda uuden.

| Tallentuu varmuuskopioon | Ei tallennu |
| --- | --- |
| Kategoriat ja kanavat oikeuksineen (overrides) | Viestit |
| Roolit oikeuksineen ja järjestyksineen | Jäsenet ja heidän roolinsa |
| Palvelimen asetukset (nimi, ilmoitukset, järjestelmäkanavat…) | Palvelimen omistajuus |
| Emojit, tarrat ja äänet | Tiedostot, joita Discord ei enää säilytä |

RaidProtect ei kopioi kuvia: emoji, tarra, ääni tai palvelimen kuvake palautuu niin kauan kuin Discord säilyttää alkuperäisen tiedoston. Muuten palautuksen tulos kertoo sen.

## 🔎 Varmuuskopion tiedot {#card}

Napsauta varmuuskopion vieressä ”**Avaa**”, niin näet sen päivämäärän, sen luoneen henkilön ja sisällön (kategoriat, kanavat, roolit).

Osio ”**Tästä varmuuskopiosta**” laskee, mikä palvelimella on muuttunut sen jälkeen: luodut, poistetut tai muokatut kanavat ja roolit, muokatut palvelimen asetukset, muuttunut kanavien tai roolien järjestys sekä muokatut emojit, tarrat ja äänet.

Kolme painiketta:

- ”**Palauta**” avaa [palautuksen esikatselun](#restore) tilassa ”**Luo uudelleen ja palauta**”. Jäsen, joka ei voi palauttaa, näkee syyn varmuuskopion yläpuolella, ja painike on harmaana.
- ”**Nimeä uudelleen**” vaihtaa sen nimen.
- ”**Poista**” poistaa sen vahvistuksen jälkeen. Poistettua varmuuskopiota ei saa takaisin. Painike näkyy vain niille, jotka voivat palauttaa.

## ♻️ Varmuuskopion palauttaminen {#restore}

Palautus alkaa aina **esikatselulla**: RaidProtect vertaa palvelinta varmuuskopioon ja listaa, mitä se aikoo tehdä, muuttamatta mitään.

### Kolme tilaa {#modes}

Valitse tila esikatselun ”**Tila**”-valikosta:

| Tila | Mitä RaidProtect tekee |
| --- | --- |
| **Luo puuttuva uudelleen** | Luo uudelleen poistetut kategoriat, kanavat, roolit, emojit, tarrat ja äänet. Mitään ei poisteta eikä nimetä uudelleen: varmuuskopion jälkeen luotu säilyy. |
| **Luo uudelleen ja palauta** | Luo uudelleen puuttuvan ja palauttaa olemassa olevan sellaiseksi kuin se on varmuuskopiossa: nimet, oikeudet, kanavien ja roolien järjestys, palvelimen asetukset. Mitään ei poisteta. |
| **Korvaa palvelin** | Yhdenmukaistaa palvelimen varmuuskopion kanssa: luo uudelleen puuttuvan, palauttaa muokatun ennalleen, poistaa sen jälkeen luodun ja palauttaa kanavien ja roolien järjestyksen. Myös palvelimen kuvake, banneri ja kuvat palautuvat. |

Korvaa palvelin kirjoittamalla sen nimi uudelleen ja napsauttamalla sitten ”**Vahvista**”, tai luovu napsauttamalla ”**Jätä palvelin ennalleen**”.

:::danger
Korvausta ei voi perua. Poistettu kanava menettää viestinsä, ja poistettu rooli poistuu sen jäseniltä.
:::

### Vain osan palauttaminen {#partial}

Esikatselussa ”**Kohteet**”-valikko rajaa palautuksen valitsemiisi rooleihin, kanaviin ja kategorioihin. Kanava tuo mukanaan kategoriansa. Muuhun palvelimeen ei kosketa.

Emojit, tarrat, äänet ja palvelimen kuvat palautuvat vain täydellä palautuksella.

### Mitä esikatselu ilmoittaa {#blocked}

Ennen kuin mitään käynnistetään, esikatselu kertoo, mitä ei voida tehdä:

- RaidProtectin roolin yläpuolella oleva rooli ei voi olla luotavissa uudelleen, muokattavissa eikä poistettavissa. Nosta RaidProtectin roolia ja napsauta sitten ”**Päivitä**”;
- korkeimman roolisi yläpuolella olevaa roolia et voi itse luoda uudelleen, muokata etkä poistaa. Palvelimen omistaja tai ylempänä oleva jäsen voi tehdä sen;
- RaidProtectin roolit pitävät nykyiset oikeutensa eikä niitä koskaan poisteta;
- botin, integraation tai tehostusten roolia ei luoda uudelleen: vain Discord luo sen;
- yhteisöpalvelin pitää aina sääntökanavansa ja päivityskanavansa;
- RaidProtect ei anna oikeutta, jota sillä ei itsellään ole, eikä poista oikeutta, jota sillä ei ole;
- jos kanavat säätävät overrideissaan oikeutta ”**Hallinnoi käyttöoikeuksia**”, RaidProtect tarvitsee oikeuden ”**Ylläpitäjä**”: Discord sallii tämän vain ylläpitäjälle. Anna se RaidProtectin roolille kohdassa Palvelimen asetukset > Roolit ja käynnistä esikatselu uudelleen.

Esikatselu varoittaa myös, kun uudelleen luotu tai muokattu rooli saa vaarallisia oikeuksia, ja varsinkin kun ne saavat **kaikki palvelimen jäsenet** (@everyone). Jatka vain, jos tiedät, mistä nämä oikeudet tulevat.

Esikatselu kertoo myös, kun uudelleen luotu kanava on tyhjä ja mitkä RaidProtectin asetukset seuraavat uudelleen luotua.

### RaidProtectin asetukset seuraavat mukana {#rewire}

Kun RaidProtectin käyttämä kanava tai rooli luodaan uudelleen, siihen viitannut asetus siirtyy uudelleen luotuun versioon: [rangaistusten](./sanctions.mdx) jail-rooli tai mute-rooli, [lokien](./logs.md) kanavat, [captchan](./captcha.md) kanava ja rooli, [anti-spamin](./anti-spam.mdx) ja [automodin](./automod.md) ohittamat roolit ja kanavat sekä muut. Tulos kertoo, kuinka moni asetus seurasi mukana.

Jos captchan kanava oli kadonnut, captcha poistui käytöstä: ota se uudelleen käyttöön kohdassa `/settings`.

### Palautuksen aikana {#progress}

RaidProtect tekee noin yhden muutoksen sekunnissa vaihe vaiheelta: roolit, kategoriat ja kanavat, kanavien oikeudet, järjestys, palvelimen asetukset, sitten emojit, tarrat ja äänet. Palautus jatkuu, vaikka suljet viestin. Yhteenveto saapuu viestiin (enintään 14 minuutissa) ja [RaidProtectin lokien](./moderation.mdx#logs) kanavalle, ja siinä kerrotaan, mitä tehtiin: uudelleen luodut, ennalleen palautetut tai poistetut roolit ja kanavat, palautettu järjestys…

- ”**Peruuta palautus**” pysäyttää sen. Jo tehty pysyy tehtynä.
- Palvelimella voi olla vain yksi palautus kerrallaan.
- Palautukset kulkevat yhteisen jonon kautta, jossa Premium-palvelimet pääsevät edelle.
- Ilman Premiumia yksi palautus 10 minuutin välein. [Premiumilla](/fi/premium) ei odotusta.

Jos Discord hylkää useita muutoksia peräkkäin (esimerkiksi RaidProtectilta poistettu oikeus), palautus pysähtyy. Tulos listaa epäonnistumiset ja niiden syyn: korjaa se, mikä estää, ja käynnistä sitten esikatselu uudelleen, niin näet, mitä on vielä jäljellä.

## 🔐 Kuka voi palauttaa {#access}

Palautus luo, muokkaa tai poistaa kanavia ja rooleja. Oletuksena **vain palvelimen omistaja** voi käynnistää sellaisen.

Omistaja voi avata sen ylläpitäjille kohdasta ”**Kuka voi palauttaa**” komennossa `/backup`:

| Valinta | Kuka palauttaa |
| --- | --- |
| **Vain omistaja** | Ei kukaan muu kuin omistaja. Tämä on oletusasetus. |
| **Ylläpitäjät** | Omistaja ja kaikki palvelimen ylläpitäjät. |

:::warning
Kaapattu ylläpitäjätili voisi korvata palvelimen varmuuskopiolla. Avaa palautus vain ylläpitäjille, joihin luotat.
:::

Ne, jotka voivat palauttaa varmuuskopion, ovat myös ainoat, jotka voivat poistaa sen.

## 📜 Palautusten historia {#history}

`/backup`-näkymän ”**Historia**”-painike näyttää palvelimen 10 viimeisintä palautusta uusimmasta vanhimpaan: käytetyn varmuuskopion ja tilan, tehtyjen muutosten ja epäonnistumisten määrän, sen käynnistäneen henkilön ja ajankohdan.

Jokaisella palautuksella on tunniste (esimerkiksi `r_8KQ2ZD`), joka toistuu muutosten syynä Discordin tarkastuslokissa.

[Palvelimen lokit](./logs.md) kirjaavat jokaisen luodun tai poistetun varmuuskopion. Palautukset menevät [RaidProtectin lokien](./moderation.mdx#logs) kanavalle.
