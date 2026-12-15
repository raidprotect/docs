---
title: Tagrolle
description: "RaidProtects Tagrolle giver automatisk en rolle til de medlemmer, der viser din Discord-servers tag, og belønner deres engagement."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

<TagRoleConceptMockup />

Tagrolle giver automatisk en rolle til de medlemmer, der tilføjer [din servers tag](https://support.discord.com/hc/da/articles/31444248479639) til deres Discord-profil. Når du giver disse medlemmer en rolle, anerkender du deres engagement og opfordrer dem til aktivt at repræsentere din server. Det er en enkel, men effektiv måde at styrke fællesskabsfølelsen på og samtidig belønne de mest trofaste ambassadører i dit community.

## ❓ Sådan fungerer Tagrolle {#working}

Det er enkelt. Så snart et medlem tilføjer serverens tag til sin Discord-profil, giver RaidProtect automatisk en bestemt rolle.
Hvis medlemmet fjerner tagget, fjernes rollen igen.

Vi registrerer ændringen ved medlemmets næste profilopdatering (kaldenavn, avatar, banner, roller, tag osv.).

:::info
Hvis Tagget ikke er aktiveret, eller din server endnu ikke har funktionen, har Tagrolle ingen effekt.
:::

## 🎖️ Opsætning af Tagrolle {#config}

Opsætningen tager et par klik:
1. Brug [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Værktøjer**«.
3. Klik på »**Indstil**« ud for »**Tagrolle**«.
4. Vælg en eksisterende rolle i vælgeren, eller klik på »**Opret en til mig**«: vi opretter en rolle `Tag` uden nogen tilladelser.
5. Du kan til enhver tid deaktivere Tagrolle ved at klikke på knappen »**Nulstil**«.

Hver ændring af opsætningen af Tagrolle noteres i dine serverlogs.

<Settings start="tagrole" />

:::tip
Dine medlemmer får rollen ved deres næste profilændring (kaldenavn, avatar, banner, roller, tag osv.).
:::

### Kommandoen /tagrole {#command}

Brug kommandoen: ```/tagrole```

Den åbner direkte opsætningsskærmen for Tagrolle uden om `/settings`. Den er forbeholdt medlemmer, der har tilladelsen »**Administrer roller**«.

### Afviste roller {#refused-roles}

Tagrolle gives automatisk til ethvert medlem, så vi afviser de roller, der kan give problemer.

- **En rolle, som RaidProtect allerede bruger**: jail-rolle, mute-rolle, captchaens verificeringsrolle eller automatisk rolle.
- **En administreret rolle**, der hører til en app eller serverboostet: Discord forbyder at give den manuelt. Opret en almindelig rolle i stedet.
- **En rolle, der ligger over RaidProtects rolle**: træk RaidProtects rolle op over den i **Serverindstillinger > Roller**.
- **En rolle, der ligger over din højeste rolle** (undtagen for serverens ejer).
- **En rolle med følsomme tilladelser**: Administrator, Bandlys, Smid ud, Administrer server, kanaler, beskeder, roller, webhooks, udtryk, begivenheder eller tråde.

### Advarselsbokse {#warnings}

Opsætningsskærmen advarer dig, når Tagrolle ikke kan fungere:

- **Manglende tilladelse**: RaidProtect har brug for tilladelsen »**Administrer roller**«. En ⚠️-advarsel vises også ud for »**Tagrolle**« i fanen Værktøjer i `/settings`.
- **Servertag ikke aktiveret**: din server har ikke aktiveret funktionen [Servertag](https://support.discord.com/hc/da/articles/31444248479639), så Tagrolle har ingen effekt for øjeblikket.

Klik på »**Opdatér**« for at tjekke igen efter rettelsen.

## Ofte stillede spørgsmål {#faq}

### Hvorfor har et medlem med tagget ikke rollen endnu?

Vi registrerer tagget ved medlemmets næste profilopdatering. Så længe medlemmet ikke ændrer noget (kaldenavn, avatar, roller, tag osv.), bliver rollen ikke givet. Support kan om nødvendigt starte en fuld synkronisering.

### Hvorfor bliver min rolle afvist?

Tagrolle kan ikke være en rolle, som RaidProtect allerede bruger, en rolle administreret af en app, en rolle over RaidProtect eller over dig eller en rolle med følsomme tilladelser. Under fejlen fjerner knappen »**Fjern disse tilladelser**« dem fra rollen i stedet for dig: det kræver tilladelsen **Administrer roller** og en rolle, der ligger højere end denne, og du kan ikke fjerne en tilladelse, som du ikke selv har. RaidProtect skal også kunne redigere denne rolle.

### Hvem kan indstille Tagrolle?

Administratorer fra `/settings` og medlemmer, der har tilladelsen »Administrer roller«, med kommandoen `/tagrole`.
