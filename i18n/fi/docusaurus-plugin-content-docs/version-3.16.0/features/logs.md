---
title: Palvelimen lokit
description: "RaidProtectin lokit seuraavat kaikkea, mitä Discord-palvelimellasi tapahtuu: kanavat, roolit, jäsenet, viestit, ääni, emojit ja reaktiot sekä jokaisen toiminnon tekijä."
---

**Palvelimen lokit** tallentavat, mitä palvelimellasi tapahtuu: kuka loi kanavan, muutti roolia, poisti viestin tai katkaisi jäsenen yhteyden äänikanavalta. Jokainen loki alkaa tekijästä (”@modaaja loi kanavan #yleinen.”) ja näyttää muutoksen ennen ja jälkeen.

## ⚙️ Lokien asetukset {#config}

1. Suorita [`/settings`-komento](../setup.md#settings).
2. Avaa ”**Moderointi**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**Palvelimen lokit**” vieressä.
4. Valitse kanava jokaiselle perheelle. [Lokien muoto](#format) asetetaan saman näkymän yläosassa.

Avaa perhe asettaaksesi sen tyypit. Käytössä on kaksi luetteloa:

- **Lähetettävät tyypit**: poista tyypin valinta, niin sitä ei lähetetä enää minnekään.
- **Tyypit toiselle kanavalle**: anna tyypille oma kanava. Tyyppi, jolla ei ole omaa kanavaa, seuraa perheensä kanavaa.

**Rajat:** 3 eri lokikanavaa ilmaisversiossa ja 15 [Premiumilla](/fi/premium). Ilman Premiumia vain 3 ensimmäistä kanavaa saavat lokeja: muut asetetaan tauolle ja niiden asetukset säilyvät.

RaidProtectin omat lokit (”**Yleiset**”-, ”**Moderointi**”- ja ”**Captcha**”-kanavat) asetetaan erikseen ”**Työkalut**”-välilehden kohdassa ”**RaidProtect-lokit**”: katso [moderointilokit](./moderation.mdx#logs).

## 📚 Lokiperheet {#families}

| Perhe | Mitä tallennetaan |
| --- | --- |
| **Tekninen (palvelin, kanavat ja roolit)** | Palvelimen muutokset. Kategoriat, kanavat, äänikanavat ja ketjut, jotka on luotu, muokattu, poistettu, joihin on liitytty tai joista on poistuttu tai joista jäsen on poistettu, oikeudet mukaan lukien, sekä kanavien uusi järjestys (siirretyt kanavat, enintään 15). Roolit (ja niiden uusi järjestys) ja webhookit. Lisätyt tai poistetut botit rooleineen, integraatiot, Discordin AutoMod-säännöt (lisätyt tai poistetut sanat ja ilmaukset mukaan lukien) ja ajastetut tapahtumat. Tapahtumasta kiinnostuneet jäsenet ovat vain [Premiumille](/fi/premium). |
| **Jäsenet** | Liittymiset (tilin iän kanssa) ja poistumiset (liittymispäivän ja roolien kanssa), luodut tai poistetut kutsut, hyväksytyt säännöt, lisätyt tai poistetut roolit, lempinimet, avatarit, passiivisuuden vuoksi poistetut jäsenet ja tehostukset. |
| **Viestit** | Poistetut viestit ja niiden poistaja, muokatut viestit, massapoistot sekä kiinnitetyt tai irrotetut viestit. |
| **Ääni** <span className="badge-premium">Premium</span> | Liittymiset, poistumiset istunnon kestoineen, kanavanvaihdot, mikrofoni, ääni, kamera ja näytönjako. Tiimin toimet (mykistys, kuulon estäminen, siirto, yhteyden katkaisu) kirjataan erikseen tekijöineen. Käynnistetyt, muokatut tai päättyneet Stage-tilaisuudet sekä puheenvuoron ottavat tai kättä nostavat jäsenet. |
| **Emojit ja reaktiot** | Luodut, muokatut tai poistetut emojit, tarrat ja Soundboardin äänet. Emojin kuva näkyy lokin vieressä, kun emoji luodaan tai sitä muokataan. Lisätyt tai poistetut reaktiot ovat vain [Premiumille](/fi/premium), ja niiden valinta on oletuksena poistettu. |

Muokattu viesti näyttää tilanteen ennen ja jälkeen. Pitkässä viestissä näytetään vain muuttuneet rivit.

Lokissa mainitut jäsenet näytetään nimellään, vaikka he eivät näkisi lokikanavaa tai olisivat juuri poistuneet palvelimelta. Heille ei koskaan lähetetä ilmoitusta. Kutsut näytetään koodina, ei napsautettavana linkkinä.

Kun toiminnon tekijä on antanut **syyn** (näkyy Discordin tarkastuslokissa), se näkyy lokissa. Rooliin liittyvissä lokeissa on ”**Rooli**”-painike, joka avaa roolin [`/roleinfo`](./utilities.mdx#roleinfo)-kortin, kanavaan tai ketjuun liittyvissä lokeissa ”**Kanava**”-painike, joka vie komentoon [`/channel info`](./utilities.mdx#channel-info), ja emojiin liittyvissä lokeissa ”**Emoji**”-painike, joka vie komentoon [`/emojis info`](./utilities.mdx#emojis-info).

Viestit, jotka RaidProtect itse on poistanut (anti-spam, HoneyPot, huijaustentorjunta, `/clear`), jäävät kyseisen moduulin lokeihin ilman kaksoiskappaleita. Kun RaidProtect poistaa viestin ilman rangaistusta, esimerkiksi [HoneyPotin rangaistusta edeltävän viiveen](./honeypot.md#grace) aikana, poistetun viestin loki päättyy syyhyn: `Honeypot (armonaika ennen rangaistusta)`.

## 🎨 Lokien muoto {#format}

Valitse muoto kohdasta ”**Lokien muoto**” palvelimen lokien näkymän yläosassa.

| Muoto | Näkymä |
| --- | --- |
| **Oletus** | Aika, kuvake, maininnat nimineen ja sitten yksityiskohdat. |
| **Kehys** | Värillinen kehys jokaiselle lokille otsikolla ja yksityiskohdilla. |
| **Tiivis** <span className="badge-premium">Premium</span> | Yksi rivi per loki: aika, kuvake ja maininnat. |

Palvelin, joka menettää Premiumin, palaa Oletus-muotoon. Sen valinta säilyy, jos Premium palaa.

## 🔘 Lokien painikkeet {#buttons}

Lokityypin mukaan mukana on painikkeita: ”**Näytä kanava**”, ”**Näytä viesti**”, ”**Näytä tapahtuma**”, ”**Näytä emoji**” (linkit) ja ”**Jäsentiedot**”. ”**Jäsentiedot**” avaa jäsenen moderointikortin ([`/modview`](./moderation.mdx)) ikkunassa, joka toistaa sen tekstit. Ikkunan alareunan ruutu ”**Lähetä minulle täydet tiedot toimintoineen**” lähettää koko kortin takaisin keskusteluun painikkeineen. Sinulla täytyy olla pääsy `/modview`-komentoon.

## 💾 Viestit muistissa {#cache}

Poistetun viestin sisällön palauttamiseksi RaidProtect pitää viimeaikaiset viestit muistissa: **30 minuuttia** ilmaisversiossa ja **24 tuntia** [Premiumilla](/fi/premium). Sen jälkeen loki ilmoittaa, ettei sisältöä säilytetty. Sama aikaikkuna koskee komentoa [`/snipe`](./moderation.mdx#snipe), `/modview`-komennon snipe-osaa ja [ilmoitusten](./reports.md) ruutua ”**Viestit palvelimella**”.

Premiumilla myös poistettujen viestien liitteet kopioidaan lokiin (10 Mt tiedostoa kohti, 100 Mt palvelinta kohti, vanhimmat korvataan ensin).
