---
title: Forebyggende langsom tilstand
description: "RaidProtects forebyggende langsomme tilstand justerer automatisk den langsomme tilstand i din Discord-servers kanaler, så strømmen af beskeder forbliver læselig."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtects **forebyggende langsomme tilstand** er forbeholdt [Premium](/da/premium)-servere og justerer automatisk den [langsomme tilstand](./moderation.mdx#slowmode) i dine kanaler for at holde en bestemt **beskedhastighed** pr. minut. Når en kanal løber løbsk (annoncering, live, tilstrømning af nye medlemmer, begyndelsen på et [raid](/da/learn/discord-raid)), hæver vi den langsomme tilstand. Når den falder til ro, sænker vi den igen. Dine moderatorer behøver ikke længere holde øje med chatten for at justere den manuelt.

<PremiumCard only />

## ❓ Sådan fungerer det {#working}

- **En beskedhastighed**: for hver reguleret kanal vælger du, hvor mange beskeder pr. minut den må modtage (30 som standard). Ud over det stiger den langsomme tilstand af sig selv.
- **Grænser**: den langsomme tilstand forbliver altid mellem det **minimum for langsom tilstand** og det **maksimum for langsom tilstand**, du har fastsat for kanalen.
- **Løbende justering**: vi justerer den langsomme tilstand efter den reelle hastighed, og den stiger med det samme, når en kanal løber løbsk.
- **Gradvis nedtrapning**: når kanalen falder til ro, vender den langsomme tilstand lidt efter lidt tilbage mod minimum.
- **Auditlog**: hver ændring har begrundelsen »Automatisk langsom tilstand«.

## 🛠️ Opsætning af forebyggende langsom tilstand {#config}

### Tilføj en reguleret kanal {#add}

1. Brug [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Beskyttelse**«.
3. Klik på »**Indstil**« ud for »**Forebyggende langsom tilstand**«.
4. Klik på »**Tilføj**« ud for en ledig plads.
5. Vælg kanalen (tekstkanal, opslagskanal, talekanal eller stagekanal: den langsomme tilstand i en talekanal regulerer dens indbyggede tekstkanal).

<Settings start="slowmode" />

**Grænser:** 6 regulerede kanaler pr. server.

:::warning Nødvendige tilladelser
RaidProtect skal have tilladelsen `Administrer kanaler` i hver reguleret kanal.
:::

### Indstil en kanal {#channel}

1. Brug [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Beskyttelse**«.
3. Klik på »**Indstil**« ud for »**Forebyggende langsom tilstand**«.
4. Klik på »**Rediger**« ud for kanalen.
5. Vælg »**Beskedhastighed**«, »**Minimum for langsom tilstand**« og »**Maksimum for langsom tilstand**«.

<Settings start="slowmodeChannel" />

| Indstilling | Foreslåede værdier | Standard |
|---|---|---|
| **Beskedhastighed** | fra 5 til 120 beskeder pr. minut | 30 beskeder / min |
| **Minimum for langsom tilstand** | fra 0 til 10 sekunder | 0 sekunder (intet minimum) |
| **Maksimum for langsom tilstand** | fra 5 sekunder til 10 minutter | 2 minutter |

Til en værdi, der ikke står på listen, skal du klikke på »**Tilpas**« og indtaste dine egne værdier (fx `40` beskeder pr. minut, et minimum på `0s`, et maksimum på `2m 30s`). Den langsomme tilstand kan ikke overstige 6 timer, som er Discords grænse.

<SettingsModal name="slowmodeCustom" />

Fra en kanals skærm kan du også:
- stoppe eller genstarte reguleringen med kontakten øverst til højre. Hvis du stopper reguleringen, nulstilles kanalens langsomme tilstand til 0.
- klikke på »**Anvend på alle regulerede kanaler**« for at kopiere disse indstillinger til alle dine regulerede kanaler.
- klikke på »**Slet**« for at frigive pladsen.

## 🕒 Forebyggende langsom tilstand og kommandoen /slowmode {#manual}

Hvis en moderator bruger [kommandoen `/slowmode`](./moderation.mdx#slowmode) på en reguleret kanal, anvendes den manuelle værdi, og den **automatiske regulering deaktiveres** for den kanal. En besked gør opmærksom på det. For at genstarte reguleringen skal du aktivere den igen fra kanalens skærm i `/settings`.

## Ofte stillede spørgsmål {#faq}

### Hvad er forskellen på forebyggende langsom tilstand og antispam?

[Antispam](./anti-spam.mdx) sanktionerer de medlemmer, der spammer. Den forebyggende langsomme tilstand sanktionerer ingen: den sænker farten i en hel kanal, når den samlede hastighed bliver for høj, så samtalen forbliver læselig.

### Hvor mange kanaler kan man regulere?

Op til 6 kanaler pr. server, hver med sin egen beskedhastighed og sine egne grænser.

### Er den forebyggende langsomme tilstand gratis?

Nej, den er forbeholdt Premium-servere.

### Hvad sker der, hvis jeg indstiller den langsomme tilstand manuelt?

Kommandoen /slowmode anvender din værdi og deaktiverer den automatiske regulering af kanalen. Du kan aktivere den igen i /settings, fanen Beskyttelse, Forebyggende langsom tilstand.
