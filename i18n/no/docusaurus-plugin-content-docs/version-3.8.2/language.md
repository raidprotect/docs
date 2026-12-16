---
title: Språk
description: "Endre språket til RaidProtect så det passer fellesskapet ditt: boten snakker 11 språk, fra fransk til japansk, eller følger språket til Discord-serveren din."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Med RaidProtect kan du velge hvilket språk boten bruker, slik at det passer best mulig for Discord-fellesskapet ditt.

**Offentlige meldinger:** det konfigurerte språket gjelder for de offentlige meldingene RaidProtect sender på serveren din (logger, captcha, rapporter osv.).

**Flyktige meldinger:** private eller midlertidige meldinger vises fortsatt på språket til brukeren som samhandler med boten.

## 🌐 Liste over støttede språk {#supported}

- **Fransk**
- **Engelsk**
- **Spansk**
- **Tysk**
- **Brasiliansk portugisisk**
- **Italiensk**
- **Tyrkisk**
- **Vietnamesisk**
- **Japansk**
- **Forenklet kinesisk**
- **Tradisjonell kinesisk**

Bare språk som er fullstendig oversatt, tilbys. Flyktige svar til et medlem som bruker Discord på et annet språk, vises på engelsk.

## ⚙️ Endre språket til boten {#change}

1. Kjør [kommandoen `/settings`](./setup.md#settings).
2. Under fanen «**Generelt**» klikker du på «**Rediger**» ved siden av «**Språk**».
3. Velg ønsket språk i listen, og bekreft.

<SettingsModal name="lang" />

Endringen trer i kraft umiddelbart og vises i serverens logger.

### Følg språket til serveren {#follow}

Det første alternativet, «**Følg serverens språk**», bruker hovedspråket som er angitt i Discords fellesskapsinnstillinger. Dette er standardinnstillingen. Hvis dette språket ikke er blant de støttede språkene, snakker RaidProtect engelsk.

:::info
Språkstøtten til RaidProtect utvikler seg hele tiden! [Foreslå](https://suggestions.raidprotect.bot) språk du vil se på boten, eller [stem](https://suggestions.raidprotect.bot) på de foreslåtte språkene for å få dem lagt til.
:::
