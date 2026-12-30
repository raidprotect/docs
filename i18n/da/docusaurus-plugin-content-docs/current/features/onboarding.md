---
title: "Velkomstbesked og automatiske roller på Discord"
heading: "Ankomster: byd nye medlemmer velkommen og screen dem"
sidebar_label: Ankomster og velkomst
description: "Byd nye medlemmer velkommen på din Discord-server med en besked og et kort, giv dem en automatisk rolle, og filtrér helt nye konti."
keywords: ["velkomstbesked", "joinbesked", "farvelbesked", "autorole", "automatisk rolle", "kontoalder", "nye konti", "profilbillede"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Et nyt medlem på din Discord-server skal føle sig ventet og have den rigtige rolle, uden at nogen i teamet skal røre en finger. RaidProtect sender en **velkomstbesked** med et kort i medlemmets navn og giver vedkommende de **automatiske roller**. Det kontrollerer også de **bots**, der tilføjes, og holder **konti oprettet til lejligheden** ude, som ofte bruges ved [raids](/learn/discord-raid).

<InBrief>

- <BotIcon name="User" />**Hvad det bruges til:** at byde hvert nyt medlem velkommen, give vedkommende roller og afvise for nye konti.
- <BotIcon name="Time" />**Som standard:** ingen velkomstbesked, før du har valgt en kanal.
- <BotIcon name="Settings" />**Hvor du indstiller det:** <SettingsPath to={['Ankomster']} />, ved siden af [captchaen](./captcha.md) og [Auto RaidMode](./raid-mode.md).

</InBrief>

## <BotIcon name="User" />Hvad sker der, når et medlem kommer ind? {#working}

RaidProtect kontrollerer først kontoen og byder den derefter velkommen. En afvist konto får derfor hverken automatisk rolle eller velkomstbesked.

1. **Det kontrollerer ankomsten.** [Raidtilstanden](./raid-mode.md#action), [kontoens minimumsalder](#minage) og derefter [captchaen](./captcha.md) gælder, hvis de er aktive.
2. **Det byder medlemmet velkommen.** Når medlemmet er lukket ind, får vedkommende sine [automatiske roller](#autorole) og sin [velkomstbesked](#welcome-message).

## <BotIcon name="ChannelText" />Velkomstbesked {#welcome-message}

Velkomstbeskeden sendes i den kanal, du vælger, når et medlem lukkes ind på serveren. Den indeholder din tekst, hvis du har skrevet en, og et **velkomstkort**, der genereres til hvert medlem: vedkommendes avatar, »Velkommen til« efterfulgt af serverens navn og vedkommendes medlemsnummer, uden botter.

<Settings start="welcome" />

### Aktivér velkomstbeskeden {#welcome-config}

1. Brug [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Ankomster**«.
3. Klik på »**Indstil**« ud for »**Velkomstbesked**«.
4. Under »**Velkomstkanal**« vælger du den tekstkanal, hvor beskeden skal sendes. Når du vælger en kanal, aktiveres beskeden.

Velkomstkanalen kan ikke være captchaens, jailens, HoneyPotens eller DISCON's kanal. Hvis kanalen slettes, nulstilles indstillingen.

Kontakten øverst til højre på skærmen aktiverer eller deaktiverer velkomstbeskeden. Et eksempel på beskeden vises under skærmen og opdateres ved hver ændring.

Knappen »**Fjern kanalen**«, der vises under vælgeren, når en kanal er valgt, fjerner den: beskeden postes så ikke længere offentligt, og kun velkomstkortet fra [captchaens Activity](./captcha.md#activity) forbliver aktivt.

:::info
For at finde botterne har RaidProtect brug for tilladelsen **Administrer server**. Uden den advarer skærmen for velkomstbeskeden dig, og kortets nummer samt `{server.human_count}` tæller også botterne med.
:::

### Tekst og variabler {#welcome-text}

<SettingsPath to={['Ankomster', 'Velkomstbesked', 'Beskedens indhold', 'Tekst']} />

Skriv din besked i »**Besked 1**« (højst 400 tegn pr. besked), og bekræft. Lad alle felter stå tomme for kun at sende kortet: beskeden sendes så uden tekst, og kortet og [knapperne](#welcome-buttons) vises alene, uden farvebjælken.

<SettingsModal name="welcomeText" />

**Flere tilfældigt valgte beskeder:** udfyld også »**Besked 2**« for at variere velkomsten. Hver ankomst får en af de udfyldte beskeder, valgt tilfældigt, og eksemplet på skærmen viser den første. Du har 2 beskeder i den gratis version og 4 med [Premium](/premium) (»**Besked 3 (Premium)**« og »**Besked 4 (Premium)**«).

Så længe du aldrig har indstillet en tekst, bruger beskeden standardteksten, »Velkommen `{user.mention}` til **`{server.name}`**! 🎉«, på serverens sprog. Du kan bruge disse variabler:

| Variabel | Erstattes af |
|---|---|
| `{user.mention}` | Medlemmets omtale |
| `{user.name}` | Vedkommendes brugernavn |
| `{user.displayname}` | Vedkommendes visningsnavn |
| `{user.id}` | Vedkommendes [ID](../guides/id.mdx) |
| `{user.created}` | Datoen for oprettelsen af vedkommendes konto, relativt (for eksempel »for 3 år siden«) |
| `{server.name}` | Serverens navn |
| `{server.member_count}` | Antallet af medlemmer på serveren |
| `{server.human_count}` | Antallet af medlemmer på serveren, uden botter |
| `{server.id}` | Serverens ID |

:::tip
`{user.created}` hjælper dit team med at opdage en konto, der er oprettet samme dag, med et enkelt blik, for eksempel: »Velkommen `{user.mention}`, konto oprettet `{user.created}`.«
:::

### Udseende {#welcome-look}

<SettingsPath to={['Ankomster', 'Velkomstbesked', 'Beskedens indhold', 'Udseende']} />

Knappen »**Udseende**« åbner et vindue med to indstillinger:

<SettingsModal name="welcomeLook" />

| Indstilling | Valg |
|---|---|
| »**Beskedens format**« | »**Embed**« *(standard)*: det klassiske format, teksten og kortet i en embed. »**Komponenter V2**«: teksten, kortet og knapperne i én blok, med Discords nye layout. |
| »**Kortets baggrund**« | »**RaidProtect**« *(standard)*: RaidProtects farveovergang. »**Ensfarvet lys**« eller »**Ensfarvet mørk**«: en ensfarvet baggrund uden farveovergang. »**Brugerdefineret farve**« (<PremiumTag />): den farve, du selv vælger, med farvevælgeren »**Baggrundsfarve (premium)**«. |

Uden Premium gemmes en brugerdefineret farve ikke, men dine andre valg gemmes.

### Indstillinger {#welcome-mention}

<SettingsPath to={['Ankomster', 'Velkomstbesked', 'Indstillinger']} />

Linjen »**Indstillinger**« opsummerer beskedens indstillinger. Klik på »**Indstil**« for at ændre dem i et vindue:

<SettingsModal name="welcomeOptions" />

- »**Omtal medlemmet**«, afkrydset som standard: omtalen giver medlemmet en notifikation, når velkomstbeskeden postes. Den omtaler kun nyankomne, aldrig `@everyone` eller roller.
- »**Slet velkomsten, hvis medlemmet hurtigt går igen**«, ikke afkrydset som standard: hvis medlemmet forlader serveren inden for 30 minutter (24 timer med [Premium](/premium)), slettes velkomstbeskeden. Samlede afgange, for eksempel efter et raid, behandles sammen.

### Knapper {#welcome-buttons}

<SettingsPath to={['Ankomster', 'Velkomstbesked', 'Administrer knapper']} />

Du kan tilføje knapper under beskeden, der fører til en kanal på serveren, for eksempel »Læs reglerne«. Vælg »**Tilføj en knap**«, giv den et navn, og vælg den kanal, der skal kobles til.

Du kan også give den en **emoji**: en standardemoji eller en emoji fra denne server (`<:navn:id>`, `:navn:` eller dens id). En ugyldig emoji forhindrer ikke gemningen: knappen oprettes uden emoji.

For at ændre eller slette en knap skal du vælge den på samme liste.

Hvis din server har en serverguide (Server Guide) med handlinger, tilbyder »**Administrer knapper**« også »**Tilføj fra serverguiden**« (»Overtager handlingerne fra din serverguide«). Et vindue »**Knapper fra serverguiden**« viser guidens handlinger: hver afkrydset handling bliver til en knap til sin kanal, med sin titel og sin emoji. En knap, der allerede findes til den samme kanal, erstattes. Det samlede antal holdes inden for grænsen nedenfor: ud over den gemmes intet, og en besked angiver maksimum.

**Grænser:** 2 knapper i den gratis version, 4 knapper i [premium](/premium)-versionen. Hvis Premium udløber, vises kun de første 2 knapper.

### Farve <span className="badge-premium">Premium</span> {#welcome-color}

<PremiumCard only compact>

Giv velkomstbeskeden din egen farve: bjælken til venstre og kortet får samme nuance.

Under »**Beskedens indhold**« klikker du på »**Farve**« og tager en farve fra listen eller vælger din egen med »**Brugerdefineret farve**«.

Vælger du ikke noget, får beskeden farven fra din [tilpassede bot](/premium), ellers standardfarven.

</PremiumCard>

### Tilstrømning og raids {#welcome-raid}

- **Gruppering:** når mange medlemmer ankommer samtidig, grupperes ankomsterne, så kanalen ikke oversvømmes.
- **Pause under et raid:** så længe RaidProtects [raidtilstand](./raid-mode.md) eller [Join lock](./join-lock.mdx) er aktiv, sendes ingen velkomstbesked.

## <BotIcon name="Role" />Automatiske roller {#autorole}

De automatiske roller gives til hvert nyt medlem, så snart vedkommende ankommer, eller efter at [captchaen](./captcha.md) er bestået, hvis den er aktiv. De erstatter captchaens tidligere automatiske rolle, hvis indstilling er overtaget automatisk.

<SettingsPath to={['Ankomster', 'Automatiske roller']} />

Vælg en eller flere roller. Klik på »**Nulstil**« for at fjerne alle automatiske roller.

<Settings start="autorole" />

**Grænser:** 3 roller i den gratis version, 10 roller i [premium](/premium)-versionen.

**Vælg roller uden tilladelser:** en rolle, der gives ved ankomsten, bør ikke give nogen beføjelser. RaidProtect afviser:

- roller, der administreres af en integration
- roller, der står over dens egen eller din
- roller, der giver en modereringstilladelse
- captchaens rolle for ikke-verificerede.

Det advarer dig, hvis en valgt rolle senere får tilladelser. Når en valgt rolle har afviste tilladelser, foreslår fejlboksen en knap »**Fjern disse tilladelser**« (»**Ret @rolle**«, hvis der er flere roller), som fjerner dem for dig. Betingelserne er de samme som for [Tag-rollen](./tag-role.md): tilladelsen **Administrer roller**, en rolle placeret højere og ingen tilladelse, som du ikke selv har.

:::warning
Hvis din server bruger en anden bot til sin automatiske rolle, kan den give rollen før captchaen. Erstat den med RaidProtects automatiske roller.
:::

## <BotIcon name="Bots" />Botters ankomst {#bots}

RaidProtects **antibot** kontrollerer de bots, der kommer ind på din server.

<SettingsPath to={['Ankomster', 'Bots']} />

- **Botroller:** gives til hver bot, så snart den kommer, **i stedet for** de [automatiske roller](#autorole). Uden en valgt rolle får botterne de automatiske roller. **Grænser:** 1 rolle i den gratis version, 15 med [Premium](/premium).
- **Smid ikke-godkendte bots ud:** hver tilføjet bot smides ud, medmindre den er [godkendt](#bypass-bot) på forhånd. Deaktiveret som standard.
- **Håndtering af botters ankomst:** hvem der kan aktivere eller deaktivere udsmidningen og godkende en bot med `/bypass bot`.

| Håndtering af botters ankomst | Hvem der kan gøre det |
|---|---|
| »**Kun ejeren**« | Serverens ejer. |
| »**Godkendte administratorer**« | Medlemmer med tilladelsen Administrator og en åben [Authentication Manager](./authentication-manager.mdx)-session på serveren. |
| »**Administratorer**« | Medlemmer med tilladelsen Administrator, uden session. |

Som standard er det kun ejeren på de servere, der allerede havde RaidProtect, og de godkendte administratorer på de nye. Serverens ejer kan det altid, og kun vedkommende ændrer denne indstilling.

For botroller afviser RaidProtect roller, der administreres af en integration, dem der står over dens egen eller din, og dem der giver tilladelsen **Administrator**. En rolle med en modereringstilladelse accepteres med en advarsel: forbehold den til betroede bots.

### Godkend en bot {#bypass-bot}

<Command name="/bypass bot [bot]" />

Denne kommando følger [håndteringen af botters ankomst](#bots): som standard skal du være serverens ejer eller en godkendt administrator. Erstat `[bot]` med den bot, der skal godkendes: den kan komme ind på serveren **én gang** inden for de næste 10 minutter uden at blive smidt ud. Uden bot viser kommandoen de bots, der er godkendt lige nu. Hver godkendelse noteres i dine logs.

:::info
RaidProtect har brug for tilladelsen »**Smid medlemmer ud**« og en rolle over botens for at smide den ud. Ellers angiver loggen det, og botten bliver.
:::

## <BotIcon name="Calendar" />Kontoens minimumsalder {#minage}

Raids bruger ofte konti, der er oprettet lige før. Kræv en minimumsalder for nye medlemmers Discord-konti: konti, der er for nye, smides ud eller sættes på pause. Filteret gælder ved hver ankomst, ikke kun under et raid.

<SettingsPath to={['Ankomster', 'Minimumsalder for konto']} />

1. Under »**Minimumsalder for konto**« vælger du 2 timer, 12 timer, 1 dag eller 2 dage eller en »**Tilpasset værdi**« (for eksempel `0y 3d 1h`, højst 10 år).
2. Under »**Handling**« vælger du, hvad der sker med for nye konti.

For at deaktivere filteret skal du klikke på »**Nulstil**«. RaidProtect har brug for tilladelsen `KICK_MEMBERS`.

<Settings start="minage" />

### Handlinger {#minage-action}

| Handling | Virkning på en for ny konto |
|---|---|
| »**Smid ud**« (standard) | Kontoen smides ud ved hvert forsøg, så længe den er for ny. |
| »**Karantæne, indtil kontoen har den krævede alder**« | Kontoen kommer ind uden at se noget af serveren (via [Jail-rollen](./sanctions.mdx#jail)) og slippes ud af karantæne, så snart den har den krævede alder, på den angivne dato. |
| »**Hold tilbage ved indgangen**« | Kontoen fastholdes på en [captcha](./captcha.md), som først kan løses, når alderen er nået. |

Kontoen får en direkte besked med den dato, hvor den får adgang til serveren. Udsmidninger, karantæner og bandlysninger noteres i logkanalen.

To handlinger kræver en anden indstilling:

- »**Karantæne, indtil kontoen har den krævede alder**« kræver en Jail-rolle, der er indstillet under fanen »**Moderering**« > »**Sanktioner**«. Uden den foreslår RaidProtect at indstille den eller i stedet at vælge »**Bandlys, indtil kontoen har den krævede alder**«: kontoen forlader serveren, og bandlysningen ophæves automatisk på den rigtige dato.
- »**Hold tilbage ved indgangen**« kræver en aktiv [captcha](./captcha.md).

### Godkend en for ny konto {#bypass-minage}

<Command name="/bypass minage [user]" />

Erstat `[user]` med medlemmets [ID](../guides/id.mdx): vedkommende har 10 minutter til at komme ind på serveren uden at blive blokeret af minimumsalderen. Uden bruger viser kommandoen listen over de brugere, der er godkendt lige nu.

Kommandoen ophæver også karantænen for en for ny konto. `/unjail` ophæver den ikke: den angiver, hvilken kommando du skal bruge.

## Ofte stillede spørgsmål {#faq}

### Hvordan sætter jeg en velkomstbesked op på Discord?

Med RaidProtect kører du `/settings`, åbner fanen »**Ankomster**« og klikker på »**Indstil**« ud for »**Velkomstbesked**«. Vælg en kanal: beskeden aktiveres med en standardtekst og et kort i medlemmets navn. Derefter kan du ændre [teksten](#welcome-text), [udseendet](#welcome-look) og [knapperne](#welcome-buttons).

### Hvordan giver jeg automatisk en rolle til nye medlemmer på Discord?

Åbn fanen »**Ankomster**« i `/settings`, klik på »**Indstil**« ud for »**Automatiske roller**«, og vælg rollerne. Hvert nyt medlem får dem, så snart vedkommende kommer ind, eller efter at [captchaen](./captcha.md) er bestået, hvis den er aktiv.

### Hvorfor sendes velkomstbeskeden ikke?

Kontrollér, at kontakten er aktiveret, og at en kanal er valgt: hvis kanalen er slettet, nulstilles indstillingen. Med en captcha sendes beskeden først, når captchaen er bestået. Den sættes også på pause under et raid eller en [Join lock](./join-lock.mdx).

### Hvordan forhindrer jeg, at der tilføjes bots på en Discord-server?

Aktivér »**Smid ikke-godkendte bots ud**« i indstillingerne for [botters ankomst](#bots): hver tilføjet bot smides ud, medmindre du har godkendt den på forhånd med `/bypass bot [bot]`.

### Er velkomstbeskeden gratis?

Ja, med kortet, 2 tilfældigt valgte beskeder og 2 knapper. [Premium](/premium) giver 4 beskeder og 4 knapper og tilføjer beskedens farve og en tilpasset farve til kortets baggrund.

### Hvornår sendes velkomstbeskeden?

Når medlemmet lukkes ind: så snart vedkommende ankommer, hvis captchaen ikke gælder, ellers efter at captchaen er bestået. Den sendes ikke under et raid eller en Join lock.

### Kan man fjerne velkomstkortet?

Nej, velkomstkortet er vedhæftet hver velkomstbesked. Du kan til gengæld ændre dets baggrund under [Udseende](#welcome-look): RaidProtects farveovergang, en ensfarvet lys eller mørk baggrund eller en farve, du selv vælger, med Premium.

### Hvor mange automatiske roller kan man give?

3 roller i den gratis version og 10 med Premium. Roller, der har en modereringstilladelse, afvises.

### Gives de automatiske roller før captchaen?

Nej. Når captchaen gælder for medlemmet, gives vedkommendes automatiske roller efter, at captchaen er bestået.

### Hvilken minimumsalder skal man vælge?

En værdi fra nogle få timer til 1 dag er nok til at afvise de fleste konti, der er oprettet til et raid, uden at genere de rigtige medlemmer. [Kommandoen `/setup`](../setup.md) indstiller 6 timer som standard.

### Bliver en for ny konto bandlyst?

Nej, ikke som standard: den smides ud ved hvert forsøg. Du kan også sætte den i karantæne, indtil kontoen har den krævede alder, eller holde den tilbage bag captchaen. Den midlertidige bandlysning er kun en reserveløsning, når Jail-rollen ikke er indstillet.
