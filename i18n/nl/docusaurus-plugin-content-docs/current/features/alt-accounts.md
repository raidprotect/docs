---
title: Dubbele accounts
description: "Met de dubbele accounts van RaidProtect koppel je de accounts van dezelfde persoon op je Discord-server: de ene bannen betekent de andere ook bannen, zonder omzeiling."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Met **dubbele accounts** kan je team aangeven dat meerdere Discord-accounts van dezelfde persoon zijn. De [sancties](./sanctions.mdx) van het ene account gelden dan ook voor de andere: een verbannen lid komt niet terug met een tweede account om zijn sanctie te omzeilen.

<ExperimentCard title="Identity Update">

Dubbele accounts maken deel uit van de **Identity Update**, die in experiment is en al beschikbaar is in de bèta.

</ExperimentCard>

## ❓ Hoe werkt het? {#working}

- **Eén groep per persoon**: een groep bundelt de accounts die je team als dezelfde persoon beschouwt. De groepen zijn eigen aan je server: er wordt niets gedeeld met andere servers.
- **Gedeelde sancties** ([Premium](/nl/premium)): ban, kick, mute, jail en time-out gelden ook voor de andere accounts van de groep, volgens de [modus](#modes) die je voor elke sanctie kiest. De sanctie blijft op naam van het account waar ze op was gericht, de andere accounts krijgen de status ervan. Ze geldt nooit voor accounts die de server modereren (beheerder, server beheren, leden bannen, kicken of time-out geven), voor de eigenaar of voor bots. Zonder Premium kun je accounts koppelen en raadplegen, maar geldt geen enkele sanctie voor de andere accounts: de log van de sanctie noemt dan de andere accounts van het lid.
- **Gezamenlijke opheffing**: als je de sanctie van een van de accounts opheft, welk het ook is, geldt dat voor alle accounts, met of zonder Premium.
- **Gegroepeerd zoeken**: als je de [sancties van een account zoekt](./sanctions.mdx#search), zie je ook die van de andere accounts van de groep.
- **AutoMod van Discord**: de time-outs en mutes van de AutoMod van Discord gelden ook voor de gekoppelde accounts.
- **Opgespoord door de captcha**: de [Activity van de captcha](./captcha.md#activity-alts) kan zelf twee accounts koppelen waarvan ze zeker weet dat ze van dezelfde persoon zijn, of [je team waarschuwen](#alerts) bij een waarschijnlijke koppeling. Ze baseert zich op het apparaat, [nooit op het IP-adres](#ip).
- **Logs**: koppelingen, verwijderingen en wijzigingen van het hoofdaccount worden vastgelegd in de [moderatielogs](./moderation.mdx#logs). De log van een sanctie noemt de gekoppelde accounts met hun gebruikersnaam en heeft in embedformaat een knop “**Gekoppelde accounts**” die het `/alt`-paneel van het gesanctioneerde lid opent.

**Limieten:** geen enkele voor het aantal accounts per groep of het aantal groepen. Een sanctie geldt in één keer voor **10 gekoppelde accounts**: de volgende worden gesanctioneerd bij hun volgende bericht of bij hun komst, en de knop onder de sanctie sanctioneert ze meteen.

## 🔗 Accounts koppelen met /alt {#alt}

Gebruik het commando: ```/alt [user] [other]```

- Zonder optie: toont de lijst van de groepen gekoppelde accounts van de server. Met de knop “**Accounts koppelen**” koppel je daar twee leden van de server, of twee accounts die er niet zijn via hun ID's.
- Met `[user]`: toont de groep van dat account, of dat account alleen als het aan geen ander is gekoppeld. Elk account staat er met zijn status (verbannen van de server, op de server, niet op de server, in quarantaine), met het hoofdaccount bovenaan.
- Met `[user]` en `[other]`: koppelt de twee accounts meteen, vastgesteld als dezelfde persoon.

Als een van de accounts van de groep al is verbannen ([Premium](/nl/premium)), delen de gekoppelde accounts dezelfde ban: RaidProtect stelt je voor om de andere accounts “**Ook bannen**”, om de ban van het verbannen account voor iedereen op te heffen met “**Ban opheffen**”, of om “**Later**” te beslissen.

Vervang `[user]` en `[other]` door de vermelding of de [ID](../guides/id.mdx) van de gewenste accounts. Bots kunnen niet worden gekoppeld.

Vanuit het paneel van een groep:

- “**Een lid koppelen**” voegt een account toe aan de groep: een lid van de server, of de Discord-ID van een account dat niet op de server is.
- Elk account heeft zijn eigen “...”-menu: “**Hoofdaccount**” maakt er het account van dat blijft wanneer [Eén account per persoon](#single-account) actief is, “**Zijn /alt openen**” toont zijn paneel en “**Uit de groep verwijderen**” verbreekt de koppeling. Een verwijderd account wordt niet meer als dezelfde persoon behandeld, maar als het samen met de groep is verbannen, blijft het verbannen.

De gekoppelde accounts van een lid vind je ook in de [moderatieweergave `/modview`](./moderation.mdx#modview), met de knop “**Beheren**”.

:::info
Het commando `/alt` en zijn knoppen vereisen de machtiging **Leden bannen**.
:::

## 🛠️ Dubbele accounts instellen {#config}

1. Voer het [commando `/settings`](../setup.md#settings) uit.
2. Open het tabblad “**Moderatie**”.
3. Klik op “**Configureren**” naast “**Dubbele accounts**”.

<Settings start="alts" />

Het scherm opent met de gratis instelling [Eén account per persoon](#single-account), daarna volgen de sancties van gekoppelde accounts, met Premium aangegeven waar dat nodig is.

### Sancties van gekoppelde accounts <span className="badge-premium">Premium</span> {#modes}

Kies voor elke sanctie hoe ze zich naar de groep uitbreidt:

1. Klik op het scherm Dubbele accounts op “**Bewerken**” naast “**Sancties van gekoppelde accounts**”.
2. Kies in het venster een modus voor elke sanctie.

Met de kiezer “**Alles instellen op…**” van het scherm pas je dezelfde modus in één keer toe op alle sancties.

<SettingsModal name="altsModes" />

| Modus | Effect | Betrokken sancties |
|---|---|---|
| “**Meteen**” *(standaard)* | Ban: alle gekoppelde accounts worden meteen verbannen, aanwezig of niet. Kick: de gekoppelde accounts die op de server zijn, worden ook gekickt. Mute, jail en time-out: de aanwezige accounts worden meteen gesanctioneerd, de andere bij hun komst. | Alle |
| “**Aanwezigen meteen, de rest bij binnenkomst**” | De aanwezige accounts worden meteen verbannen, de afwezige accounts worden verbannen als ze de server joinen tijdens de ban. | Ban |
| “**Valstrik**” | Alleen het account waar de sanctie op is gericht, wordt gesanctioneerd. Een ander account van de groep dat tijdens de sanctie joint of schrijft, wordt voor omzeiling aangezien en krijgt de [sanctie voor omzeiling](#evasion). | Alle behalve de kick |
| “**Uitgeschakeld**” | De sanctie treft alleen het gekozen account. | Alle |

### Groepssanctie {#group-sanction}

Als een sanctie zich uitbreidt naar meerdere accounts, verschijnt ze in de geschiedenis ([`/sanctions`](./sanctions.mdx#search), `/modview`) als **één groepssanctie** (bijvoorbeeld “**Groepsban**”), die de betrokken accounts (“**Accounts**”) met de status van elk opsomt. Elk account houdt zijn eigen regel, met de aanduiding “Maakt deel uit van de groepssanctie”. Een groepssanctie annuleren, verwijderen of wijzigen (reden, duur) werkt op alle accounts tegelijk. Een account ziet in `/my-sanctions` alleen zijn eigen regel.

### Sanctie voor omzeiling {#evasion}

De sanctie voor omzeiling geldt voor een gekoppeld account dat in de modus “**Valstrik**” is gevangen: het komt op de server of schrijft er tijdens de sanctie van zijn groep.

1. Klik op het scherm Dubbele accounts op “**Bewerken**” naast “**Sanctie voor omzeiling**”.
2. Kies in het venster de “**Sanctie**” en, indien nodig, de “**Duur**”.

<SettingsModal name="altsEvasion" />

- “**Rest van de sanctie**” *(standaard)*: het account deelt de sanctie van de groep tot het einde, zonder sanctie op zijn naam.
- **Een sanctie** (Ban, Kick, Mute, Jail of Time-out): ze wordt op zijn naam gezet, met een eigen duur, en geldt daarna voor de hele groep. Een mute of jail komt terug als het account de server verlaat en weer joint. Laat de duur leeg voor een permanente sanctie (bijv.: `1h`, `3d`, `2w`).

:::info
Een time-out vraagt altijd een duur, van maximaal 28 dagen. Voor mute en jail moet hun [rol](./sanctions.mdx#config) zijn ingesteld.
:::

### Eén account per persoon {#single-account}

Met deze instelling, die gratis is, net als het opsporen door de captcha, loopt alleen het **hoofdaccount** van elke groep vrij rond op de server. De andere accounts worden in **quarantaine** gezet met de [jailrol](./sanctions.mdx#jail) (sanctie “**Quarantaine**” in de geschiedenis). Ze komen er vanzelf uit als ze het hoofdaccount worden of als ze uit de groep worden verwijderd.

1. Voer het [commando `/settings`](../setup.md#settings) uit.
2. Open het tabblad “**Moderatie**”.
3. Klik op “**Configureren**” naast “**Dubbele accounts**”.
4. Klik op “**Inschakelen**” naast “**Eén account per persoon**”.

:::info
Deze instelling vereist een [jailrol](./sanctions.mdx#jail). Als die er niet is, biedt een venster je “**Inschakelen en jail instellen**” aan: de instelling wordt ingeschakeld en de secundaire accounts komen in quarantaine zodra de rol bestaat.
:::

Om het hoofdaccount van een groep te wijzigen, gebruik je `/alt` met een van de accounts en daarna de kiezer “**Een account van de groep bewerken**”.

RaidProtect onthoudt of een koppeling van je team of van de bot komt (de [captcha](./captcha.md#activity-alts)). Een koppeling van de bot met de hand bevestigen maakt er een koppeling van je team van, en een koppeling van je team wordt nooit meer een koppeling van de bot.

### Alerts voor dubbele accounts {#alerts}

Bij de captcha waarschuwt een nieuw lid dat waarschijnlijk aan een lid van je server is gekoppeld je team, dat al dan niet koppelt. Een koppeling die automatisch is gelegd, geeft geen alert. Een lid dat je sanctioneert en waarvan RaidProtect waarschijnlijke dubbele accounts kent, wordt je ook gemeld, in de bevestiging van de sanctie of met een alert “**Waarschijnlijk een dubbel account: … (gesanctioneerd lid)**”.

1. Voer het [commando `/settings`](../setup.md#settings) uit.
2. Open het tabblad “**Moderatie**”.
3. Klik op “**Configureren**” naast “**Dubbele accounts**”.
4. Klik op de regel “**Alerts voor dubbele accounts**” op “**Drempels**” of “**Kanaal en rol**”. De samenvatting van de regel beschrijft elke drempel en noemt het kanaal en de rol.

**Drempels:**

| Instelling | Waarden | Standaard |
|---|---|---|
| “**Alertdrempel**” | “**Nooit**” (twijfelgevallen blijven in de captchalogs), “**Zwak**”, “**Waarschijnlijk**” of “**Sterk**”: het vertrouwen vanaf wanneer het team een alert krijgt | Waarschijnlijk |
| “**Drempel voor automatisch koppelen**” | “**Waarschijnlijk**”, “**Sterk**” of “**Nooit automatisch**”: het vertrouwen vanaf wanneer de captcha zelf koppelt. Het team en reeds gevormde groepen worden nooit automatisch gekoppeld | Sterk |

De alertdrempel blijft strikt lager dan de drempel voor automatisch koppelen.

**Kanaal en rol:** kies het “**Alertkanaal**” (optioneel: anders het kanaal van de [meldingen](./reports.md), daarna de captchalogs, zonder vermelding) en de “**Vermelding**”: een rol, @everyone of @here. Met de vakjes “**Kanaal aanmaken**” en “**Rol aanmaken**” laat je RaidProtect een kanaal #alerts-dubbele-accounts, gesloten voor @everyone, en een rol “Alerts dubbele accounts” aanmaken; een aangevinkt vakje gaat voor op het geselecteerde kanaal of de geselecteerde rol. De rol wordt gewaarschuwd bij de eerste verdachte, daarna om de 5 alerts of elk uur.

In een alert heeft elk waarschijnlijk account zijn eigen regel en “...”-menu: “**Koppelen**” of “**Ontkoppeld houden**” voor een twijfelgeval, “**Ontkoppelen**” of “**Gekoppeld houden**” voor een koppeling die automatisch is gelegd. Met één keuze vervang je het menu door de uitkomst en de naam van wie heeft beslist; de alert is afgehandeld als al zijn regels zijn afgehandeld.

## Veelgestelde vragen {#faq}

### Worden dubbele accounts tussen servers gedeeld?

Nee. De groepen zijn eigen aan je server en er wordt niets gedeeld met andere servers.

### Gebruikt RaidProtect het IP-adres om dubbele accounts op te sporen? {#ip}

Nee. We halen het IP-adres nooit op: de bot krijgt het niet van Discord, en de [Activity van de captcha](./captcha.md#privacy) loopt via de proxy van Discord, die het niet doorgeeft. Dubbele accounts worden door je team gekoppeld met `/alt`, of opgespoord door de controle van het apparaat, die met toestemming van het lid gebeurt. Een koppeling die alleen op het apparaat berust, wordt nooit automatisch toegepast: ze wordt aan je team voorgesteld. Lees ons artikel over [de captcha en verificatie op Discord](/nl/learn/captcha-discord#alts) voor meer informatie.

### Wat gebeurt er als ik een van de accounts unban?

Als je de sanctie van een van de accounts opheft, geldt dat voor alle accounts van de groep.

### Kan ik een account koppelen dat niet op mijn server is?

Ja. Klik in het `/alt`-paneel op “**Een lid koppelen**” en vul zijn Discord-ID in.

### Wie kan /alt gebruiken?

De leden met de machtiging **Leden bannen**.
