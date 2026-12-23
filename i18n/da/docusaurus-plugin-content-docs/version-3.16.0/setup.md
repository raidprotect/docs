---
title: Installation
description: "Installér og indstil RaidProtect på din Discord-server på få minutter med guiden /setup og derefter betjeningspanelet /settings."
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Indstil RaidProtect på en Discord-server","description":"Installér og indstil beskyttelsesbotten RaidProtect med kommandoerne /setup og /settings.","step":[{"@type":"HowToStep","position":1,"name":"Kør /setup","text":"Skriv /setup i en kanal, hvor botten er aktiv, for at åbne installationsguiden."},{"@type":"HowToStep","position":2,"name":"Vælg modulerne","text":"Vælg de funktioner, der skal installeres, i menuen »Vælg de moduler, der skal installeres«, og klik derefter på »Aktivér«."},{"@type":"HowToStep","position":3,"name":"Godkend oversigten","text":"Botten viser en oversigt over, hvad den vil oprette og aktivere. Klik på »Aktivér« igen for at anvende det."},{"@type":"HowToStep","position":4,"name":"Finjuster med /settings","text":"Brug /settings når som helst: betjeningspanelet samler indstillingerne i fem faner: Generelt, Ankomster, Beskyttelse, Moderering og Værktøjer."}]}).replace(/</g, '\\u003c')}</script>
</Head>

