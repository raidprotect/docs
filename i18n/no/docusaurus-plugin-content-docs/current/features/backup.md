---
title: "Sikkerhetskopi av Discord-server: opprett og gjenopprett"
heading: "Sikkerhetskopier: gjenopprett serveren etter et problem"
sidebar_label: Sikkerhetskopier
description: "Sikkerhetskopier Discord-serveren din med RaidProtect, gjenopprett den etter et raid og angre et medlems endringer med noen få klikk."
keywords: ["backup", "gjenopprette server", "få tilbake slettet kanal", "slettede kanaler", "nuke", "server ødelagt", "ondsinnet moderator", "kopiere server", "angre"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import BackupMockup from '@site/src/components/DiscordMessage/mockups/backup';

Et raid, en [kapret staff-konto](/learn/hacked-account) eller en tabbe? Med sikkerhetskopiene i RaidProtect setter du Discord-serveren tilbake som den var, uten å gjøre alt om for hånd.

<BackupMockup />

<InBrief>

- <BotIcon name="Backup" />**Hva den brukes til:** få tilbake kanalene, rollene og tillatelsene deres etter et raid eller en feil.
- <BotIcon name="Time" />**Som standard:** en automatisk sikkerhetskopi lar deg gå tilbake 2 dager. Den starter ved din første `/backup`.
- <BotIcon name="Settings" />**Hvor du finner den:** `/backup`, eller <SettingsPath to={['Verktøy', 'Sikkerhetskopier']} />

</InBrief>

| Situasjonen din | Hva du gjør |
| --- | --- |
| Et medlem har [ødelagt alt](/learn/discord-nuke), eller en kanal ble slettet ved en feil | [Gå tilbake i tid](#undo): bare endringene du velger angres. |
| Hele serveren er rammet | [Gjenopprett en sikkerhetskopi](#restore): serveren går tilbake til tilstanden på en bestemt dag. |
| Du forbereder en stor endring | [Opprett en sikkerhetskopi](#create) før du starter. |

## <BotIcon name="Info" />Hvordan fungerer det? {#working}

RaidProtect holder på to ting for deg:

- **Tilstanden til serveren** for 2 dager siden: det er den [automatiske sikkerhetskopien](#automatic). Den starter ved din første `/backup`.
- **Hver endring som er gjort siden**, med utfører og dato: det er det som gjør at du kan [gå tilbake i tid](#undo). Ingenting å slå på.

Du kan legge til dine egne sikkerhetskopier. RaidProtect gjenoppretter aldri noe av seg selv: en **forhåndsvisning** viser hva som kommer til å endres, og ingenting flyttes før du har bekreftet.

<Command name="/backup" />

Alt skjer i denne kommandoen. Klikk på knappene for å prøve:

<Settings start="backup" />

## <BotIcon name="Backup" />Opprett en sikkerhetskopi {#create}

1. Klikk på «**Opprett**» i `/backup`.
2. Gi den et navn, og send.

Den beholdes til du sletter den. Du har rett til **1 sikkerhetskopi**, eller **5** med <PremiumTag />.

| Lagres | Lagres ikke |
| --- | --- |
| Kategorier, kanaler og tillatelsene deres | Meldingene |
| Roller, tillatelsene og rekkefølgen deres | Medlemmene og rollene deres |
| Serverinnstillinger | |
| Emojier, klistremerker og lyder | |

### Detaljene til en sikkerhetskopi {#card}

Klikk på «**Åpne**» for å se hva en sikkerhetskopi inneholder, og hva som har endret seg på serveren siden. Menyen «**…**» lar deg gi den nytt navn eller slette den.

## <BotIcon name="Time" />Den automatiske sikkerhetskopien {#automatic}

Det finnes én per server. Den flyttes fram hver dag, slik at du alltid har en fersk tilstand for hånden, selv om du aldri har opprettet en sikkerhetskopi.

**Åpne `/backup` én gang med en gang**: det er det som starter den.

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

## <BotIcon name="Rollback" />Gå tilbake i tid {#undo}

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

Alt medlemmet har endret siden, er allerede avkrysset: du trenger bare å sjekke forhåndsvisningen.

### Filtrene {#undo-filters}

De tre filtrene kan kombineres. For en bestemt periode klikker du på «**Velg datoer…**» og skriver for eksempel `14/12 18:00` eller `2026-12-14 18:00`.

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
En gjenopprettet kanal kommer tilbake **uten meldingene sine**. En gjenopprettet [webhook](/learn/discord-webhook) får ny adresse: bytt ut den gamle overalt hvor du brukte den.
:::

<details>
<summary>En merket endring er ikke med i forhåndsvisningen?</summary>

Forhåndsvisningen sier hvor mange endringer som er utelatt, og hvorfor:

- serveren er allerede som før;
- kanalen eller rollen som ble endret, finnes ikke lenger: kryss også av for slettingen for å få den tilbake;
- rollen står over RaidProtects rolle: flytt RaidProtects rolle opp, og klikk deretter på «**Oppdater**»;
- det mangler opplysninger for å angre den.

</details>

<details>
<summary>Listen over endringer er tom?</summary>

RaidProtect leser endringene i Discords handlingslogg: den trenger tillatelsen «**Se revisjonsloggen**». Du trenger ikke å slå på [loggene](./logs.md).

</details>

## <BotIcon name="Refresh" />Gjenopprett en sikkerhetskopi {#restore}

1. Klikk på «**Åpne**» ved siden av en sikkerhetskopi i `/backup`, og deretter på «**Gjenopprett**».
2. Velg en [modus](#modes).
3. Les forhåndsvisningen, og bekreft.

<Settings start="backupRestore" />

### Hvilken modus bør jeg velge? {#modes}

| Modus | Oppretter på nytt det som mangler | Setter tilbake det som er endret | Sletter det som er nytt |
| --- | :---: | :---: | :---: |
| **Opprett det som mangler** | Ja | Nei | Nei |
| **Opprett og tilbakestill** | Ja | Ja | Nei |
| **Erstatt serveren** | Ja | Ja | Ja |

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
| En kanal har innstillingen «**Administrer tillatelser**» | Gi tillatelsen «**Administrator**» til RaidProtect: Discord krever det. |
| Det er rollen til en bot eller til boosts | Ingenting: bare Discord kan opprette den på nytt. |

RaidProtect sletter aldri sine egne roller, og heller ikke regelkanalen og oppdateringskanalen på en fellesskapsserver.

</details>

<details>
<summary>Forhåndsvisningen nevner farlige tillatelser?</summary>

En rolle kommer til å få sensitive tillatelser, noen ganger til og med **alle medlemmene på serveren** (`@everyone`). Fortsett bare hvis du vet hvor de kommer fra.

</details>

<details>
<summary>En emoji eller et bilde kom ikke tilbake?</summary>

RaidProtect kopierer ikke bildene. De kommer tilbake så lenge Discord beholder originalfilen. Ellers sier resultatet fra om det.

</details>

## <BotIcon name="Activity" />Mens operasjonen pågår {#progress}

RaidProtect gjør endringene én etter én. Du kan lukke meldingen: alt fortsetter, og oppsummeringen kommer i [RaidProtect-loggene](./moderation.mdx#logs). Du kan også avbryte, men det som allerede er gjort, blir stående.

<details>
<summary>Hvorfor starter det ikke med en gang?</summary>

Bare én operasjon kjører om gangen per server, og en kø deles mellom alle serverne. En server som allerede har gjort mange endringer på en time, venter også litt: skjermen viser starttidspunktet, og alt starter uten at du må gjøre noe. [Premium](/premium)-servere går foran og går raskere.

</details>

<details>
<summary>Det er feil i resultatet?</summary>

Resultatet gir årsaken til hver feil. Rett opp det som blokkerer, og start forhåndsvisningen på nytt: den viser bare det som gjenstår.

</details>

### Innstillingene dine i RaidProtect følger med {#rewire}

Er en loggkanal eller en jail-rolle slettet og så opprettet på nytt? RaidProtect bruker den nye versjonen, uten at du trenger å stille inn noe. Eneste unntak: hvis kanalen til [captchaen](./captcha.md) har forsvunnet, slår du på captchaen igjen i `/settings`.

## <BotIcon name="Key" />Hvem kan gjenopprette? {#access}

Som standard kan **bare eieren av serveren** gjenopprette, gå tilbake i tid eller slette en sikkerhetskopi. Eieren kan tillate det for alle administratorer i `/backup` > «**Hvem kan gjenopprette**».

Administratorer kan alltid opprette en sikkerhetskopi og se listen over endringer.

:::warning
En kapret administratorkonto kunne erstattet hele serveren. Åpne gjenopprettingen bare hvis du stoler på hver administrator.
:::

## <BotIcon name="AuditLogs" />Historikk {#history}

Knappen «**Historikk**» i `/backup` viser de 10 siste gjenopprettingene og tilbakegangene: hvem, når, og resultatet. [Serverloggene](./logs.md) noterer også hver sikkerhetskopi som opprettes eller slettes.

## Ofte stilte spørsmål {#faq}

### Hvordan henter jeg tilbake en slettet Discord-kanal?

Kjør `/backup` og åpne «**Automatisk sikkerhetskopi**». Klikk på «**Se endringene**», kryss av for slettingen av kanalen, sjekk forhåndsvisningen, og klikk på «**Gå tilbake i tid**». Kanalen opprettes på nytt med tillatelsene sine, men uten meldingene. Du kan gå tilbake 2 dager, 30 med [Premium](/premium). Som standard kan [bare eieren av serveren](#access) gjøre det.

### Kan man hente tilbake meldingene i en slettet Discord-kanal?

Nei. En sikkerhetskopi inneholder kanalene, rollene, tillatelsene og innstillingene til serveren, aldri meldingene. En kanal som opprettes på nytt, kommer tilbake tom.

### Hvordan tar jeg sikkerhetskopi av Discord-serveren min?

Kjør `/backup`, klikk på «**Opprett**», gi sikkerhetskopien et navn, og send. Den beholdes til du sletter den. I tillegg oppdaterer RaidProtect en automatisk sikkerhetskopi hver dag, så snart du har åpnet `/backup` én gang.

### Hva gjør jeg hvis en staff-konto er kapret?

Fjern først tillatelsene til medlemmet, eller bann det. Åpne deretter «**Automatisk sikkerhetskopi**» i `/backup` og filtrer endringene på dette medlemmet: du kan [angre alt medlemmet har endret](#undo-member) uten å røre resten av serveren.

### Er sikkerhetskopi av serveren gratis?

Ja. Du har rett til 1 sikkerhetskopi som du oppretter selv, i tillegg til den automatiske sikkerhetskopien som går tilbake 2 dager. Med [Premium](/premium) går du til 5 sikkerhetskopier og 30 dager, og operasjonene dine går foran i køen.
