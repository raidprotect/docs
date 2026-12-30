---
title: "Byt språk i RaidProtect på Discord"
sidebar_label: Språk
description: "Byt språk för RaidProtect på din Discord-server: 30 språk, bland annat svenska, eller låt boten följa serverns språk automatiskt."
keywords: ["översätta", "engelska", "franska", "byta språk", "på svenska"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect talar alla Discords språk. Du väljer vilket språk dina medlemmar ser i botens offentliga meddelanden, eller låter boten följa serverns språk.

- **Offentliga meddelanden** (loggar, captcha, anmälningar …): de visas på det språk som är valt för servern.
- **Privata eller tillfälliga meddelanden**: de visas på språket hos den som använder boten, som kan [välja det själv](#me).

## <BotIcon name="Settings" />Byt botens språk {#change}

1. Kör [kommandot `/settings`](./setup.md#settings).
2. På fliken ”**Allmänt**” klickar du på ”**Ändra**” bredvid ”**Språk**”.
3. Välj önskat språk och bekräfta. Språk med latinskt alfabet finns i den första listan, de andra i den andra, ”**Andra språk**”.

<SettingsModal name="lang" />

Ändringen sker direkt och syns i serverns loggar.

### Följ serverns språk {#follow}

Det första alternativet, ”**Följ serverns språk**”, använder det huvudspråk som är angivet i Discords Community-inställningar. Det är standardinställningen.

## <BotIcon name="User" />Välj språket för dina svar {#me}

<Command name="/me" />

Som standard svarar RaidProtect dig på språket i din Discord-app. Kör `/me` och välj ett språk i listan om du vill ändra det. Det gäller dina svar på alla servrar och ändrar ingenting för andra medlemmar.

För att gå tillbaka till standardinställningen väljer du ”**Följ språket i Discord**”.

## <BotIcon name="Language" />Tillgängliga språk {#supported}

| Lista | Språk |
|---|---|
| **Latinskt alfabet** | Franska, engelska, spanska, tyska, brasiliansk portugisiska, italienska, turkiska, vietnamesiska, indonesiska, tjeckiska, danska, kroatiska, litauiska, ungerska, nederländska, norska, polska, rumänska, finska, svenska |
| ”**Andra språk**” | Japanska, förenklad kinesiska, traditionell kinesiska, koreanska, ryska, ukrainska, bulgariska, grekiska, hindi, thailändska |

En medlem som använder brittisk engelska eller latinamerikansk spanska får engelska respektive spanska.

Saknas ett språk? [Föreslå det eller rösta](https://suggestions.raidprotect.bot) på de som redan föreslagits.

## Vanliga frågor {#faq}

### Hur ställer jag in RaidProtect på svenska?

Öppna `/settings`, fliken ”**Allmänt**”, klicka på ”**Ändra**” bredvid ”**Språk**” och välj svenska. Du kan också välja språk under installationen, med `/setup`.

### Varför svarar boten mig på ett annat språk än serverns?

Privata eller tillfälliga svar visas på språket hos den som använder boten, inte på serverns språk. Bara de offentliga meddelandena följer språket som valts i `/settings`. För att välja ditt eget, kör [`/me`](#me).
