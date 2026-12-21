---
title: HoneyPot
description: "De HoneyPot van RaidProtect is een antispam-valkanaal dat gehackte accounts en spambots op je Discord-server automatisch herkent en sanctioneert."
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<HoneypotMockup />

De **HoneyPot** (of valkanaal) van RaidProtect is een antispamfunctie: een kanaal waar **[niemand in mag schrijven](/nl/learn/honeypot-warming)**. Echte leden weten dat ze dit kanaal moeten vermijden, dus de enigen die er iets plaatsen zijn **[gehackte accounts](/nl/learn/token-grabber)** of spambots. RaidProtect sanctioneert ze automatisch.

:::info
**Je hebt ScamLens al standaard.** De anti-oplichtingsfunctie [ScamLens](./scam-images.md) is op je server actief zonder enige configuratie. Hij is gespecialiseerd in **oplichtingsafbeeldingen**: hij detecteert ze, verwijdert ze en sanctioneert het gecompromitteerde account, met zeer hoge betrouwbaarheid. Tegen oplichting via afbeeldingen is ScamLens dus ruim voldoende. De HoneyPot is vooral nuttig als je maximale beveiliging wilt en **andere soorten spam** wilt blokkeren: linkspam, tekstraids, bots.
:::

## ❓ Hoe werkt het? {#working}

