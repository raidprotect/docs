---
title: "RaidProtect installeren op je Discord-server"
sidebar_label: Installatie
description: "Installeer RaidProtect in een paar minuten op je Discord-server: de assistent /setup zet de aanbevolen beveiliging aan, met /settings stel je de rest in."
keywords: ["installeren", "bot uitnodigen", "bot toevoegen", "instellen", "configureren", "aan de slag"]
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"RaidProtect installeren op een Discord-server","description":"Het beveiligingsbot RaidProtect installeren en configureren met de commando's /setup en /settings.","step":[{"@type":"HowToStep","position":1,"name":"/setup uitvoeren","text":"Typ /setup in een kanaal waar de bot actief is om de installatieassistent te openen."},{"@type":"HowToStep","position":2,"name":"De beveiliging kiezen","text":"Loop de onderdelen Algemeen, Nieuwe leden, Bescherming en Moderatie door. De aanbevolen beveiliging voor je server is al aangevinkt: pas ze naar wens aan."},{"@type":"HowToStep","position":3,"name":"Het overzicht bevestigen","text":"De bot toont een overzicht van wat hij gaat aanmaken, wijzigen en instellen. Klik op “Installeren” om het toe te passen."},{"@type":"HowToStep","position":4,"name":"Bijstellen met /settings","text":"Gebruik /settings wanneer je wilt: het dashboard groepeert de instellingen in vijf tabbladen: Algemeen, Aankomsten, Bescherming, Moderatie en Hulpmiddelen."}]}).replace(/</g, '\\u003c')}</script>
</Head>

Heb je RaidProtect net aan je Discord-server toegevoegd? Twee commando's volstaan om het in te stellen: [`/setup`](#install) installeert in één keer de aanbevolen beveiliging, en met [`/settings`](#settings) pas je daarna alles aan wanneer je wilt. Zit de bot nog niet op je server? [Nodig hem](https://raidprotect.bot/invite) eerst uit.

## <BotIcon name="Info" />Waar begin je? {#etapes}

Volg voor een server die vanaf nul begint deze volgorde:

