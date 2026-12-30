---
title: "Discord-antiscam: oplichtingsafbeeldingen blokkeren"
heading: "Oplichtingsafbeeldingen blokkeren met ScamLens"
sidebar_label: Oplichtingsafbeeldingen
description: "ScamLens, de antiscam van RaidProtect, verwijdert oplichtingsafbeeldingen van je Discord-server en sanctioneert gehackte accounts. Standaard actief."
keywords: ["oplichting", "scam", "nepafbeelding", "nep giveaway", "MrBeast", "crypto", "casino", "phishing", "screenshot"]
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Een lid van je Discord-server post ineens een nep-giveaway of een casinopromotie: vaak verspreidt een [gehackt account](/learn/token-grabber) een oplichting. **ScamLens**, de antiscam van RaidProtect, analyseert geplaatste afbeeldingen, verwijdert bekende **oplichtingsafbeeldingen** en sanctioneert het account dat ze heeft verstuurd.

<AntiScamMockup />

<InBrief>

- <BotIcon name="ScamLens" />**Waarvoor:** [oplichtingsafbeeldingen](/learn/discord-scams) (crypto, nep-giveaways, valse casinopromoties) verwijderen voordat een lid erin trapt.
- <BotIcon name="Time" />**Standaard:** actief zodra RaidProtect op je server komt, zonder iets in te stellen.
- <BotIcon name="Settings" />**Waar instellen:** <SettingsPath to={['Bescherming', 'Automod', 'Afbeeldingen']} />

</InBrief>

## <BotIcon name="ScamLens" />Hoe werkt het? {#working}

ScamLens vergelijkt elke geplaatste afbeelding met bekende oplichting. Afbeeldingen die bij het bewerken aan een bericht worden toegevoegd, worden geanalyseerd als die van een nieuw bericht.

Wat er daarna gebeurt, hangt van het resultaat af:

