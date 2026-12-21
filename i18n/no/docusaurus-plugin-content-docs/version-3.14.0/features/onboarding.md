---
title: Ankomster og velkomst
description: "RaidProtects velkomst ønsker nye medlemmer på Discord-serveren din velkommen, gir dem rollene deres og filtrerer bort kontoer som er for nye."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtects **velkomst** tar seg av nye medlemmer på Discord-serveren din fra de ankommer: en **velkomstmelding** med et kort med navnet deres, **automatiske roller** og en **minstealder for kontoen** som holder unna kontoer opprettet til anledningen, ofte brukt i [raids](/no/learn/discord-raid). Disse tre innstillingene finner du i fanen «**Ankomster**» i `/settings`, ved siden av [captcha](./captcha.md) og [Auto RaidMode](./raid-mode.md).

## ❓ Slik fungerer det {#working}

Når en bruker blir med på serveren din, gjelder [raidmodus](./raid-mode.md#action), [minstealderen for kontoen](#minage) og deretter [captcha](./captcha.md) før brukeren slippes inn. Når brukeren er sluppet inn, får vedkommende de [automatiske rollene](#autorole) og [velkomstmeldingen](#welcome-message).

## 👋 Velkomstmelding {#welcome-message}

Velkomstmeldingen sendes til kanalen du velger når et medlem slippes inn på serveren. Den inneholder et **velkomstkort** som genereres for hvert medlem (avataren, «Velkommen til» etterfulgt av servernavnet, og medlemsnummeret, uten å telle boter), foran teksten din hvis du har skrevet en. For å kjenne igjen boter trenger RaidProtect tillatelsen **Administrer server**: uten den advarer skjermen for velkomstmeldingen deg, og både nummeret på kortet og `{server.human_count}` teller også boter.

<Settings start="welcome" />

### Aktivere velkomstmeldingen {#welcome-config}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Ankomster**».
3. Klikk på «**Konfigurer**» ved siden av «**Velkomstmelding**».
4. I «**Velkomstkanal**» velger du tekstkanalen meldingen skal sendes til. Å velge en kanal aktiverer meldingen.

Knappen «**Fjern kanalen**», som vises under velgeren når en kanal er valgt, fjerner den: meldingen postes da ikke lenger offentlig, og bare velkomstkortet fra [captcha-Activityen](./captcha.md#activity) forblir aktivt.

Bryteren øverst til høyre på skjermen slår velkomstmeldingen på eller av. En forhåndsvisning av meldingen vises under skjermen og oppdateres ved hver endring.

:::info
Velkomstkanalen kan ikke være den samme som kanalen for captcha, jail, HoneyPot eller DISCON. Hvis kanalen slettes, tømmes innstillingen.
:::

### Tekst og variabler {#welcome-text}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Ankomster**».
3. Klikk på «**Konfigurer**» ved siden av «**Velkomstmelding**».
4. I «**Meldingens innhold**» klikker du på «**Tekst**».
5. Skriv meldingen din i «**Melding 1**» (maksimalt 400 tegn per melding), og bekreft deretter. La alle feltene stå tomme for å sende bare kortet: meldingen sendes da uten tekst, og kortet og [knappene](#welcome-buttons) vises alene, uten fargestripen.

<SettingsModal name="welcomeText" />

**Flere meldinger trukket tilfeldig:** fyll også ut «**Melding 2**» for å variere velkomsten. Hver ankomst får én av de utfylte meldingene, trukket tilfeldig, og forhåndsvisningen på skjermen viser den første. Du har 2 meldinger i gratisversjonen og 4 med [Premium](/no/premium) («**Melding 3 (Premium)**» og «**Melding 4 (Premium)**»).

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

Knappen «**Utseende**», i «**Meldingens innhold**», åpner et vindu med to innstillinger:

<SettingsModal name="welcomeLook" />

| Innstilling | Valg |
|---|---|
| «**Meldingsformat**» | «**Embed**» *(standard)*: det klassiske formatet, teksten og kortet i en embed. «**Komponenter V2**»: teksten, kortet og knappene i én enkelt blokk, med Discords nye oppsett. |
| «**Kortets bakgrunn**» | «**RaidProtect**» *(standard)*: RaidProtect-gradienten. «**Ensfarget lys**» eller «**Ensfarget mørk**»: en ensfarget bakgrunn, uten gradient. «**Egendefinert farge**» (**Premium**): fargen du velger, med fargevelgeren «**Bakgrunnsfarge (premium)**». |

Uten Premium lagres ikke en egendefinert farge, men de andre valgene dine lagres.

### Alternativer {#welcome-mention}

Linjen «**Alternativer**» oppsummerer alternativene for meldingen. Klikk på «**Juster**» for å endre dem i et vindu:

<SettingsModal name="welcomeOptions" />

- «**Omtal medlemmet**», avkrysset som standard: omtalen varsler medlemmet når velkomstmeldingen postes. Den omtaler bare nykommere, aldri @everyone eller roller.
- «**Slett velkomsten hvis medlemmet drar raskt**», ikke avkrysset som standard: hvis medlemmet forlater serveren innen 30 minutter (24 timer med [Premium](/no/premium)), slettes velkomstmeldingen. Grupperte avganger, for eksempel etter en raid, behandles samlet.

### Knapper {#welcome-buttons}

Du kan legge til knapper under meldingen som fører til en kanal på serveren, for eksempel «Les reglene».

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Ankomster**».
3. Klikk på «**Konfigurer**» ved siden av «**Velkomstmelding**».
4. I «**Administrer knapper**» velger du «**Legg til en knapp**».
5. Gi knappen et navn, velg kanalen som skal lenkes til og, hvis du vil, en **emoji**: en standard emoji eller en emoji fra denne serveren (`<:navn:id>`, `:navn:` eller ID-en). En ugyldig emoji hindrer ikke lagringen: knappen opprettes uten emoji.

For å endre eller slette en knapp velger du den i den samme listen.

Hvis serveren din har en serverguide (Server Guide) med handlinger, tilbyr «**Administrer knapper**» også «**Legg til fra serverguiden**» («Henter handlingene fra serverguiden din»). Et vindu «**Knapper fra serverguiden**» viser handlingene i guiden: hver avkrysset handling blir en knapp til kanalen sin, med tittelen og emojien sin. En knapp som allerede finnes for den samme kanalen, erstattes. Totalen forblir innenfor grensen nedenfor: ut over den lagres ingenting, og en melding oppgir maksimum.

**Grenser:** 2 knapper i gratisversjonen, 4 knapper i [premium](/no/premium)-versjonen. Hvis Premium utløper, vises bare de 2 første knappene.

### Farge <span className="badge-premium">Premium</span> {#welcome-color}

Med [Premium](/no/premium) klikker du på «**Farge**» i «**Meldingens innhold**» for å velge fargen på stripen til venstre for meldingen: en RaidProtect-farge fra listen, eller en hvilken som helst farge med fargevelgeren «**Egendefinert farge**». Hvis du endrer den, erstatter den fargen som er valgt i listen. Uten valg bruker meldingen fargen på botens kallenavn hvis du har [tilpasset](/no/premium) den, ellers standardfargen. Velkomstkortet får samme fargetone.

### Tilstrømning og raids {#welcome-raid}

- **Gruppering:** når mange medlemmer ankommer samtidig, grupperes ankomstene slik at kanalen ikke oversvømmes.
- **Pause under en raid:** så lenge RaidProtects [raidmodus](./raid-mode.md) eller [Stenging av innmeldinger](./join-lock.mdx) er aktiv, sendes ingen velkomstmelding.

## 🏷️ Automatiske roller {#autorole}

De automatiske rollene gis til hvert nye medlem så snart vedkommende ankommer, eller etter at [captcha](./captcha.md) er løst hvis den er aktiv. De erstatter den gamle automatiske rollen fra captcha, hvis innstilling ble overtatt automatisk.

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Ankomster**».
3. Klikk på «**Konfigurer**» ved siden av «**Automatiske roller**».
4. Velg én eller flere roller.

For å fjerne alle de automatiske rollene klikker du på «**Tilbakestill**».

<Settings start="autorole" />

**Grenser:** 3 roller i gratisversjonen, 10 roller i [premium](/no/premium)-versjonen.

:::warning
Velg roller uten tillatelser: en rolle som gis ved ankomst, bør ikke gi noen makt. RaidProtect avviser roller som styres av en integrasjon, roller som står over RaidProtects eller din egen, roller som gir en moderasjonstillatelse, og captchaens rolle for ikke-verifiserte. Du får beskjed hvis en valgt rolle senere får tillatelser. Når en valgt rolle har tillatelser som avvises, tilbyr feilboksen en knapp «**Fjern disse tillatelsene**» («**Rett opp @rolle**» hvis det er flere roller) som fjerner dem for deg, på de samme vilkårene som for [Merkerollen](./tag-role.md): tillatelsen **Administrer roller**, rollen plassert høyere, og ingen tillatelse som du ikke selv har.
:::
:::info
Hvis serveren din bruker en annen bot til den automatiske rollen, kan den gi rollen før captcha. Bytt den ut med RaidProtects automatiske roller.
:::

## 🤖 Ankomst av boter {#bots}

Dette er RaidProtects **antibot**: den kontrollerer botene som blir med på serveren din.

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Ankomster**».
3. Klikk på «**Konfigurer**» ved siden av «**Boter**».

- **Roller for boter**: gis til hver bot så snart den ankommer, **i stedet for** de [automatiske rollene](#autorole). Uten valgt rolle får botene de automatiske rollene. **Grenser:** 1 rolle i gratisversjonen, 15 med [Premium](/no/premium).
- **Kast ut ikke-godkjente boter**: hver bot som legges til, kastes ut, med mindre den er [godkjent](#bypass-bot) på forhånd. Deaktivert som standard.
- **Styring av botankomster**: hvem som kan slå utkastingen av eller på og godkjenne en bot med `/bypass bot`: «**Bare eieren**», «**Autentiserte administratorer**» (tillatelsen **Administrator** og en åpen [Authentication Manager](./authentication-manager.mdx)-økt på serveren) eller «**Administratorer**» (tillatelsen **Administrator** er nok). Servereieren kan alltid gjøre det, og bare eieren endrer denne innstillingen. Standard: bare eieren på servere som allerede hadde RaidProtect, autentiserte administratorer på nye servere.

RaidProtect avviser roller som styres av en integrasjon, roller som står over RaidProtects eller din egen, og roller som gir tillatelsen **Administrator**. En rolle med en moderasjonstillatelse godtas, med en advarsel: reserver den til pålitelige boter.

### Godkjenne en bot {#bypass-bot}

Bruk kommandoen: ```/bypass bot [bot]```

Erstatt `[bot]` med boten som skal godkjennes: den kan bli med på serveren **én gang**, innen de neste 10 minuttene, uten å bli kastet ut. Uten bot lister kommandoen opp botene som er godkjent for øyeblikket. Hver godkjenning noteres i loggene dine.

:::info
RaidProtect trenger tillatelsen «**Kast ut medlemmer**» og en rolle over botens for å kaste den ut. Ellers opplyser loggen om det, og boten blir værende.
:::

## 🎂 Minstealder for kontoen {#minage}

For å styrke sikkerheten kan du kreve en minstealder for de nye medlemmenes Discord-kontoer. Kontoer opprettet rett før en raid slipper ikke inn. Filteret gjelder ved hver ankomst.

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Ankomster**».
3. Klikk på «**Konfigurer**» ved siden av «**Minstealder for konto**».
4. I «**Minstealder for konto**» velger du 2 timer, 12 timer, 1 dag eller 2 dager, eller en «**Egendefinert verdi**» (for eksempel `0y 3d 1h`, maksimalt 10 år).
5. I «**Handling**» velger du hva som skjer med kontoer som er for nye.

For å deaktivere filteret klikker du på «**Tilbakestill**». RaidProtect trenger tillatelsen `KICK_MEMBERS`.

<Settings start="minage" />

### Handlinger {#minage-action}

| Handling | Virkning på en konto som er for ny |
|---|---|
| «**Kast ut**» (standard) | Kontoen kastes ut ved hvert forsøk så lenge den er for ny. |
| «**Karantene til kravet er nådd**» | Kontoen kommer inn uten å se noe av serveren (via [Jail-rollen](./sanctions.mdx#jail)), og slippes ut av karantenen så snart den har den påkrevde alderen, på datoen som oppgis. |
| «**Hold tilbake ved inngangen**» | Kontoen stoppes av en [captcha](./captcha.md) som den først kan løse når alderen er nådd. |

Kontoen får en direktemelding med datoen den får tilgang til serveren. Utkastelser, karantener og utestengelser noteres i loggkanalen.

:::info
- «**Karantene til kravet er nådd**» krever en Jail-rolle, konfigurert i fanen «**Moderering**» > «**Sanksjoner**». Uten den tilbyr RaidProtect deg å konfigurere den eller å falle tilbake på «**Utesteng til kravet er nådd**»: kontoen forlater serveren, og utestengelsen oppheves automatisk på riktig dato.
- «**Hold tilbake ved inngangen**» krever en aktiv [captcha](./captcha.md).
:::

### 🎫 Bypass av minstealderen {#bypass-minage}

Bruk kommandoen: ```/bypass minage [user]```

Erstatt `[user]` med ønsket [ID](../guides/id.mdx), og brukeren får 10 minutter på seg til å bli med på serveren uten å bli stoppet av alderskravet. Du kan også bruke kommandoen uten å oppgi en bruker for å se den nåværende listen over brukere med bypass. Den opphever også karantenen til en konto som er for ny. `/unjail` opphever den ikke: den oppgir kommandoen som skal brukes.

## Ofte stilte spørsmål {#faq}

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
