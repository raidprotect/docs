---
title: Språk
description: "Ändra RaidProtects språk så att det passar din community: boten talar alla Discords språk, eller följer språket på din server."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Med RaidProtect kan du välja vilket språk boten använder, så att det passar din Discord-community så bra som möjligt.

**Offentliga meddelanden:** det konfigurerade språket gäller för de offentliga meddelanden som RaidProtect skickar på din server (loggar, captcha, anmälningar osv.).

**Efemära meddelanden:** privata eller tillfälliga meddelanden visas fortfarande på språket för den användare som interagerar med boten.

## 🌐 Lista över språk som stöds {#supported}

- **Franska**
- **Engelska**
- **Spanska**
- **Tyska**
- **Brasiliansk portugisiska**
- **Italienska**
- **Turkiska**
- **Vietnamesiska**
- **Indonesiska**
- **Tjeckiska**
- **Danska**
- **Kroatiska**
- **Litauiska**
- **Ungerska**
- **Nederländska**
- **Norska**
- **Polska**
- **Rumänska**
- **Finska**
- **Svenska**
- **Japanska**
- **Förenklad kinesiska**
- **Traditionell kinesiska**
- **Koreanska**
- **Ryska**
- **Ukrainska**
- **Bulgariska**
- **Grekiska**
- **Hindi**
- **Thailändska**

Det är alla Discords språk: en medlem som använder brittisk engelska eller latinamerikansk spanska får engelska eller spanska.

## ⚙️ Ändra botens språk {#change}

1. Kör [kommandot `/settings`](./setup.md#settings).
2. På fliken ”**Allmänt**” klickar du på ”**Ändra**” bredvid ”**Språk**”.
3. Välj önskat språk och bekräfta sedan. Språk med latinskt alfabet finns i den första listan, de andra (japanska, kinesiska, koreanska, ryska, ukrainska, bulgariska, grekiska, hindi, thailändska) i den andra, ”**Andra språk**”.

<SettingsModal name="lang" />

Ändringen sker direkt och syns i serverns loggar.

### Följ serverns språk {#follow}

Det första alternativet, ”**Följ serverns språk**”, använder det huvudspråk som är angivet i Discords Community-inställningar. Det är standardinställningen.

:::info
RaidProtects språkstöd utvecklas hela tiden! [Föreslå](https://suggestions.raidprotect.bot) språk som du vill se på boten, eller [rösta](https://suggestions.raidprotect.bot) på föreslagna språk för att få dem tillagda.
:::