Als je de HoneyPot inschakelt, maakt RaidProtect **helemaal bovenaan je server** een tekstkanaal met een duidelijke, willekeurig gekozen naam. Dit kanaal heeft drie kenmerken:
- **Iedereen kan er schrijven**, ook leden die de captcha nog niet hebben voltooid en leden met de [Jail-rol](./sanctions.mdx#jail). Dat is bewust zo: een gehackt account of een bot mag de val niet kunnen ontwijken.
- Bij het aanmaken van het kanaal wordt een **waarschuwingsbericht** geplaatst (“STUUR HIER GEEN BERICHTEN”), met een knop “**Translate**” zodat iedereen het in zijn eigen taal kan lezen.
- Een **teller van gemarkeerde accounts** verschijnt als knop naast “**Translate**” zodra het eerste account is gevangen.

Zodra een lid in dit kanaal iets plaatst:
- past RaidProtect de **sanctie toe die je hebt gekozen** (ban, softban, kick, time-out, jail of mute), zonder het lid een privébericht te sturen.
- worden de **berichten die dit lid in de afgelopen 10 minuten heeft verstuurd** op de hele server verwijderd, om de spam te stoppen als die zich al over andere kanalen heeft verspreid.
- wordt de actie toegevoegd aan de logs van de automatische moderatie (reden: *Spam via gecompromitteerd gebruikersaccount*).

Als je een [wachttijd vóór sanctie](#grace) hebt gekozen, krijgt het lid eerst de kans om te zeggen dat het een vergissing was.

## 🛠️ De HoneyPot instellen {#config}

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

### De sanctie kiezen {#sanction}

Standaard past de HoneyPot een **Softban** toe. In de keuzelijst “**Toegepaste sanctie**” kun je uit meerdere [sancties](/nl/learn/discord-sanctions) kiezen:

| Sanctie | Effect | Beschikbaarheid |
|---|---|---|
| **Ban** | Verwijdert het lid van de server en wist zijn recente berichten. Tijdelijk (standaard 1 dag). | Gratis |
| **Softban** | Bant en unbant direct: wist de berichten, maar het lid kan terugkomen | Gratis |
| **Kick** | Verwijdert het lid, dat vrij kan terugkomen | Premium |
| **Time-out** | Belet het lid om te praten gedurende een gekozen tijd (max. 28 dagen) | Premium |
| **Jail** | Geeft de [Jail-rol](./sanctions.mdx#jail) die op je server is ingesteld | Premium |
| **Mute** | Geeft de [Mute-rol](./sanctions.mdx#mute) die op je server is ingesteld | Premium |

Voor sancties met een duur (Ban, Time-out, Jail, Mute) kies je een duur in de keuzelijst “**Duur**” (standaard 1 dag), of “**Aangepaste waarde**” om je eigen duur in te voeren (bijvoorbeeld `5m`, `1h`, `2d`; minimaal 1 minuut). De keuzelijst is grijs bij Softban en Kick, die geen duur hebben.

De voorgestelde waarden in de keuzelijst hangen van de sanctie af:

| Sanctie | Voorgestelde waarden |
|---|---|
| **Ban** | Permanent, 1 dag, 7 dagen, 30 dagen |
| **Jail** | Permanent, 1 uur, 1 dag, 7 dagen |
| **Mute** | 5 minuten, 1 uur, 1 dag, 7 dagen |
| **Time-out** | 5 minuten, 1 uur, 1 dag, 28 dagen |

Een Ban en een Jail kunnen **permanent** zijn: de sanctie gaat dan niet uit zichzelf af. Als je van sanctie wisselt, blijft de gekozen duur behouden zolang die mogelijk blijft (een permanente duur gaat niet over naar een Time-out of Mute, en een Time-out blijft onder de 28 dagen).

:::tip
De **Softban** is een goed compromis: hij ruimt de berichten op en verwijdert het gehackte account, maar de rechtmatige eigenaar kan terugkomen zodra zijn account weer veilig is.
:::

:::info
Alleen **Ban** en **Softban** laten Discord de berichten van het gehackte account **overal op de server** in één keer zelf verwijderen.  
Bij de andere sancties (Kick, Time-out, Jail, Mute) verwijdert RaidProtect de berichten zelf: ze zijn voorbehouden aan [Premium](/nl/premium)-servers.
:::

:::info
- Een **Jail** of **Mute** zonder ingestelde rol wordt een **Time-out**. De keuzelijst geeft dat onder de sanctie aan.
- Als je server Premium verliest, wordt een Premium-sanctie bij de volgende activering automatisch een **Softban**.
:::

### Wachttijd vóór sanctie {#grace}

Een goedwillend lid kan per vergissing in de HoneyPot schrijven. Met de **wachttijd vóór sanctie** krijgt het lid de tijd om dit te melden voordat het wordt gesanctioneerd.

1. Gebruik de [opdracht `/settings`](../setup.md#settings).
2. Open het tabblad “**Bescherming**”.
3. Klik op “**Instellen**” naast “**HoneyPot**”.
4. Kies bij “**Wachttijd vóór sanctie**” “**Directe sanctie**” (standaard) of “**Eerst vragen, sanctie na**” 30 seconden, 1 minuut, 2 minuten of 5 minuten.

Met een wachttijd:
- wordt het bericht **verwijderd** en wordt het lid in het valkanaal **vermeld**, met de knop “**Het was een vergissing**”;
- kan alleen dat lid op de knop klikken. Als het lid op tijd klikt, wordt er geen sanctie toegepast;
- volgt de sanctie als er niet vóór het einde van de wachttijd wordt geklikt.

:::info
Een spambot plaatst meestal overal dezelfde tekst. Een account dat **hetzelfde bericht** elders plaatst, wordt **direct** gesanctioneerd, zonder te wachten.
:::

### Genegeerde leden {#ignore}

In de keuzelijst “**Genegeerde leden**” kies je **wie niet wordt gesanctioneerd** bij een bericht in de HoneyPot:
- “**Niemand (behalve leden die niet te modereren zijn)**” *(standaard)*: iedereen wordt gesanctioneerd, ook het team. Alleen leden die de bot niet kan modereren (een hogere rol dan die van RaidProtect) worden automatisch gespaard.
- “**Team (Beheerder / Server beheren / Kanalen beheren)**”: leden met de machtiging `Beheerder`, `Server beheren` of `Kanalen beheren` worden niet gesanctioneerd.
- “**Leden die de antispam negeert**”: RaidProtect gebruikt de genegeerde rollen en leden van de [antispam](./anti-spam.mdx#ignore) opnieuw. Als die lijst leeg is, worden leden met de machtiging `Beheerder`, `Server beheren` of `Berichten beheren` genegeerd.

:::info
RaidProtect **sanctioneert in geen enkel geval zichzelf of andere bots**. Bots activeren de HoneyPot niet.
:::

## ℹ️ Opdracht /honeypot {#command}

De opdracht `/honeypot` opent direct het configuratiescherm van de HoneyPot, zonder via `/settings` te gaan. Ze vereist de machtiging `Server beheren`.

Gebruik de opdracht: ```/honeypot```

## 🤝 HoneyPot en ScamLens zijn beter samen {#scamlens-combo}

RaidProtect bevat al **[ScamLens](./scam-images.md)**, dat afbeeldingen analyseert en bekende oplichtingsafbeeldingen verwijdert (crypto, nepgiveaways, valse casinopromo's).

Ze werken hand in hand:
- **ScamLens gaat eerst.** Als de afbeelding die in de HoneyPot wordt geplaatst al bekend is, verwijdert ScamLens het bericht en sanctioneert het gecompromitteerde account. De sanctie van de HoneyPot komt er dan niet nog bij. Als ScamLens het bericht verwijdert zonder te sanctioneren, sanctioneert de HoneyPot meteen, zonder [wachttijd](#grace).
- **De HoneyPot neemt het over** voor al het andere: nieuwe, nog onbekende afbeeldingen, linkspam, massale vermeldingen, tekstraids, bots.
- **Elke nieuwe afbeelding die een HoneyPot vangt, helpt ScamLens verbeteren**, dat haar daarna op alle beschermde servers kan blokkeren.
- **ScamLens volgt je HoneyPot**: zolang je hem geen eigen instelling geeft, past hij de [sanctie en duur](./scam-images.md#config) van je HoneyPot toe.

ScamLens is op je server al standaard actief. **De HoneyPot inschakelen verstoort niets**: hij vult alleen aan wat er al is en helpt RaidProtect de hele community beter te beschermen.

## Veelgestelde vragen {#faq}

### Is de HoneyPot nuttig als ik al ScamLens heb?

Tegen oplichting via afbeeldingen is ScamLens ruim voldoende: hij is standaard actief en detecteert, verwijdert en sanctioneert zelfstandig. De HoneyPot is vooral nuttig om andere soorten spam te blokkeren, zoals linkspam, tekstraids en bots.

### Welke sanctie past de HoneyPot toe?

Standaard een Softban. Je kunt een andere sanctie kiezen: Ban en Softban zijn gratis, terwijl Kick, Time-out, Jail en Mute zijn voorbehouden aan Premium-servers. De Ban van de HoneyPot duurt standaard 1 dag, een duur die je kunt aanpassen.

### Een lid heeft per vergissing in de HoneyPot geschreven, wat nu?

Schakel de wachttijd vóór sanctie in: het bericht wordt verwijderd, het lid wordt vermeld en heeft 30 seconden tot 5 minuten om op “Het was een vergissing” te klikken. Als het lid op tijd klikt, wordt het niet gesanctioneerd. Een account dat hetzelfde bericht elders heeft geplaatst, wordt daarentegen direct gesanctioneerd.

### Worden teamleden gesanctioneerd als ze in de HoneyPot schrijven?

Dat hangt af van de optie “Genegeerde leden”. Standaard wordt iedereen gesanctioneerd, ook het team. RaidProtect sanctioneert zichzelf nooit en bots activeren de val nooit.

### Wat gebeurt er met de berichten van een account dat in de HoneyPot is gevangen?

Naast de sanctie worden de berichten die dit lid in de afgelopen 10 minuten heeft verstuurd op de hele server verwijderd, om de spam te stoppen als die zich al over andere kanalen heeft verspreid.
