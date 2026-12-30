---
title: "Sikkerhetsrevisjon på Discord: sjekk serveren din"
heading: "Sikkerhetsrevisjon: finn svakhetene på serveren din"
sidebar_label: Sikkerhetsrevisjon
description: "Sjekk sikkerheten til Discord-serveren din med /audit: en score på 100, listen over svakheter og en knapp som retter opp de fleste."
keywords: ["er serveren sikker", "sikkerhetssjekk", "farlige tillatelser", "sikkerhetshull", "skann serveren", "diagnose"]
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

En tillatelse for mye på `@everyone` eller en [ubeskyttet administratorrolle](/learn/least-privilege) er nok til å sette en Discord-server i fare, og slike svakheter går lett upåaktet hen. **Sikkerhetsrevisjonen** i RaidProtect analyserer konfigurasjonen av serveren din, lister svakhetene og lar deg rette opp de fleste med ett klikk.

<AuditMockup />

<InBrief>

- <BotIcon name="Search" />**Hva den brukes til:** finne farlige innstillinger på serveren din og rette dem opp.
- <BotIcon name="TrendingUp" />**Resultat:** en score på 100 og en karakter, fra S til E.
- <BotIcon name="SupportsCommand" />**Kommando:** `/audit`

</InBrief>

## <BotIcon name="Search" />Kjøre sikkerhetsrevisjonen {#working}

<Command name="/audit" />

Bare du ser rapporten (flyktig svar). RaidProtect gir serveren din en **samlet score på 100**, med en karakter (fra **S** til **E**) og en vurdering:

| Score | Vurdering |
|---|---|
| 90 og over | **Utmerket** |
| 70 og over | **God** |
| 40 og over | **Kan forbedres** |
| Under 40 | **Kritisk** |

Rapporten er delt i tre kategorier, hver med sin egen score: **Serverkonfigurasjon**, **Roller** og **Kanaler**.

- «**Detaljer**» viser resultatet av hver kontroll i en kategori.
- «**Tilbake**» går tilbake til rapporten.
- «**Oppdater**» kjører analysen på nytt etter endringene dine.

### Kontroller som utføres {#checks}

**Veiledende** kontroller vises i rapporten, men påvirker ikke scoren.

| Kategori | Teller i scoren | Veiledende |
|---|---|---|
| **Serverkonfigurasjon** | Verifiseringsnivå, filter for eksplisitt innhold, tofaktorautentisering (2FA) for moderering, standardvarsler, raidvarsler | Stengte DM (offentlig server), antall boter |
| **Roller** | Tillatelser for `@everyone`, roller man kan tildele seg selv, roller gitt via invitasjoner, administratorroller | Administratorboter |
| **Kanaler** | Kanaltillatelser for `@everyone`, overflødige kanaltillatelser | Uttrykkelige tillatelser for teamroller, gamle [webhooks](/learn/discord-webhook) |

Noen presiseringer om disse kontrollene:

