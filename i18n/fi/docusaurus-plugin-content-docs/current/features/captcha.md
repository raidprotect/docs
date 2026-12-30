---
title: "Discord-captcha: vahvista uudet jäsenet"
heading: "Captcha: vahvista uudet jäsenet"
sidebar_label: Captcha (vahvistus)
description: "Lisää captcha Discord-palvelimesi sisäänkäynnille: jokainen uusi jäsen todistaa olevansa ihminen, ja raidit ja selfbotit pysyvät ulkona."
keywords: ["vahvistus", "jäsenten varmennus", "ihminen vai botti", "botit liittyvät", "selfbotit", "anti-botti"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

[Raidit](/learn/discord-raid) ja [selfbotit](/learn/self-bot) tuovat Discord-palvelimellesi automaattisia tilejä. RaidProtectin **captcha** pysäyttää ne sisäänkäynnillä: jokaisen uuden jäsenen on ratkaistava pieni pulma ennen kuin hän pääsee kanaville. Se on valinnainen, ja voit itse valita, milloin se vaaditaan: jokaisella saapumisella, vain raidin aikana tai myös epäilyttäville tileille.

<CaptchaMockup />

<InBrief>

- <BotIcon name="CaptchaWhite" />**Mihin sitä käytetään:** päästetään sisään ihmiset ja estetään automaattiset tilit ennen niiden ensimmäistä viestiä.
- <BotIcon name="Time" />**Oletus:** käyttöön otettuna se koskee jokaista saapujaa, ja pulman ratkaisuun on 3 yritystä ja 30 sekuntia.
- <BotIcon name="Settings" />**Mistä asetetaan:** <SettingsPath to={['Saapujat', 'Captcha']} />

</InBrief>

## <BotIcon name="CaptchaWhite" />Miten captcha toimii? {#working}

Raidi perustuu lähes aina kertakäyttötileihin, jotka on luotu sarjatuotantona ja jotka liittyvät kaikki muutamassa sekunnissa. Ihminen ratkaisee pienen pulman vaivatta, mutta skripti ei pysty siihen tai paljastuu. Captcha pysäyttää nämä tilit **ennen** kuin ne voivat kirjoittaa yhtään viestiä.

Se perustuu rooliin **@Vahvistamaton** ja kanavaan **#vahvistus**. Kun käyttäjä liittyy palvelimellesi:

1. **Hän odottaa sisäänkäynnillä.** Annamme hänelle roolin **@Vahvistamaton**, joka rajaa hänen pääsynsä pelkkään **#vahvistus**-kanavaan. Hänet mainitaan siellä, ja maininta poistetaan, jotta hän löytää kanavan.
2. **Hän suorittaa tehtävän.** Hän napsauttaa viestin ”**Vahvistusjärjestelmä**” painiketta ”**Vahvista**” ja ratkaisee pulman [RaidProtectin Activityssä](#activity) poistumatta Discordista. Jos olet valinnut [näppäimistön Discordissa](#keypad), hän kirjoittaa sen sijaan kuvassa näkyvän koodin.
3. **Jos hän onnistuu, hän pääsee sisään.** Rooli **@Vahvistamaton** poistetaan ja jäsen pääsee palvelimelle. Tällöin hän saa [automaattiset roolinsa](./onboarding.md#autorole) ja [tervetuloviestinsä](./onboarding.md#welcome-message).
4. **Jos yritykset loppuvat, hän saa rangaistuksen.** [Asetuksesi](#difficulty) mukaan hänet poistetaan palvelimelta, asetetaan jailiin tai estetään muutamaksi minuutiksi ennen uutta yritystä. [Toinen epäonnistuminen alle 24 tunnissa](#lock) lukitsee captchan 24 tunniksi.

**Jäsentä, joka ei yritä captchaa, ei poisteta oletuksena.** Hän pysyy palvelimella ilman pääsyä, kunnes hänet vahvistetaan. Voit asettaa [ajan ennen poistoa](#timeout).

**Viesti ”Vahvistusjärjestelmä”** on kaikille saapujille sama, eikä kukaan voi kirjoittaa kanavalle **#vahvistus**. Sen ”**Translate**”-painike kääntää sen jäsenen kielelle. Jos viesti poistetaan, RaidProtect lähettää sen itse uudelleen seuraavan saapujan yhteydessä, Captcha-näkymän avautuessa tai komennolla `/display`.

**Lokeihin** kirjataan jokainen saapuminen tilin luontipäivän kanssa sekä onnistumiset, epäonnistumiset ja umpeutuneet määräajat. Onnistumisen lokissa näkyy suoritettu tehtävä (”**Activityn pulma**”, ”**Näppäimistö Discordissa**” tai ”**Syötetty koodi**”) ja siihen kulunut aika.

:::warning
RaidProtect asettaa itse roolin **@Vahvistamaton** oikeudet. Voit nimetä roolin ja kanavan uudelleen, mutta älä poista niitä. RaidProtect tarvitsee oikeudet `KICK_MEMBERS` ja `MANAGE_ROLES`, ja sen on oltava roolin **@Vahvistamaton** yläpuolella.
:::

### Pulma Activityssä {#activity}

”**Vahvista**”-painike avaa **RaidProtect-Activityn**: jäsen ratkaisee pienen pulman suoraan Discordissa, tietokoneella tai mobiilissa, palvelimesi väreillä ja [perehdytyksesi](../guides/onboarding.md) kanavalinkeillä. [Premium](/premium)-palvelimella, jolla on kuvake, se näytetään RaidProtect-logon sijaan. Vahvistuksen jälkeen hän näkee siellä [tervetulokorttinsa](./onboarding.md#welcome-message).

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

</details>

### Jos Activity ei aukea {#fallback}

Joillakin laitteilla Activity ei käynnisty. Muutaman sekunnin kuluttua jäsen saa tällöin ”**Vahvista selaimessa**”-painikkeen: sama vahvistus avautuu hänen selaimessaan, jossa hän kirjautuu sisään Discordilla. Linkki kulkee Discordin välityspalvelimen kautta, joten RaidProtect ei näe siinäkään hänen IP-osoitettaan. Jos sivukaan ei aukea, uusi napsautus ”**Vahvista**”-painikkeesta lähettää saman linkin uudelleen.

### Näppäimistö Discordissa {#keypad}

Jotkut jäsenet epäröivät avata Activityn, koska pitävät sitä huijauksena. Voit tarjota heille sen sijaan koodin, joka kirjoitetaan näppäimistöllä Discord-viestissä: valitse ”**[Tila](#display-mode)**”-valitsimesta ”**Näppäimistö Discordissa (ei suositeltu)**”.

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

Automaattien ja kaksoistilien tunnistamiseksi Activity tarkistaa jäsenen laitteen. Keräämämme tieto auttaa tunnistamaan jo nähdyn laitteen, ei sitä, kuka sitä käyttää. Vaihe, joka kertoo jäsenelle asiasta ja pyytää hänen suostumustaan, asetetaan [suostumuksella](#consent).

<details>
<summary>Mitä RaidProtect kerää ja mitä ei</summary>

- **Discordissa, ilman ulkoista sivustoa:** Activity avautuu Discordissa, ja sen tietoliikenne kulkee Discordin välityspalvelimen kautta, joka ei välitä meille jäsenen IP-osoitetta. Emme näe sitä koskaan, joten emme voi säilyttää tai vertailla sitä. Tämä pätee myös [selaimessa tehtävään vahvistukseen](#fallback). Itse botti ei myöskään saa sitä: Discord ei anna sitä yhdellekään botille.
- **Tiimisi näkee vain tuloksen:** onnistumisen, epäonnistumisen, tarkistuksen tai kaksoistililinkin, ei koskaan laitteen ominaisuuksia.

</details>

Jäsen voi pyytää vahvistustietojensa poistamista osoitteesta [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Hän suorittaa silloin captchan uudelleen, ja hänen rangaistuksensa säilyvät.

Jos haluat ymmärtää jäsenten vahvistamisen eri tavat, lue artikkelimme [captchasta ja vahvistuksesta Discordissa](/learn/captcha-discord).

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

**Identity Update** on kokeilu, joka on tarkoitettu vain <PremiumTag />-palvelimille.

</ExperimentCard>

## <BotIcon name="Settings" />Miten captcha asetetaan? {#config}

1. Anna [komento `/settings`](../setup.md#settings).
2. Avaa ”**Saapuvat**”-välilehti.
3. Napsauta ”**Määritä**” ”**Captcha**”-rivin vieressä.
4. Valitse kanava, jolla captchat suoritetaan, tai käytä painiketta ”**Luo minulle yksi**”.
5. Napsauta ”**Ota käyttöön**”. Rooli **@Vahvistamaton** luodaan, ja sen oikeudet asetetaan kaikille kanaville.

Captcha alkaa laukaisulla **Aina**, 3 yrityksellä, 30 sekunnilla pulman ratkaisuun ja ilman aikaa ennen poistoa. Voit sen jälkeen muuttaa jokaista asetusta samassa näkymässä. Alla olevat osiot seuraavat sitä ylhäältä alas.

<Settings start="captcha" />

### Tila {#display-mode}

<SettingsPath to={['Saapujat', 'Captcha', 'Tila']} />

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

<SettingsPath to={['Saapujat', 'Captcha', 'Laukaisu']} />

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

<SettingsPath to={['Saapujat', 'Captcha', 'Vaikeus']} />

Napsauta ”**Muokkaa**” ”**Vaikeus**”-rivin vieressä, joka tiivistää nämä asetukset, muuttaaksesi niitä ikkunassa.

<SettingsModal name="captchaDifficulty" />

| Asetus | Arvot | Oletus |
|---|---|---|
| ”**Yritykset**” | 1–10 yritystä | 3 yritystä |
| ”**Yritykset loppu**” | ”**Yritykset loppu: poista palvelimelta**”, ”**Yritykset loppu: Jail**” tai ”**Yritykset loppu: estä 10 min**” | Poisto palvelimelta |
| ”**Ratkaisuaika**” | Pois käytöstä, 15, 30 tai 45 sekuntia, 1, 2, 3 tai 5 minuuttia: pulman ratkaisuun jätetty aika, lasketaan ensimmäisestä tehtävästä alkaen | 30 sekuntia |
| ”**Tarjotut tehtävät**” | ”**Pulma**” (vedä pala paikalleen) ja ”**Yhdistä pisteet**”, vähintään yksi: jokainen uusi tehtävä arvotaan valittujen joukosta. Vain Activityn kanssa | Molemmat |

Kun yritykset ovat lopussa:

- ”**Yritykset loppu: poista palvelimelta**” poistaa jäsenen palvelimelta.
- ”**Yritykset loppu: Jail**” asettaa jäsenen [jailiin](./sanctions.mdx#jail). Tämä vaatii Jail-roolin, joka määritetään kohdassa ”**Moderointi**” > ”**Rangaistukset**”.
- ”**Yritykset loppu: estä 10 min**” pitää jäsenen palvelimella: hän odottaa 10 minuuttia ja aloittaa sitten alusta uusilla yrityksillä.

Kaikissa kolmessa tapauksessa toinen yritysten loppuminen alle 24 tunnissa laukaisee [24 tunnin lukon](#lock).

:::tip Esimerkkiasetus
Kaikille avoimella yhteisöpalvelimella pidä laukaisuna **Aina**, 3 yritystä ja 30 sekuntia sekä ”**Yritykset loppu: estä 10 min**”: oikea jäsen, joka erehtyy, yrittää pian uudelleen, kun taas skripti tuhlaa aikaansa. Suljetummalla palvelimella, jonne tullaan lähinnä kutsulla, valitse mieluummin laukaisu **Automaattinen**: captcha tulee voimaan vain raidin tai korkean DISCON-hälytyksen aikana [Auto RaidModen](./raid-mode.md#action) mukaan.
:::

### Muistutus vahvistamattomille <span className="badge-premium">Premium</span> {#reminder}

<PremiumCard only compact>

Jäsen, joka ei ole ratkaissut captchaa, unohtaa sen usein. RaidProtect muistuttaa: valitsemanasi päivinä se mainitsee roolin **@Vahvistamaton** captchan kanavalla ja poistaa viestin sekunnin tai kahden kuluttua. Jokainen jäsen, joka ei ole ratkaissut captchaa, saa ilmoituksen, joka tuo hänet takaisin captchaan, eikä kanavalle jää jälkeä.

Napsauta kohdassa <SettingsPath to={['Saapujat', 'Captcha', 'Muistutus vahvistamattomille']} /> ”**Muistutus**” asettaaksesi sen ikkunassa:

| Asetus | Arvot |
|---|---|
| ”**Tiheys**” | ”**Joka päivä**” tai joka 2.–7. päivä |
| ”**Aikaväli palvelimen aikavyöhykkeellä**” | 3 tunnin jakso, ”**Klo 0–3**” – ”**Klo 21–0**” |
| ”**Paitsi nämä päivät**” | viikonpäivät, joina muistutusta ei lähetetä, esimerkiksi viikonloppuna |

Lähetysaika vaihtelee päivittäin aikavälin sisällä [palvelimen aikavyöhykkeen](./transparency.md#recap-schedule) mukaan. Mitään ei lähetetä, jos kenelläkään jäsenellä ei ole roolia **@Vahvistamaton**. Jos RaidProtect ei voi kirjoittaa captcha-kanavalle, ”**Muistutus vahvistamattomille**”-rivi näyttää hälytyksen ja nimeää puuttuvat oikeudet.

</PremiumCard>

### 24 tunnin lukitus toisesta epäonnistumisesta {#lock}

Jokainen yritysten loppuminen kirjataan jäsenelle, vaikka hän poistuisi palvelimelta sen jälkeen. Myös epäonnistuneen yrityksen jälkeen lähtenyt jäsen lasketaan. **Toinen epäonnistuminen alle 24 tunnissa** lukitsee captchan 24 tunniksi: jäsen ei voi yrittää uudelleen, vaikka poistuisi palvelimelta ja palaisi.

- Toiminnolla ”**Esto**” esto pidennetään lukituksen loppuun, ja epäonnistumisloki mainitsee sen.
- Onnistunut captcha poistaa lukituksen.
- Mitään ei tarvitse asettaa: lukitus koskee jokaista captchaa käyttävää palvelinta, ja vain sitä palvelinta.

### Aika ennen poistoa {#timeout}

<SettingsPath to={['Saapujat', 'Captcha', 'Aika ennen poistoa']} />

Aika lasketaan jäsenen saapumisesta: jos häntä ei ole vahvistettu ajoissa, hän saa epäonnistumisen toimenpiteen (poisto, jail tai esto). Määräaika säilyy, vaikka botti käynnistyisi uudelleen.

Valitse ”**Pois käytöstä**” (oletus), 5, 15 tai 30 minuuttia, 1 tunti tai ”**Mukautettu arvo**” 30 sekunnista 1 tuntiin, jopa 24 tuntiin <PremiumTag />-palvelimilla. 15–30 minuutin aika antaa oikealle jäsenelle aikaa palata Discordiin ja suorittaa captcha, ja poistaa tilit, jotka eivät koskaan palaa.

:::warning
Kun aika on pois käytöstä, vahvistamattomat tilit jäävät palvelimelle ja voivat lähettää yksityisviestejä jäsenillesi. Aseta aika tai sulje yksityisviestit [yksityisviestien lukituksella](./dm-lock.mdx). Yli 15 minuutin ajalla näyttö pyytää myös ottamaan yksityisviestien lukituksen käyttöön: koko tämän ajan vahvistamattomat tilit pysyvät palvelimella.
:::

### Activityn suostumus {#consent}

<SettingsPath to={['Saapujat', 'Captcha', 'Activityn suostumus']} />

Ennen pulmaa Activity voi näyttää vaiheen, joka kertoo jäsenelle kerätyistä tiedoista ja pyytää hänen suostumustaan. ”**Activityn suostumus**”-valitsin määrittää, kenelle se näytetään:

| Valinta | Kenelle vaihe näytetään |
|---|---|
| ”**ETA:n jäsenet**”, oletus | Euroopan talousalueen jäsenille sekä jäsenille, joiden maa on tuntematon ja joita kohdellaan ETA:n jäseninä. |
| ”**Kaikki**” | Kaikille jäsenille maasta riippumatta. |

Jäsen, joka kieltäytyy, saa epäonnistumistoimesi, kuten yritysten loppuessa.

### Lokit {#logs}

Jos palvelimesi on suosittu, captchan lokit voivat täyttää pääasiallisen lokikanavasi. Jos haluat lähettää ne toiselle kanavalle, avaa <SettingsPath to={['Saapujat', 'Captcha', 'Vahvistuskanava']} />, napsauta ”**Muokkaa**” ja valitse kanava kohdassa ”**Captchan lokit**” vahvistuskanavan alla. Jos kanavaa ei ole valittu, ne menevät palvelimen lokikanavalle. Löydät saman asetuksen myös ”**Työkalut**” > ”**RaidProtect-lokit**” -välilehdeltä, riviltä ”**Captcha**”.

Captchan kanava ei voi vastaanottaa lokeja, koska vahvistamattomilla jäsenillä on sinne pääsy: RaidProtect kieltäytyy valitsemasta sitä lokikanavaksi ja kieltäytyy lokeja vastaanottavasta kanavasta captchan kanavana.

### Captcha-näytön hälytykset {#alerts}

RaidProtect havaitsee itse oikeusongelmat, Discordin [perehdytyksessä](../guides/onboarding.md) näkymättömän vahvistuskanavan ja roolin **@Vahvistamaton** vuodot. Captcha-näkymä näyttää ne kehyksissä ja ehdottaa korjausta:

<details>
<summary>Neljä mahdollista hälytystä ja niiden korjaaminen</summary>

- **Kanava ei näy saapuessa:** vahvistuskanava ei ole yhdessäkään Discordin perehdytyksen oletuskanavassa. Napsauta ”**Siirrä kategoriaan** _kategoria_” tai ”**Luo uusi kategoria**”, jotta korjaamme sen, tai seuraa [perehdytysopasta](../guides/onboarding.md).
- **Roolin @Vahvistamaton vuodot:** Discordin perehdytyksen samalla kertaa kuin **@Vahvistamaton** antamat roolit ohittavat vahvistuksen, rooli **@Vahvistamaton** sisältää oikeuksia, `@everyone`-roolilla on oikeus `ADMINISTRATOR`, tai kanavia jää vahvistuksessa olevien jäsenten (tai jailin) nähtäväksi. ”**Korjaa**”-painike sulkee kyseiset kanavat. Jos tämä on tarkoituksellista, ”**Merkitse kunnossa olevaksi**” pitää hälytyksen sammuksissa, kuten [auditoinnin](./audit.md#ignore) poikkeukset.
- **Korkea vahvistustaso:** tämä Discordin taso saa odottamaan 10 minuuttia ennen kirjoittamista. Captcha suodattaa sisäänpääsyn jo valmiiksi: captchan kanssa suositeltu taso on **Keskitaso**.
- **Puuttuvat oikeudet:** RaidProtect tarvitsee oikeudet `KICK_MEMBERS` ja `MANAGE_ROLES`.

</details>

Kun ongelma on korjattu, napsauta ”**Päivitä**”.

### Captchan testaaminen {#test-mode}

Mitään ei tarvitse ottaa käyttöön: jo vahvistettu tiimisi jäsen (omistaja tai jäsen, jolla on oikeus **Ylläpitäjä** tai **Hallinnoi palvelinta**) voi aina napsauttaa ”**Vahvista**” tehdäkseen captchan uudelleen. Yritykset ja ratkaisuaika koskevat häntä kuten saapujaa. Mitään ei toteuteta: captchan loki (”**Tiimin testi**”) kertoo, mitä olisi tehty.

”**Testaa captcha**”-painike Captcha-näytön yläreunassa avaa myös Activityn samalla tavalla (sama vaadittu oikeus), myös ennen vahvistuskanavan valitsemista.

## <BotIcon name="Role" />Rooli captchan jälkeen {#autorole}

<Anchor id="additional-features" />Kun captcha on käytössä, [automaattiset roolit](./onboarding.md#autorole) annetaan sen onnistuttua. Ne asetetaan kohdassa <SettingsPath to={['Saapujat', 'Automaattiset roolit']} />, ei enää captchassa. Voit valita useita, ja aiempi asetuksesi on siirretty sinne automaattisesti.

Valitse niihin rooli, joka avaa kanavasi. Jos kanavasi on varattu tälle roolille, vahvistamaton tili ei näe niitä.

## <BotIcon name="User" />Jäsenen lähettäminen takaisin captchaan {#reverify}

Vaikuttaako tili epäilyttävältä saapumisen jälkeen, tai tuliko se sisään ennen kuin otit captchan käyttöön? Lähetä se takaisin captchaan:

<Command name="/reverify (member) [reason]" />

Voit myös napsauttaa jäsentä hiiren kakkospainikkeella: **Sovellukset** → **Lähetä captchaan**.

Jäsen menettää roolinsa, saa roolin **@Vahvistamaton** ja suorittaa vahvistuksen uudelleen kuten saapuja. Jos hän onnistuu, hänen roolinsa palautetaan. Jos hän epäonnistuu, epäonnistumissääntösi tulee voimaan (poisto palvelimelta, jail tai esto) sekä [aika ennen poistoa](#timeout). Uudelleenohjaus kirjataan hänen rangaistushistoriaansa rangaistuksena ”**Uudelleenohjaus captchaan**”.

RaidProtect tarvitsee oikeudet **Hallinnoi rooleja** ja **Poista jäseniä palvelimelta**. Uudelleenvahvistus evätään:

- palvelimen omistajalta;
- jäseneltä, jonka korkein rooli on sinun roolisi tasolla tai sen yläpuolella;
- jäseneltä, joka on jo vahvistuksessa;
- jäseneltä, joka on jailissa: poista ensin hänen jailinsa, muuten captchan läpäisy palauttaisi hänelle pääsyn, jonka jail häneltä poistaa.

## <BotIcon name="Key" />Jäsenen päästäminen sisään ilman captchaa {#bypass}

Pitääkö kumppanin, vieraan tai juuri palkkaamasi moderaattorin päästä sisään odottamatta? Vapauta hänet captchasta:

<Command name="/bypass captcha [user]" />

Korvaa `[user]` hänen [tunnuksellaan](../guides/id.mdx). Hänellä on 10 minuuttia aikaa liittyä palvelimelle ratkaisematta captchaa: kerro hänelle. Jos hän on jo paikalla, captcha ratkaistaan automaattisesti. Ilman käyttäjää komento näyttää luettelon tällä hetkellä vapautetuista käyttäjistä.

## <BotIcon name="AntiraidWhite" />Captcha ja raidisuoja yhdessä {#raid}

Captcha toimii yhdessä muiden saapumissuojien kanssa:
- **[Auto RaidMode](./raid-mode.md#action):** toiminnolla ”**Ohjaa captchaan**” aallon saapujat suorittavat captchan sen sijaan, että heidät poistettaisiin palvelimelta. Toiminnolla ”**Captcha jäädytetty raidin ajaksi**” he odottavat captchan takana ja suorittavat sen aallon jälkeen.
- **[Tilin vähimmäisikä](./onboarding.md#minage):** toiminto ”**Pidätä sisäänkäynnillä**” estää liian uuden tilin captchalla, jonka se voi ratkaista vasta iän täytyttyä.
- **[DISCON](./discon.md#captcha):** tasosta 4 alkaen captcha otetaan käyttöön, jos se on määritetty, vaikka olisit poistanut sen käytöstä. Tasosta 3 alkaen se koskee kaikkia saapuvia laukaisusta riippumatta.

## Usein kysytyt kysymykset {#faq}

### Miten lisään captchan Discord-palvelimelleni?

Lisää RaidProtect palvelimellesi, anna komento `/settings`, avaa ”**Saapuvat**”-välilehti ja napsauta ”**Määritä**” kohdan ”**Captcha**” vieressä. Valitse vahvistuskanava tai anna RaidProtectin luoda sellainen ja napsauta sitten ”**Ota käyttöön**”. Rooli **@Vahvistamaton** ja sen oikeudet luodaan puolestasi.

### Onko RaidProtectin captcha ilmainen?

Kyllä. [Premium](/premium) lisää vaihtoehtoja: [muistutuksen vahvistamattomille](#reminder), jopa 24 tunnin [ajan ennen poistoa](#timeout) ja palvelimesi kuvakkeen Activityyn.

### Miksi uudet jäsenet eivät näe vahvistuskanavaa?

Varmista, että kanava kuuluu Discordin perehdytyksen oletuskanaviin. Jos ei kuulu, Captcha-näkymä näyttää [hälytyksen](#alerts) ja ehdottaa kanavan siirtämistä kategoriaan tai kategorian luomista. Voit myös seurata [perehdytysoppaan](../guides/onboarding.md) ohjeita.

### Hakeeko captcha jäsenten IP-osoitteen?

Ei. Activity avautuu Discordissa ja kulkee sen välityspalvelimen kautta, joka ei välitä meille IP-osoitetta. Sama pätee selaimessa tehtävään vahvistukseen. Katso [Yksityisyys](#privacy).

### Miten saan jo palvelimella olevan jäsenen suorittamaan captchan?

Käytä komentoa `/reverify (member)` tai napsauta jäsentä hiiren kakkospainikkeella ja valitse **Sovellukset** → **Lähetä captchaan**. Hän menettää roolinsa vahvistuksen ajaksi ja saa ne takaisin, jos onnistuu.

### Kuinka paljon aikaa captchan ratkaisemiseen on?

Jäsenellä on oletuksena 3 yritystä (1–10) ja 30 sekuntia aikaa ratkaista pulma (voidaan poistaa käytöstä, enintään 5 minuuttia), laskettuna ensimmäisestä tehtävästä alkaen. Poistoaikaa ei ole oletuksena, mutta voit asettaa sellaisen enintään 1 tuntiin ([Premiumilla](/premium) 24 tuntiin).

### Mitä tapahtuu, jos jäsen epäonnistuu captchassa?

Kun yritykset loppuvat, jäsen poistetaan palvelimelta, tai hänet asetetaan jailiin tai estetään 10 minuutiksi ennen uutta yritystä, jos olet valinnut niin. Jos hän epäonnistuu toisen kerran alle 24 tunnissa, captcha lukitaan 24 tunniksi eikä hän voi yrittää uudelleen, vaikka poistuisi ja palaisi. Onnistuminen poistaa lukon. Voit lukea lisää [24 tunnin lukosta](#lock).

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