| Resultaat | Bericht | Auteur |
|---|---|---|
| **Zekere overeenkomst** | Direct verwijderd | Gesanctioneerd. De sanctielog vermeldt het getroffen kanaal. |
| **Onzekere overeenkomst** | Voorzorgshalve verwijderd | Geen directe sanctie: [je team beslist](#incident). |
| **Oplichting later bevestigd** | Op dat moment verwijderd | Geen automatische sanctie: [je team beslist](#confirmed-later). |

De reden van de sanctie is “Oplichting (cryptoafbeeldingen) gedetecteerd”. Op een <PremiumTag />-server krijgt het gesanctioneerde lid ook een privébericht.

De tekst van berichten wordt niet gebruikt om oplichting te herkennen. Hij dient alleen om kopieën van een gewijzigd oplichtingsbericht terug te vinden: dezelfde tekst, door dezelfde auteur in andere kanalen geplaatst, wordt samen met het bericht verwijderd.

ScamLens houdt zich alleen bezig met **afbeeldingen**. Andere soorten spam worden afgehandeld door de [antispam](./anti-spam.mdx) en de [HoneyPot](./honeypot.md).

### Onzekere overeenkomst {#incident}

De voorzorgshalve verwijderde berichten van hetzelfde lid vormen een **incident**, beschreven in één moderatielog. Die gaat een minuut na het eerste bericht weg, tenzij het lid ondertussen is gesanctioneerd. Daarna wordt hij bij elk nieuw bericht aangevuld: getroffen kanalen, afbeeldingen die als spoiler zijn verborgen.

Met de knoppen “**Sanctioneren**” en “**Negeren**” in de log beslist je team, met de machtiging `Leden een time-out geven`. Bevestigt ScamLens de oplichting binnen 15 minuten na het laatste bericht, dan wordt de sanctie vanzelf toegepast en in de log vermeld.

### Oplichting later bevestigd {#confirmed-later}

RaidProtect verwijdert het bericht maar sanctioneert niet uit zichzelf. Een kaart in je moderatielogs toont de geplande sanctie, met de knoppen “**Sanctioneren**” en “**Negeren**”. Je hebt de machtiging `Leden een time-out geven` nodig om te beslissen. Na 24 uur na het versturen wordt er geen kaart meer gestuurd.

## <BotIcon name="Settings" />ScamLens instellen {#config}

ScamLens is een van de filters van de [Automod](./automod.md). Je stelt het in op het scherm “**Afbeeldingsfilter**”.

1. Gebruik de [opdracht `/settings`](../setup.md#settings).
2. Open het tabblad “**Bescherming**”.
3. Klik op “**Instellen**” naast “**Automod**”.
4. Klik op “**Instellen**” naast “**Afbeeldingen**”.

<Settings start="imageFilter" />

### ScamLens in- of uitschakelen {#toggle}

Klik op het scherm “**Afbeeldingsfilter**” rechtsboven op “**Uitschakelen**” (of “**Inschakelen**”). Elke wijziging wordt in je logs vastgelegd.

### De sanctie en de duur kiezen {#sanction}

| Kiezer | Mogelijke keuzes | “**Standaard**” |
|---|---|---|
| “**Toegepaste sanctie**” | Ban, Softban, Jail, Kick, Time-out of Waarschuwing | De sanctie van je [HoneyPot](./honeypot.md#sanction) als die actief is, anders een time-out |
| “**Duur van de sanctie**” | 5 minuten, 1 uur, 1 dag of “**Aangepaste waarde**” (bijvoorbeeld `30m`, `2h`, `7d`) | De duur van je HoneyPot als die actief is, anders **1 dag** |

Een hier gekozen duur is eigen aan ScamLens, onafhankelijk van de Antispam en de HoneyPot. Ze geldt ook voor sancties die later binnenkomen.

- Een **Jail** zonder ingestelde rol wordt een **Time-out**.
- Als je server een [Mute-rol](./sanctions.mdx#mute) heeft, loopt een time-out die langer is dan je [mutedrempel](./sanctions.mdx#mute-threshold) via die rol.
- Het openbare bericht dat de sanctie aankondigt, volgt de instelling “**Openbaar sanctiebericht**” van de [Antispam](./anti-spam.mdx#public-message), uit te schakelen met <PremiumTag />.

## <BotIcon name="Custom" />Afbeeldingencatalogus <span className="badge-premium">Premium</span> {#catalog}

De globale catalogus “Crypto Scam”, door ons beheerd, wordt op alle servers toegepast.

<PremiumCard only compact>

Naast deze catalogus kun je **je eigen afbeeldingen** blokkeren, wat er ook op staat: screenshots van nep-Nitro, beelden van een oplichting die je community viseert, afbeeldingen die op je server verboden zijn…

**Limieten:** 2 lijsten per server, 10 afbeeldingen per upload.

</PremiumCard>

### Een lijst maken {#lists}

<SettingsPath to={['Bescherming', 'Automod', 'Afbeeldingen', 'Afbeeldingencatalogus']} />

1. Klik op “**Lijst maken**” en geef hem een naam.
2. Kies het “**Controlekanaal**” van de lijst.
3. Klik op “**Afbeeldingen toevoegen**” en stuur tot 10 afbeeldingen. Het resultaat toont de toegevoegde afbeeldingen, de gekoppelde varianten, de genegeerde dubbele en de geweigerde afbeeldingen.

De afbeeldingen van een lijst worden verwijderd zodra ze op je server weer opduiken, en hun auteur krijgt de [sanctie van het filter](#sanction), of [die van de lijst](#list-sanction) als je er een hebt ingesteld. De reden van de sanctie noemt de lijst (“Afbeelding van de lijst “_naam_””). Zonder sanctie wordt de verwijdering in je moderatielogs vermeld, met het kanaal en de lijst.

### Sanctie van een lijst {#list-sanction}

Elke lijst heeft een eigen scherm. Klik op “**Instellen**” naast de lijst en kies dan “**Sanctie van deze lijst**” en, indien nodig, de duur. “**Zoals het filter**” (standaard) behoudt de sanctie van het afbeeldingsfilter.

### Een lijst verwijderen {#delete-list}

Op het scherm van de lijst verwijdert “**Lijst verwijderen**” hem na bevestiging. Dit is definitief: zijn referentieafbeeldingen worden niet meer gedetecteerd en zijn eigen sanctie verdwijnt. Reeds opgelegde sancties blijven. Een lijst die met Premium is gemaakt, kun je ook na afloop van het abonnement verwijderen.

### Controlekanaal {#review}

Als een afbeelding lijkt op een afbeelding uit je lijst zonder zekere overeenkomst, melden we dat in het **controlekanaal** van de lijst (“Controle nodig: lijst …”), met twee knoppen:

- “**Bevestigen, dit is verboden**”: de afbeelding komt in de catalogus, het bericht wordt verwijderd en de auteur gesanctioneerd.
- “**Afwijzen, dit is in orde**”: deze afbeelding start geen controle meer.

Je hebt de machtiging `Server beheren` nodig om te beslissen. Zonder controlekanaal word je niet gewaarschuwd bij onzekere overeenkomsten.

## <BotIcon name="Activity" />Transparantie {#reports}

Elke oplichting die ScamLens blokkeert:

- verschijnt in de [Transparantie-overzichten](./transparency.md#recaps) van je server (“X oplichtingen geblokkeerd door ScamLens”);
- wordt meegeteld in de teller van gemelde accounts van de [HoneyPot](./honeypot.md);
- versterkt de bescherming van **alle servers** die RaidProtect gebruiken.

### Onze maandelijkse rapporten {#recaps}

Elke maand publiceren we de **[Dreigingsweerbericht](/blog/tags/threats)**, een openbaar overzicht van de activiteit van ScamLens. Cijfers cumulatief sinds de [lancering op 14 februari 2026](/blog/scamlens-early-activation), over alle servers die door RaidProtect worden beschermd:

| Rapport | Verwijderde oplichtingsafbeeldingen | Geïdentificeerde gehackte accounts |
|---|---|---|
| [Overzicht na 1 maand](/blog/scamlens-1-month-recap) *(maart 2026)* | 260.000 | 15.000 |
| [April 2026](/blog/threat-weather-april-2026) | 1.400.000 | 40.000 |
| [Mei 2026](/blog/threat-weather-may-2026) | 2.300.000 | 80.000 |
| [Juni 2026](/blog/threat-weather-june-2026) | 4.000.000 | 160.000 |

## Veelgestelde vragen {#faq}

### Hoe blokkeer ik oplichtingsafbeeldingen op Discord?

Voeg RaidProtect toe aan je server: ScamLens is actief zodra het er is. Het verwijdert bekende oplichtingsafbeeldingen en sanctioneert het account dat ze post, zonder iets in te stellen.

### Waarom plaatst een lid van mijn server casino- of cryptoafbeeldingen?

Zijn account is vaak [gehackt](/learn/token-grabber): iemand anders gebruikt het om de oplichting te verspreiden. ScamLens verwijdert deze afbeeldingen en [sanctioneert het account](#sanction).

### Is ScamLens gratis?

Ja. De detectie van bekende oplichtingsafbeeldingen, de verwijdering en de sanctie zijn gratis en standaard actief. Alleen de [afbeeldingencatalogus](#catalog), om je eigen afbeeldingen te blokkeren, is voorbehouden aan [Premium](/premium)-servers.

### Hoe blokkeer ik een bepaalde afbeelding op mijn Discord-server?

Maak met [Premium](/premium) een [afbeeldingenlijst](#lists) en voeg de afbeelding eraan toe. Ze wordt verwijderd zodra ze op je server weer opduikt, en de auteur krijgt de sanctie van jouw keuze.

### Moet ik ScamLens instellen?

Nee. ScamLens is standaard ingeschakeld zodra RaidProtect op je server komt. Je bent meteen beschermd, zonder iets in te stellen.

### Blokkeert ScamLens nog iets anders dan afbeeldingen?

Nee, ScamLens houdt zich alleen bezig met afbeeldingen. Standaard blokkeert hij bekende oplichtingsafbeeldingen. Premium-servers kunnen er met de afbeeldingencatalogus ook hun eigen afbeeldingen aan toevoegen. Andere soorten spam worden afgehandeld door de [antispam](./anti-spam.mdx) en de [HoneyPot](./honeypot.md).

### Welke sanctie wordt toegepast op een oplichtingsafbeelding?

Standaard past ScamLens de sanctie en de duur van je [HoneyPot](./honeypot.md#sanction) toe, of een time-out van een dag als de HoneyPot niet is ingeschakeld. Je kunt in `/settings`, tabblad Bescherming, module Automod, scherm Afbeeldingsfilter een andere sanctie en duur kiezen.

### Hoe schakel ik ScamLens uit?

Klik in `/settings`, tabblad Bescherming, op “**Instellen**” naast Automod, daarna naast Afbeeldingen, en gebruik de schakelaar rechtsboven op het scherm Afbeeldingsfilter.
