---
title: Sikkerhetsrevisjon
description: "Kommandoen /audit i RaidProtect analyserer sikkerheten på Discord-serveren din, finner svakheter i oppsettet og lar deg rette dem opp med ett klikk."
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

<AuditMockup />

Kommandoen `/audit` analyserer oppsettet av Discord-serveren din og finner sikkerhetssvakheter: for frie tillatelser, for lavt verifiseringsnivå, [ubeskyttede administratorroller](/no/learn/least-privilege) og så videre. Deretter foreslår den å rette opp de fleste problemene med ett klikk.

Bruk kommandoen: ```/audit```

:::info
Kommandoen er forbeholdt medlemmer med tillatelsen `Administrator`. Rapporten er bare synlig for deg (flyktig svar).
:::

## ❓ Slik fungerer revisjonen {#working}

RaidProtect gir serveren din en **totalscore på 100**, sammen med en karakter (fra **S** til **E**) og en vurdering: **Utmerket** (90 og over), **God** (70 og over), **Kan forbedres** (40 og over) eller **Kritisk** (under 40).

Rapporten er delt i tre kategorier, hver med sin egen score:

- **Serverkonfigurasjon**
- **Roller**
- **Kanaler**

Klikk på knappen «**Detaljer**» for en kategori for å se resultatet av hver kontroll, og deretter på «**Tilbake**» for å gå tilbake til rapporten. Knappen «**Oppdater**» kjører analysen på nytt etter endringene dine.

### Kontroller som utføres {#checks}

| Kategori | Kontroll |
|---|---|
| Serverkonfigurasjon | **Verifiseringsnivå** |
| Serverkonfigurasjon | **Filter for eksplisitt innhold** |
| Serverkonfigurasjon | **Tofaktorautentisering (2FA) for moderering** |
| Serverkonfigurasjon | **Standardvarsler** |
| Serverkonfigurasjon | **Raidvarsler** |
| Serverkonfigurasjon | **DM Lock (offentlig server)** * |
| Serverkonfigurasjon | **Antall boter** * |
| Roller | **Tillatelser for @everyone** |
| Roller | **Roller som tildeles automatisk** |
| Roller | **Roller gitt via invitasjoner** |
| Roller | **Administratorroller** |
| Roller | **Administrator-boter** * |
| Kanaler | **Kanaltillatelser for @everyone** |
| Kanaler | **Overflødige kanaltillatelser** |
| Kanaler | **Taletillatelser for teamroller** * |
| Kanaler | **Gamle webhooks** * |

Kontrollene som er merket med `*`, er **veiledende**: de vises i rapporten, men påvirker ikke scoren. **DM Lock (offentlig server)** vises bare på fellesskapsservere og offentlige servere.

Noen presiseringer om disse kontrollene:

- **Roller som tildeles automatisk**: det gjelder roller et medlem får uten en moderator, med kilden: onboarding i Discord, RaidProtects [autorolle](./onboarding.md#autorole), boost, abonnement, integrasjon eller knyttet rolle.
- **Taletillatelser for teamroller**: en rolle som har en modereringstillatelse og som på enkelte kanaler har taletillatelser (skrive, snakke …) som allerede er dekket andre steder. Vi beholder dem, fordi de lar teamet få ordet under en [`/lock`](./channel-lock.md) eller på nivå 1 av [DISCON](./discon.md). Sjekk bare at hver rolle på listen virkelig er en teamrolle: ellers slipper den unna låsingene.

Hvis RaidProtect mangler tillatelser for å fungere som det skal, vises en egen advarsel i tillegg til scoren. En kontroll som krever en tillatelse som mangler (for eksempel Administrer webhooks), markeres som ikke vurdert.

:::info
Hvis RaidProtect ikke ser noen av kanalene på serveren din, viser rapporten en merknad «**Ufullstendig analyse**»: disse kanalene analyseres ikke, og scoren gjelder bare resten.
:::

## 🔧 Rett opp svakheter med ett klikk {#fix}

Kontrollene som kan rettes opp automatisk, har en knapp «**Rett opp**»:

| Kontroll | Rettelse som brukes |
|---|---|
| Verifiseringsnivå | Setter serverens verifiseringsnivå til **Middels** («Middels» eller høyere godkjennes, «Lav» gir en advarsel, «Ingen» en feil) |
| Filter for eksplisitt innhold | Slår filteret på for **alle medlemmer** |
| Standardvarsler | Setter standardvarslene til **Bare @-omtaler** |
| Tillatelser for @everyone | Fjerner de sensitive tillatelsene fra rollen @everyone |
| Overflødige kanaltillatelser | Åpner listen over kanaler som bør ryddes, og deretter «**Rett opp alt**» |

For **administratorroller** finnes det ingen automatisk rettelse: revisjonen foreslår å beskytte dem med knappene «**Legg til**» eller «**Legg til alle**», som legger dem til i [Authentication Manager](./authentication-manager.mdx).

:::warning
For å bruke rettelsene må RaidProtect ha tillatelsene `Administrer server` og `Administrer roller`.
:::

### Overflødige kanaltillatelser {#redundant}

En kanaltillatelse er **overflødig** når den ikke endrer noe: den er allerede gitt på servernivå, allerede gitt av @everyone-tillatelsen i kanalen, eller det er en nektelse uten effekt. Da må den endres flere steder for at den faktisk skal virke, noe som skaper blindsoner.

Listen viser, kanal for kanal, hver tillatelse og grunnen til at den er overflødig:

- Knappen «**Ignorer**» for en kanal fjerner den fra listen, fra scoren og fra «**Rett opp alt**». Du kan gjenopprette den fra «**Ignorerte elementer**».
- Å rette opp en kategori retter også opp kanalene som er synkronisert med den.
- Tillatelsene til en **Administrator**-rolle vises for seg, under «**Uten effekt på en Administrator-rolle**»: Discord ignorerer dem, og vi fjerner dem aldri, fordi de vil gjelde hvis rollen mister Administrator.

Analysen tar hensyn til låsinger som pågår, med [`/lock`](./channel-lock.md) eller [DISCON](./discon.md).

## ✅ Avvis et bevisst varsel {#ignore}

Noen varsler gjelder valg du har tatt bevisst: en pålitelig administratorrolle, en tillatelse som med vilje er latt stå på `@everyone`, og så videre. Knappen «**Merk som OK**», som finnes i detaljene for en kategori, lar deg velge et element og deretter «**Ignorer**» det.

Et ignorert varsel forsvinner fra rapporten og teller ikke lenger i scoren. Du kan når som helst se listen over ignorerte elementer (knappen «**Ignorerte elementer**») og gjenopprette hvilket som helst av dem med «**Gjenopprett**» eller «**Gjenopprett alle**».

## Ofte stilte spørsmål {#faq}

### Hvorfor er verifiseringsnivået «Middels» nok?

Nivået «Middels» holder allerede ute kontoer som er opprettet for under 5 minutter siden, noe som blokkerer de fleste engangskontoer. Det er derfor nivået knappen «**Rett opp**» bruker.

### Hvorfor fjerner ikke revisjonen kanaltillatelsene til administratorrollene mine?

Discord ignorerer kanaltillatelsene til en rolle som har Administrator. Vi viser dem for seg uten å fjerne dem: de trer i kraft igjen hvis rollen mister Administrator.

### Kan jeg utelate en kanal fra analysen av overflødige tillatelser?

Ja: klikk på «**Ignorer**» ved siden av kanalen i listen over overflødige tillatelser. Den teller da ikke lenger i scoren, og du kan gjenopprette den fra de ignorerte elementene.
