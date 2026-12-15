---
title: Gennemsigtighed
description: "RaidProtects Gennemsigtighed viser dine medlemmer, hvordan serveren modereres: periodiske oversigter, offentligt modlog og kommandoen /transparency."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

<TransparencyMockup />

Gennemsigtighed gør det muligt at vise dine medlemmer, hvordan serveren modereres. Den bygger på tre elementer, der supplerer hinanden: **periodiske modereringsoversigter**, et **offentligt modlog** og **kommandoen `/transparency`**.

## 🛠️ Indstilling af Gennemsigtighed {#config}

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Moderering**«.
3. Klik på »**Indstil**« ved siden af »**Gennemsigtighed**«.

Skærmen giver dig adgang til »**Periodiske oversigter**«, »**Offentligt modlog**« og kontakten »**Kommandoen /transparency**«.

<Settings start="transparency" />

## 📊 Periodiske oversigter {#recaps}

En oversigt er et samlet resumé af modereringshandlingerne, som udgives automatisk i en kanal med den hyppighed, du vælger.

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Moderering**«.
3. Klik på »**Indstil**« ved siden af »**Gennemsigtighed**«.
4. Klik på »**Indstil**« ved siden af »**Periodiske oversigter**«.
5. Klik på »**Tilføj**« ved siden af en ledig plads.
6. Skærmen for den nye oversigt åbnes: indstil dens **hyppighed**, den **kanal**, den udgives i, eventuelt en rolle, der skal **omtales**, og klik derefter på »**Aktivér**« til højre for titlen.

For at vende tilbage til en oversigt senere klikker du på »**Rediger**« ved siden af den på listen.

<Settings start="recaps" />

En ny oversigt oprettes deaktiveret, ugentlig og udgivet omkring kl. 08:00 i kanalen for det offentlige modlog. De tilgængelige hyppigheder er: **Ugentlig** (standard), **Hver anden uge**, **Månedlig**, **Kvartalsvis** og **Årlig**. To oversigter med samme hyppighed kan ikke udgives i den samme kanal.

På en oversigts skærm kan du også:

- »**Omdøbe**« oversigten (lad feltet stå tomt for at bruge hyppighedens navn).
- indstille dens »**Tidspunkt**« for udgivelse (se nedenfor).
- klikke på »**Fyld /transparency**« for at gøre den til kilden for [kommandoen `/transparency`](#command).
- »**Slette**« den.

Oversigten indeholder:
- det **samlede antal modereringshandlinger** i perioden.
- en opdeling efter sanktionstype (bandlysninger, softbans, udsmidninger, timeouts, mutes, jails, advarsler og andre handlinger).
- antallet af **svindelforsøg blokeret af [ScamLens](./scam-images.md)**.
- fordelingen mellem **automatiske** handlinger og **teamets** handlinger.

**Grænser:** 1 oversigt i den gratis version, 5 oversigter i [Premium](/da/premium)-versionen (for eksempel en ugentlig oversigt til teamet og en månedlig offentlig oversigt).

### Tidspunkt for udgivelse {#recap-schedule}

1. På en oversigts skærm klikker du på »**Tidspunkt**«.
2. I vinduet vælger du »**Tidspunkt for udgivelse**« (lokal tid, fra `00:00` til `23:00`).

<SettingsModal name="recapSchedule" />

| Version | Tidspunkt for udgivelse |
|---|---|
| Gratis | Inden for et vindue på 12 timer fra det valgte tidspunkt |
| [Premium](/da/premium) | Omkring det valgte tidspunkt, med 1 times margen |

Det valgte tidspunkt følger **serverens tidszone**, som er angivet under linjen »**Tidspunkt**«. Den indstilles én gang for hele serveren under fanen »**Generelt**«:

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Generelt**«.
3. Klik på »**Rediger**« ved siden af »**Tidszone**«.
4. Vælg din forskydning under »**Tidszone (UTC)**«, eller skriv en »**Egen timezone**« som `Europe/Copenhagen`, der har forrang og håndterer sommertid automatisk.

<SettingsModal name="timezone" />

## 📢 Offentligt modlog {#modlog}

Det offentlige modlog udgiver **hver modereringshandling** i en kanal, som dine medlemmer kan se, kun med de oplysninger, du vælger at vise.

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Moderering**«.
3. Klik på »**Indstil**« ved siden af »**Gennemsigtighed**«.
4. Klik på »**Indstil**« ved siden af »**Offentligt modlog**«.
5. Vælg en kanal, eller klik på »**Opret en til mig**« (RaidProtect opretter kanalen `public-modlog` med skrivebeskyttelse for @everyone).
6. Under »**Viste oplysninger**« vælger du: »**Årsag**«, »**Moderator**«, »**Varighed**«, »**Sanktioneret medlem**« (som standard: Årsag og Varighed).
7. Under »**Udgivne sanktioner**« vælger du: »**Manuelle (teamet)**« og/eller »**Automatiske (RaidProtect)**« (som standard: begge).
8. Klik på »**Aktivér**« til højre for skærmens titel.

<Settings start="modlog" />

Når handlingen er automatisk, og visningen af moderatoren er aktiveret, angiver modlogget »RaidProtect« i stedet for moderatorens navn.

Beskederne i modlogget giver ingen besked til nogen: hverken det sanktionerede medlem eller moderatoren bliver omtalt.

## 📜 Kommandoen `/transparency` {#command}

Brug kommandoen: ```/transparency```

Den giver ethvert medlem mulighed for at se den **seneste gennemsigtighedsrapport** for den afsluttede periode (skjult svar, som kun medlemmet kan se).

- Kommandoen skal aktiveres med kontakten »**Kommandoen /transparency**« på skærmen Gennemsigtighed.
- Hvis du har flere oversigter, udpeger knappen »**Fyld /transparency**« på en oversigt den som den kilde, kommandoen bruger. Den oversigt er markeret med en ⭐ på listen.

## Ofte stillede spørgsmål {#faq}

### Hvor mange oversigter kan jeg planlægge?

Kun én i den gratis version, op til fem med [Premium](/da/premium).

### Hvornår udgives oversigten?

På det tidspunkt, du vælger, i serverens tidszone, som er indstillet under fanen »**Generelt**« i `/settings`. I den gratis version sker udgivelsen inden for et vindue på 12 timer fra det tidspunkt, med Premium inden for en time.

### Kan mine medlemmer se, hvem der har sanktioneret dem?

Kun hvis du markerer »**Moderator**« i de viste oplysninger i det offentlige modlog. For en automatisk handling angiver modlogget så RaidProtect.
