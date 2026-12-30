---
title: "Automatiskt slowmode på Discord: bromsa en kanal"
heading: "Förebyggande slowmode: bromsa en kanal som skenar"
sidebar_label: Förebyggande slowmode
description: "Förebyggande slowmode justerar långsamt läge i dina Discord-kanaler av sig självt: det höjs när meddelandena kommer för fort och sänks när det lugnar ner sig."
keywords: ["slowmode", "långsamt läge", "bromsa chatten", "för många meddelanden", "chatten går fort"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

En annons, en livesändning, en störtflod av nya medlemmar eller början på en [raid](/learn/discord-raid), och kanalen rullar för fort för att gå att läsa. RaidProtects **förebyggande slowmode** justerar då automatiskt [långsamt läge](./moderation.mdx#slowmode) i dina Discord-kanaler: det höjs när en kanal skenar och sänks när den lugnar ner sig. Dina moderatorer slipper ställa in det för hand.

<PremiumCard only />

<InBrief>

- <BotIcon name="Time" />**Vad det är bra för:** att hålla en kanal läsbar när många meddelanden kommer, utan att sanktionera någon.
- <BotIcon name="Filter" />**Som standard:** 30 meddelanden per minut, med ett långsamt läge mellan 0 sekunder och 2 minuter.
- <BotIcon name="Settings" />**Var du ställer in det:** <SettingsPath to={['Skydd', 'Förebyggande slowmode']} />

</InBrief>

## <BotIcon name="Time" />Hur fungerar förebyggande slowmode? {#working}

Ett fast långsamt läge stör alla när kanalen är lugn och kan vara otillräckligt när den skenar. RaidProtect anpassar det därför efter antalet meddelanden som faktiskt skickas.

1. **Du anger en takt.** För varje reglerad kanal väljer du hur många meddelanden per minut den får ta emot (30 som standard).
2. **Slowmode höjs.** Så fort kanalen går över den takten ökar vi direkt tiden mellan två meddelanden från samma medlem.
3. **Det sänks igen.** När kanalen lugnar ner sig går slowmode gradvis tillbaka mot minimum.

Slowmode ligger alltid mellan det **lägsta slowmode** och det **högsta slowmode** som du har angett för kanalen. I Discords granskningslogg har varje ändring orsaken ”Automatiskt slowmode”.

## <BotIcon name="Settings" />Konfigurera förebyggande slowmode {#config}

### Lägg till en reglerad kanal {#add}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Skydd**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Förebyggande slowmode**”.
4. Klicka på ”**Lägg till**” bredvid en ledig plats.
5. Välj kanal: textkanal, announcement-kanal, röstkanal eller stage-kanal.

<Settings start="slowmode" />

Du kan reglera **6 kanaler** per server. För en röstkanal gäller slowmode dess inbyggda textkanal.

:::warning Behörighet krävs
RaidProtect måste ha behörigheten `Hantera kanaler` i varje reglerad kanal.
:::

### Justera en kanal {#channel}

<SettingsPath to={['Skydd', 'Förebyggande slowmode']} />

Klicka på ”**Ändra**” bredvid kanalen och välj sedan ”**Meddelandetakt**”, ”**Lägsta slowmode**” och ”**Högsta slowmode**”.

<Settings start="slowmodeChannel" />

| Inställning | Föreslagna värden | Standard |
|---|---|---|
| **Meddelandetakt** | från 5 till 120 meddelanden per minut | 30 meddelanden / min |
| **Lägsta slowmode** | från 0 till 10 sekunder | 0 sekunder (inget minimum) |
| **Högsta slowmode** | från 5 sekunder till 10 minuter | 2 minuter |

För ett värde som inte finns i listan klickar du på ”**Anpassa**” och anger egna värden (till exempel `40` meddelanden per minut, ett minimum på `0s` och ett maximum på `2m 30s`). Slowmode kan inte överstiga 6 timmar, som är Discords gräns.

<SettingsModal name="slowmodeCustom" />

Från en kanals skärm kan du också:

- **stänga av eller starta om regleringen** med reglaget uppe till höger. Om du stänger av den återställs kanalens slowmode till 0 ;
- **kopiera inställningarna** till alla dina reglerade kanaler med ”**Använd på alla reglerade kanaler**” ;
- **frigöra platsen** med ”**Ta bort**”.

## <BotIcon name="ChannelText" />Ställa in slowmode för hand med /slowmode {#manual}

Om en moderator använder [kommandot `/slowmode`](./moderation.mdx#slowmode) i en reglerad kanal används värdet och den **automatiska regleringen stängs av** för kanalen. Ett meddelande talar om det. För att starta den igen aktiverar du den på kanalens skärm i `/settings`.

## Vanliga frågor {#faq}

### Hur sätter jag ett automatiskt slowmode på Discord?

Med en [Premium](/premium)-server öppnar du `/settings`, fliken ”**Skydd**” och sedan ”**Förebyggande slowmode**”, och [lägger till en kanal](#add). RaidProtect justerar sedan slowmode efter antalet meddelanden per minut.

### Är förebyggande slowmode gratis?

Nej, det är förbehållet [Premium](/premium)-servrar. [Kommandot `/slowmode`](./moderation.mdx#slowmode), som ställer in en kanals slowmode för hand, berörs inte.

### Hur långt kan slowmode vara på Discord?

6 timmar mellan två meddelanden: det är Discords gräns. Med förebyggande slowmode väljer du maxvärdet för varje kanal, 2 minuter som standard.

### Vad är skillnaden mellan förebyggande slowmode och antispam?

[Antispam](./anti-spam.mdx) sanktionerar medlemmar som spammar. Förebyggande slowmode sanktionerar ingen: det bromsar en hel kanal när den totala takten blir för hög, för att hålla en diskussion läsbar.

### Hur många kanaler kan man reglera?

Upp till 6 kanaler per server, var och en med sin egen meddelandetakt, sitt minimum och sitt maximum.

### Vad händer om jag ställer in slowmode för hand?

Kommandot `/slowmode` använder ditt värde och stänger av den automatiska regleringen för den kanalen. Du kan aktivera den igen i `/settings`, fliken ”**Skydd**”, ”**Förebyggande slowmode**”.
