---
title: "Discordin lokit: seuraa kaikkea, mitä tapahtuu"
heading: "Lokit: näe kuka teki mitä palvelimellasi"
sidebar_label: Palvelimen lokit
description: "Selvitä, kuka poisti viestin, loi kanavan tai muutti roolia Discord-palvelimellasi: RaidProtectin lokit kirjaavat jokaisen toiminnon ja sen tekijän."
keywords: ["viestihistoria", "poistettu viesti", "muokattu viesti", "loki", "kuka poisti", "valvonta", "äänikanava"]
---

import LogsMockup from '@site/src/components/DiscordMessage/mockups/logs';

Viesti katosi, kanavan nimi muuttui, jäsen menetti roolinsa: kuka teki sen? RaidProtectin **palvelimen lokit** pitävät kirjaa Discord-palvelimesi tapahtumista: kuka loi kanavan, muutti roolia, poisti viestin tai katkaisi jäsenen yhteyden äänikanavalta. Jokainen loki alkaa tekijästä (”@modaaja loi kanavan #yleinen.”) ja näyttää muutoksen ennen ja jälkeen.

<LogsMockup count={2} />

<InBrief>

- <BotIcon name="Logs" />**Mihin tämä on:** tietää, kuka teki mitä ja milloin palvelimellasi.
- <BotIcon name="ChannelText" />**Miten ne on järjestetty:** lokit on jaettu 5 perheeseen, ja jokaiselle valitaan oma kanava.
- <BotIcon name="Settings" />**Mistä säädetään:** <SettingsPath to={['Moderointi', 'Palvelimen lokit']} />

</InBrief>

## <BotIcon name="Settings" />Lokien asetukset {#config}

1. Suorita [`/settings`-komento](../setup.md#settings).
2. Avaa ”**Moderointi**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**Palvelimen lokit**” vieressä.
4. Valitse kanava jokaiselle perheelle. [Lokien muoto](#format) asetetaan saman näkymän yläosassa.

Jokainen perhe kokoaa yhteen useita lokityyppejä. Avaa perhe, niin voit säätää tyyppejä yksitellen kahdella luettelolla:

- **Lähetettävät tyypit**: poista tyypin valinta, niin sitä ei lähetetä enää minnekään.
- **Tyypit toiselle kanavalle**: anna tyypille oma kanava. Tyyppi, jolla ei ole omaa kanavaa, seuraa perheensä kanavaa.

Voit käyttää **3 eri lokikanavaa**, tai **15** <PremiumTag />-palvelimella. Ilman Premiumia vain kolme ensimmäistä kanavaa saavat lokeja: muut ovat tauolla, ja niiden asetukset säilyvät.

RaidProtectin omat lokit (”**Yleiset**”-, ”**Moderointi**”- ja ”**Captcha**”-kanavat) asetetaan erikseen kohdassa <SettingsPath to={['Työkalut', 'RaidProtect-lokit']} />. Ne selitetään [moderointilokien](./moderation.mdx#logs) yhteydessä.

## <BotIcon name="Filter" />Lokiperheet {#families}

| Perhe | Mitä tallennetaan |
| --- | --- |
| **Tekninen (palvelin, kanavat ja roolit)** | **Palvelin:** sen muutokset.<br />**Kanavat:** luodut, muokatut tai poistetut kategoriat, kanavat, äänikanavat ja ketjut, oikeudet mukaan lukien. Ketjuihin liittymiset ja niistä poistumiset sekä jäsenen poistaminen ketjusta. Kanavien uusi järjestys siirretyt kanavat mukaan lukien (enintään 15).<br />**Roolit ja webhookit:** niiden muutokset sekä roolien uusi järjestys.<br />**Botit ja integraatiot:** lisätyt tai poistetut botit rooleineen, integraatiot.<br />**Discordin AutoMod:** sen säännöt, lisätyt tai poistetut sanat ja ilmaukset mukaan lukien.<br />**Ajastetut tapahtumat:** niiden muutokset sekä kiinnostuneet jäsenet <PremiumTag />. |
| **Jäsenet** | Liittymiset (tilin iän kanssa) ja poistumiset (liittymispäivän ja roolien kanssa), luodut tai poistetut kutsut, hyväksytyt säännöt, lisätyt tai poistetut roolit, lempinimet, avatarit, passiivisuuden vuoksi poistetut jäsenet ja tehostukset. |
| **Viestit** | Poistetut viestit ja niiden poistaja, muokatut viestit, massapoistot sekä kiinnitetyt tai irrotetut viestit. |
| **Ääni** <PremiumTag /> | Liittymiset, poistumiset istunnon kestoineen, kanavanvaihdot, mikrofoni, ääni, kamera ja näytönjako. Tiimin toimet (mykistys, kuulon estäminen, siirto, yhteyden katkaisu) kirjataan erikseen tekijöineen. Käynnistetyt, muokatut tai päättyneet Stage-tilaisuudet sekä puheenvuoron ottavat tai kättä nostavat jäsenet. |
| **Emojit ja reaktiot** | Luodut, muokatut tai poistetut emojit, tarrat ja Soundboard-äänet. Emojin kuva näkyy lokin vieressä, kun se luodaan tai muokataan. Lisätyt tai poistetut reaktiot <PremiumTag /> on oletuksena pois valittuina. |

### Mitä loki näyttää {#content}

Muokattu viesti näyttää tilanteen ennen ja jälkeen. Pitkässä viestissä näytetään vain muuttuneet rivit.

Lokissa mainitut jäsenet näytetään nimellään, vaikka he eivät näkisi lokikanavaa tai olisivat juuri poistuneet palvelimelta. Heille ei koskaan lähetetä ilmoitusta. Kutsut näytetään koodina, ei napsautettavana linkkinä.

Kun toiminnon tekijä on antanut **syyn** (näkyy Discordin tapahtumalokissa), se näkyy lokissa.

### RaidProtectin poistamat viestit {#raidprotect-deletions}

RaidProtectin itsensä poistamat viestit (anti-spam, HoneyPot, huijauksenesto, `/clear`) jäävät kyseisen moduulin lokeihin ilman kaksoiskappaleita. Kun RaidProtect poistaa viestin ilman rangaistusta, esimerkiksi [HoneyPotin rangaistusta edeltävän armonajan](./honeypot.md#grace) aikana, poistetun viestin loki päättyy syyhyn: `Honeypot (armonaika ennen rangaistusta)`.

## <BotIcon name="Custom" />Lokien muoto {#format}

Valitse muoto kohdasta ”**Lokien muoto**” palvelimen lokien näkymän yläosassa.

| Muoto | Näkymä |
| --- | --- |
| **Oletus** | Aika, kuvake, maininnat nimineen ja sitten yksityiskohdat. |
| **Kehys** | Värillinen kehys jokaiselle lokille otsikolla ja yksityiskohdilla. |
| **Tiivis** <PremiumTag /> | Yksi rivi per loki: aika, kuvake ja maininnat. |

<LogsMockup format="default" count={1} />

<LogsMockup format="compact" />

Palvelin, joka menettää Premiumin, palaa Oletus-muotoon. Sen valinta säilyy, jos Premium palaa.

## <BotIcon name="Search" />Lokien painikkeet {#buttons}

Lokityypistä riippuen sen alla näkyy painikkeita:

| Painike | Mitä se tekee |
| --- | --- |
| ”**Näytä kanava**”, ”**Näytä viesti**”, ”**Näytä tapahtuma**”, ”**Näytä emoji**” | Linkki kyseiseen kohteeseen. |
| ”**Rooli**” | Avaa roolin [`/roleinfo`](./utilities.mdx#roleinfo)-kortin. |
| ”**Kanava**” | Avaa kanavan tai ketjun [`/channel info`](./utilities.mdx#channel-info)-kortin. |
| ”**Emoji**” | Avaa emojin [`/emojis info`](./utilities.mdx#emojis-info)-kortin. |
| ”**Jäsentiedot**” | Avaa jäsenen moderointikortin ([`/modview`](./moderation.mdx)) ikkunassa. Tarvitset pääsyn `/modview`-komentoon. |

”**Jäsentiedot**”-ikkuna sisältää kortin tekstit. Saat koko kortin painikkeineen keskusteluun valitsemalla ikkunan alareunasta ”**Lähetä minulle täydet tiedot toimintoineen**”.

## <BotIcon name="Time" />Muistissa olevat viestit {#cache}

Jotta poistetun viestin sisältö voidaan näyttää, RaidProtect pitää viimeisimmät viestit muistissa: **30 minuuttia** ilmaisversiossa ja **24 tuntia** [Premiumilla](/premium). Ota tätä varten käyttöön [viestien välimuisti](./utilities.mdx#message-cache) ”**Työkalut**”-välilehdellä. Se on jo käytössä, jos [anti-spam](./anti-spam.mdx) tai [ilmoitukset](./reports.md) ovat päällä. Sen jälkeen loki kertoo, ettei sisältöä säilytetty. Sama kesto koskee komentoa [`/snipe`](./moderation.mdx#snipe), `/modview`-komennon snipe-osaa ja [ilmoitusten](./reports.md) ”**Viestit palvelimella**” -valintaruutua.

<PremiumTag />-palvelimella myös poistettujen viestien liitteet kopioidaan lokiin: 10 Mt per tiedosto ja 100 Mt per palvelin. Vanhimmat korvataan ensin.

## Usein kysytyt kysymykset {#faq}

### Mistä näen, kuka poisti viestin Discordissa?

Valitse [palvelimen lokeissa](#config) kanava ”**Viestit**”-perheelle. Jokainen poistettu viesti kirjataan sinne poistajan kanssa. Sisältö näkyy, jos [viestien välimuisti](#cache) on käytössä ja viesti on alle 30 minuuttia vanha, tai alle 24 tuntia vanha [Premiumilla](/premium).

### Miten lokit otetaan käyttöön Discord-palvelimella?

Käytä `/settings`, avaa ”**Moderointi**”-välilehti ja napsauta ”**Määritä**” kohdan ”**Palvelimen lokit**” vieressä. Valitse sitten kanava jokaiselle lokiperheelle.

### Miksi poistetun viestin sisältöä ei näy lokeissa?

Joko [viestien välimuisti](#cache) oli pois käytöstä tai viesti oli liian vanha: RaidProtect säilyttää viestejä 30 minuuttia tai 24 tuntia [Premiumilla](/premium). Loki kertoo silloin, ettei sisältöä säilytetty.

### Mistä näen, kuka katkaisi jäsenen yhteyden äänikanavalta?

”**Ääni**”-perhe, joka on varattu [Premiumille](/premium), kirjaa tiimin toimet tekijöineen: mykistys, kuulon estäminen, siirto tai yhteyden katkaisu.

### Ovatko RaidProtectin Discord-lokit ilmaisia?

Kyllä, 3 eri lokikanavalla ja 30 minuutin viestimuistilla. [Premium](/premium) nostaa määrän 15 kanavaan ja 24 tuntiin sekä lisää ääni- ja reaktiolokit, Tiivis-muodon ja poistettujen liitteiden kopioinnin.
