---
title: Captcha (vahvistus)
description: "RaidProtectin captcha estää selfbotit ja raidit: jokaisen uuden jäsenen on todistettava olevansa ihminen ennen kuin hän pääsee Discord-palvelimellesi."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

<CaptchaMockup />

RaidProtectin **captcha** pyytää jokaista uutta jäsentä ratkaisemaan pienen pulman ennen kuin hän pääsee Discord-palvelimellesi. Näin se estää [selfbotit](/fi/learn/self-bot) ja [raidit](/fi/learn/discord-raid) suodattamalla pois tilit, jotka eivät ole ihmisiä.

Se on yksi RaidProtectin suosituimmista ominaisuuksista, ja se on täysin valinnainen. Sinä päätät, milloin se otetaan käyttöön: jokaisella saapumisella, vain raidin aikana tai myös epäilyttäville tileille.

:::tip Miksi captcha?
Raidi perustuu lähes aina kertakäyttötileihin, jotka on luotu sarjatuotantona ja jotka liittyvät kaikki muutamassa sekunnissa. Ihminen ratkaisee pienen pulman vaivatta, mutta skripti ei onnistu siinä tai paljastuu. Captcha pysäyttää nämä tilit **ennen** kuin ne ehtivät kirjoittaa yhtäkään viestiä.
:::

## ❓ Captchan toiminta {#working}

