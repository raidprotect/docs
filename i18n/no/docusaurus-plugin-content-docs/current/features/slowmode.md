---
title: Forebyggende slowmode
description: "Den forebyggende slowmoden i RaidProtect justerer automatisk sakte modus i kanalene på Discord-serveren din, så meldingstakten holder seg oversiktlig."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Den **forebyggende slowmoden** i RaidProtect, forbeholdt [Premium](/no/premium)-servere, justerer automatisk [sakte modus](./moderation.mdx#slowmode) i kanalene dine for å holde en **meldingstakt** per minutt. Når en kanal løper løpsk (kunngjøring, livesending, tilstrømning av nye medlemmer, begynnelsen på et [raid](/no/learn/discord-raid)), øker vi sakte modus, og når den roer seg, setter vi den ned igjen. Moderatorene dine slipper å følge med på chatten for å justere den manuelt.

<PremiumCard only />

## ❓ Hvordan fungerer det? {#working}

- **En meldingstakt**: for hver regulerte kanal velger du hvor mange meldinger per minutt den kan motta (30 som standard). Over det øker sakte modus av seg selv.
- **Grenser**: sakte modus holder seg alltid mellom **minimum slowmode** og **maksimum slowmode** du har satt for kanalen.
- **Kontinuerlig justering**: vi justerer sakte modus etter den faktiske takten, og den øker med en gang når en kanal løper løpsk.
- **Gradvis nedtrapping**: når kanalen roer seg, går sakte modus litt etter litt tilbake mot minimum.
- **Revisjonslogg**: hver endring har årsaken «Automatisk slowmode».

## 🛠️ Oppsett av forebyggende slowmode {#config}

### Legg til en regulert kanal {#add}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Beskyttelse**».
3. Klikk på «**Konfigurer**» ved siden av «**Forebyggende slowmode**».
4. Klikk på «**Legg til**» ved siden av en ledig plass.
5. Velg kanalen (tekstkanal, kunngjøringskanal, talekanal eller Stage-kanal: sakte modus i en talekanal regulerer den innebygde tekstkanalen).

<Settings start="slowmode" />

**Grenser:** 6 regulerte kanaler per server.

:::warning Nødvendige tillatelser
RaidProtect må ha tillatelsen `Administrer kanaler` i hver regulerte kanal.
:::

### Juster en kanal {#channel}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Beskyttelse**».
3. Klikk på «**Konfigurer**» ved siden av «**Forebyggende slowmode**».
4. Klikk på «**Rediger**» ved siden av kanalen.
5. Velg «**Meldingstakt**», «**Minimum slowmode**» og «**Maksimum slowmode**».

<Settings start="slowmodeChannel" />

| Innstilling | Foreslåtte verdier | Standard |
|---|---|---|
| **Meldingstakt** | fra 5 til 120 meldinger per minutt | 30 meldinger / min |
| **Minimum slowmode** | fra 0 til 10 sekunder | 0 sekunder (ingen minimum) |
| **Maksimum slowmode** | fra 5 sekunder til 10 minutter | 2 minutter |

For en verdi som ikke står i listen, klikk på «**Tilpass**» og skriv inn dine egne verdier (for eksempel `40` meldinger per minutt, et minimum på `0s`, et maksimum på `2m 30s`). Sakte modus kan ikke overstige 6 timer, som er grensen til Discord.

<SettingsModal name="slowmodeCustom" />

Fra skjermen til en kanal kan du også:
- slå reguleringen av eller på igjen med bryteren øverst til høyre. Når du slår av reguleringen, settes sakte modus i kanalen til 0,
- klikke på «**Bruk på alle regulerte kanaler**» for å kopiere disse innstillingene til alle de regulerte kanalene dine,
- klikke på «**Slett**» for å frigjøre plassen.

## 🕒 Forebyggende slowmode og kommandoen /slowmode {#manual}

Hvis en moderator bruker [kommandoen `/slowmode`](./moderation.mdx#slowmode) i en regulert kanal, brukes den manuelle verdien, og den **automatiske reguleringen slås av** for kanalen. En melding varsler om det. For å starte reguleringen på nytt, slå den på igjen fra kanalens skjerm i `/settings`.

## Ofte stilte spørsmål {#faq}

### Hva er forskjellen på forebyggende slowmode og antispam?

[Antispam](./anti-spam.mdx) sanksjonerer medlemmer som spammer. Forebyggende slowmode sanksjonerer ingen: den bremser en hel kanal når den samlede takten blir for høy, for å holde samtalen oversiktlig.

### Hvor mange kanaler kan man regulere?

Opptil 6 kanaler per server, hver med sin egen meldingstakt og sine egne grenser.

### Er forebyggende slowmode gratis?

Nei, den er forbeholdt Premium-servere.

### Hva skjer hvis jeg setter sakte modus manuelt?

Kommandoen /slowmode bruker verdien din og slår av den automatiske reguleringen for kanalen. Du kan slå den på igjen i /settings, fanen Beskyttelse, Forebyggende slowmode.
