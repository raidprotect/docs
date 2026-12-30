---
title: "Automatische slowmode Discord: een kanaal vertragen"
heading: "Preventieve slowmode: een kanaal dat op hol slaat afremmen"
sidebar_label: Preventieve slowmode
description: "De preventieve slowmode stelt de slowmode van je Discord-kanalen vanzelf in: hij gaat omhoog als berichten te snel komen en omlaag zodra het rustig is."
keywords: ["slowmode", "langzame modus", "chat vertragen", "te veel berichten", "chat te snel"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Een aankondiging, een livestream, een toestroom van nieuwe leden of het begin van een [raid](/learn/discord-raid), en het kanaal scrolt te snel om te lezen. De **preventieve slowmode** van RaidProtect past dan automatisch de [slowmode](./moderation.mdx#slowmode) van je Discord-kanalen aan: hij gaat omhoog als een kanaal op hol slaat en omlaag als het rustig wordt. Je moderators hoeven hem niet meer met de hand in te stellen.

<PremiumCard only />

<InBrief>

- <BotIcon name="Time" />**Waarvoor:** een kanaal leesbaar houden als er veel berichten binnenkomen, zonder iemand te straffen.
- <BotIcon name="Filter" />**Standaard:** 30 berichten per minuut, met een slowmode tussen 0 seconden en 2 minuten.
- <BotIcon name="Settings" />**Waar instellen:** <SettingsPath to={['Bescherming', 'Preventieve slowmode']} />

</InBrief>

## <BotIcon name="Time" />Hoe werkt de preventieve slowmode? {#working}

Een vaste slowmode hindert iedereen als het kanaal rustig is, en kan te weinig zijn als het op hol slaat. RaidProtect past hem dus aan op het aantal berichten dat echt wordt verstuurd.

1. **Je stelt een snelheid in.** Voor elk gereguleerd kanaal kies je hoeveel berichten per minuut het mag ontvangen (standaard 30).
2. **De slowmode gaat omhoog.** Zodra het kanaal die snelheid overschrijdt, verlengen we meteen de wachttijd tussen twee berichten van hetzelfde lid.
3. **Hij gaat weer omlaag.** Als het kanaal rustig wordt, keert de slowmode geleidelijk terug naar het minimum.

De slowmode blijft altijd tussen de **minimale slowmode** en de **maximale slowmode** die je voor het kanaal hebt ingesteld. In het auditlogboek van Discord heeft elke wijziging de reden “Automatische slowmode”.

## <BotIcon name="Settings" />De preventieve slowmode instellen {#config}

### Een gereguleerd kanaal toevoegen {#add}

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open het tabblad “**Bescherming**”.
3. Klik op “**Configureren**” naast “**Preventieve slowmode**”.
4. Klik op “**Toevoegen**” naast een vrije plek.
5. Kies het kanaal: tekst, aankondigingen, spraak of Stage.

<Settings start="slowmode" />

Je kunt **6 kanalen** per server reguleren. Bij een spraakkanaal geldt de slowmode voor het ingebouwde tekstkanaal.

:::warning Vereiste machtiging
RaidProtect moet in elk gereguleerd kanaal de machtiging `Kanalen beheren` hebben.
:::

### Een kanaal instellen {#channel}

<SettingsPath to={['Bescherming', 'Preventieve slowmode']} />

Klik op “**Bewerken**” naast het kanaal en kies dan de “**Berichtensnelheid**”, de “**Minimale slowmode**” en de “**Maximale slowmode**”.

<Settings start="slowmodeChannel" />

| Instelling | Voorgestelde waarden | Standaard |
|---|---|---|
| **Berichtensnelheid** | van 5 tot 120 berichten per minuut | 30 berichten / min |
| **Minimale slowmode** | van 0 tot 10 seconden | 0 seconden (geen minimum) |
| **Maximale slowmode** | van 5 seconden tot 10 minuten | 2 minuten |

Voor een waarde die niet in de lijst staat, klik je op “**Aanpassen**” en voer je je eigen waarden in (bijvoorbeeld `40` berichten per minuut, een minimum van `0s` en een maximum van `2m 30s`). De slow-modus kan niet hoger zijn dan 6 uur, de limiet van Discord.

<SettingsModal name="slowmodeCustom" />

Op het scherm van een kanaal kun je ook:

- **de regulering uit- of weer aanzetten** met de schakelaar rechtsboven. Als je haar uitzet, gaat de slowmode van het kanaal terug naar 0;
- **deze instellingen overnemen** voor al je gereguleerde kanalen met “**Toepassen op alle gereguleerde kanalen**”;
- **de plek vrijmaken** met “**Verwijderen**”.

## <BotIcon name="ChannelText" />De slowmode met de hand instellen met /slowmode {#manual}

Als een moderator het [commando `/slowmode`](./moderation.mdx#slowmode) gebruikt op een gereguleerd kanaal, wordt zijn waarde toegepast en wordt de **automatische regulering uitgeschakeld** voor dat kanaal. Een bericht geeft dat aan. Om haar weer te starten, schakel je haar opnieuw in via het scherm van het kanaal in `/settings`.

## Veelgestelde vragen {#faq}

### Hoe zet ik een automatische slowmode op Discord?

Met een [Premium](/premium)-server open je `/settings`, tabblad “**Bescherming**” en dan “**Preventieve slowmode**”, en [voeg je een kanaal toe](#add). RaidProtect past de slowmode daarna aan op het aantal berichten per minuut.

### Is de preventieve slowmode gratis?

Nee, hij is voorbehouden aan [Premium](/premium)-servers. Het [commando `/slowmode`](./moderation.mdx#slowmode), dat de slowmode van een kanaal met de hand instelt, valt hier niet onder.

### Wat is de maximale duur van de slowmode op Discord?

6 uur tussen twee berichten: dat is de limiet van Discord. Met de preventieve slowmode kies je het maximum van elk kanaal, standaard 2 minuten.

### Wat is het verschil tussen de preventieve slowmode en de antispam?

De [antispam](./anti-spam.mdx) sanctioneert leden die spammen. De preventieve slowmode sanctioneert niemand: hij vertraagt een heel kanaal als de totale berichtensnelheid te hoog wordt, zodat het gesprek leesbaar blijft.

### Hoeveel kanalen kun je reguleren?

Tot 6 kanalen per server, elk met zijn eigen berichtensnelheid, minimum en maximum.

### Wat gebeurt er als ik de slowmode met de hand instel?

Het commando `/slowmode` past je waarde toe en schakelt de automatische regulering van dat kanaal uit. Je kunt haar opnieuw inschakelen in `/settings`, tabblad “**Bescherming**”, “**Preventieve slowmode**”.
