---
title: Låsning af kanaler
description: "RaidProtects kommando /lock låser en kanal på et øjeblik, så der ikke kan sendes beskeder, midlertidigt eller indtil kanalen låses op."
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : skjult for øjeblikket */}

Nogle gange er det nødvendigt midlertidigt at låse en kanal, så brugerne ikke kan sende beskeder i den. Med låsekommandoen er det børnelet!

## 🔒 Lås en kanal {#lock}

Brug kommandoen: ```/lock [#channel] [duration] [reason] [--silent]```

Denne kommando fjerner fra rollen **@everyone** tilladelserne til at sende beskeder og til at sende beskeder i tråde i den pågældende kanal, så ingen brugere kan skrive i den.

- Erstat `[#channel]` med omtalen eller [ID'et](../guides/id.mdx) på den kanal, der skal låses. Uden kanal låser vi den, hvor du bruger kommandoen. Tekstkanaler, opslagskanaler, talekanaler, forummer, mediekanaler, stagekanaler og kategorier accepteres. Tråde accepteres ikke.
- Erstat `[reason]` for at angive, hvorfor kanalen er låst (fx *oprydning i chatten*, *vigtig meddelelse* osv.).
- Tilføj `--silent` for ikke at annoncere noget i kanalen: kun du får bekræftelsen.

:::info
En og samme kanal kan kun låses én gang hvert 10. minut.
:::

### Lås en kategori {#lock-category}

Når du låser en kategori, låses alle dens synlige kanaler (undtagen tråde) også på én gang, og `/unlock` på kategorien låser dem op sammen. En kanal, der allerede er lukket for skrivning (regler, annonceringer), efterlades, som den er, både ved låsning og oplåsning. Når en midlertidig låsning af en kategori udløber, nævner én enkelt loglinje kategorien og antallet af kanaler, der er låst op.

### Midlertidig låsning {#lock-duration}

Parameteren `[duration]` gør det muligt at **låse kanalen op automatisk** efter den angivne varighed (fx `15m`, `1h`, `2d`). Praktisk til hurtigt at skabe ro uden at skulle huske at låse kanalen op manuelt. Varigheden begrænses til den maksimale varighed af en sanktion.

## 🔓 Lås en kanal op {#unlock}

Brug kommandoen: ```/unlock [#channel] [reason] [--silent]```

Denne kommando gendanner rollen **@everyone**s tilladelser til at sende beskeder, som de var før låsningen, så brugerne igen kan skrive i kanalen. Erstat `[reason]` for at angive, hvorfor kanalen låses op (fx *diskussionen genåbnet*, *annonceringen er forbi* osv.). Med `--silent` annonceres der ikke noget i kanalen.

:::warning
For at låsningen fungerer korrekt, må ingen rolle, der er åben for alle, have en eksplicit tilladelse til at skrive i kanalen. Ellers kan medlemmer med disse roller stadig skrive. De tilladelser, du har sat for dit teams roller, er derimod nyttige: de bevarer staffs ret til at skrive under en `/lock`, og [auditten](./audit.md) markerer dem ikke længere som overflødige.
:::
:::info
Kommandoerne `lock` og `unlock` kan [bruges med præfiks](../guides/prefix.md). De kræver tilladelsen »**Administrer beskeder**«. RaidProtect har brug for tilladelserne »**Administrer kanaler**« og »**Administrer roller**« for at ændre kanalens tilladelser.
:::

## ✏️ Opsætning af hængelåsen {#config}

Du kan vælge, om låste kanaler omdøbes med en hængelås: `/lock` omdøber så kanalen til `🔒-kanalens-navn`, og `/unlock` fjerner præfikset. Så kan du se kanalens status direkte i kanallisten. Denne indstilling er **deaktiveret som standard**.

Sådan aktiverer eller deaktiverer du hængelåsen:
1. Brug [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Værktøjer**«.
3. Klik på »**Aktivér**« (eller »**Deaktivér**«) ud for »**Låsning af kanal**«. Knappen fungerer som en kontakt, ét enkelt klik er nok.

<Settings start="home:utilities" />

:::info
Omdøbningen kræver tilladelsen »**Administrer kanaler**«.
:::

## Ofte stillede spørgsmål {#faq}

### Kan man låse en anden kanal end den, man er i?

Ja, angiv kanalen som første argument: `/lock #generelt 30m Raid i gang`.

### Hvorfor kan nogle medlemmer stadig skrive i en låst kanal?

Låsningen fjerner kun skriveretten fra rollen @everyone. En rolle, der har en eksplicit tilladelse til at skrive i kanalen, beholder den.

### Hvordan tilføjer jeg en hængelås til navnet på låste kanaler?

I `/settings`, fanen Værktøjer, skal du aktivere »Låsning af kanal«. Indstillingen er deaktiveret som standard.
