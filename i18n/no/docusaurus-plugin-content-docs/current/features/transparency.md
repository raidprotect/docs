---
title: "Åpenhet i modereringen på Discord"
heading: "Åpenhet: vis medlemmene moderasjonen din"
sidebar_label: Åpenhet
description: "Vis medlemmene hvordan Discord-serveren din modereres: jevnlige oppsummeringer, sanksjoner publisert i en kanal og kommandoen /transparency."
keywords: ["offentlige sanksjoner", "kunngjøre bans", "vise straffer", "offentlig modlogg", "åpenhet"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

På en Discord-server ser ikke medlemmene hva modereringsteamet gjør. **Åpenheten** i RaidProtect viser dem det, uten at du trenger å skrive noen rapport.

<TransparencyMockup />

<InBrief>

- <BotIcon name="Search" />**Hva den brukes til:** vise medlemmene hvor mange sanksjoner som gis, hvilke, og av hvem hvis du vil.
- <BotIcon name="Settings" />**Hvor du stiller den inn:** <SettingsPath to={['Moderering', 'Åpenhet']} />

</InBrief>

## <BotIcon name="Info" />Hvordan fungerer åpenheten? {#working}

Den har tre deler, som du kan kombinere:

| Del | Hva medlemmene dine ser |
|---|---|
| [Periodiske oppsummeringer](#recaps) | En oppsummering i tall av moderasjonen, publisert med jevne mellomrom i en kanal. |
| [Offentlig modlog](#modlog) | Hver modereringshandling, én for én, i en kanal. |
| [Kommandoen `/transparency`](#command) | Den siste rapporten, vist på forespørsel. |

## <BotIcon name="Settings" />Konfigurere åpenheten {#config}

1. Bruk [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Moderering**».
3. Klikk på «**Konfigurer**» ved siden av «**Åpenhet**».

Skjermen gir deg tilgang til «**Periodiske oppsummeringer**», «**Offentlig modlog**» og bryteren for «**Kommandoen /transparency**».

<Settings start="transparency" />

## <BotIcon name="Calendar" />Periodiske oppsummeringer {#recaps}

En oppsummering er en sammenfatning i tall av modereringshandlingene, publisert automatisk i en kanal med frekvensen du velger. Den inneholder:

- **det totale antallet modereringshandlinger** i perioden ;
- fordelingen per sanksjonstype (utestengelser, softbans, utkastelser, timeouts, mutes, jail, advarsler og andre handlinger) ;
- antallet **svindelforsøk blokkert av [ScamLens](./scam-images.md)** ;
- fordelingen mellom **automatiske** handlinger og handlinger **fra teamet**.

### Opprette en oppsummering {#create-recap}

<SettingsPath to={['Moderering', 'Åpenhet', 'Periodiske oppsummeringer']} />

1. Klikk på «**Legg til**» ved siden av en ledig plass.
2. Skjermen for den nye oppsummeringen åpnes: still inn **frekvensen**, **kanalen** den publiseres i, eventuelt en rolle som skal **omtales**, og klikk deretter på «**Aktiver**» til høyre for tittelen.

For å gå tilbake til en oppsummering senere klikker du på «**Rediger**» ved siden av den i listen.

<Settings start="recaps" />

En ny oppsummering opprettes deaktivert. Som standard er den ukentlig og publiseres rundt 08:00 i kanalen til den offentlige modloggen.

Tilgjengelige frekvenser er: **Ukentlig**, **Annenhver uke**, **Månedlig**, **Kvartalsvis** og **Årlig**. To oppsummeringer med samme frekvens kan ikke publiseres i samme kanal.

Fra skjermen for en oppsummering kan du også:

- «**Gi nytt navn**» til oppsummeringen (la feltet stå tomt for å bruke navnet på frekvensen);
- stille inn «**Tidspunkt**» for publiseringen (se nedenfor);
- klikke på «**Mate /transparency**» for å gjøre den til kilden for [kommandoen `/transparency`](#command);
- «**Slett**» den.

Du har rett til **1 oppsummering**, eller **5** med <PremiumTag /> (for eksempel en ukentlig oppsummering for teamet og en månedlig offentlig oppsummering).

### Publiseringstidspunkt {#recap-schedule}

1. På skjermen for en oppsummering klikker du på «**Tidspunkt**».
2. I vinduet velger du «**Publiseringstidspunkt**» (lokal tid, fra `00:00` til `23:00`).

<SettingsModal name="recapSchedule" />

| Versjon | Tidspunkt for publisering |
|---|---|
| Gratis | Innenfor et 12-timersvindu fra valgt klokkeslett |
| <PremiumTag /> | Omtrent på valgt klokkeslett, med 1 times margin |

Klokkeslettet du velger, følger **tidssonen til serveren**, som vises under linjen «**Tidspunkt**». Den stilles inn én gang for hele serveren:

<SettingsPath to={['Generelt', 'Tidssone']} />

Klikk på «**Endre**», og velg deretter forskyvningen din i «**Tidssone (UTC)**», eller skriv inn en «**Egen tidssone**» som `Europe/Paris`, som har forrang og håndterer sommertid automatisk.

<SettingsModal name="timezone" />

## <BotIcon name="Logs" />Offentlig modlog {#modlog}

Den offentlige modloggen publiserer **hver modereringshandling** i en kanal som medlemmene dine kan se, med bare de opplysningene du velger å vise.

<SettingsPath to={['Moderering', 'Åpenhet', 'Offentlig modlog']} />

1. Velg en kanal, eller klikk på «**Opprett en for meg**» (RaidProtect oppretter kanalen `public-modlog`, skrivebeskyttet for `@everyone`).
2. Under «**Viste opplysninger**» velger du: «**Årsak**», «**Moderator**», «**Varighet**», «**Sanksjonert medlem**» (som standard: Årsak og Varighet).
3. Under «**Publiserte sanksjoner**» velger du: «**Manuelle (teamet)**» og/eller «**Automatiske (RaidProtect)**» (som standard: begge).
4. Klikk på «**Aktiver**» til høyre for tittelen på skjermen.

<Settings start="modlog" />

Når handlingen er automatisk og visning av moderator er slått på, viser modloggen «RaidProtect» i stedet for navnet på moderatoren.

Meldingene i modloggen varsler ingen: verken det sanksjonerte medlemmet eller moderatoren får noen nevning.

## <BotIcon name="Search" />Kommandoen `/transparency` {#command}

<Command name="/transparency" />

Alle medlemmer kan bruke den til å se **den siste åpenhetsrapporten**, den for den siste avsluttede perioden. Bare medlemmet selv ser svaret.

- Kommandoen må slås på med bryteren «**Kommandoen /transparency**» på skjermen Åpenhet.
- Hvis du har flere oppsummeringer, utpeker knappen «**Mate /transparency**» på en oppsummering den som kilden kommandoen bruker. Denne oppsummeringen er merket med ⭐ i listen.

## Ofte stilte spørsmål {#faq}

### Hvordan vise sanksjonene til medlemmene på Discord?

Slå på den [offentlige modloggen](#modlog): RaidProtect publiserer hver modereringshandling i kanalen du velger, med opplysningene du krysser av for. Vil du bare vise tall, kan du heller planlegge en [periodisk oppsummering](#recaps).

### Er åpenheten gratis?

Ja. Gratisversjonen har 1 oppsummering, publisert innenfor et vindu på 12 timer. [Premium](/premium) lar deg planlegge 5, publisert innen én time.

### Får det sanksjonerte medlemmet varsel om den offentlige modloggen?

Nei. Meldingene i modloggen omtaler verken det sanksjonerte medlemmet eller moderatoren.

### Hvor mange oppsummeringer kan jeg planlegge?

Bare én i den gratis versjonen, opptil fem med [Premium](/premium).

### Når publiseres oppsummeringen?

På klokkeslettet du velger, i serverens tidssone som er stilt inn i fanen «**Generelt**» i `/settings`. I den gratis versjonen skjer publiseringen innenfor et vindu på 12 timer fra dette klokkeslettet, med Premium innen én time.

### Ser medlemmene mine hvem som sanksjonerte dem?

Bare hvis du huker av for «**Moderator**» under de viste opplysningene i den offentlige modloggen. For en automatisk handling viser modloggen da RaidProtect.
