---
title: "Taggroll på Discord: belöna dem som bär din tagg"
heading: "Taggroll: belöna dem som bär din tagg"
sidebar_label: Taggroll
description: "Ge automatiskt en roll till medlemmar som bär din Discord-servers tagg, och fler roller till dem som behåller den länge."
keywords: ["servertagg", "clantagg", "taggroll", "bära taggen", "belöning"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

En medlem som visar [din servers tagg](https://support.discord.com/hc/sv/articles/31444248479639-Servertagg) på sin Discord-profil representerar din community. RaidProtects **Taggroll** ger hen automatiskt en roll i gengäld. På så sätt tackar du dina mest trogna medlemmar och [uppmuntrar andra att göra likadant](https://dfr.gg/blog/2025/05/09/revolution-boosts-tags-serveur-publics#tags).

<TagRoleConceptMockup />

<InBrief>

- <BotIcon name="TagWhite" />**Vad det är bra för:** att ge en roll till medlemmar som bär serverns tagg och ta bort den från dem som tar bort den.
- <BotIcon name="Settings" />**Var du ställer in det:** `/tagrole`, eller <SettingsPath to={['Verktyg', 'Tagg-roll']} />

</InBrief>

## <BotIcon name="TagWhite" />Hur fungerar Taggrollen? {#working}

När en medlem lägger till serverns tagg på sin Discord-profil ger RaidProtect hen den roll du har valt. Om hen tar bort taggen tas rollen bort.

Vi ser ändringen vid nästa uppdatering av medlemmens profil: smeknamn, avatar, banner, roller, tagg … En medlem som redan bar taggen innan du ställde in funktionen får därför rollen vid nästa profiländring.

Taggrollen har ingen effekt om din server ännu inte har Discords Tagg-funktion, eller om den inte är aktiverad.

## <BotIcon name="Settings" />Konfigurera Taggrollen {#config}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Verktyg**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Tagg-roll**”.
4. Välj en befintlig roll i väljaren eller klicka på ”**Skapa en åt mig**”: vi skapar en roll `Tag` utan några behörigheter.

För att stänga av Taggrollen klickar du på ”**Återställ**”. Varje ändring av konfigurationen skrivs in i dina serverloggar.

<Settings start="tagrole" />

### Kommandot /tagrole {#command}

<Command name="/tagrole" />

Kommandot öppnar direkt Taggrollens konfigurationsskärm, utan att gå via `/settings`.

### Nekade roller {#refused-roles}

Taggrollen ges automatiskt till vilken medlem som helst: därför nekar vi roller som kan orsaka problem.

- **En roll som RaidProtect redan använder**: jailrollen, mute-rollen, captchans verifieringsroll eller den automatiska rollen.
- **En hanterad roll** som tillhör en app eller serverns boost: Discord förbjuder att tilldela den manuellt. Skapa en vanlig roll i stället.
- **En roll som ligger över RaidProtects roll**: dra RaidProtects roll över den i **Serverinställningar > Roller**.
- **En roll som ligger över din högsta roll** (utom för serverns ägare).
- **En roll med [känsliga behörigheter](/learn/discord-permissions)**: Administratör, Banna, Sparka ut, Hantera server, kanaler, meddelanden, roller, webhooks, uttryck, evenemang eller trådar. Knappen ”**Ta bort dessa behörigheter**” under felet tar bort dem åt dig.

### Varningsrutor {#warnings}

Konfigurationsskärmen varnar dig när Taggrollen inte kan fungera:

- **Behörighet saknas**: RaidProtect behöver behörigheten ”**Hantera roller**”. En ⚠️-varning visas också bredvid ”**Tagg-roll**” i fliken Verktyg i `/settings`.
- **Servertagg inte aktiverad**: din server har inte aktiverat funktionen [Servertagg](https://support.discord.com/hc/sv/articles/31444248479639-Servertagg), så Taggrollen har ingen effekt just nu.

När du har rättat till det klickar du på ”**Uppdatera**” för att kontrollera igen.

### När Taggrollen är pausad {#suspended}

Om RaidProtect inte längre kan ge taggens roll (behörigheten ”**Hantera roller**” har tagits bort, rollen ligger över RaidProtects eller har fått en moderationsbehörighet) pausas Taggrollen. Inställningen sparas, skärmen och dina loggar säger varför, och den återupptas av sig själv när problemet är löst. Om rollen har raderats väljer du en annan.

## <BotIcon name="TrendingUp" />Nivåer {#tiers}

Nivåerna belönar medlemmar som behåller serverns tagg: efter en bärtid som du väljer får de fler roller.

Ställ in dem med `/tagrole` (eller öppna Taggrollen i `/settings`) och öppna sedan raden ”**Nivåer**”.

- **Taggens roll**: den första nivån, som ges så fort medlemmen visar taggen.
- **Följande nivåer**: lägg till en roll i väljaren och välj sedan dess bärtid med ”**Ändra bärtiderna**”. `0` ger rollen så fort medlemmen visar taggen. Annars skriver du en tid med enheterna `m` (minuter), `h` (timmar), `d` (dagar), `w` (veckor), `mo` (månader) eller `y` (år), upp till 1 år (exempel: `1h`, `7d`, `1mo`). Ta bort en roll från väljaren för att ta bort dess nivå.
- **Nivåer som läggs ihop eller ersätts**: medlemmen behåller varje nivå hen har nått, eller bara den högsta. Taggens roll behålls i båda fallen.
- **Respit**: om medlemmen sätter tillbaka taggen innan tiden gått ut behåller hen sina roller och sin tid med taggen. Annars förlorar hen alla nivåroller och börjar om från noll. Möjliga val: ingen, 30 sekunder, 1, 5, 15 eller 30 minuter, 1 timme.
- **Meddelande om nivåer** <PremiumTag />: ett meddelande i den kanal du väljer som nämner medlemmen när hen når en ny nivå. Meddelandet kan anpassas med variabler som `{user.mention}`, `{role.mention}` eller `{duration}`.

| | Gratis | <PremiumTag /> |
|---|---|---|
| Nivåer, utöver taggens roll | 1 | 4 |
| Respit | Upp till 1 minut | Upp till 1 timme |
| Meddelande om nivåer | Nej | Ja |

Nivåer utöver gratisgränsen sparas om servern förlorar Premium, men de gäller inte längre förrän Premium är tillbaka: skärmen visar vilken nivå det gäller.

En borttagen nivå finns kvar hos de medlemmar som redan har den: ta bort rollen från Discord vid behov.

En medlem som redan har taggens roll när du aktiverar nivåerna får **30 dagars lånad tid**: hen räknas som att ha burit taggen i 30 dagar.

Skärmen varnar dig också när en nivåroll inte kan ges: rollen har **raderats** på Discord (ta bort den nivån), rollen **hanteras av en app** eller av serverns boost, rollen ligger **över RaidProtects roll**, eller behörigheten ”**Hantera roller**” saknas.

### Medlemmens tid med taggen {#seniority}

Tiden räknas från det ögonblick då RaidProtect ser medlemmen med taggen. En medlem som lämnar servern förlorar den.

Knappen ”**Medlemmens anciennitet**” ställer in tiden för hand: välj medlemmen och hur länge hen har visat taggen (`0` får tiden att börja om från nu). Hen får de nivåer som tiden räcker till och förlorar de andra. Medlemmen måste visa serverns tagg.

## Vanliga frågor {#faq}

### Hur ger jag en roll till medlemmar som bär min Discord-servers tagg?

Kör `/tagrole` och välj sedan en befintlig roll eller klicka på ”**Skapa en åt mig**”. RaidProtect ger sedan rollen till varje medlem som visar serverns tagg och tar bort den från dem som tar bort den.

### Vad händer om en medlem tar bort taggen?

Hen förlorar rollen. Med respit behåller hen sina roller och sin tid om hen sätter tillbaka taggen innan tiden gått ut. Annars börjar hen om från noll.

### Är Taggrollen gratis?

Ja, med 1 nivå utöver taggens roll och upp till 1 minuts respit. [Premium](/premium) ger 4 nivåer och 1 timme, och lägger till meddelande om nivåer i en kanal.

### Varför har en medlem med taggen inte rollen än?

Vi upptäcker taggen vid nästa uppdatering av medlemmens profil. Så länge medlemmen inte ändrar något (smeknamn, avatar, roller, tagg …) tilldelas inte rollen. Supporten kan starta en fullständig synkronisering vid behov.

### Varför nekas min roll?

Taggrollen kan inte vara en roll som RaidProtect redan använder, en roll som hanteras av en app, en roll som ligger över RaidProtect eller över dig, och inte heller en roll med känsliga behörigheter. Under felet tar knappen ”**Ta bort dessa behörigheter**” bort dem från rollen åt dig: du behöver behörigheten **Hantera roller** och en roll som ligger högre än den här, och du kan inte ta bort en behörighet som du själv inte har. RaidProtect måste också kunna ändra rollen.

### Hur fungerar Taggrollens nivåer?

Taggens roll är den första nivån. Varje följande roll ges efter en tid med taggen som du väljer, upp till 1 år. Om en medlem tar bort taggen och sätter tillbaka den innan respiten gått ut behåller hen sina roller och sin tid med taggen; annars börjar hen om från noll. Gratisservrar har 1 nivå utöver taggens roll och högst 1 minuts respit, Premium-servrar 4 nivåer och 1 timme. Se [Nivåer](#tiers).

### Vem kan konfigurera Taggrollen?

Administratörer från `/settings`, och medlemmar som har behörigheten ”Hantera roller” med kommandot `/tagrole`.
