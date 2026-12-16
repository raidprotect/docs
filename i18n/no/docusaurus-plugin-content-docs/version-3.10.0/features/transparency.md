---
title: Åpenhet
description: "Åpenhet i RaidProtect viser medlemmene dine hvordan serveren modereres: periodiske oppsummeringer, offentlig modlog og kommandoen /transparency."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

<TransparencyMockup />

Åpenhet lar deg vise medlemmene dine hvordan serveren modereres. Den bygger på tre utfyllende elementer: **periodiske modereringsoppsummeringer**, en **offentlig modlog** og **kommandoen `/transparency`**.

## 🛠️ Sette opp Åpenhet {#config}

1. Bruk [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Moderering**».
3. Klikk på «**Konfigurer**» ved siden av «**Åpenhet**».

Skjermen gir deg tilgang til «**Periodiske oppsummeringer**», «**Offentlig modlog**» og bryteren for «**Kommandoen /transparency**».

<Settings start="transparency" />

## 📊 Periodiske oppsummeringer {#recaps}

En oppsummering er et samlet sammendrag av modereringshandlingene, som publiseres automatisk i en kanal med den frekvensen du velger.

1. Bruk [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Moderering**».
3. Klikk på «**Konfigurer**» ved siden av «**Åpenhet**».
4. Klikk på «**Konfigurer**» ved siden av «**Periodiske oppsummeringer**».
5. Klikk på «**Legg til**» ved siden av en ledig plass.
6. Skjermen for den nye oppsummeringen åpnes: still inn **frekvensen**, **kanalen** den publiseres i, eventuelt en rolle som skal **nevnes**, og klikk deretter på «**Aktiver**» til høyre for tittelen.

For å gå tilbake til en oppsummering senere klikker du på «**Rediger**» ved siden av den i listen.

<Settings start="recaps" />

En ny oppsummering opprettes deaktivert, ukentlig, publisert rundt 08:00, i kanalen for den offentlige modloggen. De tilgjengelige frekvensene er: **Ukentlig** (standard), **Annenhver uke**, **Månedlig**, **Kvartalsvis** og **Årlig**. To oppsummeringer med samme frekvens kan ikke publiseres i samme kanal.

Fra skjermen for en oppsummering kan du også:

- «**Gi nytt navn**» til oppsummeringen (la feltet stå tomt for å bruke navnet på frekvensen);
- stille inn «**Tidspunkt**» for publiseringen (se nedenfor);
- klikke på «**Mate /transparency**» for å gjøre den til kilden for [kommandoen `/transparency`](#command);
- «**Slett**» den.

Oppsummeringen inneholder:
- det **totale antallet modereringshandlinger** i perioden;
- en oversikt per type sanksjon (utestengelser, softbans, utkastelser, timeouts, mutes, jail-plasseringer, advarsler og andre handlinger);
- antall **svindelforsøk blokkert av [ScamLens](./scam-images.md)**;
- fordelingen mellom **automatiske** handlinger og handlinger **fra teamet**.

**Grenser:** 1 oppsummering i den gratis versjonen, 5 oppsummeringer i [Premium](/no/premium)-versjonen (for eksempel en ukentlig oppsummering for teamet og en månedlig offentlig oppsummering).

### Publiseringstidspunkt {#recap-schedule}

1. På skjermen for en oppsummering klikker du på «**Tidspunkt**».
2. I vinduet velger du «**Publiseringstidspunkt**» (lokal tid, fra `00:00` til `23:00`).

<SettingsModal name="recapSchedule" />

| Versjon | Tidspunkt for publisering |
|---|---|
| Gratis | Innenfor et 12-timersvindu fra valgt klokkeslett |
| [Premium](/no/premium) | Rundt valgt klokkeslett, innen 1 time |

Klokkeslettet du velger, følger **serverens tidssone**, som vises under linjen «**Tidspunkt**». Den stilles inn én gang for hele serveren, i fanen «**Generelt**»:

1. Bruk [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Generelt**».
3. Klikk på «**Rediger**» ved siden av «**Tidssone**».
4. Velg forskyvningen din under «**Tidssone (UTC)**», eller skriv inn en «**Egen tidssone**» som `Europe/Paris`, som har forrang og håndterer sommertid automatisk.

<SettingsModal name="timezone" />

## 📢 Offentlig modlog {#modlog}

Den offentlige modloggen publiserer **hver modereringshandling** i en kanal som medlemmene dine kan se, med bare de opplysningene du velger å vise.

1. Bruk [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Moderering**».
3. Klikk på «**Konfigurer**» ved siden av «**Åpenhet**».
4. Klikk på «**Konfigurer**» ved siden av «**Offentlig modlog**».
5. Velg en kanal, eller klikk på «**Opprett en for meg**» (RaidProtect oppretter kanalen `public-modlog`, skrivebeskyttet for @everyone).
6. Under «**Viste opplysninger**» velger du: «**Årsak**», «**Moderator**», «**Varighet**», «**Sanksjonert medlem**» (standard: Årsak og Varighet).
7. Under «**Publiserte sanksjoner**» velger du: «**Manuelle (teamet)**» og/eller «**Automatiske (RaidProtect)**» (standard: begge).
8. Klikk på «**Aktiver**» til høyre for tittelen på skjermen.

<Settings start="modlog" />

Når handlingen er automatisk og visning av moderatoren er slått på, viser modloggen «RaidProtect» i stedet for navnet på moderatoren.

Meldingene i modloggen varsler ingen: verken det sanksjonerte medlemmet eller moderatoren får noen nevning.

## 📜 Kommandoen `/transparency` {#command}

Bruk kommandoen: ```/transparency```

Den lar alle medlemmer se den **siste åpenhetsrapporten** for den avsluttede perioden (flyktig svar, bare synlig for medlemmet).

- Kommandoen må slås på med bryteren «**Kommandoen /transparency**» på skjermen Åpenhet.
- Hvis du har flere oppsummeringer, utpeker knappen «**Mate /transparency**» på en oppsummering den som kilden kommandoen bruker. Denne oppsummeringen er merket med ⭐ i listen.

## Ofte stilte spørsmål {#faq}

### Hvor mange oppsummeringer kan jeg planlegge?

Bare én i den gratis versjonen, opptil fem med [Premium](/no/premium).

### Når publiseres oppsummeringen?

På klokkeslettet du velger, i serverens tidssone som er stilt inn i fanen «**Generelt**» i `/settings`. I den gratis versjonen skjer publiseringen innenfor et vindu på 12 timer fra dette klokkeslettet, med Premium innen én time.

### Ser medlemmene mine hvem som sanksjonerte dem?

Bare hvis du huker av for «**Moderator**» under de viste opplysningene i den offentlige modloggen. For en automatisk handling viser modloggen da RaidProtect.
