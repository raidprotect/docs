---
title: Serverlogs
description: "De logs van RaidProtect volgen alles wat er op je Discord-server gebeurt: kanalen, rollen, leden, berichten, spraak, emoji's en reacties, met de dader van elke actie."
---

De **serverlogs** houden bij wat er op je server gebeurt: wie een kanaal heeft gemaakt, een rol heeft gewijzigd, een bericht heeft verwijderd of een lid uit een spraakkanaal heeft losgekoppeld. Elke log begint met de dader (“@mod heeft het kanaal #algemeen gemaakt.”) en toont de situatie voor en na een wijziging.

## ⚙️ Logs instellen {#config}

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open het tabblad “**Moderatie**”.
3. Klik op “**Configureren**” naast “**Serverlogs**”.
4. Kies een kanaal voor elke familie. Het [logformaat](#format) stel je bovenaan hetzelfde scherm in.

Open een familie om de types in te stellen, met twee lijsten:

- **Verstuurde types**: vink een type uit om het nergens meer te versturen.
- **Types in een ander kanaal**: geef een type een eigen kanaal. Een type zonder eigen kanaal volgt het kanaal van zijn familie.

**Limieten:** 3 verschillende logkanalen in de gratis versie, 15 met [Premium](/nl/premium). Zonder Premium ontvangen alleen de eerste 3 kanalen logs: de andere worden gepauzeerd en hun instellingen blijven bewaard.

De logs van RaidProtect zelf (de kanalen “**Algemeen**”, “**Moderatie**” en “**Captcha**”) stel je apart in, in het tabblad “**Hulpmiddelen**” > “**RaidProtect-logs**”: zie de [moderatielogs](./moderation.mdx#logs).

## 📚 Logfamilies {#families}

| Familie | Wat er wordt vastgelegd |
| --- | --- |
| **Technisch (server, kanalen en rollen)** | Wijzigingen aan de server. Categorieën, kanalen, spraakkanalen en threads die zijn gemaakt, gewijzigd, verwijderd, betreden of verlaten of waaruit een lid is verwijderd, inclusief machtigingen, en de nieuwe volgorde van de kanalen (met de verplaatste kanalen, maximaal 15). Rollen (en hun nieuwe volgorde) en webhooks. Toegevoegde of verwijderde bots met hun rol, integraties, AutoMod-regels van Discord (met de toegevoegde of verwijderde woorden en uitdrukkingen) en geplande evenementen. De leden die interesse hebben in een evenement zijn voorbehouden aan [Premium](/nl/premium). |
| **Leden** | Aankomsten (met de leeftijd van het account) en vertrekken (met de aankomstdatum en de rollen), gemaakte of verwijderde uitnodigingen, geaccepteerde regels, toegevoegde of verwijderde rollen, bijnamen, avatars, verwijderde inactieve leden en boosts. |
| **Berichten** | Verwijderde berichten, met wie ze heeft verwijderd, gewijzigde berichten, bulkverwijderingen, vastgemaakte of losgemaakte berichten. |
| **Spraak** <span className="badge-premium">Premium</span> | Aankomsten, vertrekken met de duur van de sessie, kanaalwijzigingen, microfoon, geluid, camera en schermdelen. De acties van het team (dempen, doofzetten, verplaatsen, loskoppelen) staan apart, met hun dader. Gestarte, gewijzigde of beëindigde stages, en leden die het woord nemen of hun hand opsteken. |
| **Emoji's en reacties** | Emoji's, stickers en geluiden van het soundboard die zijn gemaakt, gewijzigd of verwijderd. De afbeelding van de emoji verschijnt naast de log wanneer die wordt gemaakt of gewijzigd. Toegevoegde of verwijderde reacties zijn voorbehouden aan [Premium](/nl/premium) en staan standaard uitgevinkt. |

Een gewijzigd bericht toont de situatie voor en na. Bij een lang bericht worden alleen de gewijzigde regels getoond.

Leden die in een log worden vermeld, verschijnen met hun naam, ook als ze het logkanaal niet zien of net de server hebben verlaten. Ze krijgen nooit een melding. Uitnodigingen verschijnen als code, niet als klikbare link.

Als de dader van een actie een **reden** heeft opgegeven (zichtbaar in het auditlog van Discord), verschijnt die in de log. Logs over een rol hebben een knop “**Rol**” die het overzicht van [`/roleinfo`](./utilities.mdx#roleinfo) opent, logs over een kanaal of een thread een knop “**Kanaal**” naar [`/channel info`](./utilities.mdx#channel-info), en logs over een emoji een knop “**Emoji**” naar [`/emojis info`](./utilities.mdx#emojis-info).

Berichten die RaidProtect zelf verwijdert (antispam, HoneyPot, antioplichting, `/clear`) blijven in de logs van de betreffende module, zonder dubbele vermelding. Als RaidProtect een bericht verwijdert zonder sanctie, bijvoorbeeld tijdens de [wachttijd vóór sanctie van de HoneyPot](./honeypot.md#grace), eindigt de log van het verwijderde bericht met de oorzaak: `Honeypot (uitstel vóór de sanctie)`.

## 🎨 Logformaat {#format}

Kies het formaat bij “**Logformaat**”, bovenaan het scherm van de serverlogs.

| Formaat | Weergave |
| --- | --- |
| **Standaard** | De tijd, het pictogram, de vermeldingen met hun naam en daarna de details. |
| **Kader** | Een gekleurd kader per log, met de titel en de details. |
| **Compact** <span className="badge-premium">Premium</span> | Eén regel per log: de tijd, het pictogram en de vermeldingen. |

Een server die Premium verliest, valt terug op het formaat Standaard. De keuze blijft bewaard voor als Premium terugkomt.

## 🔘 Knoppen van de logs {#buttons}

Afhankelijk van het type log worden er knoppen bijgevoegd: “**Kanaal bekijken**”, “**Bericht bekijken**”, “**Evenement bekijken**”, “**Emoji bekijken**” (links) en “**Lidinfo**”. “**Lidinfo**” opent het moderatieoverzicht van het lid ([`/modview`](./moderation.mdx)) in een venster dat zijn teksten overneemt. Het selectievakje “**Stuur me het volledige overzicht, met acties**” onderaan het venster stuurt het hele overzicht met zijn knoppen terug naar de chat. Je moet toegang hebben tot het commando `/modview`.

## 💾 Berichten in het geheugen {#cache}

Om de inhoud van een verwijderd bericht terug te vinden, bewaart RaidProtect recente berichten in het geheugen: **30 minuten** in de gratis versie, **24 uur** met [Premium](/nl/premium). Daarna meldt de log dat de inhoud niet is bewaard. Hetzelfde tijdvenster geldt voor [`/snipe`](./moderation.mdx#snipe), het snipe-gedeelte van `/modview` en het selectievakje “**Berichten op de server**” van de [meldingen](./reports.md).

Met Premium worden ook de bijlagen van verwijderde berichten in de log gekopieerd (10 MB per bestand, 100 MB per server, de oudste worden als eerste vervangen).
