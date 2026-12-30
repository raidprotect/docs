---
title: "Discord HoneyPot: valkanaal tegen spammers"
heading: "HoneyPot: een valkanaal tegen spammers"
sidebar_label: HoneyPot
description: "Maak een valkanaal op je Discord-server: gehackte accounts en spambots die erin schrijven worden gesanctioneerd en hun berichten verwijderd."
keywords: ["valkanaal", "bot-val", "lokaaskanaal", "honingpot", "spambots vangen"]
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Een [gehackt account](/learn/token-grabber) of een spambot plaatst vaak hetzelfde bericht in alle kanalen van een Discord-server. De **HoneyPot** van RaidProtect gebruikt dat om ze te vangen: een antispam-valkanaal waar **[niemand in mag schrijven](/learn/honeypot-warming)**. Je echte leden mijden het, en wie er toch iets plaatst, wordt automatisch gesanctioneerd.

<HoneypotMockup />

<InBrief>

- <BotIcon name="HoneyPotWhite" />**Waarvoor:** [gehackte accounts](/learn/hacked-account) en bots vangen die links of tekst spammen.
- <BotIcon name="Sanctions" />**Standaard:** eenmaal ingeschakeld past hij direct een softban toe.
- <BotIcon name="Settings" />**Waar je het instelt:** <SettingsPath to={['Bescherming', 'HoneyPot']} />

</InBrief>

## <BotIcon name="HoneyPotWhite" />Hoe werkt het valkanaal? {#working}

Als je de HoneyPot inschakelt, maakt RaidProtect **helemaal bovenaan je server** een tekstkanaal met een duidelijke, willekeurig gekozen naam. Dit kanaal heeft drie kenmerken:

