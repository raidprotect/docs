---
title: Förebyggande slowmode
description: "RaidProtects förebyggande slowmode justerar automatiskt slowmode i kanalerna på din Discord-server för att hålla en läsbar meddelandetakt."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtects **förebyggande slowmode**, som är förbehållet [Premium](/sv/premium)-servrar, justerar automatiskt [slowmode](./moderation.mdx#slowmode) i dina kanaler för att hålla en **meddelandetakt** per minut. När en kanal skenar (tillkännagivande, livesändning, ström av nya medlemmar, början på en [raid](/sv/learn/discord-raid)) höjer vi slowmode, och när den lugnar sig sänker vi det igen. Dina moderatorer behöver inte längre övervaka chatten för att ställa in det för hand.

<PremiumCard only />

## ❓ Hur fungerar det? {#working}

- **En meddelandetakt**: för varje reglerad kanal väljer du hur många meddelanden per minut den kan ta emot (30 som standard). Över det höjs slowmode av sig självt.
- **Gränser**: slowmode håller sig alltid mellan det **lägsta slowmode** och det **högsta slowmode** som du har ställt in för kanalen.
- **Löpande justering**: vi justerar slowmode efter den faktiska takten, och det höjs direkt när en kanal skenar.
- **En gradvis nedtrappning**: när kanalen lugnar sig går slowmode stegvis tillbaka mot minimivärdet.
- **Granskningslogg**: varje ändring har orsaken ”Automatiskt slowmode”.

## 🛠️ Konfigurera förebyggande slowmode {#config}

### Lägg till en reglerad kanal {#add}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Skydd**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Förebyggande slowmode**”.
4. Klicka på ”**Lägg till**” bredvid en ledig plats.
5. Välj kanalen (textkanal, nyhetskanal, röstkanal eller scenkanal: slowmode för en röstkanal reglerar dess inbyggda textkanal).

<Settings start="slowmode" />

**Gränser:** 6 reglerade kanaler per server.

:::warning Behörigheter som krävs
RaidProtect måste ha behörigheten `Hantera kanaler` i varje reglerad kanal.
:::

### Justera en kanal {#channel}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Skydd**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Förebyggande slowmode**”.
4. Klicka på ”**Redigera**” bredvid kanalen.
5. Välj ”**Meddelandetakt**”, ”**Lägsta slowmode**” och ”**Högsta slowmode**”.

<Settings start="slowmodeChannel" />

| Inställning | Föreslagna värden | Standard |
|---|---|---|
| **Meddelandetakt** | från 5 till 120 meddelanden per minut | 30 meddelanden / min |
| **Lägsta slowmode** | från 0 till 10 sekunder | 0 sekunder (inget minimum) |
| **Högsta slowmode** | från 5 sekunder till 10 minuter | 2 minuter |

För ett värde som inte finns i listan klickar du på ”**Anpassa**” och anger egna värden (till exempel `40` meddelanden per minut, ett minimum på `0s` och ett maximum på `2m 30s`). Slowmode kan inte överstiga 6 timmar, som är Discords gräns.

<SettingsModal name="slowmodeCustom" />

Från en kanals skärm kan du också:
- stoppa eller starta om regleringen med omkopplaren uppe till höger. Om du stoppar regleringen återställs kanalens slowmode till 0,
- klicka på ”**Använd på alla reglerade kanaler**” för att kopiera de här inställningarna till alla dina reglerade kanaler,
- klicka på ”**Ta bort**” för att frigöra platsen.

## 🕒 Förebyggande slowmode och kommandot /slowmode {#manual}

Om en moderator använder [kommandot `/slowmode`](./moderation.mdx#slowmode) på en reglerad kanal tillämpas moderatorns manuella värde och den **automatiska regleringen inaktiveras** för kanalen. Ett meddelande visar det. För att starta regleringen igen aktiverar du den på kanalens skärm i `/settings`.

## Vanliga frågor {#faq}

### Vad är skillnaden mellan förebyggande slowmode och antispam?

[Antispam](./anti-spam.mdx) sanktionerar medlemmar som spammar. Förebyggande slowmode sanktionerar ingen: det bromsar en hel kanal när den totala takten blir för hög, för att hålla en diskussion läsbar.

### Hur många kanaler kan regleras?

Upp till 6 kanaler per server, var och en med sin egen meddelandetakt och sina egna gränser.

### Är förebyggande slowmode gratis?

Nej, det är förbehållet Premium-servrar.

### Vad händer om jag ställer in slowmode för hand?

Kommandot /slowmode tillämpar ditt värde och inaktiverar den automatiska regleringen för kanalen. Du kan aktivera den igen i /settings, fliken Skydd, Förebyggande slowmode.
