---
title: Språk
description: "Endre språket til RaidProtect så det passer fellesskapet ditt: boten snakker alle språkene i Discord, eller følger språket til Discord-serveren din."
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
- **Indonesisk**
- **Tsjekkisk**
- **Dansk**
- **Kroatisk**
- **Litauisk**
- **Ungarsk**
- **Nederlandsk**
- **Norsk**
- **Polsk**
- **Rumensk**
- **Finsk**
- **Svensk**
- **Japansk**
- **Forenklet kinesisk**
- **Tradisjonell kinesisk**
- **Koreansk**
- **Russisk**
- **Ukrainsk**
- **Bulgarsk**
- **Gresk**
- **Hindi**
- **Thai**

Dette er alle språkene i Discord: et medlem som bruker britisk engelsk eller latinamerikansk spansk, får engelsk eller spansk.

## ⚙️ Endre språket til boten {#change}

1. Kjør [kommandoen `/settings`](./setup.md#settings).
2. Under fanen «**Generelt**» klikker du på «**Rediger**» ved siden av «**Språk**».
3. Velg ønsket språk, og bekreft. Språk med latinsk alfabet står i den første listen, de andre (japansk, kinesisk, koreansk, russisk, ukrainsk, bulgarsk, gresk, hindi, thai) i den andre, «**Andre språk**».

<SettingsModal name="lang" />

Endringen trer i kraft umiddelbart og vises i serverens logger.

### Følg språket til serveren {#follow}

Det første alternativet, «**Følg serverens språk**», bruker hovedspråket som er angitt i Discords fellesskapsinnstillinger. Dette er standardinnstillingen.

:::info
Språkstøtten til RaidProtect utvikler seg hele tiden! [Foreslå](https://suggestions.raidprotect.bot) språk du vil se på boten, eller [stem](https://suggestions.raidprotect.bot) på de foreslåtte språkene for å få dem lagt til.
:::
