---
title: "Velkomstmelding på Discord og automatiske roller"
heading: "Ankomster: ønsk velkommen og filtrer nye medlemmer"
sidebar_label: Ankomster og velkomst
description: "Ønsk nye medlemmer velkommen på Discord-serveren din med en melding og et kort, gi dem en automatisk rolle og filtrer helt nye kontoer."
keywords: ["velkomstmelding", "joinmelding", "ha det-melding", "autorole", "automatisk rolle", "kontoalder", "nye kontoer", "profilbilde"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Et nytt medlem som kommer til Discord-serveren din, skal føle seg ventet og få riktig rolle, uten at noen på teamet trenger å gjøre noe. RaidProtect sender en **velkomstmelding** med et kort med navnet deres og gir dem de **automatiske rollene**. Boten kontrollerer også **botene** som legges til, og holder unna **kontoer som er opprettet for anledningen**, som ofte brukes i [raids](/learn/discord-raid).

<InBrief>

- <BotIcon name="User" />**Hva det brukes til:** ønske hvert nye medlem velkommen, gi dem rollene sine og avvise kontoer som er for nye.
- <BotIcon name="Time" />**Som standard:** ingen velkomstmelding før du har valgt en kanal.
- <BotIcon name="Settings" />**Hvor du stiller det inn:** <SettingsPath to={['Ankomster']} />, ved siden av [captcha](./captcha.md) og [Auto RaidMode](./raid-mode.md).

</InBrief>

## <BotIcon name="User" />Hva skjer når et medlem kommer? {#working}

RaidProtect sjekker først kontoen og ønsker den deretter velkommen. En konto som avvises, får altså hverken automatisk rolle eller velkomstmelding.

1. **Boten kontrollerer ankomsten.** [Raidmodus](./raid-mode.md#action), [minstealder for kontoen](#minage) og deretter [captcha](./captcha.md) gjelder, hvis de er slått på.
2. **Boten ønsker medlemmet velkommen.** Når medlemmet er sluppet inn, får det de [automatiske rollene](#autorole) og [velkomstmeldingen](#welcome-message).

## <BotIcon name="ChannelText" />Velkomstmelding {#welcome-message}

Velkomstmeldingen sendes i kanalen du velger når et medlem slippes inn på serveren. Den inneholder teksten din, hvis du har skrevet en, og et **velkomstkort** som lages for hvert medlem: avataren, «Velkommen til» etterfulgt av navnet på serveren, og medlemsnummeret, uten å telle botene.

<Settings start="welcome" />

### Aktivere velkomstmeldingen {#welcome-config}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Ankomster**».
3. Klikk på «**Konfigurer**» ved siden av «**Velkomstmelding**».
4. I «**Velkomstkanal**» velger du tekstkanalen meldingen skal sendes til. Å velge en kanal aktiverer meldingen.

Velkomstkanalen kan ikke være den samme som kanalen for captcha, jail, HoneyPot eller DISCON. Hvis kanalen slettes, tømmes innstillingen.

Bryteren øverst til høyre på skjermen slår velkomstmeldingen på eller av. En forhåndsvisning av meldingen vises under skjermen og oppdateres ved hver endring.

Knappen «**Fjern kanalen**», som vises under velgeren når en kanal er valgt, fjerner den: meldingen postes da ikke lenger offentlig, og bare velkomstkortet fra [captcha-Activityen](./captcha.md#activity) forblir aktivt.

:::info
For å kjenne igjen boter trenger RaidProtect tillatelsen **Administrer server**. Uten den advarer skjermen for velkomstmeldingen deg, og nummeret på kortet, som `{server.human_count}`, teller også botene.
:::

### Tekst og variabler {#welcome-text}

<SettingsPath to={['Ankomster', 'Velkomstmelding', 'Meldingens innhold', 'Tekst']} />

Skriv meldingen din i «**Melding 1**» (maks 400 tegn per melding), og bekreft. La alle feltene stå tomme for å sende bare kortet: meldingen sendes da uten tekst, og kortet og [knappene](#welcome-buttons) vises alene, uten fargestripen.

<SettingsModal name="welcomeText" />

**Flere meldinger trukket tilfeldig:** fyll også ut «**Melding 2**» for å variere velkomsten. Hver ankomst får én av de utfylte meldingene, trukket tilfeldig, og forhåndsvisningen på skjermen viser den første. Du har 2 meldinger i gratisversjonen og 4 med [Premium](/premium) («**Melding 3 (Premium)**» og «**Melding 4 (Premium)**»).

Så lenge du aldri har angitt noen tekst, bruker meldingen standardteksten, «Velkommen `{user.mention}` til **`{server.name}`**! 🎉», på serverens språk. Du kan bruke disse variablene:

| Variabel | Erstattes av |
|---|---|
| `{user.mention}` | Medlemmets omtale |
| `{user.name}` | Brukernavnet |
| `{user.displayname}` | Visningsnavnet |
| `{user.id}` | [ID-en](../guides/id.mdx) |
| `{user.created}` | Datoen kontoen ble opprettet, i relativ form (for eksempel «for 3 år siden») |
| `{server.name}` | Servernavnet |
| `{server.member_count}` | Antall medlemmer på serveren |
| `{server.human_count}` | Antall medlemmer på serveren, uten boter |
| `{server.id}` | Server-ID-en |

:::tip
`{user.created}` hjelper teamet ditt med å oppdage en konto som ble opprettet samme dag med et øyekast, for eksempel: «Velkommen `{user.mention}`, konto opprettet `{user.created}`.»
:::

### Utseende {#welcome-look}

<SettingsPath to={['Ankomster', 'Velkomstmelding', 'Meldingens innhold', 'Utseende']} />

Knappen «**Utseende**» åpner et vindu med to innstillinger:

<SettingsModal name="welcomeLook" />

| Innstilling | Valg |
|---|---|
| «**Meldingsformat**» | «**Embed**» *(standard)*: det klassiske formatet, teksten og kortet i en embed. «**Komponenter V2**»: teksten, kortet og knappene i én enkelt blokk, med Discords nye oppsett. |
| «**Kortets bakgrunn**» | «**RaidProtect**» *(standard)*: RaidProtect-gradienten. «**Ensfarget lys**» eller «**Ensfarget mørk**»: en ensfarget bakgrunn, uten gradient. «**Egendefinert farge**» (<PremiumTag />): fargen du vil ha, med fargevelgeren «**Bakgrunnsfarge (premium)**». |

Uten Premium lagres ikke en egendefinert farge, men de andre valgene dine lagres.

### Alternativer {#welcome-mention}

<SettingsPath to={['Ankomster', 'Velkomstmelding', 'Alternativer']} />

Linjen «**Alternativer**» oppsummerer alternativene for meldingen. Klikk på «**Juster**» for å endre dem i et vindu:

<SettingsModal name="welcomeOptions" />

- «**Omtal medlemmet**», avkrysset som standard: omtalen varsler medlemmet når velkomstmeldingen postes. Den omtaler bare nykommere, aldri `@everyone` eller roller.
- «**Slett velkomsten hvis medlemmet drar raskt**», ikke avkrysset som standard: hvis medlemmet forlater serveren innen 30 minutter (24 timer med [Premium](/premium)), slettes velkomstmeldingen. Grupperte avganger, for eksempel etter en raid, behandles samlet.

### Knapper {#welcome-buttons}

<SettingsPath to={['Ankomster', 'Velkomstmelding', 'Administrer knapper']} />

Du kan legge til knapper under meldingen som fører til en kanal på serveren, for eksempel «Les reglene». Velg «**Legg til en knapp**», gi den et navn og velg kanalen den skal lenke til.

Du kan også gi den en **emoji**: en standard emoji eller en emoji fra denne serveren (`<:navn:id>`, `:navn:` eller ID-en). En ugyldig emoji hindrer ikke lagringen: knappen opprettes uten emoji.

For å endre eller slette en knapp velger du den i den samme listen.

Hvis serveren din har en serverguide (Server Guide) med handlinger, tilbyr «**Administrer knapper**» også «**Legg til fra serverguiden**» («Henter handlingene fra serverguiden din»). Et vindu «**Knapper fra serverguiden**» viser handlingene i guiden: hver avkrysset handling blir en knapp til kanalen sin, med tittelen og emojien sin. En knapp som allerede finnes for den samme kanalen, erstattes. Totalen forblir innenfor grensen nedenfor: ut over den lagres ingenting, og en melding oppgir maksimum.

**Grenser:** 2 knapper i gratisversjonen, 4 knapper i [premium](/premium)-versjonen. Hvis Premium utløper, vises bare de 2 første knappene.

### Farge <span className="badge-premium">Premium</span> {#welcome-color}

<PremiumCard only compact>

Gi velkomstmeldingen din egen farge: stripen til venstre og kortet får samme nyanse.

Under «**Meldingens innhold**» klikker du på «**Farge**» og tar en farge fra listen eller velger din egen med «**Egendefinert farge**».

Velger du ingenting, får meldingen fargen til den [tilpassede boten](/premium) din, ellers standardfargen.

</PremiumCard>

### Tilstrømning og raids {#welcome-raid}

- **Gruppering:** når mange medlemmer ankommer samtidig, grupperes ankomstene slik at kanalen ikke oversvømmes.
- **Pause under en raid:** så lenge RaidProtects [raidmodus](./raid-mode.md) eller [Stenging av innmeldinger](./join-lock.mdx) er aktiv, sendes ingen velkomstmelding.

## <BotIcon name="Role" />Automatiske roller {#autorole}

De automatiske rollene gis til hvert nye medlem så snart vedkommende ankommer, eller etter at [captcha](./captcha.md) er løst hvis den er aktiv. De erstatter den gamle automatiske rollen fra captcha, hvis innstilling ble overtatt automatisk.

<SettingsPath to={['Ankomster', 'Automatiske roller']} />

Velg én eller flere roller. For å fjerne alle de automatiske rollene klikker du på «**Tilbakestill**».

<Settings start="autorole" />

**Grenser:** 3 roller i gratisversjonen, 10 roller i [premium](/premium)-versjonen.

**Velg roller uten tillatelser:** en rolle som gis ved ankomst, bør ikke gi noen makt. RaidProtect avviser:

- roller som styres av en integrasjon
- roller som står over sin egen rolle eller over din
- roller som gir en modereringstillatelse
- den ubekreftede rollen fra captcha

Boten advarer deg hvis en valgt rolle senere får tillatelser. Når en valgt rolle har tillatelser som avvises, foreslår feilboksen en knapp «**Fjern disse tillatelsene**» («**Rett opp @rolle**» hvis det er flere roller) som fjerner dem for deg. Vilkårene er de samme som for [Tag-rollen](./tag-role.md): tillatelsen **Administrer roller**, en rolle som står høyere, og ingen tillatelse du ikke selv har.

:::warning
Hvis serveren din bruker en annen bot til den automatiske rollen, kan den gi rollen før captcha. Bytt den ut med RaidProtects automatiske roller.
:::

## <BotIcon name="Bots" />Ankomst av boter {#bots}

**Antibot** i RaidProtect kontrollerer botene som blir med på serveren din.

<SettingsPath to={['Ankomster', 'Boter']} />

- **Roller for boter:** gis til hver bot så snart den kommer, **i stedet for** de [automatiske rollene](#autorole). Uten valgt rolle får botene de automatiske rollene. **Grenser:** 1 rolle i gratisversjonen, 15 med [Premium](/premium).
- **Kast ut ikke-godkjente boter:** hver bot som legges til, kastes ut, med mindre den er [godkjent](#bypass-bot) på forhånd. Slått av som standard.
- **Styring av botankomster:** hvem som kan slå utkastelsen på eller av, og godkjenne en bot med `/bypass bot`.

| Styring av botankomster | Hvem kan gjøre det |
|---|---|
| «**Bare eieren**» | Eieren av serveren. |
| «**Autentiserte administratorer**» | Medlemmer med tillatelsen Administrator og en åpen [Authentication Manager](./authentication-manager.mdx)-økt på serveren. |
| «**Administratorer**» | Medlemmer med tillatelsen Administrator, uten økt. |

Som standard er det bare eieren på servere som allerede hadde RaidProtect, og autentiserte administratorer på nye. Eieren av serveren kan alltid, og bare eieren endrer denne innstillingen.

For rollene til botene avviser RaidProtect roller som styres av en integrasjon, roller som står over sin egen rolle eller over din, og roller som gir tillatelsen **Administrator**. En rolle med en modereringstillatelse godtas, med en advarsel: forbehold den for betrodde boter.

### Godkjenne en bot {#bypass-bot}

<Command name="/bypass bot [bot]" />

Denne kommandoen følger [styringen av botankomster](#bots): som standard må du være eieren av serveren eller en autentisert administrator. Erstatt `[bot]` med boten som skal godkjennes: den kan bli med på serveren **én gang**, innen 10 minutter, uten å bli kastet ut. Uten bot viser kommandoen botene som er godkjent akkurat nå. Hver godkjenning noteres i loggene dine.

:::info
RaidProtect trenger tillatelsen «**Kast ut medlemmer**» og en rolle over botens for å kaste den ut. Ellers opplyser loggen om det, og boten blir værende.
:::

## <BotIcon name="Calendar" />Minstealder for konto {#minage}

Raids bruker ofte kontoer som er opprettet rett før. Krev en minstealder for Discord-kontoene til nye medlemmer: kontoer som er for nye, kastes ut eller settes på vent. Filteret gjelder ved hver ankomst, ikke bare under en raid.

<SettingsPath to={['Ankomster', 'Minstealder for konto']} />

1. Under «**Minstealder for konto**» velger du 2 timer, 12 timer, 1 dag eller 2 dager, eller en «**Egendefinert verdi**» (for eksempel `0y 3d 1h`, maks 10 år).
2. Under «**Handling**» velger du hva som skjer med kontoer som er for nye.

For å deaktivere filteret klikker du på «**Tilbakestill**». RaidProtect trenger tillatelsen `KICK_MEMBERS`.

<Settings start="minage" />

### Handlinger {#minage-action}

| Handling | Virkning på en konto som er for ny |
|---|---|
| «**Kast ut**» (standard) | Kontoen kastes ut ved hvert forsøk så lenge den er for ny. |
| «**Karantene til kravet er nådd**» | Kontoen kommer inn uten å se noe av serveren (via [Jail-rollen](./sanctions.mdx#jail)), og slippes ut av karantenen så snart den har den påkrevde alderen, på datoen som oppgis. |
| «**Hold tilbake ved inngangen**» | Kontoen stoppes av en [captcha](./captcha.md) som den først kan løse når alderen er nådd. |

Kontoen får en direktemelding med datoen den får tilgang til serveren. Utkastelser, karantener og utestengelser noteres i loggkanalen.

To handlinger krever en annen innstilling:

- «**Karantene til kravet er nådd**» krever en Jail-rolle, satt opp under fanen «**Moderering**» > «**Sanksjoner**». Uten den foreslår RaidProtect at du setter den opp, eller at du i stedet velger «**Utesteng til kravet er nådd**»: kontoen forlater serveren, og utestengelsen oppheves automatisk på riktig dato.
- «**Hold tilbake ved inngangen**» krever en aktiv [captcha](./captcha.md).

### Godkjenne en konto som er for ny {#bypass-minage}

<Command name="/bypass minage [user]" />

Erstatt `[user]` med [ID-en](../guides/id.mdx) til medlemmet: det har 10 minutter på seg til å bli med på serveren uten å bli stoppet av alderskravet. Uten bruker viser kommandoen listen over brukere som er godkjent akkurat nå.

Kommandoen opphever også karantenen til en konto som er for ny. `/unjail` opphever den ikke: den oppgir hvilken kommando du skal bruke.

## Ofte stilte spørsmål {#faq}

### Hvordan setter jeg en velkomstmelding på Discord?

Med RaidProtect bruker du `/settings`, åpner fanen «**Ankomster**» og klikker på «**Konfigurer**» ved siden av «**Velkomstmelding**». Velg en kanal: meldingen blir slått på, med en standardtekst og et kort med navnet til medlemmet. Du kan deretter endre [teksten](#welcome-text), [utseendet](#welcome-look) og [knappene](#welcome-buttons).

### Hvordan gir jeg nye medlemmer en rolle automatisk på Discord?

I `/settings` åpner du fanen «**Ankomster**», klikker på «**Konfigurer**» ved siden av «**Automatiske roller**» og velger rollene. Hvert nytt medlem får dem så snart det kommer, eller etter at [captcha](./captcha.md) er løst, hvis den er slått på.

### Hvorfor sendes ikke velkomstmeldingen?

Sjekk at bryteren er slått på og at en kanal er valgt: hvis kanalen er slettet, tømmes innstillingen. Med en captcha sendes meldingen først når captcha er løst. Den settes også på pause under en raid eller en [Stenging av innmeldinger](./join-lock.mdx).

### Hvordan hindrer jeg at boter legges til på en Discord-server?

Slå på «**Kast ut ikke-godkjente boter**» i innstillingene for [botankomster](#bots): hver bot som legges til, kastes ut, med mindre du har godkjent den på forhånd med `/bypass bot [bot]`.

### Er velkomstmeldingen gratis?

Ja, med kortet, 2 tilfeldig valgte meldinger og 2 knapper. [Premium](/premium) gir 4 meldinger og 4 knapper, og legger til fargen på meldingen og en egendefinert farge for bakgrunnen til kortet.

### Når sendes velkomstmeldingen?

Når medlemmet slippes inn: så snart medlemmet ankommer hvis captcha ikke gjelder, ellers etter at captcha er løst. Den sendes ikke under en raid eller en stenging av innmeldinger.

### Kan man fjerne velkomstkortet?

Nei, velkomstkortet legges ved hver velkomstmelding. Du kan derimot endre bakgrunnen under [Utseende](#welcome-look): RaidProtect-gradienten, en ensfarget lys eller mørk bakgrunn, eller en farge du velger selv med Premium.

### Hvor mange automatiske roller kan man gi?

3 roller i gratisversjonen og 10 med Premium. Roller som har en moderasjonstillatelse, avvises.

### Gis de automatiske rollene før captcha?

Nei. Når captcha gjelder for medlemmet, gis de automatiske rollene etter at captcha er løst.

### Hvilken minstealder bør man velge?

En verdi fra noen timer til 1 dag er nok til å holde unna de fleste kontoene som er opprettet til en raid, uten å plage de ekte medlemmene. [Kommandoen `/setup`](../setup.md) setter 6 timer som standard.

### Blir en konto som er for ny, utestengt?

Nei, ikke som standard: den kastes ut ved hvert forsøk. Du kan også sette den i karantene til den har den påkrevde alderen, eller holde den tilbake bak captcha. Midlertidig utestengelse er bare en reserveløsning når Jail-rollen ikke er konfigurert.
