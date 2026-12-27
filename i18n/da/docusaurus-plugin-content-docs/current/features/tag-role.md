---
title: "Tagrolle på Discord: beløn dem, der bærer dit tag"
heading: "Tagrolle: beløn dem, der bærer dit tag"
sidebar_label: Tagrolle
description: "Giv automatisk en rolle til medlemmer, der bærer din Discord-servers tag, og flere roller til dem, der beholder det længe."
keywords: ["servertag", "clan tag", "tagrolle", "bære tagget", "belønning"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

Et medlem, der viser [din servers tag](https://support.discord.com/hc/da/articles/31444248479639) på sin Discord-profil, repræsenterer dit fællesskab. RaidProtects **Tagrolle** giver vedkommende automatisk en rolle til gengæld. På den måde takker du dine mest trofaste medlemmer og [opmuntrer andre til at gøre det samme](https://dfr.gg/blog/2025/05/09/revolution-boosts-tags-serveur-publics#tags).

<TagRoleConceptMockup />

<InBrief>

- <BotIcon name="TagWhite" />**Hvad den bruges til:** at give en rolle til medlemmer, der bærer servertagget, og fjerne den fra dem, der tager det af.
- <BotIcon name="Settings" />**Hvor du indstiller den:** `/tagrole` eller <SettingsPath to={['Værktøjer', 'Tagrolle']} />

</InBrief>

## <BotIcon name="TagWhite" />Hvordan fungerer Tagrolle? {#working}

Når et medlem tilføjer servertagget til sin Discord-profil, giver RaidProtect vedkommende den rolle, du har valgt. Hvis medlemmet fjerner tagget, bliver rollen fjernet.

Vi ser ændringen ved medlemmets næste profilopdatering: kaldenavn, avatar, banner, roller, tag osv. Et medlem, der allerede bar tagget, før du indstillede det, får derfor rollen ved sin næste profilændring.

Tagrolle har ingen effekt, hvis din server endnu ikke har Discords Tag-funktion, eller hvis den ikke er aktiveret.

## <BotIcon name="Settings" />Indstil Tagrolle {#config}

1. Brug [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Værktøjer**«.
3. Klik på »**Indstil**« ud for »**Tagrolle**«.
4. Vælg en eksisterende rolle i vælgeren, eller klik på »**Opret en til mig**«: vi opretter en rolle `Tag` uden nogen tilladelser.

For at slå Tagrolle fra skal du klikke på »**Nulstil**«. Hver ændring af indstillingerne bliver skrevet i dine serverlogs.

<Settings start="tagrole" />

### Kommandoen /tagrole {#command}

<Command name="/tagrole" />

Den åbner direkte indstillingsskærmen for Tagrolle uden at gå via `/settings`.

### Afviste roller {#refused-roles}

Tagrolle gives automatisk til ethvert medlem, så vi afviser de roller, der kan give problemer.

- **En rolle, som RaidProtect allerede bruger**: jail-rolle, mute-rolle, captchaens verificeringsrolle eller automatisk rolle.
- **En administreret rolle**, der hører til en app eller serverboostet: Discord forbyder at give den manuelt. Opret en almindelig rolle i stedet.
- **En rolle, der ligger over RaidProtects rolle**: træk RaidProtects rolle op over den i **Serverindstillinger > Roller**.
- **En rolle, der ligger over din højeste rolle** (undtagen for serverens ejer).
- **En rolle med [følsomme tilladelser](/learn/discord-permissions)**: Administrator, Bandlys, Smid ud, Administrer server, kanaler, beskeder, roller, webhooks, udtryk, begivenheder eller tråde. Knappen »**Fjern disse tilladelser**« under fejlen fjerner dem for dig.

### Advarselsbokse {#warnings}

Opsætningsskærmen advarer dig, når Tagrolle ikke kan fungere:

- **Manglende tilladelse**: RaidProtect har brug for tilladelsen »**Administrer roller**«. En ⚠️-advarsel vises også ud for »**Tagrolle**« i fanen Værktøjer i `/settings`.
- **Servertag ikke aktiveret**: din server har ikke aktiveret funktionen [Servertag](https://support.discord.com/hc/da/articles/31444248479639), så Tagrolle har ingen effekt for øjeblikket.

Klik på »**Opdatér**« for at tjekke igen efter rettelsen.

### Når Tagrolle er sat på pause {#suspended}

Hvis RaidProtect ikke længere kan give tagrollen (tilladelsen »**Administrer roller**« er fjernet, rollen ligger over dens egen, eller rollen har fået en modereringstilladelse), bliver Tagrolle sat på pause. Indstillingen bevares, skærmen og dine logs fortæller hvorfor, og den genoptages af sig selv, når problemet er rettet. Hvis rollen er slettet, skal du vælge en anden.

## <BotIcon name="TrendingUp" />Trin {#tiers}

Trinene belønner medlemmer, der beholder servertagget: efter en bæretid, du selv vælger, får de flere roller.

For at indstille dem skal du bruge `/tagrole` (eller åbne Tagrolle i `/settings`) og derefter åbne linjen »**Trin**«.

- **Tagrolle**: det første trin, givet så snart medlemmet viser tagget.
- **Næste trin**: tilføj en rolle i vælgeren, og vælg derefter dens bæretid med »**Rediger bæretider**«. `0` giver rollen, så snart medlemmet viser tagget. Ellers skriver du en varighed med enhederne `m` (minutter), `h` (timer), `d` (dage), `w` (uger), `mo` (måneder) eller `y` (år), op til 1 år (eksempler: `1h`, `7d`, `1mo`). Fjern en rolle fra vælgeren for at slette dens trin.
- **Trin lægges sammen eller erstattes**: medlemmet beholder hvert trin, det har nået, eller kun det højeste. Tagrollen bevares i begge tilfælde.
- **Udsættelsesfrist**: hvis medlemmet sætter tagget på igen, før fristen udløber, beholder det sine roller og sin anciennitet. Ellers mister det alle trinroller og starter forfra. Mulige valg: ingen, 30 sekunder, 1, 5, 15 eller 30 minutter, 1 time.
- **Annoncering af trin** <PremiumTag />: en besked i den kanal, du vælger, som omtaler medlemmet, når det når et nyt trin. Beskeden kan tilpasses med variabler som `{user.mention}`, `{role.mention}` eller `{duration}`.

| | Gratis | <PremiumTag /> |
|---|---|---|
| Trin ud over tagrollen | 1 | 4 |
| Udsættelsesfrist | Op til 1 minut | Op til 1 time |
| Annoncering af trin | Nej | Ja |

Trin ud over den gratis grænse bevares, hvis serveren mister Premium, men de gælder ikke længere, før den får det igen: skærmen viser, hvilket trin det drejer sig om.

Et slettet trin bliver på de medlemmer, der allerede har det: fjern rollen fra Discord, hvis det er nødvendigt.

Et medlem, der allerede har tagrollen, når du aktiverer trinene, får **30 dages lånt anciennitet**: vedkommende regnes for at have båret tagget i 30 dage.

Skærmen advarer dig også, når en trinrolle ikke kan gives: rollen er **slettet** på Discord (slet dette trin), rollen **administreres af en app** eller af serverboostet, rollen ligger **over RaidProtects rolle**, eller tilladelsen »**Administrer roller**« mangler.

### Medlemmets anciennitet {#seniority}

Ancienniteten regnes fra det øjeblik, RaidProtect ser medlemmet med tagget. Et medlem, der forlader serveren, mister den.

Knappen »**Medlems anciennitet**« indstiller anciennitet manuelt: vælg medlemmet og hvor længe vedkommende har vist tagget (`0` får anciennitet til at starte forfra fra nu). Medlemmet får de trin, som anciennitet opnår, og mister de andre. Medlemmet skal vise servertagget.

## Ofte stillede spørgsmål {#faq}

### Hvordan giver jeg en rolle til medlemmer, der bærer min Discord-servers tag?

Skriv `/tagrole`, og vælg derefter en eksisterende rolle, eller klik på »**Opret en til mig**«. RaidProtect giver derefter denne rolle til hvert medlem, der viser servertagget, og fjerner den fra dem, der tager det af.

### Hvad sker der, hvis et medlem fjerner tagget?

Medlemmet mister rollen. Med en udsættelsesfrist beholder det sine roller og sin anciennitet, hvis det sætter tagget på igen, før fristen udløber. Ellers starter det forfra.

### Er Tagrolle gratis?

Ja, med 1 trin ud over tagrollen og op til 1 minuts udsættelsesfrist. [Premium](/premium) giver 4 trin og 1 time og tilføjer annoncering af trin i en kanal.

### Hvorfor har et medlem med tagget ikke rollen endnu?

Vi registrerer tagget ved medlemmets næste profilopdatering. Så længe medlemmet ikke ændrer noget (kaldenavn, avatar, roller, tag osv.), bliver rollen ikke givet. Support kan om nødvendigt starte en fuld synkronisering.

### Hvorfor bliver min rolle afvist?

Tagrolle kan ikke være en rolle, som RaidProtect allerede bruger, en rolle, der administreres af en app, en rolle, der ligger over RaidProtect eller over dig, eller en rolle med følsomme tilladelser. Under fejlen fjerner knappen »**Fjern disse tilladelser**« dem fra rollen for dig: du skal have tilladelsen »**Administrer roller**« og en rolle, der ligger højere end denne, og du kan ikke fjerne en tilladelse, som du ikke selv har. RaidProtect skal også kunne ændre denne rolle.

### Hvordan fungerer trinnene i Tagrolle?

Tagrollen er det første trin. Hver efterfølgende rolle gives efter en bæretid for tagget, som du vælger, op til 1 år. Hvis et medlem fjerner tagget og sætter det på igen, før udsættelsesfristen udløber, beholder det sine roller og sin anciennitet; ellers starter det forfra. Gratis servere har 1 trin ud over tagrollen og en udsættelsesfrist på højst 1 minut, Premium-servere 4 trin og 1 time. Se [Trin](#tiers).

### Hvem kan indstille Tagrolle?

Administratorer fra `/settings` og medlemmer, der har tilladelsen »Administrer roller«, med kommandoen `/tagrole`.
