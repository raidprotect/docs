---
title: Huijauskuvat
description: "RaidProtectin huijauksentorjunta ScamLens tunnistaa ja poistaa huijauskuvat Discord-palvelimeltasi automaattisesti. Oletuksena käytössä, ilman asetuksia."
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect suojaa palvelintasi automaattisesti **huijauskuvilta** (kryptohuijaukset, väärennetyt arvonnat, väärennetyt kasinomainokset). Tämän suojauksen nimi on **ScamLens**: se analysoi lähetetyt kuvat, poistaa ne, jotka ovat tunnettuja huijauksia, ja rankaisee viestin lähettänyttä tiliä (usein [kaapattu tili](/fi/learn/token-grabber)).

<AntiScamMockup />

:::tip Asetuksia ei tarvita
ScamLens on **käytössä oletuksena heti, kun RaidProtect saapuu palvelimellesi**. Olet suojattu välittömästi ilman mitään asetuksia.
:::

## ❓ Miten se toimii? {#working}

ScamLens vertaa jokaista lähetettyä kuvaa tunnettuihin huijauksiin, myös viestiin muokkaamalla lisättyjä kuvia: ne analysoidaan kuten uuden viestin kuvat. Viestien tekstiä ei käytetä huijauksen tunnistamiseen. Sitä käytetään vain muokatun huijausviestin kopioiden löytämiseen: sama teksti, jonka sama kirjoittaja on lähettänyt muille kanaville, poistetaan viestin mukana.

Löydetyn vastaavuuden mukaan:

- **Varma vastaavuus**: viesti **poistetaan** heti ja sen kirjoittaja **saa rangaistuksen**. Rangaistuslokissa mainitaan kanava, jota asia koski.
- **Epävarma vastaavuus**: viesti poistetaan **varmuuden vuoksi** ilman rangaistusta. Näin poistetut saman jäsenen viestit muodostavat **tapauksen**, joka kuvataan yhdessä moderointilokissa: se lähtee minuutin kuluttua ensimmäisestä viestistä, ellei jäsentä ole sillä välin rangaistu, ja täydentyy sitten jokaisella uudella viestillä (kohteena olleet kanavat, spoilerilla piilotetut kuvat). Sen painikkeet ”**Rankaise**” ja ”**Ohita**” antavat tiimisi päättää, oikeudella `Aseta jäsenille aikakatkaisu`. Jos ScamLens vahvistaa huijauksen 15 minuutin kuluessa viimeisestä viestistä, rangaistus annetaan itsestään ja kirjataan lokiin.
- **Huijaus vahvistettu myöhemmin**: RaidProtect poistaa viestin mutta ei rankaise itse. Moderointilokiesi kortti ilmoittaa suunnitellun rangaistuksen painikkeilla ”**Rankaise**” ja ”**Ohita**”. Päättämiseen tarvitaan oikeus `Aseta jäsenille aikakatkaisu`. Kun lähetyksestä on kulunut yli 24 tuntia, korttia ei lähetetä.

Rangaistuksen syy on ”Huijaus (kryptokuvat) havaittu”. [Premium](/fi/premium)-palvelimella rangaistu jäsen saa myös yksityisviestin.

ScamLens käsittelee vain **kuvia**. Muunlaista spämmiä hallitsevat [Anti-spam](./anti-spam.mdx) ja [HoneyPot](./honeypot.md).

## 🔧 ScamLensin määritys {#config}

ScamLens säädetään **Automod**-moduulissa ”**Suojaus**”-välilehdellä, ”**Kuvasuodatin**”-näkymässä.

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa ”**Suojaus**”-välilehti.
3. Napsauta ”**Automod**”-kohdan vieressä olevaa ”**Määritä**”-painiketta.
4. Napsauta ”**Kuvat**”-kohdan vieressä olevaa ”**Määritä**”-painiketta.

<Settings start="imageFilter" />

### ScamLensin käyttöönotto tai käytöstä poisto {#toggle}

Napsauta ”**Kuvasuodatin**”-näkymässä oikeassa yläkulmassa ”**Poista käytöstä**” (tai ”**Ota käyttöön**”). Jokainen muutos kirjataan lokeihisi.

### Rangaistuksen ja sen keston valinta {#sanction}

