---
title: Aankomsten en welkom
description: "Het welkom van RaidProtect verwelkomt de nieuwe leden van je Discord-server, geeft hun rollen en filtert te recente accounts."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Het **welkom** van RaidProtect ontfermt zich over de nieuwe leden van je Discord-server zodra ze binnenkomen: een **welkomstbericht** met een kaart op hun naam, **automatische rollen** en een **minimale accountleeftijd** die accounts op afstand houdt die speciaal voor de gelegenheid zijn gemaakt en vaak bij [raids](/nl/learn/discord-raid) worden gebruikt. Deze drie instellingen vind je in het tabblad “**Aankomsten**” van `/settings`, naast de [captcha](./captcha.md) en de [Auto RaidMode](./raid-mode.md).

## ❓ Hoe werkt het? {#working}

Wanneer een gebruiker je server joint, gelden de [RaidMode](./raid-mode.md#action), de [minimale accountleeftijd](#minage) en daarna de [captcha](./captcha.md) voordat hij of zij wordt toegelaten. Na de toelating krijgt de gebruiker de [automatische rollen](#autorole) en het [welkomstbericht](#welcome-message).

## 👋 Welkomstbericht {#welcome-message}

Het welkomstbericht wordt verstuurd naar het kanaal van jouw keuze wanneer een lid tot de server wordt toegelaten. Het bevat een **welkomstkaart** die voor elk lid wordt gegenereerd (de avatar, “Welkom op” gevolgd door de servernaam en het ledennummer, zonder de bots mee te tellen), voorafgegaan door je tekst als je er een hebt geschreven. Om bots te herkennen heeft RaidProtect de machtiging **Server beheren** nodig: zonder die machtiging waarschuwt het scherm van het welkomstbericht je, en tellen het nummer op de kaart en `{server.human_count}` de bots ook mee.

<Settings start="welcome" />

### Het welkomstbericht inschakelen {#welcome-config}

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open het tabblad “**Aankomsten**”.
3. Klik op “**Instellen**” naast “**Welkomstbericht**”.
4. Kies bij “**Welkomstkanaal**” het tekstkanaal waarin het bericht wordt verstuurd. Door een kanaal te kiezen schakel je het bericht in.

Met de knop “**Kanaal verwijderen**”, die onder de keuzelijst staat zodra een kanaal is gekozen, haal je het kanaal weer weg: het bericht wordt dan niet meer openbaar geplaatst en alleen de welkomstkaart van de [Activity van de captcha](./captcha.md#activity) blijft actief.

Met de schakelaar rechtsboven in het scherm schakel je het welkomstbericht in of uit. Onder het scherm verschijnt een voorbeeld van het bericht dat bij elke wijziging wordt bijgewerkt.

:::info
Het welkomstkanaal kan niet hetzelfde zijn als dat van de captcha, de jail, de HoneyPot of de DISCON. Als het kanaal wordt verwijderd, wordt de instelling leeggemaakt.
:::

### Tekst en variabelen {#welcome-text}

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open het tabblad “**Aankomsten**”.
3. Klik op “**Instellen**” naast “**Welkomstbericht**”.
4. Klik bij “**Inhoud van het bericht**” op “**Tekst**”.
5. Schrijf je bericht in “**Bericht 1**” (maximaal 400 tekens per bericht) en bevestig. Laat alle velden leeg om alleen de kaart te versturen: het bericht gaat dan zonder tekst weg en de kaart en de [knoppen](#welcome-buttons) verschijnen alleen, zonder de kleurbalk.

<SettingsModal name="welcomeText" />

**Meerdere willekeurig gekozen berichten:** vul ook “**Bericht 2**” in om het welkom af te wisselen. Elk nieuw lid krijgt een van de ingevulde berichten, willekeurig gekozen, en het voorbeeld in het scherm toont het eerste. Je hebt 2 berichten in de gratis versie en 4 met [Premium](/nl/premium) (“**Bericht 3 (Premium)**” en “**Bericht 4 (Premium)**”).

Zolang je nooit een tekst hebt ingesteld, gebruikt het bericht de standaardtekst, “Welkom `{user.mention}` op **`{server.name}`**! 🎉”, in de taal van de server. Je kunt deze variabelen gebruiken:

| Variabele | Wordt vervangen door |
|---|---|
| `{user.mention}` | De vermelding van het lid |
| `{user.name}` | De gebruikersnaam van het lid |
| `{user.displayname}` | De weergavenaam van het lid |
| `{user.id}` | Het [ID](../guides/id.mdx) van het lid |
| `{user.created}` | De aanmaakdatum van het account, in relatieve vorm (bijvoorbeeld “3 jaar geleden”) |
| `{server.name}` | De naam van de server |
| `{server.member_count}` | Het aantal leden van de server |
| `{server.human_count}` | Het aantal leden van de server, zonder de bots |
| `{server.id}` | Het ID van de server |

:::tip
Met `{user.created}` ziet je team in één oogopslag een account dat dezelfde dag is gemaakt, bijvoorbeeld: “Welkom `{user.mention}`, account gemaakt `{user.created}`.”
:::

### Uiterlijk {#welcome-look}

De knop “**Uiterlijk**” bij “**Inhoud van het bericht**” opent een venster met twee instellingen:

<SettingsModal name="welcomeLook" />

| Instelling | Keuzes |
|---|---|
| “**Berichtformaat**” | “**Embed**” *(standaard)*: het klassieke formaat, met de tekst en de kaart in een embed. “**Components V2**”: de tekst, de kaart en de knoppen in één blok, met de nieuwe opmaak van Discord. |
| “**Achtergrond van de kaart**” | “**RaidProtect**” *(standaard)*: het RaidProtect-kleurverloop. “**Effen licht**” of “**Effen donker**”: een effen achtergrond, zonder kleurverloop. “**Eigen kleur**” (**Premium**): de kleur van jouw keuze, met de kleurkiezer “**Achtergrondkleur (premium)**”. |

Zonder Premium wordt een eigen kleur niet opgeslagen, maar je andere keuzes wel.

### Opties {#welcome-mention}

De regel “**Opties**” vat de opties van het bericht samen. Klik op “**Instellen**” om ze in een venster te wijzigen:

<SettingsModal name="welcomeOptions" />

- “**Lid vermelden**”, standaard aangevinkt: de vermelding geeft het lid een melding wanneer zijn of haar welkomstbericht wordt geplaatst. Er worden alleen nieuwkomers vermeld, nooit @everyone of rollen.
- “**Welkom wissen als het lid snel weggaat**”, standaard niet aangevinkt: als het lid de server binnen 30 minuten verlaat (24 uur met [Premium](/nl/premium)), wordt het welkomstbericht gewist. Groepsvertrekken, bijvoorbeeld na een raid, worden gezamenlijk afgehandeld.

### Knoppen {#welcome-buttons}

Onder het bericht kun je knoppen toevoegen die naar een kanaal van de server leiden, bijvoorbeeld “De regels lezen”.

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open het tabblad “**Aankomsten**”.
3. Klik op “**Instellen**” naast “**Welkomstbericht**”.
4. Kies bij “**Knoppen beheren**” voor “**Knop toevoegen**”.
5. Geef de knop een naam, kies het kanaal waaraan je hem koppelt en, als je wilt, een **emoji**: een standaard-emoji of een emoji van deze server (`<:naam:id>`, `:naam:` of het ID). Een ongeldige emoji verhindert het opslaan niet: de knop wordt zonder emoji gemaakt.

Om een knop te wijzigen of te verwijderen, selecteer je hem in dezelfde lijst.

Heeft je server een servergids (Server Guide) met acties, dan biedt “**Knoppen beheren**” ook “**Toevoegen vanuit de servergids**” aan (“Neemt de acties van je servergids over”). Een venster “**Knoppen van de servergids**” toont de acties van de gids: elke aangevinkte actie wordt een knop naar het bijbehorende kanaal, met zijn titel en emoji. Een knop die al bestaat voor hetzelfde kanaal wordt vervangen. Het totaal blijft binnen de onderstaande limiet: wordt die overschreden, dan wordt niets opgeslagen en geeft een bericht het maximum aan.

**Limieten:** 2 knoppen in de gratis versie, 4 knoppen in de [premium](/nl/premium)-versie. Als Premium afloopt, blijven alleen de eerste 2 knoppen zichtbaar.

### Kleur <span className="badge-premium">Premium</span> {#welcome-color}

Met [Premium](/nl/premium) klik je op “**Kleur**” bij “**Inhoud van het bericht**” om de kleur van de balk links van het bericht te kiezen: een RaidProtect-kleur uit de lijst of een willekeurige kleur met de kleurkiezer “**Eigen kleur**”. Als je die wijzigt, vervangt ze de kleur die in de lijst is gekozen. Zonder keuze neemt het bericht de kleur van de bijnaam van de bot over als je die hebt [aangepast](/nl/premium), anders de standaardkleur. De welkomstkaart krijgt dezelfde tint.

### Toestroom en raids {#welcome-raid}

- **Groeperen:** wanneer veel leden tegelijk binnenkomen, worden de aankomsten gegroepeerd om het kanaal niet te overspoelen.
- **Pauze tijdens een raid:** zolang de [RaidMode](./raid-mode.md) van RaidProtect of de [Joinlock](./join-lock.mdx) actief is, wordt er geen welkomstbericht verstuurd.

## 🏷️ Automatische rollen {#autorole}

Automatische rollen worden aan elk nieuw lid gegeven zodra het binnenkomt, of nadat de [captcha](./captcha.md) is gelukt als die actief is. Ze vervangen de vroegere automatische rol van de captcha, waarvan de instelling automatisch is overgenomen.

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open het tabblad “**Aankomsten**”.
3. Klik op “**Instellen**” naast “**Automatische rollen**”.
4. Selecteer een of meer rollen.

Om alle automatische rollen te verwijderen, klik je op “**Resetten**”.

<Settings start="autorole" />

**Limieten:** 3 rollen in de gratis versie, 10 rollen in de [premium](/nl/premium)-versie.

:::warning
Kies rollen zonder machtigingen: een rol die bij binnenkomst wordt gegeven, hoort geen enkele macht te verlenen. RaidProtect weigert rollen die door een integratie worden beheerd, rollen boven die van RaidProtect of boven die van jou, rollen die een moderatiemachtiging geven en de rol Niet geverifieerd van de captcha. Het waarschuwt je als een gekozen rol later machtigingen krijgt. Als een gekozen rol geweigerde machtigingen heeft, biedt het foutblok een knop “**Deze rechten verwijderen**” (“**@rol herstellen**” bij meerdere rollen) die ze in jouw plaats verwijdert, onder dezelfde voorwaarden als bij de [Tagrol](./tag-role.md): de machtiging **Rollen beheren**, een rol die hoger staat en geen machtigingen die je zelf niet hebt.
:::
:::info
Gebruikt je server een andere bot voor zijn automatische rol, dan geeft die de rol misschien vóór de captcha. Vervang hem door de automatische rollen van RaidProtect.
:::

## 🤖 Aankomst van bots {#bots}

Dit is de **antibot** van RaidProtect: hij controleert de bots die je server joinen.

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open het tabblad “**Aankomsten**”.
3. Klik op “**Instellen**” naast “**Bots**”.

- **Botrollen**: worden aan elke bot gegeven zodra hij binnenkomt, **in plaats van** de [automatische rollen](#autorole). Als er geen rol is gekozen, krijgen de bots de automatische rollen. **Limieten:** 1 rol in de gratis versie, 15 met [Premium](/nl/premium).
- **Niet-toegestane bots kicken**: elke toegevoegde bot wordt gekickt, tenzij hij vooraf [is toegestaan](#bypass-bot). Standaard uitgeschakeld.
- **Beheer van botaankomsten**: wie het kicken kan in- of uitschakelen en een bot kan toestaan met `/bypass bot`: “**Alleen eigenaar**”, “**Geauthenticeerde beheerders**” (machtiging **Beheerder** en een open sessie van de [Authentication Manager](./authentication-manager.mdx) op de server) of “**Beheerders**” (de machtiging **Beheerder** volstaat). De servereigenaar kan het altijd, en alleen hij wijzigt deze instelling. Standaard: alleen eigenaar op servers die RaidProtect al hadden, geauthenticeerde beheerders op nieuwe servers.

RaidProtect weigert rollen die door een integratie worden beheerd, rollen boven die van RaidProtect of boven die van jou en rollen met de machtiging **Beheerder**. Een rol met een moderatiemachtiging wordt geaccepteerd, met een waarschuwing: reserveer hem voor vertrouwde bots.

### Een bot toestaan {#bypass-bot}

Gebruik het commando: ```/bypass bot [bot]```

Vervang `[bot]` door de bot die je wilt toestaan: hij kan de server **één keer** joinen, binnen 10 minuten, zonder te worden gekickt. Zonder bot toont het commando de bots die op dat moment zijn toegestaan. Elke toestemming wordt in je logs vastgelegd.

:::info
RaidProtect heeft de machtiging “**Leden kicken**” nodig, en een rol boven die van de bot om hem te kicken. Anders meldt het log dat en blijft de bot.
:::

## 🎂 Minimale accountleeftijd {#minage}

Voor extra veiligheid kun je een minimale leeftijd eisen voor de Discord-accounts van nieuwe leden. Accounts die vlak voor een raid zijn gemaakt, komen er niet in. Het filter geldt bij elke aankomst.

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open het tabblad “**Aankomsten**”.
3. Klik op “**Instellen**” naast “**Minimale accountleeftijd**”.
4. Kies bij “**Minimale accountleeftijd**” 2 uur, 12 uur, 1 dag of 2 dagen, of een “**Aangepaste waarde**” (bijvoorbeeld `0y 3d 1h`, maximaal 10 jaar).
5. Kies bij “**Actie**” wat er met te recente accounts gebeurt.

Om het filter uit te schakelen, klik je op “**Resetten**”. RaidProtect heeft de machtiging `KICK_MEMBERS` nodig.

<Settings start="minage" />

### Acties {#minage-action}

| Actie | Effect op een te recent account |
|---|---|
| “**Kicken**” (standaard) | Het account wordt bij elke poging gekickt zolang het te recent is. |
| “**Quarantaine tot de vereiste leeftijd**” | Het account komt binnen zonder iets van de server te zien (via de [Jailrol](./sanctions.mdx#jail)) en komt uit de quarantaine zodra het de vereiste leeftijd heeft, op de aangegeven datum. |
| “**Bij de ingang vasthouden**” | Het account wordt tegengehouden door een [captcha](./captcha.md) die pas kan worden opgelost zodra de leeftijd is bereikt. |

Het account krijgt een dm met de datum waarop het toegang tot de server krijgt. Kicks, quarantaines en bans worden vastgelegd in het logkanaal.

:::info
- “**Quarantaine tot de vereiste leeftijd**” vereist een Jailrol, ingesteld via het tabblad “**Moderatie**” > “**Sancties**”. Zonder die rol biedt RaidProtect je aan hem in te stellen of terug te vallen op “**Bannen tot de vereiste leeftijd**”: het account verlaat de server en zijn ban wordt op de juiste datum automatisch opgeheven.
- “**Bij de ingang vasthouden**” vereist een actieve [captcha](./captcha.md).
:::

### 🎫 Bypass van de minimale leeftijd {#bypass-minage}

Gebruik het commando: ```/bypass minage [user]```

Vervang `[user]` door het gewenste [ID](../guides/id.mdx): die gebruiker heeft 10 minuten om de server te joinen zonder door de vereiste leeftijd te worden geblokkeerd. Je kunt het commando ook zonder gebruiker gebruiken om de huidige lijst van bypass-gebruikers te zien. Het heft ook de quarantaine van een te recent account op. `/unjail` doet dat niet: het geeft aan welk commando je moet gebruiken.

## Veelgestelde vragen {#faq}

### Wanneer wordt het welkomstbericht verstuurd?

Wanneer het lid wordt toegelaten: direct bij binnenkomst als de captcha niet van toepassing is, anders nadat de captcha is gelukt. Tijdens een raid of een Joinlock wordt het niet verstuurd.

### Kun je de welkomstkaart weglaten?

Nee, de welkomstkaart wordt bij elk welkomstbericht gevoegd. Je kunt wel de achtergrond wijzigen bij [Uiterlijk](#welcome-look): het RaidProtect-kleurverloop, een effen lichte of donkere achtergrond, of met Premium een kleur van je keuze.

### Hoeveel automatische rollen kun je geven?

3 rollen in de gratis versie en 10 met Premium. Rollen met een moderatiemachtiging worden geweigerd.

### Worden automatische rollen vóór de captcha gegeven?

Nee. Wanneer de captcha voor het lid geldt, krijgt het zijn automatische rollen nadat de captcha is gelukt.

### Welke minimale leeftijd moet je kiezen?

Een waarde van enkele uren tot 1 dag volstaat om de meeste voor een raid gemaakte accounts te weren, zonder echte leden te hinderen. Het [commando `/setup`](../setup.md) stelt standaard 6 uur in.

### Wordt een te recent account gebant?

Nee, niet standaard: het account wordt bij elke poging gekickt. Je kunt het ook in quarantaine zetten tot de vereiste leeftijd of achter de captcha vasthouden. De tijdelijke ban is slechts een terugvaloptie wanneer de Jailrol niet is ingesteld.
