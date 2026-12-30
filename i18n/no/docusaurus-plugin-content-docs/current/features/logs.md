---
title: "Discord-logger: følg med på alt som skjer"
heading: "Logger: se hvem som gjorde hva på serveren din"
sidebar_label: Serverlogger
description: "Se hvem som slettet en melding, opprettet en kanal eller endret en rolle på Discord-serveren din: RaidProtect-loggene noterer hver handling og hvem som gjorde den."
keywords: ["meldingshistorikk", "slettet melding", "redigert melding", "logg", "hvem slettet", "overvåke", "talekanal"]
---

import LogsMockup from '@site/src/components/DiscordMessage/mockups/logs';

En melding har forsvunnet, en kanal har skiftet navn, et medlem har mistet rollen sin: hvem gjorde det? **Serverloggene** i RaidProtect holder oversikt over det som skjer på Discord-serveren din: hvem som opprettet en kanal, endret en rolle, slettet en melding eller koblet et medlem fra en talekanal. Hver logg begynner med den som gjorde det («@modo opprettet kanalen #generelt.») og viser før og etter en endring.

<LogsMockup count={2} />

<InBrief>

- <BotIcon name="Logs" />**Hva den brukes til:** vite hvem som har gjort hva, og når, på serveren din.
- <BotIcon name="ChannelText" />**Hvordan det er ordnet:** loggene er delt inn i 5 familier, og du velger en kanal for hver.
- <BotIcon name="Settings" />**Hvor du stiller det inn:** <SettingsPath to={['Moderering', 'Serverlogger']} />

</InBrief>

## <BotIcon name="Settings" />Sett opp loggene {#config}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Moderering**».
3. Klikk på «**Konfigurer**» ved siden av «**Serverlogger**».
4. Velg en kanal for hver familie. [Loggformatet](#format) velger du øverst på samme skjerm.

Hver familie samler flere typer logger. Åpne en familie for å stille dem inn én etter én, med to lister:

- **Typer som sendes**: fjern avkrysningen for en type for ikke å sende den noe sted lenger.
- **Typer i en annen kanal**: gi en type sin egen kanal. En type uten egen kanal følger kanalen til familien sin.

Du kan bruke **3 ulike loggkanaler**, eller **15** med <PremiumTag />. Uten Premium er det bare de 3 første kanalene som får logger: de andre settes på pause, og innstillingene deres beholdes.

RaidProtects egne logger (kanalene «**Generelt**», «**Moderasjon**» og «**Captcha**») stilles inn for seg, i <SettingsPath to={['Verktøy', 'RaidProtect-logger']} />. De forklares sammen med [modereringsloggene](./moderation.mdx#logs).

## <BotIcon name="Filter" />Loggfamilier {#families}

| Familie | Det som registreres |
| --- | --- |
| **Teknisk (server, kanaler og roller)** | **Server:** endringene på den.<br />**Kanaler:** kategorier, kanaler, talekanaler og tråder som opprettes, endres eller slettes, tillatelser inkludert. Tråder man blir med i, forlater eller får et medlem fjernet fra. Ny rekkefølge på kanalene, med kanalene som er flyttet (maks 15).<br />**Roller og webhooks:** endringene deres, og ny rekkefølge på rollene.<br />**Boter og integrasjoner:** boter som legges til eller fjernes med rollen sin, integrasjoner.<br />**Discords AutoMod:** reglene, med ord og uttrykk som legges til eller fjernes.<br />**Planlagte arrangementer:** endringene deres, og interesserte medlemmer <PremiumTag />. |
| **Medlemmer** | Ankomster (med kontoens alder) og avganger (med ankomstdato og roller), invitasjoner som opprettes eller slettes, regler som godtas, roller som legges til eller fjernes, kallenavn, avatarer, inaktive medlemmer som fjernes og boosts. |
| **Meldinger** | Slettede meldinger, med hvem som slettet dem, redigerte meldinger, masseslettinger, meldinger som festes eller løsnes. |
| **Tale** <PremiumTag /> | Ankomster, avganger med øktens varighet, kanalbytter, mikrofon, lyd, kamera og skjermdeling. Handlinger fra staben (dempe, døve, flytte, koble fra) logges separat, med utføreren. Stages som startes, endres eller avsluttes, og medlemmer som får ordet eller rekker opp hånden. |
| **Emojier og reaksjoner** | Emojier, klistremerker og lyder i Soundboard som opprettes, endres eller slettes. Bildet av emojien vises ved siden av loggen når den opprettes eller endres. Reaksjoner som legges til eller fjernes <PremiumTag /> er ikke avkrysset som standard. |

### Hva en logg viser {#content}

En redigert melding viser før og etter. For en lang melding vises bare linjene som er endret.

Medlemmer som omtales i en logg, vises med navnet sitt, selv om de ikke ser loggkanalen eller nettopp har forlatt serveren. De blir aldri varslet. Invitasjoner vises som kode, ikke som klikkbar lenke.

Når den som utførte en handling har oppgitt en **begrunnelse** (synlig i Discords revisjonslogg), vises den i loggen.

### Meldinger slettet av RaidProtect {#raidprotect-deletions}

Meldinger som RaidProtect selv sletter (anti-spam, HoneyPot, anti-svindel, `/clear`) blir værende i loggene til den aktuelle modulen, uten duplikater. Når RaidProtect sletter en melding uten sanksjon, for eksempel under [fristen før sanksjon i HoneyPot](./honeypot.md#grace), slutter loggen over den slettede meldingen med årsaken: `Honeypot (frist før sanksjonen)`.

## <BotIcon name="Custom" />Loggformat {#format}

Velg formatet i «**Loggformat**», øverst på skjermen for serverloggene.

| Format | Visning |
| --- | --- |
| **Standard** | Klokkeslett, ikon, omtaler med navn, deretter detaljene. |
| **Innramming** | En farget boks per logg, med tittel og detaljer. |
| **Kompakt** <PremiumTag /> | Én linje per logg: klokkeslett, ikon og omtaler. |

<LogsMockup format="default" count={1} />

<LogsMockup format="compact" />

En server som mister Premium, går tilbake til formatet Standard. Valget beholdes til serveren får det tilbake.

## <BotIcon name="Search" />Knapper i loggene {#buttons}

Avhengig av loggtypen vises knapper under:

| Knapp | Hva den gjør |
| --- | --- |
| «**Se kanalen**», «**Se meldingen**», «**Se arrangementet**», «**Se emojien**» | En lenke til elementet det gjelder. |
| «**Rolle**» | Åpner kortet [`/roleinfo`](./utilities.mdx#roleinfo) for rollen. |
| «**Kanal**» | Åpner kortet [`/channel info`](./utilities.mdx#channel-info) for kanalen eller tråden. |
| «**Emoji**» | Åpner kortet [`/emojis info`](./utilities.mdx#emojis-info) for emojien. |
| «**Medlemsinfo**» | Åpner modereringskortet til medlemmet ([`/modview`](./moderation.mdx)) i et vindu. Du må ha tilgang til kommandoen `/modview`. |

Vinduet «**Medlemsinfo**» gjengir tekstene i kortet. For å få hele kortet i chatten, med knappene, krysser du av for «**Send meg det fullstendige kortet, med handlinger**» nederst i vinduet.

## <BotIcon name="Time" />Meldinger i minnet {#cache}

For å finne innholdet i en slettet melding igjen holder RaidProtect de siste meldingene i minnet: **30 minutter** i gratisversjonen, **24 timer** med [Premium](/premium). Slå på [mellomlagring av meldinger](./utilities.mdx#message-cache) i fanen «**Verktøy**» for det. Den er allerede på hvis [anti-spam](./anti-spam.mdx) eller [rapporter](./reports.md) er aktive. Etter det tidsrommet viser loggen at innholdet ikke ble beholdt. Det samme tidsrommet gjelder for [`/snipe`](./moderation.mdx#snipe), snipe-delen av `/modview` og boksen «**Meldinger på serveren**» i [rapporter](./reports.md).

Med <PremiumTag /> kopieres også vedleggene til slettede meldinger inn i loggen: 10 MB per fil, 100 MB per server. De eldste erstattes først.

## Ofte stilte spørsmål {#faq}

### Hvordan ser jeg hvem som slettet en melding på Discord?

Velg en kanal for familien «**Meldinger**» i [serverloggene](#config). Hver slettede melding noteres der, med personen som slettet den. Innholdet vises hvis [mellomlagring av meldinger](#cache) er aktiv og meldingen er under 30 minutter gammel, eller under 24 timer med [Premium](/premium).

### Hvordan slår jeg på logger på en Discord-server?

Kjør `/settings`, åpne fanen «**Moderering**», og klikk på «**Konfigurer**» ved siden av «**Serverlogger**». Velg deretter en kanal for hver loggfamilie.

### Hvorfor vises ikke innholdet i en slettet melding i loggene?

Enten var [mellomlagring av meldinger](#cache) slått av, eller så var meldingen for gammel: RaidProtect holder dem i 30 minutter, eller 24 timer med [Premium](/premium). Loggen viser da at innholdet ikke ble beholdt.

### Hvordan ser jeg hvem som koblet et medlem fra en talekanal?

Familien «**Tale**», forbeholdt [Premium](/premium), noterer handlingene fra staben med utføreren: dempe, døve, flytte eller koble fra et medlem.

### Er Discord-loggene til RaidProtect gratis?

Ja, med 3 ulike loggkanaler og 30 minutter med meldinger i minnet. [Premium](/premium) øker til 15 kanaler og 24 timer, og legger til talelogger, reaksjoner, formatet Kompakt og kopiering av slettede vedlegg.