- **Stengte DM (offentlig server)**: vises bare på fellesskaps- eller offentlige servere.
- **Roller man kan tildele seg selv**: roller et medlem får uten en moderator. Rapporten viser kilden: Discords velkomstskjerm, RaidProtects [automatiske rolle](./onboarding.md#autorole), boost, abonnement, integrasjon eller koblet rolle.
- **Uttrykkelige tillatelser for teamroller**: en rolle med en modereringstillatelse som i enkelte kanaler har uttrykkelige tillatelser (skrive, snakke …) som allerede er dekket andre steder. Vi beholder dem, fordi de lar teamet snakke under en [`/lock`](./channel-lock.md) eller på nivå 1 av [DISCON](./discon.md). Sjekk at hver rolle på listen virkelig er en teamrolle: ellers slipper den unna låsingene.

### Når revisjonen ikke ser alt {#incomplete}

- **Manglende tillatelse:** hvis RaidProtect mangler tillatelser for å fungere som det skal, vises en advarsel i tillegg til scoren. En kontroll som krever en tillatelse som mangler (for eksempel Administrer webhooks), merkes som ikke vurdert.
- **Usynlig kanal:** hvis RaidProtect ikke ser enkelte kanaler, viser rapporten en boks «**Ufullstendig analyse**». Disse kanalene analyseres ikke, og scoren gjelder bare resten.

## <BotIcon name="Custom" />Rette opp svakheter med ett klikk {#fix}

Kontrollene som kan rettes opp automatisk, har en knapp «**Rett opp**»:

| Kontroll | Rettelse som brukes |
|---|---|
| Verifiseringsnivå | Setter serverens verifiseringsnivå til **Middels** («Middels» eller høyere godkjennes, «Lav» gir en advarsel, «Ingen» en feil) |
| Filter for eksplisitt innhold | Slår filteret på for **alle medlemmer** |
| Standardvarsler | Setter standardvarslene til **Bare @-omtaler** |
| Tillatelser for `@everyone` | Fjerner de sensitive tillatelsene fra rollen `@everyone` |
| Overflødige kanaltillatelser | Åpner listen over kanaler som bør ryddes, og deretter «**Rett opp alt**» |

For **administratorroller** finnes det ingen automatisk rettelse: revisjonen foreslår å beskytte dem med knappene «**Legg til**» eller «**Legg til alle**», som legger dem til i [Authentication Manager](./authentication-manager.mdx).

:::warning
For å bruke rettelsene må RaidProtect ha tillatelsene `Administrer server` og `Administrer roller`.
:::

### Overflødige kanaltillatelser {#redundant}

En kanaltillatelse er **overflødig** når den ikke endrer noe: den er allerede gitt på servernivå, allerede gitt av `@everyone`-tillatelsen i kanalen, eller det er et nektet som ikke har noen effekt. Den dagen du vil endre den, må du endre den flere steder for at det skal virke, og det er lett å glemme ett.

Listen viser, kanal for kanal, hver tillatelse og grunnen til at den er overflødig:

- Knappen «**Ignorer**» for en kanal fjerner den fra listen, fra scoren og fra «**Rett opp alt**». Du kan gjenopprette den fra «**Ignorerte elementer**».
- Å rette opp en kategori retter også opp kanalene som er synkronisert med den.
- Tillatelsene til en **Administrator**-rolle vises for seg, under «**Uten effekt på en Administrator-rolle**»: Discord ignorerer dem, og vi fjerner dem aldri, fordi de vil gjelde hvis rollen mister Administrator.

Analysen tar hensyn til låsinger som pågår, med [`/lock`](./channel-lock.md) eller [DISCON](./discon.md).

## <BotIcon name="Success" />Se bort fra en bevisst advarsel {#ignore}

Noen advarsler gjelder valg du har tatt bevisst: en betrodd administratorrolle, en tillatelse som med vilje er latt stå på `@everyone`, osv.

1. Åpne «**Detaljer**» for kategorien.
2. Klikk på «**Merk som OK**».
3. Velg elementet, og deretter «**Ignorer**».

En ignorert advarsel forsvinner fra rapporten og teller ikke lenger i scoren. Knappen «**Ignorerte elementer**» viser listen når som helst: «**Gjenopprett**» legger ett tilbake i analysen, «**Gjenopprett alle**» legger dem alle tilbake.

## Ofte stilte spørsmål {#faq}

### Hvordan vet jeg om Discord-serveren min er trygg?

Kjør kommandoen `/audit` fra RaidProtect. Den sjekker konfigurasjonen av serveren, rollene og kanalene, og gir en score på 100: fra 90 er den utmerket, under 40 er den kritisk. Du trenger tillatelsen `Administrator`.

### Hvordan sikrer jeg Discord-serveren min?

Begynn med [de viktigste innstillingene](/learn/secure-discord-server), som revisjonen delvis sjekker: et verifiseringsnivå på «**Middels**» eller høyere, filteret for eksplisitt innhold slått på for alle medlemmer, tofaktorautentisering kreves for moderering, og ingen sensitive tillatelser på `@everyone`. Beskytt deretter administratorrollene dine med [Authentication Manager](./authentication-manager.mdx).

### Hvilke tillatelser bør jeg fjerne fra `@everyone` på Discord?

Alle som brukes til å administrere eller moderere, fordi hvert medlem på serveren får nytte av dem: Administrator, Administrer server, Administrer roller, Administrer kanaler, Administrer webhooks, Administrer meldinger, Administrer tråder, Administrer kallenavn, Administrer uttrykk, Administrer arrangementer, Utesteng medlemmer, Kast ut medlemmer, Gi medlemmer timeout, Se revisjonsloggen og Nevn `@everyone`. Det er prinsippet om [minste privilegium](/learn/least-privilege). Revisjonen finner dem i kontrollen «**Tillatelser for `@everyone`**», og knappen «**Rett opp**» fjerner dem. Den sjekker også tillatelsene som er gitt til `@everyone` kanal for kanal.

### Hvorfor viser revisjonen «Ufullstendig analyse»?

RaidProtect ser ikke enkelte kanaler på serveren din. De analyseres ikke, og scoren gjelder bare resten. Gi RaidProtect tilgang til disse kanalene, og klikk deretter på «**Oppdater**».

### Hvorfor er verifiseringsnivået «Middels» nok?

Nivået «Middels» holder allerede ute kontoer som er opprettet for under 5 minutter siden, noe som blokkerer de fleste engangskontoer. Det er derfor nivået knappen «**Rett opp**» bruker.

### Hvorfor fjerner ikke revisjonen kanaltillatelsene til administratorrollene mine?

Discord ignorerer kanaltillatelsene til en rolle som har Administrator. Vi viser dem for seg uten å fjerne dem: de trer i kraft igjen hvis rollen mister Administrator.

### Kan jeg utelate en kanal fra analysen av overflødige tillatelser?

Ja: klikk på «**Ignorer**» ved siden av kanalen i listen over overflødige tillatelser. Den teller da ikke lenger i scoren, og du kan gjenopprette den fra de ignorerte elementene.
