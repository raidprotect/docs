---
title: Serverlogger
description: "RaidProtect-loggene følger alt som skjer på Discord-serveren din: kanaler, roller, medlemmer, meldinger, tale, emojier og reaksjoner, med utføreren av hver handling."
---

**Serverloggene** holder oversikt over det som skjer på serveren din: hvem som opprettet en kanal, endret en rolle, slettet en melding eller koblet et medlem fra en talekanal. Hver logg begynner med utføreren («@mod opprettet kanalen #generelt.») og viser før og etter en endring.

## ⚙️ Sett opp loggene {#config}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Moderering**».
3. Klikk på «**Konfigurer**» ved siden av «**Serverlogger**».
4. Velg en kanal for hver familie. [Loggformatet](#format) velger du øverst på samme skjerm.

Åpne en familie for å velge typene, med to lister:

- **Typer som sendes**: fjern avkrysningen for en type for ikke å sende den noe sted lenger.
- **Typer i en annen kanal**: gi en type sin egen kanal. En type uten egen kanal følger kanalen til familien sin.

**Grenser:** 3 forskjellige loggkanaler i gratisversjonen, 15 med [Premium](/no/premium). Uten Premium er det bare de 3 første kanalene som mottar logger: de andre settes på pause, og innstillingene deres beholdes.

RaidProtects egne logger (kanalene «**Generelt**», «**Moderasjon**» og «**Captcha**») settes opp separat, i fanen «**Verktøy**» > «**RaidProtect-logger**»: se [modereringsloggene](./moderation.mdx#logs).

## 📚 Loggfamilier {#families}

| Familie | Det som registreres |
| --- | --- |
| **Teknisk (server, kanaler og roller)** | Endringer på serveren. Kategorier, kanaler, talekanaler og tråder som opprettes, endres, slettes, blir med i, forlates eller får et medlem fjernet, tillatelser inkludert, og ny rekkefølge på kanalene (med kanalene som er flyttet, maks 15). Roller (og ny rekkefølge) og webhooks. Boter som legges til eller fjernes med rollen sin, integrasjoner, Discords AutoMod-regler (med ord og uttrykk som legges til eller fjernes) og planlagte arrangementer. Medlemmer som er interessert i et arrangement, er forbeholdt [Premium](/no/premium). |
| **Medlemmer** | Ankomster (med kontoens alder) og avganger (med ankomstdato og roller), invitasjoner som opprettes eller slettes, regler som godtas, roller som legges til eller fjernes, kallenavn, avatarer, inaktive medlemmer som fjernes og boosts. |
| **Meldinger** | Slettede meldinger, med hvem som slettet dem, redigerte meldinger, masseslettinger, meldinger som festes eller løsnes. |
| **Tale** <span className="badge-premium">Premium</span> | Ankomster, avganger med øktens varighet, kanalbytter, mikrofon, lyd, kamera og skjermdeling. Handlinger fra staben (dempe, døve, flytte, koble fra) logges separat, med utføreren. Stages som startes, endres eller avsluttes, og medlemmer som får ordet eller rekker opp hånden. |
| **Emojier og reaksjoner** | Emojier, klistremerker og lyder i Soundboard som opprettes, endres eller slettes. Bildet av emojien vises ved siden av loggen når den opprettes eller endres. Reaksjoner som legges til eller fjernes er forbeholdt [Premium](/no/premium) og er ikke avkrysset som standard. |

En redigert melding viser før og etter. For en lang melding vises bare linjene som er endret.

Medlemmer som omtales i en logg, vises med navnet sitt, selv om de ikke ser loggkanalen eller nettopp har forlatt serveren. De blir aldri varslet. Invitasjoner vises som kode, ikke som klikkbar lenke.

Når utføreren av en handling har oppgitt en **årsak** (synlig i Discords revisjonslogg), vises den i loggen. Logger knyttet til en rolle har en knapp «**Rolle**» som åpner kortet [`/roleinfo`](./utilities.mdx#roleinfo), logger knyttet til en kanal eller en tråd har en knapp «**Kanal**» til [`/channel info`](./utilities.mdx#channel-info), og logger knyttet til en emoji har en knapp «**Emoji**» til [`/emojis info`](./utilities.mdx#emojis-info).

Meldinger som RaidProtect selv sletter (antispam, HoneyPot, anti-svindel, `/clear`) blir værende i loggene til modulen det gjelder, uten duplikater. Når RaidProtect sletter en melding uten sanksjon, for eksempel under [HoneyPots ventetid før sanksjon](./honeypot.md#grace), avsluttes loggen for den slettede meldingen med årsaken: `Honeypot (frist før sanksjonen)`.

## 🎨 Loggformat {#format}

Velg formatet i «**Loggformat**», øverst på skjermen for serverloggene.

| Format | Visning |
| --- | --- |
| **Standard** | Klokkeslett, ikon, omtaler med navn, deretter detaljene. |
| **Innramming** | En farget boks per logg, med tittel og detaljer. |
| **Kompakt** <span className="badge-premium">Premium</span> | Én linje per logg: klokkeslett, ikon og omtaler. |

En server som mister Premium, går tilbake til formatet Standard. Valget beholdes til serveren får det tilbake.

## 🔘 Loggknapper {#buttons}

Avhengig av loggtypen følger det med knapper: «**Se kanalen**», «**Se meldingen**», «**Se arrangementet**», «**Se emojien**» (lenker) og «**Medlemsinfo**». «**Medlemsinfo**» åpner medlemmets modereringskort ([`/modview`](./moderation.mdx)) i et vindu som gjengir tekstene; avkrysningsboksen «**Send meg det fullstendige kortet, med handlinger**» nederst i vinduet sender hele kortet til chatten, med knappene. Du må ha tilgang til kommandoen `/modview`.

## 💾 Meldinger i minnet {#cache}

For å finne innholdet i en slettet melding lagrer RaidProtect nylige meldinger i minnet: **30 minutter** i gratisversjonen, **24 timer** med [Premium](/no/premium). Etter det viser loggen at innholdet ikke ble lagret. Samme tidsrom gjelder for [`/snipe`](./moderation.mdx#snipe), snipe-delen av `/modview` og avkrysningsboksen «**Meldinger på serveren**» i [rapporter](./reports.md).

Med Premium kopieres også vedleggene til slettede meldinger inn i loggen (10 MB per fil, 100 MB per server, de eldste erstattes først).
