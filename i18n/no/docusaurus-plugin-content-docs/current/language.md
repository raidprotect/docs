---
title: "Bytt språk på RaidProtect"
sidebar_label: Språk
description: "Bytt språk på RaidProtect i Discord-serveren din: 30 språk, eller la boten følge språket til serveren automatisk."
keywords: ["oversette", "engelsk", "fransk", "bytte språk", "på norsk"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect snakker alle Discords språk. Du velger hvilket språk medlemmene ser i de offentlige meldingene, eller lar boten følge språket til serveren.

- **Offentlige meldinger** (logger, captcha, rapporter …): vises på språket som er valgt for serveren.
- **Private eller midlertidige meldinger**: vises på språket til personen som bruker boten, som kan [velge det selv](#me).

## <BotIcon name="Settings" />Bytt språk på boten {#change}

1. Kjør [kommandoen `/settings`](./setup.md#settings).
2. Under fanen «**Generelt**» klikker du på «**Rediger**» ved siden av «**Språk**».
3. Velg språket du vil ha, og bekreft. Språk med latinsk alfabet står i den første listen, de andre i den andre, «**Andre språk**».

<SettingsModal name="lang" />

Endringen trer i kraft umiddelbart og vises i serverens logger.

### Følg språket til serveren {#follow}

Det første alternativet, «**Følg serverens språk**», bruker hovedspråket som er angitt i Discords fellesskapsinnstillinger. Dette er standardinnstillingen.

## <BotIcon name="User" />Velg språket for svarene dine {#me}

<Command name="/me" />

Som standard svarer RaidProtect deg på språket i Discord-appen din. Kjør `/me` og velg et språk i listen hvis du vil endre det. Det gjelder svarene du får på alle servere, og endrer ingenting for andre medlemmer.

For å gå tilbake til standardinnstillingen velger du «**Følg språket i Discord**».

## <BotIcon name="Language" />Tilgjengelige språk {#supported}

| Liste | Språk |
|---|---|
| **Latinsk alfabet** | Fransk, engelsk, spansk, tysk, brasiliansk portugisisk, italiensk, tyrkisk, vietnamesisk, indonesisk, tsjekkisk, dansk, kroatisk, litauisk, ungarsk, nederlandsk, norsk, polsk, rumensk, finsk, svensk |
| «**Andre språk**» | Japansk, forenklet kinesisk, tradisjonell kinesisk, koreansk, russisk, ukrainsk, bulgarsk, gresk, hindi, thai |

Et medlem som bruker britisk engelsk eller latinamerikansk spansk, får engelsk eller spansk.

Mangler et språk? [Foreslå det eller stem](https://suggestions.raidprotect.bot) på de som allerede er foreslått.

## Ofte stilte spørsmål {#faq}

### Hvordan setter jeg RaidProtect på norsk?

I `/settings`, under fanen «**Generelt**», klikker du på «**Rediger**» ved siden av «**Språk**», og velger norsk. Du kan også velge språk under installasjonen, med `/setup`.

### Hvorfor svarer boten på et annet språk enn serverens?

Private eller midlertidige svar vises på språket til personen som bruker boten, ikke på serverens språk. Bare de offentlige meldingene følger språket som er valgt i `/settings`. For å velge ditt eget, kjør [`/me`](#me).
