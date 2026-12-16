---
title: Servermerke-rolle
description: "Servermerke-rollen i RaidProtect gir automatisk en rolle til medlemmer som viser merket til Discord-serveren din, og belønner engasjementet deres."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

<TagRoleConceptMockup />

Servermerke-rollen gir automatisk en rolle til medlemmer som legger til [serverens merke](https://support.discord.com/hc/no/articles/31444248479639) i Discord-profilen sin. Ved å gi en rolle til disse medlemmene verdsetter du engasjementet deres og oppmuntrer dem til å representere serveren din aktivt. Det er en enkel, men effektiv måte å styrke den felles identiteten på, samtidig som du belønner de mest trofaste ambassadørene i fellesskapet ditt.

## ❓ Slik fungerer Servermerke-rollen {#working}

Det er enkelt. Så snart et medlem legger til servermerket i Discord-profilen sin, gir RaidProtect automatisk medlemmet en bestemt rolle.
Hvis medlemmet fjerner merket, fjernes rollen.

Vi oppdager endringen ved neste oppdatering av medlemmets profil (kallenavn, avatar, banner, roller, merke …).

:::info
Hvis Merket ikke er slått på, eller serveren din ikke har funksjonen ennå, har Servermerke-rollen ingen effekt.
:::

## 🎖️ Oppsett av Servermerke-rollen {#config}

Oppsettet tar bare noen få klikk:
1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Verktøy**».
3. Klikk på «**Konfigurer**» ved siden av «**Servermerke-rolle**».
4. Velg en eksisterende rolle i velgeren, eller klikk på «**Opprett en for meg**»: vi oppretter en rolle `Tag` uten noen tillatelser.
5. Du kan når som helst slå av Servermerke-rollen ved å klikke på knappen «**Tilbakestill**».

Hver endring i oppsettet av Servermerke-rollen registreres i serverloggene dine.

<Settings start="tagrole" />

:::tip
Medlemmene dine får rollen neste gang de endrer profilen sin (kallenavn, avatar, banner, roller, merke …).
:::

### Kommandoen /tagrole {#command}

Bruk kommandoen: ```/tagrole```

Den åpner oppsettskjermen for Servermerke-rollen direkte, uten å gå via `/settings`. Den er forbeholdt medlemmer som har tillatelsen «**Administrer roller**».

### Avviste roller {#refused-roles}

Servermerke-rollen gis automatisk til hvilket som helst medlem: vi avviser derfor roller som kan skape problemer.

- **En rolle som RaidProtect allerede bruker**: jail-rollen, mute-rollen, verifiseringsrollen til captcha eller autorollen.
- **En administrert rolle** som hører til en app eller til serverboost: Discord forbyr å gi den manuelt. Opprett en vanlig rolle i stedet.
- **En rolle plassert over rollen til RaidProtect**: dra rollen til RaidProtect over den i **Serverinnstillinger > Roller**.
- **En rolle plassert over din høyeste rolle** (unntatt for serverens eier).
- **En rolle med sensitive tillatelser**: Administrator, Utesteng, Kast ut, Administrer server, kanaler, meldinger, roller, webhooks, uttrykk, arrangementer eller tråder.

### Varselbokser {#warnings}

Oppsettskjermen varsler deg når Servermerke-rollen ikke kan fungere:

- **Manglende tillatelse**: RaidProtect trenger tillatelsen «**Administrer roller**». Et ⚠️-varsel vises også ved siden av «**Servermerke-rolle**» i fanen Verktøy i `/settings`.
- **Servermerke ikke slått på**: serveren din har ikke slått på funksjonen [Servermerke](https://support.discord.com/hc/no/articles/31444248479639), så Servermerke-rollen har ingen effekt foreløpig.

Når du har rettet det, klikk på «**Oppdater**» for å sjekke på nytt.

## 🪜 Trinn {#tiers}

Trinnene belønner medlemmer som beholder serverens merke: etter en bæretid du velger, får de flere roller.

For å stille dem inn, kjør `/tagrole` (eller åpne Servermerke-rollen i `/settings`) og åpne linjen «**Trinn**».

- **Merkerolle**: det første trinnet, gitt så snart medlemmet viser merket.
- **Neste trinn**: legg til en rolle i velgeren, og velg deretter bæretiden (`0`, `1h`, `7d`, `1mo` …, opptil 1 år). Fjern en rolle fra velgeren for å slette trinnet.
- **Trinn som legges oppå hverandre eller erstatter hverandre**: medlemmet beholder hvert trinn det har nådd, eller bare det høyeste. Merkerollen beholdes i begge tilfeller.
- **Utsettelse**: hvis medlemmet setter merket på igjen før denne fristen er over, beholder det rollene og ansienniteten sin. Ellers mister det alle trinnrollene og begynner på nytt.
- <span className="badge-premium">Premium</span> **Kunngjøring av trinn**: en melding i kanalen du velger, som nevner medlemmet når det passerer et trinn. Meldingen kan tilpasses med variabler som `{user.mention}`, `{role.mention}` eller `{duration}`.

| | Gratis | Premium |
|---|---|---|
| Trinn, i tillegg til merkerollen | 1 | 4 |
| Utsettelse | Opptil 1 minutt | Opptil 1 time |
| Kunngjøring av trinn | ❌ | ✅ |

Trinn utover gratisgrensen beholdes hvis serveren mister Premium, men de gjelder ikke lenger før Premium er tilbake.

### Medlemmets ansiennitet {#seniority}

Ansienniteten regnes fra øyeblikket RaidProtect ser medlemmet med merket. Et medlem som forlater serveren, mister den.

Knappen «**Medlemmets ansiennitet**» stiller inn ansienniteten for hånd: velg medlemmet og hvor lenge det har vist merket (`0` får det til å begynne på nytt fra nå). Medlemmet får trinnene denne ansienniteten gir, og mister de andre. Medlemmet må vise serverens merke.

:::info
Hvis RaidProtect ikke lenger kan styre merkerollen (tillatelsen «**Administrer roller**» fjernet, rollen plassert over RaidProtects eller slettet), slås Servermerke-rollen av og loggene dine sier hvorfor. Et slettet trinn blir værende hos medlemmene som allerede har det: fjern rollen fra Discord om nødvendig.
:::

## Ofte stilte spørsmål {#faq}

### Hvorfor har ikke et medlem med merket rollen ennå?

Vi oppdager merket ved neste oppdatering av medlemmets profil. Så lenge medlemmet ikke endrer noe (kallenavn, avatar, roller, merke …), blir ikke rollen gitt. Støtteteamet kan starte en full synkronisering ved behov.

### Hvorfor blir rollen min avvist?

Servermerke-rollen kan ikke være en rolle som RaidProtect allerede bruker, en rolle som administreres av en app, en rolle plassert over RaidProtect eller over deg, eller en rolle med sensitive tillatelser. Under feilmeldingen fjerner knappen «**Fjern disse tillatelsene**» dem fra rollen for deg: det krever tillatelsen **Administrer roller** og en rolle over denne, og du kan ikke fjerne en tillatelse du ikke selv har. RaidProtect må også kunne endre denne rollen.

### Hvem kan sette opp Servermerke-rollen?

Administratorer fra `/settings`, og medlemmer som har tillatelsen «Administrer roller» med kommandoen `/tagrole`.
