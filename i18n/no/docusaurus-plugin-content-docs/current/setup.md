---
title: Installasjon
description: "Installer og konfigurer RaidProtect på Discord-serveren din på noen minutter, med /setup-veiviseren og deretter /settings-dashbordet."
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Sette opp RaidProtect på en Discord-server","description":"Installer og konfigurer beskyttelsesboten RaidProtect med kommandoene /setup og /settings.","step":[{"@type":"HowToStep","position":1,"name":"Kjøre /setup","text":"Skriv /setup i en kanal der boten er aktiv for å åpne installasjonsveiviseren."},{"@type":"HowToStep","position":2,"name":"Velge modulene","text":"Velg funksjonene du vil installere i menyen «Velg modulene som skal installeres», og klikk deretter på «Aktiver»."},{"@type":"HowToStep","position":3,"name":"Bekrefte oppsummeringen","text":"Boten viser en oppsummering av det den skal opprette og slå på. Klikk på «Aktiver» igjen for å ta det i bruk."},{"@type":"HowToStep","position":4,"name":"Justere med /settings","text":"Bruk /settings når som helst: dashbordet samler innstillingene i fem faner, Generelt, Ankomster, Beskyttelse, Moderering og Verktøy."}]}).replace(/</g, '\\u003c')}</script>
</Head>