Captcha perustuu rooliin **@Vahvistamaton** ja kanavaan **#vahvistus**. Kun käyttäjä liittyy palvelimellesi:
- **Odotustila:** annamme hänelle roolin **@Vahvistamaton**, joka rajoittaa pääsyn pelkkään **#vahvistus**-kanavaan. Hänet mainitaan siellä, ja maininta poistetaan sitten: näin kanava pysyy hänen löydettävissään.
- **Tehtävä:** kanavalla hän napsauttaa ”**Vahvista**”-painiketta viestissä ”**Vahvistusjärjestelmä**” ja ratkaisee pulman [RaidProtect-Activityssä](#activity) poistumatta Discordista. Jos olet valinnut [näppäimistön Discordissa](#keypad), hän kirjoittaa sen sijaan kuvassa näkyvän koodin.
- **Onnistuminen:** rooli **@Vahvistamaton** poistetaan, ja jäsen pääsee palvelimelle. Hänen [automaattiset roolinsa](./onboarding.md#autorole) ja [tervetuloviestinsä](./onboarding.md#welcome-message) lähtevät tässä vaiheessa.
- **Epäonnistuminen:** kun yritykset loppuvat, hänet poistetaan palvelimelta, asetetaan jailiin tai estetään muutamaksi minuutiksi ennen uutta yritystä asetuksesi mukaan. Jokainen loppuun käytetty yrityskierros kirjataan jäsenelle, vaikka hän lähtisi palvelimelta (myös epäonnistuneen yrityksen jälkeen): [toinen epäonnistuminen alle 24 tunnin sisällä](#lock) lukitsee captchan 24 tunniksi.
- **Lokit:** jokainen saapuminen kirjataan lokikanavalle tilin luontipäivän kanssa, samoin onnistumiset, epäonnistumiset ja umpeutuneet määräajat. Onnistumisen lokissa näkyvät suoritettu tehtävä (”**Activityn pulma**”, ”**Näppäimistö Discordissa**” tai ”**Syötetty koodi**”) ja siihen kulunut aika.
- **Diagnostiikka:** RaidProtect havaitsee itse oikeuksien ja kanavan näkyvyyden ongelmat Discordin [perehdytyksessä](../guides/onboarding.md) sekä roolin **@Vahvistamaton** vuodot ja ehdottaa niiden korjaamista.

Viesti ”**Vahvistusjärjestelmä**” pysyy paikallaan kaikille saapuville: yksi ja sama viesti, eikä kukaan voi kirjoittaa kanavalle **#vahvistus**. Sen ”**Translate**”-painike kääntää viestin jäsenen kielelle. Jos viesti poistetaan, RaidProtect lähettää sen itse uudelleen seuraavalla saapumisella, Captcha-näyttöä avattaessa tai komennolla `/display`.

:::info
**Ei poistoa palvelimelta oletuksena.** Uusi captcha ei poista palvelimelta jäseniä, jotka eivät ratkaise sitä: he jäävät palvelimelle ilman pääsyä, kunnes heidät on vahvistettu. Voit asettaa [ajan ennen poistoa](#timeout).
:::
:::warning
**Oikeuksien hallinta:** RaidProtect määrittää roolin **@Vahvistamaton** oikeudet automaattisesti. Voit nimetä roolin ja kanavan uudelleen, mutta älä poista niitä. RaidProtect tarvitsee oikeudet `KICK_MEMBERS` ja `MANAGE_ROLES`, ja sen on oltava roolin **@Vahvistamaton** yläpuolella.
:::

### Pulma Activityssä {#activity}

”**Vahvista**”-painike avaa **RaidProtect-Activityn**: jäsen ratkaisee pienen pulman suoraan Discordissa, tietokoneella tai mobiilissa, palvelimesi väreillä ja [perehdytyksesi](../guides/onboarding.md) kanavalinkeillä. [Premium](/fi/premium)-palvelimella, jolla on kuvake, se näytetään RaidProtect-logon sijaan. Vahvistuksen jälkeen hän näkee siellä [tervetulokorttinsa](./onboarding.md#welcome-message).

Activity arpoo yhden kahdesta tehtävästään niiden joukosta, jotka on valittu kohdassa [Vaikeus](#difficulty):

- **Vedä pala:** jäsen vetää logon (tai palvelimesi kuvakkeen) paikalleen.
- **Yhdistä pisteet:** jäsen piirtää viivan, joka yhdistää pisteet järjestyksessä (esimerkiksi 1:stä 4:ään) nostamatta sormea.

Raidin aikana tai jäsenelle, joka on juuri epäonnistunut, Activity voi tarjota vaativamman tehtävän. Jokainen tehtävä tarkistaa myös jäsenen eleen: liian täydellinen, toistettu tai skriptillä tuotettu piirto havaitaan, vaikka pala päätyisi oikeaan paikkaan.

<details>
<summary>Kaikki tapaukset: pulma epäonnistui, robotti, tiimin tarkistus, suostumus hylätty</summary>

- **Pulma epäonnistui:** jokainen epäonnistuminen kuluttaa yhden yrityksen, ja suunniteltu rangaistus langetetaan, kun yritykset loppuvat. Activity ilmoittaa ensin lopputuloksen jäsenelle, ja sitten rangaistus toteutetaan.
- **Onnistuminen:** jäsen vahvistetaan, kun hän poistuu onnistumisnäytöltä. Jos hän napsauttaa ”**Vahvista**” sillä välin, hänen vahvistuksensa tulee voimaan heti Activityn uudelleenkäynnistyksen sijaan.
- **Robotti:** automaatin ratkaisema captcha rangaistaan heti, kuten yritysten loppuessa: poisto palvelimelta, jail tai esto asetuksesi mukaan.
- **Tiimisi tarkistus:** epäselvässä tapauksessa jäsen pysyy estettynä sisäänkäynnillä ilman kulumassa olevaa määräaikaa, ja tiimisi saa automaattisen captcha-raportin. Se saapuu [ilmoitusten](./reports.md) kanavalle, muuten [captchan lokeihin](#logs), muuten palvelimen lokeihin. Kun raportti on otettu käsiteltäväksi, se tarjoaa vaihtoehdot ”**Päästä sisään**”, ”**Linkitä toiseen jäseneen**” ([Identity Updaten](#activity-alts) kanssa) ja ”**Hylkää**”, joka toteuttaa captchan epäonnistumistoimesi (poisto palvelimelta, jail tai esto): rangaistusvalikkoa ei näytetä.
- **Jail yritysten loppuessa:** tällä jailillä ei ole kestoa, ja se avaa myös tarkistusraportin. ”**Päästä sisään**” poistaa jailin ja vahvistaa jäsenen. Muussa tapauksessa rankaise häntä.
- **Suostumus hylätty:** jos [suostumusvaihe](#consent) näytetään ja jäsen kieltäytyy laitteensa tarkistamisesta, hän saa epäonnistumistoimen kuten yritysten loppuessa (poisto palvelimelta, jail tai esto).
- **Tietojen poisto:** jäsen voi pyytää vahvistustietojensa poistamista osoitteesta [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Hän suorittaa tällöin captchan uudelleen, ja hänen rangaistuksensa säilyvät.

</details>

### Jos Activity ei aukea {#fallback}

Joillakin laitteilla Activity ei käynnisty. Muutaman sekunnin kuluttua jäsen saa tällöin ”**Vahvista selaimessa**”-painikkeen: sama vahvistus avautuu hänen selaimessaan, jossa hän kirjautuu sisään Discordilla. Linkki kulkee Discordin välityspalvelimen kautta, joten RaidProtect ei näe siinäkään hänen IP-osoitettaan. Jos sivukaan ei aukea, uusi napsautus ”**Vahvista**”-painikkeesta lähettää saman linkin uudelleen.

### Näppäimistö Discordissa {#keypad}

Jotkut jäsenet epäröivät avata Activityn, koska luulevat sitä huijaukseksi. Voit tarjota heille sen sijaan captchan, joka pysyy kokonaan Discordissa: valitse ”**Tila**”-valitsimesta ”**Näppäimistö Discordissa (ei suositeltu)**”.

- ”**Vahvista**”-painike lähettää jäsenelle vain hänelle näkyvänä viestinä kuvan, jossa on 5 merkin koodi (numeroita ja kirjaimia A–F), sekä 16 näppäimen näppäimistön, joka sekoitetaan jokaisella captchalla. ”**Pyyhi**” aloittaa syötön alusta.
- Koodi arvioidaan, kun se on kokonainen. Väärä koodi maksaa yhden yrityksen, ja siihen sovelletaan samoja [yrityksiä ja samaa epäonnistumistoimea](#difficulty) kuin pulmaan.
- Onnistuessaan jäsen näkee, kuinka pian hän pääsee palvelimelle (noin viidentoista sekunnin kuluttua), ja voi napsauttaa ”**Vastaanota rangaistusilmoitukset**” lisätäkseen RaidProtectin tililleen: hän saa tiedon rangaistuksesta, vaikka olisi jo poistunut palvelimelta.
- Viesti ”**Vahvistusjärjestelmä**” pysyy samana, ja [tiimin testi](#test-mode) tarjoaa näppäimistön: vain tulos näytetään, mitään ei toteuteta.

:::warning Miksi ei suositeltu?
Näppäimistö ei tunnista kaksoistilejä, ja robotti ratkaisee sen helpommin kuin Activityn. Captcha-näyttö muistuttaa tästä tilan alla. Pidä Activity, ellei jäsenesi todella kieltäydy siitä.
:::

Siirtyminen Activitystä näppäimistöön tai päinvastoin pitää captcha-viestin paikallaan. [Activityn suostumus](#consent) ei koske näppäimistöä: sen valitsin katoaa näytöltä.

### Yksityisyys: ei IP-osoitetta {#privacy}

RaidProtect ei kerää captchan läpäisevien jäsenten IP-osoitetta, ja Activity näyttää tämän itse jäsenelle.

- **Laitteen tarkistus:** automaattien ja kaksoistilien havaitsemiseksi Activity tarkistaa jäsenen laitteen. Keräämämme tiedot auttavat tunnistamaan jo nähdyn laitteen, eivät selvittämään, kuka sitä käyttää. Vaihe, joka kertoo asiasta jäsenelle ja pyytää hänen suostumustaan, määritetään [suostumuksella](#consent).

<details>
<summary>Mitä RaidProtect kerää ja mitä ei</summary>

- **Discordissa, ilman ulkoista sivustoa:** Activity avautuu Discordissa, ja sen tietoliikenne kulkee Discordin välityspalvelimen kautta, joka ei välitä meille jäsenen IP-osoitetta. Emme näe sitä koskaan, joten emme voi säilyttää tai vertailla sitä. Tämä pätee myös [selaimessa tehtävään vahvistukseen](#fallback). Itse botti ei myöskään saa sitä: Discord ei anna sitä yhdellekään botille.
- **Tiimisi näkee vain tuloksen:** onnistumisen, epäonnistumisen, tarkistuksen tai kaksoistililinkin, ei koskaan laitteen ominaisuuksia.

</details>

Jäsen voi pyytää vahvistustietojensa poistamista osoitteesta [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Lue artikkelimme [captchasta ja vahvistuksesta Discordissa](/fi/learn/captcha-discord), niin ymmärrät jäsenten vahvistamisen eri tavat.

### Captchan havaitsemat kaksoistilit <span className="badge-experiment">Kokeilu</span> {#activity-alts}

[Identity Updaten](./alt-accounts.md) avulla Activity havaitsee myös saapujat, joita todennäköisesti pitää yllä sama henkilö kuin palvelimesi jäsentä:

<details>
<summary>Varma linkki, todennäköinen linkki, toteuttamaton linkki: mitä kussakin tapauksessa tapahtuu</summary>

- **Varma linkki:** tilit linkitetään automaattisesti komennossa [`/alt`](./alt-accounts.md#alt). Captchan lokit ilmoittavat siitä, ja tilin ”...”-valikossa ovat ”**Poista linkitys**” ja ”**Pidä linkitettynä**”. Jos ryhmä saa rangaistuksen tai jos [Yksi tili per henkilö](./alt-accounts.md#single-account) pidättää toissijaiset tilit, saapuja saa ryhmän rangaistuksen tai joutuu karanteeniin.
- **Todennäköinen linkki:** jos [Yksi tili per henkilö](./alt-accounts.md#single-account) on käytössä, jäsen siirtyy tarkistettavaksi. ”**Linkitä toiseen jäseneen**” linkittää heidät komentoon `/alt` ja päästää jäsenen sisään. Jos tiliä ei ole havaittu, ikkuna pyytää sinua valitsemaan jäsenen (”**Palvelimella jo oleva tili**”). Muussa tapauksessa jäsen pääsee sisään, ja tiimisi saa [kaksoistilihälytyksen](./alt-accounts.md#alerts): jokaisella todennäköisellä tilillä on siinä oma rivinsä, ja sen ”...”-valikossa ovat ”**Linkitä**” ja ”**Pidä linkittämättömänä**”. Valinta ratkaisee rivin ja nimeää ratkaisijan. Hälytys on käsitelty, kun kaikki sen rivit on käsitelty.
- **Varmaa linkkiä ei toteutettu:** mitään ei linkitetä automaattisesti, jos ryhmän tili kuuluu palvelimen tiimiin, jos saapuja on linkitetty useisiin `/alt`-ryhmiin tai jos kummallakin tilillä on jo oma ryhmänsä (kahta ryhmää ei koskaan yhdistetä automaattisesti). Linkki ehdotetaan tällöin sinulle samalla tavalla.

</details>

Sinulle näytetään vain oman palvelimesi tilit: muista palvelimista ei kerrota mitään. Luottamus, jonka jälkeen tiimi saa hälytyksen, ja luottamus, jonka jälkeen captcha linkittää itse, säädetään [kaksoistilihälytyksissä](./alt-accounts.md#alerts).

<ExperimentCard title="Identity Update">

Kaksoistilien havaitseminen kuuluu **Identity Updateen**, joka on kokeiluvaiheessa: se ei ole vielä käytettävissä kaikilla palvelimilla.

</ExperimentCard>

## 🚪 Captchan määrittäminen {#config}

Captchan käyttöönotto on helppoa ja nopeaa.

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa ”**Saapuvat**”-välilehti.
3. Napsauta ”**Määritä**” ”**Captcha**”-rivin vieressä.
4. Valitse kanava, jolla captchat suoritetaan, tai käytä painiketta ”**Luo minulle yksi**”.
5. Napsauta ”**Ota käyttöön**”. Rooli **@Vahvistamaton** luodaan, ja sen oikeudet asetetaan kaikille kanaville.

Captcha käynnistyy laukaisulla **Aina**, 3 yrityksellä, 30 sekunnin ratkaisuajalla ja ilman aikaa ennen poistoa. Säädät sen jälkeen jokaista asetusta Captcha-näytöllä, ja seuraavat osiot noudattavat sen järjestystä ylhäältä alas.

<Settings start="captcha" />

### Tila {#display-mode}

”**Tila**”-valitsin kytkee captchan päälle tai pois:

| Valinta | Vaikutus |
|---|---|
| ”**Käytössä**” | Viesti ”**Vahvistusjärjestelmä**” lähetetään kanavalle, ja saapuvat suorittavat captchan sen [laukaisun](#trigger) mukaan. |
| ”**Näppäimistö Discordissa (ei suositeltu)**” | Kuten ”**Käytössä**”, mutta tehtävä on koodi, joka kirjoitetaan [näppäimistöllä Discordissa](#keypad), ilman Activityä. |
| ”**Pois käytöstä**” | Ei enää vahvistusta: saapuvat pääsevät suoraan palvelimelle. Asetuksesi säilyvät. |
| ”**Poista**” | Poistaa asetukset ja vahvistusroolin. RaidProtect pyytää vahvistusta. |

:::tip
Jos haluat captchan olevan huomaamaton raidien ulkopuolella, aseta sen [laukaisuksi](#trigger) mieluummin **Automaattinen** kuin poista se käytöstä.
:::

### Laukaisu {#trigger}

”**Laukaisu**”-valitsin määrittää, milloin saapuvat suorittavat captchan:

| Laukaisu | Milloin captcha tulee voimaan |
|---|---|
| **Aina**, oletus | Jokaisella saapumisella, ehdoitta. |
| **Automaattinen** | Vain raidin tai korkean DISCON-tason aikana. Muut saapuvat pääsevät suoraan sisään. |
| **Älykäs** | Kuten Automaattinen, ja lisäksi epäilyttäviltä vaikuttavat tilit. |

Laukaisulla **Automaattinen** captcha otetaan raidin aikana käyttöön vain, jos [Auto RaidModen](./raid-mode.md#action) asetuksena on ”**Ohjaa captchaan**” tai ”**Captcha jäädytetty raidin ajaksi**”, ja [DISCON](./discon.md)-hälytyksen aikana tasosta 3 alkaen.

Laukaisu **Älykäs** arvioi jokaisen saapujan profiilin. Jäsentä, jonka tiimisi on hyväksynyt käsin, ei koskaan pidetä epäilyttävänä.

### Kanava ja rooli {#channel}

- **Vahvistuskanava:** ”**Muokkaa**”-painike vaihtaa kanavan, jolle viesti ”**Vahvistusjärjestelmä**” lähetetään. Kanavan viereen tulee hälytyskuvake, kun kanavassa on ongelma, katso [näytön hälytykset](#alerts). Samalla näytöllä valitaan myös [captchan lokien](#logs) kanava.
- **Vahvistuksessa olevien jäsenten rooli:** rooli **@Vahvistamaton**, joka luodaan käyttöönoton yhteydessä. Sitä ei voi vaihtaa näytöltä, mutta voit nimetä sen uudelleen palvelimen asetuksissa.

### Vaikeus {#difficulty}

”**Vaikeus**”-rivi tiivistää nämä asetukset. Napsauta sen vieressä ”**Muokkaa**” muuttaaksesi niitä ikkunassa.

<SettingsModal name="captchaDifficulty" />

| Asetus | Arvot | Oletus |
|---|---|---|
| ”**Yritykset**” | 1–10 yritystä | 3 yritystä |
| ”**Yritykset loppu**” | ”**Yritykset loppu: poista palvelimelta**”, ”**Yritykset loppu: Jail**” tai ”**Yritykset loppu: estä 10 min**” | Poisto palvelimelta |
| ”**Ratkaisuaika**” | Pois käytöstä, 15, 30 tai 45 sekuntia, 1, 2, 3 tai 5 minuuttia: pulman ratkaisuun jätetty aika, lasketaan ensimmäisestä tehtävästä alkaen | 30 sekuntia |
| ”**Tarjotut tehtävät**” | ”**Pulma**” (vedä pala paikalleen) ja ”**Yhdistä pisteet**”, vähintään yksi: jokainen uusi tehtävä arvotaan valittujen joukosta. Vain Activityn kanssa | Molemmat |

:::info
Valinta ”**Yritykset loppu: Jail**” asettaa jäsenen [jailiin](./sanctions.mdx#jail) poiston sijaan. Se edellyttää Jail-roolin määrittämistä ”**Moderointi**”-välilehdellä kohdassa ”**Rangaistukset**”. Valinta ”**Yritykset loppu: estä 10 min**” pitää jäsenen palvelimella: hän odottaa 10 minuuttia ja aloittaa sitten uusilla yrityksillä.
:::

:::note
Valitusta toiminnosta riippumatta toinen loppuun käytetty yrityskierros alle 24 tunnin sisällä lukitsee captchan 24 tunniksi: katso [24 tunnin lukitus](#lock).
:::

:::tip Esimerkkiasetus
Kaikille avoimella yhteisöpalvelimella pidä laukaisuna **Aina**, 3 yritystä ja 30 sekuntia sekä ”**Yritykset loppu: estä 10 min**”: oikea jäsen, joka erehtyy, yrittää pian uudelleen, kun taas skripti tuhlaa aikaansa. Suljetummalla palvelimella, jonne tullaan lähinnä kutsulla, valitse mieluummin laukaisu **Automaattinen**: captcha tulee voimaan vain raidin tai korkean DISCON-hälytyksen aikana [Auto RaidModen](./raid-mode.md#action) mukaan.
:::

### Muistutus vahvistamattomille <span className="badge-premium">Premium</span> {#reminder}

Jäsen, joka ei ole ratkaissut captchaa, unohtaa sen usein. [Premiumilla](/fi/premium) RaidProtect muistuttaa häntä: valittuina päivinä se mainitsee roolin **@Vahvistamaton** captcha-kanavalla ja poistaa viestinsä sitten yhden tai kahden sekunnin kuluttua. Jokainen jäsen, joka ei ole ratkaissut captchaa, saa ilmoituksen, joka tuo hänet takaisin captchaan, eikä kanavalle jää jälkeä.

Napsauta ”**Muistutus**” rivin ”**Muistutus vahvistamattomille**” vieressä säätääksesi sitä ikkunassa:

| Asetus | Arvot |
|---|---|
| ”**Tiheys**” | ”**Joka päivä**” tai joka 2.–7. päivä |
| ”**Aikaväli palvelimen aikavyöhykkeellä**” | 3 tunnin jakso, ”**Klo 0–3**” – ”**Klo 21–0**” |
| ”**Paitsi nämä päivät**” | viikonpäivät, joina muistutusta ei lähetetä, esimerkiksi viikonloppuna |

Lähetysaika vaihtelee päivittäin aikavälin sisällä [palvelimen aikavyöhykkeen](./transparency.md#recap-schedule) mukaan. Mitään ei lähetetä, jos kenelläkään jäsenellä ei ole roolia **@Vahvistamaton**. Jos RaidProtect ei voi kirjoittaa captcha-kanavalle, ”**Muistutus vahvistamattomille**”-rivi näyttää hälytyksen ja nimeää puuttuvat oikeudet.

### 24 tunnin lukitus toisesta epäonnistumisesta {#lock}

Jokainen loppuun käytetty yrityskierros kirjataan jäsenelle, vaikka hän lähtisi palvelimelta sen jälkeen; myös epäonnistuneen yrityksen jälkeen lähtevä jäsen lasketaan. **Toinen epäonnistuminen alle 24 tunnin sisällä** lukitsee captchan 24 tunniksi: jäsen ei voi yrittää uudelleen, vaikka poistuisi palvelimelta ja palaisi.

- Toiminnolla ”**Esto**” esto pidennetään lukituksen loppuun, ja epäonnistumisloki mainitsee sen.
- Onnistunut captcha poistaa lukituksen.
- Mitään ei tarvitse asettaa: lukitus koskee jokaista captchaa käyttävää palvelinta, ja vain sitä palvelinta.

### Aika ennen poistoa {#timeout}

”**Aika ennen poistoa**”-valitsin tarjoaa vaihtoehdot ”**Pois käytöstä**” (oletus), 5, 15 tai 30 minuuttia, 1 tunti tai ”**Mukautettu arvo**” 30 sekunnista 1 tuntiin, [Premiumilla](/fi/premium) jopa 24 tuntiin. Aika lasketaan jäsenen saapumisesta: jos häntä ei ole vahvistettu ajoissa, hän saa epäonnistumistoimesi (poisto palvelimelta, jail tai esto). Määräaika säilyy botin uudelleenkäynnistyksessä.

:::warning
Kun aika on pois käytöstä, vahvistamattomat tilit jäävät palvelimelle ja voivat lähettää yksityisviestejä jäsenillesi. Aseta aika tai sulje yksityisviestit [yksityisviestien lukituksella](./dm-lock.mdx). Yli 15 minuutin ajalla näyttö pyytää myös ottamaan yksityisviestien lukituksen käyttöön: koko tämän ajan vahvistamattomat tilit pysyvät palvelimella.
:::

:::tip Mikä aika kannattaa valita?
15–30 minuutin aika antaa oikealle jäsenelle mahdollisuuden palata Discordiin ja suorittaa captcha, mutta poistaa tilit, jotka eivät koskaan palaa.
:::

### Activityn suostumus {#consent}

Ennen pulmaa Activity voi näyttää vaiheen, joka kertoo jäsenelle kerätyistä tiedoista ja pyytää hänen suostumustaan. ”**Activityn suostumus**”-valitsin määrittää, kenelle se näytetään:

| Valinta | Kenelle vaihe näytetään |
|---|---|
| ”**ETA:n jäsenet**”, oletus | Euroopan talousalueen jäsenille sekä jäsenille, joiden maa on tuntematon ja joita kohdellaan ETA:n jäseninä. |
| ”**Kaikki**” | Kaikille jäsenille maasta riippumatta. |

Jäsen, joka kieltäytyy, saa epäonnistumistoimesi, kuten yritysten loppuessa.

### Lokit {#logs}

Jos palvelimesi on suosittu, captchaan liittyvät lokit voivat täyttää pääasiallisen lokikanavasi. Voit ohjata ne toiselle kanavalle napsauttamalla ”**Muokkaa**” vahvistuskanavan vieressä ja valitsemalla kanavan kohdasta ”**Captchan lokit**” sen alla. Ilman valittua kanavaa ne menevät palvelimen lokikanavalle. Löydät saman asetuksen myös ”**Työkalut**”-välilehdeltä kohdasta ”**RaidProtect-lokit**”, ”**Captcha**”-riviltä.

Captchan kanava ei voi vastaanottaa lokeja, koska vahvistamattomilla jäsenillä on sinne pääsy: RaidProtect kieltäytyy valitsemasta sitä lokikanavaksi ja kieltäytyy lokeja vastaanottavasta kanavasta captchan kanavana.

### Captcha-näytön hälytykset {#alerts}

Captcha-näyttö näyttää huomautuksia, kun jokin estää vahvistuksen toimimasta kunnolla:

<details>
<summary>Neljä mahdollista hälytystä ja niiden korjaaminen</summary>

- **Kanava ei näy saapuessa:** vahvistuskanava ei ole yhdessäkään Discordin perehdytyksen oletuskanavassa. Napsauta ”**Siirrä kategoriaan** _kategoria_” tai ”**Luo uusi kategoria**”, jotta korjaamme sen, tai seuraa [perehdytysopasta](../guides/onboarding.md).
- **Roolin @Vahvistamaton vuodot:** Discordin perehdytyksen samalla kertaa kuin **@Vahvistamaton** antamat roolit ohittavat vahvistuksen, rooli **@Vahvistamaton** sisältää oikeuksia, **@everyone**-roolilla on oikeus `ADMINISTRATOR`, tai kanavia jää vahvistuksessa olevien jäsenten (tai jailin) nähtäväksi. ”**Korjaa**”-painike sulkee kyseiset kanavat. Jos tämä on tarkoituksellista, ”**Merkitse kunnossa olevaksi**” pitää hälytyksen sammuksissa, kuten [auditoinnin](./audit.md#ignore) poikkeukset.
- **Korkea vahvistustaso:** tämä Discordin taso saa odottamaan 10 minuuttia ennen kirjoittamista. Captcha suodattaa sisäänpääsyn jo valmiiksi: captchan kanssa suositeltu taso on **Keskitaso**.
- **Puuttuvat oikeudet:** RaidProtect tarvitsee oikeudet `KICK_MEMBERS` ja `MANAGE_ROLES`.

</details>

Kun ongelma on korjattu, napsauta ”**Päivitä**”.

### Captchan testaaminen {#test-mode}

Mitään ei tarvitse ottaa käyttöön: jo vahvistettu tiimisi jäsen (omistaja tai jäsen, jolla on oikeus **Ylläpitäjä** tai **Hallinnoi palvelinta**) voi aina napsauttaa ”**Vahvista**” tehdäkseen captchan uudelleen. Yritykset ja ratkaisuaika koskevat häntä kuten saapujaa. Mitään ei toteuteta: captchan loki (”**Tiimin testi**”) kertoo, mitä olisi tehty.

”**Testaa captcha**”-painike Captcha-näytön yläreunassa avaa myös Activityn samalla tavalla (sama vaadittu oikeus), myös ennen vahvistuskanavan valitsemista.

## ✨ Lisäominaisuudet {#additional-features}

### Automaattinen rooli {#autorole}

Automaattista roolia ei enää säädetä captchassa: se on siirretty ”**Saapuvat**”-välilehden [Automaattisiin rooleihin](./onboarding.md#autorole), jotka hyväksyvät useita rooleja. Aiempi asetuksesi on siirretty sinne automaattisesti. Kun captcha on käytössä, nämä roolit annetaan captchan onnistumisen jälkeen.

:::tip Anna jäsenrooli vahvistuksen jälkeen
Lisää automaattisiin rooleihin se, joka avaa kanavasi: se annetaan vasta captchan onnistuessa, joten vahvistamaton tili ei näe kanaviasi, jos ne on varattu tälle roolille.
:::

### Jäsenen palauttaminen captchaan {#reverify}

Tili vaikuttaa epäilyttävältä saapumisensa jälkeen, tai se vahvistettiin ennen captchan käyttöönottoa? Lähetä se takaisin captchaan:

- komennolla ```/reverify (member) [reason]```;
- tai napsauttamalla jäsentä hiiren kakkospainikkeella: **Sovellukset** → **Lähetä captchaan**.

Jäsen menettää roolinsa, saa roolin **@Vahvistamaton** ja suorittaa vahvistuksen uudelleen kuten saapuja. Jos hän onnistuu, hänen roolinsa palautetaan. Jos hän epäonnistuu, epäonnistumissääntösi tulee voimaan (poisto palvelimelta, jail tai esto) sekä [aika ennen poistoa](#timeout). Uudelleenohjaus kirjataan hänen rangaistushistoriaansa rangaistuksena ”**Uudelleenohjaus captchaan**”.

Tarvitset oikeuden **Aseta jäsenille aikakatkaisu**, ja RaidProtect tarvitsee oikeudet **Hallinnoi rooleja** ja **Poista jäseniä palvelimelta**. Uudelleenohjaus evätään palvelimen omistajalta, jäseneltä, jonka korkein rooli on samalla tasolla kuin sinun tai sen yläpuolella, jäseneltä, joka on jo vahvistuksessa, sekä jailissa olevalta jäseneltä: poista ensin hänen jailinsa, sillä muuten captchan läpäiseminen palauttaisi hänelle pääsyn, jonka jail häneltä poistaa.

### Captchan ohitus {#bypass}

Käytä komentoa: ```/bypass captcha [user]```

Korvaa `[user]` halutulla [tunnuksella](../guides/id.mdx). Käyttäjällä on 10 minuuttia aikaa liittyä palvelimelle ilman captchan ratkaisemista. Jos käyttäjä on jo paikalla, captcha ratkaistaan automaattisesti. Voit myös käyttää komentoa ilman käyttäjää nähdäksesi ohituslistan nykyiset käyttäjät.

:::tip Kenelle tätä käytetään?
Luotettavalle henkilölle, jonka on päästävä sisään odottamatta: kumppanille, vieraalle tai juuri rekrytoimallesi moderaattorille. Kehota häntä liittymään 10 minuutin kuluessa komennosta.
:::

## 🤝 Captcha ja anti-raid toimivat paremmin yhdessä {#raid}

Captcha toimii yhdessä muiden saapumissuojien kanssa:
- **[Auto RaidMode](./raid-mode.md#action):** toiminnolla ”**Ohjaa captchaan**” aallon saapujat suorittavat captchan sen sijaan, että heidät poistettaisiin palvelimelta. Toiminnolla ”**Captcha jäädytetty raidin ajaksi**” he odottavat captchan takana ja suorittavat sen aallon jälkeen.
- **[Tilin vähimmäisikä](./onboarding.md#minage):** toiminto ”**Pidätä sisäänkäynnillä**” estää liian uuden tilin captchalla, jonka se voi ratkaista vasta iän täytyttyä.
- **[DISCON](./discon.md#captcha):** tasosta 4 alkaen captcha otetaan käyttöön, jos se on määritetty, vaikka olisit poistanut sen käytöstä. Tasosta 3 alkaen se koskee kaikkia saapuvia laukaisusta riippumatta.

## Usein kysytyt kysymykset {#faq}

### Kuinka paljon aikaa captchan ratkaisemiseen on?

Jäsenellä on oletuksena 3 yritystä (1–10) ja 30 sekuntia aikaa ratkaista pulma (voidaan poistaa käytöstä, enintään 5 minuuttia), laskettuna ensimmäisestä tehtävästä alkaen. Poistoaikaa ei ole oletuksena, mutta voit asettaa sellaisen enintään 1 tuntiin ([Premiumilla](/fi/premium) 24 tuntiin).

### Mitä tapahtuu, jos jäsen epäonnistuu captchassa?

Kun hänen yrityksensä loppuvat, hänet poistetaan palvelimelta, tai hänet asetetaan jailiin tai estetään 10 minuutiksi ennen uutta yritystä, jos olet valinnut niin. Jokainen loppuun käytetty kierros kirjataan jäsenelle, vaikka hän lähtisi palvelimelta, epäonnistuneen yrityksen jälkeen samoin kuin yritysten loppuessa: jos hän epäonnistuu toisen kerran alle 24 tunnin sisällä, captcha lukitaan 24 tunniksi eikä hän voi yrittää uudelleen, vaikka poistuisi ja palaisi. Onnistuminen poistaa lukituksen. Katso [24 tunnin lukitus](#lock).

### Poistetaanko vahvistamattomat jäsenet automaattisesti palvelimelta?

Ei uudella captchalla: aika ennen poistoa on oletuksena pois käytöstä. Vahvistamattomat jäsenet jäävät palvelimelle ilman pääsyä kanaville. Aseta aika ennen poistoa tai sulje palvelimen yksityisviestit, jotta he eivät kirjoita jäsenillesi yksityisesti. Premiumilla [muistutus vahvistamattomille](#reminder) muistuttaa heitä vahvistamaan itsensä.

### Entä jos jäsen ei voi avata Activityä?

Hän saa linkin, jolla hän tekee saman vahvistuksen selaimessaan kirjautumalla sisään Discordilla. Katso [Jos Activity ei aukea](#fallback).

### Jäseneni kieltäytyvät avaamasta Activityä, mitä teen?

Aseta captchan tilaksi ”**Näppäimistö Discordissa (ei suositeltu)**”: tehtävä muuttuu koodiksi, joka kirjoitetaan näppäimistöllä Discordista poistumatta. Näppäimistö on Activityä heikompi eikä tunnista kaksoistilejä. Katso [Näppäimistö Discordissa](#keypad).

### Voiko captchan ottaa käyttöön vain raidin aikana?

Kyllä. Aseta sen laukaisuksi **Automaattinen** ja Auto RaidModen toiminnoksi ”**Ohjaa captchaan**” tai ”**Captcha jäädytetty raidin ajaksi**”. Muulloin saapuvat pääsevät suoraan sisään.

### Pitääkö Discord-yhteisö ottaa käyttöön captchan käyttämiseksi?

Ei, captcha toimii ilman yhteisöä. Jos yhteisö on käytössä, varmista, että vahvistuskanava kuuluu [perehdytyksen](../guides/onboarding.md) oletuskanaviin.

### Voiko jäsenen vapauttaa captchasta?

Kyllä, komennolla `/bypass captcha [user]`. Jäsenellä on 10 minuuttia aikaa liittyä ilman captchan ratkaisemista, ja jos hän on jo paikalla, captcha ratkaistaan automaattisesti.

### Voiko roolin @Vahvistamaton ja kanavan #vahvistus nimen vaihtaa?

Kyllä, voit nimetä ne uudelleen vapaasti. Älä poista niitä, sillä RaidProtect tarvitsee ne captchan toimintaan ja määrittää niiden oikeudet automaattisesti.
