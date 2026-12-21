---
title: Anti-raid
description: "RaidProtects raidmodus stanser massetilstrømming til Discord-serveren din umiddelbart, automatisk så snart en mistenkelig bølge oppdages."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

{/* <RaidModeMockup /> : foreldet i 3.5.0 (viser utkastelse som eneste handling i raidmodus) */}

## Raidmodus {#raid-mode}

**Raidmodus** i RaidProtect er en nødfunksjon som behandler nye brukere som prøver å bli med på serveren din under en [mistenkelig bølge av ankomster](/no/learn/discord-raid), i inntil 24 timer. Beskyttelsesboten vår slår den på av seg selv så snart den oppdager en bølge, og du kan også utløse den manuelt. Du velger hva vi gjør med de nyankomne: blokkere invitasjoner, kaste dem ut eller sende dem til [captchaen](./captcha.md). For å stenge serveren varig for nye medlemmer bruker du [kommandoen `/joinlock`](./join-lock.mdx).

### ❓ Hvordan fungerer raidmodus? {#working}

- **Oppdagelse:** **Auto RaidMode** slår på raidmodus når for mange brukere blir med på serveren din samtidig. Som standard utløses den ved 10 ankomster på 10 sekunder.
- **Reaksjon:** under raidmodus behandles de nyankomne etter [handlingen under raidet](#action) du har valgt. Kontoene fra bølgen som utløste modusen behandles også: de kastes ut, eller sendes tilbake bak captchaen med captcha-handlingene.
- **Slutt:** raidmodus slår seg av av seg selv etter den [innstilte varigheten](#duration), 5 minutter som standard.
- **Logger:** en melding postes i loggkanalen hver gang modusen slås på og av.
- **Velkomst:** [velkomstmeldingen](./onboarding.md#welcome-message) tier under bølgen, for ikke å oversvømme velkomstkanalen.

:::warning
Med handlingen «**Blokker invitasjoner**» (standard) er Discords fellesskapsfunksjoner nødvendige for raidmodus. [Følg guiden vår for å sjekke at fellesskap er slått på på serveren din.](../guides/community.md) De andre handlingene fungerer uten fellesskap.
:::

#### Aktivering {#enable}

En bruker med tillatelsen til å kaste ut medlemmer kan slå på raidmodus manuelt.

Bruk kommandoen: ```/raidmode [status] [duration]```

- Uten alternativer viser kommandoen tilstanden til raidmodus, med en knapp for å slå den på eller av.
- Bytt ut `[status]` med **True** for å slå den på, **False** for å slå den av.
- Bytt ut `[duration]` med ønsket varighet (for eksempel `30m` eller `2h`, maks 24 timer). Uten varighet bruker vi den fra Auto RaidMode.

En melding postes automatisk i loggkanalen for å melde fra om aktiveringen. Manuell raidmodus bruker den samme [handlingen](#action) som Auto RaidMode.

#### Deaktivering {#disable}

Raidmodus slår seg av av seg selv når varigheten er over. Du kan også stoppe den tidligere med kommandoen `/raidmode`, når trusselen er over. 😇

:::info
Kommandoen `raidmode` kan [brukes med prefiks](../guides/prefix.md).
:::

### 🚨 Oppsett av automatisk raidmodus {#config}

Hvis serveren din ofte får mange nye medlemmer samtidig, bør du endre terskelen for å unngå falske positiver. Alle innstillingene finnes på samme skjerm.

1. Bruk [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Ankomster**».
3. Klikk på «**Konfigurer**» ved siden av «**Auto RaidMode**».

Bryteren øverst til høyre på skjermen slår Auto RaidMode på eller av. RaidProtect trenger tillatelsen `MANAGE_GUILD`.

<Settings start="antiraid" />

#### Medlemsterskel {#threshold}

1. Bruk [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Ankomster**».
3. Klikk på «**Konfigurer**» ved siden av «**Auto RaidMode**».
4. Under «**Antall medlemmer / 10 sekunder**» velger du 10, 15, 20 eller 30 medlemmer, eller en «**Egendefinert verdi**».

Terskelen telles i et vindu på 10 sekunder. Standardverdien er 10 medlemmer.

:::note
Vi anbefaler en verdi mellom 10 og 20 medlemmer på 10 sekunder for at systemet skal fungere godt.
:::

#### Varighet for raidmodus {#duration}

1. Bruk [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Ankomster**».
3. Klikk på «**Konfigurer**» ved siden av «**Auto RaidMode**».
4. Under «**Varighet før deaktivering**» velger du 1, 2, 5 eller 10 minutter, eller en «**Egendefinert verdi**» fra 10 sekunder til 24 timer (for eksempel `5m 30s`).

Standardvarigheten er 5 minutter.

#### Handling under raidet {#action}

1. Bruk [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Ankomster**».
3. Klikk på «**Konfigurer**» ved siden av «**Auto RaidMode**».
4. Under «**Handling under raidet**» velger du handlingen som skal brukes på de nyankomne.

| Handling | Effekt på de nyankomne | Tilgjengelighet |
|---|---|---|
| «**Blokker invitasjoner**» (standard) | Discord pauser serverens invitasjoner, ingen nye kommer inn. | Gratis, fellesskap kreves |
| «**Kast ut nyankomne**» | Hver nyankommen kastes ut og får en direktemelding som ber vedkommende komme tilbake når raidmodus er slått av. | [Premium](/no/premium) |
| «**Send til captcha**» | De nyankomne tar captchaen i stedet for å bli kastet ut. | Gratis, aktiv captcha kreves |
| «**Captcha på vent under raidet**» | De nyankomne venter bak captchaen og tar den etter bølgen. | Gratis, aktiv captcha kreves |

:::tip
Med captcha-handlingene bør du stille inn [utløsingen av captchaen](./captcha.md#trigger) på **Automatisk**: da kreves captchaen bare under raid, og de nyankomne kommer rett inn resten av tiden.
:::

#### Utkastelsesmodus <span className="badge-premium">Premium</span> {#kick-mode}

Den gamle bryteren «**Utkastelsesmodus**» er blitt til handlingen «**Kast ut nyankomne**» under [handling under raidet](#action). Den er fortsatt forbeholdt [**Premium**](/no/premium)-servere og fungerer uten Discord-fellesskap. Hvis Premium utløper, går handlingen tilbake til «**Blokker invitasjoner**». På samme måte faller en captcha-handling der captchaen ikke kan brukes, tilbake til vanlig modus (bølgen kastes ut, deretter blokkeres invitasjonene), aldri til utkastelse.

#### Stenge DM-er automatisk {#close-dm}

Du kan sette opp **Auto RaidMode** til å **stenge serverens DM-er automatisk** så snart den slås på. Det gir et ekstra lag med beskyttelse under et raid: nye kontoer kan ikke lenger kontakte medlemmene dine privat for å [phishe](/no/learn/token-grabber) eller svindle dem.

1. Bruk [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Ankomster**».
3. Klikk på «**Konfigurer**» ved siden av «**Auto RaidMode**».
4. Klikk på «**Aktiver**» ved siden av «**Lukk DM-er**».

Når raidmodus er over, går DM-ene tilbake til det de var satt til tidligere.

:::info
Dette alternativet gjelder bare med handlingen «**Blokker invitasjoner**», som går via Discords sikkerhetshandlinger. Det kommer i tillegg til [permanent stenging av DM-er](./dm-lock.mdx): uten permanent stenging er DM-ene bare stengt under et aktivt raid.
:::

### 🎫 Bypass av raidmodus {#bypass-raid}

Venter du på et legitimt medlem mens et raid pågår? Gi vedkommende lov til å bli med til tross for raidmodus:

Bruk kommandoen: ```/bypass raid [user]```

Bytt ut `[user]` med ønsket [ID](../guides/id.mdx). Brukeren får 10 minutter på seg til å bli med på serveren uten å bli kastet ut av raidmodus. Du kan også bruke kommandoen uten å oppgi en bruker for å se den gjeldende listen over brukere med bypass (maks 7 brukere samtidig).

:::warning
Bypass av raidmodus gjelder bare med handlingen «**Kast ut nyankomne**»: en bruker som er blokkert på invitasjonsnivå, kan ikke få bypass. Med captcha-handlingene bruker du heller [bypass av captchaen](./captcha.md#bypass).
:::

## Minimumsalder {#minage}

Minimumsalderen på kontoen har sin egen del på siden [Ankomster og velkomst](./onboarding.md#minage): innstilling av kontoalderen, valg av handling (utkastelse, jail til kontoen har påkrevd alder, eller venting ved inngangen) og bypass.

### 🎂 Bypass av minimumsalder for kontoen {#bypass-minage}

Bruk kommandoen ```/bypass minage [user]```, beskrevet under [bypass av minimumsalder](./onboarding.md#bypass-minage).

## Ofte stilte spørsmål {#faq}

### Slår raidmodus seg på automatisk?

Ja. Som standard slår vi på raidmodus så snart 10 brukere blir med på serveren din på 10 sekunder. Terskelen kan stilles inn i innstillingene for Auto RaidMode.

### Hva gjør raidmodus med nye ankomster?

Det kommer an på handlingen du har valgt: blokkere invitasjoner (standard), kaste ut de nyankomne ([Premium](/no/premium)), sende dem til captchaen, eller la dem vente bak en captcha på vent til bølgen er over.

### Hvordan slår jeg på raidmodus manuelt?

En bruker med tillatelsen til å kaste ut medlemmer kjører kommandoen `/raidmode`. En melding publiseres da i loggkanalen for å melde fra om aktiveringen, og den valgte handlingen brukes på de nyankomne.

### Slår raidmodus seg av av seg selv?

Ja. Den slår seg av etter varigheten som er valgt i `/raidmode`, eller ellers etter varigheten til Auto RaidMode (5 minutter som standard, maks 24 timer). Du kan stoppe den tidligere med den samme kommandoen.

### Må jeg slå på Discord-fellesskap?

Bare for handlingen «**Blokker invitasjoner**», som bruker Discords stenging av invitasjoner. Handlingene «**Kast ut nyankomne**», «**Send til captcha**» og «**Captcha på vent under raidet**» fungerer uten.

### Kan jeg la et legitimt medlem bli med under et raid?

Ja, med kommandoen `/bypass raid [user]` når handlingen er «**Kast ut nyankomne**»: medlemmet har da 10 minutter på seg til å bli med uten å bli kastet ut (maks 7 brukere med bypass samtidig). Med captcha-handlingene bruker du `/bypass captcha [user]`.
