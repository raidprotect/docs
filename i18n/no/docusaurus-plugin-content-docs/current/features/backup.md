---
title: Sikkerhetskopier
description: "Sikkerhetskopier Discord-serveren din med RaidProtect (kanaler, roller, tillatelser, innstillinger, emojier), gjenopprett den etter en raid og angre et medlems endringer med noen få klikk."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

En raid, en kapret stabskonto eller en feilhandling? Med `/backup` setter du serveren tilbake slik den var, uten å gjøre alt om for hånd.

| Situasjonen din | Hva du gjør |
| --- | --- |
| Et medlem har ødelagt alt, eller en kanal ble slettet ved en feil | [Gå tilbake i tid](#undo): bare endringene du velger, angres. |
| Hele serveren er rammet | [Gjenopprett en sikkerhetskopi](#restore): serveren får tilbake tilstanden fra en bestemt dag. |
| Du forbereder en stor endring | [Opprett en sikkerhetskopi](#create) før du starter. |

## ❓ Hvordan fungerer det? {#working}

RaidProtect beholder to ting for deg:

- **Tilstanden til serveren** fra for 2 dager siden: det er den [automatiske sikkerhetskopien](#automatic). Den starter med din første `/backup`.
- **Hver endring siden da**, med forfatter og dato: det er dette som gjør det mulig å [gå tilbake i tid](#undo). Du trenger ikke å slå på noe.

Du kan legge til dine egne sikkerhetskopier. RaidProtect gjenoppretter aldri noe på egen hånd: en **forhåndsvisning** viser hva som kommer til å endres, og ingenting rører seg før du har bekreftet.

Alt skjer i `/backup`, eller i `/settings` > Verktøy > Sikkerhetskopier. Klikk på knappene for å prøve:

<Settings start="backup" />

## 💾 Opprette en sikkerhetskopi {#create}

1. Klikk på «**Opprett**» i `/backup`.
2. Gi den et navn, og send.

Den beholdes til du sletter den. Du har rett på **1 sikkerhetskopi**, eller **5** med <PremiumTag />

| Lagres | Lagres ikke |
| --- | --- |
| Kategorier, kanaler og tillatelsene deres | Meldingene |
| Roller, tillatelsene og rekkefølgen deres | Medlemmene og rollene deres |
| Serverinnstillinger | |
| Emojier, klistremerker og lyder | |

### Detaljene til en sikkerhetskopi {#card}

Klikk på «**Åpne**» for å se hva en sikkerhetskopi inneholder, og hva som har endret seg på serveren siden. Menyen «**…**» lar deg gi den nytt navn eller slette den.

## 🕒 Den automatiske sikkerhetskopien {#automatic}

Det finnes én per server. Den flyttes fram hver dag, slik at du alltid har en fersk tilstand for hånden, selv om du aldri har opprettet en sikkerhetskopi.

**Åpne `/backup` én gang nå**: det er dette som starter den.

| | Uten Premium | <PremiumTag /> |
| --- | --- | --- |
| Du kan gå tilbake | 2 dager | 30 dager |

- Den teller ikke med i grensen din for sikkerhetskopier.
- Hvis RaidProtect blir kastet ut under en raid, finner du den igjen når du inviterer den på nytt. Dette fungerer bare hvis `/backup` allerede har vært åpnet én gang.
- Åpnes den først etter en raid, viser den likevel serveren fra før endringene de siste 2 dagene (30 med Premium).

<details>
<summary>Hvorfor viser menyen «Under klargjøring»?</summary>

RaidProtect leser serveren din, rett etter at `/backup` ble åpnet for første gang. Vent et øyeblikk, og åpne så menyen på nytt.

</details>

## ⏪ Gå tilbake i tid {#undo}

Å gå tilbake i tid angrer **bare endringene du velger**. Resten av serveren røres ikke.

1. Åpne «**Automatisk sikkerhetskopi**» i `/backup`.
2. Filtrer om nødvendig etter medlem, periode eller type, og klikk deretter på «**Se endringene**».
3. Merk endringene som skal angres. Med et filter er de allerede merket.
4. Klikk på «**Se forhåndsvisning**» for å se hva som kommer til å endres.
5. Klikk på «**Gå tilbake i tid**».

<Settings start="backupAuto" />

### Etter en kapret konto {#undo-member}

1. **Fjern tillatelsene til medlemmet, eller bann det.** Ellers kan det begynne på nytt mens RaidProtect reparerer.
2. Velg kontoen til medlemmet i «**Filtrer etter medlem**».
3. Oppgi når det hele begynte i «**Filtrer etter periode**».

Alt medlemmet har endret siden da, er allerede merket: du trenger bare å sjekke forhåndsvisningen.

### Filtrene {#undo-filters}

De tre filtrene kan kombineres. For en nøyaktig periode klikker du på «**Velg datoer…**» og skriver bare `14/12 18:00` eller `2026-12-14 18:00`.

Én tilbakegang angrer **maks 500 endringer**. Utover det starter du en til, eller [gjenoppretter en sikkerhetskopi](#restore).

### Hva som kan angres {#undo-kinds}

| Kan angres | Kan ikke angres |
| --- | --- |
| Kanaler, kategorier og roller som er opprettet, slettet eller endret | Slettede meldinger |
| Serverinnstillinger | Medlemmer som er kastet ut eller bannlyst |
| Emojier, klistremerker, lyder, webhooks og arrangementer | Bots og integrasjoner som er fjernet |
| Roller gitt til eller fjernet fra et medlem, kallenavn | Invitasjoner, tråder og AutoMod-regler som er slettet |
| Bots, invitasjoner, tråder og AutoMod-regler som er lagt til | |

:::warning
En kanal som opprettes på nytt, kommer tilbake **uten meldingene sine**. En webhook som opprettes på nytt, får en ny adresse: erstatt den gamle overalt der du brukte den.
:::

<details>
<summary>En merket endring er ikke med i forhåndsvisningen?</summary>

Forhåndsvisningen sier hvor mange endringer som utelates, og hvorfor:

- serveren er allerede som før;
- kanalen eller rollen som ble endret, finnes ikke lenger: merk også slettingen av den for å få den tilbake;
- rollen står over rollen til RaidProtect: flytt RaidProtects rolle opp, og klikk deretter på «**Oppdater**»;
- det mangler opplysninger for å angre den.

</details>

<details>
<summary>Listen over endringer er tom?</summary>

RaidProtect leser endringene i revisjonsloggen til Discord: den trenger tillatelsen «**Se revisjonsloggen**». Du trenger ikke å slå på [loggene](./logs.md).

</details>

## ♻️ Gjenopprette en sikkerhetskopi {#restore}

1. Klikk på «**Åpne**» ved siden av en sikkerhetskopi i `/backup`, og deretter på «**Gjenopprett**».
2. Velg en [modus](#modes).
3. Les forhåndsvisningen, og bekreft.

<Settings start="backupRestore" />

### Hvilken modus skal du velge? {#modes}

| Modus | Oppretter på nytt det som mangler | Setter tilbake det som er endret | Sletter det som er nytt |
| --- | :---: | :---: | :---: |
| **Opprett det som mangler** | ✅ | ❌ | ❌ |
| **Opprett og tilbakestill** | ✅ | ✅ | ❌ |
| **Erstatt serveren** | ✅ | ✅ | ✅ |

Er du i tvil, behold «**Opprett og tilbakestill**»: ingenting slettes.

:::danger
«**Erstatt serveren**» kan ikke angres. En slettet kanal mister meldingene sine, og en slettet rolle fjernes fra medlemmene. RaidProtect ber deg derfor skrive av navnet på serveren før det begynner.
:::

### Gjenopprette bare en del {#partial}

I forhåndsvisningen lar menyen «**Elementer**» deg velge bare noen roller, kanaler eller kategorier. Emojier, klistremerker, lyder og bilder på serveren kommer bare tilbake med en full gjenoppretting.

<details>
<summary>Forhåndsvisningen sier at et element ikke kan gjenopprettes?</summary>

| Hva som blokkerer | Hva du gjør |
| --- | --- |
| Rollen står over rollen til RaidProtect | Flytt RaidProtects rolle opp, og klikk deretter på «**Oppdater**». |
| Rollen står over din | Be eieren, eller et medlem som står høyere. |
| RaidProtect har ikke tillatelsen som skal gis tilbake | Gi den til RaidProtects rolle. |
| En kanal stiller inn «**Administrer tillatelser**» | Gi tillatelsen «**Administrator**» til RaidProtect: Discord krever det. |
| Det er rollen til en bot eller til boostene | Ingenting: bare Discord kan opprette den på nytt. |

RaidProtect sletter aldri sine egne roller, og heller ikke regelkanalen og oppdateringskanalen på en fellesskapsserver.

</details>

<details>
<summary>Forhåndsvisningen nevner farlige tillatelser?</summary>

En rolle kommer til å få sensitive tillatelser, noen ganger til og med **alle medlemmene på serveren** (@everyone). Fortsett bare hvis du vet hvor de kommer fra.

</details>

<details>
<summary>En emoji eller et bilde kom ikke tilbake?</summary>

RaidProtect kopierer ikke bildene. De kommer tilbake så lenge Discord beholder originalfilen. Ellers sier resultatet fra om det.

</details>

## ⏳ Under operasjonen {#progress}

RaidProtect gjør endringene én etter én. Du kan lukke meldingen: alt fortsetter, og sammendraget kommer i [loggene til RaidProtect](./moderation.mdx#logs). Du kan også avbryte, men det som allerede er gjort, blir stående.

<details>
<summary>Hvorfor starter det ikke med en gang?</summary>

Bare én operasjon kjører om gangen per server, og en kø deles av alle serverne. En server som allerede har gjort mange endringer den siste timen, venter også litt: skjermen oppgir starttidspunktet, og alt starter uten at du gjør noe. [Premium](/no/premium)-servere kommer foran og går raskere.

</details>

<details>
<summary>Det er feil i resultatet?</summary>

Resultatet oppgir årsaken til hver feil. Rett opp det som blokkerer, og start forhåndsvisningen på nytt: den viser bare det som gjenstår.

</details>

### Innstillingene dine i RaidProtect følger med {#rewire}

Ble en loggkanal eller en jailrolle slettet og opprettet på nytt? RaidProtect bruker den nye versjonen, uten at du stiller inn noe. Eneste unntak: hvis kanalen til [captcha](./captcha.md) var borte, slår du captcha på igjen i `/settings`.

## 🔐 Hvem kan gjenopprette? {#access}

Som standard kan **bare eieren av serveren** gjenopprette, gå tilbake i tid eller slette en sikkerhetskopi. Eieren kan tillate det for alle administratorer i `/backup` > «**Hvem kan gjenopprette**».

Administratorer kan alltid opprette en sikkerhetskopi og se listen over endringer.

:::warning
En kapret administratorkonto kunne erstattet hele serveren. Åpne gjenopprettingen bare hvis du stoler på hver administrator.
:::

## 📜 Historikk {#history}

Knappen «**Historikk**» i `/backup` viser de 10 siste gjenopprettingene og tilbakegangene: hvem, når og resultatet. [Serverloggene](./logs.md) noterer også hver sikkerhetskopi som opprettes eller slettes.
