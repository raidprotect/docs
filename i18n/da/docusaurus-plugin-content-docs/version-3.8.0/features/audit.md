---
title: Sikkerhedsaudit
description: "RaidProtects kommando /audit analyserer sikkerheden på din Discord-server, finder svagheder i indstillingerne og tilbyder at rette dem med ét klik."
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

<AuditMockup />

Kommandoen `/audit` analyserer indstillingerne på din Discord-server og finder sikkerhedshuller: for lempelige tilladelser, for lavt verifikationsniveau, [ubeskyttede administratorroller](/da/learn/least-privilege) osv. Den tilbyder derefter at rette de fleste problemer med ét klik.

Brug kommandoen: ```/audit```

:::info
Kommandoen er forbeholdt medlemmer med tilladelsen `Administrator`. Rapporten kan kun ses af dig (skjult svar).
:::

## ❓ Sådan virker auditten {#working}

RaidProtect giver din server en **samlet score på 100** sammen med en karakter (fra **S** til **E**) og en vurdering: **Fremragende** (90 og derover), **God** (70 og derover), **Kan forbedres** (40 og derover) eller **Kritisk** (under 40).

Rapporten er delt i tre kategorier, hver med sin egen score:

- **Serveropsætning**
- **Roller**
- **Kanaler**

Klik på knappen »**Detaljer**« for en kategori for at se resultatet af hver kontrol, og derefter på »**Tilbage**« for at vende tilbage til rapporten. Knappen »**Opdatér**« kører analysen igen efter dine ændringer.

### Udførte kontroller {#checks}

| Kategori | Kontrol |
|---|---|
| Serveropsætning | **Verifikationsniveau** |
| Serveropsætning | **Filter for eksplicit indhold** |
| Serveropsætning | **To-faktor-godkendelse (2FA) til moderering** |
| Serveropsætning | **Standardnotifikationer** |
| Serveropsætning | **Raidadvarsler** |
| Serveropsætning | **DM Lock (offentlig server)** * |
| Serveropsætning | **Antal bots** * |
| Roller | **Tilladelser for @everyone** |
| Roller | **Roller, man kan tildele sig selv** |
| Roller | **Roller givet via invitationer** |
| Roller | **Administratorroller** |
| Roller | **Administratorbots** * |
| Kanaler | **Kanaltilladelser for @everyone** |
| Kanaler | **Overflødige kanaltilladelser** |
| Kanaler | **Taletilladelser for teamroller** * |
| Kanaler | **Gamle webhooks** * |

Kontroller markeret med `*` er **vejledende**: de vises i rapporten, men påvirker ikke scoren. **DM Lock (offentlig server)** vises kun på community- eller offentlige servere.

Nogle præciseringer om disse kontroller:

- **Roller, man kan tildele sig selv:** det er de roller, et medlem får uden en moderator, med deres kilde: Discords velkomst, RaidProtects [automatiske rolle](./onboarding.md#autorole), boost, abonnement, integration eller tilknyttet rolle.
- **Taletilladelser for teamroller:** en rolle med en modereringstilladelse, som i nogle kanaler har taletilladelser (skrive, tale…), der allerede er dækket andre steder. Vi beholder dem, fordi de lader teamet få ordet under en [`/lock`](./channel-lock.md) eller på niveau 1 i [DISCON](./discon.md). Kontrollér blot, at hver rolle på listen virkelig er en teamrolle: ellers slipper den uden om låsningerne.

Hvis RaidProtect mangler tilladelser for at fungere korrekt, vises en særskilt advarsel ud over scoren. En kontrol, der kræver en tilladelse, som mangler (for eksempel Administrer webhooks), meldes som ikke vurderet.

:::info
Hvis RaidProtect ikke kan se nogle af din servers kanaler, viser rapporten en boks med »**Ufuldstændig analyse**«: de kanaler analyseres ikke, og scoren omfatter kun resten.
:::

## 🔧 Ret svaghederne med ét klik {#fix}

De kontroller, der kan rettes automatisk, viser en knap »**Ret**«:

| Kontrol | Anvendt rettelse |
|---|---|
| Verifikationsniveau | Sætter serverens verifikationsniveau til **Middel** (»Middel« eller højere godkendes, »Lav« giver en advarsel, »Ingen« en fejl) |
| Filter for eksplicit indhold | Aktiverer filteret for **alle medlemmer** |
| Standardnotifikationer | Sætter standardnotifikationerne til **kun @omtaler** |
| Tilladelser for @everyone | Fjerner de følsomme tilladelser fra rollen @everyone |
| Overflødige kanaltilladelser | Åbner listen over kanaler, der skal ryddes op, derefter »**Ret alle**« |

For **administratorroller** findes der ingen automatisk rettelse: auditten tilbyder at beskytte dem med knapperne »**Tilføj**« eller »**Tilføj alle**«, som føjer dem til [Authentification Manager](./authentication-manager.mdx).

:::warning
For at anvende rettelserne skal RaidProtect have tilladelserne `Administrer server` og `Administrer roller`.
:::

### Overflødige kanaltilladelser {#redundant}

En kanaltilladelse er **overflødig**, når den ikke ændrer noget: den er allerede givet på serverniveau, allerede givet af kanalens @everyone-tilladelse, eller det er en nægtelse uden effekt. Så skal den ændres flere steder, for at den virkelig virker, og det skaber blinde vinkler.

Listen gennemgår kanal for kanal hver tilladelse og årsagen til, at den er overflødig:

- Knappen »**Ignorér**« for en kanal fjerner den fra listen, fra scoren og fra »**Ret alle**«. Du kan gendanne den fra »**Ignorerede elementer**«.
- At rette en kategori retter også de kanaler, der er synkroniseret med den.
- Tilladelserne for en **Administrator**-rolle vises for sig under »**Uden effekt på en Administrator-rolle**«: Discord ignorerer dem, og vi fjerner dem aldrig, for de træder i kraft, hvis rollen mister Administrator.

Analysen tager højde for igangværende låsninger via [`/lock`](./channel-lock.md) eller [DISCON](./discon.md).

## ✅ Afvis en bevidst advarsel {#ignore}

Nogle advarsler svarer til valg, du står inde for: en administratorrolle, du stoler på, en tilladelse, der med vilje er givet til `@everyone`, osv. Knappen »**Markér som OK**«, som findes i en kategoris detaljer, lader dig vælge et element og derefter »**Ignorér**« det.

En ignoreret advarsel forsvinder fra rapporten og vejer ikke længere på din score. Du kan til enhver tid se listen over ignorerede elementer (knappen »**Ignorerede elementer**«) og gendanne hvert af dem med »**Gendan**« eller »**Gendan alle**«.

## Ofte stillede spørgsmål {#faq}

### Hvorfor er verifikationsniveauet »Middel« nok?

Niveauet »Middel« holder allerede konti, der er oprettet for under 5 minutter siden, ude, hvilket blokerer de fleste engangskonti. Det er derfor det niveau, knappen »**Ret**« anvender.

### Hvorfor fjerner auditten ikke kanaltilladelserne fra mine administratorroller?

Discord ignorerer kanaltilladelserne for en rolle, der har Administrator. Vi viser dem for sig uden at fjerne dem: de træder i kraft igen, hvis rollen mister Administrator.

### Kan jeg udelukke en kanal fra analysen af overflødige tilladelser?

Ja: klik på »**Ignorér**« ved siden af kanalen på listen over overflødige tilladelser. Den tæller ikke længere med i scoren, og du kan gendanne den fra de ignorerede elementer.
