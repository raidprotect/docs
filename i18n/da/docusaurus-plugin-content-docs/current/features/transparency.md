---
title: "Gennemsigtig moderering på Discord"
heading: "Gennemsigtighed: vis dine medlemmer din moderering"
sidebar_label: Gennemsigtighed
description: "Vis dine medlemmer, hvordan din Discord-server modereres: regelmæssige oversigter, sanktioner udgivet i en kanal og kommandoen /transparency."
keywords: ["offentlige sanktioner", "annoncér bans", "vis straffe", "offentlig modlog", "gennemsigtighed"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

På en Discord-server kan dine medlemmer ikke se, hvad dit modereringsteam gør. RaidProtects **Gennemsigtighed** viser dem det uden at du skal skrive en rapport.

<TransparencyMockup />

<InBrief>

- <BotIcon name="Search" />**Hvad den bruges til:** at vise dine medlemmer, hvor mange sanktioner der gives, hvilke, og hvem der gav dem, hvis du ønsker det.
- <BotIcon name="Settings" />**Hvor du indstiller den:** <SettingsPath to={['Moderering', 'Gennemsigtighed']} />

</InBrief>

## <BotIcon name="Info" />Hvordan fungerer Gennemsigtighed? {#working}

Den har tre dele, som du kan kombinere:

| Del | Hvad dine medlemmer ser |
|---|---|
| [Periodiske oversigter](#recaps) | Et opsummeret resume af moderationen i tal, udgivet med jævne mellemrum i en kanal. |
| [Offentligt modlog](#modlog) | Hver modereringshandling, én for én, i en kanal. |
| [Kommandoen `/transparency`](#command) | Den seneste rapport, vist efter behov. |

## <BotIcon name="Settings" />Indstil Gennemsigtighed {#config}

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Moderering**«.
3. Klik på »**Indstil**« ved siden af »**Gennemsigtighed**«.

Skærmen giver dig adgang til »**Periodiske oversigter**«, »**Offentligt modlog**« og kontakten »**Kommandoen /transparency**«.

<Settings start="transparency" />

## <BotIcon name="Calendar" />Periodiske oversigter {#recaps}

En oversigt er et resume i tal af modereringshandlingerne, som automatisk udgives i en kanal med den valgte hyppighed. Den indeholder:

- det **samlede antal modereringshandlinger** i perioden;
- fordelingen efter sanktionstype (bandlysninger, softbans, udsmidninger, timeouts, mutes, fængslinger, advarsler og andre handlinger);
- antallet af **svindelforsøg blokeret af [ScamLens](./scam-images.md)**;
- fordelingen mellem **automatiske** handlinger og **teamets** handlinger.

### Opret en oversigt {#create-recap}

<SettingsPath to={['Moderering', 'Gennemsigtighed', 'Periodiske oversigter']} />

1. Klik på »**Tilføj**« ud for en ledig plads.
2. Skærmen for den nye oversigt åbnes: indstil dens **hyppighed**, den **kanal**, den udgives i, eventuelt en rolle, der skal **omtales**, og klik derefter på »**Aktivér**« til højre for titlen.

For at vende tilbage til en oversigt senere klikker du på »**Rediger**« ved siden af den på listen.

<Settings start="recaps" />

En ny oversigt oprettes deaktiveret. Som standard er den ugentlig og udgives omkring kl. 08:00 i den offentlige modlog-kanal.

De tilgængelige hyppigheder er: **Ugentlig**, **Hver anden uge**, **Månedlig**, **Kvartalsvis** og **Årlig**. To oversigter med samme hyppighed kan ikke udgives i samme kanal.

På en oversigts skærm kan du også:

- »**Omdøbe**« oversigten (lad feltet stå tomt for at bruge hyppighedens navn).
- indstille dens »**Tidspunkt**« for udgivelse (se nedenfor).
- klikke på »**Fyld /transparency**« for at gøre den til kilden for [kommandoen `/transparency`](#command).
- »**Slette**« den.

Du kan have **1 oversigt**, eller **5** med <PremiumTag /> (for eksempel en ugentlig oversigt til teamet og en offentlig månedlig oversigt).

### Tidspunkt for udgivelse {#recap-schedule}

1. På en oversigts skærm klikker du på »**Tidspunkt**«.
2. I vinduet vælger du »**Tidspunkt for udgivelse**« (lokal tid, fra `00:00` til `23:00`).

<SettingsModal name="recapSchedule" />

| Version | Tidspunkt for udgivelse |
|---|---|
| Gratis | Inden for et vindue på 12 timer fra det valgte tidspunkt |
| <PremiumTag /> | Omkring det valgte tidspunkt, med 1 times margin |

Det valgte tidspunkt følger **serverens tidszone**, som vises under linjen »**Tidspunkt**«. Den indstilles kun én gang for hele serveren:

<SettingsPath to={['Generelt', 'Tidszone']} />

Klik på »**Rediger**«, og vælg derefter din forskydning i »**Tidszone (UTC)**«, eller angiv en »**Egen timezone**« som `Europe/Copenhagen`, som har forrang og håndterer sommertid automatisk.

<SettingsModal name="timezone" />

## <BotIcon name="Logs" />Offentligt modlog {#modlog}

Det offentlige modlog udgiver **hver modereringshandling** i en kanal, som dine medlemmer kan se, kun med de oplysninger, du vælger at vise.

<SettingsPath to={['Moderering', 'Gennemsigtighed', 'Offentligt modlog']} />

1. Vælg en kanal, eller klik på »**Opret en til mig**« (RaidProtect opretter kanalen `public-modlog`, skrivebeskyttet for `@everyone`).
2. Under »**Viste oplysninger**« vælger du: »**Årsag**«, »**Moderator**«, »**Varighed**«, »**Sanktioneret medlem**« (som standard: Årsag og Varighed).
3. Under »**Udgivne sanktioner**« vælger du: »**Manuelle (teamet)**« og/eller »**Automatiske (RaidProtect)**« (som standard: begge).
4. Klik på »**Aktivér**« til højre for skærmens titel.

<Settings start="modlog" />

Når handlingen er automatisk, og visning af moderatoren er slået til, angiver modlogget »RaidProtect« i stedet for moderatorens navn.

Beskederne i modlogget giver ingen besked til nogen: hverken det sanktionerede medlem eller moderatoren bliver omtalt.

## <BotIcon name="Search" />Kommandoen `/transparency` {#command}

<Command name="/transparency" />

Ethvert medlem kan bruge den til at se den **seneste gennemsigtighedsrapport**, altså den for den sidste afsluttede periode. Kun medlemmet selv kan se svaret.

- Kommandoen skal aktiveres med kontakten »**Kommandoen /transparency**« på skærmen Gennemsigtighed.
- Hvis du har flere oversigter, udpeger knappen »**Fyld /transparency**« på en oversigt den som den kilde, kommandoen bruger. Den oversigt er markeret med en ⭐ på listen.

## Ofte stillede spørgsmål {#faq}

### Hvordan viser jeg sanktioner til mine medlemmer på Discord?

Aktivér det [offentlige modlog](#modlog): RaidProtect udgiver hver modereringshandling i den kanal, du vælger, med de oplysninger, du markerer. Hvis du kun vil vise tal, kan du i stedet planlægge en [periodisk oversigt](#recaps).

### Er Gennemsigtighed gratis?

Ja. Den gratis version omfatter 1 oversigt, udgivet inden for et vindue på 12 timer. [Premium](/premium) giver mulighed for at planlægge 5, udgivet med 1 times margin.

### Får det sanktionerede medlem en notifikation fra det offentlige modlog?

Nej. Beskederne i modlogget omtaler hverken det sanktionerede medlem eller moderatoren.

### Hvor mange oversigter kan jeg planlægge?

Kun én i den gratis version, op til fem med [Premium](/premium).

### Hvornår udgives oversigten?

På det tidspunkt, du vælger, i serverens tidszone, som er indstillet under fanen »**Generelt**« i `/settings`. I den gratis version sker udgivelsen inden for et vindue på 12 timer fra det tidspunkt, med Premium inden for en time.

### Kan mine medlemmer se, hvem der har sanktioneret dem?

Kun hvis du markerer »**Moderator**« i de viste oplysninger i det offentlige modlog. For en automatisk handling angiver modlogget så RaidProtect.
