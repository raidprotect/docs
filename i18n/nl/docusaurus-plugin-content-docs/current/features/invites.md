---
title: "Discord-uitnodigingen: beheer, limiet en opruimen"
heading: "Uitnodigingen: volgen, aanmaken en opruimen"
sidebar_label: Uitnodigingen
description: "Zie wie uitnodigt op je Discord-server, maak uitnodigingen op maat en blijf onder de limiet van 1.000 met het commando /invites."
keywords: ["wie heeft wie uitgenodigd", "uitnodigingslinks", "invite tracker", "maker van uitnodiging", "uitnodigingen tellen", "invites verwijderen"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Een Discord-server kan niet meer dan **1.000 uitnodigingen** hebben: zodra dat aantal is bereikt, kan niemand er nog maken, noch je leden noch je partners. Het commando `/invites` van RaidProtect laat zien hoe ver je server is, wie de uitnodigingen maakt en welke echt worden gebruikt. Het maakt ook uitnodigingen met instellingen die Discord niet in zijn interface aanbiedt.

<InBrief>

- <BotIcon name="Invite" />**Waarvoor:** de uitnodigingen van de server volgen, ze op maat maken en de overbodige verwijderen.
- <BotIcon name="Settings" />**Het commando:** `/invites`

</InBrief>

<Command name="/invites" />

Alleen jij ziet het antwoord en niemand wordt erin vermeld. RaidProtect heeft ook de machtiging **Server beheren** nodig om uitnodigingen te lezen.

## <BotIcon name="Activity" />Statistieken van uitnodigingen {#stats}

Het paneel “**Uitnodigingen van de server**” toont het aantal uitnodigingen van de server op 1.000. Als de server de limiet nadert of heeft bereikt, meldt een blok dat en herinnert het eraan overbodige uitnodigingen te verwijderen in Serverinstellingen > Uitnodigingen.

<Settings start="invites" />

Daaronder specificeert de sectie “**Statistieken**”:

| Statistiek | Wat ze toont |
|---|---|
| “**Verloop**” | Het aandeel uitnodigingen zonder vervaldatum, als meter, het aantal uitnodigingen met en zonder vervaldatum, en hoeveel er binnen 24 uur verlopen. |
| “**Gebruik**” | Het aandeel uitnodigingen dat al is gebruikt, als meter, het totale gebruik en het aantal uitnodigingen dat nog nooit is gebruikt. |
| “**Meest gebruikt**” | De 3 meest gebruikte uitnodigingen, met hun aantal keer gebruikt en hun maker. De vanity-URL staat er zodra hij minstens één keer is gebruikt. |
| “**Topmakers**” | De 3 leden die de meeste mensen hebben binnengehaald. Elke regel geeft beide cijfers: vetgedrukt dat van de ranglijst, tussen haakjes het andere. De knop naast de titel rangschikt ofwel “**Op uitgenodigde personen**” *(standaard, de som van het gebruik van hun uitnodigingen)*, ofwel “**Op uitnodigingen**” die ze hebben gemaakt. |

### Grafiek over 15 dagen {#chart}

Een grafiek toont de uitnodigingen die elke dag in de laatste 15 dagen zijn gemaakt, met het totaal, de periode en de dag van de piek. Ze wordt gelezen uit het auditlog van Discord, dus ook de sindsdien verwijderde uitnodigingen tellen mee. Zonder de machtiging **Auditlog bekijken** ziet RaidProtect alleen de nog actieve uitnodigingen, en de grafiek meldt dat.

:::tip
Veel uitnodigingen zonder vervaldatum die nooit zijn gebruikt? Zij vullen de limiet. Verwijder ze in Serverinstellingen > Uitnodigingen en maak liever uitnodigingen die verlopen. De [automatische limiet](#auto-limit) <PremiumTag /> doet dat voor je.
:::

## <BotIcon name="Invite" />Een uitnodiging maken {#create}

De knop “**Uitnodiging maken**”, naast de titel van het paneel, opent een editor. Stel de uitnodiging in met de keuzelijsten en klik dan op “**Maken**”. De knop is grijs wanneer de server 1.000 uitnodigingen heeft bereikt.

Je hebt de machtiging **Uitnodiging maken** nodig in het gekozen kanaal, en RaidProtect ook.

| Instelling | Keuzes |
|---|---|
| “**Kanaal**” | Het kanaal waar de genodigden binnenkomen: tekst, aankondigingen, spraak, podium, forum of media. |
| “**Vervaldatum**” | 30 minuten, 1 uur, 6 uur, 12 uur, 1 dag, 7 dagen *(standaard)* of Nooit, of “**Aangepast**”: een duur van 1 minuut tot 7 dagen, bijvoorbeeld `2h30m` of `3d`. |
| “**Maximaal aantal keer gebruiken**” | Geen limiet *(standaard)*, 1, 5, 10, 25, 50 of 100 keer gebruik, of “**Aangepast**”: een getal van 1 tot 100. |
| “**Rollen bij binnenkomst**” | De rollen die een lid krijgt dat via deze uitnodiging joint. |
| “**Tijdelijk lidmaatschap**” | Als dit is ingeschakeld, wordt een lid dat via deze uitnodiging is binnengekomen gekickt zodra het de verbinding verbreekt, tenzij het intussen een rol heeft gekregen. |
| “**Lijst met gebruikers**” | Optioneel: alleen deze gebruikers kunnen de uitnodiging gebruiken. Ze wordt ingevuld door op “**Maken**” te klikken. |

**Lijst met gebruikers:** plak in het venster dat bij het maken opent [ID's](../guides/id.mdx) gescheiden door komma's, of voeg een `.csv`- of `.txt`-bestand toe met één ID per regel, ook voor gebruikers die niet op de server zitten. Laat het leeg zodat iedereen de uitnodiging kan gebruiken. Discord past de lijst op de achtergrond toe: het kan even duren voor ze werkt.

Zodra de uitnodiging is gemaakt, vat RaidProtect de instellingen samen: kanaal, vervaldatum, gebruik, rollen en lijst met gebruikers.

:::warning Geweigerde rollen
Een uitnodiging geeft nooit een rol met een [gevoelige machtiging](/learn/discord-permissions) (beheerder, beheer, moderatie…), ook niet als de eigenaar hem maakt: de [beveiligingsaudit](./audit.md) zou zo'n uitnodiging meteen melden. De editor weigert de rol en noemt de betrokken machtigingen.
:::

## <BotIcon name="Filter" />Automatische limiet <span className="badge-premium">Premium</span> {#auto-limit}

<PremiumCard only compact>

De automatische limiet houdt de server onder de 1.000 uitnodigingen van Discord. Het lid dat een vriend naar zijn spraakkanaal wil halen, je team of je partners kunnen altijd een uitnodiging maken, zonder dat iemand hoeft op te ruimen.

Kies in het paneel van `/invites` de limiet in de keuzelijst van de sectie “**Automatische limiet**”: “**Uitgeschakeld**” *(standaard)*, maximaal 999, 990 of 950 uitnodigingen.

Boven de limiet verwijdert elke nieuwe uitnodiging een oudere, ongeacht of ze met `/invites`, vanuit Discord of door een andere bot is gemaakt:

- **De oudste en minst gebruikte gaan eerst.** Een uitnodiging van 300 dagen oud die nooit is gebruikt, gaat ruim vóór een uitnodiging van dezelfde leeftijd die 50 keer is gebruikt.
- **Nooit verwijderd worden**: de aangepaste URL, een uitnodiging van minder dan een dag oud, de uitnodiging van RaidProtect voor je server en de uitnodiging die net is gemaakt.

Elke verwijdering wordt vastgelegd in het auditlog van Discord. Als je een [logkanaal](./logs.md) voor de server hebt, vat RaidProtect daar elke ronde samen: de verwijderde uitnodigingen en hoeveel er boven de limiet blijven bij gebrek aan voldoende oude uitnodigingen.

Overschrijdt de server de gekozen limiet al? Het paneel meldt dat: bij de volgende aanmaak verwijdert RaidProtect de oudste en minst gebruikte uitnodigingen om eronder te komen. Zonder de machtiging **Server beheren** kan hij geen enkele uitnodiging verwijderen en het paneel meldt dat.

</PremiumCard>

## <BotIcon name="AntispamWhite" />Antispam voor uitnodigingen {#antispam}

Maakt een lid in korte tijd veel uitnodigingen? De antispam kan dat afhandelen. De instelling open je vanuit `/invites` of vanuit de antispam in `/settings`.

<FeatureCard icon="AntispamWhite" to="/docs/features/anti-spam#invites">

Een lid dat in korte tijd te veel uitnodigingen maakt, wordt gesanctioneerd en de uitnodigingen die het net achter elkaar heeft gemaakt, worden verwijderd.

</FeatureCard>

## <BotIcon name="Trash" />Prune van uitnodigingen <span className="badge-experiment">Experiment</span> {#prune}

De prune is een grote schoonmaak van de uitnodigingen. Hij wordt getest op enkele servers. De knop “**Prune**”, onder het paneel, verwijdert in één keer de uitnodigingen die aan **alle** gekozen voorwaarden voldoen:

| Voorwaarde | Wat ze selecteert |
|---|---|
| “**Maker van de uitnodiging**” | “**Heeft de server verlaten**”, “**Zonder rol**” of “**Zonder enige rol uit een lijst**”: kies dan de rollen. Standaard “**Maakt niet uit wie de maker is**”. |
| “**Kanaal van de uitnodiging**” | Alleen de uitnodigingen naar dit kanaal. |
| “**Nooit gebruikt**” | De uitnodigingen die nooit zijn gebruikt. |
| “**Zonder vervaldatum**” | De uitnodigingen die nooit verlopen. |
| “**Tijdelijk lidmaatschap**” | De uitnodigingen met tijdelijk lidmaatschap. |
| “**Leeftijd en gebruik**” | De uitnodigingen die ouder zijn dan een aantal dagen, of vaker zijn gebruikt dan een aantal keer. |

“**Voorbeeld**” telt de betrokken uitnodigingen en toont er enkele, met hun maker, hun gebruik en hun kanaal. Er wordt niets verwijderd voordat je op “**N uitnodigingen verwijderen**” klikt. Het verwijderen gaat door, ook als je het bericht sluit: de samenvatting komt in het bericht en in de logs van de server. De vanity-URL wordt nooit verwijderd.

| | Gratis | <PremiumTag /> |
|---|---|---|
| Frequentie | Eén prune per week | Eén prune per dag |
| Uitnodigingen per prune | Maximaal 100: de minst gebruikte, dan de oudste | Onbeperkt |

## Veelgestelde vragen {#faq}

### Hoeveel uitnodigingen kan een Discord-server hebben?

Maximaal 1.000. Voer `/invites` uit om te zien hoeveel je server er al heeft en hoeveel er nooit zijn gebruikt.

### Hoe zie ik wie de meeste mensen uitnodigt op een Discord-server?

Voer `/invites` uit en kijk bij “**Topmakers**”: de sectie toont de 3 leden die de meeste mensen hebben binnengehaald. Je kunt ze ook rangschikken op het aantal gemaakte uitnodigingen.

### Hoe maak ik een Discord-uitnodiging die een rol geeft?

Klik in `/invites` op “**Uitnodiging maken**”, kies de rollen bij “**Rollen bij binnenkomst**” en klik op “**Maken**”. Rollen met een gevoelige machtiging worden geweigerd.

### Hoe verwijder ik overbodige Discord-uitnodigingen?

Met de hand, in Serverinstellingen > Uitnodigingen. Met [Premium](/premium) verwijdert de [automatische limiet](#auto-limit) de oudste en minst gebruikte uitnodigingen wanneer de server het gekozen aantal overschrijdt.

### Wat gebeurt er als een server 1.000 uitnodigingen bereikt?

Discord weigert elke nieuwe uitnodiging: noch je leden, noch je team, noch je partners kunnen er nog maken zolang je er geen hebt verwijderd. `/invites` waarschuwt je als de limiet nadert. Verwijder overbodige uitnodigingen in Serverinstellingen > Uitnodigingen, of schakel de [automatische limiet](#auto-limit) in om hem nooit meer te bereiken.

### Waarom toont de grafiek de verwijderde uitnodigingen niet?

RaidProtect leest ze uit het auditlog van Discord, wat de machtiging **Auditlog bekijken** vereist. Zonder die machtiging worden alleen de nog actieve uitnodigingen geteld.

### Kan ik een uitnodiging voor bepaalde mensen reserveren?

Ja: vul bij het maken de lijst met gebruikers in met hun ID's, of voeg een bestand toe. Alleen deze gebruikers kunnen met deze uitnodiging joinen.

### Blijven de uitnodigingen van een geband lid actief?

Ja, zolang niemand ze verwijdert: ze blijven mensen binnenhalen. RaidProtect kan [de uitnodigingen van een gesanctioneerd lid verwijderen](./sanctions.mdx#delete-invites), op verzoek of, met Premium, na elke sanctie die je kiest.

### Hoe controleer ik een uitnodiging van een andere server?

Gebruik [`/inviteinfo`](./utilities.mdx#inviteinfo): de opdracht analyseert een uitnodiging voordat je erop klikt.
