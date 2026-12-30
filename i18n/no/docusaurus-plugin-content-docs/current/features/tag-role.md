---
title: "Servermerke-rolle på Discord: belønn de som bruker merket"
heading: "Servermerke-rolle: belønn dem som bruker merket ditt"
sidebar_label: Servermerke-rolle
description: "Gi automatisk en rolle til medlemmer som bruker Discord-serverens merke, og flere roller til de som beholder det lenge."
keywords: ["servermerke", "servertag", "clan tag", "merkerolle", "bruke merket", "belønning"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

Et medlem som viser [serverens merke](https://support.discord.com/hc/no/articles/31444248479639) på Discord-profilen sin, representerer fellesskapet ditt. **Servermerke-rollen** i RaidProtect gir medlemmet automatisk en rolle til gjengjeld. Slik takker du de mest trofaste medlemmene dine og [oppfordrer andre til å gjøre det samme](https://dfr.gg/blog/2025/05/09/revolution-boosts-tags-serveur-publics#tags).

<TagRoleConceptMockup />

<InBrief>

- <BotIcon name="TagWhite" />**Hva den brukes til:** gi en rolle til medlemmer som viser serverens merke, og fjerne den fra de som tar det bort.
- <BotIcon name="Settings" />**Hvor du stiller den inn:** `/tagrole`, eller <SettingsPath to={['Verktøy', 'Servermerke-rolle']} />

</InBrief>

## <BotIcon name="TagWhite" />Hvordan fungerer Servermerke-rollen? {#working}

Når et medlem legger serverens merke til Discord-profilen sin, gir RaidProtect medlemmet rollen du har valgt. Hvis medlemmet tar bort merket, fjernes rollen.

Vi ser endringen ved neste oppdatering av medlemmets profil: kallenavn, avatar, banner, roller, merke … Et medlem som allerede viste merket før du stilte det inn, får derfor rollen ved neste endring i profilen.

Servermerke-rollen har ingen effekt hvis serveren din ikke har funksjonen Servermerke fra Discord ennå, eller hvis den ikke er slått på.

## <BotIcon name="Settings" />Konfigurere Servermerke-rollen {#config}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Verktøy**».
3. Klikk på «**Konfigurer**» ved siden av «**Servermerke-rolle**».
4. Velg en eksisterende rolle i velgeren, eller klikk på «**Opprett en for meg**»: vi oppretter en rolle `Tag` uten noen tillatelser.

Klikk på «**Tilbakestill**» for å deaktivere Servermerke-rollen. Hver endring i konfigurasjonen føres inn i serverloggene dine.

<Settings start="tagrole" />

### Kommandoen /tagrole {#command}

<Command name="/tagrole" />

Den åpner konfigurasjonsskjermen for Servermerke-rollen direkte, uten å gå via `/settings`.

### Avviste roller {#refused-roles}

Servermerke-rollen gis automatisk til hvilket som helst medlem: vi avviser derfor roller som kan skape problemer.

- **En rolle som RaidProtect allerede bruker**: jail-rollen, mute-rollen, verifiseringsrollen til captcha eller autorollen.
- **En administrert rolle** som hører til en app eller til serverboost: Discord forbyr å gi den manuelt. Opprett en vanlig rolle i stedet.
- **En rolle plassert over rollen til RaidProtect**: dra rollen til RaidProtect over den i **Serverinnstillinger > Roller**.
- **En rolle plassert over din høyeste rolle** (unntatt for serverens eier).
- **En rolle med [sensitive tillatelser](/learn/discord-permissions)**: Administrator, Utesteng, Kast ut, Administrer server, kanaler, meldinger, roller, webhooks, uttrykk, arrangementer eller tråder. Knappen «**Fjern disse tillatelsene**» under feilen fjerner dem for deg.

### Varselbokser {#warnings}

Oppsettskjermen varsler deg når Servermerke-rollen ikke kan fungere:

- **Manglende tillatelse**: RaidProtect trenger tillatelsen «**Administrer roller**». Et ⚠️-varsel vises også ved siden av «**Servermerke-rolle**» i fanen Verktøy i `/settings`.
- **Servermerke ikke slått på**: serveren din har ikke slått på funksjonen [Servermerke](https://support.discord.com/hc/no/articles/31444248479639), så Servermerke-rollen har ingen effekt foreløpig.

Når du har rettet det, klikk på «**Oppdater**» for å sjekke på nytt.

### Når Servermerke-rollen er suspendert {#suspended}

Hvis RaidProtect ikke lenger kan gi merkerollen (tillatelsen «**Administrer roller**» er fjernet, rollen er plassert over RaidProtects rolle eller har fått en modereringstillatelse), blir Servermerke-rollen suspendert. Innstillingen beholdes, skjermen og loggene dine sier hvorfor, og den starter igjen av seg selv når problemet er rettet. Hvis rollen er slettet, velg en annen.

## <BotIcon name="TrendingUp" />Trinn {#tiers}

Trinnene belønner medlemmer som beholder serverens merke: etter en visningstid du bestemmer, får de flere roller.

For å stille dem inn, kjør `/tagrole` (eller åpne Servermerke-rollen i `/settings`) og åpne linjen «**Trinn**».

- **Merkerolle**: det første trinnet, gitt så snart medlemmet viser merket.
- **Neste trinn**: legg til en rolle i velgeren, og velg deretter visningstiden med «**Endre visningstider**». `0` gir rollen så snart medlemmet viser merket. Ellers skriver du en varighet med enhetene `m` (minutter), `h` (timer), `d` (dager), `w` (uker), `mo` (måneder) eller `y` (år), opptil 1 år (eksempler: `1h`, `7d`, `1mo`). Fjern en rolle fra velgeren for å slette trinnet.
- **Kumulative eller erstattede trinn**: medlemmet beholder hvert trinn som er nådd, eller bare det høyeste. Merkerollen beholdes i begge tilfeller.
- **Utsettelse**: hvis medlemmet setter merket på igjen før denne tiden er over, beholder det rollene og ansienniteten sin. Ellers mister det alle trinnrollene og begynner på nytt. Mulige valg: ingen, 30 sekunder, 1, 5, 15 eller 30 minutter, 1 time.
- **Kunngjøring av trinn** <PremiumTag />: en melding i kanalen du velger, som omtaler medlemmet når det når et nytt trinn. Meldingen kan tilpasses med variabler som `{user.mention}`, `{role.mention}` eller `{duration}`.

| | Gratis | <PremiumTag /> |
|---|---|---|
| Trinn, i tillegg til merkerollen | 1 | 4 |
| Utsettelse | Opptil 1 minutt | Opptil 1 time |
| Kunngjøring av trinn | Nei | Ja |

Trinn utover den gratis grensen beholdes hvis serveren mister Premium, men de brukes ikke før den kommer tilbake: skjermen viser hvilket trinn det gjelder.

Et slettet trinn blir stående på medlemmene som allerede har det: fjern rollen fra Discord om nødvendig.

Et medlem som allerede har merkerollen når du slår på trinnene, får **30 dagers lånt ansiennitet**: medlemmet regnes som å ha vist merket i 30 dager.

Skjermen varsler deg også når en trinnrolle ikke kan gis: rolle **slettet** på Discord (slett dette trinnet), rolle **administrert av en app** eller av serverboost, rolle **over RaidProtects rolle**, eller manglende tillatelse «**Administrer roller**».

### Medlemmets ansiennitet {#seniority}

Ansienniteten regnes fra øyeblikket RaidProtect ser medlemmet med merket. Et medlem som forlater serveren, mister den.

Knappen «**Medlemmets ansiennitet**» setter ansienniteten for hånd: velg medlemmet og hvor lenge det har vist merket (`0` får det til å begynne på nytt fra nå). Medlemmet får trinnene denne ansienniteten rekker, og mister de andre. Medlemmet må vise serverens merke.

## Ofte stilte spørsmål {#faq}

### Hvordan gi en rolle til medlemmer som bruker merket til Discord-serveren min?

Bruk `/tagrole`, og velg deretter en eksisterende rolle eller klikk på «**Opprett en for meg**». RaidProtect gir deretter denne rollen til hvert medlem som viser serverens merke, og fjerner den fra de som tar det bort.

### Hva skjer hvis et medlem fjerner merket?

Medlemmet mister rollen. Med en utsettelse beholder medlemmet rollene og ansienniteten sin hvis merket settes på igjen før tiden er over. Ellers begynner det på nytt.

### Er Servermerke-rollen gratis?

Ja, med 1 trinn i tillegg til merkerollen og opptil 1 minutt utsettelse. [Premium](/premium) gir 4 trinn og 1 time, og legger til kunngjøring av trinn i en kanal.

### Hvorfor har ikke et medlem med merket rollen ennå?

Vi oppdager merket ved neste oppdatering av medlemmets profil. Så lenge medlemmet ikke endrer noe (kallenavn, avatar, roller, merke …), blir ikke rollen gitt. Støtteteamet kan starte en full synkronisering ved behov.

### Hvorfor blir rollen min avvist?

Servermerke-rollen kan ikke være en rolle som RaidProtect allerede bruker, en rolle administrert av en app, en rolle plassert over RaidProtect eller over deg, eller en rolle med sensitive tillatelser. Under feilen fjerner knappen «**Fjern disse tillatelsene**» dem fra rollen for deg: du trenger tillatelsen **Administrer roller** og en rolle som står høyere enn denne, og du kan ikke fjerne en tillatelse du ikke selv har. RaidProtect må også kunne endre denne rollen.

### Hvordan fungerer trinnene til Servermerke-rollen?

Merkerollen er det første trinnet. Hver neste rolle gis etter en bæretid for merket som du velger, opptil 1 år. Hvis et medlem fjerner merket og setter det på igjen før utsettelsen er over, beholder det rollene og ansienniteten sin, ellers begynner det på nytt. Gratisservere har 1 trinn i tillegg til merkerollen og høyst 1 minutts utsettelse, Premium-servere 4 trinn og 1 time. Se [Trinn](#tiers).

### Hvem kan sette opp Servermerke-rollen?

Administratorer fra `/settings`, og medlemmer som har tillatelsen «Administrer roller» med kommandoen `/tagrole`.
