---
title: Anti-raid
description: "De raidmodus van RaidProtect blokkeert massale instroom op je Discord-server onmiddellijk en automatisch zodra een verdachte golf wordt gedetecteerd."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

{/* <RaidModeMockup /> : verouderd sinds 3.5.0 (toont kicken als enige actie van de raidmodus) */}

## Raidmodus {#raid-mode}

De **raidmodus** van RaidProtect is een noodfunctie die nieuwe gebruikers behandelt die tijdens een [verdachte golf van nieuwe leden](/nl/learn/discord-raid) je server proberen te joinen, voor maximaal 24 uur. Onze beveiligingsbot schakelt hem zelf in zodra hij een golf detecteert, en je kunt hem ook handmatig activeren. Jij kiest wat we met de nieuwkomers doen: uitnodigingen blokkeren, ze kicken of ze naar de [captcha](./captcha.md) sturen. Om de server langdurig te sluiten voor nieuwe leden gebruik je de [opdracht `/joinlock`](./join-lock.mdx).

### ❓ Hoe werkt de raidmodus? {#working}

- **Detectie:** **Auto RaidMode** schakelt de raidmodus in wanneer te veel gebruikers tegelijk je server joinen. Standaard gaat hij af bij 10 nieuwe leden in 10 seconden.
- **Reactie:** tijdens de raidmodus worden nieuwkomers behandeld volgens de [actie tijdens de raid](#action) die je hebt gekozen. Ook de accounts van de golf die de modus heeft geactiveerd worden behandeld: gekickt, of teruggestuurd achter de captcha bij de captcha-acties.
- **Einde:** de raidmodus schakelt zichzelf uit na de [ingestelde duur](#duration), standaard 5 minuten.
- **Logs:** bij elke activering en deactivering wordt een bericht in het logkanaal geplaatst.
- **Welkom:** het [welkomstbericht](./onboarding.md#welcome-message) zwijgt tijdens de golf, om het welkomstkanaal niet te overspoelen.

:::warning
Bij de actie “**Uitnodigingen blokkeren**” (standaard) zijn de communityfuncties van Discord onmisbaar voor de raidmodus. [Volg onze gids om te controleren of Community op je server is ingeschakeld.](../guides/community.md) De andere acties werken zonder Community.
:::

#### Activering {#enable}

Een gebruiker met de machtiging om te kicken kan de raidmodus handmatig inschakelen.

Gebruik de opdracht: ```/raidmode [status] [duration]```

- Zonder optie toont de opdracht de status van de raidmodus, met een knop om hem in of uit te schakelen.
- Vervang `[status]` door **True** om hem in te schakelen, **False** om hem uit te schakelen.
- Vervang `[duration]` door de gewenste duur (bijvoorbeeld `30m` of `2h`, maximaal 24 uur). Zonder duur nemen we die van Auto RaidMode over.

Er wordt automatisch een bericht in het logkanaal geplaatst om de activering te melden. De handmatige raidmodus past dezelfde [actie](#action) toe als Auto RaidMode.

#### Deactivering {#disable}

De raidmodus schakelt zichzelf uit aan het einde van zijn duur. Je kunt hem ook eerder stoppen met de opdracht `/raidmode`, zodra de dreiging voorbij is. 😇

:::info
De opdracht `raidmode` is [te gebruiken met een prefix](../guides/prefix.md).
:::

### 🚨 Automatische raidmodus instellen {#config}

Als je server vaak veel nieuwe leden tegelijk verwelkomt, is het verstandig de drempel aan te passen om valse positieven te voorkomen. Alle instellingen staan op hetzelfde scherm.

1. Gebruik de [opdracht `/settings`](../setup.md#settings).
2. Open het tabblad “**Aankomsten**”.
3. Klik op “**Instellen**” naast “**Auto RaidMode**”.

De schakelaar rechtsboven op het scherm schakelt Auto RaidMode in of uit. RaidProtect heeft de machtiging `MANAGE_GUILD` nodig.

<Settings start="antiraid" />

#### Ledendrempel {#threshold}

1. Gebruik de [opdracht `/settings`](../setup.md#settings).
2. Open het tabblad “**Aankomsten**”.
3. Klik op “**Instellen**” naast “**Auto RaidMode**”.
4. Kies bij “**Aantal leden / 10 seconden**” 10, 15, 20 of 30 leden, of een “**Aangepaste waarde**”.

De drempel wordt geteld over een venster van 10 seconden. De standaardwaarde is 10 leden.

:::note
We raden een waarde tussen 10 en 20 leden per 10 seconden aan voor een goede werking van het systeem.
:::

#### Duur van de raidmodus {#duration}

1. Gebruik de [opdracht `/settings`](../setup.md#settings).
2. Open het tabblad “**Aankomsten**”.
3. Klik op “**Instellen**” naast “**Auto RaidMode**”.
4. Kies bij “**Duur tot uitschakelen**” 1, 2, 5 of 10 minuten, of een “**Aangepaste waarde**” van 10 seconden tot 24 uur (bijvoorbeeld `5m 30s`).

De standaardduur is 5 minuten.

#### Actie tijdens de raid {#action}

1. Gebruik de [opdracht `/settings`](../setup.md#settings).
2. Open het tabblad “**Aankomsten**”.
3. Klik op “**Instellen**” naast “**Auto RaidMode**”.
4. Kies bij “**Actie tijdens de raid**” de actie die op nieuwkomers wordt toegepast.

| Actie | Effect op nieuwkomers | Beschikbaarheid |
|---|---|---|
| “**Uitnodigingen blokkeren**” (standaard) | Discord sluit de uitnodigingen van de server, niemand nieuws komt binnen. | Gratis, Community vereist |
| “**Nieuwkomers kicken**” | Elke nieuwkomer wordt gekickt en krijgt een privébericht met de uitnodiging om terug te komen zodra de raidmodus is uitgeschakeld. | [Premium](/nl/premium) |
| “**Naar de captcha sturen**” | Nieuwkomers doorlopen de captcha in plaats van te worden gekickt. | Gratis, actieve captcha vereist |
| “**Captcha bevroren tijdens de raid**” | Nieuwkomers wachten achter de captcha en doorlopen hem na de golf. | Gratis, actieve captcha vereist |

:::tip
Stel bij de captcha-acties de [activering van de captcha](./captcha.md#trigger) in op **Automatisch**: de captcha is dan alleen verplicht tijdens raids en je nieuwkomers komen de rest van de tijd direct binnen.
:::

#### Kickmodus <span className="badge-premium">Premium</span> {#kick-mode}

De oude schakelaar “**Kickmodus**” is de actie “**Nieuwkomers kicken**” geworden van de [actie tijdens de raid](#action). Ze blijft voorbehouden aan [**Premium**](/nl/premium)-servers en werkt zonder Discord Community. Als Premium verloopt, gaat de actie terug naar “**Uitnodigingen blokkeren**”. Ook een captcha-actie waarvan de captcha niet bruikbaar is, valt terug op de normale modus (golf gekickt, daarna uitnodigingen geblokkeerd), nooit op kicken.

#### DM's automatisch sluiten {#close-dm}

Je kunt **Auto RaidMode** zo instellen dat hij **automatisch de DM's van de server sluit** zodra hij wordt ingeschakeld. Dat voegt een beschermingslaag toe tijdens een raid: nieuwe accounts kunnen je leden niet meer privé benaderen om ze te [phishen](/nl/learn/token-grabber) of op te lichten.

1. Gebruik de [opdracht `/settings`](../setup.md#settings).
2. Open het tabblad “**Aankomsten**”.
3. Klik op “**Instellen**” naast “**Auto RaidMode**”.
4. Klik op “**Inschakelen**” naast “**DM's sluiten**”.

Wanneer de raidmodus eindigt, krijgen de DM's hun vorige instelling terug.

:::info
Deze optie werkt alleen met de actie “**Uitnodigingen blokkeren**”, die via de veiligheidsmeldingen van Discord loopt. Ze vult de [permanente DM-sluiting](./dm-lock.mdx) aan: zonder permanente sluiting zijn de DM's alleen tijdens een actieve raid gesloten.
:::

### 🎫 Bypass van de raidmodus {#bypass-raid}

Verwacht je een legitiem lid terwijl er een raid bezig is? Sta toe dat die persoon ondanks de raidmodus kan joinen:

Gebruik de opdracht: ```/bypass raid [user]```

Vervang `[user]` door de gewenste [ID](../guides/id.mdx). Die persoon heeft dan 10 minuten om de server te joinen zonder door de raidmodus te worden gekickt. Je kunt de opdracht ook zonder gebruiker gebruiken om de huidige lijst met bypass-gebruikers te zien (maximaal 7 gebruikers tegelijk).

:::warning
De bypass van de raidmodus werkt alleen met de actie “**Nieuwkomers kicken**”: een gebruiker die al bij de uitnodiging is geblokkeerd, kan geen bypass krijgen. Gebruik bij de captcha-acties liever de [bypass van de captcha](./captcha.md#bypass).
:::

## Minimumleeftijd {#minage}

De minimumleeftijd van een account heeft een eigen sectie op de pagina [Aankomsten en welkom](./onboarding.md#minage): instelling van de leeftijd, keuze van de actie (kick, jail tot de vereiste leeftijd, vasthouden bij de ingang) en bypass.

### 🎂 Bypass van de minimale accountleeftijd {#bypass-minage}

Gebruik de opdracht ```/bypass minage [user]```, beschreven bij de [bypass van de minimumleeftijd](./onboarding.md#bypass-minage).

## Veelgestelde vragen {#faq}

### Wordt de raidmodus automatisch ingeschakeld?

Ja. Standaard schakelen we de raidmodus in zodra 10 gebruikers je server joinen binnen 10 seconden. Deze drempel is instelbaar in de instellingen van Auto RaidMode.

### Wat doet de raidmodus met nieuwkomers?

Dat hangt af van de gekozen actie: uitnodigingen blokkeren (standaard), nieuwkomers kicken ([Premium](/nl/premium)), ze naar de captcha sturen, of ze achter een bevroren captcha laten wachten tot het einde van de golf.

### Hoe schakel ik de raidmodus handmatig in?

Een gebruiker met de machtiging om te kicken voert de opdracht `/raidmode` uit. Er wordt dan een bericht in het logkanaal geplaatst om de activering te melden en de gekozen actie wordt op nieuwkomers toegepast.

### Schakelt de raidmodus zichzelf uit?

Ja. Hij stopt na de duur die in `/raidmode` is gekozen, of anders na de duur van Auto RaidMode (standaard 5 minuten, maximaal 24 uur). Je kunt hem eerder stoppen met dezelfde opdracht.

### Moet ik Discord Community inschakelen?

Alleen voor de actie “**Uitnodigingen blokkeren**”, die gebruikmaakt van het sluiten van uitnodigingen door Discord. De acties “**Nieuwkomers kicken**”, “**Naar de captcha sturen**” en “**Captcha bevroren tijdens de raid**” werken zonder.

### Kan ik een legitiem lid laten joinen tijdens een raid?

Ja, met de opdracht `/bypass raid [user]` wanneer de actie “**Nieuwkomers kicken**” is: het lid heeft dan 10 minuten om te joinen zonder te worden gekickt (maximaal 7 bypass-gebruikers tegelijk). Gebruik bij de captcha-acties `/bypass captcha [user]`.
