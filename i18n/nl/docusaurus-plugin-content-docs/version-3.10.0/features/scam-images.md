---
title: Oplichtingsafbeeldingen
description: "ScamLens, de anti-oplichting van RaidProtect, detecteert en verwijdert oplichtingsafbeeldingen op je Discord-server automatisch. Standaard actief, zonder configuratie."
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect beschermt je server automatisch tegen **oplichtingsafbeeldingen** (cryptooplichting, nepgiveaways, valse casinopromo's). Deze bescherming heet **ScamLens**: ze analyseert geplaatste afbeeldingen, verwijdert de bekende oplichtingsafbeeldingen en sanctioneert het account achter het bericht (vaak een [gehackt account](/nl/learn/token-grabber)).

<AntiScamMockup />

:::tip Geen configuratie nodig
ScamLens is **standaard ingeschakeld zodra RaidProtect op je server komt**. Je bent meteen beschermd, zonder iets in te stellen.
:::

## ❓ Hoe werkt het? {#working}

ScamLens vergelijkt elke geplaatste afbeelding met bekende oplichting, ook afbeeldingen die aan een bericht zijn toegevoegd door het te bewerken: die worden geanalyseerd als die van een nieuw bericht. De tekst van berichten wordt niet gebruikt om oplichting te herkennen. Hij dient alleen om kopieën van een bewerkt oplichtingsbericht terug te vinden: dezelfde tekst, geplaatst door dezelfde auteur in andere kanalen, wordt samen met het bericht verwijderd.

Afhankelijk van de gevonden overeenkomst:

- **Zekere overeenkomst**: het bericht wordt onmiddellijk **verwijderd** en de auteur wordt **gesanctioneerd**. Het sanctielog vermeldt het betrokken kanaal.
- **Onzekere overeenkomst**: het bericht wordt **uit voorzorg** verwijderd, zonder sanctie. De zo verwijderde berichten van hetzelfde lid vormen een **incident**, beschreven in één moderatielog: die komt een minuut na het eerste bericht, tenzij het lid intussen is gesanctioneerd, en wordt bij elk nieuw bericht aangevuld (getroffen kanalen, afbeeldingen als spoiler verborgen). Met de knoppen “**Sanctioneren**” en “**Negeren**” beslist je team, met de machtiging `Leden time-out geven`. Als ScamLens de oplichting binnen 15 minuten na het laatste bericht bevestigt, wordt de sanctie vanzelf toegepast en in de log vermeld.
- **Oplichting later bevestigd**: RaidProtect verwijdert het bericht maar sanctioneert niet uit zichzelf. Een kaart in je moderatielogs toont de geplande sanctie, met de knoppen “**Sanctioneren**” en “**Negeren**”. Om te beslissen heb je de machtiging `Leden time-out geven` nodig. Na 24 uur sinds het verzenden wordt er geen kaart meer verstuurd.

De reden van de sanctie is “Oplichting (cryptoafbeeldingen) gedetecteerd”. Op een [Premium](/nl/premium)-server krijgt het gesanctioneerde lid ook een privébericht.

ScamLens houdt zich alleen bezig met **afbeeldingen**. Andere soorten spam worden afgehandeld door de [antispam](./anti-spam.mdx) en de [HoneyPot](./honeypot.md).

## 🔧 ScamLens instellen {#config}

ScamLens stel je in via de module **Automod** op het tabblad “**Bescherming**”, op het scherm “**Afbeeldingsfilter**”.

1. Gebruik de [opdracht `/settings`](../setup.md#settings).
2. Open het tabblad “**Bescherming**”.
3. Klik op “**Instellen**” naast “**Automod**”.
4. Klik op “**Instellen**” naast “**Afbeeldingen**”.

<Settings start="imageFilter" />

### ScamLens in- of uitschakelen {#toggle}

Klik op het scherm “**Afbeeldingsfilter**” rechtsboven op “**Uitschakelen**” (of “**Inschakelen**”). Elke wijziging wordt in je logs vastgelegd.

### De sanctie en de duur kiezen {#sanction}

Kies in de keuzelijst “**Toegepaste sanctie**”:
- “**Standaard**”: de sanctie van je [HoneyPot](./honeypot.md#sanction) als die actief is, anders een time-out;
- of een specifieke sanctie: Ban, Softban, Jail, Kick, Mute, Time-out of Waarschuwing.

Kies in de keuzelijst “**Duur van de sanctie**” 5 minuten, 1 uur, 1 dag of “**Aangepaste waarde**” (bijvoorbeeld `30m`, `2h`, `7d`). De optie “**Standaard**” volgt de duur van je HoneyPot als die actief is, anders **1 dag**. Een hier gekozen duur is eigen aan ScamLens, los van de antispam en de HoneyPot. Ze geldt ook voor sancties die later volgen.

:::info
- Een **Jail** of **Mute** zonder ingestelde rol wordt een **Time-out**.
- Het openbare bericht dat de sanctie aankondigt volgt de instelling “**Openbaar sanctiebericht**” van de [antispam](./anti-spam.mdx#public-message), uit te schakelen met Premium.
:::

## 🗂️ Afbeeldingencatalogus <span className="badge-premium">Premium</span> {#catalog}

Naast de globale catalogus “Crypto Scam”, die wij beheren en die op alle servers geldt, kunnen [Premium](/nl/premium)-servers **hun eigen afbeeldingen** blokkeren, wat de inhoud ook is: screenshots van nep-Nitro, beelden van een oplichting die op je community mikt, afbeeldingen die op je server verboden zijn…

**Limieten:** 2 lijsten per server, 10 afbeeldingen per upload.

### Een lijst maken {#lists}

1. Gebruik de [opdracht `/settings`](../setup.md#settings).
2. Open het tabblad “**Bescherming**”.
3. Klik op “**Instellen**” naast “**Automod**”.
4. Klik op “**Instellen**” naast “**Afbeeldingen**”.
5. Klik bij “**Afbeeldingencatalogus**” op “**Lijst maken**” en geef de lijst een naam.
6. Kies het “**Controlekanaal**” van de lijst.
7. Klik op “**Afbeeldingen toevoegen**” en verstuur maximaal 10 afbeeldingen. Het resultaat toont de toegevoegde afbeeldingen, de gekoppelde varianten, de genegeerde dubbels en de geweigerde afbeeldingen.

De afbeeldingen van een lijst worden verwijderd zodra ze op je server weer opduiken, en hun auteur krijgt de hierboven gekozen sanctie, of die van de lijst als je er een hebt ingesteld (zie hieronder). De reden van de sanctie noemt de lijst (“Afbeelding van de lijst “_naam_””). Zonder sanctie wordt de verwijdering vermeld in je moderatielogs, met het kanaal en de lijst.

### Sanctie van een lijst {#list-sanction}

Elke lijst heeft een eigen scherm. Klik op “**Instellen**” naast de lijst en kies dan “**Sanctie van deze lijst**” en, indien nodig, de duur. “**Zoals het filter**” (standaard) behoudt de sanctie van het afbeeldingsfilter.

### Een lijst verwijderen {#delete-list}

Op het scherm van de lijst wist “**Lijst verwijderen**” de lijst na bevestiging: de referentieafbeeldingen worden niet meer gedetecteerd en de eigen sanctie van de lijst verdwijnt. Reeds toegepaste sancties blijven. Dit is definitief. Een lijst die met Premium is gemaakt, kan ook worden verwijderd nadat het abonnement is afgelopen.

### Controlekanaal {#review}

Als een afbeelding lijkt op een afbeelding uit je lijst zonder zekere overeenkomst, melden we dat in het **controlekanaal** van de lijst (“Controle nodig: lijst …”), met twee knoppen:
- “**Bevestigen, dit is verboden**”: de afbeelding komt in de catalogus, het bericht wordt verwijderd en de auteur gesanctioneerd;
- “**Afwijzen, dit is in orde**”: deze afbeelding start geen controle meer.

Je hebt de machtiging `Server beheren` nodig om te beslissen. Zonder controlekanaal blijven onzekere overeenkomsten stil.

## 📊 Transparantie {#reports}

Elke oplichting die ScamLens blokkeert:

- verschijnt in de [Transparantie-recaps](./transparency.md#recaps) van je server (“X oplichtingen geblokkeerd door ScamLens”);
- wordt meegeteld in de teller van gemarkeerde accounts van de [HoneyPot](./honeypot.md);
- versterkt de bescherming van **alle servers** die RaidProtect gebruiken.

### Onze maandelijkse rapporten {#recaps}

Elke maand publiceren we het **[Dreigingsweer](/blog/tags/threats)**, een openbaar overzicht van de activiteit van ScamLens. Cumulatieve cijfers sinds de [lancering op 14 februari 2026](/blog/scamlens-early-activation), over alle servers die door RaidProtect worden beschermd:

| Rapport | Verwijderde oplichtingsafbeeldingen | Geïdentificeerde gehackte accounts |
|---|---|---|
| [Overzicht na 1 maand](/blog/scamlens-1-month-recap) *(maart 2026)* | 260.000 | 15.000 |
| [April 2026](/blog/threat-weather-april-2026) | 1.400.000 | 40.000 |
| [Mei 2026](/blog/threat-weather-may-2026) | 2.300.000 | 80.000 |
| [Juni 2026](/blog/threat-weather-june-2026) | 4.000.000 | 160.000 |

## Veelgestelde vragen {#faq}

### Moet ik ScamLens instellen?

Nee. ScamLens is standaard ingeschakeld zodra RaidProtect op je server komt. Je bent meteen beschermd, zonder iets in te stellen.

### Blokkeert ScamLens ook iets anders dan afbeeldingen?

Nee, ScamLens houdt zich alleen bezig met afbeeldingen. Standaard blokkeert hij bekende oplichtingsafbeeldingen. Premium-servers kunnen er met de afbeeldingencatalogus ook hun eigen afbeeldingen aan toevoegen. Andere soorten spam worden afgehandeld door de [antispam](./anti-spam.mdx) en de [HoneyPot](./honeypot.md).

### Welke sanctie wordt op een oplichtingsafbeelding toegepast?

Standaard past ScamLens de sanctie en duur van je [HoneyPot](./honeypot.md#sanction) toe, of een time-out van een dag als de HoneyPot niet is ingeschakeld. Je kunt een andere sanctie en duur kiezen in /settings, tabblad Bescherming, module Automod, scherm Afbeeldingsfilter.

### Hoe schakel ik ScamLens uit?

Klik in /settings, tabblad Bescherming, op “Instellen” naast Automod en dan naast Afbeeldingen, en gebruik de schakelaar rechtsboven op het scherm Afbeeldingsfilter.
