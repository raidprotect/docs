---
title: Installatie
description: "Installeer en configureer RaidProtect in een paar minuten op je Discord-server, met de /setup-assistent en daarna het /settings-dashboard."
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"RaidProtect instellen op een Discord-server","description":"Het beveiligingsbot RaidProtect installeren en configureren met de commando's /setup en /settings.","step":[{"@type":"HowToStep","position":1,"name":"/setup uitvoeren","text":"Typ /setup in een kanaal waar de bot actief is om de installatieassistent te openen."},{"@type":"HowToStep","position":2,"name":"De modules kiezen","text":"Selecteer de functies die je wilt installeren in het menu “Kies de modules om te installeren” en klik daarna op “Inschakelen”."},{"@type":"HowToStep","position":3,"name":"De samenvatting bevestigen","text":"De bot toont een samenvatting van wat hij gaat aanmaken en inschakelen. Klik nogmaals op “Inschakelen” om het toe te passen."},{"@type":"HowToStep","position":4,"name":"Bijstellen met /settings","text":"Gebruik /settings wanneer je wilt: het dashboard groepeert de instellingen in vijf tabbladen: Algemeen, Aankomsten, Bescherming, Moderatie en Hulpmiddelen."}]}).replace(/</g, '\\u003c')}</script>
</Head>

RaidProtect configureer je met twee commando's: [`/setup`](#install), een assistent die in één keer de essentiële beveiligingen installeert, en [`/settings`](#settings), het dashboard waarmee je al het overige op elk moment instelt. Deze gids legt uit hoe je ze gebruikt.

## Waar begin je? {#etapes}

Voor een server die helemaal opnieuw begint, is dit de aanbevolen volgorde:

