---
title: "Sikkerhedsaudit af Discord: tjek din server"
heading: "Sikkerhedsaudit: find svaghederne på din server"
sidebar_label: Sikkerhedsaudit
description: "Tjek din Discord-servers sikkerhed med /audit: en score ud af 100, listen over sårbarheder og en knap, der retter de fleste."
keywords: ["er serveren sikker", "sikkerhedstjek", "farlige tilladelser", "sikkerhedshuller", "scan server", "diagnose"]
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

En tilladelse for meget på `@everyone` eller en [ubeskyttet administratorrolle](/learn/least-privilege) er nok til at bringe en Discord-server i fare, og sådanne sårbarheder overses let. RaidProtects **sikkerhedsaudit** analyserer din servers konfiguration, lister sårbarhederne og tilbyder at rette de fleste med ét klik.

<AuditMockup />

<InBrief>

- <BotIcon name="Search" />**Hvad det bruges til:** at finde de farlige indstillinger på din server og rette dem.
- <BotIcon name="TrendingUp" />**Resultat:** en score ud af 100 og et niveau fra S til E.
- <BotIcon name="SupportsCommand" />**Kommando:** `/audit`

</InBrief>

## <BotIcon name="Search" />Start sikkerhedsauditten {#working}

<Command name="/audit" />

Kun du ser rapporten (privat svar). RaidProtect giver din server en **samlet score ud af 100** med et niveau (fra **S** til **E**) og en vurdering:

| Score | Vurdering |
|---|---|
| 90 og derover | **Fremragende** |
| 70 og derover | **God** |
| 40 og derover | **Kan forbedres** |
| Under 40 | **Kritisk** |

Rapporten er delt i tre kategorier, hver med sin egen score: **Serverkonfiguration**, **Roller** og **Kanaler**.

- »**Detaljer**« viser resultatet af hver kontrol i en kategori.
- »**Tilbage**« går tilbage til rapporten.
- »**Opdatér**« genstarter analysen efter dine ændringer.

### Udførte kontroller {#checks}

De **vejledende** kontroller vises i rapporten, men påvirker ikke scoren.

| Kategori | Tæller med i scoren | Vejledende |
|---|---|---|
| **Serverkonfiguration** | Verifikationsniveau, filter for eksplicit indhold, tofaktorgodkendelse (2FA) for moderation, standardnotifikationer, raidadvarsler | DM Lock (offentlig server), antal bots |
| **Roller** | Tilladelser for `@everyone`, roller, man kan tildele sig selv, roller givet via invitationer, administratorroller | Administratorbots |
| **Kanaler** | Kanaltilladelser for `@everyone`, overflødige kanaltilladelser | Udtrykstilladelser for teamroller, gamle [webhooks](/learn/discord-webhook) |

Nogle præciseringer om disse kontroller:

