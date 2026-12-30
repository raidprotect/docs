---
title: "Anti-raid voor Discord: bescherm je server"
heading: "Anti-raid: massale aankomsten blokkeren"
sidebar_label: Anti-raid
description: "De anti-raid van RaidProtect herkent golven van accounts op je Discord-server en blokkeert ze automatisch. Instellingen, commando's en veelgestelde vragen."
keywords: ["aanval", "raid", "massale joins", "botraid", "server aangevallen", "raidbeveiliging", "anti-raid"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

Een [Discord-raid](/learn/discord-raid) is een golf accounts die in een paar seconden je server joinen om hem te spammen of je leden lastig te vallen. De **anti-raid** van RaidProtect herkent die golf en stopt hem zelf, ook als er geen moderator online is. Jij kiest wat de bot met de nieuwkomers doet: uitnodigingen blokkeren, ze kicken of ze naar de [captcha](./captcha.md) sturen.

<RaidModeMockup />

<InBrief>

- <BotIcon name="AntiraidWhite" />**Waarvoor:** een massale instroom van accounts stoppen en de server weer openen zodra de golf voorbij is.
- <BotIcon name="Time" />**Standaard:** hij gaat af bij 10 nieuwe leden in 10 seconden en duurt 5 minuten.
- <BotIcon name="Settings" />**Waar instellen:** <SettingsPath to={['Aankomsten', 'Auto RaidMode']} />

</InBrief>

## <BotIcon name="AntiraidWhite" />Hoe werkt de anti-raid? {#raid-mode}

<Anchor id="working" />Tijdens een raid komen de accounts sneller binnen dan je moderators ze kunnen bannen. RaidProtect behandelt ze dus niet één voor één: hij zet de server in de **raidmodus**, die op alle nieuwkomers tegelijk inwerkt.

1. **Hij herkent de golf.** De **Auto RaidMode** telt de nieuwkomers over 10 seconden. Boven jouw drempel schakelt hij de raidmodus in.
2. **Hij blokkeert de nieuwkomers.** Standaard sluit Discord de uitnodigingen. Je kunt [een andere actie](#action) kiezen.
3. **Hij behandelt de golf.** De accounts die al binnen zijn, worden gekickt, of achter de captcha gezet als je een captcha-actie hebt gekozen.
4. **Hij opent de server weer.** De raidmodus gaat uit na de [gekozen duur](#duration), maximaal 24 uur.

Een bericht in je logkanaal meldt elke inschakeling en elke uitschakeling. Het [welkomstbericht](./onboarding.md#welcome-message) wordt in die tijd gepauzeerd, zodat het onthaalkanaal niet volloopt.

## <BotIcon name="Settings" />De automatische anti-raid instellen {#config}

1. Gebruik de [opdracht `/settings`](../setup.md#settings).
2. Open het tabblad “**Aankomsten**”.
3. Klik op “**Instellen**” naast “**Auto RaidMode**”.
4. Schakel hem in met de schakelaar rechtsboven.

Alle instellingen hieronder staan op dit scherm. RaidProtect heeft de machtiging **Server beheren** nodig.

<Settings start="antiraid" />

### Aantal nieuwkomers {#threshold}

<SettingsPath to={['Aankomsten', 'Auto RaidMode', 'Aantal leden / 10 seconden']} />

Kies 10, 15, 20 of 30 leden in 10 seconden, of een “**Aangepaste waarde**”. Tussen 10 en 20 past bij de meeste servers. Komen er bij jou vaak veel leden tegelijk binnen, verhoog dan dit aantal: anders kan een gewone aankondiging of een partnerschap de raidmodus laten afgaan zonder dat er een raid is (een vals alarm).

### Duur {#duration}

<SettingsPath to={['Aankomsten', 'Auto RaidMode', 'Duur tot uitschakelen']} />

Kies 1, 2, 5 of 10 minuten, of een “**Aangepaste waarde**” van 10 seconden tot 24 uur (bijvoorbeeld `5m 30s`). Standaard duurt de raidmodus 5 minuten.

### Actie tijdens de raid {#action}

<SettingsPath to={['Aankomsten', 'Auto RaidMode', 'Actie tijdens de raid']} />

| Actie | Wat er met nieuwe accounts gebeurt | Beschikbaarheid |
|---|---|---|
| “**Uitnodigingen blokkeren**” (standaard) | Discord sluit de uitnodigingen van de server, niemand komt binnen. | Gratis, community vereist |
| “**Nieuwkomers kicken**” | Elke nieuwkomer wordt gekickt, met een privébericht dat uitnodigt om na de raid terug te komen. | <PremiumTag /> |
| “**Naar de captcha sturen**” | Nieuwkomers moeten de captcha halen om binnen te komen. | Gratis, actieve captcha vereist |
| “**Captcha bevroren tijdens de raid**” | Nieuwkomers wachten tot het einde van de golf voor ze de captcha doen. | Gratis, actieve captcha vereist |

:::warning
“**Uitnodigingen blokkeren**” vraagt om de communityfuncties van Discord. [Controleer of de community op je server is ingeschakeld.](../guides/community.md) De andere acties werken zonder.

Kies je een captcha-actie terwijl de captcha niet bruikbaar is, dan kickt RaidProtect de golf en blokkeert daarna de uitnodigingen.
:::

:::tip
Stel bij een captcha-actie de [activering van de captcha](./captcha.md#trigger) in op **Automatisch**: je nieuwe leden doen hem dan alleen tijdens een raid.
:::

#### Nieuwkomers kicken <span className="badge-premium">Premium</span> {#kick-mode}

<PremiumCard only compact>

De actie “**Nieuwkomers kicken**” werkt zonder de Discord-community. Ze vervangt de vroegere schakelaar “**Kickmodus**”. Als Premium afloopt, valt de actie terug op “**Uitnodigingen blokkeren**”.

</PremiumCard>

### DM's sluiten tijdens een raid {#close-dm}

<SettingsPath to={['Aankomsten', 'Auto RaidMode', "DM's sluiten"]} />

Raiders gebruiken hun doortocht vaak om je leden in een privébericht [oplichting](/learn/token-grabber) en phishing te sturen. Met deze optie gaan de DM's tussen leden van de server dicht zodra de Auto RaidMode wordt ingeschakeld, en krijgen ze aan het eind hun vorige instelling terug.

Ze geldt alleen met de actie “**Uitnodigingen blokkeren**”. Om DM's permanent te sluiten gebruik je het [sluiten van DM's](./dm-lock.mdx).

## <BotIcon name="Alert" />De raidmodus met de hand in- of uitschakelen {#enable}

Zie je een raid beginnen onder de drempel, of verwacht je een aanval? Wacht dan niet op de detectie.

<Command name="/raidmode [status] [duration]" />

- **Zonder optie** toont het commando de status van de raidmodus, met een knop om hem in of uit te schakelen.
- <Anchor id="disable" />**`[status]`**: `True` om hem in te schakelen, `False` om hem te stoppen.
- **`[duration]`**: bijvoorbeeld `30m` of `2h`, maximaal 24 uur. Zonder duur geldt die van de Auto RaidMode.

De handmatige raidmodus past dezelfde [actie](#action) toe als de Auto RaidMode. Het commando is ook [bruikbaar met een prefix](../guides/prefix.md).

Wil je de server langer dan 24 uur voor nieuwe leden sluiten, gebruik dan liever de [Joinlock](./join-lock.mdx) met `/joinlock`.

## <BotIcon name="User" />Een lid binnenlaten tijdens een raid {#bypass-raid}

Verwacht je iemand die je vertrouwt? Geef die persoon 10 minuten om de server te joinen zonder gekickt te worden.

<Command name="/bypass raid [user]" />

Vervang `[user]` door zijn [ID](../guides/id.mdx). Zonder gebruiker toont het commando de lijst van toegelaten leden, maximaal 7 tegelijk.

:::warning
Dit commando is alleen nuttig met de actie “**Nieuwkomers kicken**”. Zijn de uitnodigingen geblokkeerd, dan laat Discord niemand binnen. Gebruik bij een captcha-actie de [bypass van de captcha](./captcha.md#bypass).
:::

## <BotIcon name="Calendar" />Te nieuwe accounts weigeren {#minage}

Raids gebruiken vaak accounts die dezelfde dag zijn gemaakt. Je kunt ze het hele jaar weigeren, niet alleen tijdens een golf.

<FeatureCard icon="Calendar" title="Minimale accountleeftijd" to="/docs/features/onboarding#minage">

Kies de vereiste leeftijd en wat er met te jonge accounts gebeurt: kick, quarantaine tot de vereiste leeftijd, of wachten achter de captcha.

</FeatureCard>

### Een nieuw account toestaan {#bypass-minage}

<Command name="/bypass minage [user]" />

Alles staat uitgelegd bij de [bypass van de minimumleeftijd](./onboarding.md#bypass-minage).

## Veelgestelde vragen {#faq}

### Mijn Discord-server wordt geraid, wat nu?

Schakel meteen de raidmodus in met `/raidmode` om de nieuwkomers te stoppen. Spammen de raiders die al binnen zijn, vergrendel dan de betreffende kanalen met [`/lock`](./channel-lock.md), of zet [DISCON](./discon.md) op niveau 1 om `@everyone` het recht om te schrijven te ontnemen. Zodra het weer rustig is, ban je de resterende accounts en herstel je getroffen kanalen of rollen met de [back-ups](./backup.md).

### Hoe bescherm je je Discord-server tegen raids?

Schakel de Auto RaidMode in, eis een [minimale accountleeftijd](./onboarding.md#minage) en zet een [captcha](./captcha.md) bij de ingang. De [antispam](./anti-spam.mdx) regelt de berichten van wie toch binnenkomt.

### Is de anti-raid van RaidProtect gratis?

Ja. De automatische detectie, het commando `/raidmode`, het blokkeren van uitnodigingen en de twee captcha-acties zijn gratis. Alleen de actie “**Nieuwkomers kicken**” is voorbehouden aan [Premium](/premium)-servers.

### De raidmodus ging af zonder raid, hoe voorkom ik dat?

Er kwamen veel leden tegelijk binnen, bijvoorbeeld na een aankondiging. Stop hem met `/raidmode` en verhoog daarna het [aantal nieuwkomers](#threshold) in de instellingen van de Auto RaidMode.

### Wat is het verschil tussen de anti-raid en de antispam?

De anti-raid bewaakt de **nieuwkomers**: hij stopt een golf accounts die de server joinen. De [antispam](./anti-spam.mdx) bewaakt de **berichten**: hij sanctioneert een lid dat er te veel stuurt.

### Wordt de raidmodus automatisch ingeschakeld?

Ja. Standaard schakelen we de raidmodus in zodra 10 gebruikers in 10 seconden je server joinen. Deze drempel is instelbaar in de instellingen van de Auto RaidMode.

### Wat doet de raidmodus met nieuwkomers?

Dat hangt af van de gekozen actie: uitnodigingen blokkeren (standaard), nieuwkomers kicken ([Premium](/premium)), ze naar de captcha sturen, of ze achter een bevroren captcha laten wachten tot het einde van de golf.

### Hoe schakel ik de raidmodus handmatig in?

Een gebruiker met de machtiging om te kicken voert de opdracht `/raidmode` uit. Er wordt dan een bericht in het logkanaal geplaatst om de activering te melden en de gekozen actie wordt op nieuwkomers toegepast.

### Schakelt de raidmodus zichzelf uit?

Ja. Hij gaat uit na de duur die je in `/raidmode` hebt gekozen, of anders na de duur van de Auto RaidMode (standaard 5 minuten, maximaal 24 uur). Je kunt hem eerder stoppen met hetzelfde commando.

### Moet ik Discord Community inschakelen?

Alleen voor de actie “**Uitnodigingen blokkeren**”, die gebruikmaakt van het sluiten van uitnodigingen door Discord. De acties “**Nieuwkomers kicken**”, “**Naar de captcha sturen**” en “**Captcha bevroren tijdens de raid**” werken zonder.

### Kan ik een legitiem lid laten joinen tijdens een raid?

Ja, met het commando `/bypass raid [user]` wanneer de actie “**Nieuwkomers kicken**” is: het lid heeft dan 10 minuten om te joinen zonder gekickt te worden (maximaal 7 bypass-gebruikers tegelijk). Gebruik bij de captcha-acties `/bypass captcha [user]`.
