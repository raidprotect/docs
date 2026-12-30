---
title: "Automatisk slowmode på Discord: bremse en kanal"
heading: "Forebyggende slowmode: brems en kanal som løper løpsk"
sidebar_label: Forebyggende slowmode
description: "Forebyggende slowmode stiller inn sakte modus i Discord-kanalene dine av seg selv: den øker når meldingene kommer for raskt, og går ned igjen når det roer seg."
keywords: ["slowmode", "sakte modus", "bremse chatten", "for mange meldinger", "chatten går fort"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

En kunngjøring, en livesending, en bølge av nye medlemmer eller starten på en [raid](/learn/discord-raid), og kanalen ruller for fort til å leses. **Forebyggende slowmode** i RaidProtect justerer da automatisk [sakte modus](./moderation.mdx#slowmode) i Discord-kanalene dine: den øker når en kanal går over styr, og går ned igjen når det roer seg. Moderatorene dine slipper å stille den inn for hånd.

<PremiumCard only />

<InBrief>

- <BotIcon name="Time" />**Hva den brukes til:** holde en kanal leselig når mange meldinger kommer, uten å sanksjonere noen.
- <BotIcon name="Filter" />**Som standard:** 30 meldinger per minutt, med sakte modus mellom 0 sekunder og 2 minutter.
- <BotIcon name="Settings" />**Hvor du stiller den inn:** <SettingsPath to={['Beskyttelse', 'Forebyggende slowmode']} />

</InBrief>

## <BotIcon name="Time" />Hvordan fungerer forebyggende slowmode? {#working}

En fast sakte modus plager alle når kanalen er rolig, og kan være for lite når den går over styr. RaidProtect tilpasser den derfor til antall meldinger som faktisk sendes.

1. **Du setter en takt.** For hver regulerte kanal velger du hvor mange meldinger per minutt den kan få (30 som standard).
2. **Sakte modus øker.** Så snart kanalen overskrider denne takten, øker vi med en gang ventetiden mellom to meldinger fra samme medlem.
3. **Den går ned igjen.** Når kanalen roer seg, går sakte modus gradvis tilbake mot minimum.

Sakte modus holder seg alltid mellom **minimum slowmode** og **maksimum slowmode** du har satt for kanalen. I revisjonsloggen til Discord har hver endring begrunnelsen «Automatisk slowmode».

## <BotIcon name="Settings" />Konfigurere forebyggende slowmode {#config}

### Legg til en regulert kanal {#add}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Beskyttelse**».
3. Klikk på «**Konfigurer**» ved siden av «**Forebyggende slowmode**».
4. Klikk på «**Legg til**» ved siden av en ledig plass.
5. Velg kanalen: tekst, kunngjøringer, tale eller scene.

<Settings start="slowmode" />

Du kan regulere **6 kanaler** per server. For en talekanal gjelder sakte modus den innebygde tekstkanalen.

:::warning Nødvendig tillatelse
RaidProtect må ha tillatelsen `Administrer kanaler` i hver regulerte kanal.
:::

### Juster en kanal {#channel}

<SettingsPath to={['Beskyttelse', 'Forebyggende slowmode']} />

Klikk på «**Endre**» ved siden av kanalen, og velg deretter «**Meldingstakt**», «**Minimum slowmode**» og «**Maksimum slowmode**».

<Settings start="slowmodeChannel" />

| Innstilling | Foreslåtte verdier | Standard |
|---|---|---|
| **Meldingstakt** | fra 5 til 120 meldinger per minutt | 30 meldinger / min |
| **Minimum slowmode** | fra 0 til 10 sekunder | 0 sekunder (ingen minimum) |
| **Maksimum slowmode** | fra 5 sekunder til 10 minutter | 2 minutter |

For en verdi som ikke står i listen, klikk på «**Tilpass**» og skriv inn dine egne verdier (for eksempel `40` meldinger per minutt, et minimum på `0s`, et maksimum på `2m 30s`). Sakte modus kan ikke overstige 6 timer, som er grensen til Discord.

<SettingsModal name="slowmodeCustom" />

Fra skjermen til en kanal kan du også:

- **slå reguleringen av eller på** med bryteren øverst til høyre. Å slå den av setter sakte modus i kanalen til 0 ;
- **kopiere disse innstillingene** til alle de regulerte kanalene dine med «**Bruk på alle regulerte kanaler**» ;
- **frigjøre plassen** med «**Slett**».

## <BotIcon name="ChannelText" />Stille inn sakte modus for hånd med /slowmode {#manual}

Hvis en moderator bruker [kommandoen `/slowmode`](./moderation.mdx#slowmode) i en regulert kanal, brukes verdien deres og den **automatiske reguleringen deaktiveres** for denne kanalen. En melding forteller det. For å starte den igjen aktiverer du den på nytt fra kanalskjermen i `/settings`.

## Ofte stilte spørsmål {#faq}

### Hvordan sette på automatisk slowmode på Discord?

Med en [Premium](/premium)-server åpner du `/settings`, fanen «**Beskyttelse**», deretter «**Forebyggende slowmode**», og [legger til en kanal](#add). RaidProtect justerer deretter sakte modus etter antall meldinger per minutt.

### Er forebyggende slowmode gratis?

Nei, den er forbeholdt [Premium](/premium)-servere. [Kommandoen `/slowmode`](./moderation.mdx#slowmode), som stiller inn sakte modus i en kanal for hånd, er ikke omfattet.

### Hva er maksimal varighet for slowmode på Discord?

6 timer mellom to meldinger: det er grensen til Discord. Med forebyggende slowmode velger du maksimum for hver kanal, 2 minutter som standard.

### Hva er forskjellen på forebyggende slowmode og anti-spam?

[Antispam](./anti-spam.mdx) sanksjonerer medlemmer som spammer. Forebyggende slowmode sanksjonerer ingen: den bremser en hel kanal når den samlede takten blir for høy, for å holde samtalen oversiktlig.

### Hvor mange kanaler kan man regulere?

Opptil 6 kanaler per server, hver med sin egen meldingstakt, sitt minimum og sitt maksimum.

### Hva skjer hvis jeg stiller inn sakte modus for hånd?

Kommandoen `/slowmode` bruker verdien din og deaktiverer den automatiske reguleringen i denne kanalen. Du kan aktivere den på nytt i `/settings`, fanen «**Beskyttelse**», «**Forebyggende slowmode**».
