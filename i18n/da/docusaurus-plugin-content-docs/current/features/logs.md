---
title: "Discord-logs: følg alt, hvad der sker på serveren"
heading: "Logs: se, hvem der har gjort hvad på din server"
sidebar_label: Serverlogs
description: "Find ud af, hvem der slettede en besked, oprettede en kanal eller ændrede en rolle på din Discord-server: RaidProtects logs noterer hver handling og dens ophavsmand."
keywords: ["beskedhistorik", "slettet besked", "redigeret besked", "logbog", "hvem slettede", "overvåg", "talekanal"]
---

import LogsMockup from '@site/src/components/DiscordMessage/mockups/logs';

En besked er forsvundet, en kanal har skiftet navn, et medlem har mistet sin rolle: hvem gjorde det? RaidProtects **serverlogs** gemmer et spor af, hvad der sker på din Discord-server: hvem der oprettede en kanal, ændrede en rolle, slettede en besked eller afbrød et medlem fra en talekanal. Hver log begynder med sin ophavsmand (« @modo har oprettet kanalen #generelt. ») og viser før og efter af en ændring.

<LogsMockup count={2} />

<InBrief>

- <BotIcon name="Logs" />**Hvad de bruges til:** at vide, hvem der har gjort hvad og hvornår på din server.
- <BotIcon name="ChannelText" />**Hvordan de er ordnet:** logs er sorteret i 5 familier, og du vælger en kanal til hver.
- <BotIcon name="Settings" />**Hvor du indstiller dem:** <SettingsPath to={['Moderering', 'Serverlogs']} />

</InBrief>

## <BotIcon name="Settings" />Indstil logs {#config}

1. Brug [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Moderering**«.
3. Klik på »**Indstil**« ud for »**Serverlogs**«.
4. Vælg en kanal til hver familie. [Logformatet](#format) vælges øverst på samme skærm.

Hver familie samler flere typer logs. Åbn en familie for at indstille dem én for én med to lister:

- **Sendte typer**: Fjern markeringen af en type, så sendes den ikke længere nogen steder.
- **Typer i en anden kanal**: Giv en type sin egen kanal. En type uden egen kanal følger sin families kanal.

Du kan bruge **3 forskellige logkanaler**, eller **15** med <PremiumTag />. Uden Premium modtager kun de første 3 kanaler logs: de andre sættes på pause, og deres indstillinger bevares.

RaidProtects egne logs (kanalerne »**Generelt**«, »**Moderering**« og »**Captcha**«) indstilles for sig under <SettingsPath to={['Værktøjer', 'RaidProtect-logs']} />. De forklares sammen med [moderationslogs](./moderation.mdx#logs).

## <BotIcon name="Filter" />Logfamilier {#families}

| Familie | Hvad der registreres |
| --- | --- |
| **Teknisk (server, kanaler og roller)** | **Server:** dens ændringer.<br />**Kanaler:** kategorier, kanaler, talekanaler og tråde, der oprettes, ændres eller slettes, tilladelser inklusive. Tråde, der tilsluttes, forlades, eller hvor et medlem fjernes. Ny rækkefølge af kanaler med de flyttede kanaler (højst 15).<br />**Roller og webhooks:** deres ændringer og den nye rækkefølge af roller.<br />**Bots og integrationer:** bots, der tilføjes eller fjernes med deres rolle, integrationer.<br />**Discords AutoMod:** dens regler med ord og udtryk, der tilføjes eller fjernes.<br />**Planlagte begivenheder:** deres ændringer og interesserede medlemmer <PremiumTag />. |
| **Medlemmer** | Ankomster (med kontoens alder) og afgange (med ankomstdato og roller), invitationer, der oprettes eller slettes, accepterede regler, roller, der tilføjes eller fjernes, kaldenavne, avatarer, inaktive medlemmer, der fjernes, og boosts. |
| **Beskeder** | Slettede beskeder, med hvem der slettede dem, redigerede beskeder, masseslettelser, fastgjorte eller frigjorte beskeder. |
| **Tale** <PremiumTag /> | Ankomster, afgange med sessionens varighed, kanalskift, mikrofon, lyd, kamera og skærmdeling. Staffs handlinger (gør tavs, gør døv, flyt, afbryd) logges for sig med deres ophavsmand. Stages, der startes, ændres eller afsluttes, og medlemmer, der får ordet eller rækker hånden op. |
| **Emojis og reaktioner** | Emojis, stickers og lyde i soundboardet, der oprettes, ændres eller slettes. Emojiens billede vises ved siden af loggen, når den oprettes eller ændres. Reaktioner, der tilføjes eller fjernes <PremiumTag />, er fravalgt som standard. |

### Hvad en log viser {#content}

En redigeret besked viser før og efter. Ved en lang besked vises kun de ændrede linjer.

Medlemmer, der nævnes i en log, vises med deres navn, selv hvis de ikke kan se logkanalen eller lige har forladt serveren. De får aldrig en notifikation. Invitationer vises som kode, ikke som et klikbart link.

Når ophavsmanden til en handling har angivet en **årsag** (synlig i Discords auditlog), vises den i loggen.

### Beskeder slettet af RaidProtect {#raidprotect-deletions}

Beskeder, som RaidProtect selv har slettet (anti-spam, HoneyPot, anti-svindel, `/clear`), forbliver i logs for det pågældende modul, uden dubletter. Når RaidProtect sletter en besked uden sanktion, for eksempel under [HoneyPots ventetid før sanktion](./honeypot.md#grace), slutter loggen for den slettede besked med årsagen: `Honeypot (frist før sanktionen)`.

## <BotIcon name="Custom" />Logformat {#format}

Vælg formatet i »**Logformat**« øverst på skærmen for serverlogs.

| Format | Visning |
| --- | --- |
| **Standard** | Tidspunkt, ikon, omtaler med navn og derefter detaljerne. |
| **Indramning** | En farvet boks pr. log med titel og detaljer. |
| **Kompakt** <PremiumTag /> | Én linje pr. log: tidspunkt, ikon og omtaler. |

<LogsMockup format="default" count={1} />

<LogsMockup format="compact" />

En server, der mister Premium, vender tilbage til formatet Standard. Dens valg gemmes til, når den kommer tilbage.

## <BotIcon name="Search" />Logknapper {#buttons}

Afhængigt af logtypen vises der knapper under loggen:

| Knap | Hvad den gør |
| --- | --- |
| »**Vis kanal**«, »**Vis besked**«, »**Vis begivenhed**«, »**Vis emoji**« | Et link til det berørte element. |
| »**Rolle**« | Åbner rollens kort fra [`/roleinfo`](./utilities.mdx#roleinfo). |
| »**Kanal**« | Åbner kortet fra [`/channel info`](./utilities.mdx#channel-info) for kanalen eller tråden. |
| »**Emoji**« | Åbner emojiens kort fra [`/emojis info`](./utilities.mdx#emojis-info). |
| »**Medlemsinfo**« | Åbner medlemmets moderationskort ([`/modview`](./moderation.mdx)) i et vindue. Du skal have adgang til kommandoen `/modview`. |

Vinduet »**Medlemsinfo**« gengiver kortets tekster. For at få hele kortet med sine knapper i chatten skal du afkrydse »**Send mig det fulde kort med handlinger**« nederst i vinduet.

## <BotIcon name="Time" />Beskeder i hukommelsen {#cache}

For at kunne finde indholdet af en slettet besked igen gemmer RaidProtect de seneste beskeder i hukommelsen: **30 minutter** i den gratis version, **24 timer** med [Premium](/premium). Aktivér til det formål [caching af beskeder](./utilities.mdx#message-cache) under fanen »**Værktøjer**«. Den er allerede aktiv, hvis [anti-spam](./anti-spam.mdx) eller [anmeldelser](./reports.md) er aktive. Efter det tidspunkt angiver loggen, at indholdet ikke er gemt. Samme varighed gælder for [`/snipe`](./moderation.mdx#snipe), snipe-delen af `/modview` og feltet »**Beskeder på serveren**« i [anmeldelser](./reports.md).

Med <PremiumTag /> kopieres vedhæftede filer fra slettede beskeder også ind i loggen: 10 MB pr. fil, 100 MB pr. server. De ældste erstattes først.

## Ofte stillede spørgsmål {#faq}

### Hvordan kan man se, hvem der har slettet en besked på Discord?

Vælg en kanal til familien »**Beskeder**« i [serverlogs](#config). Hver slettet besked noteres der med den person, der slettede den. Indholdet vises, hvis [caching af beskeder](#cache) er aktiv, og beskeden er under 30 minutter gammel, eller under 24 timer gammel med [Premium](/premium).

### Hvordan aktiverer man logs på en Discord-server?

Kør `/settings`, åbn fanen »**Moderering**«, og klik på »**Indstil**« ud for »**Serverlogs**«. Vælg derefter en kanal til hver logfamilie.

### Hvorfor vises indholdet af en slettet besked ikke i logs?

Enten var [caching af beskeder](#cache) deaktiveret, eller også var beskeden for gammel: RaidProtect gemmer dem i 30 minutter, eller 24 timer med [Premium](/premium). Loggen angiver så, at indholdet ikke er gemt.

### Hvordan kan man se, hvem der har afbrudt et medlem fra en talekanal?

Familien »**Tale**«, som er forbeholdt [Premium](/premium), noterer staffs handlinger med deres ophavsmand: gøre tavs, gøre døv, flytte eller afbryde et medlem.

### Er RaidProtects Discord-logs gratis?

Ja, med 3 forskellige logkanaler og 30 minutters beskeder i hukommelsen. [Premium](/premium) giver 15 kanaler og 24 timer og tilføjer talelogs, reaktioner, formatet Kompakt og kopi af slettede vedhæftede filer.
