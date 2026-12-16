---
title: Meldingen
description: "Met het meldingssysteem van RaidProtect kan je community verdachte inhoud en leden doorgeven, met een duidelijke afhandeling voor je moderators."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

<ReportsMockup />

Met het meldingssysteem van RaidProtect kan je community elk verdacht bericht of lid met een paar klikken doorgeven aan je moderators, via een rechtermuisklik, een speciale knop of het commando `/report`. Je kunt het instellen zodat je team meldingen zo efficiënt mogelijk afhandelt.

## ❓ Hoe werken meldingen? {#working}
Leden kunnen inhoud op 4 manieren melden.

1. **Rechtermuisklik op een bericht**
Een lid kan met de rechtermuisknop op een bericht klikken dat volgens hem de regels overtreedt, **`Apps`** kiezen en dan op **`Bericht melden`** klikken. Er opent een venster waarin hij de reden van de melding opgeeft.

2. **Rechtermuisklik op een profiel**
Op dezelfde manier kan een lid met de rechtermuisknop op een problematisch profiel klikken, **`Apps`** kiezen en dan op **`Gebruiker melden`** klikken. Er opent een venster waarin hij aangeeft wat hij meldt (profielfoto, gebruikersnaam, bio, activiteit in spraak, activiteit in DM's) en waarom. Het venster biedt ook “**Berichten op de server**” aan: de meldingsthread bevat dan de laatste berichten van het kanaal, **inclusief verwijderde berichten** (als verwijderd gemarkeerd, het gemelde lid in vet), binnen het tijdvenster van de [berichten in het geheugen](./logs.md#cache) (30 minuten, 24 uur met Premium).

3. **Knop op een infopaneel**
Als de functie “Melden” is ingeschakeld op een [infopaneel (`/display public`)](./display.mdx), staat er direct onder het paneel een knop “**Lid melden**”, zodat leden snel een gebruiker kunnen melden.

4. **Slash-commando**
Leden kunnen een gebruiker ook melden met het commando **`/report`** in elk kanaal van de server.

Gebruik het commando: ```/report (member)```

Vervang `(member)` door de gewenste gebruiker. De reden vul je daarna in een venster in, net als bij de rechtermuisklik op een profiel.

:::info
Als je meldingen inschakelt, schakel je ook het [cachen van berichten](./moderation.mdx#snipe) in: RaidProtect bewaart berichten 30 minuten in het geheugen (24 uur met [Premium](/nl/premium)) om de gemelde inhoud aan de alert te koppelen.
:::

## 🚩 Meldingen instellen {#config}

Meldingen komen binnen in een **meldingskanaal**. Kies je er geen, dan gaan ze naar je algemene logkanaal. Alle instellingen staan op één scherm:

1. Voer het [commando `/settings`](../setup.md#settings) uit.
2. Open het tabblad “**Moderatie**”.
3. Klik op “**Configureren**” naast “**Meldingen**”.
4. Klik op “**Inschakelen**” rechts van de titel van het scherm om het meldingssysteem aan te zetten.

<Settings start="reports" />

### Het kanaal instellen {#config-channel}

1. Voer het [commando `/settings`](../setup.md#settings) uit.
2. Open het tabblad “**Moderatie**”.
3. Klik op “**Configureren**” naast “**Meldingen**”.
4. Klik op “**Bewerken**” naast “**Ontvangst van meldingen**”.
5. Selecteer in het venster het gewenste kanaal (_bijv. #meldingen of #reports_), of vink “**Maak een kanaal voor mij aan**” aan zodat RaidProtect een privékanaal `meldingen` maakt.

Selecteer je geen kanaal, of het logkanaal, dan volgen meldingen je algemene logkanaal.

<SettingsModal name="reportChannel" />

### De meldingsrol instellen {#config-role}

1. Voer het [commando `/settings`](../setup.md#settings) uit.
2. Open het tabblad “**Moderatie**”.
3. Klik op “**Configureren**” naast “**Meldingen**”.
4. Klik op “**Bewerken**” naast “**Meldingsrol**”.
5. Selecteer in het venster de gewenste rol (_bijv. @Moderator of @Meldingen-ping_), of vink een “**Andere vermelding**” aan: `@everyone`, `@here` of “**Maak een rol voor mij aan**” (RaidProtect maakt de rol `Nieuwe melding`).

Is er geen rol ingesteld, dan wordt `@here` vermeld.

<SettingsModal name="reportRole" />

:::warning
Het kanaal moet voorbehouden zijn aan moderators en beheerders, zodat meldingen goed worden afgehandeld.
:::

### Meldingen groeperen {#group}

De schakelaar “**Groeperen**” bepaalt hoe meerdere meldingen over hetzelfde lid worden getoond:

- **Ingeschakeld** *(standaard)*: meldingen over hetzelfde lid worden in één alert gegroepeerd.
- **Uitgeschakeld**: elke melding maakt een eigen aparte alert aan.

Klik in het scherm Meldingen op “**Inschakelen**” of “**Uitschakelen**” naast “**Groeperen**”.

<a id="config-notify"></a>

### Melding aan de melder {#notify}

De knop “**Bewerken**” naast “**Melding aan de melder**” opent een venster waarin je kiest wat het lid dat de melding heeft gedaan per DM ontvangt zodra zijn melding is afgehandeld:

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

Met de “**Vertrouwde rol**” kunnen je meest betrouwbare leden bij nood meteen ingrijpen: wanneer een lid met deze rol een melding doet, kan hij de optie “**Preventieve actie**” aanvinken om de gemelde gebruiker een **preventieve time-out van 24 uur** te geven, in afwachting van de afhandeling door een moderator.

1. Voer het [commando `/settings`](../setup.md#settings) uit.
2. Open het tabblad “**Moderatie**”.
3. Klik op “**Configureren**” naast “**Meldingen**”.
4. Klik op “**Bewerken**” naast “**Vertrouwde rol**”.
5. Selecteer in het venster de rol, of vink “**Maak een rol voor mij aan**” aan (RaidProtect maakt de rol `Vertrouwde melder`). Laat het veld leeg om de vertrouwde rol uit te schakelen.

Zo werkt de preventieve time-out:

- De preventieve time-out is **stil**: de gemelde gebruiker ontvangt geen DM zolang een moderator de sanctie niet heeft bevestigd.
- De reden is “**Preventieve sanctie:**” gevolgd door de reden van de melding.
- Gaat de melding over een bericht, dan wordt dat bericht verwijderd.
- De alert wordt als dringend gemarkeerd: de vermelding wordt voorafgegaan door “**🛑 Dringende melding**”.
- De sanctie is gekoppeld aan de melding: de moderator die de melding afhandelt, kan haar bevestigen of annuleren.

:::info
Deze functie is voorbehouden aan [**Premium**](/nl/premium)-servers.
:::

### Reputatie van melders {#bad-reporters}

De knop “**Bewerken**” naast “**Valse melders**” opent het venster “**Reputatie van melders**”, waarmee je kunt ingrijpen bij leden van wie de meldingen regelmatig worden geweigerd:

- **Drempel**: aantal geweigerde meldingen vóór actie (3, 5, 6, 10 of 15; standaard “**Uitgeschakeld**”).
- **Periode**: de periode waarover wordt geteld (7, 14, 30, 60 of 90 dagen; standaard 30 dagen).
- **Actie** zodra de drempel is bereikt:
  - “**Moderators op de hoogte brengen**” *(standaard)*: er wordt een alert verstuurd met de knop “**Meldingen blokkeren**” en een sanctieknop (bijv. “**De melder waarschuwen**”).
  - “**Automatisch blokkeren**”: het lid kan geen meldingen meer versturen.
  - “**Automatisch bestraffen**”: de ingestelde sanctie wordt toegepast.
  - “**Blokkeren en bestraffen**”: combineert de twee vorige acties.
- **Sanctie**: de sanctie voor de valse melder (standaard Waarschuwing, Time-out, Mute, Kick of Ban).

<SettingsModal name="reportBad" />

:::info
Zonder ingestelde [Mute-rol](./sanctions.mdx#mute) valt de sanctie Mute terug op een time-out.
:::

:::tip
Je kunt een lid ook op elk moment handmatig blokkeren voor meldingen met het [commando `/block`](./utilities.mdx#block).
:::

## Meldingen afhandelen {#manage}

Elke melding komt in het ingestelde kanaal binnen als een alert met meerdere acties:

- **🙋 Oppakken:** Klik op “**Oppakken**” om andere moderators te laten weten dat jij je met deze melding bezighoudt. De knop wordt dan “**Opgepakt**”.

- **✅ Opgelost:** Is de melding terecht maar is er geen sanctie nodig (situatie anders opgelost: waarschuwing in gesprek, bericht door de auteur verwijderd...), klik dan op “**Opgelost**”. De melding wordt als geaccepteerd gemarkeerd, zonder de gemelde gebruiker te sanctioneren. Wil je wel sanctioneren, gebruik dan het menu “**Dit lid sanctioneren…**” hieronder.

- **❌ Weigeren:** Is de melding niet terecht, klik dan op “**Weigeren**”. Weigeringen tellen mee voor de [reputatie van melders](#bad-reporters).

- **⚖️ Sanctioneren:** Met het menu “**Dit lid sanctioneren…**”, beschikbaar zodra de melding is opgepakt, pas je direct een sanctie toe op de gemelde gebruiker, zonder het meldingskanaal te verlaten.

Als [groeperen](#group) is ingeschakeld, worden volgende meldingen over hetzelfde lid aan de bestaande alert toegevoegd (bijvoorbeeld “**3 berichten & 1 profiel gemeld door 2 gebruikers**”) in plaats van een nieuwe te maken.

:::note
Zorg dat je moderators goed zijn opgeleid in het gebruik van deze functie en moedig je actieve leden aan er verantwoord mee om te gaan!
:::

## Veelgestelde vragen {#faq}

### Hoe meld ik een lid of een bericht?

Een lid kan met de rechtermuisknop op een bericht of profiel klikken, “Apps” kiezen en dan “Bericht melden” of “Gebruiker melden”. Het kan ook via de knop van een infopaneel of via het commando `/report (member)` in elk kanaal: de reden vul je daarna in een venster in.

### Waar komen meldingen binnen?

Ze worden verstuurd naar het meldingskanaal dat je instelt, of anders naar je algemene logkanaal. Dit kanaal moet voorbehouden zijn aan moderators en beheerders, zodat meldingen goed worden afgehandeld.

### Welke rol wordt bij elke melding vermeld?

De meldingsrol die je instelt, of `@everyone`. Zonder instelling vermeldt RaidProtect `@here`.

### Hoe beperk ik valse meldingen?

De instelling “Valse melders” werkt op leden van wie de meldingen regelmatig worden geweigerd. Je bepaalt een drempel en een telperiode, en daarna een actie: moderators op de hoogte brengen, meldingen blokkeren, bestraffen, of allebei. Je kunt een lid ook handmatig blokkeren met het [commando `/block`](./utilities.mdx#block).
