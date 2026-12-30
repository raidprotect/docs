---
title: "Melden op Discord: laat je leden alarm slaan"
heading: "Meldingen: laat je leden je waarschuwen"
sidebar_label: Meldingen
description: "Laat je leden een bericht of profiel op je Discord-server melden. Je moderators krijgen een alert en handelen die af vanuit één kanaal."
keywords: ["klacht", "lid rapporteren", "bericht melden", "mods taggen", "moderators waarschuwen", "report"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

Je moderators kunnen niet de hele tijd alle kanalen van je Discord-server lezen, maar je leden zien de problemen voorbijkomen. Met de **meldingen** van RaidProtect waarschuwen ze je team voor een verdacht bericht of lid, met een rechtermuisklik, een knop of het commando `/report`. Elke alert komt binnen in een kanaal waar je moderators haar kunnen afhandelen en straffen.

<ReportsMockup />

<InBrief>

- <BotIcon name="Report" />**Waarvoor:** alles wat je leden verdacht vinden op één plek ontvangen.
- <BotIcon name="ChannelText" />**Standaard:** de alerts komen in je algemene logkanaal en vermelden `@here`.
- <BotIcon name="Settings" />**Waar instellen:** <SettingsPath to={['Moderatie', 'Meldingen']} />

</InBrief>

## <BotIcon name="Report" />Hoe meld ik een bericht of lid? {#working}

Zodra de meldingen [zijn ingeschakeld](#config), hebben je leden 4 methoden. Na een rechtermuisklik of het commando opent een venster om de reden op te geven.

1. **Rechtermuisklik op een bericht:** kies “**Apps**” en dan “**Bericht melden**”.
2. **Rechtermuisklik op een profiel:** kies “**Apps**” en dan “**Gebruiker melden**”.
3. **Knop van een infopaneel:** als de functie “Melding” is ingeschakeld op een [paneel `/display public`](./display.mdx), verschijnt een knop “**Lid melden**” direct onder het paneel.
4. **Commando `/report`:** het werkt in elk kanaal van de server.

<Command name="/report (member)" />

Vervang `(member)` door de gewenste gebruiker.

### Wat het lid kan melden {#content}

Bij een lid, gemeld met een rechtermuisklik op zijn profiel of met `/report`, vraagt het venster ook wat het probleem is: profielfoto, gebruikersnaam, bio, activiteit in spraak of activiteit in privéberichten.

Het biedt ook “**Berichten op de server**” aan. De thread van de melding bevat dan de laatste berichten van het kanaal, **verwijderde berichten inbegrepen**: ze zijn als verwijderd gemarkeerd en het gemelde lid staat vetgedrukt. RaidProtect gaat zo ver terug als de [berichten in het geheugen](./logs.md#cache): 30 minuten, of 24 uur op een <PremiumTag />-server.

:::info
Het inschakelen van meldingen schakelt ook de [berichtencache](./moderation.mdx#snipe) in: daarmee kan de gemelde inhoud aan de alert worden toegevoegd.
:::

## <BotIcon name="Settings" />Meldingen instellen {#config}

1. Voer het [commando `/settings`](../setup.md#settings) uit.
2. Open het tabblad “**Moderatie**”.
3. Klik op “**Configureren**” naast “**Meldingen**”.
4. Klik op “**Inschakelen**” rechts van de titel van het scherm om het meldingssysteem aan te zetten.

Alle onderstaande instellingen staan op dit scherm.

<Settings start="reports" />

### Het kanaal instellen {#config-channel}

<SettingsPath to={['Moderatie', 'Meldingen', 'Ontvangst van meldingen']} />

Klik op “**Bewerken**” en selecteer dan het gewenste kanaal (_bijv. #meldingen of #reports_). Je kunt ook “**Maak een kanaal voor mij aan**” aanvinken zodat RaidProtect een privékanaal `meldingen` aanmaakt.

Selecteer je geen kanaal, of het logkanaal, dan volgen meldingen je algemene logkanaal.

<SettingsModal name="reportChannel" />

:::warning
Het kanaal moet voorbehouden zijn aan moderators en beheerders, zodat meldingen goed worden afgehandeld.
:::

### De meldingsrol instellen {#config-role}

<SettingsPath to={['Moderatie', 'Meldingen', 'Meldingsrol']} />

Klik op “**Bewerken**” en selecteer dan de rol die moet worden vermeld (_bijv. @Moderator of @Notifs reports_), of vink een “**Andere vermelding**” aan: `@everyone`, `@here` of “**Maak een rol voor mij aan**” (RaidProtect maakt de rol `Nieuwe melding` aan).

Is er geen rol ingesteld, dan wordt `@here` vermeld.

<SettingsModal name="reportRole" />

### Meldingen groeperen {#group}

<SettingsPath to={['Moderatie', 'Meldingen', 'Groeperen']} />

Als meerdere meldingen hetzelfde lid betreffen, kun je ze samen of apart ontvangen. Klik op “**Inschakelen**” of “**Uitschakelen**”:

- **Ingeschakeld** *(standaard)*: ze worden in één alert gegroepeerd. De volgende meldingen worden eraan toegevoegd, bijvoorbeeld “**3 berichten & 1 profiel gemeld door 2 gebruikers**”.
- **Uitgeschakeld**: elke melding maakt haar eigen alert aan.

<a id="config-notify"></a>

### Melding aan de melder {#notify}

<SettingsPath to={['Moderatie', 'Meldingen', 'Melding aan de melder']} />

Klik op “**Bewerken**” om te kiezen wat het lid dat de melding heeft gedaan, in DM ontvangt zodra de melding is afgehandeld:

| Niveau | Effect |
|---|---|
| **Uitgeschakeld** | Melders ontvangen geen bericht. |
| **Alleen afhandeling** *(standaard)* | De melder hoort dat zijn melding is afgehandeld. |
| **Met de uitkomst** | De melder hoort of de melding is geaccepteerd of geweigerd. |
| **Met de moderator** | De melder hoort ook welke moderator de melding heeft afgehandeld. |

De melder ontvangt maar één bericht per melding, ook als die met andere is gegroepeerd.

<SettingsModal name="reportNotify" />

<a id="config-trusted-role"></a>

### Vertrouwde rol <span className="badge-premium">Premium</span> {#trusted-role}

<SettingsPath to={['Moderatie', 'Meldingen', 'Vertrouwde rol']} />

<PremiumCard only compact>

Met de “**Vertrouwde rol**” kunnen je meest betrouwbare leden bij nood meteen handelen. Wanneer een lid met deze rol een melding doet, kan hij “**Preventieve actie**” aanvinken: de gemelde gebruiker krijgt een **preventieve time-out van 24 uur**, in afwachting van de afhandeling door een moderator.

Klik op “**Bewerken**” en selecteer dan de rol, of vink “**Maak een rol voor mij aan**” aan (RaidProtect maakt de rol `Vertrouwde melder` aan). Laat het veld leeg om de vertrouwde rol uit te schakelen.

Zo werkt de preventieve time-out:

- Hij is **stil**: de gemelde gebruiker krijgt geen DM zolang een moderator de sanctie niet heeft bevestigd.
- De reden is “**Preventieve sanctie:**” gevolgd door de reden van de melding.
- Gaat de melding over een bericht, dan wordt dat bericht verwijderd.
- De alert wordt als dringend gemarkeerd: de vermelding wordt voorafgegaan door “**🛑 Dringende melding**”.
- De sanctie is gekoppeld aan de melding: de moderator die de melding afhandelt, kan haar bevestigen of annuleren.

</PremiumCard>

### Reputatie van melders {#bad-reporters}

<SettingsPath to={['Moderatie', 'Meldingen', 'Valse melders']} />

Sommige leden melden steeds opnieuw ten onrechte. Klik op “**Bewerken**” om het venster “**Reputatie van melders**” te openen en te bepalen wat er gebeurt als te veel van hun meldingen worden geweigerd:

| Instelling | Functie | Waarden | Standaard |
|---|---|---|---|
| **Drempel** | Aantal geweigerde meldingen vóór de actie | 3, 5, 6, 10 of 15 | “**Uitgeschakeld**” |
| **Periode** | Berekeningsperiode | 7, 14, 30, 60 of 90 dagen | 30 dagen |
| **Actie** | Wat er gebeurt zodra de drempel is bereikt | Zie hieronder | “**Moderators op de hoogte brengen**” |
| **Sanctie** | De sanctie die de valse melder krijgt | Waarschuwing, Time-out, Kick of Ban | Waarschuwing |

De mogelijke acties:

- “**Moderators op de hoogte brengen**”: er wordt een alert gestuurd met de knop “**Meldingen blokkeren**” en een sanctieknop (bijv. “**De melder waarschuwen**”).
- “**Automatisch blokkeren**”: het lid kan geen meldingen meer sturen.
- “**Automatisch bestraffen**”: de ingestelde sanctie wordt toegepast.
- “**Blokkeren en bestraffen**”: combineert de twee vorige acties.

<SettingsModal name="reportBad" />

Je kunt een lid ook zelf op elk moment van meldingen uitsluiten met het [commando `/block`](./utilities.mdx#block).

:::info
Als je server een [Mute-rol](./sanctions.mdx#mute) heeft, loopt een time-out die langer is dan je [mutedrempel](./sanctions.mdx#mute-threshold) via die rol.
:::

## <BotIcon name="Sanctions" />Meldingen afhandelen {#manage}

Elke melding komt in het ingestelde kanaal binnen als een alert met meerdere acties:

- “**Oppakken**” laat de andere moderators weten dat jij deze melding afhandelt. De knop wordt dan “**Opgepakt**”.
- “**Dit lid sanctioneren…**” is een menu, beschikbaar zodra de melding is opgepakt. Het past direct een sanctie toe op de gemelde gebruiker, zonder het meldingskanaal te verlaten.
- “**Opgelost**” markeert de melding als geaccepteerd, zonder de gemelde gebruiker te straffen. Gebruik het als de melding klopt maar de situatie al is geregeld: een waarschuwing, een bericht dat de auteur zelf heeft verwijderd…
- “**Weigeren**” wijst een melding af die niet terecht is. Weigeringen tellen mee voor de [reputatie van melders](#bad-reporters).

:::note
Zorg dat je moderators deze acties kunnen gebruiken, en moedig je actieve leden aan om verantwoord te melden.
:::

## Veelgestelde vragen {#faq}

### Hoe meld ik een lid of bericht?

Een lid kan met de rechtermuisknop op een bericht of profiel klikken, “**Apps**” kiezen en dan “**Bericht melden**” of “**Gebruiker melden**”. Het kan ook via de knop van een infopaneel, of met het commando `/report (member)` in elk kanaal: de reden vul je daarna in een venster in.

### Hoe voeg ik een meldknop toe aan een Discord-server?

Maak een [infopaneel](./display.mdx) met `/display public` en schakel de functie “Melding” in. Onder het paneel verschijnt in het kanaal van je keuze een knop “**Lid melden**”.

### Waar komen de meldingen binnen?

Ze worden verstuurd naar het meldingskanaal dat je instelt, of anders naar je algemene logkanaal. Dit kanaal moet voorbehouden zijn aan moderators en beheerders, zodat meldingen goed worden afgehandeld.

### Welke rol wordt bij elke melding vermeld?

De meldingsrol die je instelt, of `@everyone`. Zonder instelling vermeldt RaidProtect `@here`.

### Krijgt het lid dat meldt bericht over het vervolg?

Ja, standaard: het ontvangt een privébericht zodra zijn melding is afgehandeld. Je kunt het ook de uitkomst en de naam van de moderator laten weten, of niets sturen, met de instelling [Melding aan de melder](#notify).

### Kun je de verwijderde berichten van een gemeld lid zien?

Ja, als de melding over de “**Berichten op de server**” gaat: de thread bevat de laatste berichten van het kanaal, ook de verwijderde, met een limiet van 30 minuten (24 uur op een [Premium](/premium)-server).

### Hoe beperk ik valse meldingen?

De instelling “**Valse melders**” werkt op leden van wie de meldingen regelmatig worden geweigerd. Je bepaalt een drempel en een berekeningsperiode, en dan een actie: moderators op de hoogte brengen, meldingen blokkeren, bestraffen, of allebei. Je kunt een lid ook handmatig blokkeren met het [commando `/block`](./utilities.mdx#block).

### Zijn de meldingen van RaidProtect gratis?

Ja. Alleen de [vertrouwde rol](#trusted-role) en het geheugen van berichten dat naar 24 uur wordt verhoogd, zijn voorbehouden aan [Premium](/premium)-servers.
