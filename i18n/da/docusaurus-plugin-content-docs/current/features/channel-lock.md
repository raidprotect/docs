---
title: "Lås en Discord-kanal: kommandoerne /lock og /unlock"
heading: "Lås en kanal eller en kategori"
sidebar_label: Låsning af kanaler
description: "Lås en Discord-kanal eller en hel kategori med /lock: ingen kan skrive der, så længe du vil eller indtil /unlock."
keywords: ["forbyd at skrive", "lås kanal", "luk en kanal", "lock", "unlock", "skrivebeskyttet"]
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : skjult for øjeblikket */}

En diskussion, der kører af sporet, spam, en meddelelse, der skal forblive synlig? Med `/lock` låser du en Discord-kanal: medlemmerne kan stadig læse den, men ikke længere skrive i den. Den åbnes igen med `/unlock` eller af sig selv efter den varighed, du vælger.

<InBrief>

- <BotIcon name="Locking" />**Hvad det bruges til:** at forhindre medlemmer i at skrive i en kanal eller en kategori, mens roen genoprettes.
- <BotIcon name="Time" />**Som standard:** kanalen forbliver låst til `/unlock`, medmindre du angiver en varighed.
- <BotIcon name="SupportsCommand" />**Kommandoerne:** `/lock` og `/unlock`

</InBrief>

## <BotIcon name="Locking" />Lås en kanal {#lock}

<Command name="/lock [#channel] [duration] [reason] [--silent]" />

RaidProtect fjerner rollen `@everyone`s tilladelse til at sende beskeder i kanalen og i dens tråde.

- **`[#channel]`**: omtalen eller [ID'et](../guides/id.mdx) på kanalen. Uden kanal låser vi den, hvor du bruger kommandoen.
- **`[duration]`**: kanalen [låses op af sig selv](#lock-duration) efter denne tid.
- **`[reason]`**: hvorfor kanalen er låst (*oprydning i chatten*, *vigtig meddelelse*…).
- **`--silent`**: intet annonceres i kanalen, kun du får bekræftelsen.

Kommandoen accepterer tekstkanaler, opslagskanaler, talekanaler, fora, mediekanaler, konferencekanaler og kategorier, men ikke tråde. Den samme kanal kan kun låses én gang hvert 10. minut.

:::warning
`/lock` virker kun på `@everyone`. Hvis en rolle, som alle har, har den eksplicitte tilladelse til at skrive i kanalen, kan dens medlemmer stadig skrive: fjern denne tilladelse fra den.

For dit teams roller er denne tilladelse derimod nyttig: staff beholder ordet under en `/lock`. [Auditten](./audit.md) markerer den ikke længere som overflødig.
:::

### Midlertidig låsning {#lock-duration}

Tilføj en `[duration]`, for eksempel `15m`, `1h` eller `2d`, og RaidProtect **låser kanalen op automatisk**. Du behøver ikke tænke på det. Varigheden kan ikke overstige den maksimale varighed for en sanktion.

### Lås en kategori {#lock-category}

Angiv en kategori i stedet for kanalen: alle dens synlige kanaler (undtagen tråde) låses på én gang, og `/unlock` på kategorien låser dem op sammen.

En kanal, der allerede er lukket for skrivning (regler, meddelelser), lades urørt, både ved låsning og oplåsning. Når en midlertidig låsning af en kategori udløber, nævner én enkelt loglinje kategorien og antallet af kanaler, der er låst op.

## <BotIcon name="Key" />Lås en kanal op {#unlock}

<Command name="/unlock [#channel] [reason] [--silent]" />

RaidProtect giver `@everyone` tilladelserne til at sende beskeder tilbage, som de var før låsningen. Du kan angive en `[reason]` (*diskussion genåbnet*, *meddelelse afsluttet*…). Med `--silent` annonceres intet i kanalen.

`/lock` og `/unlock` kan også [bruges med præfiks](../guides/prefix.md). For at ændre kanalens tilladelser har RaidProtect brug for »**Administrer kanaler**« og »**Administrer roller**«.

## <BotIcon name="Settings" />Vis en hængelås i kanalens navn {#config}

Med denne valgmulighed omdøber `/lock` kanalen til `🔒-kanalens-navn`, og `/unlock` fjerner hængelåsen. Dine medlemmer ser kanalens status direkte på listen. Den er **deaktiveret som standard**.

1. Brug [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Værktøjer**«.
3. Klik på »**Aktivér**« (eller »**Deaktivér**«) ud for »**Låsning af kanal**«.

<Settings start="home:utilities" />

Omdøbningen kræver tilladelsen »**Administrer kanaler**«.

## Ofte stillede spørgsmål {#faq}

### Hvordan låser jeg en kanal på Discord?

Skriv `/lock` i den kanal, der skal lukkes, eller `/lock #kanal` fra en anden kanal. Medlemmerne kan ikke længere skrive der, før du bruger `/unlock`. Du skal have tilladelsen »**Administrer beskeder**«.

### Hvordan låser jeg en Discord-kanal midlertidigt?

Tilføj en varighed til kommandoen, for eksempel `/lock #generelt 1h`. RaidProtect låser kanalen op af sig selv til sidst.

### Kan man låse en anden kanal end den, man er i?

Ja, angiv kanalen som første argument: `/lock #generelt 30m Raid i gang`.

### Hvordan låser jeg flere kanaler på én gang?

Læg dem i en kategori, og lås kategorien med `/lock`: alle dens synlige kanaler låses på én gang. For at tage ordet på hele serveren under et angreb skal du hellere sætte [DISCON](./discon.md) på niveau 1.

### Hvorfor kan nogle medlemmer stadig skrive i en låst kanal?

Låsningen fjerner kun skriveretten fra rollen `@everyone`. En rolle, der har en eksplicit tilladelse til at skrive i kanalen, beholder den.

### Hvordan tilføjer jeg en hængelås til navnet på låste kanaler?

I `/settings`, fanen Værktøjer, skal du aktivere »Låsning af kanal«. Indstillingen er deaktiveret som standard.
