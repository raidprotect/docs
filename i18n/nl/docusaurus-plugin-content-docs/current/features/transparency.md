---
title: "Transparantie van de moderatie op Discord"
heading: "Transparantie: toon je moderatie aan je leden"
sidebar_label: Transparantie
description: "Laat je leden zien hoe je Discord-server wordt gemodereerd: regelmatige samenvattingen, sancties in een kanaal en het commando /transparency."
keywords: ["openbare sancties", "bans aankondigen", "straffen tonen", "openbare modlog", "transparantie"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

Op een Discord-server zien je leden niet wat je moderatieteam doet. De **Transparantie** van RaidProtect laat het hen zien, zonder dat je zelf een verslag hoeft te schrijven.

<TransparencyMockup />

<InBrief>

- <BotIcon name="Search" />**Waarvoor:** je leden laten zien hoeveel sancties er worden genomen, welke, en door wie als je dat wilt.
- <BotIcon name="Settings" />**Waar instellen:** <SettingsPath to={['Moderatie', 'Transparantie']} />

</InBrief>

## <BotIcon name="Info" />Hoe werkt de Transparantie? {#working}

Ze bestaat uit drie delen, die je kunt combineren:

| Onderdeel | Wat je leden zien |
|---|---|
| [Periodieke samenvattingen](#recaps) | Een samenvatting in cijfers van de moderatie, met regelmatige tussenpozen in een kanaal gepubliceerd. |
| [Openbaar modlog](#modlog) | Elke moderatieactie, een voor een, in een kanaal. |
| [Commando `/transparency`](#command) | Het laatste rapport, op verzoek getoond. |

## <BotIcon name="Settings" />De Transparantie instellen {#config}

1. Gebruik de [opdracht `/settings`](../setup.md#settings).
2. Open het tabblad “**Moderatie**”.
3. Klik op “**Instellen**” naast “**Transparantie**”.

Het scherm geeft toegang tot de “**Periodieke samenvattingen**”, het “**Openbaar modlog**” en de schakelaar van het “**Commando /transparency**”.

<Settings start="transparency" />

## <BotIcon name="Calendar" />Periodieke samenvattingen {#recaps}

Een samenvatting is een overzicht in cijfers van de moderatieacties, dat automatisch met de gekozen frequentie in een kanaal wordt gepubliceerd. Ze bevat:

- het **totale aantal moderatieacties** in de periode;
- de verdeling per type sanctie (bans, softbans, kicks, time-outs, mutes, jails, waarschuwingen en andere acties);
- het aantal **oplichtingen dat door [ScamLens](./scam-images.md) is geblokkeerd**;
- de verdeling tussen **automatische** acties en acties **van het team**.

### Een samenvatting aanmaken {#create-recap}

<SettingsPath to={['Moderatie', 'Transparantie', 'Periodieke samenvattingen']} />

1. Klik op “**Toevoegen**” naast een vrije plek.
2. Het scherm van de nieuwe samenvatting opent: stel de **frequentie** in, het **kanaal** voor de publicatie, eventueel een rol om te **vermelden**, en klik dan op “**Inschakelen**” rechts van de titel.

Om later naar een samenvatting terug te keren, klik je in de lijst op “**Bewerken**” naast die samenvatting.

<Settings start="recaps" />

Een nieuwe samenvatting wordt uitgeschakeld aangemaakt. Standaard is ze wekelijks en wordt ze rond 08:00 gepubliceerd in het kanaal van het openbare modlog.

De beschikbare frequenties zijn: **Wekelijks**, **Om de week**, **Maandelijks**, **Per kwartaal** en **Jaarlijks**. Twee samenvattingen met dezelfde frequentie kunnen niet in hetzelfde kanaal worden gepubliceerd.

Vanaf het scherm van een samenvatting kun je ook:

- de samenvatting “**Hernoemen**” (laat het veld leeg om de naam van de frequentie te gebruiken);
- het “**Tijdstip**” van publicatie instellen (zie hieronder);
- op “**Voedt /transparency**” klikken om haar de bron van de [opdracht `/transparency`](#command) te maken;
- haar “**Verwijderen**”.

Je hebt recht op **1 samenvatting**, of **5** met <PremiumTag /> (bijvoorbeeld een wekelijkse samenvatting voor het team en een openbare maandelijkse).

### Publicatietijdstip {#recap-schedule}

1. Klik op het scherm van een samenvatting op “**Tijdstip**”.
2. Kies in het venster de “**Publicatietijd**” (lokale tijd, van `00:00` tot `23:00`).

<SettingsModal name="recapSchedule" />

| Versie | Moment van publicatie |
|---|---|
| Gratis | Binnen een venster van 12 uur vanaf de gekozen tijd |
| <PremiumTag /> | Rond het gekozen uur, binnen 1 uur |

Het gekozen uur volgt de **tijdzone van de server**, die onder de regel “**Tijdstip**” wordt herhaald. Je stelt hem maar één keer in voor de hele server:

<SettingsPath to={['Algemeen', 'Tijdzone']} />

Klik op “**Bewerken**” en kies dan je UTC-verschil bij “**Tijdzone (UTC)**”, of voer een “**Eigen tijdzone**” in zoals `Europe/Paris`, die voorrang heeft en zomertijd automatisch verwerkt.

<SettingsModal name="timezone" />

## <BotIcon name="Logs" />Openbaar modlog {#modlog}

Het openbare modlog publiceert **elke moderatieactie** in een kanaal dat je leden kunnen zien, met alleen de informatie die je kiest te tonen.

<SettingsPath to={['Moderatie', 'Transparantie', 'Openbaar modlog']} />

1. Selecteer een kanaal, of klik op “**Maak er een voor mij aan**” (RaidProtect maakt het kanaal `public-modlog` aan, alleen-lezen voor `@everyone`).
2. Kies bij “**Getoonde informatie**”: “**Reden**”, “**Moderator**”, “**Duur**”, “**Gesanctioneerd lid**” (standaard: Reden en Duur).
3. Kies bij “**Gepubliceerde sancties**”: “**Handmatig (team)**” en/of “**Automatisch (RaidProtect)**” (standaard: beide).
4. Klik op “**Inschakelen**” rechts van de titel van het scherm.

<Settings start="modlog" />

Wanneer de actie automatisch is en de weergave van de moderator is ingeschakeld, toont het modlog “RaidProtect” in plaats van de naam van de moderator.

De berichten van het modlog melden niemand: noch het gesanctioneerde lid noch de moderator krijgt een vermelding.

## <BotIcon name="Search" />Het commando `/transparency` {#command}

<Command name="/transparency" />

Elk lid kan het gebruiken om het **laatste transparantierapport** te bekijken, dat van de laatst afgesloten periode. Alleen dat lid ziet het antwoord.

- De opdracht moet worden ingeschakeld met de schakelaar “**Commando /transparency**” op het scherm Transparantie.
- Als je meerdere samenvattingen hebt, maakt de knop “**Voedt /transparency**” op een samenvatting haar tot de bron die de opdracht gebruikt. Die samenvatting is in de lijst gemarkeerd met een ⭐.

## Veelgestelde vragen {#faq}

### Hoe laat ik de sancties aan mijn leden zien op Discord?

Schakel het [openbare modlog](#modlog) in: RaidProtect publiceert elke moderatieactie in het kanaal van je keuze, met de informatie die je aanvinkt. Om alleen cijfers te tonen, plan je liever een [periodieke samenvatting](#recaps) in.

### Is de Transparantie gratis?

Ja. De gratis versie bevat 1 samenvatting, gepubliceerd binnen een venster van 12 uur. Met [Premium](/premium) kun je er 5 plannen, gepubliceerd binnen een uur.

### Krijgt het gesanctioneerde lid een melding van het openbare modlog?

Nee. De berichten van het modlog vermelden noch het gesanctioneerde lid noch de moderator.

### Hoeveel samenvattingen kan ik inplannen?

Eén in de gratis versie, tot vijf met [Premium](/premium).

### Hoe laat wordt de samenvatting gepubliceerd?

Op het tijdstip dat je kiest, in de tijdzone van de server die is ingesteld op het tabblad “**Algemeen**” van `/settings`. In de gratis versie vindt de publicatie plaats binnen een venster van 12 uur vanaf dat tijdstip; met Premium met een marge van een uur.

### Zien mijn leden wie hen heeft gesanctioneerd?

Alleen als je “**Moderator**” aanvinkt bij de getoonde informatie van het openbare modlog. Bij een automatische actie vermeldt het modlog dan RaidProtect.
