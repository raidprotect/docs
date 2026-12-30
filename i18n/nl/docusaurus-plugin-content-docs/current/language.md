---
title: "De taal van RaidProtect wijzigen"
sidebar_label: Taal
description: "Wijzig de taal van RaidProtect op je Discord-server: 30 talen, waaronder Nederlands, of de taal van je server automatisch volgen."
keywords: ["vertalen", "Engels", "Frans", "taal wijzigen", "in het Nederlands"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect spreekt alle talen van Discord. Je kiest welke je leden zien in de openbare berichten, of laat hem de taal van je server volgen.

- **Openbare berichten** (logs, captcha, meldingen…): ze worden getoond in de taal die voor de server is gekozen.
- **Privéberichten of tijdelijke berichten**: ze verschijnen in de taal van de persoon die de bot gebruikt. Die kan haar [zelf kiezen](#me).

## <BotIcon name="Settings" />De taal van de bot wijzigen {#change}

1. Gebruik de [commando `/settings`](./setup.md#settings).
2. Klik in het tabblad “**Algemeen**” op “**Bewerken**” naast “**Taal**”.
3. Kies de gewenste taal en bevestig. De talen met Latijns alfabet staan in de eerste lijst, de andere in de tweede, “**Andere talen**”.

<SettingsModal name="lang" />

De wijziging is direct van kracht en verschijnt in de logs van de server.

### De taal van de server volgen {#follow}

De eerste optie, “**De taal van de server volgen**”, gebruikt de hoofdtaal die is ingesteld in de Community-instellingen van Discord. Dit is de standaardinstelling.

## <BotIcon name="User" />De taal van je antwoorden kiezen {#me}

<Command name="/me" />

Standaard antwoordt RaidProtect je in de taal van je Discord-app. Om die te wijzigen, voer je `/me` uit en kies je een taal uit de lijst. Ze geldt voor je antwoorden op alle servers en verandert niets voor de andere leden.

Om terug te gaan naar de standaardinstelling, kies je “**De taal van Discord volgen**”.

## <BotIcon name="Language" />Beschikbare talen {#supported}

| Lijst | Talen |
|---|---|
| **Latijns alfabet** | Frans, Engels, Spaans, Duits, Braziliaans Portugees, Italiaans, Turks, Vietnamees, Indonesisch, Tsjechisch, Deens, Kroatisch, Litouws, Hongaars, Nederlands, Noors, Pools, Roemeens, Fins, Zweeds |
| “**Andere talen**” | Japans, vereenvoudigd Chinees, traditioneel Chinees, Koreaans, Russisch, Oekraïens, Bulgaars, Grieks, Hindi, Thais |

Een lid dat Brits Engels of Latijns-Amerikaans Spaans gebruikt, krijgt Engels of Spaans.

Mis je een taal? [Stel hem voor of stem](https://suggestions.raidprotect.bot) op de talen die al worden voorgesteld.

## Veelgestelde vragen {#faq}

### Hoe zet ik RaidProtect in het Nederlands?

Klik in `/settings`, tabblad “**Algemeen**”, op “**Bewerken**” naast “**Taal**” en kies dan Nederlands. Je kunt de taal ook tijdens de installatie kiezen, met `/setup`.

### Waarom antwoordt de bot me in een andere taal dan die van de server?

Privé- of tijdelijke antwoorden worden getoond in de taal van de persoon die de bot gebruikt, niet in die van de server. Alleen openbare berichten volgen de taal die in `/settings` is gekozen. Om je eigen taal te kiezen, voer je [`/me`](#me) uit.