RaidProtect konfigureres med to kommandoer: [`/setup`](#install), en veiviser som installerer de viktigste beskyttelsene på én gang, og [`/settings`](#settings), dashbordet der du justerer alt annet når som helst. Denne veiledningen forklarer hvordan du bruker dem.

## Hvor du skal begynne {#etapes}

For en server som starter helt fra null, er dette anbefalt rekkefølge:

1. **Kjør [`/setup`](#install)** og velg modulene som skal installeres. RaidProtect oppretter loggkanalen og de nødvendige kanalene og rollene, og tar endringene i bruk etter en oppsummering.
2. **Åpne fanen «Ankomster» i [`/settings`](#settings)**: sett opp [captcha](./features/captcha.md), [Auto RaidMode](./features/raid-mode.md) og [velkomst av nye medlemmer](./features/onboarding.md).
3. **Åpne fanen «Moderering»**: sjekk loggkanalen og [sanksjonene](./features/sanctions.mdx) (jail- og mute-roller).
4. **Sett opp [anti-spam](./features/anti-spam.mdx)** i fanen «Beskyttelse»: en forhåndsinnstilling holder for å komme i gang.

:::info Discord-fellesskap
Discords [fellesskapsmodus](./guides/community.md) kreves bare av noen få innstillinger, som blokkering av invitasjoner i Auto RaidMode og [stengte DM](./features/dm-lock.mdx). Captcha fungerer uten.
:::

## Veiledet installasjon {#install}

Kommandoen `/setup` er forbeholdt administratorer. Den installerer modulene du velger på én gang, med utprøvde standardverdier som du justerer etterpå i `/settings`.

### 🔧 Velge modulene {#recommended}

1. Kjør kommandoen `/setup`.
2. I menyen «**Velg modulene som skal installeres**» velger du funksjonene du vil ha: Meldingskommandoer, Auto RaidMode, Captcha, Minstealder for konto, Anti-spam, Rapporter, Servermerke-rolle, Stengte DM og HoneyPot. Modulene som allerede er aktive, er avkrysset på forhånd.
3. Klikk på «**Aktiver**».
4. Boten oppsummerer det den skal opprette eller gjenbruke. Klikk på «**Aktiver**» igjen for å ta det i bruk, eller på «**Tilbake**» for å endre valget.

<Settings start="setup" />

Når du bekrefter, gjør RaidProtect følgende:

- oppretter kanalen `#raidprotect-logs` hvis den ikke finnes, synlig for administratorene og for personen som la til boten;
- fjerner farlige tillatelser fra `@everyone` (Administrator, Utesteng medlemmer, Kast ut medlemmer, Administrer server, kanaler, roller, meldinger, webhooks og tråder, Nevn @everyone, @here og alle roller, Gi medlemmer timeout);
- slår på hver valgte modul med standardverdiene: prefikset `?`, Auto RaidMode ved 10 medlemmer på 10 sekunder, captcha med kanalen `#verifisering` og rollen `@Ikke verifisert`, minstealder på 6 timer, anti-spam og rapporter slått på, rollen `@Servermerke`, stengte DM, fellekanalen i [HoneyPot](./features/honeypot.md).

:::tip Slå av en modul
Å fjerne avkrysningen for en modul i `/setup` slår den ikke av. Hvis du vil stoppe en funksjon, går du via [`/settings`](#settings).
:::

[Automatiske roller og velkomstmeldingen](./features/onboarding.md) er ikke en del av veiviseren: sett dem opp i fanen «**Ankomster**» i `/settings`.

### 🧭 Ny installasjonsveiviser {#wizard}

En ny `/setup`-veiviser erstatter modullisten med en veiledet gjennomgang:

- **Seksjon for seksjon**: Generelt (med serverens språk), Ankomster, Beskyttelse og Moderasjon, ett trinn om gangen. En **kompakt visning** samler alt på én skjerm, med ett klikk.
- **Tilpassede forslag**: ut fra serverens størrelse, om den er offentlig, et fellesskap eller har et servermerke, krysser veiviseren av de anbefalte beskyttelsene på forhånd og forklarer hvorfor.
- **Flere moduler**: [velkomstmeldingen](./features/onboarding.md#welcome-message) (med kanalen), filteret [Andre servere](./features/automod.md#servers), som sletter invitasjoner til andre servere, og [forebyggende sakte modus](./features/slowmode.md) ([Premium](/no/premium)) i kanalen du velger. [DISCON](./features/discon.md) forklares der: det er alltid aktivt, uten at du installerer noe.
- **En sjekk før du starter**: veiviseren varsler om tillatelsene RaidProtect mangler og om roller som ligger over RaidProtects egen, med en knapp «**Kontroller på nytt**».
- **En oppsummering** av det som blir opprettet, endret eller satt opp. Ingenting tas i bruk før «**Installer**».
- **En server som allerede er konfigurert, sjekkes, ikke gjøres om**: captcha-panelet som allerede finnes, og stengte DM som allerede er aktive, beholdes.
- **Og deretter**: en forhåndsvisning av [sikkerhetsrevisjonen](./features/audit.md) avslutter installasjonen, med snarveier for å teste captchaen, tilpasse velkomstmeldingen eller åpne alle innstillingene. Et trinn som feilet, tas opp igjen ved å kjøre `/setup` på nytt.

## Endre konfigurasjonen {#settings}

Kommandoen `/settings` åpner RaidProtect-dashbordet. Den er forbeholdt administratorer og vises som en midlertidig privat melding som bare du ser.

### 🔍 Dashbordet {#menu}

Innstillingene er ordnet i fem faner:

- **Generelt**: [språk](./language.md), [meldingskommandoer](./guides/prefix.md), [tillatelser](./guides/prefix.md#permissions), serverens tidssone og [rollehierarki](#hierarchy).
- **Ankomster**: [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [minstealder for konto](./features/onboarding.md#minage), [automatiske roller](./features/onboarding.md#autorole) og [velkomstmelding](./features/onboarding.md#welcome-message).
- **Beskyttelse**: [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [Automod](./features/automod.md) ([bildefilter](./features/scam-images.md), [lenker](./features/automod.md#links), [andre servere](./features/automod.md#servers) og [filtyper](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [forebyggende sakte modus](./features/slowmode.md), [Authentication Manager](./features/authentication-manager.mdx) og [stengte DM](./features/dm-lock.mdx).
- **Moderering**: [sanksjoner](./features/sanctions.mdx), [dobbeltkontoer](./features/alt-accounts.md)\*, logger, [rapporter](./features/reports.md) og [åpenhet](./features/transparency.md).
- **Verktøy**: [servermerke-rolle](./features/tag-role.md), [kanallås](./features/channel-lock.md), [rolle på vakt](./features/moderation.mdx#onduty) og mellomlagring av meldinger.

\* Er en del av Identity Update, under utprøving og allerede tilgjengelig i beta.

Hver linje viser innstillingens gjeldende verdi og en knapp: «**Konfigurer**» åpner en egen skjerm, «**Rediger**» åpner et inntastingsvindu. Alle endringer gjelder umiddelbart.

`/settings` åpnes selv om RaidProtect mangler tillatelsene **Administrer kanaler** eller **Administrer roller**. Hver handling som trenger dem («**Opprett en for meg**», å slå på captcha eller velge kanalen, kanalene til HoneyPot, jail og rapporter) avslås da, og de manglende tillatelsene nevnes. På captcha-skjermen er kanalvelgeren og knappene «**Opprett**» og «**Aktiver**» nedtonet helt til RaidProtect har **Kast ut medlemmer** og **Administrer roller**.

Etter en oppdatering markerer et **Nytt**-merke i to uker innstillingene som nettopp har kommet, og fanen deres så lenge du ikke har åpnet den.

Utforsk dashbordet nedenfor, knappene er klikkbare:

<Settings start="home:arrivals" />

:::info Premium-funksjoner
Skjermene som er forbeholdt [Premium](/no/premium), kan fortsatt åpnes.
:::

### 🕒 Tidssone {#timezone}

Tidssonen brukes til alt RaidProtect publiserer til faste tider, som [åpenhetsoppsummeringene](./features/transparency.md#recaps).

1. Kjør kommandoen `/settings`.
2. I fanen «**Generelt**» klikker du på «**Rediger**» ved siden av «**Tidssone**».
3. Velg UTC-forskyvningen din, eller skriv inn en tidssoneidentifikator som `Europe/Paris` slik at sommertid håndteres automatisk.

Uten innstilling bruker serveren UTC.

### 🪜 Rollehierarki {#hierarchy}

Discord lar en bot bare administrere rollene som ligger under den høyeste rollen sin. En rolle over RaidProtect kan boten verken gi eller fjerne, og den kan heller ikke sanksjonere et medlem som har den. Skjermen «**Hierarki**» gir deg oversikten:

1. Kjør kommandoen `/settings`.
2. I fanen «**Generelt**» klikker du på «**Sjekk**» ved siden av «**Hierarki**».

<Settings start="hierarchy" />

Skjermen viser plasseringen til RaidProtects høyeste rolle, og deretter:

- **Innstillinger som ikke kan fungere**: rollene over RaidProtect som den likevel må gi eller fjerne, som jail-rollen eller en automatisk rolle, med innstillingen som bruker dem.
- **Roller over RaidProtect**: hver med antall medlemmer. RaidProtect kan ikke sanksjonere disse medlemmene.
- **Roller som styres av en integrasjon**: de som tilhører en bot, boosts eller et abonnement. Ingen gir dem ut manuelt. Ligger de over RaidProtect, hindrer de bare at medlemmene som har dem, kan sanksjoneres.

For å rette opp åpner du Serverinnstillinger > Roller, drar RaidProtects rolle over rollene den skal administrere, og klikker deretter på «**Sjekk på nytt**». «**Slik flytter du RaidProtect opp**» minner om disse trinnene.

:::info
Du kan bare flytte en rolle til under din egen høyeste rolle, med mindre du er eier av serveren.
:::

### 🔄 Tilbakestille en innstilling {#reset}

1. Gå til innstillingen du vil endre.
2. Klikk på «**Tilbakestill**».

Tilbakestillingen gjelder med en gang, uten bekreftelse. Bare destruktive handlinger, som å slette captchaen, ber deg om å bekrefte.

### 🎨 Tilpasse boten <span className="badge-premium">Premium</span> {#customize}

Knappen «**Tilpass**» nederst i dashbordet endrer hvordan RaidProtect ser ut på serveren din: kallenavn, avatar, banner, skrifttype, effekt og farger på kallenavnet.

<Settings start="customize" />

Bildene som godtas, er i PNG, JPEG, GIF eller WebP, opptil 10 MB. Hvis Premium tar slutt, går avataren, banneret og stilen på kallenavnet tilbake til RaidProtects egne. Kallenavnet beholdes.

## Hvilken konfigurasjon passer serveren din? {#quelle-config}

Veiviseren `/setup` dekker allerede det viktigste. Hvis du starter fra null, eller forbereder installasjonen med en KI, finn det som passer serveren din: hvert behov peker til funksjonen som svarer på det.

- **[Raids](/no/learn/discord-raid), bølger av kontoer som kommer inn på en gang**: [Auto RaidMode](./features/raid-mode.md) blokkerer eller filtrerer ankomster så lenge angrepet varer, og med [DISCON](./features/discon.md) kan du herde hele serveren med ett klikk.
- **[Spam](/no/learn/spam-discord), reklame, svindellenker**: [anti-spam](./features/anti-spam.mdx) sanksjonerer automatisk, og [HoneyPot](./features/honeypot.md) tar spamkontoene i en felle.
- **[Boter](/no/learn/self-bot) som blir med i massevis**: [captcha](./features/captcha.md) får hver ny ankomst til å bevise at de er et menneske, og [minstealder for konto](./features/onboarding.md#minage) holder unna kontoer som ble opprettet i går.
- **Svindel med bilder** (falske giveaways, phishing): [bildefilteret](./features/scam-images.md) oppdager og sletter dem.
- **Risiko for [nuke](/no/learn/discord-nuke) eller kapra stabskontoer**: bruk [minste privilegium](/no/learn/least-privilege) og [Authentication Manager](./features/authentication-manager.mdx).
- **Et fellesskap som kan hjelpe deg med å moderere**: slå på [rapporter](./features/reports.md).

Juster deretter [sanksjonene](./features/sanctions.mdx) (utkastelse, timeout, utestengelse, jail) etter serveren din.

:::info Problemer med konfigurasjonen?
Hvis du får problemer, kan du se delen [Feil og problemer](./guides/malfunctions.md) eller bli med på [supportserveren](https://raidprotect.bot/discord) vår for å få hjelp.
:::
