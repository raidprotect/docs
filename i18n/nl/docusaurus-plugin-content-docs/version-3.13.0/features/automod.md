---
title: Automod
description: "De Automod van RaidProtect stelt de AutoMod van Discord in (vermeldingsspam, spam, gemarkeerde woorden, je eigen woorden, regexen en kant-en-klare regels) en verwijdert automatisch oplichtingsafbeeldingen, bestanden met geweigerde extensies en verwijzingen naar andere Discord-servers: uitnodigingen, doorgestuurde berichten, kanaal- of evenementlinks en servertags."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

De **Automod** van RaidProtect bundelt de filters die ongewenste inhoud automatisch verwijderen zodra die wordt geplaatst. Elk filter heeft zijn eigen sanctie voor de auteur van het bericht.

De filters verschijnen in de volgorde Afbeeldingen, Berichten, Andere servers, Bestanden en daarna Filters van Discord.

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

## ✉️ Berichten {#rules}

De regels **Berichten** blokkeren woorden, regexen of de [kant-en-klare regels](#rules-catalog) van RaidProtect in berichten. Net als de [Filters van Discord](#discord) lopen ze via de AutoMod van Discord: het bericht wordt geblokkeerd voordat het wordt verstuurd.

Discord accepteert maar 6 woordregels per server. RaidProtect brengt al je regels daarin onder, tot **100 regels**: “**Ruimte bij Discord**” toont hoeveel van de 6 er in gebruik zijn, ook die van andere beheerders of andere bots.

Om ze te openen klik je in de Automod op “**Configureren**” naast “**Berichten**”.

<Settings start="contentRules" />

### Een regel toevoegen {#rules-add}

Kies het type regel in het menu “**Een regel toevoegen…**”:

| Type | Wat de regel blokkeert |
| --- | --- |
| **Woordenlijst** | Berichten die een van de woorden bevatten. Eén woord of uitdrukking per regel, elk maximaal 60 tekens en maximaal 1.000 woorden. De jokertekens van Discord worden geaccepteerd: `woord*` blokkeert wat met „woord” begint, `*woord*` alles wat het bevat. |
| **Regex** | Berichten waarin de regex een fragment vindt. Je schrijft hem in het dialect van Discord (Rust), maximaal 260 tekens, zonder lookahead, lookbehind of terugverwijzingen. Een regex die Discord zou weigeren, wordt vóór het opslaan gemeld, met het fragment dat het probleem geeft. |
| **Vermeldingen** | Vermeldingen van leden en rollen in een bericht: allemaal behalve de gekozen, of alleen de gekozen (maximaal 25 leden en 25 rollen). De ping van een antwoord komt altijd door, en `@everyone` en `@here` vallen er niet onder. |
| **Kant-en-klare regel** | Zie [Kant-en-klare regels](#rules-catalog). |

Een woord- of regexregel vraagt minstens één **voorbeeld** van een bericht om te blokkeren: zie [Controles](#rules-checks).

### Kant-en-klare regels {#rules-catalog}

RaidProtect schrijft en onderhoudt deze regels voor je:

| Regel | Wat hij blokkeert |
| --- | --- |
| **Unicode-emoji's** | Unicode-emoji's (😀, 🎉…), vlaggen inbegrepen. Aangepaste emoji's van servers komen door. |
| **Toegestane alfabetten** | Berichten in een ander alfabet dan de gekozen (Latijns, Cyrillisch, Grieks, Hebreeuws, Arabisch, Koreaans, Japans, Chinees, Thai, Indiaas). Cijfers, leestekens en emoji's komen altijd door. |
| **Zalgo** | Tekst die overladen is met opgestapelde accenten en over de berichten ernaast heen loopt. |
| **Onzichtbare tekens** | Onzichtbare spaties die worden gebruikt om filters te omzeilen of lege berichten te sturen. |
| **Links** | Berichten met een link, ook gemaskeerde links. GIF's uit de kiezer en Discord-links vallen er ook onder: voeg `*tenor.com*` of `*discord.com/channels*` toe aan de toegestane woorden om ze door te laten. |
| **Opmaak** | De gekozen opmaak: grote koppen, kleine tekst, citaten, lijsten, codeblokken, spoilers, gemaskeerde links. |

Als een regel een nieuwe versie heeft, staat dat in de regel “**Versie**”. Zonder Premium klik je op “**Bijwerken**”. Met [Premium](/nl/premium) gaat hij vanzelf naar de nieuwste versie.

### Instellingen van een regel {#rules-settings}

Klik op een regel in “**Een regel bewerken…**” om in te stellen:

| Instelling | Effect |
| --- | --- |
| “**Toegestane woorden**” | Woorden die de regel nooit activeren, ook als ze een geblokkeerd woord bevatten. Maximaal 100, elk maximaal 60 tekens, jokertekens `*` geaccepteerd. |
| “**Uitzonderingen**” | De rollen (maximaal 20) en de kanalen of categorieën (maximaal 25) waarvan de berichten doorkomen. Een categorie dekt al haar kanalen. Discord kan geen afzonderlijk lid uitzonderen: een regel die een lid uitzondert, wordt niet toegepast. |
| “**Naam, bericht en reden**” | De naam van de regel, het bericht dat de auteur van het geblokkeerde bericht ziet in plaats van dat van Discord, en de reden die bij de sancties komt. Een eigen bericht voor de regel kost haar een van de 6 regels van Discord, die ze alleen deelt met regels die hetzelfde bericht hebben. |
| “**Sanctie**” | De sanctie van RaidProtect wanneer de regel een bericht blokkeert. Een nieuwe regel begint met een time-out van 10 minuten. “**Geen, alleen bericht geblokkeerd**” sanctioneert niet. |
| “**Voorbeelden**” | Berichten die de regel moet blokkeren, en andere, vergelijkbare, die hij moet doorlaten. Maximaal 10 in elke lijst. |

De regel “**Uitvoering**” zegt waar de regel draait: “**Discord, regel “Berichten”**”, of “**Niet toegepast**” met de reden (de 6 regels van Discord zijn vol, te veel uitzonderingen, een uitgezonderd lid, een patroon dat Discord niet kan lezen).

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

Kies er een in “**Een regel overnemen…**” om hem vanuit RaidProtect te beheren: de woorden, regexen, uitzonderingen en het bericht worden overgenomen, en het origineel wordt verwijderd zodra de regels van RaidProtect zijn aangemaakt. Voeg er een voorbeeld van een te blokkeren bericht aan toe: dat wordt gevraagd zodra de woorden of de regex veranderen.

## 🔗 Andere servers {#servers}

Het filter **Andere servers** bepaalt wat naar andere Discord-servers verwijst: **uitnodigingen**, **doorgestuurde berichten**, **kanaallinks** en **evenementlinks**, en ook de **servertags** die je leden tonen. Het blokkeert wildgroei aan reclame en concurrerende of kwaadaardige servers, zonder je partners te raken.

### Hoe werkt het? {#servers-working}

Drie gedragingen stel je apart in, elk met een van deze modi:

- “**Uitgeschakeld**”: er wordt niets gefilterd.
- “**Blokkeerlijst**”: de servers op de lijst worden geweigerd, de andere komen door.
- “**Toegestane lijst**”: alleen de servers op de lijst komen door, alle andere worden geweigerd.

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

### Kunnen mijn partners nog steeds hun uitnodiging delen?

Ja. Voeg ze toe aan de toegestane lijst van het filter Andere servers, of laat ze buiten de blokkeerlijst. Je kunt ook [het kanaal negeren](#servers-ignored) waarin je je partnerschappen plaatst.

### Wat gebeurt er als een lid de geweigerde tag weghaalt?

Zijn quarantaine wordt automatisch opgeheven.

### Worden moderators gefilterd?

Nee. Leden met de machtiging Server beheren of Berichten beheren worden nooit geviseerd door het filter Andere servers.
