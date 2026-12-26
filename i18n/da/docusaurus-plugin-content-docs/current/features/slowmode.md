---
title: "Automatisk slowmode på Discord: sænk farten i en kanal"
heading: "Forebyggende slowmode: sænk farten i en løbsk kanal"
sidebar_label: Forebyggende slowmode
description: "Forebyggende slowmode justerer selv langsom tilstand i dine Discord-kanaler: den stiger, når beskederne vælter ind, og falder igen, når det bliver roligt."
keywords: ["slowmode", "langsom tilstand", "sænk farten", "for mange beskeder", "chatten går hurtigt"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

En meddelelse, en livestream, en tilstrømning af nye medlemmer eller starten på en [raid](/learn/discord-raid), og kanalen kører for hurtigt til, at nogen kan følge med. RaidProtects **forebyggende slowmode** justerer så automatisk [langsom tilstand](./moderation.mdx#slowmode) i dine Discord-kanaler: den stiger, når en kanal løber løbsk, og falder igen, når den bliver rolig. Dine moderatorer behøver ikke længere at indstille den manuelt.

<PremiumCard only />

<InBrief>

- <BotIcon name="Time" />**Hvad den bruges til:** at holde en kanal læselig, når der kommer mange beskeder, uden at sanktionere nogen.
- <BotIcon name="Filter" />**Som standard:** 30 beskeder i minuttet, med en langsom tilstand mellem 0 sekunder og 2 minutter.
- <BotIcon name="Settings" />**Hvor du indstiller den:** <SettingsPath to={['Beskyttelse', 'Forebyggende langsom tilstand']} />

</InBrief>

## <BotIcon name="Time" />Hvordan fungerer forebyggende slowmode? {#working}

En fast langsom tilstand generer alle, når kanalen er rolig, og kan være utilstrækkelig, når den løber løbsk. RaidProtect tilpasser den derfor til antallet af beskeder, der faktisk bliver sendt.

1. **Du fastsætter en hastighed.** For hver reguleret kanal vælger du, hvor mange beskeder i minuttet den må modtage (30 som standard).
2. **Den langsomme tilstand stiger.** Så snart kanalen overskrider denne hastighed, øger vi straks ventetiden mellem to beskeder fra samme medlem.
3. **Den falder igen.** Når kanalen bliver rolig, går den langsomme tilstand gradvist tilbage mod minimum.

Den langsomme tilstand holder sig altid mellem det **minimum** og det **maksimum**, du har fastsat for kanalen. I Discords revisionslog har hver ændring begrundelsen »Automatisk slowmode«.

## <BotIcon name="Settings" />Indstil forebyggende slowmode {#config}

### Tilføj en reguleret kanal {#add}

1. Brug [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Beskyttelse**«.
3. Klik på »**Indstil**« ud for »**Forebyggende langsom tilstand**«.
4. Klik på »**Tilføj**« ud for en ledig plads.
5. Vælg kanalen: tekstkanal, nyhedskanal, stemmekanal eller scenekanal.

<Settings start="slowmode" />

Du kan regulere **6 kanaler** pr. server. For en stemmekanal gælder den langsomme tilstand for dens indbyggede tekstkanal.

:::warning Påkrævet tilladelse
RaidProtect skal have tilladelsen `Administrer kanaler` i hver reguleret kanal.
:::

### Indstil en kanal {#channel}

<SettingsPath to={['Beskyttelse', 'Forebyggende langsom tilstand']} />

Klik på »**Rediger**« ud for kanalen, og vælg derefter »**Beskedhastighed**«, »**Minimum for langsom tilstand**« og »**Maksimum for langsom tilstand**«.

<Settings start="slowmodeChannel" />

| Indstilling | Foreslåede værdier | Standard |
|---|---|---|
| **Beskedhastighed** | fra 5 til 120 beskeder i minuttet | 30 beskeder / min |
| **Minimum for langsom tilstand** | fra 0 til 10 sekunder | 0 sekunder (intet minimum) |
| **Maksimum for langsom tilstand** | fra 5 sekunder til 10 minutter | 2 minutter |

Til en værdi, der ikke står på listen, skal du klikke på »**Tilpas**« og indtaste dine egne værdier (fx `40` beskeder pr. minut, et minimum på `0s`, et maksimum på `2m 30s`). Den langsomme tilstand kan ikke overstige 6 timer, som er Discords grænse.

<SettingsModal name="slowmodeCustom" />

Fra en kanals skærm kan du også:

- **slå reguleringen fra eller til igen** med kontakten øverst til højre. Hvis du slår den fra, sættes kanalens langsomme tilstand til 0;
- **kopiere disse indstillinger** til alle dine regulerede kanaler med »**Anvend på alle regulerede kanaler**«;
- **frigøre pladsen** med »**Slet**«.

## <BotIcon name="ChannelText" />Indstil langsom tilstand manuelt med /slowmode {#manual}

Hvis en moderator bruger [kommandoen `/slowmode`](./moderation.mdx#slowmode) i en reguleret kanal, bliver den angivne værdi anvendt, og den **automatiske regulering slås fra** for kanalen. En besked gør opmærksom på det. For at genstarte den skal du aktivere den igen fra kanalens skærm i `/settings`.

## Ofte stillede spørgsmål {#faq}

### Hvordan sætter jeg automatisk slowmode på Discord?

Med en [Premium](/premium)-server åbner du `/settings`, fanen »**Beskyttelse**«, derefter »**Forebyggende langsom tilstand**«, og [tilføjer en kanal](#add). RaidProtect justerer derefter den langsomme tilstand efter antallet af beskeder i minuttet.

### Er forebyggende slowmode gratis?

Nej, den er forbeholdt [Premium](/premium)-servere. [Kommandoen `/slowmode`](./moderation.mdx#slowmode), som indstiller en kanals langsomme tilstand manuelt, er ikke omfattet.

### Hvad er den maksimale varighed for slowmode på Discord?

6 timer mellem to beskeder: det er Discords grænse. Med forebyggende slowmode vælger du maksimum for hver kanal, som standard 2 minutter.

### Hvad er forskellen på forebyggende slowmode og antispam?

[Antispam](./anti-spam.mdx) sanktionerer de medlemmer, der spammer. Den forebyggende langsomme tilstand sanktionerer ingen: den sænker farten i en hel kanal, når den samlede hastighed bliver for høj, så samtalen forbliver læselig.

### Hvor mange kanaler kan man regulere?

Op til 6 kanaler pr. server, hver med sin egen beskedhastighed, sit minimum og sit maksimum.

### Hvad sker der, hvis jeg indstiller langsom tilstand manuelt?

Kommandoen `/slowmode` anvender din værdi og slår den automatiske regulering af kanalen fra. Du kan aktivere den igen i `/settings`, fanen »**Beskyttelse**«, »**Forebyggende langsom tilstand**«.