- **Iedereen kan er schrijven**, ook leden die de captcha nog niet hebben voltooid en leden met de [Jail-rol](./sanctions.mdx#jail). Dat is bewust zo: een gehackt account of een bot mag de val niet kunnen ontwijken.
- Bij het aanmaken van het kanaal wordt een **waarschuwingsbericht** geplaatst (“STUUR HIER GEEN BERICHTEN”), met een knop “**Translate**” zodat iedereen het in zijn eigen taal kan lezen.
- Een **teller van gemarkeerde accounts** verschijnt als knop naast “**Translate**” zodra het eerste account is gevangen.

Zodra een lid in dit kanaal iets plaatst:

1. RaidProtect past de **sanctie toe die je hebt gekozen** (ban, softban, kick, time-out of jail), zonder het lid een privébericht te sturen.
2. De **berichten die dit lid in de laatste 10 minuten heeft verstuurd** worden op de hele server verwijderd, om de spam te stoppen als die zich al over andere kanalen heeft verspreid.
3. De actie wordt toegevoegd aan de logs van de automatische moderatie (reden: *Spam via gecompromitteerd gebruikersaccount*).

Als je een [wachttijd vóór sanctie](#grace) hebt gekozen, krijgt het lid eerst de kans om te zeggen dat het een vergissing was.

## <BotIcon name="Settings" />De HoneyPot instellen {#config}

1. Gebruik de [opdracht `/settings`](../setup.md#settings).
2. Open het tabblad “**Bescherming**”.
3. Klik op “**Instellen**” naast “**HoneyPot**”.
4. Klik rechtsboven op “**Inschakelen**”: RaidProtect maakt het kanaal aan, stelt de machtigingen in en plaatst het waarschuwingsbericht.

<Settings start="honeypot" />

Zodra het kanaal is aangemaakt, kun je:

- **Het kanaal opnieuw aanmaken** (knop naast “**HoneyPot-kanaal**”): verwijdert het oude kanaal en maakt een nieuw kanaal met een nieuwe naam. Handig als je denkt dat een lid de naam van het valkanaal heeft doorgegeven om andere accounts te helpen het te vermijden.
- **Uitschakelen** (schakelaar rechtsboven): verwijdert het kanaal en stopt de functie.

:::warning Vereiste machtigingen
RaidProtect heeft de machtigingen `Kanalen beheren` en `Leden bannen` nodig. Zonder deze machtigingen verschijnt er een foutmelding en blijven de knoppen grijs.
:::

### Het scherm openen met /honeypot {#command}

Het commando `/honeypot` opent dit scherm direct, zonder via `/settings` te gaan.

<Command name="/honeypot" />

### De sanctie kiezen {#sanction}

<SettingsPath to={['Bescherming', 'HoneyPot', 'Toegepaste sanctie']} />

Standaard past de HoneyPot een **Softban** toe. Dat is een goed compromis: het ruimt de berichten op en zet het gehackte account van de server, maar de rechtmatige eigenaar kan terugkomen zodra het account beveiligd is. Andere [sancties](/learn/discord-sanctions) zijn beschikbaar:

| Sanctie | Effect | Aangeboden duren | Beschikbaarheid |
|---|---|---|---|
| **Ban** | Zet het lid van de server en wist zijn recente berichten. Tijdelijk (standaard 1 dag). | Permanent, 1 dag, 7 dagen, 30 dagen | Gratis |
| **Softban** | Bant en unbant: wist de berichten, maar het lid kan terugkomen | Geen | Gratis |
| **Kick** | Zet het lid van de server, dat vrij kan terugkomen | Geen | <PremiumTag /> |
| **Time-out** | Belet het lid te schrijven voor een gekozen tijd (maximaal 28 dagen zonder Mute-rol) | 5 minuten, 1 uur, 1 dag, 28 dagen | <PremiumTag /> |
| **Jail** | Geeft de op je server ingestelde [Jail-rol](./sanctions.mdx#jail) | Permanent, 1 uur, 1 dag, 7 dagen | <PremiumTag /> |

Kies bij sancties met een duur die in de keuzelijst “**Duur**” (standaard 1 dag), of “**Aangepaste waarde**” om je eigen duur in te voeren (bijvoorbeeld `5m`, `1h`, `2d`; minimaal 1 minuut). De keuzelijst is grijs bij Softban en Kick.

Een **permanente** ban of jail wordt niet vanzelf opgeheven. Wijzig je de sanctie, dan blijft de gekozen duur behouden als dat kan (een permanente sanctie wordt geen time-out).

Alleen **Ban** en **Softban** laten Discord de berichten van het gehackte account **overal op de server** in één keer zelf verwijderen.

<PremiumCard only>

Bij de andere sancties (Kick, Time-out, Jail) verwijdert RaidProtect de berichten zelf.

</PremiumCard>

:::info Wanneer de sanctie verandert
- Een **Jail** zonder ingestelde rol wordt een **Time-out**. De keuzelijst geeft dat onder de sanctie aan.
- Als je server een [Mute-rol](./sanctions.mdx#mute) heeft, loopt een time-out die langer is dan je [mutedrempel](./sanctions.mdx#mute-threshold) via die rol.
- Als je server Premium verliest, wordt een Premium-sanctie bij de volgende activering automatisch een **Softban**.
:::

### Wachttijd vóór sanctie {#grace}

<SettingsPath to={['Bescherming', 'HoneyPot', 'Wachttijd vóór sanctie']} />

Een goedwillend lid kan per vergissing in de HoneyPot schrijven. De **wachttijd vóór sanctie** geeft het de tijd om dat te melden voordat het wordt gesanctioneerd. Kies “**Directe sanctie**” (standaard) of “**Eerst vragen, sanctie na**” 30 seconden, 1 minuut, 2 minuten of 5 minuten.

Met een wachttijd:

- wordt het bericht **verwijderd** en het lid in het valkanaal **vermeld**, met de knop “**Het was een vergissing**”;
- kan alleen dit lid op de knop klikken. Klikt het op tijd, dan wordt er geen sanctie toegepast;
- volgt de sanctie als er niet vóór het einde van de wachttijd wordt geklikt.

:::info
Een spambot plaatst meestal overal dezelfde tekst. Een account dat **hetzelfde bericht** elders plaatst, wordt **direct** gesanctioneerd, zonder te wachten.
:::

### Genegeerde leden {#ignore}

<SettingsPath to={['Bescherming', 'HoneyPot', 'Genegeerde leden']} />

Kies **wie niet wordt gesanctioneerd** bij een bericht in de HoneyPot:

- “**Niemand (behalve leden die niet te modereren zijn)**” *(standaard)*: iedereen wordt gesanctioneerd, ook het team. Alleen leden die de bot niet kan modereren (een hogere rol dan die van RaidProtect) worden automatisch gespaard.
- “**Team (Beheerder / Server beheren / Kanalen beheren)**”: leden met de machtiging `Beheerder`, `Server beheren` of `Kanalen beheren` worden niet gesanctioneerd.
- “**Leden die de antispam negeert**”: RaidProtect gebruikt de genegeerde rollen en leden van de [antispam](./anti-spam.mdx#ignore) opnieuw. Als die lijst leeg is, worden leden met de machtiging `Beheerder`, `Server beheren` of `Berichten beheren` genegeerd.

In alle gevallen **sanctioneert RaidProtect nooit zichzelf of andere bots**: bots activeren de HoneyPot niet.

## <BotIcon name="ScamLens" />HoneyPot en ScamLens: wie doet wat? {#scamlens-combo}

**[ScamLens](./scam-images.md)** is de antioplichting van RaidProtect. Hij is standaard actief op je server, zonder enige configuratie: hij analyseert afbeeldingen, verwijdert die welke bekende oplichting zijn (crypto, nepgiveaways, valse promoties van casino's) en sanctioneert het gecompromitteerde account, met zeer grote betrouwbaarheid.

Voor oplichting via afbeeldingen is ScamLens dus ruim voldoende. De HoneyPot vult hem aan als je maximale veiligheid wilt en de **andere soorten spam** wilt blokkeren. Wanneer beide actief zijn:

- **ScamLens gaat eerst.** Is de afbeelding die in de HoneyPot is geplaatst al bekend, dan verwijdert ScamLens het bericht en sanctioneert het gecompromitteerde account; de sanctie van de HoneyPot geldt dan niet ook nog. Verwijdert ScamLens het bericht zonder te sanctioneren, dan sanctioneert de HoneyPot meteen, zonder [wachttijd](#grace).
- **De HoneyPot neemt het over** voor al het andere: nieuwe, nog onbekende afbeeldingen, linkspam, massale vermeldingen, tekstraids, bots.
- **Elke nieuwe afbeelding die een HoneyPot vangt, helpt ScamLens verbeteren**, dat haar daarna op alle beschermde servers kan blokkeren.
- **ScamLens volgt je HoneyPot**: zolang je hem geen eigen instelling geeft, past hij de [sanctie en duur](./scam-images.md#config) van je HoneyPot toe.

## Veelgestelde vragen {#faq}

### Hoe blokkeer ik spambots op Discord?

Schakel de HoneyPot in via `/settings`, tabblad Bescherming: een bot die in alle kanalen post, schrijft ook in het valkanaal en wordt automatisch gesanctioneerd. De [antispam](./anti-spam.mdx) zorgt voor leden die te veel berichten sturen in de andere kanalen, en [ScamLens](./scam-images.md) voor afbeeldingen met oplichting.

### Hoe maak ik een HoneyPot-kanaal op Discord?

Je hoeft het kanaal niet zelf aan te maken. Voer het commando `/honeypot` uit en klik op “**Inschakelen**”: RaidProtect maakt het valkanaal bovenaan de server aan, stelt de machtigingen in en plaatst er het waarschuwingsbericht.

### Is de HoneyPot gratis?

Ja. Het valkanaal is gratis, met Softban of Ban als sanctie. Kick, Time-out en Jail zijn voorbehouden aan [Premium](/premium)-servers.

### Is de HoneyPot nuttig als ik al ScamLens heb?

Tegen oplichting via afbeeldingen is ScamLens ruim voldoende: hij is standaard actief en detecteert, verwijdert en sanctioneert zelfstandig. De HoneyPot is vooral nuttig om andere soorten spam te blokkeren, zoals linkspam, tekstraids en bots.

### Welke sanctie past de HoneyPot toe?

Standaard een Softban. Je kunt een andere sanctie kiezen: Ban en Softban zijn gratis, terwijl Kick, Time-out en Jail zijn voorbehouden aan Premium-servers. De Ban van de HoneyPot duurt standaard 1 dag, een duur die je kunt aanpassen.

### Een lid heeft per vergissing in de HoneyPot geschreven, wat nu?

Schakel de wachttijd vóór sanctie in: het bericht wordt verwijderd, het lid wordt vermeld en heeft 30 seconden tot 5 minuten om op “**Het was een vergissing**” te klikken. Klikt het op tijd, dan wordt het niet gesanctioneerd. Een account dat hetzelfde bericht elders heeft geplaatst, wordt daarentegen meteen gesanctioneerd.

### Worden stafleden gesanctioneerd als ze in de HoneyPot schrijven?

Dat hangt af van de optie “**Genegeerde leden**”. Standaard wordt iedereen gesanctioneerd, ook de staf. RaidProtect sanctioneert zichzelf nooit en bots activeren de val nooit.

### Wat gebeurt er met de berichten van een account dat door de HoneyPot is gevangen?

Naast de sanctie worden de berichten die dit lid in de afgelopen 10 minuten heeft verstuurd op de hele server verwijderd, om de spam te stoppen als die zich al over andere kanalen heeft verspreid.
