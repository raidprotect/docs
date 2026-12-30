---
title: "Discord AutoMod: links, woorden en afbeeldingen filteren"
heading: "AutoMod: links, woorden en afbeeldingen filteren"
sidebar_label: Automod
description: "Blokkeer links, verboden woorden, uitnodigingen en oplichtingsafbeeldingen op je Discord-server met de AutoMod, ingesteld vanuit RaidProtect."
keywords: ["scheldwoorden", "beledigingen", "verboden woorden", "woordfilter", "woord blokkeren", "links blokkeren", "anti-link", "Discord-uitnodigingen", "reclame"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Een [oplichtingslink](/learn/discord-scams), een belediging of een uitnodiging voor een andere server kan op elk moment worden gepost, ook als er geen moderator aanwezig is. De **Automod** van RaidProtect verwijdert zulke berichten automatisch, met eigen filters en die van de **Discord AutoMod**, samengebracht op één scherm. Elk filter heeft een eigen sanctie voor de auteur van het bericht.

<InBrief>

- <BotIcon name="Filter" />**Waarvoor:** links, bestanden, woorden, uitnodigingen en bijnamen blokkeren die je niet wilt.
- <BotIcon name="ScamLens" />**Standaard:** het filter [Afbeeldingen](#images) staat aan. De andere schakel je in naar behoefte.
- <BotIcon name="Settings" />**Waar instellen:** <SettingsPath to={['Bescherming', 'Automod']} />

</InBrief>

## <BotIcon name="Filter" />Hoe werkt de Automod? {#working}

Twee tools hebben bijna dezelfde naam:

- **De AutoMod van Discord** is ingebouwd in Discord. Hij blokkeert het bericht **vóór het wordt verstuurd**: niemand ziet het. RaidProtect maakt en beheert zijn regels voor je.
- **De Automod van RaidProtect** is het scherm waar alle filters samenkomen. Voor filters die Discord niet biedt, leest RaidProtect het bericht en verwijdert het **direct na het versturen**.

Dit zijn de filters, in de volgorde van het scherm:

| Filter | Waar het op let | Wie past het toe |
| --- | --- | --- |
| [Afbeeldingen](#images) | Bekende oplichtingsafbeeldingen | RaidProtect |
| [Bestanden](#files) | Geweigerde extensies, zoals `.exe` | RaidProtect |
| [Links](#links) | Alle links, of alleen de gevaarlijke | Discord voor het blokkeren, RaidProtect voor de analyse |
| [Berichten](#rules) | Woorden, regex en kant-en-klare regels | Discord, en RaidProtect met <PremiumTag /> |
| [Andere servers](#servers) | Uitnodigingen, doorgestuurde berichten en servertags | RaidProtect, of Discord als alle uitnodigingen worden geweigerd |
| [Ledenprofielen](#profile) | Bijnamen die problemen geven | Discord, en RaidProtect met <PremiumTag /> |
| [Filters van Discord](#discord) | Spam, vermeldingsspam en gemarkeerde woorden | Discord |

## <BotIcon name="Settings" />De Automod instellen {#config}

1. Voer het [commando `/settings`](../setup.md#settings) uit.
2. Open het tabblad “**Bescherming**”.
3. Klik op “**Configureren**” naast “**Automod**”.
4. Klik op “**Configureren**” naast het filter dat je wilt instellen.

<Settings start="automod" />

Zolang een filter is uitgeschakeld, staat dat onderaan zijn scherm: “**Het filter is uitgeschakeld**: de regels hierboven gelden niet”, met een knop “**Inschakelen**”. Verlaat je het scherm van een filter dat je hebt gewijzigd zonder het in te schakelen, dan stelt RaidProtect voor het eerst in te schakelen (“**Uitgeschakeld laten**” is vooraf geselecteerd).

## <BotIcon name="ScamLens" />Oplichtingsafbeeldingen {#images}

Het filter **Afbeeldingen** staat **standaard aan**, zonder iets in te stellen.

<FeatureCard icon="ScamLens" to="/docs/features/scam-images">

ScamLens verwijdert bekende oplichtingsafbeeldingen (cryptofraude, nep-giveaways, valse casinopromoties) en sanctioneert de auteur. Lees hoe het werkt, hoe je de sanctie kiest en bekijk de catalogus met afbeeldingen.

</FeatureCard>

## <BotIcon name="Rules" />Bestandsextensies {#files}

Het filter **Bestandsextensies** verwijdert bestanden met een geweigerde extensie. Je kunt bepaalde extensies blokkeren (blokkeerlijst) of alleen bepaalde toestaan (toegestane lijst), voor de hele server of per kanaal.

- Je team (machtiging **Server beheren** of **Berichten beheren**) wordt nooit gecontroleerd.
- Bestanden in een doorgestuurd bericht tellen ook mee.
- Een thread volgt de regels van zijn kanaal.

### Configuratie {#files-config}

<SettingsPath to={['Bescherming', 'Automod', 'Bestanden']} />

1. Schakel het filter in met de schakelaar rechtsboven.
2. Kies onder “**Hele server**” een modus: “**Uitgeschakeld**”, “**Blokkeerlijst**” of “**Toegestane lijst**”.
3. Vink **groepen** aan: Uitvoerbaar, Afbeeldingen, Video's, Audio, Archieven, Documenten.
4. Voer indien nodig andere extensies in, gescheiden door komma's, bijvoorbeeld `exe, msi`. De punt is optioneel.

Een regel accepteert maximaal 50 losse extensies, bovenop de groepen.

<Settings start="files" />

:::warning
Een toegestane lijst zonder extensie accepteert geen enkel bestand: elk verstuurd bestand wordt verwijderd.
:::

### Regels per kanaal en per categorie {#files-channels}

De kiezer “**Een kanaal toevoegen, wijzigen of verwijderen**” doet alles:

- **Een regel toevoegen**: kies “**Kanaal toevoegen**”, daarna een kanaal, een thread of een categorie. Een categorieregel geldt voor al zijn kanalen.
- **Een regel wijzigen**: kies een kanaal waarvoor al een regel is ingesteld.
- **Een regel verwijderen**: kies de modus “**Verwijderen**”.

Regels worden bij elkaar opgeteld: een extensie die geen enkele regel noemt, komt door alle regels heen. Noemen meerdere regels dezelfde extensie, dan beslist **de meest specifieke**: kanaal, dan categorie, dan server. Een `.exe` die in een kanaal is toegestaan, komt bijvoorbeeld door ondanks de blokkeerlijst van de server.

| | Gratis | <PremiumTag /> |
|---|---|---|
| **Regels per kanaal** | 1 (het eerste ingestelde kanaal) | 20 kanalen of categorieën |
| **Categorieregel** | Nee | Ja |

Zonder Premium blijven de overtollige regels bewaard, maar zijn ze niet actief.

### Beschadigde bestanden {#files-disguised}

Een bestand dat is hernoemd om voor een afbeelding of video door te gaan (een `.exe` hernoemd naar `.png`) wordt herkend: Discord kan het niet als echte afbeelding lezen.

Een toegestane lijst weigert het altijd. De optie “**Beschadigde bestanden altijd weigeren**” verwijdert het ook in alle kanalen, zelfs zonder toegestane lijst.

### Sanctie {#files-sanction}

Elk geweigerd bestand wordt samen met zijn bericht verwijderd. Kies bij “**Sanctie voor verwijderde berichten**” ook een sanctie voor de auteur, of “**Alleen het bericht verwijderen**”. De sanctie geldt hooguit één keer per minuut per lid.

Elk verwijderd bericht wordt vermeld in je [moderatielogs](./moderation.mdx#logs), met het bestand, het kanaal en de extensie in kwestie. Sancties staan in de [sanctiegeschiedenis](./sanctions.mdx) met de reden “Bestand met een geweigerde extensie”.

### Uitzonderingen {#files-ignored}

Klik onderaan het scherm op “**Bewerken**” naast “**Uitzonderingen**” om de rollen en leden te kiezen wier bestanden altijd doorkomen, maximaal 25 per kiezer. Geef een kanaal liever [zijn eigen regel](#files-channels).

## <BotIcon name="Search" />Links {#links}

Het scherm **Links** bundelt alles wat met links in berichten te maken heeft. Er zijn twee manieren:

- **[Links blokkeren](#links-block)**: alle links worden geweigerd, behalve die je toestaat.
- **[Links analyseren](#links-scan)**: links komen door, en RaidProtect verwijdert alleen de problematische.

Je kunt beide inschakelen: de analyse controleert dan wat de blokkade doorlaat (vrijgestelde rollen en kanalen, toegestane domeinen). Eén lijst met [toegestane domeinen](#links-domains) geldt voor beide.

<SettingsPath to={['Bescherming', 'Automod', 'Links']} />

<Settings start="links" />

### Links blokkeren {#links-block}

Discord weigert elk bericht met een link, vóór het wordt verstuurd, behalve naar je [toegestane domeinen](#links-domains) en de [GIF-sites](#links-gifs).

Dit is de [kant-en-klare regel](#rules-catalog) “**Links**” van Berichten: ze heeft dezelfde instellingen (uitzonderingen, bericht aan de auteur, sanctie) en gaat naar Discord zodra je op “**Opslaan**” klikt.

#### GIF's {#links-gifs}

Een GIF die je in Discord kiest, is eigenlijk een link. De regel laat daarom **Tenor**, **Klipy**, **Giphy** en **Imgur** door. Wil je een van deze sites blokkeren, vink die dan uit bij “**Toegestane GIF- en afbeeldingssites**” en sla op.

### Linkanalyse {#links-scan}

RaidProtect volgt elke geplaatste link tot aan de bestemming, ook als hij is ingekort of zonder `https://` is geschreven, en vergelijkt hem met lijsten van kwaadaardige sites. Ook bewerkte berichten worden gecontroleerd. De analyse staat standaard uit.

<SettingsPath to={['Bescherming', 'Automod', 'Links', 'Linkanalyse']} />

1. Schakel de analyse in met de schakelaar rechtsboven.
2. Vink bij “**Verwijderde links**” aan wat RaidProtect verwijdert.
3. Kies bij “**Actie**” wat er daarna gebeurt.

<Settings start="linkScan" />

| Soort link | Wat eronder valt | Standaard |
| --- | --- | --- |
| **Gevaarlijke links** | Phishing, oplichting, virussen of IP-loggers, die het IP-adres van leden vastleggen. | Verwijderd |
| **Verdachte links** | Imiteren een bekende site of leiden op een vreemde manier door. Zonder bewijs: de site kan eerlijk zijn. | Gemeld |
| **Sites voor volwassenen** | Pornografie en erotiek. | Komen door |
| **Schokkende sites (gore)** | Echt geweld, verwondingen. | Komen door |
| **Gokken** <PremiumTag /> | Online casino's en weddenschappen. | Komen door |
| **Datingsites** <PremiumTag /> | Tinder, Badoo, Meetic en andere datingsites. | Komen door |
| **Piraterij** <PremiumTag /> | Illegaal gedeelde films, series, games en software. | Komen door |
| **Ingekorte links en doorverwijzingen** <PremiumTag /> | bit.ly en andere, of een link die naar een andere site leidt. | Komen door |

- Een gevaarlijke of verdachte link die je **uitvinkt**, wordt nog steeds aan je team gemeld.
- Sites voor volwassenen en schokkende sites blijven toegestaan in **18+-kanalen**.
- Een **ingekorte link** wordt altijd gevolgd: leidt hij naar een gevaarlijke site, dan wordt hij behandeld als gevaarlijke link, zonder Premium.

### Actie {#links-action}

De actie geldt voor alle aangevinkte links:

- “**Alleen het bericht verwijderen**”: het bericht verdwijnt, zonder sanctie.
- “**Verwijderen en een alert sturen**”: het bericht verdwijnt, en je team kiest de sanctie via de [alert](#links-alerts).
- **Een sanctie**: het bericht verdwijnt en de auteur wordt automatisch gesanctioneerd, met de duur die je kiest. Een lid krijgt hooguit één sanctie per minuut.

De auteur van een verwijderd bericht krijgt dat in het kanaal te horen via een kort bericht, dat na 8 seconden verdwijnt. Je kunt dit uitzetten bij “**Alerts**”.

### Alerts {#links-alerts}

Elke alert is een [melding](./reports.md): ze toont de link, het adres waar hij naartoe leidt en de reden. Je team neemt haar in behandeling en kan dan:

- een sanctie kiezen;
- het bericht verwijderen met “**Bericht verwijderen**” (machtiging **Berichten beheren**);
- de site voortaan laten passeren met “**Dit domein toestaan**” (machtiging **Server beheren**).

Alerts komen binnen in je [meldingskanaal](./reports.md#config-channel), of in je moderatielogs als je er geen hebt. Klik op “**Bewerken**” naast “**Alerts**” om een ander kanaal of de te vermelden rol te kiezen, of om niemand te vermelden. Er wordt maximaal één vermelding per 5 minuten verstuurd.

### Toegestane domeinen {#links-domains}

Dezelfde lijst geldt voor de blokkade en de analyse, subdomeinen inbegrepen. Schrijf de domeinen als `voorbeeld.nl`, één per regel of gescheiden door komma's. Elke wijziging geldt direct.

De analyse verwijdert nooit een toegestaan domein, maar blijft alert:

- staat het op een lijst met kwaadaardige sites, dan krijg je een alert;
- verwijst het door naar een andere site, dan wordt de bestemming gecontroleerd.

**Limieten:** 25 domeinen, 100 met <PremiumTag />.

### Uitnodigingen {#links-invites}

Discord-uitnodigingen stel je in bij [Andere servers](#servers), en het scherm Links herinnert aan wat ermee gebeurt. Als “**Links blokkeren**” aan staat:

- sorteert Andere servers ze met een lijst, dan laat de blokkade ze door en beslissen jouw lijsten;
- anders worden ze geblokkeerd zoals de andere links.

De optie “**Ook uitnodigingen blokkeren**”, in de regel Links, weigert ze allemaal, ook de uitnodigingen die je lijsten accepteren.

### Een link testen {#links-test}

Klik onderaan het scherm van de analyse op “**Link testen**” en plak het adres: RaidProtect volgt de link en zegt wat het ermee zou doen, zonder iets te verwijderen.

### Uitzonderingen {#links-ignored}

Standaard controleert de analyse noch je team (machtiging **Server beheren** of **Berichten beheren**) noch bots. Bij “**Uitzonderingen**” kun je:

- ze toch controleren, behalve de servereigenaar;
- kanalen, rollen en leden kiezen wier links altijd doorkomen.

Een bot wordt nooit gesanctioneerd, alleen zijn bericht wordt verwijderd.

### Geavanceerde instellingen <span className="badge-premium">Premium</span> {#links-advanced}

Met <PremiumTag /> heeft elk type link een eigen actie: melden, verwijderen, verwijderen en alert sturen, of verwijderen en sanctioneren. Je kiest ook welke thema's zijn toegestaan in 18+-kanalen.

## <BotIcon name="Custom" />Berichten {#rules}

De regels van **Berichten** blokkeren woorden, regex (tekstpatronen) of de [kant-en-klare regels](#rules-catalog) van RaidProtect. Net als de [Filters van Discord](#discord) lopen ze via de AutoMod van Discord: het bericht wordt geblokkeerd voordat het wordt verstuurd.

Discord accepteert maar **6 woordregels per server**. RaidProtect brengt al je regels daarin onder, tot **25 regels**. “**Ruimte bij Discord**” toont hoeveel van de 6 in gebruik zijn, ook door andere beheerders of bots. Met <PremiumTag /> past RaidProtect de regels die er niet in passen [zelf toe](#rules-raidprotect).

<SettingsPath to={['Bescherming', 'Automod', 'Berichten']} />

<Settings start="contentRules" />

### Een regel toevoegen {#rules-add}

Kies het type regel in het menu “**Een regel toevoegen…**”:

| Type | Wat de regel blokkeert |
| --- | --- |
| **Woordenlijst** | Berichten die een van de woorden of uitdrukkingen bevatten, één per regel. |
| **Regex** | Berichten waarin een van de regexen een fragment vindt, één regex per regel. Voor gevorderden: een slecht geschreven regex blokkeert gewone berichten. |
| **Vermeldingen** | Vermeldingen van leden en rollen in een bericht: alle behalve de gekozen, of alleen de gekozen. |
| **Kant-en-klare regel** | Zie [Kant-en-klare regels](#rules-catalog). |

- **Jokertekens:** `woord*` blokkeert alles wat met “woord” begint, `*woord*` alles wat het bevat.
- **Woorden en regex samen:** een woordregel kan ook regexen krijgen, en omgekeerd. Het scherm heeft een regel “**Geblokkeerde woorden**” en een regel “**Regex**”, en blokkeert het bericht zodra een van beide iets vindt.
- **Vermeldingen:** de ping van een antwoord komt altijd door, en `@everyone` en `@here` vallen er niet onder.
- **Voorbeeld:** een te blokkeren bericht wordt aangeraden, voor de [controles](#rules-checks).

Heb je meer dan 25 regels voor berichten, verwijder er dan een om een andere toe te voegen.

<details>
<summary>Limieten van de regels en syntaxis van regex</summary>

| Onderdeel | Limiet |
| --- | --- |
| **Geblokkeerde woorden** | 1.000 per regel, elk maximaal 60 tekens |
| **Regex** | 10 per regel, elk maximaal 260 tekens |
| **Leden en rollen van een regel Vermeldingen** | 25 leden en 25 rollen |
| **Toegestane woorden** | 100 per regel, elk maximaal 60 tekens |
| **Uitzonderingen** | 25 rollen en 25 kanalen of categorieën |
| **Voorbeelden** | 10 berichten om te blokkeren en 10 om door te laten |

Regexen worden geschreven in het dialect van Discord (Rust): zonder lookahead of lookbehind en zonder backreferences. Test ze eerst op [regex101](https://regex101.com/?flavor=rust). Een regex die Discord zou weigeren, wordt vóór het opslaan gemeld, met het betreffende fragment.

</details>

### Kant-en-klare regels {#rules-catalog}

RaidProtect schrijft en onderhoudt deze regels voor je:

| Regel | Wat hij blokkeert |
| --- | --- |
| **Unicode-emoji's** | Unicode-emoji's (😀, 🎉…), vlaggen inbegrepen. Aangepaste emoji's van servers komen door, net als de emoji's die je toevoegt bij “**Toegestane emoji's**”. |
| **Toegestane alfabetten** | Berichten in een ander alfabet dan de gekozen (Latijns, Cyrillisch, Grieks, Hebreeuws, Arabisch, Koreaans, Japans, Chinees, Thai, Indiaas). Cijfers, leestekens en emoji's komen altijd door. |
| **Zalgo** | Tekst die overladen is met opgestapelde accenten en over de berichten ernaast heen loopt. |
| **Onzichtbare tekens** | Onzichtbare spaties die worden gebruikt om filters te omzeilen of lege berichten te sturen. |
| **Links** | Berichten met een link, ook verborgen links en links zonder `https://` naar de domeinextensies die oplichters het vaakst gebruiken (`.top`, `.cfd`, `.sbs`, `.xin`…). |
| **Uitnodigingen** | Alle Discord-uitnodigingen, behalve het eigen adres van je server. |
| **Opmaak** | De gekozen opmaak: grote titels, kleine tekst, citaten, lijsten, codeblokken, spoilers, verborgen links. |

Twee van deze regels schakel je ook elders in de Automod in:

- **Links**, vanuit het scherm [Links](#links-block). Ze volgt je [toegestane domeinen](#links-domains) en laat [GIF's](#links-gifs) door, tenzij je hun site uitvinkt.
- **Uitnodigingen**, met de modus “**Alle geweigerd**” van [Andere servers](#servers-working).

Heeft een regel een nieuwe versie, dan staat dat op zijn regel “**Versie**”. Klik zonder Premium op “**Bijwerken**”. Met <PremiumTag /> gaat ze vanzelf naar de laatste versie.

### Instellingen van een regel {#rules-settings}

Klik op een regel in “**Een regel bewerken…**” om in te stellen:

| Instelling | Effect |
| --- | --- |
| “**Toegestane woorden & Uitzonderingen**” | De woorden, rollen en kanalen die de regel doorlaat. |
| “**Naam, bericht en reden**” | De naam van de regel, het bericht dat de auteur van het geblokkeerde bericht te zien krijgt in plaats van dat van Discord, en de reden die bij sancties hoort. |
| “**Sanctie**” | De RaidProtect-sanctie die wordt opgelegd als de regel een bericht blokkeert. Een nieuwe regel begint met een time-out van 10 minuten. “**Geen, alleen bericht geblokkeerd**” sanctioneert niet. |
| “**Voorbeelden**” | Berichten die de regel moet blokkeren, en andere, vergelijkbare, die hij moet doorlaten. Wordt een bericht dat moet doorkomen toch geblokkeerd, dan noemt het scherm het woord of de regex in kwestie. |

- **Toegestane woorden:** ze activeren de regel nooit, ook niet als ze een geblokkeerd woord bevatten. Jokertekens `*` zijn toegestaan. De regels Zalgo, Onzichtbare tekens en Opmaak hebben ze niet.
- **Uitzonderingen:** kies rollen en kanalen of categorieën, maximaal 25 van elk. Een categorie dekt al zijn kanalen. Een los lid kan niet worden vrijgesteld. Discord accepteert 20 rollen per regel: daarboven moet de regel [door RaidProtect worden toegepast](#rules-raidprotect).
- **Eigen bericht van een regel:** het kost een van de 6 regels van Discord, die alleen wordt gedeeld met regels met hetzelfde bericht.
- **Meerdere regels op hetzelfde bericht:** de zwaarste sanctie geldt.

### Zien waar een regel wordt toegepast {#rules-placement}

Onder de beschrijving van de regel staat het:

- “**Discord, regel “Berichten”**”: Discord past haar toe.
- “**RaidProtect**”: RaidProtect past haar toe, met <PremiumTag />.
- “**Niet toegepast**”, met de reden: de 6 regels van Discord zijn vol, te veel uitzonderingen, of een patroon dat Discord niet kan lezen.

Zijn de 6 regels van Discord vol, dan gaan de plaatsen naar de oudste regels. Zonder Premium meldt de lijst dat: schakel een regel uit die kan wachten, dan gaat zijn plaats bij het opslaan naar de volgende.

### Regels toegepast door RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

<PremiumCard only compact>

Een regel die niet bij Discord past, wordt door RaidProtect toegepast, met dezelfde woorden, dezelfde uitzonderingen en dezelfde sanctie. Dat gebeurt wanneer:

- de 6 woordregels van Discord vol zijn;
- de regel meer dan 20 rollen vrijstelt;
- Discord het patroon niet kan lezen;
- een [profielregel](#profile-raidprotect) eigen uitzonderingen heeft, of de profielregel van de server van een beheerder of een andere bot is.

Discord blokkeert een bericht voordat het wordt verstuurd. RaidProtect verwijdert het meteen erna, en controleert ook bewerkte berichten. Leden met de machtiging **Beheerder** of **Server beheren** worden nooit geraakt, net als bij Discord.

“**Uitvoeringsbudget**”, bovenaan de lijst, toont welk deel al door deze regels is gebruikt. Een regel die het budget zou overschrijden, wordt geweigerd: maak hem lichter, of schakel een andere uit. Wordt een regel te zwaar om te controleren, dan zet RaidProtect hem stil en zijn scherm meldt dat: wijzig zijn patroon om hem weer te starten.

Als de server Premium verliest, blijven deze regels bewaard, maar worden ze niet meer toegepast.

</PremiumCard>

### Controles vóór het opslaan {#rules-checks}

Vóór het opslaan test RaidProtect elke regel:

- **Op je voorbeelden**, bij elke wijziging: ze moet de te blokkeren berichten blokkeren en de andere doorlaten.
- **Op gewone berichten en bijnamen**, in meerdere talen. Zou ze er een merkbaar deel van blokkeren, dan waarschuwt RaidProtect je met voorbeelden en weigert het opslaan boven een bepaalde grens.
- **Ten opzichte van de andere regels**: een regel die alle berichten zou blokkeren, of die al dubbel bestaat, wordt geweigerd.

Een regel die moet worden gecorrigeerd, voorkomt het opslaan: het scherm zegt welke en waarom.

### Opslaan {#rules-save}

Je wijzigingen blijven in behandeling tot je op “**Opslaan**” klikt: ze gaan dan in één keer naar Discord. “**Wijzigingen verwerpen**” keert terug naar de laatst opgeslagen versie. Het scherm van de Automod herinnert aan niet-opgeslagen wijzigingen, en wie ze heeft gemaakt.

:::warning
RaidProtect heeft de machtiging **Server beheren** nodig om zijn AutoMod-regels aan te maken, en **Leden time-out geven** om de time-outs op te leggen.
:::

### Regels van andere beheerders {#rules-adopt}

RaidProtect wijzigt geen woordregels die door een beheerder of een andere bot zijn gemaakt. Ze staan in “**Regels van andere beheerders**”.

Kies er een bij “**Een regel overnemen…**” om haar vanuit RaidProtect te beheren: ze wordt één regel, met haar woorden, regexen, uitzonderingen en bericht, en de originele wordt verwijderd zodra de regels van RaidProtect zijn aangemaakt.

Vindt een overgenomen regel geen plaats bij Discord, dan waarschuwt het scherm dat de originele wordt verwijderd zonder te worden vervangen: maak ruimte voor haar, of laat haar los om de originele te houden.

## <BotIcon name="Invite" />Andere servers {#servers}

Het filter **Andere servers** bepaalt wat naar andere Discord-servers verwijst: **uitnodigingen**, **doorgestuurde berichten**, **kanaallinks** en **evenementlinks**, en ook de **servertags** die je leden tonen. Het blokkeert wildgroei aan reclame en concurrerende of kwaadaardige servers, zonder je partners te raken.

### Hoe werkt het? {#servers-working}

Drie gedragingen worden apart ingesteld:

| Gedrag | Wat er gebeurt als het wordt geweigerd |
|---|---|
| **Uitnodiging** | Het bericht met de uitnodiging wordt verwijderd. |
| **Doorgestuurd bericht of kanaallink** | Het bericht dat vanaf die server is doorgestuurd, of dat een link naar een van zijn kanalen of evenementen bevat, wordt verwijderd. |
| **Getoonde servertag** | Het lid wordt in **quarantaine** gezet met de [jailrol](./sanctions.mdx#jail). Die wordt opgeheven zodra het de tag weghaalt. |

Elk volgt een van deze modi:

| Modus | Effect |
|---|---|
| “**Uitgeschakeld**” | Er wordt niets gefilterd. |
| “**Blokkeerlijst**” | De servers op de lijst worden geweigerd, de rest komt door. |
| “**Toegestane lijst**” | Alleen de servers op de lijst komen door, alle andere worden geweigerd. |
| “**Alle geweigerd**”, alleen voor uitnodigingen | Discord weigert elke uitnodiging vóór het versturen, zonder rekening te houden met je lijsten. Dit is de [kant-en-klare regel](#rules-catalog) “**Uitnodigingen**”. |

**Wat wordt gelezen.** Uitnodigingslinks met `ptb.` en `canary.` tellen ook mee. Uitnodigingen verborgen in een embed, een component of een doorgestuurd bericht worden gelezen, net als achteraf bewerkte berichten.

**Wat altijd doorkomt.** Je eigen server, via elke uitnodiging ervan, en de uitnodigingen en tags van de servers van RaidProtect. Je team (machtiging **Server beheren** of **Berichten beheren**) wordt nooit gecontroleerd.

### Configuratie {#servers-config}

<SettingsPath to={['Bescherming', 'Automod', 'Andere servers']} />

Schakel het filter in met de schakelaar rechtsboven en kies dan een modus voor elk gedrag.

<Settings start="serverRefs" />

:::tip
Om alleen de uitnodigingen van je partners toe te staan, zet je “**Uitnodiging**” op “**Toegestane lijst**” en voeg je je partners toe aan de toegestane lijst. Een lege toegestane lijst weigert alle uitnodigingen naar andere servers.
:::

### Serverlijsten {#servers-lists}

<SettingsPath to={['Bescherming', 'Automod', 'Andere servers', 'Lijsten']} />

Dit scherm bundelt, van boven naar beneden, de blokkeerlijst en zijn twee [schakelaars](#servers-switches), de toegestane lijst en zijn twee schakelaars, en dan de [vriends- en groepsuitnodigingen](#servers-private). Elke lijst heeft zijn eigen kiezer, “**Blokkeerlijst**” en “**Toegestane lijst**”, met het aantal servers dat erin staat.

1. Kies in de kiezer van de lijst “**Servers toevoegen**”.
2. Plak een of meer nog geldige uitnodigingen (bijv. `discord.gg/voorbeeld`), gescheiden door komma's, spaties of nieuwe regels.

RaidProtect leest de naam en de id van elke server af. Een losse id wordt niet geaccepteerd. Een ongeldige of verlopen uitnodiging wordt gemeld zonder de andere te blokkeren. Staat een server al op de andere lijst, dan verhuist hij naar deze lijst.

Selecteer servers in de kiezer van hun lijst om ze te verwijderen.

**Limieten:** 25 servers per lijst, 50 per lijst met <PremiumTag />. Een tweede kiezer toont de rest van de lijst boven 25 servers. Zonder Premium is hij grijs en kondigt hij de 25 extra plaatsen aan. Een server die terug naar gratis gaat, behoudt zijn items.

#### Schakelaars van de lijsten {#servers-switches}

Vier schakelaars vullen de lijsten aan zonder er plaats in te nemen. Elk leest als een item van zijn lijst: “**Opnemen**” voegt toe, “**Verwijderen**” haalt weg.

| Schakelaar | Lijst | Effect op uitnodigingen |
|---|---|---|
| “**18+-servers**” | Blokkeerlijst | Weigert uitnodigingen naar een server die Discord als 18+ markeert. |
| “**Servers met minder dan 1.000 leden**” | Blokkeerlijst | Weigert uitnodigingen naar kleine servers. |
| “**Geverifieerde servers**” | Toegestane lijst | Accepteert uitnodigingen naar een door Discord geverifieerde server (merken, uitgevers, makers) en de officiële servers van Discord, zoals Discord Town Hall en Discord Developers. |
| “**Servers met meer dan 10.000 leden**” | Toegestane lijst | Accepteert uitnodigingen naar grote servers. |

De schakelaars van de blokkeerlijst werken alleen als “**Uitnodiging**” op de blokkeerlijst staat, en die van de toegestane lijst alleen als hij op de toegestane lijst staat. Een schakelaar zonder effect meldt dat onder zijn naam.

Doorgestuurde berichten, kanaallinks en tags bevatten alleen de id van de server: de ledendrempels en 18+ gelden daar niet. Geverifieerde servers gelden wel ook voor de andere gedragingen die op de toegestane lijst staan.

Met <PremiumTag /> zijn de twee ledendrempels aan te passen: de knop “**Instellen**” vervangt “**Opnemen**” en opent een venster waar je de schakelaar aanvinkt en het aantal leden invoert (tot 1.000.000). Blijft het leeg, dan geldt de standaardwaarde: 1.000 voor kleine servers en 10.000 voor grote.

#### Vriends- en groepsuitnodigingen <span className="badge-premium">Premium</span> {#servers-private}

Een privé-vriendschaps- of groepsuitnodiging leidt naar geen enkele server. Onderaan het scherm met de lijsten regelt de kiezer “**Vriends- en groepsuitnodigingen**” hun lot apart, zodra de modus “**Uitnodiging**” niet op “**Uitgeschakeld**” staat:

- “**De lijst volgen**” *(standaard)*: ze komen door bij een blokkeerlijst en worden verwijderd bij een toegestane lijst.
- “**Altijd toegestaan**”: geaccepteerd, welke lijst ook.
- “**Altijd verwijderd**”: verwijderd, welke lijst ook.

Zonder Premium volgen ze altijd de lijst.

### Sanctie {#servers-sanction}

Elk geweigerd bericht wordt verwijderd. Kies bij “**Sanctie voor verwijderde berichten**” ook een sanctie voor de auteur, of “**Alleen het bericht verwijderen**”. Kies voor een time-out, een jail of een ban ook de duur.

De sanctie geldt hooguit één keer per minuut per lid: een lid dat meerdere uitnodigingen achter elkaar plakt, wordt maar één keer gesanctioneerd.

Als de [AutoMod van Discord](./anti-spam.mdx#automod) het bericht al heeft geblokkeerd, valt er niets te verwijderen: wij passen onze sanctie alleen toe als die zwaarder is dan die van Discord.

### Uitzonderingen {#servers-ignored}

Het scherm “**Uitzonderingen**” bundelt wat het filter altijd doorlaat, maximaal 25 per kiezer. De betreffende berichten worden niet verwijderd of gesanctioneerd:

- “**Genegeerde kanalen en categorieën**”: alle berichten in deze kanalen, hun threads en de kanalen van deze categorieën. Bijvoorbeeld je partnerschapskanaal. Aankondigingskanalen en forums kunnen ook worden gekozen.
- “**Genegeerde rollen**”: alle berichten van een lid met een van deze rollen.
- “**Genegeerde leden**”: alle berichten van deze leden. Handig voor een teamlid dat de uitnodigingen van je partners plaatst zonder de machtiging Berichten beheren.

De controle van de getoonde **servertag** blijft actief in genegeerde kanalen: ze richt zich op het lid, niet op het kanaal waarin het schrijft.

### Logs {#servers-logs}

Elke sanctie en elke quarantaine wordt vermeld in je [moderatielogs](./moderation.mdx#logs), met de betreffende server en het kanaal. Een bericht dat zonder sanctie is verwijderd (“**Alleen het bericht verwijderen**”) wordt ook vermeld.

Sancties staan in de [sanctiegeschiedenis](./sanctions.mdx), met een van deze redenen:

- “Uitnodiging naar een geweigerde server”;
- “Vriends- of groepsuitnodiging geweigerd” <PremiumTag />;
- “Doorgestuurd bericht of kanaallink van een geweigerde server”;
- “Tag van een geweigerde server”.

## <BotIcon name="User" />Ledenprofielen {#profile}

De regels van **Ledenprofielen** herkennen problematische namen: symbolen om bovenaan de ledenlijst te komen, gestileerde letters, andere alfabetten, of woorden en regexen naar keuze.

Het lid wordt **door Discord in quarantaine gezet**: zolang zijn naam overeenkomt, kan het niet meer schrijven, reageren of een spraakkanaal betreden. De quarantaine wordt opgeheven zodra het van naam verandert.

Discord accepteert maar **één profielregel per server**, met maximaal 10 regexen en 1.000 woorden. RaidProtect brengt al je profielregels daarin onder, tot **10 regels**: “**Profielregel van Discord**” toont de gebruikte plaats. Met <PremiumTag /> past RaidProtect de regels die er niet in passen [zelf toe](#profile-raidprotect).

<SettingsPath to={['Bescherming', 'Automod', 'Ledenprofielen']} />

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

Klik op een regel in “**Een regel bewerken…**” om zijn naam, reden, toegestane woorden en, voor een woord- of regexregel, zijn voorbeelden in te stellen.

Een woord- of regexregel kan ook een “**Extra sanctie**” opleggen naast de quarantaine, met de reden als motief. “**Geen, alleen de quarantaine**” sanctioneert niet. De kant-en-klare regels zetten in quarantaine, zonder sanctie.

Profielregels doorlopen dezelfde [controles](#rules-checks) en hetzelfde [opslaan](#rules-save) als de regels voor berichten.

### Automatisch hernoemen <span className="badge-premium">Premium</span> {#profile-rename}

Met <PremiumTag /> kan RaidProtect de bijnaam van een lid in quarantaine zelf corrigeren, waarmee de quarantaine wordt opgeheven. De schakelaar “**Automatisch hernoemen**” staat op het scherm van elk van de drie kant-en-klare regels:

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

Met <PremiumTag /> kan een profielregel eigen vrijgestelde rollen hebben, bovenop die van alle regels: klik op “**Bewerken**” naast “**Toegestane woorden & Uitzonderingen**” op het scherm van de regel. Discord kan dat niet, dus RaidProtect past deze regel zelf toe, net als die welke niet in de profielregel van Discord passen.

De naam van leden wordt gecontroleerd bij hun komst en bij elke wijziging. Een geweigerde naam zet het lid in quarantaine met de [jailrol](./sanctions.mdx#jail), en die wordt opgeheven zodra de naam geen probleem meer is. Is er geen jailrol ingesteld, dan zetten deze regels niemand in quarantaine: het scherm meldt dat.

### Profielregel van een beheerder {#profile-adopt}

Heeft een beheerder of een andere bot de profielregel van de server al gemaakt, dan neemt die de enige plaats in: je regels passen er niet in zolang hij bestaat. Met <PremiumTag /> past [RaidProtect ze](#profile-raidprotect) toch toe.

Kies hem om hem over te nemen bij “**De regel overnemen…**”:

- zijn woorden en regexen worden jouw regels;
- zijn vrijgestelde rollen worden die van al je profielregels;
- de originele wordt bij het opslaan verwijderd, vlak vóór de aanmaak van die van RaidProtect.

## <BotIcon name="Discord" />Filters van Discord {#discord}

De **Filters van Discord** zijn de drie filters van de AutoMod van Discord, ingesteld vanuit RaidProtect. Discord past ze zelf toe: het bericht wordt geblokkeerd voordat het wordt verzonden, en niemand ziet het.

- **Vermeldingsspam**: blokkeert een bericht dat te veel leden en rollen tegelijk vermeldt.
- **Spam**: blokkeert de berichten die Discord als spam herkent. Discord beslist zelf wat spam is.
- **Gemarkeerde woorden**: blokkeert de woorden uit de lijsten die Discord bijhoudt.

<SettingsPath to={['Bescherming', 'Automod', 'Filters van Discord']} />

Kies een filter en schakel het in met zijn schakelaar. Een filter dat nooit is ingesteld, begint uitgeschakeld. RaidProtect heeft de machtiging **Server beheren** nodig om de AutoMod-regels van Discord aan te maken en te wijzigen.

### Vermeldingsspam {#discord-mentions}

- “**Vermeldingen per bericht**”: kies maximaal 5, 10, 15, 20, 30 of 50 vermeldingen per bericht (standaard 20), of klik op “**Eigen**” voor een willekeurig aantal van 1 tot 50. Elk lid en elke rol telt één keer.
- “**Detectie van vermeldingsraids**”: Discord herkent ook vermeldingen die in een reeks over meerdere berichten worden verstuurd. Ze staat standaard aan.

### Gemarkeerde woorden {#discord-words}

- “**Lijsten van Discord**”: vink de lijsten aan die je wilt blokkeren: “**Grof taalgebruik**”, “**Seksuele inhoud**” en “**Scheldwoorden en beledigingen**”. De laatste twee zijn standaard aangevinkt.
- “**Toegestane woorden**”: woorden die nooit worden geblokkeerd, ook niet als ze op een lijst staan. Eén woord per regel of gescheiden door komma's, maximaal 60 tekens per woord en maximaal 1.000 woorden. De jokertekens `*` van Discord worden geaccepteerd.
- “**Meest geblokkeerde woorden**” <PremiumTag />: de 20 woorden uit de lijsten van Discord die de afgelopen 30 dagen de meeste berichten hebben geblokkeerd. Kies ze bij “**Toestaan**” om ze aan je toegestane woorden toe te voegen. RaidProtect bewaart alleen het woord, nooit het bericht.

#### Woorden toegestaan door RaidProtect {#discord-allowed-words}

De lijsten van Discord blokkeren sommige woorden ten onrechte in de taal van de server. De optie “**Door RaidProtect toegestane woorden**” laat ze door: in het Frans staat op een lijst dat “retard” en al zijn vormen zijn toegestaan. Vink haar aan in het venster met toegestane woorden.

RaidProtect houdt deze lijsten bij: ze volgen de laatste versie met <PremiumTag />, of wanneer je zonder Premium op “**Regels bijwerken**” klikt.

### Gemeenschappelijke instellingen {#discord-common}

Elk filter heeft zijn eigen instellingen:

| Instelling | Effect |
|---|---|
| “**Uitzonderingen**” | De rollen (maximaal 20) en de kanalen of categorieën (maximaal 25) die het filter laat passeren. Een categorie dekt al haar kanalen. Discord staat niet toe één enkel lid vrij te stellen. |
| “**Bericht aan de auteur**” | Het bericht dat Discord toont aan de auteur van het geblokkeerde bericht. Laat het leeg om er geen te tonen. |
| “**Waarschuwingskanaal**” | Het kanaal waar Discord een waarschuwing plaatst met het geblokkeerde bericht. Zonder kanaal is er geen waarschuwing. |
| “**Sanctie**” | De RaidProtect-sanctie die wordt opgelegd wanneer Discord een bericht blokkeert: waarschuwing, time-out (standaard 10 minuten), jail, kick, softban of ban. “**Geen, alleen bericht geblokkeerd**” legt geen sanctie op. |

Wijzigingen gaan naar Discord wanneer je opslaat.

### Regels die al in Discord bestaan {#discord-existing}

Discord accepteert maar één filter van elk type per server. Als je er al een hebt ingesteld in de serverinstellingen, neemt RaidProtect het over met zijn instellingen en zijn naam: het wijzigt het, het vervangt het nooit.

## Veelgestelde vragen {#faq}

### Hoe blokkeer ik links op mijn Discord-server?

Schakel in `/settings` > Bescherming > Automod > Links “**Links blokkeren**” in, voeg je [toegestane domeinen](#links-domains) toe en sla op. Wil je links doorlaten en alleen de gevaarlijke verwijderen, schakel dan de [linkanalyse](#links-scan) in.

### Hoe verbied ik woorden op Discord?

Voeg in `/settings` > Bescherming > Automod > Berichten een regel “**Woordenlijst**” toe, schrijf één woord per regel en sla op. Discord blokkeert het bericht dan vóór het wordt verstuurd. Voor beledigingen en seksuele inhoud kun je ook de kant-en-klare lijsten van Discord inschakelen bij [Gemarkeerde woorden](#discord-words).

### Hoe blokkeer ik uitnodigingen naar andere Discord-servers?

Schakel het filter [Andere servers](#servers) in en zet “**Uitnodiging**” op “**Alle geweigerd**”: Discord weigert dan elke uitnodiging vóór het versturen. Wil je bepaalde servers doorlaten, kies dan “**Toegestane lijst**” en voeg ze toe aan de lijst.

### Wat is het verschil tussen de AutoMod van Discord en de Automod van RaidProtect?

De AutoMod van Discord is ingebouwd in Discord en blokkeert een bericht vóór het wordt verstuurd. De Automod van RaidProtect stelt deze filters voor je in en voegt er eigen aan toe: oplichtingsafbeeldingen, bestandsextensies, linkanalyse en het sorteren van uitnodigingen. RaidProtect verwijdert het bericht dan direct na het versturen.

### Waarom blokkeert de AutoMod een bericht niet?

Discord controleert nooit leden met de machtiging Beheerder of Server beheren: test met een account zonder die machtigingen. Controleer daarna of je op “**Opslaan**” hebt geklikt, of de rol of het kanaal niet bij de uitzonderingen staat, en of de regel niet als “[**Niet toegepast**](#rules-placement)” is gemarkeerd.

### Is de Automod van RaidProtect gratis?

Ja, alle filters zijn gratis te gebruiken. [Premium](/premium) voegt vooral hogere limieten toe (domeinen, servers, regels per kanaal), andere soorten links om te verwijderen, automatisch hernoemen en regels die niet bij Discord passen.

### Mogen mijn partners nog steeds hun uitnodiging delen?

Ja. Voeg ze toe aan de toegestane lijst van het filter Andere servers, of laat ze buiten de blokkeerlijst. Je kunt ook [het kanaal negeren](#servers-ignored) waarin je je partnerschappen plaatst.

### Wat gebeurt er als een lid de geweigerde tag weghaalt?

Zijn quarantaine wordt automatisch opgeheven.

### Worden moderators gefilterd?

Nee. Leden met de machtiging Server beheren of Berichten beheren worden nooit geviseerd door het filter Andere servers.
