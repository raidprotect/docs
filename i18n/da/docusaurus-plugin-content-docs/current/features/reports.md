---
title: Anmeldelser
description: "RaidProtects anmeldelsessystem lader dit fællesskab melde mistænkeligt indhold og mistænkelige medlemmer, med en klar håndtering for dine moderatorer."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

<ReportsMockup />

RaidProtects anmeldelsessystem lader dit fællesskab melde enhver mistænkelig besked eller ethvert mistænkeligt medlem til dine moderatorer med få klik, via et højreklik, en dedikeret knap eller kommandoen `/report`. Det kan indstilles, så dit team behandler anmeldelserne bedst muligt.

## ❓ Hvordan fungerer anmeldelser? {#working}
Medlemmer kan anmelde indhold på 4 hovedmåder.

1. **Højreklik på en besked**
Et medlem kan højreklikke på en besked, som vedkommende mener bryder reglerne, vælge **`Apps`** og derefter klikke på **`Anmeld besked`**. Et vindue åbnes, hvor medlemmet angiver årsagen til anmeldelsen.

2. **Højreklik på en profil**
På samme måde kan et medlem højreklikke på en profil, som vedkommende finder problematisk, vælge **`Apps`** og derefter klikke på **`Anmeld bruger`**. Et vindue åbnes så, hvor medlemmet kan angive, hvad der anmeldes (profilbillede, brugernavn, bio, aktivitet i tale, aktivitet i private beskeder), og årsagen. Vinduet tilbyder også »**Beskeder på serveren**«: anmeldelsens tråd medtager så kanalens seneste beskeder, **slettede beskeder inklusive** (markeret som slettede, det anmeldte medlem med fed), inden for vinduet for [beskeder i hukommelsen](./logs.md#cache) (30 minutter, 24 timer med Premium).

3. **Knap på et informationspanel**
Hvis funktionen »Anmeldelser« er aktiveret på et [informationspanel (`/display public`)](./display.mdx), er en knap »**Anmeld et medlem**« tilgængelig direkte under panelet, så medlemmer hurtigt kan anmelde en bruger.

4. **Slash-kommando**
Medlemmer kan også anmelde en bruger med kommandoen **`/report`** i en hvilken som helst kanal på serveren.

Brug kommandoen: ```/report (member)```

Erstat `(member)` med den ønskede bruger. Årsagen skrives derefter i et vindue, som ved højreklik på en profil.

:::info
At aktivere anmeldelser aktiverer også [cachelagringen af beskeder](./moderation.mdx#snipe): RaidProtect gemmer beskederne i hukommelsen i 30 minutter (24 timer med [Premium](/da/premium)) for at vedhæfte det anmeldte indhold til advarslen.
:::

## 🚩 Indstilling af anmeldelser {#config}

Anmeldelserne kommer ind i en **anmeldelseskanal**. Hvis du ikke vælger nogen, sendes de til din generelle logkanal. Alle indstillinger findes på samme skærm:

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Moderering**«.
3. Klik på »**Indstil**« ud for »**Anmeldelser**«.
4. Klik på »**Aktivér**« til højre for skærmens titel for at tænde anmeldelsessystemet.

<Settings start="reports" />

### Indstil kanalen {#config-channel}

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Moderering**«.
3. Klik på »**Indstil**« ud for »**Anmeldelser**«.
4. Klik på »**Rediger**« ud for »**Modtagelse af anmeldelser**«.
5. Vælg den ønskede kanal i vinduet (_fx #anmeldelser eller #reports_), eller afkryds »**Opret en kanal til mig**«, så RaidProtect opretter en privat kanal `anmeldelser`.

Hvis du ikke vælger nogen kanal, eller hvis du vælger logkanalen, følger anmeldelserne din generelle logkanal.

<SettingsModal name="reportChannel" />

### Indstil notifikationsrollen {#config-role}

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Moderering**«.
3. Klik på »**Indstil**« ud for »**Anmeldelser**«.
4. Klik på »**Rediger**« ud for »**Notifikationsrolle**«.
5. Vælg den ønskede rolle i vinduet (_fx @Moderator eller @Anmeldelsesping_), eller afkryds en »**Anden omtale**«: `@everyone`, `@here` eller »**Opret en rolle til mig**« (RaidProtect opretter rollen `Ny anmeldelse`).

Uden en indstillet rolle omtales `@here`.

<SettingsModal name="reportRole" />

:::warning
Kanalen skal være forbeholdt moderatorer og administratorer, så anmeldelserne håndteres korrekt.
:::

### Gruppering af anmeldelser {#group}

Kontakten »**Gruppering**« afgør, hvordan flere anmeldelser mod det samme medlem præsenteres:

- **Aktiveret** *(standard)*: anmeldelser mod det samme medlem samles i én enkelt advarsel.
- **Deaktiveret**: hver anmeldelse opretter sin egen separate advarsel.

Klik på »**Aktivér**« eller »**Deaktivér**« ud for »**Gruppering**« på skærmen Anmeldelser.

<a id="config-notify"></a>

### Notifikation til anmelderen {#notify}

Knappen »**Rediger**« ud for »**Notifikation til anmelderen**« åbner et vindue, hvor du vælger, hvad medlemmet, der står bag anmeldelsen, modtager i en DM, når anmeldelsen er behandlet:

| Niveau | Virkning |
|---|---|
| **Deaktiveret** | Anmeldere modtager ingen notifikation. |
| **Kun behandling** *(standard)* | Anmelderen får at vide, at anmeldelsen er behandlet. |
| **Med udfaldet** | Anmelderen får at vide, om anmeldelsen blev godkendt eller afvist. |
| **Med moderatoren** | Anmelderen får også at vide, hvilken moderator der behandlede anmeldelsen. |

Anmelderen modtager kun én besked pr. anmeldelse, selv om den blev grupperet med andre.

<SettingsModal name="reportNotify" />

<a id="config-trusted-role"></a>

### Tillidsrolle <span className="badge-premium">Premium</span> {#trusted-role}

»**Tillidsrollen**« lader dine mest pålidelige medlemmer handle med det samme i en nødsituation: når et medlem med denne rolle foretager en anmeldelse, kan vedkommende afkrydse valgmuligheden »**Forebyggende handling**« for at give den anmeldte bruger en **forebyggende timeout på 24 timer**, indtil en moderator behandler anmeldelsen.

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Moderering**«.
3. Klik på »**Indstil**« ud for »**Anmeldelser**«.
4. Klik på »**Rediger**« ud for »**Tillidsrolle**«.
5. Vælg rollen i vinduet, eller afkryds »**Opret en rolle til mig**« (RaidProtect opretter rollen `Betroet anmelder`). Lad feltet stå tomt for at deaktivere tillidsrollen.

Sådan fungerer den forebyggende timeout:

- Den forebyggende timeout er **lydløs**: den anmeldte bruger får ingen DM, før en moderator har bekræftet sanktionen.
- Dens årsag er »**Forebyggende sanktion:**« efterfulgt af anmeldelsens årsag.
- Hvis anmeldelsen gælder en besked, slettes den.
- Advarslen markeres som hastende: omtalen indledes med »**🛑 Hastende anmeldelse**«.
- Sanktionen er knyttet til anmeldelsen: moderatoren, der behandler den, kan bekræfte eller annullere den.

:::info
Denne funktion er forbeholdt [**Premium**](/da/premium)-servere.
:::

### Anmeldernes omdømme {#bad-reporters}

Knappen »**Rediger**« ud for »**Falske anmeldere**« åbner vinduet »**Anmeldernes omdømme**«, hvor du kan handle over for medlemmer, hvis anmeldelser jævnligt afvises:

- **Grænse**: antal afviste anmeldelser før handling (3, 5, 6, 10 eller 15; »**Deaktiveret**« som standard).
- **Periode**: beregningsperiode (7, 14, 30, 60 eller 90 dage; 30 dage som standard).
- **Handling**, når grænsen er nået:
  - »**Underret moderatorerne**« *(standard)*: der sendes en advarsel med knappen »**Bloker anmeldelser**« og en sanktionsknap (fx »**Advar anmelderen**«).
  - »**Bloker automatisk**«: medlemmet kan ikke længere sende anmeldelser.
  - »**Sanktionér automatisk**«: den indstillede sanktion anvendes.
  - »**Bloker og sanktionér**«: kombinerer de to foregående handlinger.
- **Sanktion**: den sanktion, som den falske anmelder får (Advarsel som standard, Timeout, Mute, Udsmid eller Bandlysning).

<SettingsModal name="reportBad" />

:::info
Uden en indstillet [Mute-rolle](./sanctions.mdx#mute) falder sanktionen Mute tilbage på en timeout.
:::

:::tip
Du kan også blokere et medlem manuelt fra anmeldelser når som helst med [kommandoen `/block`](./utilities.mdx#block).
:::

## Håndter anmeldelserne {#manage}

Hver anmeldelse kommer ind i den indstillede kanal som en advarsel med flere handlinger:

- **🙋 Overtag:** Klik på »**Overtag**« for at vise de andre moderatorer, at du tager dig af denne anmeldelse. Knappen bliver så til »**Overtaget**«.

- **✅ Løst:** Hvis anmeldelsen er berettiget, men ingen sanktion er nødvendig (situationen er klaret på anden måde: påtale, besked slettet af afsenderen...), skal du klikke på »**Løst**«. Anmeldelsen markeres som godkendt uden at sanktionere den anmeldte bruger. For at sanktionere skal du i stedet bruge menuen »**Giv dette medlem en sanktion…**« nedenfor.

- **❌ Afvis:** Hvis anmeldelsen ikke er berettiget, skal du klikke på »**Afvis**«. Afvisninger tælles med i [anmeldernes omdømme](#bad-reporters).

- **⚖️ Sanktionér:** Menuen »**Giv dette medlem en sanktion…**«, som er tilgængelig, når anmeldelsen er overtaget, lader dig give den anmeldte bruger en sanktion direkte uden at forlade anmeldelseskanalen.

Når [grupperingen](#group) er aktiveret, føjes de følgende anmeldelser mod det samme medlem til den eksisterende advarsel (for eksempel »**3 beskeder og 1 profil anmeldt af 2 brugere**«) i stedet for at oprette en ny.

:::note
Sørg for, at dine moderatorer er veluddannede i at bruge denne funktion, og opfordr dine aktive medlemmer til at bruge den ansvarligt!
:::

## Ofte stillede spørgsmål {#faq}

### Hvordan anmelder jeg et medlem eller en besked?

Et medlem kan højreklikke på en besked eller en profil, vælge »Apps« og derefter »Anmeld besked« eller »Anmeld bruger«. Vedkommende kan også bruge knappen på et informationspanel eller kommandoen `/report (member)` i en hvilken som helst kanal: årsagen skrives derefter i et vindue.

### Hvor kommer anmeldelserne ind?

De sendes til den anmeldelseskanal, du indstiller, eller ellers til din generelle logkanal. Denne kanal skal være forbeholdt moderatorer og administratorer, så anmeldelserne behandles korrekt.

### Hvilken rolle omtales ved hver anmeldelse?

Den notifikationsrolle, du indstiller, eller `@everyone`. Uden indstilling omtaler RaidProtect `@here`.

### Hvordan begrænser jeg falske anmeldelser?

Indstillingen »Falske anmeldere« virker på medlemmer, hvis anmeldelser jævnligt afvises. Du fastsætter en grænse og en beregningsperiode og derefter en handling: underret moderatorerne, bloker anmeldelserne, sanktionér eller begge dele. Du kan også blokere et medlem manuelt med [kommandoen `/block`](./utilities.mdx#block).