1. **Controleer de plaats van de bot.** RaidProtect heeft de machtiging **Beheerder** nodig en een rol op het niveau van de beheerders: hij kan geen leden sanctioneren die [boven hem staan](#hierarchy).
2. **Start [`/setup`](#install)** en kies de beveiliging die je wilt installeren. RaidProtect maakt het logkanaal, de nodige kanalen en rollen aan, nadat je een overzicht hebt gezien.
3. **Stel de nieuwe leden in** in het tabblad “**Aankomsten**” van [`/settings`](#settings): de [captcha](./features/captcha.md), de [Auto RaidMode](./features/raid-mode.md) en het [onthaal van nieuwe leden](./features/onboarding.md).
4. **Stel de sancties in** in het tabblad “**Moderatie**”: de [jail- en mute-rollen](./features/sanctions.mdx). Het [logkanaal](./features/moderation.mdx#logs) van RaidProtect controleer je in het tabblad “**Hulpmiddelen**”.
5. **Stel de [antispam](./features/anti-spam.mdx) in** in het tabblad “**Bescherming**”: een voorinstelling volstaat om te beginnen.

:::info Discord Community
Maar een paar instellingen vragen om de [Community-modus](./guides/community.md) van Discord, zoals het blokkeren van uitnodigingen van de Auto RaidMode en het [sluiten van DM's](./features/dm-lock.mdx). De captcha werkt zonder.
:::

## <BotIcon name="Succeed" />De beveiliging installeren met /setup {#install}

<Command name="/setup" />

De assistent loodst je door elk onderdeel. Er wordt niets aangemaakt of gewijzigd vóór het laatste overzicht, behalve de taal, die meteen geldt zodra je haar kiest.

### De assistent volgen {#recommended}

<Settings start="setup:0" />

1. <Anchor id="wizard" />Voer het commando `/setup` uit. Als RaidProtect machtigingen mist, of als rollen boven die van RaidProtect staan, meldt de assistent het. Zodra een knop “**Opnieuw controleren**” verschijnt, los het op en klik erop.
2. Loop de onderdelen **Algemeen**, **Nieuwe leden**, **Bescherming** en **Moderatie** door met “**Volgende**”. Vink in elk onderdeel de gewenste beveiliging aan. Om alles op één scherm te zien, klik je op “**Compacte weergave**”.
3. Klik op “**Doorgaan**” om het overzicht te tonen van wat er wordt aangemaakt, gewijzigd of ingesteld.
4. Klik op “**Installeren**” om het toe te passen.

De assistent vinkt de aanbevolen beveiliging voor je server al aan, op basis van de grootte, of de server openbaar of een community is, of hij een tag heeft, en vertelt je waarom. Dit stelt elk onderdeel voor, en met welke beginwaarde:

| Onderdeel | Beveiliging | Beginwaarde |
|---|---|---|
| **Algemeen** | [Taal](./language.md) van de server | Die van je Discord-server |
| | [Commando's via berichten](./guides/prefix.md) | Prefix `?` |
| **Nieuwe leden** | [Auto RaidMode](./features/raid-mode.md) | 10 leden in 10 seconden |
| | [Captcha](./features/captcha.md) | Kanaal `#verificatie` en rol `@Niet geverifieerd` |
| | [Minimale accountleeftijd](./features/onboarding.md#minage) | 6 uur |
| | [Welkomstbericht](./features/onboarding.md#welcome-message) | In het kanaal van je keuze |
| **Bescherming** | [Antispam](./features/anti-spam.mdx) | Ingeschakeld |
| | [Andere servers](./features/automod.md#servers) | Verwijdert uitnodigingen naar andere servers |
| | [HoneyPot](./features/honeypot.md) | Een lokkanaal |
| | [Preventieve slowmode](./features/slowmode.md) <PremiumTag /> | In het kanaal van je keuze |
| | [DM's sluiten](./features/dm-lock.mdx) | Ingeschakeld |
| **Moderatie** | [Meldingen](./features/reports.md) | Ingeschakeld |
| | [Tagrol](./features/tag-role.md) | Rol `@Tag` |

[DISCON](./features/discon.md) wordt ook in de assistent uitgelegd: het is altijd actief, er valt niets te installeren. De [automatische rollen](./features/onboarding.md#autorole) staan er niet in: stel ze in via het tabblad “**Aankomsten**” van `/settings`.

### Wat RaidProtect op je server wijzigt {#changes}

Naast de gekozen beveiliging doet de installatie het volgende:

- **maakt het kanaal `#raidprotect-logs` aan** als het nog niet bestaat, zichtbaar voor de beheerders en de persoon die de bot heeft toegevoegd;
- **haalt gevaarlijke machtigingen weg bij `@everyone`**: Beheerder, Leden bannen, Leden kicken, Server beheren, Kanalen, Rollen, Berichten, Webhooks en Threads beheren, `@everyone` vermelden, Leden tijdelijk uitsluiten.

Aan het eind toont een voorproefje van de [beveiligingsaudit](./features/audit.md) wat nog beter kan. Met snelkoppelingen test je de captcha, pas je het welkomstbericht aan of open je alle instellingen.

### /setup later opnieuw uitvoeren {#rerun}

Je kunt `/setup` opnieuw uitvoeren op een al ingestelde server, of om een mislukte stap te hervatten. De actieve beveiliging is al aangevinkt en wordt niet opnieuw gedaan: het bestaande captchapaneel en het al actieve sluiten van DM's blijven behouden.

:::warning Een beveiliging uitschakelen
Een beveiliging uitvinken in `/setup` schakelt haar niet uit. Om haar uit te zetten ga je via [`/settings`](#settings).
:::

## <BotIcon name="Settings" />De configuratie wijzigen met /settings {#settings}

<Command name="/settings" />

Dit commando opent het dashboard van RaidProtect, in een tijdelijk bericht dat alleen jij ziet.

### Het dashboard {#menu}

Verken het hieronder, de knoppen zijn klikbaar:

<Settings start="home:arrivals" />

Elke regel toont de huidige waarde van de instelling en een knop: “**Configureren**” opent een eigen scherm, “**Bewerken**” opent een invoervenster. Elke wijziging geldt meteen.

| Tabblad | Wat je er instelt |
|---|---|
| **Algemeen** | [Taal](./language.md), [commando's via berichten](./guides/prefix.md), [machtigingen](./guides/prefix.md#permissions), [tijdzone](#timezone) van de server en [rolhiërarchie](#hierarchy) |
| **Aankomsten** | [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [minimale accountleeftijd](./features/onboarding.md#minage), [automatische rollen](./features/onboarding.md#autorole) en [welkomstbericht](./features/onboarding.md#welcome-message) |
| **Bescherming** | [DISCON](./features/discon.md), [antispam](./features/anti-spam.mdx), [AutoMod](./features/automod.md) ([afbeeldingsfilter](./features/scam-images.md), [links](./features/automod.md#links), [andere servers](./features/automod.md#servers) en [bestandsextensies](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [preventieve slowmode](./features/slowmode.md), [Authentication Manager](./features/authentication-manager.mdx) en [DM's sluiten](./features/dm-lock.mdx) |
| **Moderatie** | [Sancties](./features/sanctions.mdx), [moderatiebeleid](./features/sanctions.mdx#escalation), [dubbele accounts](./features/alt-accounts.md) (Identity Update, experiment alleen voor Premium-servers), [serverlogs](./features/logs.md), [meldingen](./features/reports.md) en [transparantie](./features/transparency.md) |
| **Hulpmiddelen** | [Back-ups](./features/backup.md), [tagrol](./features/tag-role.md), [kanaalvergrendeling](./features/channel-lock.md), [dienstrol](./features/moderation.mdx#onduty), [RaidProtect-logs](./features/moderation.mdx#logs) en berichtencache |

Schermen die alleen voor [Premium](/premium) zijn, kun je wel bekijken. Na een update wijst een badge **Nieuw** twee weken lang de instellingen aan die net zijn toegevoegd, en ook hun tabblad zolang je het niet hebt geopend.

<details>
<summary>Een knop is grijs of een actie wordt geweigerd</summary>

`/settings` opent ook als RaidProtect de machtigingen **Kanalen beheren** of **Rollen beheren** mist. Elke actie die ze nodig heeft (“**Maak er een voor mij aan**”, de captcha inschakelen of het kanaal ervan kiezen, het kanaal van de HoneyPot, de jail en de meldingen) wordt dan geweigerd, met vermelding van de ontbrekende machtigingen.

Op het captchascherm zijn de kanaalkiezer en de knoppen “**Maken**” en “**Inschakelen**” grijs zolang RaidProtect niet over **Leden kicken** en **Rollen beheren** beschikt.

</details>

### Rolhiërarchie {#hierarchy}

Discord laat een bot alleen rollen beheren die onder zijn hoogste rol staan. Staat een rol boven RaidProtect, dan kan de bot hem niet geven, niet weghalen en geen lid sanctioneren dat hem draagt. Het scherm “**Hiërarchie**” toont de betrokken rollen:

<SettingsPath to={['Algemeen', 'Hiërarchie']} />

Klik op “**Controleren**”.

<Settings start="hierarchy" />

Het scherm toont de positie van de hoogste rol van RaidProtect, en daarna:

- **Instellingen die niet kunnen werken**: de rollen boven RaidProtect die hij toch moet geven of weghalen, zoals de jailrol of een automatische rol, met de instelling die ze gebruikt.
- **Rollen boven RaidProtect**: elk met het aantal leden. RaidProtect kan deze leden niet sanctioneren.
- **Rollen die door een integratie worden beheerd**: die van een bot, van boosts of van een abonnement. Niemand geeft ze met de hand; staan ze boven RaidProtect, dan beletten ze alleen dat hij de leden sanctioneert die ze dragen.

**Om dit op te lossen** open je Serverinstellingen > Rollen en sleep je de rol van RaidProtect boven de rollen die hij moet beheren. Klik daarna op “**Opnieuw controleren**”. “**RaidProtect hoger zetten**” herhaalt deze stappen.

:::info
Je kunt een rol alleen onder je eigen hoogste rol plaatsen, tenzij je de eigenaar van de server bent.
:::

### Tijdzone {#timezone}

<SettingsPath to={['Algemeen', 'Tijdzone']} />

Ze wordt gebruikt voor alles wat RaidProtect op een vast tijdstip publiceert, zoals de [transparantieoverzichten](./features/transparency.md#recaps). Klik op “**Bewerken**” en kies je UTC-verschil, of voer een tijdzone-ID in zoals `Europe/Paris`, zodat de zomertijd automatisch wordt verwerkt. Zonder instelling staat de server op UTC.

### Een instelling resetten {#reset}

Open de instelling in `/settings` en klik op “**Resetten**”. Ze wordt meteen gereset, zonder bevestiging. Alleen destructieve acties, zoals het verwijderen van de captcha, vragen om bevestiging.

### De bot aanpassen <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

Met de knop “**Aanpassen**” onderaan het dashboard verander je het uiterlijk van RaidProtect op jouw server: bijnaam, avatar, banner, lettertype, effect en kleuren van de bijnaam.

Toegestane afbeeldingen zijn PNG, JPEG, GIF of WebP, tot 10 MB. Als Premium eindigt, keren de avatar, de banner en de stijl van de bijnaam terug naar die van RaidProtect; de bijnaam blijft behouden.

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />Welke configuratie past bij jouw server? {#quelle-config}

De assistent `/setup` dekt de basis al. Wil je verder gaan, of je installatie met een AI voorbereiden, begin dan bij wat je zorgen baart:

| Je probleem | Wat je moet instellen |
|---|---|
| [Raids](/learn/discord-raid): golven accounts die plots binnenkomen | De [Auto RaidMode](./features/raid-mode.md) blokkeert of filtert nieuwe leden tijdens de aanval. Met [DISCON](./features/discon.md) maak je de hele server met één klik strenger. |
| [Spam](/learn/spam-discord), reclame, oplichtingslinks | De [antispam](./features/anti-spam.mdx) sanctioneert automatisch. De [HoneyPot](./features/honeypot.md) vangt spamaccounts in de val. |
| [Bots](/learn/self-bot) die massaal joinen | De [captcha](./features/captcha.md) laat elke nieuweling bewijzen dat hij een mens is. De [minimale accountleeftijd](./features/onboarding.md#minage) weert accounts die gisteren zijn aangemaakt. |
| Oplichting in afbeeldingen (nep-giveaways, phishing) | Het [afbeeldingsfilter](./features/scam-images.md) detecteert en verwijdert ze. |
| Een risico op een [nuke](/learn/discord-nuke) of gehackte staffaccounts | Pas het [principe van de minste rechten](/learn/least-privilege) toe en gebruik de [Authentication Manager](./features/authentication-manager.mdx). |
| Een community die je kan helpen met modereren | Schakel de [meldingen](./features/reports.md) in. |

Stel daarna de [sancties](./features/sanctions.mdx) (kick, time-out, ban, jail) af op jouw server.

Een probleem met de configuratie? Bekijk de [storingen](./guides/malfunctions.md) of kom naar onze [supportserver](https://raidprotect.bot/discord).

## Veelgestelde vragen {#faq}

### Hoe voeg je RaidProtect toe aan een Discord-server?

[Nodig RaidProtect uit](https://raidprotect.bot/invite) via onze officiële website, geef hem de machtiging Beheerder en voer dan `/setup` uit. Er circuleren kopieën van de bot onder dezelfde naam: gebruik geen andere link.

### Wie kan /setup en /settings gebruiken?

Beide commando's zijn voorbehouden aan de beheerders van de server.

### Waarom heeft RaidProtect de machtiging Beheerder nodig?

Daarmee kan hij al je kanalen automatisch modereren. Zet zijn rol ook op het niveau van de beheerders: Discord laat hem geen lid sanctioneren waarvan de rol boven de zijne staat.

### Hoe schakel je een functie van RaidProtect uit?

Open `/settings`, ga naar het tabblad van de functie en schakel haar uit. `/setup` opnieuw uitvoeren en de beveiliging uitvinken is niet genoeg.
