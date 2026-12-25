---
title: "Installer RaidProtect på din Discord-server"
sidebar_label: Installation
description: "Installer RaidProtect på din Discord-server på få minutter: guiden /setup aktiverer de anbefalede beskyttelser, og /settings styrer resten."
keywords: ["installer", "invitér botten", "tilføj botten", "opsætning", "kom i gang", "første gang"]
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Installer RaidProtect på en Discord-server","description":"Installer og indstil beskyttelsesbotten RaidProtect med kommandoerne /setup og /settings.","step":[{"@type":"HowToStep","position":1,"name":"Kør /setup","text":"Skriv /setup i en kanal, hvor botten er aktiv, for at åbne installationsguiden."},{"@type":"HowToStep","position":2,"name":"Vælg beskyttelser","text":"Gå gennem sektionerne Generelt, Ankomster, Beskyttelse og Moderering. De beskyttelser, der anbefales til din server, er allerede afkrydset: justér dem."},{"@type":"HowToStep","position":3,"name":"Bekræft oversigten","text":"Botten viser en oversigt over, hvad den vil oprette, ændre og indstille. Klik på »Installér« for at anvende den."},{"@type":"HowToStep","position":4,"name":"Justér med /settings","text":"Brug /settings når som helst: betjeningspanelet samler indstillingerne i fem faner: Generelt, Ankomster, Beskyttelse, Moderering og Værktøjer."}]}).replace(/</g, '\\u003c')}</script>
</Head>