RaidProtect indstilles med to kommandoer: [`/setup`](#install), en guide, der installerer de vigtigste beskyttelser på én gang, og [`/settings`](#settings), betjeningspanelet, hvor du justerer alt det andet, når som helst. Denne vejledning forklarer, hvordan du bruger dem.

## Hvor skal du starte {#etapes}

Til en server, der starter fra bunden, anbefaler vi denne rækkefølge:

1. **Kør [`/setup`](#install)** og vælg de moduler, der skal installeres. RaidProtect opretter logkanalen og de nødvendige kanaler og roller og anvender derefter ændringerne efter en oversigt.
2. **Åbn fanen »Ankomster« i [`/settings`](#settings)**: indstil [captchaen](./features/captcha.md), [Auto RaidMode](./features/raid-mode.md) og [modtagelsen af nye medlemmer](./features/onboarding.md).
3. **Åbn fanen »Moderering«**: kontrollér logkanalen og [sanktionerne](./features/sanctions.mdx) (rollerne til jail og mute).
4. **Indstil [antispam](./features/anti-spam.mdx)** i fanen »Beskyttelse«: en forudindstilling er nok til at komme i gang.

:::info Discord-community
Discords [Community-tilstand](./guides/community.md) kræves kun af nogle få indstillinger, som blokeringen af invitationer i Auto RaidMode og [lukningen af DM](./features/dm-lock.mdx). Captchaen virker uden.
:::

## Guidet installation {#install}

Kommandoen `/setup` er forbeholdt administratorer. Den installerer på én gang de moduler, du vælger, med gennemprøvede standardværdier, som du bagefter kan justere i `/settings`.

### 🔧 Vælg modulerne {#recommended}

1. Kør kommandoen `/setup`.
2. Vælg de ønskede funktioner i menuen »**Vælg de moduler, der skal installeres**«: Beskedkommandoer, Auto RaidMode, Captcha, Minimumsalder for konto, Anti-spam, Anmeldelser, Tagrolle, Lukning af DM og HoneyPot. Moduler, der allerede er aktive, er forhåndsvalgt.
3. Klik på »**Aktivér**«.
4. Botten opsummerer, hvad den vil oprette eller genbruge. Klik på »**Aktivér**« igen for at anvende det, eller på »**Tilbage**« for at ændre valget.

<Settings start="setup" />

Når du bekræfter, gør RaidProtect følgende:

- opretter kanalen `#raidprotect-logs`, hvis den ikke findes, synlig for administratorer og den person, der tilføjede botten.
- fjerner farlige tilladelser fra `@everyone` (Administrator, Bandlys medlemmer, Smid medlemmer ud, Administrer server, administration af kanaler, roller, beskeder, webhooks og tråde, Omtal @everyone, @here og alle roller, Sæt medlemmer på timeout).
- aktiverer hvert valgt modul med dets standardværdier: præfikset `?`, Auto RaidMode ved 10 medlemmer på 10 sekunder, captcha med kanalen `#verificering` og rollen `@Ikke verificeret`, minimumsalder på 6 timer, anti-spam og anmeldelser aktiveret, rollen `@Tag`, lukning af DM og fældekanalen til [HoneyPot](./features/honeypot.md).

:::tip Deaktivér et modul
Hvis du fjerner markeringen af et modul i `/setup`, deaktiveres det ikke. Brug [`/settings`](#settings) for at slå en funktion fra.
:::

[De automatiske roller og velkomstbeskeden](./features/onboarding.md) er ikke en del af guiden: indstil dem i fanen »**Ankomster**« i `/settings`.

### 🧭 Ny installationsguide {#wizard}

En ny `/setup`-guide erstatter modullisten med et guidet forløb:

- **Sektion for sektion**: Generelt (med serverens sprog), Ankomster, Beskyttelse og Moderering, ét trin ad gangen. En **kompakt visning** samler det hele på én skærm, med ét klik.
- **Tilpassede forslag**: alt efter serverens størrelse, om den er offentlig, er en community-server eller har et tag, forhåndsvælger guiden de anbefalede beskyttelser og forklarer hvorfor.
- **Flere moduler**: [velkomstbeskeden](./features/onboarding.md#welcome-message) (med sin kanal), filteret [Andre servere](./features/automod.md#servers), som sletter invitationer til andre servere, og den [forebyggende langsomme tilstand](./features/slowmode.md) ([Premium](/da/premium)) i den kanal, du vælger. [DISCON](./features/discon.md) forklares også her: det er altid aktivt, uden at du installerer noget.
- **Et tjek, før du begynder**: den påpeger de tilladelser, RaidProtect mangler, og de roller, der står over dens egen, med en knap »**Tjek igen**«.
- **En oversigt** over, hvad der bliver oprettet, ændret eller indstillet. Intet anvendes før »**Installér**«.
- **En server, der allerede er indstillet, tjekkes, men gøres ikke om**: captchapanelet, der er på plads, og den lukning af DM, der allerede er aktiv, bevares.
- **Og bagefter**: et eksempel på [sikkerhedsauditten](./features/audit.md) afslutter installationen med genveje til at teste captchaen, tilpasse velkomstbeskeden eller åbne alle indstillinger. Et trin, der mislykkedes, kan genoptages ved at køre `/setup` igen.

## Ændr indstillingerne {#settings}

Kommandoen `/settings` åbner RaidProtects betjeningspanel. Den er forbeholdt administratorer og vises som en midlertidig privat besked, som kun du kan se.

### 🔍 Betjeningspanelet {#menu}

Indstillingerne er ordnet i fem faner:

- **Generelt**: [sprog](./language.md), [beskedkommandoer](./guides/prefix.md), [tilladelser](./guides/prefix.md#permissions), serverens tidszone og [rollehierarkiet](#hierarchy).
- **Ankomster**: [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [minimumsalder for konto](./features/onboarding.md#minage), [automatiske roller](./features/onboarding.md#autorole) og [velkomstbesked](./features/onboarding.md#welcome-message).
- **Beskyttelse**: [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [Automod](./features/automod.md) ([billedfilter](./features/scam-images.md), [links](./features/automod.md#links), [andre servere](./features/automod.md#servers) og [filtypenavne](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [forebyggende langsom tilstand](./features/slowmode.md), [Authentification Manager](./features/authentication-manager.mdx) og [lukning af DM](./features/dm-lock.mdx).
- **Moderering**: [sanktioner](./features/sanctions.mdx), [alternative konti](./features/alt-accounts.md)\*, logs, [anmeldelser](./features/reports.md) og [gennemsigtighed](./features/transparency.md).
- **Værktøjer**: [tagrolle](./features/tag-role.md), [låsning af kanal](./features/channel-lock.md), [rolle for tjeneste](./features/moderation.mdx#onduty) og cachelagring af beskeder.

\* Er en del af Identity Update, under afprøvning og allerede tilgængelig i beta.

Hver linje viser indstillingens aktuelle værdi og en knap: »**Indstil**« åbner en dedikeret skærm, »**Rediger**« åbner et inputvindue. Hver ændring træder i kraft med det samme.

`/settings` åbner, selv om RaidProtect mangler tilladelserne **Administrer kanaler** eller **Administrer roller**. Hver handling, der har brug for dem (»**Opret en til mig**«, aktivering af captchaen eller valg af dens kanal, kanalen til HoneyPot, jail og anmeldelser), afviser så og nævner de manglende tilladelser. På captchaskærmen er kanalvælgeren og knapperne »**Opret**« og »**Aktivér**« nedtonede, indtil RaidProtect har **Smid medlemmer ud** og **Administrer roller**.

Efter en opdatering markerer et **Ny**-mærke i to uger de indstillinger, der netop er kommet til, samt deres fane, indtil du har åbnet den.

Udforsk betjeningspanelet nedenfor, knapperne kan klikkes på:

<Settings start="home:arrivals" />

:::info Premium-funktioner
Skærmene, der er forbeholdt [Premium](/da/premium), kan stadig ses.
:::

### 🕒 Tidszone {#timezone}

Tidszonen bruges til alt, hvad RaidProtect udgiver på et fast tidspunkt, som [gennemsigtighedsoversigterne](./features/transparency.md#recaps).

1. Kør kommandoen `/settings`.
2. Klik på »**Rediger**« ud for »**Tidszone**« i fanen »**Generelt**«.
3. Vælg din UTC-forskydning, eller skriv et tidszone-id som `Europe/Paris`, så sommertid håndteres automatisk.

Uden indstilling står serveren i UTC.

### 🪜 Rollehierarki {#hierarchy}

Discord lader kun en bot administrere roller, der står under dens højeste rolle. En rolle over RaidProtect kan den hverken give eller fjerne, og den kan heller ikke sanktionere et medlem, der har den. Skærmen »**Hierarki**« giver overblikket:

1. Kør kommandoen `/settings`.
2. Klik på »**Tjek**« ud for »**Hierarki**« i fanen »**Generelt**«.

<Settings start="hierarchy" />

Skærmen viser placeringen af RaidProtects højeste rolle og derefter:

- **Indstillinger, der ikke kan virke**: de roller over RaidProtect, som den alligevel skal give eller fjerne, som jailrollen eller en automatisk rolle, med den indstilling, der bruger dem.
- **Roller over RaidProtect**: hver med sit antal medlemmer. RaidProtect kan ikke sanktionere disse medlemmer.
- **Roller administreret af en integration**: dem fra en bot, boosts eller et abonnement. Ingen giver dem manuelt. Står de over RaidProtect, forhindrer de kun, at den sanktionerer de medlemmer, der har dem.

For at rette det skal du åbne Serverindstillinger > Roller, trække RaidProtects rolle op over de roller, den skal administrere, og derefter klikke på »**Tjek igen**«. »**Sådan flytter du RaidProtect op**« minder om disse trin.

:::info
Du kan kun flytte en rolle til under din egen højeste rolle, medmindre du er serverens ejer.
:::

### 🔄 Nulstil en indstilling {#reset}

1. Gå til den ønskede indstilling.
2. Klik på »**Nulstil**«.

Nulstillingen anvendes med det samme, uden bekræftelse. Kun destruktive handlinger, som sletning af captchaen, beder dig om at bekræfte.

### 🎨 Tilpas botten <span className="badge-premium">Premium</span> {#customize}

Knappen »**Tilpas**« nederst i betjeningspanelet ændrer RaidProtects udseende på din server: kaldenavn, avatar, banner, skrifttype, effekt og farver på kaldenavnet.

<Settings start="customize" />

De accepterede billeder er i PNG, JPEG, GIF eller WebP, op til 10 MB. Hvis Premium udløber, vender avataren, banneret og kaldenavnets stil tilbage til RaidProtects egne. Kaldenavnet bevares.

## Hvilken indstilling passer til din server? {#quelle-config}

Guiden `/setup` dækker allerede det vigtigste. Hvis du starter fra bunden, eller hvis du forbereder din installation med en AI, så find det, der svarer til din server: hvert behov peger på den funktion, der løser det.

- **[Raids](/da/learn/discord-raid), bølger af konti, der vælter ind på én gang**: [Auto RaidMode](./features/raid-mode.md) blokerer eller filtrerer ankomsterne, mens angrebet varer, og med [DISCON](./features/discon.md) kan du skærpe hele serveren med ét klik.
- **[Spam](/da/learn/spam-discord), reklamer, svindellinks**: [anti-spam](./features/anti-spam.mdx) sanktionerer automatisk, og [HoneyPot](./features/honeypot.md) fanger spamkonti i en fælde.
- **[Bots](/da/learn/self-bot), der tilslutter sig i massevis**: [captchaen](./features/captcha.md) får hver nyankommen til at bevise, at vedkommende er et menneske, og [minimumsalder for konto](./features/onboarding.md#minage) holder konti, der er oprettet i går, ude.
- **Svindel med billeder** (falske giveaways, phishing): [billedfilteret](./features/scam-images.md) opdager og sletter dem.
- **En risiko for [nuke](/da/learn/discord-nuke) eller kaprede konti hos staben**: brug [princippet om mindste privilegium](/da/learn/least-privilege) og [Authentification Manager](./features/authentication-manager.mdx).
- **Et fællesskab, der kan hjælpe dig med at moderere**: aktivér [anmeldelser](./features/reports.md).

Justér derefter [sanktionerne](./features/sanctions.mdx) (udsmidning, timeout, bandlysning, jail) til din server.

:::info Et problem med indstillingerne?
Hvis du løber ind i et problem, så se afsnittet [Fejlfunktioner](./guides/malfunctions.md), eller kom ind på vores [supportserver](https://raidprotect.bot/discord) for at få hjælp.
:::
