---
title: Automod
description: "De Automod van RaidProtect stelt de AutoMod van Discord in (vermeldingsspam, spam, gemarkeerde woorden, je eigen woorden, regexen, kant-en-klare regels, namen van leden), analyseert links en verwijdert automatisch oplichtingsafbeeldingen, bestanden met geweigerde extensies en verwijzingen naar andere Discord-servers: uitnodigingen, doorgestuurde berichten, kanaal- of evenementlinks en servertags."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

De **Automod** van RaidProtect bundelt de filters die ongewenste inhoud automatisch verwijderen zodra die wordt geplaatst. Elk filter heeft zijn eigen sanctie voor de auteur van het bericht.

De filters verschijnen in de volgorde Afbeeldingen, Bestanden, Links, Berichten, Andere servers, Ledenprofielen en daarna Filters van Discord.

Om hem te openen:

1. Voer het [commando `/settings`](../setup.md#settings) uit.
2. Open het tabblad “**Bescherming**”.
3. Klik op “**Configureren**” naast “**Automod**”.

<Settings start="automod" />

:::tip
Zolang een filter is uitgeschakeld, staat dat onderaan zijn scherm: “**Het filter is uitgeschakeld**: de regels hierboven gelden niet”, met een knop “**Inschakelen**”.
:::

## 🖼️ Oplichtingsafbeeldingen {#images}

Het filter **Afbeeldingen** verwijdert bekende oplichtingsafbeeldingen (cryptoscams, nepgiveaways, nepreclame voor casino's) en sanctioneert de auteur. Het is **standaard ingeschakeld**, je hoeft niets in te stellen.

Alle details, de sanctie en de afbeeldingencatalogus staan op de pagina [Oplichtingsafbeeldingen](./scam-images.md).

## 📎 Bestandsextensies {#files}

Het filter **Bestandsextensies** verwijdert bestanden waarvan de extensie wordt geweigerd. Je kunt bepaalde extensies blokkeren (blokkeerlijst) of alleen bepaalde toestaan (toegestane lijst), voor de hele server of kanaal per kanaal. Je team (machtigingen **Server beheren** of **Berichten beheren**) wordt nooit geviseerd.

Bestanden in een doorgestuurd bericht tellen ook mee, en een thread volgt de regels van zijn kanaal.

### Configuratie {#files-config}

1. Klik in de Automod op “**Configureren**” naast “**Bestanden**” (het filter Bestandsextensies).
2. Schakel het filter in met de schakelaar rechtsboven.
3. Kies onder “**Hele server**” een modus: “**Uitgeschakeld**”, “**Blokkeerlijst**” of “**Toegestane lijst**”.
4. Vink **groepen** aan (Uitvoerbare bestanden, Afbeeldingen, Video's, Audio, Archieven, Documenten) en/of vul andere extensies in, gescheiden door komma's, bijvoorbeeld `exe, msi`. De punt is optioneel. Een regel accepteert maximaal 50 vrije extensies, naast de groepen.

<Settings start="files" />

:::warning
Een toegestane lijst zonder extensie accepteert geen enkel bestand: elk verstuurd bestand wordt verwijderd.
:::

### Regels per kanaal en per categorie {#files-channels}

Kies in de kiezer “**Een kanaal toevoegen, wijzigen of verwijderen**” de optie “**Kanaal toevoegen**” om een regel te geven aan een kanaal, een thread of een categorie, of kies een kanaal dat al is ingesteld om zijn regel te wijzigen. Om een regel te verwijderen, kies je de modus “**Verwijderen**”. Een categorieregel geldt voor al haar kanalen.

De regels tellen op, behalve voor een extensie die door meerdere regels wordt genoemd: dan beslist de **meest specifieke** regel (kanaal, dan categorie, dan server). Een `.exe` die in een kanaal is toegestaan, komt bijvoorbeeld door ondanks de blokkeerlijst van de server. Een extensie die geen enkele regel noemt, gaat door alle regels heen.

| | Gratis | <span className="badge-premium">Premium</span> |
|---|---|---|
| **Regels per kanaal** | 1 (het eerste ingestelde kanaal) | 20 kanalen of categorieën |
| **Categorieregel** | Nee | Ja |

Zonder Premium blijven de overtollige regels bewaard, maar zijn ze niet actief.

### Beschadigde bestanden {#files-disguised}

Een bestand dat is hernoemd om voor een afbeelding of video door te gaan (een `.exe` die is hernoemd naar `.png`) wordt herkend: Discord kan het niet als een echte afbeelding lezen. Een toegestane lijst weigert het altijd. De optie “**Beschadigde bestanden altijd weigeren**” verwijdert het ook in alle kanalen, zelfs zonder toegestane lijst.

### Sanctie {#files-sanction}

Elk geweigerd bestand wordt samen met zijn bericht verwijderd. Kies bij “**Sanctie voor verwijderde berichten**” ook een sanctie voor de auteur, of “**Alleen het bericht verwijderen**”. De sanctie geldt hooguit één keer per minuut per lid.

Elk verwijderd bericht wordt vastgelegd in je [moderatielogs](./moderation.mdx#logs), met het bestand, het kanaal en de extensie die de oorzaak is. De sancties verschijnen in de [sanctiegeschiedenis](./sanctions.mdx) met de reden “Bestand met een geweigerde extensie”.

### Uitzonderingen {#files-ignored}

Klik onderaan het scherm op “**Bewerken**” naast “**Uitzonderingen**” om de rollen en leden te kiezen wier bestanden altijd doorkomen, maximaal 25 per kiezer. Geef een kanaal liever [zijn eigen regel](#files-channels).

## 🌐 Links {#links}

Het scherm **Links** brengt alles samen over de links die in berichten worden geplaatst: ze blokkeren, ze analyseren, uitnodigingen sorteren, en één lijst met toegestane domeinen.

Er zijn twee manieren:

- **[Links blokkeren](#links-block)**: alle links worden geweigerd, behalve de links die je toestaat.
- **[Links analyseren](#links-scan)**: links komen door, en RaidProtect verwijdert alleen de links die een probleem vormen.

Je kunt beide inschakelen: de analyse controleert dan wat de blokkering doorlaat (uitgezonderde rollen en kanalen, toegestane domeinen).

Om het te openen, klik je in de Automod op “**Configureren**” naast “**Links**”.

<Settings start="links" />

### Links blokkeren {#links-block}

Discord weigert elk bericht met een link nog vóór het verzenden, behalve links naar je [toegestane domeinen](#links-domains). Dit is de [kant-en-klare regel](#rules-catalog) “**Links**” van Berichten: die heeft dezelfde instellingen (uitzonderingen, bericht aan de auteur, sanctie) en gaat naar Discord wanneer je op “**Opslaan**” klikt.

Een GIF uit de kiezer van Discord telt als een link. Voeg `tenor.com` toe aan de toegestane domeinen om GIF's door te laten.

### Linkanalyse {#links-scan}

RaidProtect volgt elke geplaatste link tot aan de bestemming, ook als die is ingekort of zonder `https://` is geschreven, en vergelijkt die met lijsten van kwaadaardige sites. Bewerkte berichten worden ook gecontroleerd. De analyse is standaard uitgeschakeld:

1. Klik op het scherm Links op “**Configureren**” naast “**Linkanalyse**”.
2. Schakel de analyse in met de schakelaar rechtsboven.
3. Vink bij “**Verwijderde links**” aan wat RaidProtect verwijdert.
4. Kies bij “**Actie**” wat er daarna gebeurt.

<Settings start="linkScan" />

| Soort link | Wat eronder valt | Standaard |
| --- | --- | --- |
| **Gevaarlijke links** | Phishing, oplichting, virussen of IP-loggers, die het IP-adres van leden vastleggen. | Verwijderd |
| **Verdachte links** | Bootsen een bekende site na of leiden op een ongewone manier om. Zonder bewijs: de site kan eerlijk zijn. | Gemeld |
| **Sites voor volwassenen** | Pornografie en erotiek. | Komen door |
| **Schokkende sites (gore)** | Echt geweld, verwondingen. | Komen door |
| **Gokken** <span className="badge-premium">Premium</span> | Online casino's en weddenschappen. | Komen door |
| **Datingsites** <span className="badge-premium">Premium</span> | Tinder, Badoo, Meetic en andere datingsites. | Komen door |
| **Piraterij** <span className="badge-premium">Premium</span> | Illegaal gedeelde films, series, games en software. | Komen door |
| **Ingekorte links en omleidingen** <span className="badge-premium">Premium</span> | bit.ly en andere, of een link die naar een andere site leidt. | Komen door |

Een gevaarlijke of verdachte link die je uitvinkt, wordt nog steeds aan je team gemeld. Sites voor volwassenen en schokkende sites blijven toegestaan in 18+-kanalen. Een ingekorte link wordt altijd gevolgd: leidt die naar een gevaarlijke site, dan wordt die behandeld als een gevaarlijke link, ook zonder Premium.

### Actie {#links-action}

De actie geldt voor alle aangevinkte links:

- “**Alleen het bericht verwijderen**”: het bericht verdwijnt, zonder sanctie.
- “**Verwijderen en een alert sturen**”: het bericht verdwijnt, en je team kiest de sanctie vanuit de [alert](#links-alerts).
- **Een sanctie**: het bericht verdwijnt en de auteur krijgt automatisch een sanctie, met de duur die jij kiest. Een lid krijgt maximaal één sanctie per minuut.

De auteur van een verwijderd bericht krijgt dat in het kanaal te horen via een kort bericht, dat na 8 seconden verdwijnt. Je kunt dit uitzetten bij “**Alerts**”.

### Alerts {#links-alerts}

Elke alert is een [melding](./reports.md): die toont de link, het adres waar die naartoe leidt en de reden. Je team pakt de alert op, kiest een sanctie, verwijdert het bericht met “**Bericht verwijderen**”, of laat de site voortaan door met “**Dit domein toestaan**”.

Voor het verwijderen van het bericht is de machtiging **Berichten beheren** nodig, voor het toestaan van een domein **Server beheren**.

Alerts komen binnen in je [meldingskanaal](./reports.md#config-channel), of in je moderatielogs als je er geen hebt. Klik op “**Bewerken**” naast “**Alerts**” om een ander kanaal of de te vermelden rol te kiezen, of om niemand te vermelden. Er wordt maximaal één vermelding per 5 minuten verstuurd.

### Toegestane domeinen {#links-domains}

Eén lijst geldt voor zowel de blokkering als de analyse, subdomeinen inbegrepen. Schrijf domeinen als `voorbeeld.nl`, één per regel of gescheiden door komma's. Elke wijziging geldt meteen.

Een toegestaan domein wordt nooit door de analyse verwijderd. Staat het op een lijst van kwaadaardige sites, dan krijg je een alert. Leidt het om naar een andere site, dan wordt de bestemming gecontroleerd.

**Limieten:** 25 domeinen, 100 met [Premium](/nl/premium).

### Uitnodigingen {#links-invites}

Discord-uitnodigingen stel je in bij [Andere servers](#servers), en het scherm Links laat zien wat ermee gebeurt. Als “**Links blokkeren**” actief is:

- als Andere servers ze met een lijst sorteert, laat de blokkering ze door en beslissen je lijsten;
- anders worden ze geblokkeerd zoals de andere links.

De optie “**Ook uitnodigingen blokkeren**”, in de regel Links, weigert ze allemaal, ook de uitnodigingen die je lijsten accepteren.

### Een link testen {#links-test}

Klik onderaan het scherm van de analyse op “**Een link testen**” en plak het adres: RaidProtect volgt het en vertelt je wat het ermee zou doen, zonder iets te verwijderen.

### Uitzonderingen {#links-ignored}

Standaard controleert de analyse je team (machtigingen **Server beheren** of **Berichten beheren**) en bots niet. Bij “**Uitzonderingen**” kun je ze opnemen, behalve de eigenaar van de server, en kanalen, rollen en leden kiezen van wie de links altijd doorkomen. Een bot krijgt nooit een sanctie, alleen het bericht wordt verwijderd.

### Geavanceerde instellingen <span className="badge-premium">Premium</span> {#links-advanced}

Met [Premium](/nl/premium) heeft elke soort link een eigen actie: melden, verwijderen, verwijderen en melden, of verwijderen en sanctioneren. Je kiest ook welke thema's zijn toegestaan in 18+-kanalen.

## ✉️ Berichten {#rules}

De regels **Berichten** blokkeren woorden, regexen of de [kant-en-klare regels](#rules-catalog) van RaidProtect in berichten. Net als de [Filters van Discord](#discord) lopen ze via de AutoMod van Discord: het bericht wordt geblokkeerd voordat het wordt verstuurd.

Discord accepteert maar 6 woordregels per server. RaidProtect brengt al je regels daarin onder, tot **25 regels**: “**Ruimte bij Discord**” toont hoeveel van de 6 er in gebruik zijn, ook die van andere beheerders of andere bots. Met [Premium](/nl/premium) [past RaidProtect de regels die er niet in passen zelf toe](#rules-raidprotect).

Om ze te openen klik je in de Automod op “**Configureren**” naast “**Berichten**”.

<Settings start="contentRules" />

### Een regel toevoegen {#rules-add}

Kies het type regel in het menu “**Een regel toevoegen…**”:

| Type | Wat de regel blokkeert |
| --- | --- |
| **Woordenlijst** | Berichten die een van de woorden bevatten. Eén woord of uitdrukking per regel, elk maximaal 60 tekens en maximaal 1.000 woorden. De jokertekens van Discord worden geaccepteerd: `woord*` blokkeert wat met „woord” begint, `*woord*` alles wat het bevat. |
| **Regex** | Berichten waarin een van de regexen een fragment vindt. Eén regex per regel, maximaal 10, elk maximaal 260 tekens, in het dialect van Discord (Rust): zonder lookahead, lookbehind of terugverwijzingen. Een regex die Discord zou weigeren, wordt vóór het opslaan gemeld, met het fragment dat het probleem geeft. Alleen voor gevorderden: een slecht geschreven regex blokkeert gewone berichten. Probeer hem eerst uit op [regex101](https://regex101.com/?flavor=rust). |
| **Vermeldingen** | Vermeldingen van leden en rollen in een bericht: allemaal behalve de gekozen, of alleen de gekozen (maximaal 25 leden en 25 rollen). De ping van een antwoord komt altijd door, en `@everyone` en `@here` vallen er niet onder. |
| **Kant-en-klare regel** | Zie [Kant-en-klare regels](#rules-catalog). |

Een woordregel kan ook regexen krijgen, en omgekeerd: het scherm heeft een regel “**Geblokkeerde woorden**” en een regel “**Regex**”, en de regel blokkeert het bericht zodra een van de twee iets vindt. Een **voorbeeld** van een te blokkeren bericht wordt aangeraden: zie [Controles](#rules-checks).

Een server heeft maximaal 25 regels voor berichten. Om er een bij te maken, verwijder je er eerst een andere.

### Kant-en-klare regels {#rules-catalog}

RaidProtect schrijft en onderhoudt deze regels voor je:

| Regel | Wat hij blokkeert |
| --- | --- |
| **Unicode-emoji's** | Unicode-emoji's (😀, 🎉…), vlaggen inbegrepen. Aangepaste emoji's van servers komen door, net als de emoji's die je toevoegt bij “**Toegestane emoji's**”. |
| **Toegestane alfabetten** | Berichten in een ander alfabet dan de gekozen (Latijns, Cyrillisch, Grieks, Hebreeuws, Arabisch, Koreaans, Japans, Chinees, Thai, Indiaas). Cijfers, leestekens en emoji's komen altijd door. |
| **Zalgo** | Tekst die overladen is met opgestapelde accenten en over de berichten ernaast heen loopt. |
| **Onzichtbare tekens** | Onzichtbare spaties die worden gebruikt om filters te omzeilen of lege berichten te sturen. |
| **Links** | Berichten met een link, ook gemaskeerde links en links zonder `https://` naar de domeinextensies die het vaakst door oplichters worden gebruikt (`.top`, `.cfd`, `.sbs`, `.xin`…). Je kunt de regel ook inschakelen via het scherm [Links](#links-block), en die volgt je [toegestane domeinen](#links-domains). |
| **Uitnodigingen** | Alle Discord-uitnodigingen, behalve het aangepaste adres van je server. Je kunt de regel ook inschakelen met de modus “**Alle geweigerd**” van [Andere servers](#servers-working). |
| **Opmaak** | De gekozen opmaak: grote koppen, kleine tekst, citaten, lijsten, codeblokken, spoilers, gemaskeerde links. |

Als een regel een nieuwe versie heeft, staat dat in de regel “**Versie**”. Zonder Premium klik je op “**Bijwerken**”. Met [Premium](/nl/premium) gaat hij vanzelf naar de nieuwste versie.

### Instellingen van een regel {#rules-settings}

Klik op een regel in “**Een regel bewerken…**” om in te stellen:

| Instelling | Effect |
| --- | --- |
| “**Toegestane woorden & uitzonderingen**” | Toegestane woorden activeren de regel nooit, ook als ze een geblokkeerd woord bevatten: maximaal 100, elk maximaal 60 tekens, jokertekens `*` geaccepteerd. De regels Zalgo, Onzichtbare tekens en Opmaak hebben er geen. Uitzonderingen zijn de rollen en de kanalen of categorieën (maximaal 25 van elk) waarvan de berichten doorkomen. Een categorie dekt al haar kanalen. Discord accepteert 20 rollen per regel: daarboven moet de regel [door RaidProtect worden toegepast](#rules-raidprotect). Een afzonderlijk lid kan niet worden uitgezonderd. |
| “**Naam, bericht en reden**” | De naam van de regel, het bericht dat de auteur van het geblokkeerde bericht ziet in plaats van dat van Discord, en de reden die bij de sancties komt. Een eigen bericht voor de regel kost haar een van de 6 regels van Discord, die ze alleen deelt met regels die hetzelfde bericht hebben. |
| “**Sanctie**” | De sanctie van RaidProtect wanneer de regel een bericht blokkeert. Een nieuwe regel begint met een time-out van 10 minuten. “**Geen, alleen bericht geblokkeerd**” sanctioneert niet. Als meerdere regels hetzelfde bericht blokkeren, geldt de zwaarste sanctie. |
| “**Voorbeelden**” | Berichten die de regel moet blokkeren, en andere, vergelijkbare, die hij moet doorlaten. Maximaal 10 in elke lijst. Als een bericht dat door moet komen wordt geblokkeerd, noemt het scherm het woord of de regex die dat veroorzaakt. |

Onder de beschrijving van de regel zegt een regel tekst waar ze draait: “**Discord, regel “Berichten”**”, “**RaidProtect**” met Premium, of “**Niet toegepast**” met de reden (de 6 regels van Discord zijn vol, te veel uitzonderingen, een patroon dat Discord niet kan lezen).

Als de 6 regels van Discord vol zijn, gaan de plaatsen naar de oudste regels. Zonder Premium meldt de lijst dat: schakel een regel uit die kan wachten, en haar plaats gaat bij het opslaan naar de volgende. Als een overgenomen regel geen plaats vindt, waarschuwt het scherm dat het origineel uit Discord wordt verwijderd zonder vervangen te worden: maak plaats voor de regel, of haal haar weg om het origineel te houden.

### Regels toegepast door RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

Met [Premium](/nl/premium) wordt een regel die niet bij Discord past door RaidProtect toegepast, met dezelfde woorden, dezelfde uitzonderingen en dezelfde sanctie. Dat gebeurt wanneer:

- de 6 woordregels van Discord vol zijn;
- de regel meer dan 20 rollen uitzondert;
- Discord het patroon niet kan lezen;
- een [profielregel](#profile-raidprotect) eigen uitzonderingen heeft, of de profielregel van de server van een beheerder of een andere bot is.

Discord blokkeert een bericht voordat het wordt verstuurd. RaidProtect verwijdert het meteen erna, en controleert ook bewerkte berichten. Leden met de machtiging **Beheerder** of **Server beheren** worden nooit geraakt, net als bij Discord.

“**Uitvoeringsbudget**”, bovenaan de lijst, toont het deel dat deze regels al gebruiken. Een regel die het budget zou overschrijden, wordt geweigerd: maak de regel lichter of schakel een andere uit. Als een regel te zwaar wordt om te controleren, schakelt RaidProtect de regel uit en meldt het scherm van de regel dat: wijzig het patroon om de regel opnieuw te starten.

Als de server Premium verliest, blijven deze regels bewaard, maar worden ze niet meer toegepast.

### Controles vóór het opslaan {#rules-checks}

Vóór het opslaan test RaidProtect elke regel:

- de voorbeelden worden bij elke wijziging opnieuw afgespeeld: de regel moet de te blokkeren berichten blokkeren en de andere doorlaten;
- hij wordt uitgeprobeerd op gewone berichten en gebruikersnamen, in meerdere talen. Als hij er een merkbaar deel van zou blokkeren, waarschuwt RaidProtect je met voorbeelden, en boven een grens weigert het de regel op te slaan;
- een regel die alle berichten zou blokkeren, of die al dubbel bestaat, wordt geweigerd.

Een regel die moet worden verbeterd, houdt het opslaan tegen: het scherm zegt welke en waarom.

### Opslaan {#rules-save}

Je wijzigingen blijven in de wacht tot je op “**Opslaan**” klikt: dan gaan ze in één keer naar Discord. “**Wijzigingen verwerpen**” gaat terug naar de laatst opgeslagen versie. Het scherm van de Automod herinnert aan de niet-opgeslagen wijzigingen, met wie ze heeft gemaakt.

:::warning
RaidProtect heeft de machtiging **Server beheren** nodig om zijn AutoMod-regels aan te maken, en **Leden time-out geven** om de time-outs op te leggen.
:::

### Regels van andere beheerders {#rules-adopt}

RaidProtect wijzigt geen woordregels die door een beheerder of een andere bot zijn gemaakt. Ze staan in “**Regels van andere beheerders**”.

Kies er een in “**Een regel overnemen…**” om hem vanuit RaidProtect te beheren: hij wordt één regel, met zijn woorden, regexen, uitzonderingen en bericht, en het origineel wordt verwijderd zodra de regels van RaidProtect zijn aangemaakt.

## 🔗 Andere servers {#servers}

Het filter **Andere servers** bepaalt wat naar andere Discord-servers verwijst: **uitnodigingen**, **doorgestuurde berichten**, **kanaallinks** en **evenementlinks**, en ook de **servertags** die je leden tonen. Het blokkeert wildgroei aan reclame en concurrerende of kwaadaardige servers, zonder je partners te raken.

### Hoe werkt het? {#servers-working}

Drie gedragingen stel je apart in, elk met een van deze modi:

- “**Uitgeschakeld**”: er wordt niets gefilterd.
- “**Blokkeerlijst**”: de servers op de lijst worden geweigerd, de andere komen door.
- “**Toegestane lijst**”: alleen de servers op de lijst komen door, alle andere worden geweigerd.
- “**Alle geweigerd**”, alleen voor uitnodigingen: Discord weigert elke uitnodiging vóór het verzenden, zonder rekening te houden met je lijsten. Dit is de [kant-en-klare regel](#rules-catalog) “**Uitnodigingen**”.

| Gedrag | Wat er gebeurt als het wordt geweigerd |
|---|---|
| **Uitnodiging** | Het bericht met de uitnodiging wordt verwijderd. Links met `ptb.` en `canary.` tellen ook mee, en uitnodigingen die verstopt zitten in een embed, een component of een doorgestuurd bericht worden gelezen, net als berichten die achteraf zijn bewerkt. |
| **Doorgestuurd bericht of kanaallink** | Het bericht dat vanaf die server is doorgestuurd, of dat een link naar een van zijn kanalen of evenementen bevat, wordt verwijderd. |
| **Getoonde servertag** | Het lid wordt in **quarantaine** gezet met de [jailrol](./sanctions.mdx#jail). Die wordt opgeheven zodra het de tag weghaalt. |

Je eigen server komt altijd door, met welke uitnodiging ervan dan ook, en je team (machtigingen **Server beheren** of **Berichten beheren**) wordt nooit geviseerd. De uitnodigingen en tags van de servers van RaidProtect komen ook altijd door.

### Configuratie {#servers-config}

1. Klik in de Automod op “**Configureren**” naast “**Andere servers**”.
2. Schakel het filter in met de schakelaar rechtsboven en kies dan een modus voor elk gedrag.

<Settings start="serverRefs" />

#### Vriends- en groepsuitnodigingen <span className="badge-premium">Premium</span> {#servers-private}

Een uitnodiging voor een vriend of een privégroep leidt naar geen enkele server. Onderaan het scherm van de [lijsten](#servers-lists) bepaalt de kiezer “**Vriends- en groepsuitnodigingen**” apart wat ermee gebeurt, zodra de modus “**Uitnodiging**” niet op “**Uitgeschakeld**” staat:

- “**De lijst volgen**” *(standaard)*: ze komen door bij een blokkeerlijst en worden verwijderd bij een toegestane lijst.
- “**Altijd toegestaan**”: geaccepteerd, welke lijst ook.
- “**Altijd verwijderd**”: verwijderd, welke lijst ook.

Zonder Premium volgen ze altijd de lijst.

:::tip
Als je het scherm van een filter verlaat dat je hebt gewijzigd zonder het in te schakelen, stelt RaidProtect voor het in te schakelen voordat je weggaat (“**Uitgeschakeld laten**” is vooraf geselecteerd).
:::

### Sanctie {#servers-sanction}

Elk geweigerd bericht wordt verwijderd. Kies bij “**Sanctie voor verwijderde berichten**” ook een sanctie voor de auteur, of “**Alleen het bericht verwijderen**”. Kies voor een time-out, een mute, een jail of een ban ook de duur.

De sanctie geldt hooguit één keer per minuut per lid: een lid dat meerdere uitnodigingen achter elkaar plakt, wordt maar één keer gesanctioneerd.

Als de [AutoMod van Discord](./anti-spam.mdx#automod) het bericht al heeft geblokkeerd, valt er niets te verwijderen: wij passen onze sanctie alleen toe als die zwaarder is dan die van Discord.

### Uitzonderingen {#servers-ignored}

Het scherm “**Uitzonderingen**” bundelt wat het filter altijd laat doorgaan, maximaal 25 per kiezer:

- “**Genegeerde kanalen en categorieën**”: bijvoorbeeld je kanaal voor partnerschappen. Geen enkel bericht uit deze kanalen, hun threads of de kanalen van deze categorieën wordt verwijderd of gesanctioneerd. Aankondigingskanalen en forums kun je ook kiezen.
- “**Genegeerde rollen**”: geen enkel bericht van een lid met een van deze rollen wordt verwijderd of gesanctioneerd.
- “**Genegeerde leden**”: geen enkel bericht van deze leden wordt verwijderd of gesanctioneerd. Handig voor een teamlid dat de uitnodigingen van je partners plaatst zonder de machtiging Berichten beheren te hebben.

De controle van de getoonde **servertag** blijft actief in genegeerde kanalen: ze richt zich op het lid, niet op het kanaal waarin het schrijft.

### Serverlijsten {#servers-lists}

De lijsten hebben hun eigen scherm: klik in het scherm van het filter op “**Configureren**” naast “**Lijsten**”. Van boven naar beneden toont het de blokkeerlijst met haar twee schakelaars, de toegestane lijst met haar twee schakelaars en daarna de [vriends- en groepsuitnodigingen](#servers-private).

Elke lijst heeft haar eigen kiezer, “**Blokkeerlijst**” en “**Toegestane lijst**”, met het aantal servers dat erin staat. Een tweede kiezer toont de rest van de lijst voorbij 25 servers.

1. Kies in de kiezer van de lijst “**Servers toevoegen**”.
2. Plak een of meer uitnodigingen die nog geldig zijn (bijv. `discord.gg/voorbeeld`), gescheiden door komma's, spaties of regeleinden: de naam en de ID van elke server worden eruit gelezen. Een ID alleen wordt niet geaccepteerd. Een ongeldige of verlopen uitnodiging wordt gemeld zonder de andere te blokkeren.

Een server die er al op staat, wisselt gewoon van lijst. Om servers te verwijderen, selecteer je ze in de kiezer van hun lijst.

**Limieten:** 25 servers per lijst, 50 per lijst met [Premium](/nl/premium). Zonder Premium is de tweede kiezer grijs en kondigt hij de 25 extra plekken aan; een server die weer gratis wordt, behoudt zijn vermeldingen.

#### Schakelaars van de lijsten {#servers-switches}

Vier schakelaars vullen de lijsten aan zonder er plek in in te nemen. Elk leest als een vermelding van zijn lijst: “**Opnemen**” voegt hem toe, “**Verwijderen**” haalt hem weg. Onder de blokkeerlijst:

- “**18+-servers**”: weigert uitnodigingen naar een server die Discord als 18+ markeert.
- “**Servers met minder dan 1.000 leden**”: weigert uitnodigingen naar kleine servers.

Onder de toegestane lijst:

- “**Geverifieerde servers**”: accepteert uitnodigingen naar een server die door Discord is geverifieerd (merken, uitgevers, makers) en naar de officiële servers van Discord, zoals Discord Town Hall en Discord Developers.
- “**Servers met meer dan 10.000 leden**”: accepteert uitnodigingen naar grote servers.

De schakelaars van de blokkeerlijst doen alleen iets als “**Uitnodiging**” op de blokkeerlijst staat, en die van de toegestane lijst alleen als het op de toegestane lijst staat (geverifieerde servers gelden ook voor de andere gedragingen die op de toegestane lijst staan). Een schakelaar zonder effect meldt dat onder zijn naam. Doorgestuurde berichten, kanaallinks en tags bevatten alleen de ID van de server: de ledendrempels en 18+ gelden er niet voor. Je server en die van RaidProtect komen altijd door.

Met [Premium](/nl/premium) kun je de twee ledendrempels aanpassen: de knop “**Instellen**” vervangt “**Opnemen**” en opent een venster waarin je de schakelaar aanvinkt en het aantal leden invult (tot 1.000.000). Als je het leeg laat, krijgt de drempel weer zijn standaardwaarde: 1.000 voor kleine servers en 10.000 voor grote.

:::tip
Om alleen de uitnodigingen van je partners toe te staan, zet je “**Uitnodiging**” op “**Toegestane lijst**” en voeg je je partners toe aan de toegestane lijst. Een lege toegestane lijst weigert alle uitnodigingen naar andere servers.
:::

### Logs {#servers-logs}

Elke sanctie en elke quarantaine wordt vastgelegd in je [moderatielogs](./moderation.mdx#logs), met de betrokken server en het betrokken kanaal. Een bericht dat zonder sanctie is verwijderd (“**Alleen het bericht verwijderen**”) wordt ook vastgelegd. De sancties verschijnen in de [sanctiegeschiedenis](./sanctions.mdx), met de redenen “Uitnodiging voor een server geweigerd”, “Vrienden- of groepsuitnodiging geweigerd” (Premium), “Doorgestuurd bericht, kanaal- of evenementlink van een server geweigerd” of “Servertag geweigerd”.

## 👤 Ledenprofielen {#profile}

De regels **Ledenprofielen** herkennen namen die problemen geven: symbolen om bovenaan de ledenlijst te komen, gestileerde letters, andere alfabetten, of woorden en regexen naar keuze. Het lid wordt **door Discord in quarantaine gezet**: zolang de naam overeenkomt, kan het lid niet meer schrijven, reageren of een spraakkanaal betreden. De quarantaine wordt opgeheven zodra de naam verandert.

Discord accepteert maar **één profielregel per server**, van maximaal 10 regexen en 1.000 woorden. RaidProtect brengt al je profielregels daarin onder, tot **10 regels**: “**Profielregel van Discord**” toont de gebruikte ruimte. Met [Premium](/nl/premium) [past RaidProtect de regels die er niet in passen zelf toe](#profile-raidprotect).

Om ze te openen klik je in de Automod op “**Configureren**” naast “**Ledenprofielen**”.

<Settings start="profileRules" />

### Een regel toevoegen {#profile-add}

Kies het type regel in het menu “**Een regel toevoegen…**”:

| Type | Wat de regel herkent |
| --- | --- |
| **Woordenlijst** | Namen die een van de woorden bevatten. Dezelfde grenzen en dezelfde jokertekens als bij [berichten](#rules-add). |
| **Regex** | Namen waarin een van de regexen een fragment vindt. Maximaal 10, in het dialect van Discord. |
| **Hoisting** | Namen die met een symbool beginnen (`!`, `.`, `(`…) om bovenaan de ledenlijst te komen. |
| **Speciale tekens in de naam** | Namen in gestileerde letters (𝓐, Ⓐ, Ａ, ᴀ), die aan de zoekfunctie en de filters ontsnappen. |
| **Toegestane alfabetten in de naam** | Namen in een ander alfabet dan de gekozen (Latijns, Cyrillisch, Grieks, Hebreeuws, Arabisch, Koreaans, Japans, Chinees, Thai, Indiaas). Cijfers, leestekens en emoji's komen altijd door. |

De laatste drie zijn kant-en-klare regels, onderhouden door RaidProtect zoals die van de [berichten](#rules-catalog).

### Uitgezonderde rollen en hernoemrol {#profile-common}

Twee instellingen gelden voor al je profielregels. Je kiest ze bovenaan het scherm “**Ledenprofielen**”:

| Instelling | Effect |
| --- | --- |
| “**Vrijgestelde rollen**” | Hun leden worden nooit om hun naam in quarantaine gezet. Maximaal 20 rollen. |
| “**Hernoemrol**” | Wordt gegeven aan leden in quarantaine en weggehaald zodra hun naam is aangepast. Met de machtiging **Bijnaam wijzigen** kunnen ze hun naam zelf aanpassen. “**Maak er een voor mij aan**” maakt een rol aan die alleen deze machtiging heeft. |

:::warning
Om de hernoemrol te geven heeft RaidProtect de machtiging **Rollen beheren** nodig, en zijn rol moet boven de hernoemrol staan. Een rol met moderatiemachtigingen, of die door een integratie wordt beheerd, wordt nooit gegeven. Het scherm waarschuwt als er een probleem is.
:::

### Instellingen van een regel {#profile-settings}

Klik op een regel in “**Een regel bewerken…**” om haar naam, reden, toegestane woorden en, voor een woord- of regexregel, haar voorbeelden in te stellen. Een woord- of regexregel kan ook een “**Extra sanctie**” bovenop de quarantaine opleggen, met de reden als motief. “**Geen, alleen quarantaine**” sanctioneert niet. De kant-en-klare regels zetten in quarantaine, zonder sanctie.

Profielregels doorlopen dezelfde [controles](#rules-checks) en hetzelfde [opslaan](#rules-save) als de regels voor berichten.

### Automatisch hernoemen <span className="badge-premium">Premium</span> {#profile-rename}

Met [Premium](/nl/premium) kan RaidProtect zelf de bijnaam aanpassen van een lid in quarantaine, waardoor de quarantaine wordt opgeheven. De schakelaar “**Automatisch hernoemen**” staat op het scherm van elk van de drie kant-en-klare regels:

| Regel | Wat RaidProtect doet |
| --- | --- |
| **Hoisting** | Haalt de symbolen aan het begin van de bijnaam weg. |
| **Speciale tekens in de naam** | Vervangt gestileerde letters door gewone letters. |
| **Toegestane alfabetten in de naam** | Haalt de letters uit andere alfabetten weg, of neemt een andere naam van het lid over (de weergavenaam of de gebruikersnaam). |

Een lid wordt pas hernoemd nadat de regel het in quarantaine heeft gezet. Als er geen geschikte naam kan worden gevonden, krijgt het lid in plaats daarvan de [hernoemrol](#profile-common).

:::warning
RaidProtect heeft de machtiging **Bijnamen beheren** nodig om een lid te hernoemen. Zonder die machtiging is het hernoemen gepauzeerd en meldt het scherm dat.
:::

### Profielregels toegepast door RaidProtect <span className="badge-premium">Premium</span> {#profile-raidprotect}

Met [Premium](/nl/premium) kan een profielregel eigen uitgezonderde rollen hebben, naast die van alle regels: klik op het scherm van de regel op “**Bewerken**” naast “**Toegestane woorden & uitzonderingen**”. Discord kan dat niet, dus past RaidProtect deze regel zelf toe, net als de regels die niet in de profielregel van Discord passen.

De namen van leden worden gecontroleerd wanneer ze lid worden van de server en bij elke wijziging. Een geweigerde naam zet het lid in quarantaine met de [jailrol](./sanctions.mdx#jail), en die wordt opgeheven zodra de naam geen probleem meer geeft. Zonder ingestelde jailrol zetten deze regels niemand in quarantaine: het scherm meldt dat.

### Profielregel van een beheerder {#profile-adopt}

Als een beheerder of een andere bot de profielregel van de server al heeft gemaakt, neemt die de enige plaats in: je regels passen er niet bij zolang hij bestaat (met Premium [past RaidProtect ze toe](#profile-raidprotect)). Kies hem in “**De regel overnemen…**”: zijn woorden en regexen worden jouw regels, zijn uitgezonderde rollen gelden voortaan voor al je profielregels, en het origineel wordt bij het opslaan verwijderd, vlak voordat die van RaidProtect wordt aangemaakt.

## 🛡️ Filters van Discord {#discord}

De **Filters van Discord** zijn de drie filters van de AutoMod van Discord, ingesteld vanuit RaidProtect. Discord past ze zelf toe: het bericht wordt geblokkeerd voordat het wordt verzonden, en niemand ziet het.

- **Vermeldingsspam**: blokkeert een bericht dat te veel leden en rollen tegelijk vermeldt.
- **Spam**: blokkeert de berichten die Discord als spam herkent. Discord beslist zelf wat spam is.
- **Gemarkeerde woorden**: blokkeert de woorden uit de lijsten die Discord bijhoudt.

Om ze te openen klik je in de Automod op “**Configureren**” naast “**Filters van Discord**” en kies je een filter. Elk filter schakel je in met zijn schakelaar. Een filter dat nooit is ingesteld, staat standaard uit.

:::warning
RaidProtect heeft de machtiging **Server beheren** nodig om de AutoMod-regels van Discord aan te maken en te wijzigen.
:::

### Vermeldingsspam {#discord-mentions}

- “**Vermeldingen per bericht**”: kies maximaal 5, 10, 15, 20, 30 of 50 vermeldingen per bericht (standaard 20), of klik op “**Eigen**” voor een willekeurig aantal van 1 tot 50. Elk lid en elke rol telt één keer.
- “**Detectie van vermeldingsraids**”: Discord herkent ook vermeldingen die in een reeks over meerdere berichten worden verstuurd. Ze staat standaard aan.

### Gemarkeerde woorden {#discord-words}

- “**Lijsten van Discord**”: vink de lijsten aan die je wilt blokkeren: “**Grof taalgebruik**”, “**Seksuele inhoud**” en “**Scheldwoorden en beledigingen**”. De laatste twee zijn standaard aangevinkt.
- “**Toegestane woorden**”: woorden die nooit worden geblokkeerd, ook niet als ze op een lijst staan. Eén woord per regel of gescheiden door komma's, maximaal 60 tekens per woord en maximaal 1.000 woorden. De jokertekens `*` van Discord worden geaccepteerd.
- “**Door RaidProtect toegestane woorden**”: woorden die de lijsten van Discord ten onrechte blokkeren in de taal van de server. Voor het Frans staat een lijst “retard” (Frans voor “vertraging”) en alle vormen ervan toe. Vink de lijst aan in het venster met toegestane woorden. RaidProtect houdt deze lijsten bij: ze volgen de nieuwste versie met [Premium](/nl/premium), of wanneer je zonder Premium op “**Regels bijwerken**” klikt.
- “**Meest geblokkeerde woorden**” <span className="badge-premium">Premium</span>: de 20 woorden uit de lijsten van Discord die de afgelopen 30 dagen de meeste berichten hebben geblokkeerd. Kies ze in “**Toestaan**” om ze aan je toegestane woorden toe te voegen. RaidProtect bewaart alleen het woord, nooit het bericht.

### Gemeenschappelijke instellingen {#discord-common}

Elk filter heeft zijn eigen instellingen:

| Instelling | Effect |
|---|---|
| “**Uitzonderingen**” | De rollen (maximaal 20) en de kanalen of categorieën (maximaal 25) die het filter laat passeren. Een categorie dekt al haar kanalen. Discord staat niet toe één enkel lid vrij te stellen. |
| “**Bericht aan de auteur**” | Het bericht dat Discord toont aan de auteur van het geblokkeerde bericht. Laat het leeg om er geen te tonen. |
| “**Waarschuwingskanaal**” | Het kanaal waar Discord een waarschuwing plaatst met het geblokkeerde bericht. Zonder kanaal is er geen waarschuwing. |
| “**Sanctie**” | De RaidProtect-sanctie die wordt opgelegd wanneer Discord een bericht blokkeert: waarschuwing, time-out (standaard 10 minuten), mute, jail, kick, softban of ban. “**Geen, alleen bericht geblokkeerd**” legt geen sanctie op. |

Wijzigingen gaan naar Discord wanneer je opslaat.

### Regels die al in Discord bestaan {#discord-existing}

Discord accepteert maar één filter van elk type per server. Als je er al een hebt ingesteld in de serverinstellingen, neemt RaidProtect het over met zijn instellingen en zijn naam: het wijzigt het, het vervangt het nooit.

## Veelgestelde vragen {#faq}

### Hoe blokkeer ik links op mijn Discord-server?

Schakel in `/settings` > Bescherming > Automod > Links “**Links blokkeren**” in, voeg je [toegestane domeinen](#links-domains) toe en sla op. Wil je links doorlaten en alleen de gevaarlijke verwijderen, schakel dan de [linkanalyse](#links-scan) in.

### Kunnen mijn partners nog steeds hun uitnodiging delen?

Ja. Voeg ze toe aan de toegestane lijst van het filter Andere servers, of laat ze buiten de blokkeerlijst. Je kunt ook [het kanaal negeren](#servers-ignored) waarin je je partnerschappen plaatst.

### Wat gebeurt er als een lid de geweigerde tag weghaalt?

Zijn quarantaine wordt automatisch opgeheven.

### Worden moderators gefilterd?

Nee. Leden met de machtiging Server beheren of Berichten beheren worden nooit geviseerd door het filter Andere servers.
