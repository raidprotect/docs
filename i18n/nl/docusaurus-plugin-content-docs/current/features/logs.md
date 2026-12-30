---
title: "Discord-logs: volg alles wat er op je server gebeurt"
heading: "Logs: weten wie wat deed op je server"
sidebar_label: Serverlogs
description: "Weet wie een bericht verwijderde, een kanaal maakte of een rol wijzigde op je Discord-server: de logs van RaidProtect noteren elke actie en wie haar deed."
keywords: ["berichtgeschiedenis", "verwijderd bericht", "bewerkt bericht", "logboek", "wie heeft verwijderd", "monitoren", "spraakkanaal"]
---

import LogsMockup from '@site/src/components/DiscordMessage/mockups/logs';

Een bericht is verdwenen, een kanaal heeft een andere naam, een lid is een rol kwijt: wie deed dat? De **serverlogs** van RaidProtect houden bij wat er op je Discord-server gebeurt: wie een kanaal maakte, een rol wijzigde, een bericht verwijderde of een lid uit een spraakkanaal haalde. Elk log begint met de dader (“@modo heeft het kanaal #algemeen gemaakt.”) en toont het voor en na van een wijziging.

<LogsMockup count={2} />

<InBrief>

- <BotIcon name="Logs" />**Waarvoor:** weten wie wat deed, en wanneer, op je server.
- <BotIcon name="ChannelText" />**Hoe het is geordend:** de logs zijn ingedeeld in 5 families, en je kiest voor elk een kanaal.
- <BotIcon name="Settings" />**Waar instellen:** <SettingsPath to={['Moderatie', 'Serverlogs']} />

</InBrief>

## <BotIcon name="Settings" />De logs instellen {#config}

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open het tabblad “**Moderatie**”.
3. Klik op “**Configureren**” naast “**Serverlogs**”.
4. Kies een kanaal voor elke familie. Het [logformaat](#format) stel je bovenaan hetzelfde scherm in.

Elke familie bundelt meerdere soorten logs. Open een familie om ze één voor één in te stellen, met twee lijsten:

- **Verstuurde types**: vink een type uit om het nergens meer te versturen.
- **Types in een ander kanaal**: geef een type een eigen kanaal. Een type zonder eigen kanaal volgt het kanaal van zijn familie.

Je kunt **3 verschillende logkanalen** gebruiken, of **15** met <PremiumTag />. Zonder Premium krijgen alleen de eerste 3 kanalen logs: de andere worden gepauzeerd en hun instellingen blijven bewaard.

De logs van RaidProtect zelf (kanalen “**Algemeen**”, “**Moderatie**” en “**Captcha**”) stel je apart in, bij <SettingsPath to={['Hulpmiddelen', 'RaidProtect-logs']} />. Ze worden uitgelegd bij de [moderatielogs](./moderation.mdx#logs).

## <BotIcon name="Filter" />Families van logs {#families}

| Familie | Wat er wordt vastgelegd |
| --- | --- |
| **Technisch (server, kanalen en rollen)** | **Server:** zijn wijzigingen.<br />**Kanalen:** categorieën, kanalen, spraakkanalen en threads die zijn gemaakt, gewijzigd of verwijderd, inclusief machtigingen. Threads die iemand joint, verlaat of waaruit een lid wordt verwijderd. Nieuwe volgorde van de kanalen, met de verplaatste kanalen (maximaal 15).<br />**Rollen en webhooks:** hun wijzigingen, en de nieuwe volgorde van de rollen.<br />**Bots en integraties:** toegevoegde of verwijderde bots met hun rol, integraties.<br />**AutoMod van Discord:** zijn regels, met de toegevoegde of verwijderde woorden en uitdrukkingen.<br />**Geplande evenementen:** hun wijzigingen, en de geïnteresseerde leden <PremiumTag />. |
| **Leden** | Aankomsten (met de leeftijd van het account) en vertrekken (met de aankomstdatum en de rollen), gemaakte of verwijderde uitnodigingen, geaccepteerde regels, toegevoegde of verwijderde rollen, bijnamen, avatars, verwijderde inactieve leden en boosts. |
| **Berichten** | Verwijderde berichten, met wie ze heeft verwijderd, gewijzigde berichten, bulkverwijderingen, vastgemaakte of losgemaakte berichten. |
| **Spraak** <PremiumTag /> | Aankomsten, vertrekken met de duur van de sessie, wisselen van kanaal, microfoon, geluid, camera en schermdelen. De acties van het staffteam (muten, dempen, verplaatsen, loskoppelen) staan apart, met hun dader. Gestarte, gewijzigde of beëindigde stagegesprekken, en leden die het woord nemen of hun hand opsteken. |
| **Emoji's en reacties** | Emoji's, stickers en soundboardgeluiden die zijn gemaakt, gewijzigd of verwijderd. De afbeelding van de emoji staat naast het log wanneer hij is gemaakt of gewijzigd. Toegevoegde of verwijderde reacties <PremiumTag /> staan standaard uit. |

### Wat een log toont {#content}

Een gewijzigd bericht toont de situatie voor en na. Bij een lang bericht worden alleen de gewijzigde regels getoond.

Leden die in een log worden vermeld, verschijnen met hun naam, ook als ze het logkanaal niet zien of net de server hebben verlaten. Ze krijgen nooit een melding. Uitnodigingen verschijnen als code, niet als klikbare link.

Als de dader van een actie een **reden** heeft opgegeven (zichtbaar in het auditlogboek van Discord), staat die in het log.

### Berichten die RaidProtect heeft verwijderd {#raidprotect-deletions}

Berichten die RaidProtect zelf verwijdert (antispam, HoneyPot, anti-oplichting, `/clear`) blijven in de logs van de betreffende module, zonder dubbel. Verwijdert RaidProtect een bericht zonder sanctie, bijvoorbeeld tijdens het [uitstel vóór de sanctie van de HoneyPot](./honeypot.md#grace), dan eindigt het log van het verwijderde bericht met de oorzaak: `Honeypot (uitstel vóór de sanctie)`.

## <BotIcon name="Custom" />Formaat van de logs {#format}

Kies het formaat bij “**Logformaat**”, bovenaan het scherm van de serverlogs.

| Formaat | Weergave |
| --- | --- |
| **Standaard** | De tijd, het pictogram, de vermeldingen met hun naam en daarna de details. |
| **Kader** | Een gekleurd kader per log, met de titel en de details. |
| **Compact** <PremiumTag /> | Eén regel per log: de tijd, het pictogram en de vermeldingen. |

<LogsMockup format="default" count={1} />

<LogsMockup format="compact" />

Een server die Premium verliest, valt terug op het formaat Standaard. De keuze blijft bewaard voor als Premium terugkomt.

## <BotIcon name="Search" />Knoppen van de logs {#buttons}

Afhankelijk van het soort log verschijnen eronder knoppen:

| Knop | Wat hij doet |
| --- | --- |
| “**Kanaal bekijken**”, “**Bericht bekijken**”, “**Evenement bekijken**”, “**Emoji bekijken**” | Een link naar het betreffende onderdeel. |
| “**Rol**” | Opent het overzicht [`/roleinfo`](./utilities.mdx#roleinfo) van de rol. |
| “**Kanaal**” | Opent het overzicht [`/channel info`](./utilities.mdx#channel-info) van het kanaal of de thread. |
| “**Emoji**” | Opent het overzicht [`/emojis info`](./utilities.mdx#emojis-info) van de emoji. |
| “**Lidinfo**” | Opent het moderatieoverzicht van het lid ([`/modview`](./moderation.mdx)) in een venster. Je hebt toegang tot het commando `/modview` nodig. |

Het venster “**Lidinfo**” neemt de teksten van het overzicht over. Om het hele overzicht met zijn knoppen in de chat te ontvangen, vink je onderaan het venster “**Stuur me het volledige overzicht, met acties**” aan.

## <BotIcon name="Time" />Berichten in het geheugen {#cache}

Om de inhoud van een verwijderd bericht terug te vinden, bewaart RaidProtect recente berichten in het geheugen: **30 minuten** in de gratis versie, **24 uur** met [Premium](/premium). Schakel daarvoor de [berichtencache](./utilities.mdx#message-cache) in via het tabblad “**Hulpmiddelen**”. Ze staat al aan als de [antispam](./anti-spam.mdx) of de [meldingen](./reports.md) actief zijn. Daarna meldt het log dat de inhoud niet is bewaard. Dezelfde duur geldt voor [`/snipe`](./moderation.mdx#snipe), het snipe-deel van `/modview` en het vakje “**Berichten op de server**” van de [meldingen](./reports.md).

Met <PremiumTag /> worden ook de bijlagen van verwijderde berichten in het log gekopieerd: 10 MB per bestand, 100 MB per server. De oudste worden het eerst vervangen.

## Veelgestelde vragen {#faq}

### Hoe weet je wie een bericht heeft verwijderd op Discord?

Kies in de [serverlogs](#config) een kanaal voor de familie “**Berichten**”. Elk verwijderd bericht wordt er genoteerd, met de persoon die het verwijderde. De inhoud wordt getoond als de [berichtencache](#cache) actief is en het bericht minder dan 30 minuten oud is, of minder dan 24 uur met [Premium](/premium).

### Hoe schakel je logs in op een Discord-server?

Voer `/settings` uit, open het tabblad “**Moderatie**” en klik op “**Configureren**” naast “**Serverlogs**”. Kies daarna een kanaal voor elke logfamilie.

### Waarom verschijnt de inhoud van een verwijderd bericht niet in de logs?

Ofwel stond de [berichtencache](#cache) uit, ofwel was het bericht te oud: RaidProtect bewaart ze 30 minuten, of 24 uur met [Premium](/premium). Het log meldt dan dat de inhoud niet is bewaard.

### Hoe weet je wie een lid uit een spraakkanaal heeft gehaald?

De familie “**Spraak**”, voorbehouden aan [Premium](/premium), noteert de acties van het staffteam met hun dader: een lid muten, dempen, verplaatsen of loskoppelen.

### Zijn de Discord-logs van RaidProtect gratis?

Ja, met 3 verschillende logkanalen en 30 minuten berichten in het geheugen. [Premium](/premium) gaat naar 15 kanalen en 24 uur, en voegt de spraaklogs, de reacties, het formaat Compact en het kopiëren van verwijderde bijlagen toe.