Har du lige tilføjet RaidProtect til din Discord-server? To kommandoer er nok til at indstille den: [`/setup`](#install) installerer de anbefalede beskyttelser på én gang, og med [`/settings`](#settings) kan du bagefter justere alt, når du vil. Er botten ikke på din server endnu? [Inviter den](https://raidprotect.bot/invite) først.

## <BotIcon name="Info" />Sådan kommer du i gang {#etapes}

Følg denne rækkefølge til en server, der starter fra nul:

1. **Tjek botens placering.** RaidProtect har brug for tilladelsen **Administrator** og en rolle på niveau med administratorernes: den kan ikke sanktionere medlemmer, der er [placeret over den](#hierarchy).
2. **Kør [`/setup`](#install)** og vælg de beskyttelser, der skal installeres. RaidProtect opretter logkanalen og de nødvendige kanaler og roller, efter at have vist dig en oversigt.
3. **Indstil ankomsterne** under fanen »**Ankomster**« i [`/settings`](#settings): [captcha](./features/captcha.md), [Auto RaidMode](./features/raid-mode.md) og [velkomst af nye medlemmer](./features/onboarding.md).
4. **Indstil sanktionerne** under fanen »**Moderering**«: [jail- og mute-rollerne](./features/sanctions.mdx). RaidProtects [logkanal](./features/moderation.mdx#logs) kan tjekkes under fanen »**Værktøjer**«.
5. **Indstil [anti-spam](./features/anti-spam.mdx)** under fanen »**Beskyttelse**«: en forudindstilling er nok til at komme i gang.

:::info Discord-community
Kun få indstillinger kræver Discords [Fællesskab-tilstand](./guides/community.md), som blokering af invitationer i Auto RaidMode og [lukning af DM](./features/dm-lock.mdx). Captchaen virker uden.
:::

## <BotIcon name="Succeed" />Installer beskyttelserne med /setup {#install}

<Command name="/setup" />

Guiden fører dig igennem sektion for sektion. Intet oprettes eller ændres før den afsluttende oversigt, undtagen sproget, som gælder, så snart du vælger det.

### Følg guiden {#recommended}

<Settings start="setup:0" />

1. <Anchor id="wizard" />Kør kommandoen `/setup`. Hvis RaidProtect mangler tilladelser, eller hvis roller står over dens egen, giver guiden besked. Når knappen »**Tjek igen**« vises, så ret det og klik på den.
2. Gå gennem sektionerne **Generelt**, **Ankomster**, **Beskyttelse** og **Moderering** med »**Næste**«. Afkryds de ønskede beskyttelser i hver. For at se alt på én skærm skal du klikke på »**Kompakt visning**«.
3. Klik på »**Fortsæt**« for at se en oversigt over, hvad der oprettes, ændres eller indstilles.
4. Klik på »**Installér**« for at anvende den.

Guiden afkrydser allerede de beskyttelser, der anbefales til din server, ud fra dens størrelse og om den er offentlig, er et fællesskab eller har et tag, og fortæller dig hvorfor. Her er, hvad hver sektion foreslår, og med hvilken startindstilling:

| Sektion | Beskyttelse | Startindstilling |
|---|---|---|
| **Generelt** | Serverens [sprog](./language.md) | Din Discord-servers sprog |
| | [Kommandoer via beskeder](./guides/prefix.md) | Præfiks `?` |
| **Ankomster** | [Auto RaidMode](./features/raid-mode.md) | 10 medlemmer på 10 sekunder |
| | [Captcha](./features/captcha.md) | Kanalen `#verificering` og rollen `@Ikke verificeret` |
| | [Minimumsalder for konti](./features/onboarding.md#minage) | 6 timer |
| | [Velkomstbesked](./features/onboarding.md#welcome-message) | I den kanal, du vælger |
| **Beskyttelse** | [Anti-spam](./features/anti-spam.mdx) | Aktiveret |
| | [Andre servere](./features/automod.md#servers) | Sletter invitationer til andre servere |
| | [HoneyPot](./features/honeypot.md) | En fældekanal |
| | [Forebyggende slowmode](./features/slowmode.md) <PremiumTag /> | I den kanal, du vælger |
| | [Lukning af DM](./features/dm-lock.mdx) | Aktiveret |
| **Moderering** | [Anmeldelser](./features/reports.md) | Aktiveret |
| | [Tag-rolle](./features/tag-role.md) | Rollen `@Tag` |

[DISCON](./features/discon.md) forklares også i guiden: den er altid aktiv, der er intet at installere. De [automatiske roller](./features/onboarding.md#autorole) er der derimod ikke: indstil dem under fanen »**Ankomster**« i `/settings`.

### Hvad RaidProtect ændrer på din server {#changes}

Ud over de valgte beskyttelser gør installationen følgende:

- **opretter kanalen `#raidprotect-logs`**, hvis den ikke findes, synlig for administratorerne og den person, der har tilføjet botten;
- **fjerner farlige tilladelser fra `@everyone`**: Administrator, Bandlys medlemmer, Smid medlemmer ud, Administrer server, kanaler, roller, beskeder, webhooks og tråde, Omtal `@everyone`, Sæt medlemmer på timeout.

Til sidst viser et overblik over [sikkerhedsauditten](./features/audit.md), hvad der stadig kan forbedres. Genveje lader dig teste captchaen, tilpasse velkomstbeskeden eller åbne alle indstillinger.

### Kør /setup igen senere {#rerun}

Du kan køre `/setup` igen på en server, der allerede er indstillet, eller for at genoptage et trin, der fejlede. De aktive beskyttelser er allerede afkrydset og gøres ikke om: det eksisterende captchapanel og den allerede aktive lukning af DM bevares.

:::warning Deaktiver en beskyttelse
At fjerne markeringen af en beskyttelse i `/setup` deaktiverer den ikke. For at slå den fra skal du gå via [`/settings`](#settings).
:::

## <BotIcon name="Settings" />Ændr indstillingerne med /settings {#settings}

<Command name="/settings" />

Kommandoen åbner RaidProtects betjeningspanel i en midlertidig besked, som kun du kan se.

### Betjeningspanelet {#menu}

Udforsk det herunder, knapperne kan klikkes:

<Settings start="home:arrivals" />

Hver linje viser indstillingens aktuelle værdi og en knap: »**Indstil**« åbner en dedikeret skærm, »**Rediger**« åbner et inputvindue. Hver ændring træder i kraft med det samme.

| Fane | Hvad du indstiller her |
|---|---|
| **Generelt** | [Sprog](./language.md), [kommandoer via beskeder](./guides/prefix.md), [tilladelser](./guides/prefix.md#permissions), serverens [tidszone](#timezone) og [rollehierarki](#hierarchy) |
| **Ankomster** | [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [minimumsalder for konti](./features/onboarding.md#minage), [automatiske roller](./features/onboarding.md#autorole) og [velkomstbesked](./features/onboarding.md#welcome-message) |
| **Beskyttelse** | [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [Automod](./features/automod.md) ([billedfilter](./features/scam-images.md), [links](./features/automod.md#links), [andre servere](./features/automod.md#servers) og [filtyper](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [forebyggende slowmode](./features/slowmode.md), [Authentication Manager](./features/authentication-manager.mdx) og [lukning af DM](./features/dm-lock.mdx) |
| **Moderering** | [Sanktioner](./features/sanctions.mdx), [moderationspolitikker](./features/sanctions.mdx#escalation), [dobbeltkonti](./features/alt-accounts.md) (Identity Update, eksperiment forbeholdt Premium-servere), [serverlogs](./features/logs.md), [anmeldelser](./features/reports.md) og [transparens](./features/transparency.md) |
| **Værktøjer** | [Sikkerhedskopier](./features/backup.md), [tag-rolle](./features/tag-role.md), [kanallås](./features/channel-lock.md), [rolle for tjeneste](./features/moderation.mdx#onduty), [RaidProtect-logs](./features/moderation.mdx#logs) og caching af beskeder |

Skærme forbeholdt [Premium](/premium) kan stadig ses. Efter en opdatering markerer et mærke **Ny** i to uger de indstillinger, der netop er kommet til, og deres fane, indtil du har åbnet den.

<details>
<summary>En knap er nedtonet, eller en handling afvises</summary>

`/settings` åbner, selv om RaidProtect mangler tilladelserne **Administrer kanaler** eller **Administrer roller**. Hver handling, der har brug for dem (»**Opret en til mig**«, aktivering af captchaen eller valg af dens kanal, kanalen til HoneyPot, jail og anmeldelser), afviser så og nævner de manglende tilladelser.

På captchaskærmen er kanalvælgeren og knapperne »**Opret**« og »**Aktivér**« nedtonede, indtil RaidProtect har **Smid medlemmer ud** og **Administrer roller**.

</details>

### Rollehierarki {#hierarchy}

Discord lader kun en bot administrere roller, der står under dens højeste rolle. Står en rolle over RaidProtect, kan botten hverken give eller fjerne den og heller ikke sanktionere et medlem, der har den. Skærmen »**Hierarki**« viser de berørte roller:

<SettingsPath to={['Generelt', 'Hierarki']} />

Klik på »**Tjek**«.

<Settings start="hierarchy" />

Skærmen viser placeringen af RaidProtects højeste rolle og derefter:

- **Indstillinger, der ikke kan virke**: de roller over RaidProtect, som den alligevel skal give eller fjerne, som jailrollen eller en automatisk rolle, med den indstilling, der bruger dem.
- **Roller over RaidProtect**: hver med sit antal medlemmer. RaidProtect kan ikke sanktionere disse medlemmer.
- **Roller styret af en integration**: dem fra en bot, boosts eller et abonnement. Ingen giver dem manuelt; over RaidProtect forhindrer de kun, at den kan sanktionere de medlemmer, der har dem.

**For at rette det** skal du åbne Serverindstillinger > Roller og trække RaidProtects rolle over de roller, den skal administrere. Klik derefter på »**Tjek igen**«. »**Sådan flytter du RaidProtect op**« minder om disse trin.

:::info
Du kan kun flytte en rolle til under din egen højeste rolle, medmindre du er serverens ejer.
:::

### Tidszone {#timezone}

<SettingsPath to={['Generelt', 'Tidszone']} />

Den bruges til alt, hvad RaidProtect udsender på faste tidspunkter, som [transparensoversigterne](./features/transparency.md#recaps). Klik på »**Rediger**«, og vælg derefter din UTC-forskydning, eller indtast et tidszone-id som `Europe/Paris`, så sommertid håndteres automatisk. Uden indstilling er serveren i UTC.

### Nulstil en indstilling {#reset}

Åbn indstillingen i `/settings`, og klik på »**Nulstil**«. Den nulstilles med det samme, uden bekræftelse. Kun destruktive handlinger, som sletning af captchaen, beder dig om at bekræfte.

### Tilpas botten <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

Knappen »**Tilpas**« nederst i betjeningspanelet ændrer RaidProtects udseende på din server: kaldenavn, avatar, banner, skrifttype, effekt og farver på kaldenavnet.

De accepterede billeder er PNG, JPEG, GIF eller WebP, op til 10 MB. Hvis Premium ophører, vender avatar, banner og kaldenavnets stil tilbage til RaidProtects; kaldenavnet bevares.

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />Hvilken indstilling passer til din server? {#quelle-config}

Guiden `/setup` dækker allerede det vigtigste. For at komme videre, eller for at forberede din installation med en AI, så start ud fra det, der bekymrer dig:

| Dit problem | Det, du skal indstille |
|---|---|
| [Raids](/learn/discord-raid): bølger af konti, der dukker op på én gang | [Auto RaidMode](./features/raid-mode.md) blokerer eller filtrerer ankomster, mens angrebet varer. Med [DISCON](./features/discon.md) kan du stramme hele serveren til med ét klik. |
| [Spam](/learn/spam-discord), reklamer, svindellinks | [Anti-spam](./features/anti-spam.mdx) sanktionerer automatisk. [HoneyPot](./features/honeypot.md) fanger spamkonti i en fælde. |
| [Bots](/learn/self-bot), der tilmelder sig i massevis | [Captchaen](./features/captcha.md) får hver ny ankomst til at bevise, at vedkommende er et menneske. [Minimumsalderen for konti](./features/onboarding.md#minage) holder konti oprettet i går ude. |
| Billedsvindel (falske giveaways, phishing) | [Billedfilteret](./features/scam-images.md) opdager og sletter dem. |
| Risiko for et [nuke](/learn/discord-nuke) eller hackede staff-konti | Anvend [mindste privilegium](/learn/least-privilege), og brug [Authentication Manager](./features/authentication-manager.mdx). |
| Et fællesskab, der kan hjælpe dig med at moderere | Aktivér [anmeldelser](./features/reports.md). |

Justér derefter [sanktionerne](./features/sanctions.mdx) (udsmidning, timeout, bandlysning, jail) til din server.

Har du et problem med indstillingerne? Se [fejl og problemer](./guides/malfunctions.md), eller kom ind på vores [supportserver](https://raidprotect.bot/discord).

## Ofte stillede spørgsmål {#faq}

### Hvordan tilføjer man RaidProtect til en Discord-server?

[Inviter RaidProtect](https://raidprotect.bot/invite) fra vores officielle websted, giv den tilladelsen Administrator, og kør derefter `/setup`. Kopier af botten cirkulerer under samme navn: brug ikke noget andet link.

### Hvem kan bruge /setup og /settings?

De to kommandoer er forbeholdt serverens administratorer.

### Hvorfor har RaidProtect brug for tilladelsen Administrator?

Den giver botten mulighed for automatisk at moderere alle dine kanaler. Placér også dens rolle på niveau med administratorernes: Discord lader den ikke sanktionere et medlem, hvis rolle står over dens egen.

### Hvordan deaktiverer man en funktion i RaidProtect?

Åbn `/settings`, gå til funktionens fane, og deaktivér den. Det er ikke nok at køre `/setup` igen og fjerne markeringen af beskyttelsen.
