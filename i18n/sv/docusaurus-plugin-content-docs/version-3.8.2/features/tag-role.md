---
title: Taggroll
description: "RaidProtects Taggroll ger automatiskt en roll till medlemmar som visar din Discord-servers tagg och belönar deras engagemang."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

<TagRoleConceptMockup />

Med Taggrollen kan du automatiskt ge en roll till medlemmar som lägger till [din servers tagg](https://support.discord.com/hc/sv/articles/31444248479639-Servertagg) på sin Discord-profil. Genom att ge de här medlemmarna en roll uppskattar du deras engagemang och uppmuntrar dem att aktivt representera din server. Det är ett enkelt men effektivt sätt att stärka den gemensamma identiteten och samtidigt belöna communityns mest trogna ambassadörer.

## ❓ Så fungerar Taggrollen {#working}

Det är enkelt. Så fort en medlem lägger till servertaggen på sin Discord-profil ger RaidProtect automatiskt medlemmen en särskild roll.
Om medlemmen tar bort taggen tas rollen bort.

Vi upptäcker ändringen vid nästa uppdatering av medlemmens profil (smeknamn, avatar, banner, roller, tagg …).

:::info
Om Taggen inte är aktiverad eller din server ännu inte har funktionen har Taggrollen ingen effekt.
:::

## 🎖️ Konfigurera Taggrollen {#config}

Konfigurationen görs med några klick:
1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Verktyg**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Tagg-roll**”.
4. Välj en befintlig roll i väljaren eller klicka på ”**Skapa en åt mig**”: vi skapar en roll `Tag` utan några behörigheter.
5. Du kan när som helst inaktivera Taggrollen genom att klicka på knappen ”**Återställ**”.

Varje ändring av konfigurationen för Taggrollen skrivs in i dina serverloggar.

<Settings start="tagrole" />

:::tip
Dina medlemmar får rollen nästa gång de ändrar sin profil (Smeknamn, Avatar, Banner, Roller, Tagg …).
:::

### Kommandot /tagrole {#command}

Använd kommandot: ```/tagrole```

Det öppnar direkt konfigurationsskärmen för Taggrollen, utan att gå via `/settings`. Det är reserverat för medlemmar som har behörigheten ”**Hantera roller**”.

### Nekade roller {#refused-roles}

Taggrollen ges automatiskt till vilken medlem som helst: därför nekar vi roller som kan orsaka problem.

- **En roll som RaidProtect redan använder**: jailrollen, mute-rollen, captchans verifieringsroll eller den automatiska rollen.
- **En hanterad roll** som tillhör en app eller serverns boost: Discord förbjuder att tilldela den manuellt. Skapa en vanlig roll i stället.
- **En roll som ligger över RaidProtects roll**: dra RaidProtects roll över den i **Serverinställningar > Roller**.
- **En roll som ligger över din högsta roll** (utom för serverns ägare).
- **En roll med känsliga behörigheter**: Administratör, Banna, Kicka, Hantera server, kanaler, meddelanden, roller, webhooks, uttryck, evenemang eller trådar.

### Varningsrutor {#warnings}

Konfigurationsskärmen varnar dig när Taggrollen inte kan fungera:

- **Behörighet saknas**: RaidProtect behöver behörigheten ”**Hantera roller**”. En ⚠️-varning visas också bredvid ”**Tagg-roll**” i fliken Verktyg i `/settings`.
- **Servertagg inte aktiverad**: din server har inte aktiverat funktionen [Servertagg](https://support.discord.com/hc/sv/articles/31444248479639-Servertagg), så Taggrollen har ingen effekt just nu.

När du har rättat till det klickar du på ”**Uppdatera**” för att kontrollera igen.

## Vanliga frågor {#faq}

### Varför har en medlem med taggen inte rollen än?

Vi upptäcker taggen vid nästa uppdatering av medlemmens profil. Så länge medlemmen inte ändrar något (smeknamn, avatar, roller, tagg …) tilldelas inte rollen. Supporten kan starta en fullständig synkronisering vid behov.

### Varför nekas min roll?

Taggrollen kan inte vara en roll som RaidProtect redan använder, en roll som hanteras av en app, en roll som ligger över RaidProtect eller över dig, eller en roll med känsliga behörigheter. Under felet tar knappen ”**Ta bort dessa behörigheter**” bort dem från rollen åt dig: det krävs behörigheten **Hantera roller** och en roll som ligger högre än den här, och du kan inte ta bort en behörighet som du inte själv har. RaidProtect måste också kunna ändra den här rollen.

### Vem kan konfigurera Taggrollen?

Administratörer från `/settings`, och medlemmar som har behörigheten ”Hantera roller” med kommandot `/tagrole`.
