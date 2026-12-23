---
title: Preventieve slowmode
description: "De preventieve slowmode van RaidProtect past automatisch de slow-modus van de kanalen op je Discord-server aan om de berichtenstroom leesbaar te houden."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

De **preventieve slowmode** van RaidProtect, voorbehouden aan [Premium](/nl/premium)-servers, past automatisch de [slow-modus](./moderation.mdx#slowmode) van je kanalen aan om een bepaalde **berichtensnelheid** per minuut aan te houden. Als een kanaal op hol slaat (aankondiging, livestream, toestroom van nieuwe leden, begin van een [raid](/nl/learn/discord-raid)), verhogen we de slow-modus. Als het weer rustig wordt, verlagen we hem weer. Je moderators hoeven de chat niet meer in de gaten te houden om hem handmatig af te stellen.

<PremiumCard only />

## ❓ Hoe werkt het? {#working}

- **Een berichtensnelheid**: voor elk gereguleerd kanaal kies je hoeveel berichten per minuut het mag ontvangen (standaard 30). Daarboven gaat de slow-modus vanzelf omhoog.
- **Grenzen**: de slow-modus blijft altijd tussen de **minimale slowmode** en de **maximale slowmode** die je voor het kanaal hebt ingesteld.
- **Doorlopende aanpassing**: we passen de slow-modus aan op basis van de werkelijke snelheid, en hij gaat meteen omhoog als een kanaal op hol slaat.
- **Geleidelijke verlaging**: als het kanaal rustiger wordt, zakt de slow-modus langzaam terug naar het minimum.
- **Auditlog**: elke wijziging draagt de reden “Automatische slowmode”.

## 🛠️ De preventieve slowmode instellen {#config}

### Een gereguleerd kanaal toevoegen {#add}

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open het tabblad “**Bescherming**”.
3. Klik op “**Configureren**” naast “**Preventieve slowmode**”.
4. Klik op “**Toevoegen**” naast een vrije plek.
5. Kies het kanaal (tekstkanaal, aankondigingskanaal, spraakkanaal of stagekanaal: de slow-modus van een spraakkanaal reguleert het ingebouwde tekstkanaal).

<Settings start="slowmode" />

**Limieten:** 6 gereguleerde kanalen per server.

:::warning Vereiste machtigingen
RaidProtect moet in elk gereguleerd kanaal de machtiging `Kanalen beheren` hebben.
:::

### Een kanaal instellen {#channel}

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open het tabblad “**Bescherming**”.
3. Klik op “**Configureren**” naast “**Preventieve slowmode**”.
4. Klik op “**Bewerken**” naast het kanaal.
5. Kies de “**Berichtensnelheid**”, de “**Minimale slowmode**” en de “**Maximale slowmode**”.

<Settings start="slowmodeChannel" />

| Instelling | Voorgestelde waarden | Standaard |
|---|---|---|
| **Berichtensnelheid** | van 5 tot 120 berichten per minuut | 30 berichten / min |
| **Minimale slowmode** | van 0 tot 10 seconden | 0 seconden (geen minimum) |
| **Maximale slowmode** | van 5 seconden tot 10 minuten | 2 minuten |

Voor een waarde die niet in de lijst staat, klik je op “**Aanpassen**” en voer je je eigen waarden in (bijvoorbeeld `40` berichten per minuut, een minimum van `0s` en een maximum van `2m 30s`). De slow-modus kan niet hoger zijn dan 6 uur, de limiet van Discord.

<SettingsModal name="slowmodeCustom" />

Op het scherm van een kanaal kun je ook:
- de regulering stoppen of hervatten met de schakelaar rechtsboven. Als je de regulering stopt, wordt de slow-modus van het kanaal op 0 gezet;
- op “**Toepassen op alle gereguleerde kanalen**” klikken om deze instellingen over te nemen op al je gereguleerde kanalen;
- op “**Wissen**” klikken om de plek vrij te maken.

## 🕒 Preventieve slowmode en het commando /slowmode {#manual}

Als een moderator het [commando `/slowmode`](./moderation.mdx#slowmode) gebruikt op een gereguleerd kanaal, wordt zijn handmatige waarde toegepast en wordt de **automatische regulering uitgeschakeld** voor dat kanaal. Een bericht meldt dit. Om de regulering te hervatten, schakel je haar weer in via het scherm van het kanaal in `/settings`.

## Veelgestelde vragen {#faq}

### Wat is het verschil tussen de preventieve slowmode en de antispam?

De [antispam](./anti-spam.mdx) sanctioneert leden die spammen. De preventieve slowmode sanctioneert niemand: hij vertraagt een heel kanaal als de totale berichtensnelheid te hoog wordt, zodat het gesprek leesbaar blijft.

### Hoeveel kanalen kan ik reguleren?

Tot 6 kanalen per server, elk met een eigen berichtensnelheid en eigen grenzen.

### Is de preventieve slowmode gratis?

Nee, hij is voorbehouden aan Premium-servers.

### Wat gebeurt er als ik de slow-modus handmatig instel?

Het commando /slowmode past jouw waarde toe en schakelt de automatische regulering van dat kanaal uit. Je kunt haar weer inschakelen in /settings, tabblad Bescherming, Preventieve slowmode.
