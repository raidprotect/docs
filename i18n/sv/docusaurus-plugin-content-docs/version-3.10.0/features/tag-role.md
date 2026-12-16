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

## 🪜 Nivåer {#tiers}

Nivåerna belönar medlemmar som behåller serverns tagg: efter en tid med taggen, som du väljer, får de fler roller.

Ställ in dem med `/tagrole` (eller öppna Taggrollen i `/settings`) och öppna sedan raden ”**Nivåer**”.

- **Taggens roll**: den första nivån, som ges så fort medlemmen visar taggen.
- **Följande nivåer**: lägg till en roll i väljaren och välj sedan hur länge taggen ska ha burits med ”**Ändra bärtider**”. `0` ger rollen så fort medlemmen visar taggen. Annars skriver du en tid med enheterna `m` (minuter), `h` (timmar), `d` (dagar), `w` (veckor), `mo` (månader) eller `y` (år), upp till 1 år (exempel: `1h`, `7d`, `1mo`). Ta bort en roll från väljaren för att ta bort dess nivå.
- **Nivåer som läggs på varandra eller ersätter varandra**: medlemmen behåller varje nådd nivå, eller bara den högsta. Taggens roll behålls i båda fallen.
- **Respit**: om medlemmen sätter tillbaka taggen innan tiden gått ut behåller hen sina roller och sin tid med taggen. Annars förlorar hen alla nivåroller och börjar om från noll. Möjliga val: ingen, 30 sekunder, 1, 5, 15 eller 30 minuter, 1 timme.
- <span className="badge-premium">Premium</span> **Meddelande om nivåer**: ett meddelande i en kanal du väljer, som nämner medlemmen när hen når en nivå. Meddelandet kan anpassas med variabler som `{user.mention}`, `{role.mention}` eller `{duration}`.

| | Gratis | Premium |
|---|---|---|
| Nivåer, utöver taggens roll | 1 | 4 |
| Respit | Upp till 1 minut | Upp till 1 timme |
| Meddelande om nivåer | ❌ | ✅ |

Nivåer utöver gratisgränsen behålls om servern förlorar Premium, men de tillämpas inte längre förrän Premium är tillbaka: skärmen anger vilken nivå det gäller.

En medlem som redan har taggens roll när du aktiverar nivåerna får **30 dagars lånad tid med taggen**: hen räknas som att ha burit taggen i 30 dagar.

Skärmen varnar också när en nivåroll inte kan ges: rollen är **raderad** på Discord (ta bort den nivån), rollen **hanteras av en app** eller av serverns boost, rollen ligger **över RaidProtects roll** eller behörigheten ”**Hantera roller**” saknas.

### Medlemmens tid med taggen {#seniority}

Tiden räknas från det ögonblick då RaidProtect ser medlemmen med taggen. En medlem som lämnar servern förlorar den.

Knappen ”**Medlemmens tid med taggen**” ställer in den tiden för hand: välj medlem och hur länge hen har visat taggen (`0` gör att hen börjar om från nu). Hen får de nivåer som den tiden når och förlorar de andra. Medlemmen måste visa serverns tagg.

:::info
Om RaidProtect inte längre kan ge taggens roll (behörigheten ”**Hantera roller**” borttagen, rollen placerad över RaidProtects eller en roll som har fått en modereringsbehörighet) pausas Taggrollen: dess inställning behålls, skärmen och dina loggar anger varför, och den återupptas av sig själv när problemet är åtgärdat. Om rollen har raderats, välj en annan. En borttagen nivå ligger kvar på de medlemmar som redan har den: ta bort rollen från Discord vid behov.
:::

## Vanliga frågor {#faq}

### Varför har en medlem med taggen inte rollen än?

Vi upptäcker taggen vid nästa uppdatering av medlemmens profil. Så länge medlemmen inte ändrar något (smeknamn, avatar, roller, tagg …) tilldelas inte rollen. Supporten kan starta en fullständig synkronisering vid behov.

### Varför nekas min roll?

Taggrollen kan inte vara en roll som RaidProtect redan använder, en roll som hanteras av en app, en roll som ligger över RaidProtect eller över dig, eller en roll med känsliga behörigheter. Under felet tar knappen ”**Ta bort dessa behörigheter**” bort dem från rollen åt dig: det krävs behörigheten **Hantera roller** och en roll som ligger högre än den här, och du kan inte ta bort en behörighet som du inte själv har. RaidProtect måste också kunna ändra den här rollen.

### Hur fungerar Taggrollens nivåer?

Taggens roll är den första nivån. Varje följande roll ges efter en tid med taggen som du väljer, upp till 1 år. Om en medlem tar bort taggen och sätter tillbaka den innan respiten gått ut behåller hen sina roller och sin tid med taggen; annars börjar hen om från noll. Gratisservrar har 1 nivå utöver taggens roll och högst 1 minuts respit, Premium-servrar 4 nivåer och 1 timme. Se [Nivåer](#tiers).

### Vem kan konfigurera Taggrollen?

Administratörer från `/settings`, och medlemmar som har behörigheten ”Hantera roller” med kommandot `/tagrole`.
