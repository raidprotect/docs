---
title: Anti-raid
description: "RaidProtects raid-tilstand blokerer øjeblikkeligt massetilgang til din Discord-server, automatisk så snart en mistænkelig bølge opdages."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

{/* <RaidModeMockup /> : forældet i 3.5.0 (viser udsmidning som raid-tilstandens eneste handling) */}

## Raid-tilstand {#raid-mode}

RaidProtects **raid-tilstand** er en nødfunktion, der håndterer nye brugere, som forsøger at tilslutte sig din server under en [mistænkelig bølge af tilgang](/da/learn/discord-raid), i højst 24 timer. Vores beskyttelsesbot aktiverer den af sig selv, så snart den opdager en bølge, og du kan også udløse den manuelt. Du vælger, hvad vi gør med de nyankomne: blokere invitationer, smide dem ud eller sende dem til [captchaen](./captcha.md). Hvis du vil lukke serveren for nye medlemmer på længere sigt, kan du bruge [kommandoen `/joinlock`](./join-lock.mdx).

### ❓ Hvordan virker raid-tilstanden? {#working}

- **Opdagelse:** **Auto RaidMode** aktiverer raid-tilstanden, når for mange brugere tilslutter sig din server samtidig. Som standard udløses den ved 10 ankomster på 10 sekunder.
- **Reaktion:** under raid-tilstanden behandles de nyankomne efter den [handling under raidet](#action), du har valgt. Kontiene fra den bølge, der udløste tilstanden, bliver også behandlet: de smides ud eller sendes tilbage bag captchaen med captcha-handlingerne.
- **Afslutning:** raid-tilstanden slukker af sig selv efter den [indstillede varighed](#duration), 5 minutter som standard.
- **Logs:** der sendes en besked i logkanalen, hver gang den aktiveres og deaktiveres.
- **Velkomst:** [velkomstbeskeden](./onboarding.md#welcome-message) tier under bølgen, så velkomstkanalen ikke oversvømmes.

:::warning
Med handlingen »**Bloker invitationer**« (standard) er Discords community-funktioner uundværlige for raid-tilstanden. [Følg vores guide for at kontrollere, at Community er aktiveret på din server.](../guides/community.md) De andre handlinger fungerer uden Community.
:::

#### Aktivering {#enable}

En bruger med tilladelsen til at smide medlemmer ud kan aktivere raid-tilstanden manuelt.

Brug kommandoen: ```/raidmode [status] [duration]```

- Uden en indstilling viser kommandoen raid-tilstandens status med en knap til at aktivere eller deaktivere den.
- Erstat `[status]` med **True** for at aktivere den og **False** for at deaktivere den.
- Erstat `[duration]` med den ønskede varighed (for eksempel `30m` eller `2h`, højst 24 timer). Uden varighed bruger vi den fra Auto RaidMode.

Der sendes automatisk en besked i logkanalen for at melde aktiveringen. Den manuelle raid-tilstand anvender samme [handling](#action) som Auto RaidMode.

#### Deaktivering {#disable}

Raid-tilstanden deaktiveres af sig selv, når varigheden er gået. Du kan også stoppe den tidligere med kommandoen `/raidmode`, når truslen er afværget. 😇

:::info
Kommandoen `raidmode` kan [bruges med præfiks](../guides/prefix.md).
:::

### 🚨 Indstilling af den automatiske raid-tilstand {#config}

Hvis din server ofte får mange nye medlemmer på én gang, er det en god idé at ændre tærsklen for at undgå falske positiver. Alle indstillinger findes på samme skærm.

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Ankomster**«.
3. Klik på »**Indstil**« ved siden af »**Auto RaidMode**«.

Kontakten øverst til højre på skærmen aktiverer eller deaktiverer Auto RaidMode. RaidProtect har brug for tilladelsen `MANAGE_GUILD`.

<Settings start="antiraid" />

#### Tærskel for medlemmer {#threshold}

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Ankomster**«.
3. Klik på »**Indstil**« ved siden af »**Auto RaidMode**«.
4. Under »**Antal medlemmer / 10 sekunder**« vælger du 10, 15, 20 eller 30 medlemmer eller en »**Tilpasset værdi**«.

Tærsklen regnes inden for et vindue på 10 sekunder. Standardværdien er 10 medlemmer.

:::note
Vi anbefaler en værdi mellem 10 og 20 medlemmer på 10 sekunder, for at systemet virker effektivt.
:::

#### Raid-tilstandens varighed {#duration}

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Ankomster**«.
3. Klik på »**Indstil**« ved siden af »**Auto RaidMode**«.
4. Under »**Varighed før deaktivering**« vælger du 1, 2, 5 eller 10 minutter eller en »**Tilpasset værdi**« fra 10 sekunder til 24 timer (for eksempel `5m 30s`).

Standardvarigheden er 5 minutter.

#### Handling under raidet {#action}

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Ankomster**«.
3. Klik på »**Indstil**« ved siden af »**Auto RaidMode**«.
4. Under »**Handling under raidet**« vælger du den handling, der skal anvendes på de nyankomne.

| Handling | Virkning på de nyankomne | Tilgængelighed |
|---|---|---|
| »**Bloker invitationer**« (standard) | Discord lukker serverens invitationer, ingen nye kommer ind. | Gratis, Community kræves |
| »**Smid nyankomne ud**« | Hver nyankommen smides ud og får en privat besked, der opfordrer vedkommende til at vende tilbage, når raid-tilstanden er deaktiveret. | [Premium](/da/premium) |
| »**Send til captcha**« | De nyankomne tager captchaen i stedet for at blive smidt ud. | Gratis, aktiv captcha kræves |
| »**Captcha på pause under raidet**« | De nyankomne venter foran captchaen og tager den efter bølgen. | Gratis, aktiv captcha kræves |

:::tip
Med captcha-handlingerne bør du indstille [captchaens udløsning](./captcha.md#trigger) til **Automatisk**: så er captchaen kun påkrævet under raids, og de nyankomne kommer direkte ind resten af tiden.
:::

#### Udsmidningstilstand <span className="badge-premium">Premium</span> {#kick-mode}

Den gamle kontakt »**Udsmidningstilstand**« er blevet til handlingen »**Smid nyankomne ud**« under [handling under raidet](#action). Den er stadig forbeholdt [**Premium**](/da/premium)-servere og fungerer uden Discord Community. Hvis Premium udløber, vender handlingen tilbage til »**Bloker invitationer**«. På samme måde falder en captcha-handling, hvor captchaen ikke kan bruges, tilbage på den normale tilstand (bølgen smides ud, derefter blokeres invitationer), aldrig på udsmidning.

#### Luk private beskeder automatisk {#close-dm}

Du kan indstille **Auto RaidMode** til at **lukke serverens private beskeder automatisk**, så snart den aktiveres. Det giver et ekstra lag beskyttelse under et raid: nye konti kan ikke længere kontakte dine medlemmer privat for at [phishe](/da/learn/token-grabber) dem eller franarre dem penge.

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Ankomster**«.
3. Klik på »**Indstil**« ved siden af »**Auto RaidMode**«.
4. Klik på »**Aktivér**« ved siden af »**Luk private beskeder**«.

Når raid-tilstanden slutter, vender de private beskeder tilbage til deres tidligere indstilling.

:::info
Denne indstilling gælder kun med handlingen »**Bloker invitationer**«, som bruger Discords sikkerhedshandlinger. Den supplerer den [permanente lukning af private beskeder](./dm-lock.mdx): uden permanent lukning er de private beskeder kun lukket under et aktivt raid.
:::

### 🎫 Bypass af raid-tilstanden {#bypass-raid}

Venter du på et legitimt medlem, mens et raid står på? Giv vedkommende lov til at tilslutte sig trods raid-tilstanden:

Brug kommandoen: ```/bypass raid [user]```

Erstat `[user]` med det ønskede [ID](../guides/id.mdx). Brugeren har så 10 minutter til at tilslutte sig serveren uden at blive smidt ud af raid-tilstanden. Du kan også bruge kommandoen uden at angive en bruger for at se den aktuelle liste over brugere med bypass (højst 7 brugere samtidig).

:::warning
Bypass af raid-tilstanden gælder kun med handlingen »**Smid nyankomne ud**«: en bruger, der er blokeret på invitationsniveau, kan ikke få bypass. Med captcha-handlingerne bruger du i stedet [captchaens bypass](./captcha.md#bypass).
:::

## Minimumsalder {#minage}

Kontoens minimumsalder har sit eget afsnit på siden [Ankomster og velkomst](./onboarding.md#minage): indstilling af alderen, valg af handling (udsmidning, jail indtil den krævede alder, tilbageholdelse ved indgangen) og bypass.

### 🎂 Bypass af kontoens minimumsalder {#bypass-minage}

Brug kommandoen ```/bypass minage [user]```, som er beskrevet under [bypass af minimumsalder](./onboarding.md#bypass-minage).

## Ofte stillede spørgsmål {#faq}

### Aktiveres raid-tilstanden automatisk?

Ja. Som standard aktiverer vi raid-tilstanden, så snart 10 brugere tilslutter sig din server på 10 sekunder. Tærsklen kan indstilles i Auto RaidModes indstillinger.

### Hvad gør raid-tilstanden ved de nyankomne?

Det afhænger af den valgte handling: blokere invitationer (standard), smide de nyankomne ud ([Premium](/da/premium)), sende dem til captchaen eller lade dem vente bag en captcha på pause, indtil bølgen er overstået.

### Hvordan aktiverer jeg raid-tilstanden manuelt?

En bruger med tilladelsen til at smide medlemmer ud kører kommandoen `/raidmode`. Der bliver så sendt en besked i logkanalen for at melde aktiveringen, og den valgte handling anvendes på de nyankomne.

### Deaktiveres raid-tilstanden af sig selv?

Ja. Den slukker efter den varighed, der er valgt i `/raidmode`, eller ellers efter Auto RaidModes varighed (5 minutter som standard, højst 24 timer). Du kan stoppe den tidligere med den samme kommando.

### Skal Discord Community være aktiveret?

Kun for handlingen »**Bloker invitationer**«, som bruger Discords lukning af invitationer. Handlingerne »**Smid nyankomne ud**«, »**Send til captcha**« og »**Captcha på pause under raidet**« fungerer uden.

### Kan man lade et legitimt medlem tilslutte sig under et raid?

Ja, med kommandoen `/bypass raid [user]`, når handlingen er »**Smid nyankomne ud**«: medlemmet har så 10 minutter til at tilslutte sig uden at blive smidt ud (højst 7 brugere med bypass samtidig). Med captcha-handlingerne bruger du `/bypass captcha [user]`.