1. **Voer [`/setup`](#install) uit** en kies de modules die je wilt installeren. RaidProtect maakt het logkanaal en de benodigde kanalen en rollen aan en past de wijzigingen toe na een samenvatting.
2. **Open het tabblad “Aankomsten” van [`/settings`](#settings)**: stel de [captcha](./features/captcha.md), de [Auto RaidMode](./features/raid-mode.md) en het [welkom voor nieuwe leden](./features/onboarding.md) in.
3. **Open het tabblad “Moderatie”**: controleer het logkanaal en de [sancties](./features/sanctions.mdx) (jail- en muterol).
4. **Stel de [antispam](./features/anti-spam.mdx) in** op het tabblad “Bescherming”: een preset is genoeg om te beginnen.

:::info Discord Community
De [Community-modus](./guides/community.md) van Discord is maar voor een paar instellingen nodig, zoals het blokkeren van uitnodigingen door de Auto RaidMode en het [sluiten van DM's](./features/dm-lock.mdx). De captcha werkt ook zonder.
:::

## Begeleide installatie {#install}

Het commando `/setup` is voorbehouden aan beheerders. Het installeert in één keer de modules die je kiest, met beproefde standaardwaarden die je daarna in `/settings` kunt bijstellen.

### 🔧 De modules kiezen {#recommended}

1. Voer het commando `/setup` uit.
2. Selecteer in het menu “**Kies de modules om te installeren**” de gewenste functies: Commando's via berichten, Auto RaidMode, Captcha, Minimale accountleeftijd, Antispam, Meldingen, Tagrol, DM's sluiten en HoneyPot. Modules die al actief zijn, zijn vooraf aangevinkt.
3. Klik op “**Inschakelen**”.
4. De bot geeft een samenvatting van wat hij gaat aanmaken of hergebruiken. Klik nogmaals op “**Inschakelen**” om het toe te passen, of op “**Terug**” om de selectie te wijzigen.

<Settings start="setup" />

Na je bevestiging doet RaidProtect het volgende:

- Hij maakt het kanaal `#raidprotect-logs` aan als het nog niet bestaat, zichtbaar voor beheerders en voor wie de bot heeft toegevoegd.
- Hij haalt gevaarlijke machtigingen weg bij `@everyone` (Beheerder, Bannen, Kicken, Server beheren, het beheren van kanalen, rollen, berichten, webhooks en threads, @everyone vermelden, Time-out geven).
- Hij schakelt elke gekozen module in met de standaardwaarden: voorvoegsel `?`, Auto RaidMode bij 10 leden in 10 seconden, captcha met het kanaal `#verificatie` en de rol `@Niet geverifieerd`, minimumleeftijd van 6 uur, antispam en meldingen ingeschakeld, rol `@Tag`, DM's gesloten, het valkanaal van de [HoneyPot](./features/honeypot.md).

:::tip Een module uitschakelen
Een module uitvinken in `/setup` schakelt hem niet uit. Om een functie uit te zetten, ga je via [`/settings`](#settings).
:::

De [automatische rollen en het welkomstbericht](./features/onboarding.md) horen niet bij de assistent: stel ze in op het tabblad “**Aankomsten**” van `/settings`.

### 🧭 Nieuwe installatieassistent {#wizard}

Een nieuwe `/setup`-assistent vervangt de lijst met modules door een begeleid traject:

- **Sectie voor sectie**: Algemeen (met de taal van de server), Aankomsten, Bescherming en Moderatie, telkens één stap. Een **compacte weergave** zet alles op één scherm, één klik verderop.
- **Voorstellen op maat**: afhankelijk van de grootte van de server, of die openbaar is, een community is of een tag heeft, vinkt de assistent de aanbevolen beveiligingen vooraf aan en zegt hij waarom.
- **Meer modules**: het [welkomstbericht](./features/onboarding.md#welcome-message) (met zijn kanaal), het filter [Andere servers](./features/automod.md#servers), dat uitnodigingen naar andere servers wist, en de [preventieve slowmode](./features/slowmode.md) ([Premium](/nl/premium)) in het kanaal van jouw keuze. De [DISCON](./features/discon.md) wordt daar uitgelegd: hij is altijd actief, je hoeft niets te installeren.
- **Een controle voor je begint**: hij meldt de machtigingen die RaidProtect mist en de rollen die boven die van RaidProtect staan, met een knop “**Opnieuw controleren**”.
- **Een samenvatting** van wat er wordt aangemaakt, gewijzigd of ingesteld. Er wordt niets toegepast vóór “**Installeren**”.
- **Een server die al is ingesteld, wordt gecontroleerd en niet opnieuw gedaan**: het bestaande captchapaneel en de al actieve DM-sluiting blijven behouden.
- **En daarna**: een voorvertoning van de [beveiligingsaudit](./features/audit.md) sluit de installatie af, met snelkoppelingen om de captcha te testen, het welkomstbericht aan te passen of alle instellingen te openen. Een mislukte stap hervat je door `/setup` opnieuw uit te voeren.

## De configuratie wijzigen {#settings}

Het commando `/settings` opent het dashboard van RaidProtect. Het is voorbehouden aan beheerders en verschijnt als tijdelijk privébericht dat alleen jij ziet.

### 🔍 Het dashboard {#menu}

De instellingen staan verdeeld over vijf tabbladen:

- **Algemeen**: [taal](./language.md), [commando's via berichten](./guides/prefix.md), [machtigingen](./guides/prefix.md#permissions), tijdzone van de server en [rolhiërarchie](#hierarchy).
- **Aankomsten**: [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [minimale accountleeftijd](./features/onboarding.md#minage), [automatische rollen](./features/onboarding.md#autorole) en [welkomstbericht](./features/onboarding.md#welcome-message).
- **Bescherming**: [DISCON](./features/discon.md), [antispam](./features/anti-spam.mdx), [Automod](./features/automod.md) ([afbeeldingsfilter](./features/scam-images.md), [links](./features/automod.md#links), [andere servers](./features/automod.md#servers) en [bestandsextensies](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [preventieve slowmode](./features/slowmode.md), [Authentification Manager](./features/authentication-manager.mdx) en [DM's sluiten](./features/dm-lock.mdx).
- **Moderatie**: [sancties](./features/sanctions.mdx), [dubbele accounts](./features/alt-accounts.md)\*, logs, [meldingen](./features/reports.md) en [transparantie](./features/transparency.md).
- **Hulpmiddelen**: [tagrol](./features/tag-role.md), [kanaalvergrendeling](./features/channel-lock.md), [dienstrol](./features/moderation.mdx#onduty) en berichtencache.

\* Maakt deel uit van de Identity Update, die in experiment is en al beschikbaar is in de bèta.

Elke regel toont de huidige waarde van de instelling en een knop: “**Configureren**” opent een eigen scherm, “**Bewerken**” opent een invoervenster. Elke wijziging geldt meteen.

`/settings` opent ook als RaidProtect de machtigingen **Kanalen beheren** of **Rollen beheren** mist. Elke actie die ze nodig heeft (“**Maak er een voor mij aan**”, de captcha inschakelen of het kanaal ervan kiezen, het kanaal van de HoneyPot, de jail en de meldingen) wordt dan geweigerd, met vermelding van de ontbrekende machtigingen. Op het captchascherm zijn de kanaalkiezer en de knoppen “**Maken**” en “**Inschakelen**” grijs zolang RaidProtect niet over **Leden kicken** en **Rollen beheren** beschikt.

Na een update wijst een badge **Nieuw** twee weken lang de instellingen aan die net zijn toegevoegd, en ook hun tabblad zolang je het niet hebt geopend.

Verken het dashboard hieronder, de knoppen zijn klikbaar:

<Settings start="home:arrivals" />

:::info Premium-functies
Schermen die alleen voor [Premium](/nl/premium) zijn, kun je wel bekijken.
:::

### 🕒 Tijdzone {#timezone}

De tijdzone wordt gebruikt voor alles wat RaidProtect op een vast tijdstip publiceert, zoals de [transparantiesamenvattingen](./features/transparency.md#recaps).

1. Voer het commando `/settings` uit.
2. Klik op het tabblad “**Algemeen**” op “**Bewerken**” naast “**Tijdzone**”.
3. Kies je UTC-verschil, of vul een tijdzone-ID in zoals `Europe/Paris`, zodat de zomertijd automatisch wordt verwerkt.

Zonder instelling staat de server op UTC.

### 🪜 Rolhiërarchie {#hierarchy}

Discord laat een bot alleen rollen beheren die onder zijn hoogste rol staan. Een rol boven RaidProtect kan hij niet geven, niet weghalen en ook niet gebruiken om een lid te sanctioneren dat die rol heeft. Het scherm “**Hiërarchie**” maakt de balans op:

1. Voer het commando `/settings` uit.
2. Klik op het tabblad “**Algemeen**” op “**Controleren**” naast “**Hiërarchie**”.

<Settings start="hierarchy" />

Het scherm toont de positie van de hoogste rol van RaidProtect, en daarna:

- **Instellingen die niet kunnen werken**: de rollen boven RaidProtect die hij toch moet geven of weghalen, zoals de jailrol of een automatische rol, met de instelling die ze gebruikt.
- **Rollen boven RaidProtect**: elk met het aantal leden. RaidProtect kan deze leden niet sanctioneren.
- **Rollen beheerd door een integratie**: die van een bot, van boosts of van een abonnement. Niemand geeft ze met de hand; als ze boven RaidProtect staan, beletten ze hem alleen de leden te sanctioneren die ze hebben.

Om dit op te lossen, open je Serverinstellingen > Rollen, sleep je de rol van RaidProtect boven de rollen die hij moet beheren en klik je op “**Opnieuw controleren**”. “**RaidProtect hoger zetten**” loopt deze stappen na.

:::info
Je kunt een rol alleen onder je eigen hoogste rol plaatsen, tenzij je de eigenaar van de server bent.
:::

### 🔄 Een instelling resetten {#reset}

1. Ga naar de gewenste instelling.
2. Klik op “**Resetten**”.

De reset geldt meteen, zonder bevestiging. Alleen vernietigende acties, zoals het verwijderen van de captcha, vragen om bevestiging.

### 🎨 De bot aanpassen <span className="badge-premium">Premium</span> {#customize}

Met de knop “**Aanpassen**” onderaan het dashboard verander je het uiterlijk van RaidProtect op jouw server: bijnaam, avatar, banner, lettertype, effect en kleuren van de bijnaam.

<Settings start="customize" />

Toegestane afbeeldingen zijn PNG, JPEG, GIF of WebP, tot 10 MB. Als Premium eindigt, keren de avatar, de banner en de stijl van de bijnaam terug naar die van RaidProtect; de bijnaam blijft behouden.

## Welke configuratie past bij jouw server? {#quelle-config}

De `/setup`-assistent dekt de essentie al af. Als je helemaal opnieuw begint, of je installatie met een AI voorbereidt, zoek dan op wat bij jouw server past: elke behoefte verwijst naar de functie die erop antwoordt.

- **[Raids](/nl/learn/discord-raid), golven accounts die in één keer binnenkomen**: de [Auto RaidMode](./features/raid-mode.md) blokkeert of filtert nieuwe leden zolang de aanval duurt, en met de [DISCON](./features/discon.md) beveilig je de hele server met één klik strenger.
- **[Spam](/nl/learn/spam-discord), reclame, oplichtingslinks**: de [antispam](./features/anti-spam.mdx) sanctioneert automatisch, en de [HoneyPot](./features/honeypot.md) lokt spamaccounts in de val.
- **[Bots](/nl/learn/self-bot) die massaal joinen**: de [captcha](./features/captcha.md) laat elk nieuw lid bewijzen dat het een mens is, en de [minimale accountleeftijd](./features/onboarding.md#minage) weert accounts die de dag ervoor zijn aangemaakt.
- **Oplichting met afbeeldingen** (nepgiveaways, phishing): het [afbeeldingsfilter](./features/scam-images.md) herkent en verwijdert ze.
- **Een risico op een [nuke](/nl/learn/discord-nuke) of gehackte staffaccounts**: pas het [principe van de minste rechten](/nl/learn/least-privilege) toe en gebruik de [Authentification Manager](./features/authentication-manager.mdx).
- **Een community die je kan helpen met moderatie**: schakel de [meldingen](./features/reports.md) in.

Stel daarna de [sancties](./features/sanctions.mdx) (kick, time-out, ban, jail) af op jouw server.

:::info Een probleem met de configuratie?
Als je een probleem tegenkomt, bekijk dan het onderdeel [Storingen](./guides/malfunctions.md) of kom naar onze [supportserver](https://raidprotect.bot/discord) voor hulp.
:::
