---
title: "Installer RaidProtect på Discord-serveren din"
sidebar_label: Installasjon
description: "Installer RaidProtect på Discord-serveren din på noen minutter: veiviseren /setup slår på de anbefalte beskyttelsene, og /settings styrer resten."
keywords: ["installere", "invitere boten", "legge til boten", "sette opp", "konfigurere", "kom i gang"]
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Installere RaidProtect på en Discord-server","description":"Installer og sett opp beskyttelsesboten RaidProtect med kommandoene /setup og /settings.","step":[{"@type":"HowToStep","position":1,"name":"Kjør /setup","text":"Skriv /setup i en kanal der boten er aktiv for å åpne installasjonsveiviseren."},{"@type":"HowToStep","position":2,"name":"Velg beskyttelsene","text":"Gå gjennom seksjonene Generelt, Ankomster, Beskyttelse og Moderasjon. De anbefalte beskyttelsene for serveren din er allerede avkrysset: juster dem."},{"@type":"HowToStep","position":3,"name":"Bekreft oppsummeringen","text":"Boten viser en oppsummering av det den skal opprette, endre og stille inn. Klikk på «Installer» for å bruke den."},{"@type":"HowToStep","position":4,"name":"Juster med /settings","text":"Bruk /settings når som helst: dashbordet samler innstillingene i fem faner, Generelt, Ankomster, Beskyttelse, Moderering og Verktøy."}]}).replace(/</g, '\\u003c')}</script>
</Head>

