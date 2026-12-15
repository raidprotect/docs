---
title: Kanallåsning
description: "Kommandot /lock i RaidProtect låser en kanal på ett ögonblick för att hindra att meddelanden skickas, tillfälligt eller tills du låser upp den."
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : dold tills vidare */}

Ibland behöver man tillfälligt låsa en kanal för att hindra användare från att skicka meddelanden där. Med låskommandot blir det en barnlek!

## 🔒 Lås en kanal {#lock}

Använd kommandot: ```/lock [#channel] [duration] [reason] [--silent]```

Kommandot tar bort behörigheterna att skicka meddelanden och att skicka meddelanden i trådar från rollen **@everyone** i den valda kanalen, så att inga användare kan skriva där.

- Ersätt `[#channel]` med omnämnandet eller [ID:t](../guides/id.mdx) för kanalen som ska låsas. Utan kanal låser vi den där du kör kommandot. Textkanaler, nyhetskanaler, röstkanaler, forum, mediekanaler, scenkanaler och kategorier godtas, men inte trådar.
- Ersätt `[reason]` för att ange varför kanalen är låst (t.ex. *städning av chatten*, *viktigt tillkännagivande* osv.).
- Lägg till `--silent` för att inte meddela något i kanalen: bara du får bekräftelsen.

:::info
En och samma kanal kan bara låsas en gång var 10:e minut.
:::

### Lås en kategori {#lock-category}

Att låsa en kategori låser också alla dess synliga kanaler (utom trådar) på en gång, och `/unlock` på kategorin låser upp dem tillsammans. En kanal som redan är stängd för skrivning (regler, tillkännagivanden) lämnas som den är, både vid låsning och upplåsning. När en tillfällig kategorilåsning löper ut nämner en enda loggrad kategorin och antalet upplåsta kanaler.

### Tillfällig låsning {#lock-duration}

Parametern `[duration]` låter dig **låsa upp kanalen automatiskt** efter den angivna tiden (t.ex. `15m`, `1h`, `2d`). Praktiskt för en snabb lugnande paus utan att du behöver komma ihåg att låsa upp kanalen manuellt. Tiden begränsas till den längsta tiden för en sanktion.

## 🔓 Lås upp en kanal {#unlock}

Använd kommandot: ```/unlock [#channel] [reason] [--silent]```

Kommandot återställer rollen **@everyone**s behörigheter att skicka meddelanden till hur de var före låsningen, så att användarna kan skriva där igen. Ersätt `[reason]` för att ange varför kanalen låses upp (t.ex. *diskussionen öppnas igen*, *tillkännagivandet är klart* osv.). Med `--silent` meddelas inget i kanalen.

:::warning
För att låsningen ska fungera som den ska får ingen roll som är öppen för alla ha en uttrycklig behörighet att skriva i kanalen. Annars kan medlemmar med de rollerna fortfarande chatta. De behörigheter som du har satt för ditt teams roller är däremot användbara: de låter personalen fortsätta skriva under en `/lock`, och [granskningen](./audit.md) flaggar dem inte längre som överflödiga.
:::
:::info
Kommandona `lock` och `unlock` kan [användas med prefix](../guides/prefix.md). De kräver behörigheten ”**Hantera meddelanden**”. RaidProtect behöver behörigheterna ”**Hantera kanaler**” och ”**Hantera roller**” för att ändra kanalens behörigheter.
:::

## ✏️ Konfigurera hänglåset {#config}

Du kan välja om låsta kanaler ska döpas om med ett hänglås: `/lock` döper då om kanalen till `🔒-kanalens-namn`, och `/unlock` tar bort prefixet. På så sätt ser du kanalens status direkt i kanallistan. Det här alternativet är **inaktiverat som standard**.

Så här aktiverar eller inaktiverar du hänglåset:
1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Verktyg**”.
3. Klicka på ”**Aktivera**” (eller ”**Inaktivera**”) bredvid ”**Kanallåsning**”. Knappen fungerar som en omkopplare, ett enda klick räcker.

<Settings start="home:utilities" />

:::info
Namnbytet kräver behörigheten ”**Hantera kanaler**”.
:::

## Vanliga frågor {#faq}

### Kan jag låsa en annan kanal än den jag befinner mig i?

Ja, ange kanalen som första argument: `/lock #allmänt 30m Raid pågår`.

### Varför kan vissa medlemmar fortfarande skriva i en låst kanal?

Låsningen tar bara bort skrivrätten från rollen @everyone. En roll som har en uttrycklig behörighet att skriva i kanalen behåller den.

### Hur lägger jag till ett hänglås i namnen på låsta kanaler?

Aktivera ”Kanallåsning” i `/settings`, fliken Verktyg. Alternativet är inaktiverat som standard.
