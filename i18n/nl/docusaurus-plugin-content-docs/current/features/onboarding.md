---
title: "Discord-welkomstbericht en automatische rollen"
heading: "Aankomsten: nieuwe leden verwelkomen en screenen"
sidebar_label: Aankomsten en welkom
description: "Verwelkom nieuwe leden van je Discord-server met een bericht en een kaart, geef ze een automatische rol en filter te recente accounts."
keywords: ["welkomstbericht", "joinbericht", "vertrekbericht", "autorole", "automatische rol", "accountleeftijd", "nieuwe accounts", "profielfoto"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Een nieuw lid dat op je Discord-server aankomt, moet zich verwacht voelen en de juiste rol krijgen, zonder dat iemand van het team er iets voor hoeft te doen. RaidProtect stuurt een **welkomstbericht** met een kaart op zijn naam en geeft hem zijn **automatische rollen**. Het controleert ook toegevoegde **bots** en houdt **accounts die speciaal zijn aangemaakt** op afstand, die vaak bij [raids](/learn/discord-raid) worden gebruikt.

<InBrief>

- <BotIcon name="User" />**Waarvoor:** elk nieuw lid verwelkomen, zijn rollen geven en te recente accounts weigeren.
- <BotIcon name="Time" />**Standaard:** geen welkomstbericht zolang je geen kanaal hebt gekozen.
- <BotIcon name="Settings" />**Waar instellen:** <SettingsPath to={['Aankomsten']} />, naast de [captcha](./captcha.md) en de [Auto RaidMode](./raid-mode.md).

</InBrief>

## <BotIcon name="User" />Wat gebeurt er als een lid binnenkomt? {#working}

RaidProtect controleert eerst het account en verwelkomt het dan. Een geweigerd account krijgt dus geen automatische rol en geen welkomstbericht.

1. **Het controleert de aankomst.** De [raidmodus](./raid-mode.md#action), de [minimale accountleeftijd](#minage) en daarna de [captcha](./captcha.md) gelden, als ze actief zijn.
2. **Het verwelkomt het lid.** Zodra het lid is toegelaten, krijgt het zijn [automatische rollen](#autorole) en zijn [welkomstbericht](#welcome-message).

## <BotIcon name="ChannelText" />Welkomstbericht {#welcome-message}

Het welkomstbericht wordt verstuurd in het kanaal van je keuze zodra een lid op de server is toegelaten. Het bevat je tekst, als je er een hebt geschreven, en een **welkomstkaart** die voor elk lid wordt gemaakt: zijn avatar, “Welkom bij” gevolgd door de naam van de server, en zijn lidnummer, zonder de bots mee te tellen.

<Settings start="welcome" />

### Het welkomstbericht inschakelen {#welcome-config}

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open het tabblad “**Aankomsten**”.
3. Klik op “**Instellen**” naast “**Welkomstbericht**”.
4. Kies bij “**Welkomstkanaal**” het tekstkanaal waarin het bericht wordt verstuurd. Door een kanaal te kiezen schakel je het bericht in.

Het welkomstkanaal kan niet hetzelfde zijn als dat van de captcha, de jail, de HoneyPot of de DISCON. Als het kanaal wordt verwijderd, wordt de instelling leeggemaakt.

Met de schakelaar rechtsboven in het scherm schakel je het welkomstbericht in of uit. Onder het scherm verschijnt een voorbeeld van het bericht dat bij elke wijziging wordt bijgewerkt.

Met de knop “**Kanaal verwijderen**”, die onder de keuzelijst staat zodra een kanaal is gekozen, haal je het kanaal weer weg: het bericht wordt dan niet meer openbaar geplaatst en alleen de welkomstkaart van de [Activity van de captcha](./captcha.md#activity) blijft actief.

:::info
Om bots te herkennen heeft RaidProtect de machtiging **Server beheren** nodig. Zonder die machtiging waarschuwt het scherm van het welkomstbericht je, en tellen het nummer op de kaart en `{server.human_count}` de bots ook mee.
:::

### Tekst en variabelen {#welcome-text}

<SettingsPath to={['Aankomsten', 'Welkomstbericht', 'Inhoud van het bericht', 'Tekst']} />

Schrijf je bericht in “**Bericht 1**” (maximaal 400 tekens per bericht) en bevestig. Laat alle velden leeg om alleen de kaart te sturen: het bericht gaat dan zonder tekst weg, en de kaart en de [knoppen](#welcome-buttons) staan er alleen, zonder de kleurbalk.

<SettingsModal name="welcomeText" />

**Meerdere willekeurig gekozen berichten:** vul ook “**Bericht 2**” in om het welkom af te wisselen. Elk nieuw lid krijgt een van de ingevulde berichten, willekeurig gekozen, en het voorbeeld in het scherm toont het eerste. Je hebt 2 berichten in de gratis versie en 4 met [Premium](/premium) (“**Bericht 3 (Premium)**” en “**Bericht 4 (Premium)**”).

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

<SettingsPath to={['Aankomsten', 'Welkomstbericht', 'Inhoud van het bericht', 'Uiterlijk']} />

De knop “**Uiterlijk**” opent een venster met twee instellingen:

<SettingsModal name="welcomeLook" />

| Instelling | Keuzes |
|---|---|
| “**Berichtformaat**” | “**Embed**” *(standaard)*: het klassieke formaat, met de tekst en de kaart in een embed. “**Components V2**”: de tekst, de kaart en de knoppen in één blok, met de nieuwe opmaak van Discord. |
| “**Achtergrond van de kaart**” | “**RaidProtect**” *(standaard)*: het RaidProtect-kleurverloop. “**Effen licht**” of “**Effen donker**”: een effen achtergrond, zonder verloop. “**Eigen kleur**” (<PremiumTag />): de kleur van je keuze, met de kleurkiezer “**Achtergrondkleur (premium)**”. |

Zonder Premium wordt een eigen kleur niet opgeslagen, maar je andere keuzes wel.

### Opties {#welcome-mention}

<SettingsPath to={['Aankomsten', 'Welkomstbericht', 'Opties']} />

De regel “**Opties**” vat de opties van het bericht samen. Klik op “**Instellen**” om ze in een venster te wijzigen:

<SettingsModal name="welcomeOptions" />

- “**Lid vermelden**”, standaard aangevinkt: de vermelding geeft het lid een melding wanneer zijn of haar welkomstbericht wordt geplaatst. Er worden alleen nieuwkomers vermeld, nooit `@everyone` of rollen.
- “**Welkom wissen als het lid snel weggaat**”, standaard niet aangevinkt: als het lid de server binnen 30 minuten verlaat (24 uur met [Premium](/premium)), wordt het welkomstbericht gewist. Groepsvertrekken, bijvoorbeeld na een raid, worden gezamenlijk afgehandeld.

### Knoppen {#welcome-buttons}

<SettingsPath to={['Aankomsten', 'Welkomstbericht', 'Knoppen beheren']} />

Je kunt onder het bericht knoppen toevoegen die naar een kanaal van de server leiden, bijvoorbeeld “Lees het reglement”. Kies “**Knop toevoegen**”, geef hem een naam en kies het kanaal dat je wilt koppelen.

Je kunt hem ook een **emoji** geven: een standaardemoji, of een emoji van deze server (`<:naam:id>`, `:naam:` of zijn ID). Een ongeldige emoji verhindert het opslaan niet: de knop wordt zonder emoji aangemaakt.

Om een knop te wijzigen of te verwijderen, selecteer je hem in dezelfde lijst.

Heeft je server een servergids (Server Guide) met acties, dan biedt “**Knoppen beheren**” ook “**Toevoegen vanuit de servergids**” aan (“Neemt de acties van je servergids over”). Een venster “**Knoppen van de servergids**” toont de acties van de gids: elke aangevinkte actie wordt een knop naar het bijbehorende kanaal, met zijn titel en emoji. Een knop die al bestaat voor hetzelfde kanaal wordt vervangen. Het totaal blijft binnen de onderstaande limiet: wordt die overschreden, dan wordt niets opgeslagen en geeft een bericht het maximum aan.

**Limieten:** 2 knoppen in de gratis versie, 4 knoppen in de [premium](/premium)-versie. Als Premium afloopt, blijven alleen de eerste 2 knoppen zichtbaar.

### Kleur <span className="badge-premium">Premium</span> {#welcome-color}

<PremiumCard only compact>

Geef het welkomstbericht je eigen kleur: de balk links en de kaart krijgen dezelfde tint.

Klik bij “**Inhoud van het bericht**” op “**Kleur**” en neem een kleur uit de lijst of kies je eigen kleur met “**Eigen kleur**”.

Kies je niets, dan krijgt het bericht de kleur van je [aangepaste bot](/premium), en anders de standaardkleur.

</PremiumCard>

### Toestroom en raids {#welcome-raid}

- **Groeperen:** wanneer veel leden tegelijk binnenkomen, worden de aankomsten gegroepeerd om het kanaal niet te overspoelen.
- **Pauze tijdens een raid:** zolang de [RaidMode](./raid-mode.md) van RaidProtect of de [Joinlock](./join-lock.mdx) actief is, wordt er geen welkomstbericht verstuurd.

## <BotIcon name="Role" />Automatische rollen {#autorole}

Automatische rollen worden aan elk nieuw lid gegeven zodra het binnenkomt, of nadat de [captcha](./captcha.md) is gelukt als die actief is. Ze vervangen de vroegere automatische rol van de captcha, waarvan de instelling automatisch is overgenomen.

<SettingsPath to={['Aankomsten', 'Automatische rollen']} />

Selecteer een of meer rollen. Klik op “**Resetten**” om alle automatische rollen te verwijderen.

<Settings start="autorole" />

**Limieten:** 3 rollen in de gratis versie, 10 rollen in de [premium](/premium)-versie.

**Kies rollen zonder machtigingen:** een rol die bij binnenkomst wordt gegeven, zou geen enkele macht moeten verlenen. RaidProtect weigert:

- rollen die door een integratie worden beheerd;
- rollen die boven die van RaidProtect of boven die van jou staan;
- rollen met een moderatiemachtiging;
- de niet-geverifieerde rol van de captcha.

Het waarschuwt je als een gekozen rol later machtigingen krijgt. Heeft een gekozen rol geweigerde machtigingen, dan toont het foutvak een knop “**Deze rechten verwijderen**” (“**@rol corrigeren**” bij meerdere rollen) die ze voor je verwijdert. De voorwaarden zijn dezelfde als voor de [Tagrol](./tag-role.md): machtiging **Rollen beheren**, een rol die hoger staat en geen machtiging die je zelf niet hebt.

:::warning
Gebruikt je server een andere bot voor zijn automatische rol, dan geeft die de rol misschien vóór de captcha. Vervang hem door de automatische rollen van RaidProtect.
:::

## <BotIcon name="Bots" />Aankomst van bots {#bots}

De **antibot** van RaidProtect controleert de bots die je server betreden.

<SettingsPath to={['Aankomsten', 'Bots']} />

- **Botrollen:** gegeven aan elke bot bij binnenkomst, **in plaats van** de [automatische rollen](#autorole). Zonder gekozen rol krijgen de bots de automatische rollen. **Limieten:** 1 rol in de gratis versie, 15 met [Premium](/premium).
- **Niet-toegestane bots kicken:** elke toegevoegde bot wordt gekickt, tenzij hij eerder is [toegestaan](#bypass-bot). Standaard uitgeschakeld.
- **Beheer van aankomende bots:** wie het kicken kan in- of uitschakelen en een bot kan toestaan met `/bypass bot`.

| Beheer van aankomende bots | Wie dit kan |
|---|---|
| “**Alleen de eigenaar**” | De eigenaar van de server. |
| “**Geauthenticeerde beheerders**” | Leden met de machtiging Beheerder en een geopende [Authentication Manager](./authentication-manager.mdx)-sessie op de server. |
| “**Beheerders**” | Leden met de machtiging Beheerder, zonder sessie. |

Standaard is dat alleen de eigenaar op servers die RaidProtect al hadden, en zijn dat geauthenticeerde beheerders op nieuwe servers. De eigenaar van de server kan het altijd, en alleen hij wijzigt deze instelling.

Voor de rollen van bots weigert RaidProtect rollen die door een integratie worden beheerd, rollen boven die van RaidProtect of boven die van jou, en rollen met de machtiging **Beheerder**. Een rol met een moderatiemachtiging wordt geaccepteerd, met een waarschuwing: bewaar hem voor vertrouwde bots.

### Een bot toestaan {#bypass-bot}

<Command name="/bypass bot [bot]" />

Dit commando volgt het [beheer van aankomende bots](#bots): standaard moet je de eigenaar van de server zijn of een geauthenticeerde beheerder. Vervang `[bot]` door de bot die je wilt toestaan: hij kan de server **één keer** betreden, binnen 10 minuten, zonder te worden gekickt. Zonder bot toont het commando de bots die nu zijn toegestaan. Elke toestemming wordt in je logs vermeld.

:::info
RaidProtect heeft de machtiging “**Leden kicken**” nodig, en een rol boven die van de bot om hem te kicken. Anders meldt het log dat en blijft de bot.
:::

## <BotIcon name="Calendar" />Minimale accountleeftijd {#minage}

Raids gebruiken vaak accounts die net daarvoor zijn aangemaakt. Eis een minimumleeftijd voor de Discord-accounts van nieuwe leden: te recente accounts worden gekickt of in de wachtrij gezet. Het filter geldt bij elke aankomst, niet alleen tijdens een raid.

<SettingsPath to={['Aankomsten', 'Minimale accountleeftijd']} />

1. Kies bij “**Minimale accountleeftijd**” 2 uur, 12 uur, 1 dag of 2 dagen, of een “**Aangepaste waarde**” (bijvoorbeeld `0y 3d 1h`, maximaal 10 jaar).
2. Kies bij “**Actie**” wat er met te recente accounts gebeurt.

Om het filter uit te schakelen, klik je op “**Resetten**”. RaidProtect heeft de machtiging `KICK_MEMBERS` nodig.

<Settings start="minage" />

### Acties {#minage-action}

| Actie | Effect op een te recent account |
|---|---|
| “**Kicken**” (standaard) | Het account wordt bij elke poging gekickt zolang het te recent is. |
| “**Quarantaine tot de vereiste leeftijd**” | Het account komt binnen zonder iets van de server te zien (via de [Jailrol](./sanctions.mdx#jail)) en komt uit de quarantaine zodra het de vereiste leeftijd heeft, op de aangegeven datum. |
| “**Bij de ingang vasthouden**” | Het account wordt tegengehouden door een [captcha](./captcha.md) die pas kan worden opgelost zodra de leeftijd is bereikt. |

Het account krijgt een dm met de datum waarop het toegang tot de server krijgt. Kicks, quarantaines en bans worden vastgelegd in het logkanaal.

Twee acties vragen om een andere instelling:

- “**Quarantaine tot de vereiste leeftijd**” vraagt om een jailrol, ingesteld op het tabblad “**Moderatie**” > “**Sancties**”. Zonder die rol stelt RaidProtect voor hem in te stellen of in plaats daarvan “**Bannen tot de vereiste leeftijd**” te kiezen: het account verlaat de server en zijn ban wordt automatisch op de juiste datum opgeheven.
- “**Bij de ingang vasthouden**” vereist een actieve [captcha](./captcha.md).

### Een te recent account toestaan {#bypass-minage}

<Command name="/bypass minage [user]" />

Vervang `[user]` door de [ID](../guides/id.mdx) van het lid: het heeft 10 minuten om de server te betreden zonder door de vereiste leeftijd te worden geblokkeerd. Zonder gebruiker toont het commando de lijst van de gebruikers die nu zijn toegestaan.

Het commando heft ook de quarantaine van een te recent account op. `/unjail` doet dat niet: het wijst op het commando dat je moet gebruiken.

## Veelgestelde vragen {#faq}

### Hoe stel ik een welkomstbericht in op Discord?

Gebruik met RaidProtect `/settings`, open het tabblad “**Aankomsten**” en klik op “**Instellen**” naast “**Welkomstbericht**”. Kies een kanaal: het bericht is ingeschakeld, met een standaardtekst en een kaart op naam van het lid. Daarna kun je de [tekst](#welcome-text), het [uiterlijk](#welcome-look) en de [knoppen](#welcome-buttons) wijzigen.

### Hoe geef ik nieuwe leden automatisch een rol op Discord?

Open in `/settings` het tabblad “**Aankomsten**”, klik op “**Instellen**” naast “**Automatische rollen**” en selecteer de rollen. Elk nieuw lid krijgt ze bij binnenkomst, of nadat het de [captcha](./captcha.md) heeft gehaald als die actief is.

### Waarom wordt het welkomstbericht niet verstuurd?

Controleer of de schakelaar aan staat en of er een kanaal is gekozen: is het kanaal verwijderd, dan wordt de instelling leeggemaakt. Met een captcha gaat het bericht pas weg na een geslaagde captcha. Het wordt ook gepauzeerd tijdens een raid of een [Joinlock](./join-lock.mdx).

### Hoe voorkom ik dat er bots aan een Discord-server worden toegevoegd?

Schakel “**Niet-toegestane bots kicken**” in bij de instellingen voor de [aankomst van bots](#bots): elke toegevoegde bot wordt gekickt, tenzij je hem eerder hebt toegestaan met `/bypass bot [bot]`.

### Is het welkomstbericht gratis?

Ja, met de kaart, 2 willekeurig gekozen berichten en 2 knoppen. [Premium](/premium) gaat naar 4 berichten en 4 knoppen, en voegt de kleur van het bericht en een eigen kleur voor de achtergrond van de kaart toe.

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