Har du nettopp lagt RaidProtect til på Discord-serveren din? To kommandoer er nok til å sette den opp: [`/setup`](#install) installerer de anbefalte beskyttelsene på én gang, og med [`/settings`](#settings) kan du justere alt etterpå, når du vil. Er ikke boten på serveren din ennå? [Inviter den](https://raidprotect.bot/invite) først.

## <BotIcon name="Info" />Hvor du bør starte {#etapes}

For en server som starter fra null, følger du denne rekkefølgen:

1. **Sjekk plasseringen til boten.** RaidProtect trenger tillatelsen **Administrator** og en rolle på nivå med administratorenes: den kan ikke sanksjonere medlemmer som er [plassert over den](#hierarchy).
2. **Kjør [`/setup`](#install)** og velg beskyttelsene som skal installeres. RaidProtect oppretter loggkanalen, kanalene og rollene som trengs, etter at du har sett en oppsummering.
3. **Still inn ankomstene** i fanen «**Ankomster**» i [`/settings`](#settings): [captcha](./features/captcha.md), [Auto RaidMode](./features/raid-mode.md) og [mottak av nye medlemmer](./features/onboarding.md).
4. **Still inn sanksjonene** i fanen «**Moderering**»: [jail- og mute-rollene](./features/sanctions.mdx). RaidProtects [loggkanal](./features/moderation.mdx#logs) kontrollerer du i fanen «**Verktøy**».
5. **Still inn [anti-spam](./features/anti-spam.mdx)** i fanen «**Beskyttelse**»: en forhåndsinnstilling er nok til å komme i gang.

:::info Discord-fellesskap
Bare noen få innstillinger krever Discords [fellesskapsmodus](./guides/community.md), som blokkering av invitasjoner i Auto RaidMode og [stenging av DM-er](./features/dm-lock.mdx). Captcha fungerer uten.
:::

## <BotIcon name="Succeed" />Installer beskyttelsene med /setup {#install}

<Command name="/setup" />

Veiviseren guider deg seksjon for seksjon. Ingenting opprettes eller endres før den siste oppsummeringen, bortsett fra språket, som gjelder så snart du velger det.

### Følg veiviseren {#recommended}

<Settings start="setup:0" />

1. <Anchor id="wizard" />Kjør kommandoen `/setup`. Hvis RaidProtect mangler tillatelser, eller hvis roller ligger over RaidProtects egen, varsler veiviseren deg. Når en knapp «**Kontroller på nytt**» vises, retter du opp og klikker på den.
2. Gå gjennom seksjonene **Generelt**, **Ankomster**, **Beskyttelse** og **Moderasjon** med «**Neste**». Kryss av for beskyttelsene du vil ha i hver av dem. For å se alt på én skjerm klikker du på «**Kompakt visning**».
3. Klikk på «**Fortsett**» for å vise oppsummeringen av det som skal opprettes, endres eller stilles inn.
4. Klikk på «**Installer**» for å bruke den.

Veiviseren krysser allerede av for beskyttelsene som anbefales for serveren din, ut fra størrelsen, om den er offentlig, om den er et fellesskap eller har en tag, og forklarer hvorfor. Dette foreslår hver seksjon, og med hvilken startinnstilling:

| Seksjon | Beskyttelse | Startinnstilling |
|---|---|---|
| **Generelt** | Serverens [språk](./language.md) | Språket til Discord-serveren din |
| | [Meldingskommandoer](./guides/prefix.md) | Prefiks `?` |
| **Ankomster** | [Auto RaidMode](./features/raid-mode.md) | 10 medlemmer på 10 sekunder |
| | [Captcha](./features/captcha.md) | Kanalen `#verifisering` og rollen `@Ikke verifisert` |
| | [Minimumsalder på kontoen](./features/onboarding.md#minage) | 6 timer |
| | [Velkomstmelding](./features/onboarding.md#welcome-message) | I kanalen du velger |
| **Beskyttelse** | [Anti-spam](./features/anti-spam.mdx) | Slått på |
| | [Andre servere](./features/automod.md#servers) | Sletter invitasjoner til andre servere |
| | [HoneyPot](./features/honeypot.md) | En fellekanal |
| | [Forebyggende sakte modus](./features/slowmode.md) <PremiumTag /> | I kanalen du velger |
| | [Stenging av DM-er](./features/dm-lock.mdx) | Slått på |
| **Moderasjon** | [Rapporter](./features/reports.md) | Slått på |
| | [Tag-rolle](./features/tag-role.md) | Rollen `@Tag` |

[DISCON](./features/discon.md) forklares også i veiviseren: det er alltid aktivt, og det er ingenting å installere. [Automatiske roller](./features/onboarding.md#autorole) er derimot ikke med der: still dem inn i fanen «**Ankomster**» i `/settings`.

### Hva RaidProtect endrer på serveren din {#changes}

I tillegg til beskyttelsene du har valgt, gjør installasjonen følgende:

- **oppretter kanalen `#raidprotect-logs`** hvis den ikke finnes, synlig for administratorene og for personen som la til boten;
- **fjerner farlige tillatelser fra `@everyone`**: Administrator, Utesteng, Kast ut, Administrer server, kanaler, roller, meldinger, webhooker og tråder, Nevn `@everyone`, Gi timeout.

Til slutt viser en forhåndsvisning av [sikkerhetsrevisjonen](./features/audit.md) hva som fortsatt kan forbedres. Snarveier lar deg teste captchaen, tilpasse velkomstmeldingen eller åpne alle innstillingene.

### Kjør /setup igjen senere {#rerun}

Du kan kjøre `/setup` på nytt på en server som allerede er satt opp, eller for å ta opp igjen et trinn som mislyktes. De aktive beskyttelsene er allerede avkrysset og gjøres ikke om: captcha-panelet som er på plass og stengingen av DM-er som allerede er aktiv, beholdes.

:::warning Slå av en beskyttelse
Å fjerne avkryssingen av en beskyttelse i `/setup` slår den ikke av. For å slå den av går du via [`/settings`](#settings).
:::

## <BotIcon name="Settings" />Endre oppsettet med /settings {#settings}

<Command name="/settings" />

Denne kommandoen åpner RaidProtects dashbord, i en midlertidig melding som bare du ser.

### Dashbordet {#menu}

Utforsk det nedenfor, knappene kan klikkes:

<Settings start="home:arrivals" />

Hver linje viser innstillingens gjeldende verdi og en knapp: «**Konfigurer**» åpner en egen skjerm, «**Rediger**» åpner et inntastingsvindu. Alle endringer gjelder umiddelbart.

| Fane | Hva du stiller inn der |
|---|---|
| **Generelt** | Serverens [språk](./language.md), [meldingskommandoer](./guides/prefix.md), [tillatelser](./guides/prefix.md#permissions), [tidssone](#timezone) og [rollehierarki](#hierarchy) |
| **Ankomster** | [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [minimumsalder på kontoen](./features/onboarding.md#minage), [automatiske roller](./features/onboarding.md#autorole) og [velkomstmelding](./features/onboarding.md#welcome-message) |
| **Beskyttelse** | [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [AutoMod](./features/automod.md) ([bildefilter](./features/scam-images.md), [lenker](./features/automod.md#links), [andre servere](./features/automod.md#servers) og [filutvidelser](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [forebyggende sakte modus](./features/slowmode.md), [Authentication Manager](./features/authentication-manager.mdx) og [stenging av DM-er](./features/dm-lock.mdx) |
| **Moderering** | [Sanksjoner](./features/sanctions.mdx), [moderasjonspolicyer](./features/sanctions.mdx#escalation), [doble kontoer](./features/alt-accounts.md) (Identity Update, eksperiment forbeholdt Premium-servere), [serverlogger](./features/logs.md), [rapporter](./features/reports.md) og [åpenhet](./features/transparency.md) |
| **Verktøy** | [Sikkerhetskopier](./features/backup.md), [tag-rolle](./features/tag-role.md), [kanallås](./features/channel-lock.md), [vaktrolle](./features/moderation.mdx#onduty), [RaidProtect-logger](./features/moderation.mdx#logs) og mellomlagring av meldinger |

Skjermene som er forbeholdt [Premium](/premium) kan fortsatt åpnes. Etter en oppdatering viser et merke **Ny** i to uker de innstillingene som nettopp er kommet, og fanen deres så lenge du ikke har åpnet den.

<details>
<summary>En knapp er grånet eller en handling avvises</summary>

`/settings` åpnes selv om RaidProtect ikke har tillatelsene **Administrer kanaler** eller **Administrer roller**. Hver handling som trenger dem («**Opprett en for meg**», slå på captcha eller velge kanalen, kanalen til HoneyPot, jail eller rapporter) avvises da med navnet på tillatelsene som mangler.

På captcha-skjermen er kanalvelgeren og knappene «**Opprett**» og «**Aktiver**» grånet så lenge RaidProtect ikke har **Kast ut medlemmer** og **Administrer roller**.

</details>

### Rollehierarki {#hierarchy}

Discord lar en bot bare administrere rollene som ligger under den høyeste rollen sin. Hvis en rolle ligger over RaidProtect, kan boten verken gi den, fjerne den eller sanksjonere et medlem som har den. Skjermen «**Hierarki**» viser deg de berørte rollene:

<SettingsPath to={['Generelt', 'Hierarki']} />

Klikk på «**Sjekk**».

<Settings start="hierarchy" />

Skjermen viser plasseringen til RaidProtects høyeste rolle, og deretter:

- **Innstillinger som ikke kan fungere**: rollene over RaidProtect som den likevel må gi eller fjerne, som jail-rollen eller en automatisk rolle, med innstillingen som bruker dem.
- **Roller over RaidProtect**: hver med antall medlemmer. RaidProtect kan ikke sanksjonere disse medlemmene.
- **Roller styrt av en integrasjon**: rollene til en bot, boosts eller et abonnement. Ingen gir dem bort for hånd; over RaidProtect hindrer de den bare i å sanksjonere medlemmene som har dem.

**For å rette opp** åpner du Serverinnstillinger > Roller og drar RaidProtects rolle over rollene den skal administrere. Klikk deretter på «**Sjekk på nytt**». «**Slik flytter du RaidProtect opp**» minner om disse trinnene.

:::info
Du kan bare flytte en rolle til under din egen høyeste rolle, med mindre du er eier av serveren.
:::

### Tidssone {#timezone}

<SettingsPath to={['Generelt', 'Tidssone']} />

Den brukes til alt RaidProtect publiserer til faste tider, som [åpenhetsoppsummeringene](./features/transparency.md#recaps). Klikk på «**Rediger**», og velg deretter UTC-forskyvningen din, eller skriv inn en tidssone-ID som `Europe/Paris` slik at sommertid håndteres automatisk. Uten innstilling står serveren i UTC.

### Tilbakestill en innstilling {#reset}

Åpne innstillingen i `/settings`, og klikk på «**Tilbakestill**». Den tilbakestilles med en gang, uten bekreftelse. Bare destruktive handlinger, som å slette captchaen, ber deg bekrefte.

### Tilpass boten <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

Knappen «**Tilpass**» nederst i dashbordet endrer hvordan RaidProtect ser ut på serveren din: kallenavn, avatar, banner, skrifttype, effekt og farger på kallenavnet.

Bildene som godtas er PNG, JPEG, GIF eller WebP, opptil 10 MB. Hvis Premium tar slutt, går avataren, banneret og stilen på kallenavnet tilbake til RaidProtects; kallenavnet beholdes.

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />Hvilket oppsett passer serveren din? {#quelle-config}

Veiviseren `/setup` dekker allerede det viktigste. For å gå lenger, eller for å forberede installasjonen med en KI, tar du utgangspunkt i det du er bekymret for:

| Problemet ditt | Hva du bør stille inn |
|---|---|
| [Raid](/learn/discord-raid): bølger av kontoer som kommer inn på én gang | [Auto RaidMode](./features/raid-mode.md) blokkerer eller filtrerer ankomstene mens angrepet varer. Med [DISCON](./features/discon.md) kan du stramme inn hele serveren med ett klikk. |
| [Spam](/learn/spam-discord), reklame, svindellenker | [Anti-spam](./features/anti-spam.mdx) sanksjonerer automatisk. [HoneyPot](./features/honeypot.md) lurer spamkontoene i en felle. |
| [Boter](/learn/self-bot) som blir med i massevis | [Captcha](./features/captcha.md) får hver som kommer til å bevise at de er et menneske. [Minimumsalder på kontoen](./features/onboarding.md#minage) holder ute kontoer som ble opprettet i går. |
| Svindel i bilder (falske giveaways, phishing) | [Bildefilteret](./features/scam-images.md) oppdager dem og sletter dem. |
| Risiko for [nuke](/learn/discord-nuke) eller kapret staff-kontoer | Bruk [minste privilegium](/learn/least-privilege) og [Authentication Manager](./features/authentication-manager.mdx). |
| Et fellesskap som kan hjelpe deg med å moderere | Slå på [rapporter](./features/reports.md). |

Juster deretter [sanksjonene](./features/sanctions.mdx) (utkastelse, timeout, utestengelse, jail) etter serveren din.

Har du et oppsettsproblem? Se [feilsøkingen](./guides/malfunctions.md) eller bli med på [støtteserveren](https://raidprotect.bot/discord) vår.

## Ofte stilte spørsmål {#faq}

### Hvordan legger jeg til RaidProtect på en Discord-server?

[Inviter RaidProtect](https://raidprotect.bot/invite) fra det offisielle nettstedet vårt, gi den tillatelsen Administrator, og kjør deretter `/setup`. Kopier av boten sirkulerer under samme navn: ikke bruk noen annen lenke.

### Hvem kan bruke /setup og /settings?

Begge kommandoene er forbeholdt serverens administratorer.

### Hvorfor trenger RaidProtect tillatelsen Administrator?

Den lar boten moderere alle kanalene dine automatisk. Plasser også rollen på nivå med administratorenes: Discord lar den ikke sanksjonere et medlem hvis rolle ligger over dens egen.

### Hvordan slår jeg av en funksjon i RaidProtect?

Åpne `/settings`, gå til fanen for funksjonen og slå den av. Det er ikke nok å kjøre `/setup` på nytt og fjerne avkryssingen av beskyttelsen.
