---
title: "Discordin huijauksentorjunta: estä huijauskuvat"
heading: "Estä huijauskuvat ScamLensillä"
sidebar_label: Huijauskuvat
description: "ScamLens, RaidProtectin huijauksentorjunta, poistaa huijauskuvat Discord-palvelimeltasi ja rankaisee kaapattuja tilejä. Oletuksena käytössä."
keywords: ["huijaus", "scam", "väärennetty kuva", "feikki giveaway", "MrBeast", "krypto", "kasino", "phishing", "kuvakaappaus"]
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Discord-palvelimesi jäsen julkaisee yhtäkkiä väärän lahjajaon tai kasinomainoksen: usein [kaapattu tili](/learn/token-grabber) levittää huijausta. **ScamLens**, RaidProtectin huijauksentorjunta, analysoi julkaistut kuvat, poistaa tunnetut **huijauskuvat** ja rankaisee tiliä, joka ne lähetti.

<AntiScamMockup />

<InBrief>

- <BotIcon name="ScamLens" />**Mihin sitä käytetään:** poistamaan [huijauskuvat](/learn/discord-scams) (kryptohuijaukset, väärät lahjajaot, väärät kasinomainokset), ennen kuin jäsen jää ansaan.
- <BotIcon name="Time" />**Oletuksena:** käytössä heti, kun RaidProtect saapuu palvelimellesi, ilman asetuksia.
- <BotIcon name="Settings" />**Mistä sen asetukset löytyvät:** <SettingsPath to={['Suojaus', 'Automod', 'Kuvat']} />

</InBrief>

## <BotIcon name="ScamLens" />Miten se toimii? {#working}

ScamLens vertaa jokaista julkaistua kuvaa tunnettuihin huijauksiin. Viestiä muokaten lisätyt kuvat analysoidaan kuten uuden viestin kuvat.

Jatko riippuu tuloksesta:

| Tulos | Viesti | Kirjoittaja |
|---|---|---|
| **Varma osuma** | Poistetaan heti | Rangaistaan. Rangaistuslokissa kerrotaan, mikä kanava oli kyseessä. |
| **Epävarma osuma** | Poistetaan varmuuden vuoksi | Ei välitöntä rangaistusta: [tiimisi ratkaisee](#incident). |
| **Huijaus vahvistettu myöhemmin** | Poistetaan siinä vaiheessa | Ei automaattista rangaistusta: [tiimisi ratkaisee](#confirmed-later). |

Rangaistuksen syy on ”Huijaus (kryptokuvat) havaittu”. <PremiumTag />-palvelimella rangaistu jäsen saa myös yksityisviestin.

Viestien tekstiä ei käytetä huijauksen tunnistamiseen. Sitä käytetään vain muokatun huijausviestin kopioiden löytämiseen: sama teksti, jonka sama kirjoittaja on julkaissut muilla kanavilla, poistetaan sen mukana.

ScamLens käsittelee vain **kuvia**. Muunlaista spämmiä hallitsevat [Anti-spam](./anti-spam.mdx) ja [HoneyPot](./honeypot.md).

### Epävarma osuma {#incident}

Saman jäsenen varmuuden vuoksi poistetut viestit muodostavat **tapauksen**, joka kuvataan yhdessä moderointilokissa. Se lähtee minuutin kuluttua ensimmäisestä viestistä, ellei jäsentä ole sillä välin rangaistu. Se täydentyy sitten jokaisella uudella viestillä: kosketetut kanavat ja spoilerilla piilotetut kuvat.

Lokin painikkeet ”**Rankaise**” ja ”**Ohita**” antavat tiimisi ratkaista asian oikeudella `Aseta jäsenille aikakatkaisu`. Jos ScamLens vahvistaa huijauksen 15 minuutin kuluessa viimeisestä viestistä, rangaistus annetaan itsestään ja merkitään lokiin.

### Huijaus vahvistettu myöhemmin {#confirmed-later}

RaidProtect poistaa viestin mutta ei rankaise itse. Moderointilokeissasi oleva kortti kertoo suunnitellun rangaistuksen, ja siinä on painikkeet ”**Rankaise**” ja ”**Ohita**”. Ratkaisemiseen tarvitaan oikeus `Aseta jäsenille aikakatkaisu`. Kun lähettämisestä on kulunut yli 24 tuntia, korttia ei lähetetä.

## <BotIcon name="Settings" />ScamLensin määrittäminen {#config}

ScamLens on yksi [Automodin](./automod.md) suodattimista. Sitä säädetään ”**Kuvasuodatin**”-näkymässä.

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa ”**Suojaus**”-välilehti.
3. Napsauta ”**Automod**”-kohdan vieressä olevaa ”**Määritä**”-painiketta.
4. Napsauta ”**Kuvat**”-kohdan vieressä olevaa ”**Määritä**”-painiketta.

<Settings start="imageFilter" />

### ScamLensin käyttöönotto tai käytöstä poisto {#toggle}

Napsauta ”**Kuvasuodatin**”-näkymässä oikeassa yläkulmassa ”**Poista käytöstä**” (tai ”**Ota käyttöön**”). Jokainen muutos kirjataan lokeihisi.

### Rangaistuksen ja sen keston valinta {#sanction}

| Valitsin | Mahdolliset valinnat | ”**Oletus**” |
|---|---|---|
| ”**Käytettävä rangaistus**” | Porttikielto, Softban, Jail, Poisto, Aikakatkaisu tai Varoitus | [HoneyPotisi](./honeypot.md#sanction) rangaistus, jos se on käytössä, muuten aikakatkaisu |
| ”**Rangaistuksen kesto**” | 5 minuuttia, 1 tunti, 1 päivä tai ”**Mukautettu arvo**” (esimerkiksi `30m`, `2h`, `7d`) | HoneyPotisi kesto, jos se on käytössä, muuten **1 päivä** |

Tässä valittu kesto on ScamLensin oma, riippumaton Anti-spamista ja HoneyPotista. Se koskee myös myöhemmin tulleita rangaistuksia.

- **Jail** ilman määritettyä roolia muuttuu **aikakatkaisuksi**.
- Jos palvelimellasi on [Mute-rooli](./sanctions.mdx#mute), [Mute-kynnystäsi](./sanctions.mdx#mute-threshold) pidempi aikakatkaisu toteutetaan sillä.
- Rangaistuksesta kertova julkinen viesti noudattaa [Anti-spamin](./anti-spam.mdx#public-message) asetusta ”**Julkinen rangaistusviesti**”, ja sen voi poistaa käytöstä <PremiumTag />-palvelimilla.

## <BotIcon name="Custom" />Kuvaluettelo <span className="badge-premium">Premium</span> {#catalog}

Yleinen ”Crypto Scam” -luettelo, jota ylläpidämme itse, on käytössä kaikilla palvelimilla.

<PremiumCard only compact>

Tämän luettelon lisäksi voit estää **omia kuviasi**, sisällöstä riippumatta: väärän Nitron kuvakaappaukset, yhteisöäsi kohdistuvan huijauksen kuvat, palvelimellasi kielletyt kuvat…

**Rajat:** 2 listaa palvelinta kohti, 10 kuvaa per lähetys.

</PremiumCard>

### Listan luonti {#lists}

<SettingsPath to={['Suojaus', 'Automod', 'Kuvat', "Kuvaluettelo"]} />

1. Napsauta ”**Luo lista**” ja anna sille nimi.
2. Valitse listan ”**Tarkistuskanava**”.
3. Napsauta ”**Lisää kuvia**” ja lähetä enintään 10 kuvaa. Tulos kertoo lisätyt kuvat, liitetyt muunnelmat, ohitetut kaksoiskappaleet ja hylätyt kuvat.

Listan kuvat poistetaan heti, kun ne ilmestyvät uudelleen palvelimellesi, ja niiden kirjoittaja saa [suodattimen rangaistuksen](#sanction) tai [listan oman rangaistuksen](#list-sanction), jos olet antanut sellaisen. Rangaistuksen syy nimeää listan (”Listan ”_nimi_” kuva”). Ilman rangaistusta poisto kirjataan moderointilokeihisi kanavan ja listan kera.

### Listan rangaistus {#list-sanction}

Jokaisella listalla on oma näkymänsä. Napsauta listan vieressä ”**Määritä**”, valitse sitten ”**Tämän listan rangaistus**” ja tarvittaessa sen kesto. ”**Kuten suodatin**” (oletus) säilyttää Kuvat-suodattimen rangaistuksen.

### Listan poisto {#delete-list}

Listan näkymässä ”**Poista lista**” poistaa listan vahvistuksen jälkeen. Se on lopullista: sen vertailukuvia ei enää tunnisteta ja sen oma rangaistus katoaa. Jo annetut rangaistukset säilyvät. Premiumilla luodun listan voi poistaa, vaikka tilaus olisi päättynyt.

### Tarkistuskanava {#review}

Kun kuva muistuttaa listasi kuvaa ilman varmaa vastaavuutta, ilmoitamme siitä listan **tarkistuskanavalla** (”Tarkistus vaaditaan: lista …”) kahden painikkeen kera:

- ”**Vahvista, kielletty**”: kuva liitetään luetteloon, viesti poistetaan ja sen kirjoittajaa rangaistaan.
- ”**Hylkää, harmiton**”: tämä kuva ei enää laukaise tarkistusta.

Ratkaisemiseen tarvitaan oikeus `Hallinnoi palvelinta`. Ilman tarkistuskanavaa et saa tietoa epävarmoista osumista.

## <BotIcon name="Activity" />Läpinäkyvyys {#reports}

Jokainen ScamLensin estämä huijaus:

- näkyy palvelimesi [Läpinäkyvyyden yhteenvedoissa](./transparency.md#recaps) (”X ScamLensin estämää huijausta”);
- lasketaan [HoneyPotin](./honeypot.md) ilmoitettujen tilien laskuriin;
- vahvistaa **kaikkien RaidProtectia käyttävien palvelinten** suojaa.

### Kuukausiraporttimme {#recaps}

Julkaisemme joka kuukausi **[Uhkasään](/blog/tags/threats)**, julkisen katsauksen ScamLensin toiminnasta. Luvut ovat kertyneet [käynnistyksestä 14. helmikuuta 2026](/blog/scamlens-early-activation) alkaen kaikilta RaidProtectin suojaamilta palvelimilta:

| Raportti | Poistetut huijauskuvat | Tunnistetut kaapatut tilit |
|---|---|---|
| [1 kuukauden katsaus](/blog/scamlens-1-month-recap) *(maaliskuu 2026)* | 260 000 | 15 000 |
| [Huhtikuu 2026](/blog/threat-weather-april-2026) | 1 400 000 | 40 000 |
| [Toukokuu 2026](/blog/threat-weather-may-2026) | 2 300 000 | 80 000 |
| [Kesäkuu 2026](/blog/threat-weather-june-2026) | 4 000 000 | 160 000 |

## Usein kysytyt kysymykset {#faq}

### Miten estän huijauskuvat Discordissa?

Lisää RaidProtect palvelimellesi: ScamLens on käytössä heti sen saavuttua. Se poistaa tunnetut huijauskuvat ja rankaisee tiliä, joka niitä julkaisee, ilman asetuksia.

### Miksi palvelimeni jäsen julkaisee kasino- tai kryptokuvia?

Hänen tilinsä on usein [kaapattu](/learn/token-grabber): joku muu käyttää sitä huijauksen levittämiseen. ScamLens poistaa nämä kuvat ja [rankaisee tiliä](#sanction).

### Onko ScamLens ilmainen?

Kyllä. Tunnettujen huijauskuvien tunnistus, poisto ja rangaistus ovat ilmaisia ja käytössä oletuksena. Vain [kuvaluettelo](#catalog), jolla estetään omia kuviasi, on varattu [Premium](/premium)-palvelimille.

### Miten estän tietyn kuvan Discord-palvelimellani?

[Premiumilla](/premium) luo [kuvalista](#lists) ja lisää kuva siihen. Se poistetaan heti, kun se ilmestyy uudelleen palvelimellesi, ja sen kirjoittaja saa valitsemasi rangaistuksen.

### Pitääkö ScamLens määrittää?

Ei. ScamLens on käytössä oletuksena heti, kun RaidProtect saapuu palvelimellesi. Olet suojattu välittömästi ilman mitään asetuksia.

### Estääkö ScamLens muutakin kuin kuvia?

Ei, ScamLens käsittelee vain kuvia. Oletuksena se estää tunnetut huijauskuvat. Premium-palvelimet voivat lisätä siihen myös omia kuviaan kuvaluettelon avulla. Muunlaista spämmiä hallitsevat [Anti-spam](./anti-spam.mdx) ja [HoneyPot](./honeypot.md).

### Mikä rangaistus huijauskuvasta annetaan?

Oletuksena ScamLens antaa [HoneyPotisi](./honeypot.md#sanction) rangaistuksen ja keston tai yhden päivän aikakatkaisun, jos HoneyPot ei ole käytössä. Voit valita toisen rangaistuksen ja keston `/settings`-komennossa, Suojaus-välilehdellä, Automod-moduulissa, Kuvasuodatin-näkymässä.

### Miten poistan ScamLensin käytöstä?

Avaa `/settings`, Suojaus-välilehti, napsauta ”**Määritä**” Automodin vieressä ja sitten Kuvien vieressä, ja käytä Kuvasuodatin-näkymän oikean yläkulman kytkintä.
