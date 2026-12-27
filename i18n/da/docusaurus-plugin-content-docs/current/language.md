---
title: "Skift sprog i RaidProtect"
sidebar_label: Sprog
description: "Skift RaidProtects sprog på din Discord-server: 30 sprog, også dansk, eller serverens eget sprog, som botten følger automatisk."
keywords: ["oversæt", "engelsk", "fransk", "skift sprog", "på dansk"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect taler alle Discords sprog. Du vælger det sprog, dine medlemmer ser i botens offentlige beskeder, eller lader botten følge din servers sprog.

- **Offentlige beskeder** (logs, captcha, anmeldelser…): de vises på det sprog, der er valgt for serveren.
- **Private eller midlertidige beskeder:** de vises på sproget hos den, der bruger botten, og som kan [vælge det selv](#me).

## <BotIcon name="Settings" />Skift botens sprog {#change}

1. Brug [kommandoen `/settings`](./setup.md#settings).
2. Under fanen »**Generelt**« skal du klikke på »**Rediger**« ud for »**Sprog**«.
3. Vælg det ønskede sprog, og bekræft. Sprog med latinsk alfabet står på den første liste, de andre på den anden, »**Andre sprog**«.

<SettingsModal name="lang" />

Ændringen træder i kraft med det samme og vises i serverens logs.

### Følg serverens sprog {#follow}

Den første mulighed, »**Følg serverens sprog**«, bruger det primære sprog, der er angivet i Discords Community-indstillinger. Det er standardindstillingen.

## <BotIcon name="User" />Vælg sproget for dine svar {#me}

<Command name="/me" />

Som standard svarer RaidProtect dig på sproget i din Discord-app. For at ændre det skal du bruge `/me` og vælge et sprog på listen. Det gælder dine svar på alle servere og ændrer intet for de andre medlemmer.

For at vende tilbage til udgangspunktet skal du vælge »**Følg sproget i Discord**«.

## <BotIcon name="Language" />Tilgængelige sprog {#supported}

| Liste | Sprog |
|---|---|
| **Latinsk alfabet** | Fransk, engelsk, spansk, tysk, brasiliansk portugisisk, italiensk, tyrkisk, vietnamesisk, indonesisk, tjekkisk, dansk, kroatisk, litauisk, ungarsk, hollandsk, norsk, polsk, rumænsk, finsk, svensk |
| »**Andre sprog**« | Japansk, forenklet kinesisk, traditionelt kinesisk, koreansk, russisk, ukrainsk, bulgarsk, græsk, hindi, thai |

Et medlem, der bruger britisk engelsk eller latinamerikansk spansk, får engelsk eller spansk.

Mangler der et sprog? [Foreslå det eller stem](https://suggestions.raidprotect.bot) på dem, der allerede er foreslået.

## Ofte stillede spørgsmål {#faq}

### Hvordan sætter jeg RaidProtect på dansk?

Klik på »**Rediger**« ud for »**Sprog**« under fanen »**Generelt**« i `/settings`, og vælg dansk. Du kan også vælge sproget under installationen med `/setup`.

### Hvorfor svarer botten mig på et andet sprog end serverens?

Private eller midlertidige svar vises på sproget hos den, der bruger botten, ikke på serverens. Kun de offentlige beskeder følger det sprog, der er valgt i `/settings`. Hvis du vil vælge dit eget, så brug [`/me`](#me).