Valitse ”**Käytettävä rangaistus**”-valitsimesta:
- ”**Oletus**”: [HoneyPotisi](./honeypot.md#sanction) rangaistus, jos se on käytössä, muuten aikakatkaisu (Timeout);
- tai tietty rangaistus: porttikielto, Softban, Jail, poisto palvelimelta, Mute, aikakatkaisu tai varoitus.

Valitse ”**Rangaistuksen kesto**”-valitsimesta 5 minuuttia, 1 tunti, 1 päivä tai ”**Mukautettu arvo**” (esimerkiksi `30m`, `2h`, `7d`). Vaihtoehto ”**Oletus**” seuraa HoneyPotisi kestoa, jos se on käytössä, muuten **1 päivää**. Tässä valittu kesto on ScamLensin oma, riippumaton Anti-spamista ja HoneyPotista. Se koskee myös myöhemmin annettuja rangaistuksia.

:::info
- **Jail** tai **Mute** ilman määritettyä roolia muuttuu **aikakatkaisuksi**.
- Rangaistuksesta kertova julkinen viesti noudattaa [Anti-spamin](./anti-spam.mdx#public-message) asetusta ”**Julkinen rangaistusviesti**”, ja Premiumilla sen voi poistaa käytöstä.
:::

## 🗂️ Kuvaluettelo <span className="badge-premium">Premium</span> {#catalog}

Globaalin ”Crypto Scam” -luettelon lisäksi, jota ylläpidämme itse ja jota sovelletaan kaikilla palvelimilla, [Premium](/fi/premium)-palvelimet voivat estää **omia kuviaan** sisällöstä riippumatta: väärennettyjen Nitro-tarjousten kuvakaappauksia, yhteisöösi kohdistuvan huijauksen kuvia, palvelimellasi kiellettyjä kuvia…

**Rajat:** 2 listaa palvelinta kohti, 10 kuvaa kerrallaan.

### Listan luonti {#lists}

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa ”**Suojaus**”-välilehti.
3. Napsauta ”**Automod**”-kohdan vieressä olevaa ”**Määritä**”-painiketta.
4. Napsauta ”**Kuvat**”-kohdan vieressä olevaa ”**Määritä**”-painiketta.
5. Napsauta kohdassa ”**Kuvaluettelo**” ”**Luo lista**” ja anna sille nimi.
6. Valitse listan ”**Tarkistuskanava**”.
7. Napsauta ”**Lisää kuvia**” ja lähetä enintään 10 kuvaa. Tulos kertoo lisätyt kuvat, liitetyt muunnelmat, ohitetut kaksoiskappaleet ja hylätyt kuvat.

Listan kuvat poistetaan heti, kun ne ilmestyvät uudelleen palvelimellesi, ja niiden kirjoittaja saa edellä valitun rangaistuksen tai listan oman rangaistuksen, jos olet antanut sellaisen (katso alla). Rangaistuksen syy nimeää listan (Kuva listalta ”_nimi_”). Ilman rangaistusta poisto kirjataan moderointilokeihisi kanavan ja listan kanssa.

### Listan rangaistus {#list-sanction}

Jokaisella listalla on oma näkymänsä. Napsauta listan vieressä ”**Määritä**”, valitse sitten ”**Tämän listan rangaistus**” ja tarvittaessa sen kesto. ”**Kuten suodatin**” (oletus) säilyttää Kuvat-suodattimen rangaistuksen.

### Listan poisto {#delete-list}

Listan näkymässä ”**Poista lista**” poistaa sen vahvistuksen jälkeen: sen vertailukuvia ei enää tunnisteta, ja sen oma rangaistus katoaa. Jo annetut rangaistukset säilyvät. Tämä on pysyvää. Premiumilla luotu lista voidaan poistaa myös tilauksen päätyttyä.

### Tarkistuskanava {#review}

Kun kuva muistuttaa listasi kuvaa ilman varmaa vastaavuutta, ilmoitamme siitä listan **tarkistuskanavalla** (”Tarkistus vaaditaan: lista …”) kahden painikkeen kera:
- ”**Vahvista, kielletty**”: kuva liitetään luetteloon, viesti poistetaan ja sen kirjoittaja saa rangaistuksen;
- ”**Hylkää, harmiton**”: tämä kuva ei enää laukaise tarkistusta.

Ratkaiseminen vaatii oikeuden `Hallinnoi palvelinta`. Ilman tarkistuskanavaa epävarmat vastaavuudet jäävät hiljaisiksi.

## 📊 Läpinäkyvyys {#reports}

Jokainen ScamLensin estämä huijaus:

- näkyy palvelimesi [Läpinäkyvyyden yhteenvedoissa](./transparency.md#recaps) (”X huijausta estetty ScamLensillä”);
- lasketaan [HoneyPotin](./honeypot.md) merkittyjen tilien laskuriin;
- vahvistaa **kaikkien RaidProtectia käyttävien palvelinten** suojaa.

### Kuukausiraporttimme {#recaps}

Julkaisemme joka kuukausi **[Uhkasään](/blog/tags/threats)**, julkisen katsauksen ScamLensin toimintaan. Luvut ovat kumulatiivisia [lanseerauksesta 14. helmikuuta 2026](/blog/scamlens-early-activation) alkaen ja koskevat kaikkia RaidProtectin suojaamia palvelimia:

| Raportti | Poistetut huijauskuvat | Tunnistetut kaapatut tilit |
|---|---|---|
| [1 kuukauden katsaus](/blog/scamlens-1-month-recap) *(maaliskuu 2026)* | 260 000 | 15 000 |
| [Huhtikuu 2026](/blog/threat-weather-april-2026) | 1 400 000 | 40 000 |
| [Toukokuu 2026](/blog/threat-weather-may-2026) | 2 300 000 | 80 000 |
| [Kesäkuu 2026](/blog/threat-weather-june-2026) | 4 000 000 | 160 000 |

## Usein kysytyt kysymykset {#faq}

### Pitääkö ScamLens määrittää?

Ei. ScamLens on käytössä oletuksena heti, kun RaidProtect saapuu palvelimellesi. Olet suojattu välittömästi ilman mitään asetuksia.

### Estääkö ScamLens muutakin kuin kuvia?

Ei, ScamLens käsittelee vain kuvia. Oletuksena se estää tunnetut huijauskuvat. Premium-palvelimet voivat lisätä siihen myös omia kuviaan kuvaluettelon avulla. Muunlaista spämmiä hallitsevat [Anti-spam](./anti-spam.mdx) ja [HoneyPot](./honeypot.md).

### Minkä rangaistuksen huijauskuva saa?

Oletuksena ScamLens käyttää [HoneyPotisi](./honeypot.md#sanction) rangaistusta ja kestoa tai yhden päivän aikakatkaisua, jos HoneyPot ei ole käytössä. Voit valita toisen rangaistuksen ja keston kohdassa /settings, Suojaus-välilehti, Automod-moduuli, Kuvasuodatin-näkymä.

### Miten ScamLensin saa pois käytöstä?

Napsauta kohdassa /settings, Suojaus-välilehdellä, Automodin vieressä ”Määritä”, sitten Kuvien vieressä, ja käytä Kuvasuodatin-näkymän oikeassa yläkulmassa olevaa kytkintä.
