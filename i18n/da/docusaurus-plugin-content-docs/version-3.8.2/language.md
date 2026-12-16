---
title: Sprog
description: "Skift RaidProtects sprog, så det passer til dit community: botten taler 11 sprog, fra fransk til japansk, eller følger sproget på din Discord-server."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Med RaidProtect kan du vælge, hvilket sprog botten bruger, så det passer bedst muligt til dit Discord-community.

**Offentlige beskeder:** det valgte sprog bruges i de offentlige beskeder, som RaidProtect sender på din server (logs, captcha, anmeldelser osv.).

**Flygtige beskeder:** private eller midlertidige beskeder vises fortsat på sproget hos den bruger, der interagerer med botten.

## 🌐 Liste over understøttede sprog {#supported}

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
- **Traditionelt kinesisk**

Kun fuldt oversatte sprog tilbydes. Flygtige svar til et medlem, der bruger Discord på et andet sprog, vises på engelsk.

## ⚙️ Skift botens sprog {#change}

1. Brug [kommandoen `/settings`](./setup.md#settings).
2. Under fanen »**Generelt**« skal du klikke på »**Rediger**« ud for »**Sprog**«.
3. Vælg det ønskede sprog på listen, og bekræft.

<SettingsModal name="lang" />

Ændringen træder i kraft med det samme og vises i serverens logs.

### Følg serverens sprog {#follow}

Den første mulighed, »**Følg serverens sprog**«, bruger det primære sprog, der er angivet i Discords Community-indstillinger. Det er standardindstillingen. Hvis dette sprog ikke er blandt de understøttede sprog, taler RaidProtect engelsk.

:::info
RaidProtects sprogunderstøttelse udvikler sig hele tiden! [Foreslå](https://suggestions.raidprotect.bot) de sprog, du gerne vil have på botten, eller [stem](https://suggestions.raidprotect.bot) på de foreslåede sprog, så de bliver tilføjet.
:::
