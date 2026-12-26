---
title: "Dubbele accounts op Discord: opsporen en sanctioneren"
heading: "Dubbele accounts: opsporen en sanctioneren"
sidebar_label: Dubbele accounts
description: "Spoor dubbele accounts op je Discord-server op, koppel ze met /alt en voorkom dat een verbannen lid met een tweede account terugkomt."
keywords: ["alt account", "tweede account", "dubbel account", "ander account", "ban omzeilen", "gebande gebruiker terug", "banontduiking"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Je verbant een lid van je Discord-server en de dag erna komt het terug met een tweede account. Met de **dubbele accounts** van RaidProtect kan je team aangeven dat meerdere accounts van dezelfde persoon zijn. De [sancties](./sanctions.mdx) van het ene account gelden dan ook voor de andere.

<ExperimentCard title="Identity Update">

De **Identity Update** is een experiment, alleen voor <PremiumTag />-servers.

</ExperimentCard>

<InBrief>

- <BotIcon name="User" />**Waarvoor:** de accounts van dezelfde persoon koppelen, zodat die zijn sancties niet omzeilt.
- <BotIcon name="Alert" />**Standaard:** bij de captcha waarschuwt een waarschijnlijk dubbel account je team; de bot koppelt zelf alleen accounts met het vertrouwen “**Sterk**”.
- <BotIcon name="Settings" />**Waar je het instelt:** <SettingsPath to={['Moderatie', 'Dubbele accounts']} />

</InBrief>

## <BotIcon name="User" />Hoe werken dubbele accounts? {#working}

Een **groep** bundelt de accounts die je team als dezelfde persoon beschouwt. Groepen zijn eigen aan je server: er wordt niets gedeeld met andere servers. Een account komt op twee manieren in een groep:

- **Door je team**, met het [commando `/alt`](#alt).
- **Door de captcha**: de [Activity van de captcha](./captcha.md#activity-alts) kan zelf twee accounts koppelen als ze zeker dezelfde persoon zijn, of [je team waarschuwen](#alerts) bij een waarschijnlijke koppeling. Ze steunt op het apparaat, [nooit op het IP-adres](#ip).

Zodra de accounts zijn gekoppeld:

- **Gedeelde sancties** <PremiumTag />: ban, kick, mute, jail en time-out gelden ook voor de andere accounts van de groep, volgens de [modus](#modes) die je voor elke sanctie kiest. De sanctie blijft op naam van het beoogde account, de andere krijgen de status ervan. Time-outs en mutes van de AutoMod van Discord gelden ook voor de groep.
- **Gezamenlijk opheffen**: de sanctie van een van de accounts opheffen, welk account ook, heft ze voor allemaal op.
- **Gegroepeerd zoeken**: als je de [sancties van een account zoekt](./sanctions.mdx#search), zie je ook die van de andere accounts van de groep.
- **Logs**: koppelingen, verwijderingen en wijzigingen van het hoofdaccount worden vastgelegd in de [moderatielogs](./moderation.mdx#logs). De log van een sanctie noemt de gekoppelde accounts met hun gebruikersnaam en heeft in embedformaat een knop “**Gekoppelde accounts**” die het `/alt`-paneel van het gesanctioneerde lid opent.

Een sanctie geldt **nooit** voor accounts die de server modereren (beheer, serverbeheer, bannen, kicken of time-out geven), voor de eigenaar of voor bots.

**Limieten:** geen limiet op het aantal accounts per groep of het aantal groepen. Een sanctie geldt in één keer voor **10 gekoppelde accounts**: de volgende worden gesanctioneerd bij hun volgende bericht of bij hun komst, en de knop onder de sanctie sanctioneert ze meteen.

## <BotIcon name="Invite" />Accounts koppelen met /alt {#alt}

<Command name="/alt [user] [other]" />

<Settings start="alt:panel" />

- **Zonder optie** toont het commando de lijst van de groepen gekoppelde accounts van de server. Met de knop “**Accounts koppelen**” koppel je daar twee leden van de server, of twee accounts die er niet zijn via hun ID's.
- **Met `[user]`** toont het de groep van dat account, of alleen dat account als het aan geen ander is gekoppeld. Elk account staat er met zijn status (verbannen van de server, op de server, niet op de server, in quarantaine), het hoofdaccount bovenaan.
- **Met `[user]` en `[other]`** koppelt het direct de twee accounts, aangegeven als dezelfde persoon.

Vervang `[user]` en `[other]` door de vermelding of het [ID](../guides/id.mdx) van de gewenste accounts. Bots kunnen niet worden gekoppeld. De knoppen van `/alt` vragen dezelfde machtiging als het commando.

Is een van de accounts van de groep al verbannen, dan delen de gekoppelde accounts dezelfde ban <PremiumTag />. RaidProtect stelt voor om de andere accounts “**Ook bannen**”, de ban van het verbannen account voor iedereen op te heffen met “**Ban opheffen**”, of “**Later**” te beslissen.

### Een groep beheren {#manage-group}

Vanuit het paneel van een groep voegt “**Een lid koppelen**” een account toe: een lid van de server, of het Discord-ID van een account dat er niet is. Elk account heeft ook zijn “...”-menu:

- “**Hoofdaccount**” maakt er het account van dat blijft als [Eén account per persoon](#single-account) actief is.
- “**Zijn /alt openen**” toont zijn paneel.
- “**Uit de groep verwijderen**” verbreekt de koppeling. Een verwijderd account wordt niet meer als dezelfde persoon behandeld, maar als het met de groep is verbannen, blijft het verbannen.

De gekoppelde accounts van een lid vind je ook in de [moderatieweergave `/modview`](./moderation.mdx#modview), met de knop “**Beheren**”.

## <BotIcon name="Settings" />Dubbele accounts instellen {#config}

1. Voer het [commando `/settings`](../setup.md#settings) uit.
2. Open het tabblad “**Moderatie**”.
3. Klik op “**Configureren**” naast “**Dubbele accounts**”.

<Settings start="alts" />

Het scherm opent op de instelling [Eén account per persoon](#single-account), gevolgd door de sancties van de gekoppelde accounts.

### Sancties van gekoppelde accounts <span className="badge-premium">Premium</span> {#modes}

<SettingsPath to={['Moderatie', 'Dubbele accounts', 'Sancties van gekoppelde accounts']} />

<PremiumCard only compact>

Kies per sanctie hoe ze zich naar de groep uitbreidt: klik op “**Bewerken**” en kies voor elke sanctie een modus. Met de keuzelijst “**Alles instellen op…**” van het scherm pas je in één keer dezelfde modus op alle sancties toe.

</PremiumCard>

<SettingsModal name="altsModes" />

| Modus | Effect | Betrokken sancties |
|---|---|---|
| “**Meteen**” *(standaard)* | Ban: alle gekoppelde accounts worden meteen verbannen, aanwezig of niet. Kick: de gekoppelde accounts die op de server zijn, worden ook gekickt. Mute, jail en time-out: de aanwezige accounts worden meteen gesanctioneerd, de andere bij hun komst. | Alle |
| “**Aanwezigen meteen, de rest bij binnenkomst**” | De aanwezige accounts worden meteen verbannen, de afwezige accounts worden verbannen als ze de server joinen tijdens de ban. | Ban |
| “**Valstrik**” | Alleen het account waar de sanctie op is gericht, wordt gesanctioneerd. Een ander account van de groep dat tijdens de sanctie joint of schrijft, wordt voor omzeiling aangezien en krijgt de [sanctie voor omzeiling](#evasion). | Alle behalve de kick |
| “**Uitgeschakeld**” | De sanctie treft alleen het gekozen account. | Alle |

### Groepssanctie {#group-sanction}

Wanneer een sanctie zich uitbreidt naar meerdere accounts, toont de geschiedenis ([`/sanctions`](./sanctions.mdx#search), `/modview`) **één groepssanctie**, bijvoorbeeld “**Groepsban**”. Ze somt de betrokken accounts op (“**Accounts**”) met de status van elk.

- De groepssanctie annuleren, wissen of bewerken (reden, duur) werkt op alle accounts tegelijk.
- Elk account houdt zijn eigen regel, gemarkeerd met “Maakt deel uit van de groepssanctie”. Dat is de enige die het ziet in `/my-sanctions`.

### Sanctie voor omzeiling {#evasion}

<SettingsPath to={['Moderatie', 'Dubbele accounts', 'Sanctie voor omzeiling']} />

Ze geldt voor een gekoppeld account in de modus “**Valstrik**”: het komt op de server of schrijft er tijdens de sanctie van zijn groep. Klik op “**Bewerken**” en kies de “**Sanctie**” en, indien nodig, de “**Duur**”:

- “**Rest van de sanctie**” *(standaard)*: het account deelt de sanctie van de groep tot het einde, zonder sanctie op zijn naam.
- **Een sanctie** (Ban, Kick, Mute, Jail of Time-out): ze wordt op zijn naam gezet, met een eigen duur, en geldt daarna voor de hele groep. Een mute of jail komt terug als het account de server verlaat en weer joint. Laat de duur leeg voor een permanente sanctie (bijv.: `1h`, `3d`, `2w`).

<SettingsModal name="altsEvasion" />

:::info
Een time-out vraagt altijd een duur, van maximaal 28 dagen. Voor mute en jail moet hun [rol](./sanctions.mdx#config) zijn ingesteld.
:::

### Eén account per persoon {#single-account}

<SettingsPath to={['Moderatie', 'Dubbele accounts', 'Eén account per persoon']} />

Klik op “**Inschakelen**” zodat alleen het **hoofdaccount** van elke groep op de server actief is. De andere accounts komen in **quarantaine** met de [jailrol](./sanctions.mdx#jail) (sanctie “**Quarantaine**” in de geschiedenis). Ze komen er zelf uit als ze het hoofdaccount worden of uit de groep worden verwijderd.

:::info
Deze instelling vereist een [jailrol](./sanctions.mdx#jail). Als die er niet is, biedt een venster je “**Inschakelen en jail instellen**” aan: de instelling wordt ingeschakeld en de secundaire accounts komen in quarantaine zodra de rol bestaat.
:::

Om het hoofdaccount van een groep te wijzigen, gebruik je `/alt` met een van de accounts en daarna de kiezer “**Een account van de groep bewerken**”.

RaidProtect onthoudt of een koppeling van je team of van de bot komt (de [captcha](./captcha.md#activity-alts)). Een koppeling van de bot met de hand bevestigen maakt er een koppeling van je team van, en een koppeling van je team wordt nooit meer een koppeling van de bot.

### Alerts voor dubbele accounts {#alerts}

<SettingsPath to={['Moderatie', 'Dubbele accounts', 'Alerts voor dubbele accounts']} />

Je team krijgt in twee gevallen een alert:

- **Bij de captcha**, wanneer een nieuwkomer waarschijnlijk is gekoppeld aan een lid van je server. Je team kiest of het koppelt. Een koppeling die uit zichzelf is gelegd, geeft geen alert.
- **Bij een sanctie**, wanneer RaidProtect waarschijnlijke dubbele accounts van het gesanctioneerde lid kent. Ze worden je gemeld in de bevestiging van de sanctie of door een alert “**Waarschijnlijk een dubbel account: … (gesanctioneerd lid)**”.

Klik op “**Drempels**” of “**Kanaal en rol**” om deze alerts in te stellen. De samenvatting van de rij beschrijft elke drempel en noemt het kanaal en de rol.

**Drempels:**

| Instelling | Waarden | Standaard |
|---|---|---|
| “**Alertdrempel**” | “**Nooit**” (twijfelgevallen blijven in de captchalogs), “**Zwak**”, “**Waarschijnlijk**” of “**Sterk**”: het vertrouwen vanaf wanneer het team een alert krijgt | Waarschijnlijk |
| “**Drempel voor automatisch koppelen**” | “**Waarschijnlijk**”, “**Sterk**” of “**Nooit automatisch**”: het vertrouwen vanaf wanneer de captcha zelf koppelt. Het team en reeds gevormde groepen worden nooit automatisch gekoppeld | Sterk |

De alertdrempel blijft strikt lager dan de drempel voor automatisch koppelen.

**Kanaal en rol:**

- “**Alertkanaal**”: optioneel. Zonder gekozen kanaal komen de alerts in het kanaal voor [meldingen](./reports.md), daarna in de logs van de captcha, zonder vermelding.
- “**Vermelding**”: een rol, `@everyone` of `@here`. De rol wordt gewaarschuwd bij de eerste verdachte, daarna om de 5 alerts of elk uur.
- “**Kanaal aanmaken**” en “**Rol aanmaken**”: RaidProtect maakt een kanaal #alerts-dubbele-accounts, gesloten voor `@everyone`, en een rol “Alerts dubbele accounts”. Een aangevinkt vakje gaat voor op het gekozen kanaal of de gekozen rol.

**Een alert afhandelen:** elk waarschijnlijk account heeft zijn eigen regel en zijn “...”-menu. Kies “**Koppelen**” of “**Ontkoppeld houden**” bij twijfel, “**Ontkoppelen**” of “**Gekoppeld houden**” bij een koppeling die uit zichzelf is gelegd. Een keuze vervangt het menu door de uitkomst en de naam van wie heeft beslist; de alert is afgehandeld wanneer al zijn regels dat zijn.

## Veelgestelde vragen {#faq}

### Hoe weet ik of een lid een dubbel account heeft op Discord?

Met de [captcha](./captcha.md#activity-alts) van RaidProtect wordt een nieuwkomer die waarschijnlijk door dezelfde persoon wordt gebruikt als een lid van je server gemeld aan je team. Om de accounts te zien die al aan een lid zijn gekoppeld, gebruik je `/alt` met zijn vermelding of [ID](../guides/id.mdx).

### Hoe voorkom ik dat een verbannen lid terugkomt met een ander account?

Koppel zijn accounts met `/alt`. In de modus “**Meteen**” verbant het verbannen van het ene account ook alle andere, zelfs die niet op de server zijn. De uitbreiding van sancties is voorbehouden aan [Premium](/premium)-servers.

### Hoe verbied ik dubbele accounts op een Discord-server?

Schakel [Eén account per persoon](#single-account) in: alleen het hoofdaccount van elke groep houdt toegang tot de server, de andere komen in quarantaine met de Jail-rol. De instelling werkt op accounts die door je team of door de captcha zijn gekoppeld.

### Worden dubbele accounts tussen servers gedeeld?

Nee. De groepen zijn eigen aan je server en er wordt niets gedeeld met andere servers.

### Gebruikt RaidProtect het IP-adres om dubbele accounts op te sporen? {#ip}

Nee. We halen het IP-adres nooit op: de bot krijgt het niet van Discord, en de [Activity van de captcha](./captcha.md#privacy) loopt via de proxy van Discord, die het niet doorgeeft. Dubbele accounts worden door je team gekoppeld met `/alt`, of opgespoord door de controle van het apparaat, die met toestemming van het lid gebeurt. Een koppeling die alleen op het apparaat berust, wordt nooit automatisch toegepast: ze wordt aan je team voorgesteld. Lees ons artikel over [de captcha en verificatie op Discord](/learn/captcha-discord#alts) voor meer informatie.

### Wat gebeurt er als ik een van de accounts unban?

Als je de sanctie van een van de accounts opheft, geldt dat voor alle accounts van de groep.

### Kan ik een account koppelen dat niet op mijn server is?

Ja. Klik in het `/alt`-paneel op “**Een lid koppelen**” en vul zijn Discord-ID in.

### Wie kan /alt gebruiken?

De leden met de machtiging **Leden bannen**.