- **DM Lock (offentlig server):** vises kun på fællesskabsservere og offentlige servere.
- **Roller, man kan tildele sig selv:** det er de roller, et medlem får uden en moderator. Rapporten angiver kilden: Discords velkomst, RaidProtects [automatiske rolle](./onboarding.md#autorole), boost, abonnement, integration eller tilknyttet rolle.
- **Udtrykstilladelser for teamroller:** en rolle med en modereringstilladelse, der på nogle kanaler har udtrykstilladelser (skrive, tale…), som allerede er dækket andetsteds. Vi beholder dem, fordi de lader teamet tale under en [`/lock`](./channel-lock.md) eller på niveau 1 af [DISCON](./discon.md). Kontrollér, at hver rolle på listen virkelig er en teamrolle: ellers slipper den uden om låsningerne.

### Når auditten ikke ser alt {#incomplete}

- **Manglende tilladelse:** hvis RaidProtect mangler tilladelser for at fungere korrekt, vises en advarsel ud over scoren. En kontrol, der kræver en manglende tilladelse (for eksempel Administrer webhooks), meldes som ikke vurderet.
- **Usynlig kanal:** hvis RaidProtect ikke kan se nogle kanaler, viser rapporten en boks »**Ufuldstændig analyse**«. Disse kanaler analyseres ikke, og scoren gælder kun resten.

## <BotIcon name="Custom" />Ret sårbarhederne med ét klik {#fix}

De kontroller, der kan rettes automatisk, viser en knap »**Ret**«:

| Kontrol | Anvendt rettelse |
|---|---|
| Verifikationsniveau | Sætter serverens verifikationsniveau til **Middel** (»Middel« eller højere godkendes, »Lav« giver en advarsel, »Ingen« en fejl) |
| Filter for eksplicit indhold | Aktiverer filteret for **alle medlemmer** |
| Standardnotifikationer | Sætter standardnotifikationerne til **kun @omtaler** |
| Tilladelser for `@everyone` | Fjerner de følsomme tilladelser fra rollen `@everyone` |
| Overflødige kanaltilladelser | Åbner listen over kanaler, der skal ryddes op, derefter »**Ret alle**« |

For **administratorroller** findes der ingen automatisk rettelse: auditten tilbyder at beskytte dem med knapperne »**Tilføj**« eller »**Tilføj alle**«, som føjer dem til [Authentification Manager](./authentication-manager.mdx).

:::warning
For at anvende rettelserne skal RaidProtect have tilladelserne `Administrer server` og `Administrer roller`.
:::

### Overflødige kanaltilladelser {#redundant}

En kanaltilladelse er **overflødig**, når den ikke ændrer noget: den er allerede givet på serverniveau, allerede givet af kanalens `@everyone`-tilladelse, eller det er et afslag uden effekt. Den dag, du vil ændre den, skal den ændres flere steder, for at det virker, og det er let at glemme et.

Listen gennemgår kanal for kanal hver tilladelse og årsagen til, at den er overflødig:

- Knappen »**Ignorér**« for en kanal fjerner den fra listen, fra scoren og fra »**Ret alle**«. Du kan gendanne den fra »**Ignorerede elementer**«.
- At rette en kategori retter også de kanaler, der er synkroniseret med den.
- Tilladelserne for en **Administrator**-rolle vises for sig under »**Uden effekt på en Administrator-rolle**«: Discord ignorerer dem, og vi fjerner dem aldrig, for de træder i kraft, hvis rollen mister Administrator.

Analysen tager højde for igangværende låsninger via [`/lock`](./channel-lock.md) eller [DISCON](./discon.md).

## <BotIcon name="Success" />Fravælg en bevidst alarm {#ignore}

Nogle alarmer svarer til bevidste valg: en betroet administratorrolle, en tilladelse, der med vilje er givet til `@everyone`, osv.

1. Åbn »**Detaljer**« for kategorien.
2. Klik på »**Markér som OK**«.
3. Vælg elementet og derefter »**Ignorér**«.

En ignoreret alarm forsvinder fra rapporten og påvirker ikke længere din score. Knappen »**Ignorerede elementer**« viser listen når som helst: »**Gendan**« sætter et element tilbage i analysen, »**Gendan alle**« sætter alle tilbage.

## Ofte stillede spørgsmål {#faq}

### Hvordan ved jeg, om min Discord-server er sikker?

Kør RaidProtects kommando `/audit`. Den kontrollerer serverens konfiguration, roller og kanaler og giver derefter en score ud af 100: fra 90 er den fremragende, under 40 er den kritisk. Du skal have tilladelsen `Administrator`.

### Hvordan sikrer jeg min Discord-server?

Start med [de væsentlige indstillinger](/learn/secure-discord-server), som auditten delvist kontrollerer: et verifikationsniveau på »**Middel**« eller højere, filteret for eksplicit indhold aktivt for alle medlemmer, tofaktorgodkendelse krævet for moderation og ingen følsomme tilladelser på `@everyone`. Beskyt derefter dine administratorroller med [Authentication Manager](./authentication-manager.mdx).

### Hvilke tilladelser skal jeg fjerne fra `@everyone` på Discord?

Alle dem, der bruges til at administrere eller moderere, for hvert medlem af serveren får gavn af dem: Administrator, Administrer server, Administrer roller, Administrer kanaler, Administrer webhooks, Administrer beskeder, Administrer tråde, Administrer kaldenavne, Administrer udtryk, Administrer begivenheder, Bandlys medlemmer, Smid medlemmer ud, Timeout medlemmer, Se auditlog og Omtal `@everyone`. Det er princippet om [mindste privilegium](/learn/least-privilege). Auditten finder dem i kontrollen »**Tilladelser for `@everyone`**«, og knappen »**Ret**« fjerner dem. Den kontrollerer også de tilladelser, der er givet til `@everyone` kanal for kanal.

### Hvorfor viser auditten »Ufuldstændig analyse«?

RaidProtect kan ikke se nogle af din servers kanaler. De analyseres ikke, og scoren gælder kun resten. Giv RaidProtect adgang til disse kanaler, og klik derefter på »**Opdatér**«.

### Hvorfor er verifikationsniveauet »Middel« nok?

Niveauet »Middel« holder allerede konti, der er oprettet for under 5 minutter siden, ude, hvilket blokerer de fleste engangskonti. Det er derfor det niveau, knappen »**Ret**« anvender.

### Hvorfor fjerner auditten ikke kanaltilladelserne for mine administratorroller?

Discord ignorerer kanaltilladelserne for en rolle, der har Administrator. Vi viser dem for sig uden at fjerne dem: de træder i kraft igen, hvis rollen mister Administrator.

### Kan jeg udelukke en kanal fra analysen af overflødige tilladelser?

Ja: klik på »**Ignorér**« ved siden af kanalen på listen over overflødige tilladelser. Den tæller ikke længere med i scoren, og du kan gendanne den fra de ignorerede elementer.
