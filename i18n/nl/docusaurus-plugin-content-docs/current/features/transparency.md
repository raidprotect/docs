---
title: Transparantie
description: "De Transparantie van RaidProtect laat je leden zien hoe de server wordt gemodereerd: periodieke samenvattingen, openbaar modlog en de opdracht /transparency."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

<TransparencyMockup />

Met Transparantie laat je je leden zien hoe de server wordt gemodereerd. Ze bestaat uit drie aanvullende onderdelen: **periodieke moderatiesamenvattingen**, een **openbaar modlog** en de **opdracht `/transparency`**.

## 🛠️ Transparantie instellen {#config}

1. Gebruik de [opdracht `/settings`](../setup.md#settings).
2. Open het tabblad “**Moderatie**”.
3. Klik op “**Instellen**” naast “**Transparantie**”.

Het scherm geeft toegang tot de “**Periodieke samenvattingen**”, het “**Openbaar modlog**” en de schakelaar van het “**Commando /transparency**”.

<Settings start="transparency" />

## 📊 Periodieke samenvattingen {#recaps}

Een samenvatting is een geaggregeerd overzicht van de moderatieacties, dat automatisch in een kanaal wordt gepubliceerd volgens de gekozen frequentie.

1. Gebruik de [opdracht `/settings`](../setup.md#settings).
2. Open het tabblad “**Moderatie**”.
3. Klik op “**Instellen**” naast “**Transparantie**”.
4. Klik op “**Instellen**” naast “**Periodieke samenvattingen**”.
5. Klik op “**Toevoegen**” naast een vrije plek.
6. Het scherm van de nieuwe samenvatting opent: stel de **frequentie** in, het **kanaal** voor publicatie, eventueel een rol om te **vermelden**, en klik dan rechts van de titel op “**Inschakelen**”.

Om later naar een samenvatting terug te keren, klik je in de lijst op “**Bewerken**” naast die samenvatting.

<Settings start="recaps" />

Een nieuwe samenvatting wordt uitgeschakeld aangemaakt, wekelijks, gepubliceerd rond 08:00, in het kanaal van het openbare modlog. De beschikbare frequenties zijn: **Wekelijks** (standaard), **Om de week**, **Maandelijks**, **Per kwartaal** en **Jaarlijks**. Twee samenvattingen met dezelfde frequentie kunnen niet in hetzelfde kanaal worden gepubliceerd.

Vanaf het scherm van een samenvatting kun je ook:

- de samenvatting “**Hernoemen**” (laat het veld leeg om de naam van de frequentie te gebruiken);
- het “**Tijdstip**” van publicatie instellen (zie hieronder);
- op “**Voedt /transparency**” klikken om haar de bron van de [opdracht `/transparency`](#command) te maken;
- haar “**Verwijderen**”.

De samenvatting bevat:
- het **totale aantal moderatieacties** in de periode;
- de specificatie per type sanctie (bans, softbans, kicks, time-outs, mutes, jails, waarschuwingen en andere acties);
- het aantal **oplichtingen dat door [ScamLens](./scam-images.md) is geblokkeerd**;
- de verdeling tussen **automatische** acties en acties **van het team**.

**Limieten:** 1 samenvatting in de gratis versie, 5 samenvattingen met [Premium](/nl/premium) (bijvoorbeeld een wekelijkse samenvatting voor het team en een openbare maandelijkse samenvatting).

### Publicatietijdstip {#recap-schedule}

1. Klik op het scherm van een samenvatting op “**Tijdstip**”.
2. Kies in het venster de “**Publicatietijd**” (lokale tijd, van `00:00` tot `23:00`).

<SettingsModal name="recapSchedule" />

| Versie | Moment van publicatie |
|---|---|
| Gratis | Binnen een venster van 12 uur vanaf de gekozen tijd |
| [Premium](/nl/premium) | Rond de gekozen tijd, met een marge van 1 uur |

De gekozen tijd volgt de **tijdzone van de server**, die onder de regel “**Tijdstip**” wordt vermeld. Ze wordt maar één keer voor de hele server ingesteld, op het tabblad “**Algemeen**”:

1. Gebruik de [opdracht `/settings`](../setup.md#settings).
2. Open het tabblad “**Algemeen**”.
3. Klik op “**Wijzigen**” naast “**Tijdzone**”.
4. Kies je verschil in “**Tijdzone (UTC)**”, of voer een “**Eigen tijdzone**” in zoals `Europe/Paris`, die voorrang heeft en zomertijd automatisch verwerkt.

<SettingsModal name="timezone" />

## 📢 Openbaar modlog {#modlog}

Het openbare modlog publiceert **elke moderatieactie** in een kanaal dat je leden kunnen zien, met alleen de informatie die je kiest te tonen.

1. Gebruik de [opdracht `/settings`](../setup.md#settings).
2. Open het tabblad “**Moderatie**”.
3. Klik op “**Instellen**” naast “**Transparantie**”.
4. Klik op “**Instellen**” naast “**Openbaar modlog**”.
5. Selecteer een kanaal, of klik op “**Maak er een voor mij aan**” (RaidProtect maakt het kanaal `openbaar-modlog` aan, alleen-lezen voor @everyone).
6. Kies bij “**Getoonde informatie**”: “**Reden**”, “**Moderator**”, “**Duur**”, “**Gesanctioneerd lid**” (standaard: Reden en Duur).
7. Kies bij “**Gepubliceerde sancties**”: “**Handmatig (team)**” en/of “**Automatisch (RaidProtect)**” (standaard: beide).
8. Klik rechts van de titel van het scherm op “**Inschakelen**”.

<Settings start="modlog" />

Als de actie automatisch is en het tonen van de moderator is ingeschakeld, vermeldt het modlog “RaidProtect” in plaats van de naam van de moderator.

De berichten van het modlog melden niemand: noch het gesanctioneerde lid noch de moderator krijgt een vermelding.

## 📜 De opdracht `/transparency` {#command}

Gebruik de opdracht: ```/transparency```

Hiermee kan elk lid het **laatste transparantierapport** van de afgesloten periode bekijken (tijdelijk antwoord, alleen zichtbaar voor het lid).

- De opdracht moet worden ingeschakeld met de schakelaar “**Commando /transparency**” op het scherm Transparantie.
- Als je meerdere samenvattingen hebt, maakt de knop “**Voedt /transparency**” op een samenvatting haar tot de bron die de opdracht gebruikt. Die samenvatting is in de lijst gemarkeerd met een ⭐.

## Veelgestelde vragen {#faq}

### Hoeveel samenvattingen kan ik inplannen?

Eén in de gratis versie, tot vijf met [Premium](/nl/premium).

### Hoe laat wordt de samenvatting gepubliceerd?

Op het tijdstip dat je kiest, in de tijdzone van de server die is ingesteld op het tabblad “**Algemeen**” van `/settings`. In de gratis versie vindt de publicatie plaats binnen een venster van 12 uur vanaf dat tijdstip; met Premium met een marge van een uur.

### Zien mijn leden wie hen heeft gesanctioneerd?

Alleen als je “**Moderator**” aanvinkt bij de getoonde informatie van het openbare modlog. Bij een automatische actie vermeldt het modlog dan RaidProtect.
