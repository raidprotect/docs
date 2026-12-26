---
title: "Discord-captcha: nieuwe leden verifiëren"
heading: "Captcha: nieuwe leden verifiëren"
sidebar_label: Captcha (Verificatie)
description: "Zet een captcha aan de ingang van je Discord-server: elk nieuw lid bewijst dat het een mens is en raids en selfbots blijven buiten."
keywords: ["verificatie", "leden verifiëren", "mens of bot", "bots die joinen", "selfbots", "anti-bot"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

[Raids](/learn/discord-raid) en [selfbots](/learn/self-bot) brengen automatische accounts je Discord-server op. De **captcha** van RaidProtect stopt ze bij de ingang: elk nieuw lid moet een klein puzzeltje oplossen voordat het bij je kanalen komt. Hij is optioneel en jij kiest wanneer hij geldt: bij elke aankomst, alleen tijdens een raid, of ook voor verdachte accounts.

<CaptchaMockup />

<InBrief>

- <BotIcon name="CaptchaWhite" />**Waarvoor:** mensen binnenlaten en automatische accounts blokkeren vóór hun eerste bericht.
- <BotIcon name="Time" />**Standaard:** eenmaal ingeschakeld geldt hij bij elke aankomst, met 3 pogingen en 30 seconden om de puzzel op te lossen.
- <BotIcon name="Settings" />**Waar je het instelt:** <SettingsPath to={['Aankomsten', 'Captcha']} />

</InBrief>

## <BotIcon name="CaptchaWhite" />Hoe werkt de captcha? {#working}

Een raid draait bijna altijd op wegwerpaccounts, in serie aangemaakt, die allemaal binnen enkele seconden joinen. Een mens lost een klein puzzeltje moeiteloos op; een script lukt dat niet, of valt op. De captcha stopt die accounts dus **voordat** ze één bericht kunnen schrijven.

Hij draait op een rol **@Niet geverifieerd** en een kanaal **#verificatie**. Wanneer een gebruiker je server joint:

1. **Het wacht bij de ingang.** We geven het de rol **@Niet geverifieerd**, die de toegang beperkt tot alleen het kanaal **#verificatie**. Het wordt daar vermeld en de vermelding wordt daarna verwijderd: zo vindt het lid het kanaal terug.
2. **Het legt de proef af.** Het klikt op de knop “**Verifiëren**” van het bericht “**Verificatiesysteem**” en lost een puzzel op in de [RaidProtect-Activity](#activity), zonder Discord te verlaten. Heb je het [toetsenblok in Discord](#keypad) gekozen, dan typt het in plaats daarvan een code die in een afbeelding staat.
3. **Slaagt het, dan komt het binnen.** De rol **@Niet geverifieerd** wordt weggehaald en het lid krijgt toegang tot de server. Op dat moment krijgt het zijn [automatische rollen](./onboarding.md#autorole) en zijn [welkomstbericht](./onboarding.md#welcome-message).
4. **Zijn de pogingen op, dan wordt het gesanctioneerd.** Volgens [jouw instelling](#difficulty) wordt het gekickt, in jail gezet of enkele minuten geblokkeerd voordat het opnieuw mag proberen. Een [tweede mislukking binnen 24 uur](#lock) vergrendelt de captcha voor 24 uur.

**Een lid dat de captcha niet probeert, wordt standaard niet gekickt.** Het blijft op de server, zonder toegang, tot het is geverifieerd. Je kunt een [tijd tot kick](#timeout) instellen.

**Het bericht “Verificatiesysteem”** is hetzelfde voor alle nieuwkomers en niemand kan in **#verificatie** schrijven. Met de knop “**Translate**” wordt het vertaald naar de taal van het lid. Als het bericht wordt verwijderd, plaatst RaidProtect het zelf opnieuw bij de volgende aankomst, bij het openen van het Captcha-scherm of met `/display`.

**In de logs** wordt elke aankomst genoteerd met de aanmaakdatum van het account, evenals de geslaagde pogingen, de mislukkingen en de verlopen termijnen. De log van een geslaagde verificatie geeft de afgelegde proef aan (“**Puzzel van de Activity**”, “**Toetsenblok in Discord**” of “**Ingevoerde code**”) en de gebruikte tijd.

:::warning
RaidProtect stelt zelf de machtigingen van de rol **@Niet geverifieerd** in. Je kunt de rol en het kanaal hernoemen, maar verwijder ze niet. RaidProtect heeft de machtigingen `KICK_MEMBERS` en `MANAGE_ROLES` nodig en moet boven de rol **@Niet geverifieerd** staan.
:::

### De puzzel in de Activity {#activity}

De knop “**Verifiëren**” opent de **RaidProtect-Activity**: het lid lost direct in Discord een klein puzzeltje op, op computer en op mobiel, in de kleuren van je server en met de kanaallinks van je [Onboarding](../guides/onboarding.md). Op een [Premium](/premium)-server met een pictogram wordt dat getoond in plaats van het RaidProtect-logo. Na de verificatie ontdekt het lid daar zijn [welkomstkaart](./onboarding.md#welcome-message).

De Activity kiest willekeurig een van haar twee opdrachten, uit de opdrachten die in de [Moeilijkheid](#difficulty) zijn aangevinkt:

- **Het stuk schuiven:** het lid sleept het logo (of het pictogram van je server) naar zijn plek.
- **Punten verbinden:** het lid trekt een lijn die de punten op volgorde verbindt (bijvoorbeeld van 1 tot 4), zonder zijn vinger op te tillen.

Tijdens een raid, of voor een lid dat net is mislukt, kan de Activity een veeleisender opdracht geven. Elke opdracht controleert ook de beweging van het lid: een te perfect, herhaald of door een script gemaakt spoor wordt herkend, zelfs als het stuk op de juiste plek terechtkomt.

<details>
<summary>Alle gevallen: puzzel mislukt, robot, beoordeling door het team, toestemming geweigerd</summary>

- **Puzzel mislukt:** elke mislukking kost een poging en de ingestelde sanctie volgt zodra de pogingen op zijn. De Activity meldt eerst de uitkomst aan het lid, daarna wordt de sanctie toegepast.
- **Geslaagd:** het lid is geverifieerd zodra het het successcherm verlaat. Als het intussen op “**Verifiëren**” klikt, wordt zijn verificatie meteen toegepast in plaats van de Activity opnieuw te starten.
- **Robot:** een captcha die door een automaat is opgelost, wordt meteen gesanctioneerd, net als wanneer de pogingen op zijn: kick, jail of blokkade, afhankelijk van je instelling.
- **Beoordeling door je team:** bij twijfel blijft het lid bij de ingang geblokkeerd, zonder lopende termijn, en je team ontvangt een automatische captcha-melding. Die komt in het kanaal voor [meldingen](./reports.md), of anders in de [logs van de captcha](#logs), of anders in de logs van de server. Zodra de melding is opgepakt, biedt ze “**Toelaten**”, “**Koppelen aan een ander lid**” (met de [Identity Update](#activity-alts)) en “**Weigeren**”, dat je actie bij een mislukte captcha toepast (kick, jail of blokkade): het sanctiemenu staat daar niet bij.
- **Jail na opgebruikte pogingen:** deze jail heeft geen duur en opent ook een beoordelingsmelding. “**Toelaten**” heft de jail op en valideert het lid; anders sanctioneer je het.
- **Toestemming geweigerd:** als de stap voor [toestemming](#consent) wordt getoond en het lid weigert dat zijn apparaat wordt gecontroleerd, krijgt het de actie voor een mislukte captcha, net als na opgebruikte pogingen (kick, jail of blokkade).

</details>

### Als de Activity niet opent {#fallback}

Op sommige apparaten start de Activity niet. Na enkele seconden krijgt het lid dan een knop “**Verifiëren in de browser**”: dezelfde verificatie opent in zijn browser, waar het inlogt met Discord. De link loopt via de proxy van Discord, dus RaidProtect ziet daar evenmin zijn IP-adres. Als de pagina ook niet opent, stuurt een nieuwe klik op “**Verifiëren**” dezelfde link opnieuw.

### Het toetsenblok in Discord {#keypad}

Sommige leden aarzelen om een Activity te openen, omdat ze die voor oplichting aanzien. Je kunt ze in plaats daarvan een code aanbieden die ze op een toetsenblok intikken, in een Discord-bericht: kies in de keuzelijst “**[Status](#display-mode)**” de optie “**Toetsenblok in Discord (afgeraden)**”.

- De knop “**Verifiëren**” stuurt het lid, in een tijdelijk bericht, een afbeelding met een code van 5 tekens (cijfers en letters van A tot F) en een toetsenblok van 16 toetsen, dat bij elke captcha door elkaar wordt geschud. “**Wissen**” zet de invoer terug.
- De code wordt beoordeeld zodra hij compleet is. Een foute code kost een poging, met dezelfde [pogingen en dezelfde actie bij mislukken](#difficulty) als de puzzel.
- Bij succes ziet het lid over hoeveel tijd het toegang krijgt tot de server (ongeveer vijftien seconden) en kan het op “**Meldingen over sancties ontvangen**” klikken om RaidProtect aan zijn account toe te voegen: het wordt dan op de hoogte gebracht van een sanctie, ook nadat het de server heeft verlaten.
- Het bericht “**Verificatiesysteem**” blijft hetzelfde en de [test van het team](#test-mode) toont het toetsenblok: alleen het resultaat wordt getoond, er wordt niets toegepast.

:::warning Waarom afgeraden?
Het toetsenblok herkent geen dubbele accounts en een robot lost het makkelijker op dan de Activity. Het Captcha-scherm herinnert je daar onder de status aan. Houd de Activity aan, tenzij je leden hem echt weigeren.
:::

Wisselen van de Activity naar het toetsenblok, of andersom, laat het captcha-bericht op zijn plek staan. De [toestemming voor de Activity](#consent) geldt niet voor het toetsenblok: de keuzelijst ervan verdwijnt uit het scherm.

### Privacy: geen IP-adres {#privacy}

RaidProtect verzamelt het IP-adres niet van leden die de captcha doorlopen, en de Activity toont dat zelf aan het lid.

Om robots en dubbele accounts te herkennen, controleert de Activity het apparaat van het lid. Wat we vastleggen dient om een eerder gezien apparaat te herkennen, niet om te weten wie het gebruikt. De stap die het lid informeert en om zijn akkoord vraagt, stel je in met de [toestemming](#consent).

<details>
<summary>Wat RaidProtect wel en niet vastlegt</summary>

- **In Discord, zonder externe site:** de Activity opent in Discord en haar uitwisselingen lopen via de proxy van Discord, die ons het IP-adres van het lid niet doorgeeft. We zien het nooit, dus we kunnen het niet bewaren en niet vergelijken. Dat geldt ook voor de [verificatie in de browser](#fallback). De bot zelf ontvangt het evenmin: Discord geeft het aan geen enkele bot.
- **Je team ziet alleen het resultaat:** geslaagd, mislukt, beoordeling of een koppeling van dubbele accounts, nooit de kenmerken van het apparaat.

</details>

Een lid kan het wissen van zijn verificatiegegevens vragen via [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Het doet dan de captcha opnieuw en zijn sancties blijven bestaan.

Wil je de verschillende manieren begrijpen om leden te verifiëren, lees dan ons artikel over [de captcha en verificatie op Discord](/learn/captcha-discord).

### Door de captcha herkende dubbele accounts <span className="badge-experiment">Experiment</span> {#activity-alts}

Met de [Identity Update](./alt-accounts.md) herkent de Activity ook nieuwkomers die waarschijnlijk door dezelfde persoon worden gebruikt als een lid van je server:

<details>
<summary>Zekere koppeling, waarschijnlijke koppeling, niet toegepaste koppeling: wat er in elk geval gebeurt</summary>

- **Zekere koppeling:** de accounts worden automatisch gekoppeld in [`/alt`](./alt-accounts.md#alt). De logs van de captcha melden dit, met “**Ontkoppelen**” en “**Gekoppeld houden**” in het “...”-menu van het account. Als de groep is gesanctioneerd, of als [Eén account per persoon](./alt-accounts.md#single-account) de secundaire accounts tegenhoudt, krijgt de nieuwkomer de sanctie van de groep of gaat hij in quarantaine.
- **Waarschijnlijke koppeling:** als [Eén account per persoon](./alt-accounts.md#single-account) actief is, gaat het lid naar beoordeling. “**Koppelen aan een ander lid**” koppelt ze in `/alt` en laat het lid binnen; als er geen account is herkend, vraagt een venster je het lid te kiezen (“**Account al op de server**”). Anders komt het lid binnen en ontvangt je team een [alert voor een dubbel account](./alt-accounts.md#alerts): elk waarschijnlijk account heeft daar een eigen regel, met “**Koppelen**” en “**Ontkoppeld houden**” in zijn “...”-menu. Eén keuze beslist over de regel en noemt wie het deed; de alert is afgehandeld zodra al zijn regels dat zijn.
- **Zekere koppeling niet toegepast:** er wordt niets automatisch gekoppeld als een account van de groep tot het team van de server behoort, als de nieuwkomer aan meerdere `/alt`-groepen is gekoppeld, of als beide accounts al een eigen groep hebben (twee groepen worden nooit automatisch samengevoegd). De koppeling wordt je dan op dezelfde manier voorgesteld.

</details>

Je krijgt alleen accounts van je eigen server te zien: over andere servers wordt niets gezegd. Het vertrouwensniveau vanaf waar je team een alert krijgt, en dat vanaf waar de captcha zelf koppelt, stel je in bij de [alerts voor dubbele accounts](./alt-accounts.md#alerts).

<ExperimentCard title="Identity Update">

De **Identity Update** is een experiment, alleen voor <PremiumTag />-servers.

</ExperimentCard>

## <BotIcon name="Settings" />Hoe stel je de captcha in? {#config}

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open het tabblad “**Aankomsten**”.
3. Klik op “**Configureren**” naast “**Captcha**”.
4. Kies het kanaal waarin de captcha's worden afgelegd, of gebruik de knop “**Maak er een voor mij aan**”.
5. Klik op “**Inschakelen**”. De rol **@Niet geverifieerd** wordt aangemaakt en zijn machtigingen worden in alle kanalen ingesteld.

De captcha start met de activering **Altijd**, met 3 pogingen, 30 seconden om de puzzel op te lossen en zonder tijd tot kick. Daarna wijzig je elke instelling op ditzelfde scherm. De onderstaande secties volgen het van boven naar beneden.

<Settings start="captcha" />

### Status {#display-mode}

<SettingsPath to={['Aankomsten', 'Captcha', 'Status']} />

Met de keuzelijst “**Status**” zet je de captcha aan of uit:

| Keuze | Effect |
|---|---|
| “**Ingeschakeld**” | Het bericht “**Verificatiesysteem**” wordt in het kanaal geplaatst en nieuwkomers doorlopen de captcha volgens de [activering](#trigger). |
| “**Toetsenblok in Discord (afgeraden)**” | Zoals “**Ingeschakeld**”, maar de opdracht is een code die je op een [toetsenblok in Discord](#keypad) intikt, zonder Activity. |
| “**Uitgeschakeld**” | Geen verificatie meer: nieuwkomers komen direct op de server. Je configuratie blijft bewaard. |
| “**Verwijderen**” | Wist de configuratie en de verificatierol. RaidProtect vraagt je om bevestiging. |

:::tip
Wil je dat de captcha buiten raids onopvallend blijft, zet dan liever zijn [activering](#trigger) op **Automatisch** dan hem uit te schakelen.
:::

### Activering {#trigger}

<SettingsPath to={['Aankomsten', 'Captcha', 'Activering']} />

Met de keuzelijst “**Activering**” kies je wanneer nieuwkomers de captcha doorlopen:

| Activering | Wanneer de captcha geldt |
|---|---|
| **Altijd**, standaard | Bij elke aankomst, zonder voorwaarde. |
| **Automatisch** | Alleen tijdens een raid of bij een hoog DISCON-niveau. Andere nieuwkomers komen direct binnen. |
| **Slim** | Zoals Automatisch, plus accounts die verdacht lijken. |

Met **Automatisch** is de captcha tijdens een raid alleen verplicht als de [Auto RaidMode](./raid-mode.md#action) op “**Naar de captcha sturen**” of “**Captcha bevroren tijdens de raid**” staat, en tijdens een [DISCON](./discon.md)-alert vanaf niveau 3.

De activering **Slim** beoordeelt het profiel van elke nieuwkomer. Een lid dat je team handmatig heeft goedgekeurd, wordt nooit als verdacht beschouwd.

### Kanaal en rol {#channel}

- **Verificatiekanaal:** met de knop “**Bewerken**” wijzig je het kanaal waarin het bericht “**Verificatiesysteem**” wordt geplaatst. Er verschijnt een waarschuwingspictogram wanneer het kanaal een probleem heeft, zie de [alerts van het scherm](#alerts). Hetzelfde scherm kiest ook het kanaal voor de [logs van de captcha](#logs).
- **Rol van leden in verificatie:** de rol **@Niet geverifieerd**, aangemaakt bij het inschakelen. Hij is niet te wijzigen vanuit het scherm, maar je kunt hem hernoemen in de serverinstellingen.

### Moeilijkheid {#difficulty}

<SettingsPath to={['Aankomsten', 'Captcha', 'Moeilijkheid']} />

Klik op “**Bewerken**” naast de rij “**Moeilijkheid**”, die deze instellingen samenvat, om ze in een venster te wijzigen.

<SettingsModal name="captchaDifficulty" />

| Instelling | Waarden | Standaard |
|---|---|---|
| “**Pogingen**” | van 1 tot 10 pogingen | 3 pogingen |
| “**Pogingen op**” | “**Pogingen op: Kick**”, “**Pogingen op: Jail**” of “**Pogingen op: 10 min blokkeren**” | Kick |
| “**Oplostijd**” | Uitgeschakeld, 15, 30 of 45 seconden, 1, 2, 3 of 5 minuten: de tijd die het lid krijgt om de puzzel op te lossen, geteld vanaf de eerste opdracht | 30 seconden |
| “**Aangeboden opdrachten**” | “**Puzzel**” (het stuk naar zijn plek schuiven) en “**Punten verbinden**”, minstens één: elke nieuwe opdracht wordt willekeurig getrokken uit de aangevinkte. Alleen met de Activity | Beide |

Wanneer de pogingen op zijn:

- “**Pogingen op: Kick**” zet het lid van de server.
- “**Pogingen op: Jail**” zet het lid in de [jail](./sanctions.mdx#jail). Daarvoor is een Jail-rol nodig, die je instelt op het tabblad “**Moderatie**” > “**Sancties**”.
- “**Pogingen op: 10 min blokkeren**” houdt het lid op de server: het wacht 10 minuten en begint dan opnieuw met nieuwe pogingen.

In alle drie de gevallen activeert een tweede cyclus met opgebruikte pogingen binnen 24 uur de [vergrendeling van 24 uur](#lock).

:::tip Voorbeeldinstelling
Houd voor een community-server die voor iedereen openstaat de activering op **Altijd**, met 3 pogingen en 30 seconden, en “**Pogingen op: 10 min blokkeren**”: een echt lid dat zich vergist probeert snel opnieuw, terwijl een script zijn tijd verspilt. Kies voor een meer gesloten server, waar je vooral op uitnodiging binnenkomt, liever de activering **Automatisch**: de captcha geldt dan alleen tijdens een raid of een hoge DISCON-alert, afhankelijk van de [Auto RaidMode](./raid-mode.md#action).
:::

### Herinnering aan niet-geverifieerden <span className="badge-premium">Premium</span> {#reminder}

<PremiumCard only compact>

Een lid dat de captcha niet heeft opgelost, vergeet hem vaak. RaidProtect herinnert eraan: op de gekozen dagen vermeldt het de rol **@Niet geverifieerd** in het captcha-kanaal en verwijdert het bericht één à twee seconden later. Elk lid dat hem niet heeft opgelost, krijgt een melding die terugleidt naar de captcha, zonder dat het kanaal een spoor bewaart.

In <SettingsPath to={['Aankomsten', 'Captcha', 'Herinnering aan niet-geverifieerden']} /> klik je op “**Herinnering**” om hem in een venster in te stellen:

| Instelling | Waarden |
|---|---|
| “**Frequentie**” | “**Elke dag**”, of één dag op 2 tot 7 |
| “**Tijdvak, in de tijdzone van de server**” | een blok van 3 uur, van “**Tussen 0 u en 3 u**” tot “**Tussen 21 u en 0 u**” |
| “**Behalve deze dagen**” | de dagen van de week waarop de herinnering niet wordt verstuurd, bijvoorbeeld in het weekend |

Het verzendtijdstip verschilt elke dag binnen het tijdvak, volgens de [tijdzone van de server](./transparency.md#recap-schedule). Er wordt niets verstuurd als geen enkel lid de rol **@Niet geverifieerd** heeft. Als RaidProtect niet in het captcha-kanaal kan schrijven, toont de regel “**Herinnering aan niet-geverifieerden**” een alert en noemt hij de ontbrekende machtigingen.

</PremiumCard>

### Vergrendeling van 24 uur bij de tweede mislukking {#lock}

Elke cyclus met opgebruikte pogingen wordt bij het lid genoteerd, ook als het daarna de server verlaat; een lid dat vertrekt na een mislukte poging telt ook mee. Een **tweede mislukking binnen 24 uur** vergrendelt de captcha voor 24 uur: het lid kan niet meer opnieuw proberen, ook niet door te vertrekken en terug te komen op de server.

- Met de actie “**Blokkeren**” wordt de blokkade verlengd tot het einde van de vergrendeling, en de mislukkingslog vermeldt dat.
- Een geslaagde captcha wist de vergrendeling.
- Je hoeft niets in te stellen: de vergrendeling geldt op elke server die de captcha gebruikt, en alleen voor die server.

### Tijd tot kick {#timeout}

<SettingsPath to={['Aankomsten', 'Captcha', 'Tijd tot kick']} />

Deze tijd loopt vanaf de aankomst van het lid: is het niet op tijd geverifieerd, dan krijgt het jouw actie bij mislukken (kick, jail of blokkade). De deadline blijft bewaard, ook als de bot herstart.

Kies “**Uitgeschakeld**” (standaard), 5, 15 of 30 minuten, 1 uur, of een “**Aangepaste waarde**” van 30 seconden tot 1 uur, tot 24 uur met <PremiumTag />. Een tijd van 15 tot 30 minuten geeft een echt lid de tijd om terug te komen op Discord en de captcha te doen, en zet accounts eruit die nooit meer terugkomen.

:::warning
Met de tijd uitgeschakeld blijven niet-geverifieerde accounts op de server en kunnen ze je leden een DM sturen. Stel een tijd in, of sluit de DM's met [DM's sluiten](./dm-lock.mdx). Boven 15 minuten vraagt het scherm je ook om DM's sluiten in te schakelen: gedurende die hele tijd blijven niet-geverifieerde accounts op de server.
:::

### Toestemming voor de Activity {#consent}

<SettingsPath to={['Aankomsten', 'Captcha', 'Toestemming voor de Activity']} />

Vóór de puzzel kan de Activity een stap tonen die het lid informeert over de vastgelegde gegevens en om toestemming vraagt. Met de keuzelijst “**Toestemming voor de Activity**” kies je aan wie ze wordt getoond:

| Keuze | Aan wie de stap wordt getoond |
|---|---|
| “**Leden in de EER**”, standaard | Aan leden in de Europese Economische Ruimte, en aan leden van wie het land onbekend is, die als leden in de EER worden behandeld. |
| “**Iedereen**” | Aan alle leden, ongeacht hun land. |

Een lid dat weigert, krijgt jouw actie bij mislukken, net als na opgebruikte pogingen.

### Logs {#logs}

Als je server populair is, kunnen de logs van de captcha je hoofdlogkanaal volstoppen. Om ze naar een ander kanaal te sturen, open je <SettingsPath to={['Aankomsten', 'Captcha', 'Verificatiekanaal']} />, klik je op “**Bewerken**” en kies je er een bij “**Logs van de captcha**”, onder het verificatiekanaal. Zonder gekozen kanaal komen ze in het logkanaal van de server. Je vindt deze instelling ook op het tabblad “**Hulpmiddelen**” > “**RaidProtect-logs**”, op de regel “**Captcha**”.

Het captcha-kanaal kan geen logs ontvangen, omdat niet-geverifieerde leden er toegang toe hebben: RaidProtect weigert het als logkanaal te kiezen, en weigert een kanaal dat logs ontvangt als captcha-kanaal.

### Alerts van het Captcha-scherm {#alerts}

RaidProtect herkent zelf de problemen met machtigingen, een verificatiekanaal dat onzichtbaar is in de [Onboarding](../guides/onboarding.md) van Discord en de lekken van de rol **@Niet geverifieerd**. Het Captcha-scherm toont ze in kaders en biedt aan ze te corrigeren:

<details>
<summary>De vier mogelijke alerts en hoe je ze oplost</summary>

- **Kanaal onzichtbaar bij aankomst:** het verificatiekanaal staat in geen enkel standaardkanaal van de Onboarding van Discord. Klik op “**Verplaatsen naar** _categorie_” of “**Nieuwe categorie maken**” zodat wij het corrigeren, of volg de [gids over Onboarding](../guides/onboarding.md).
- **Lekken van de rol @Niet geverifieerd:** rollen die de Onboarding van Discord tegelijk met **@Niet geverifieerd** toekent omzeilen de verificatie, de rol **@Niet geverifieerd** heeft machtigingen, `@everyone` heeft de machtiging `ADMINISTRATOR`, of er blijven kanalen zichtbaar voor leden in verificatie (of in de jail). De knop “**Corrigeren**” sluit de betrokken kanalen. Als het zo bedoeld is, houdt “**Markeren als OK**” de alert uit, net als de uitzonderingen van de [audit](./audit.md#ignore).
- **Verificatieniveau Hoog:** dit niveau van Discord laat je 10 minuten wachten voordat je kunt schrijven. De captcha filtert al bij de ingang: het aanbevolen niveau bij de captcha is **Gemiddeld**.
- **Ontbrekende machtigingen:** RaidProtect heeft `KICK_MEMBERS` en `MANAGE_ROLES` nodig.

</details>

Klik op “**Vernieuwen**” zodra het probleem is opgelost.

### De captcha testen {#test-mode}

Er hoeft niets te worden ingeschakeld: een al geverifieerd lid van je team (de eigenaar, of een lid met de machtiging **Beheerder** of **Server beheren**) kan altijd op “**Verifiëren**” klikken om de captcha opnieuw te doen. De pogingen en de oplostijd gelden zoals voor een nieuwkomer. Er wordt niets toegepast: de log van de captcha (“**Test van het team**”) zegt wat er zou zijn gedaan.

De knop “**Captcha testen**”, bovenaan het Captcha-scherm, opent de Activity ook op dezelfde manier (zelfde machtiging vereist), ook voordat je een verificatiekanaal hebt gekozen.

## <BotIcon name="Role" />Een rol geven na de captcha {#autorole}

<Anchor id="additional-features" />Wanneer de captcha actief is, worden de [automatische rollen](./onboarding.md#autorole) gegeven nadat hij is geslaagd. Je stelt ze in bij <SettingsPath to={['Aankomsten', 'Automatische rollen']} /> en niet meer bij de captcha. Je kunt er meerdere kiezen en je oude instelling is er automatisch overgenomen.

Zet daar de rol die je kanalen opent. Zijn je kanalen voorbehouden aan die rol, dan ziet een niet-geverifieerd account ze niet.

## <BotIcon name="User" />Een lid terugsturen naar de captcha {#reverify}

Komt een account je verdacht voor na zijn aankomst, of kwam het binnen voordat je de captcha inschakelde? Stuur het terug naar de captcha:

<Command name="/reverify (member) [reason]" />

Je kunt ook met de rechtermuisknop op het lid klikken: **Apps** → **Naar captcha sturen**.

Het lid verliest zijn rollen, krijgt **@Niet geverifieerd** en doet de verificatie opnieuw als een nieuwkomer. Als het slaagt, krijgt het zijn rollen terug. Als het mislukt, geldt jouw regel bij mislukken (kick, jail of blokkade), evenals de [tijd tot kick](#timeout). Het terugsturen wordt in zijn dossier vastgelegd als een sanctie “**Terug naar de captcha**”.

RaidProtect heeft de machtigingen **Rollen beheren** en **Leden kicken** nodig. Het terugsturen wordt geweigerd voor:

- de eigenaar van de server;
- een lid van wie de hoogste rol gelijk is aan of hoger dan die van jou;
- een lid dat al in verificatie is;
- een lid in jail: hef eerst zijn jail op, anders zou het slagen voor de captcha hem de toegang teruggeven die de jail hem ontneemt.

## <BotIcon name="Key" />Een lid binnenlaten zonder captcha {#bypass}

Moet een partner, een gast of een net aangeworven moderator direct binnen kunnen? Stel hem vrij van de captcha:

<Command name="/bypass captcha [user]" />

Vervang `[user]` door zijn [ID](../guides/id.mdx). Het heeft 10 minuten om de server te joinen zonder de captcha op te lossen: waarschuw het dus. Is het al aanwezig, dan wordt de captcha automatisch opgelost. Zonder gebruiker toont het commando de lijst van de gebruikers die op dat moment zijn vrijgesteld.

## <BotIcon name="AntiraidWhite" />De captcha gebruiken met de anti-raid {#raid}

De captcha werkt samen met de andere beschermingen voor aankomsten:
- **[Auto RaidMode](./raid-mode.md#action):** met de actie “**Naar de captcha sturen**” doorlopen de nieuwkomers van een golf de captcha in plaats van gekickt te worden. Met “**Captcha bevroren tijdens de raid**” wachten ze achter de captcha en doorlopen ze hem na de golf.
- **[Minimale accountleeftijd](./onboarding.md#minage):** de actie “**Bij de ingang vasthouden**” houdt een te recent account tegen bij een captcha die het pas kan oplossen als de leeftijd is bereikt.
- **[DISCON](./discon.md#captcha):** vanaf niveau 4 wordt de captcha ingeschakeld als hij is ingesteld, ook als je hem had uitgeschakeld. Vanaf niveau 3 geldt hij voor alle nieuwkomers, ongeacht zijn activering.

## Veelgestelde vragen {#faq}

### Hoe zet ik een captcha op mijn Discord-server?

Voeg RaidProtect toe aan je server, voer `/settings` uit, open het tabblad “**Aankomsten**” en klik op “**Configureren**” naast “**Captcha**”. Kies een verificatiekanaal, of laat RaidProtect er een aanmaken, en klik op “**Inschakelen**”. De rol **@Niet geverifieerd** en zijn machtigingen worden voor je aangemaakt.

### Is de captcha van RaidProtect gratis?

Ja. [Premium](/premium) voegt opties toe: de [herinnering aan niet-geverifieerden](#reminder), een [tijd tot kick](#timeout) tot 24 uur en het pictogram van je server in de Activity.

### Waarom zien nieuwe leden het verificatiekanaal niet?

Controleer of het kanaal bij de standaardkanalen van de Onboarding van Discord hoort. Zo niet, dan toont het Captcha-scherm een [alert](#alerts) en stelt het voor het naar een categorie te verplaatsen of er een aan te maken. Je kunt ook de [gids over Onboarding](../guides/onboarding.md) volgen.

### Verzamelt de captcha het IP-adres van leden?

Nee. De Activity opent in Discord en loopt via zijn proxy, die ons het IP-adres niet doorgeeft. Dat geldt ook voor de verificatie in de browser. Zie [Privacy](#privacy).

### Hoe laat ik een lid dat al op de server is de captcha doen?

Gebruik `/reverify (member)`, of klik met de rechtermuisknop op het lid en kies **Apps** → **Naar captcha sturen**. Het verliest zijn rollen tijdens de verificatie en krijgt ze terug als het slaagt.

### Hoeveel tijd heeft een lid om de captcha op te lossen?

Het lid heeft standaard 3 pogingen (1 tot 10) en standaard 30 seconden om de puzzel op te lossen (uit te schakelen, tot 5 minuten), geteld vanaf de eerste opdracht. Standaard geldt geen tijd tot kick, maar je kunt er een instellen tot 1 uur (24 uur met [Premium](/premium)).

### Wat gebeurt er als een lid de captcha niet haalt?

Zijn de pogingen op, dan wordt het lid gekickt van de server, of in jail gezet of 10 minuten geblokkeerd voordat het opnieuw mag proberen, als je dat hebt gekozen. Mislukt het een tweede keer binnen 24 uur, dan wordt de captcha 24 uur vergrendeld en kan het niet meer opnieuw proberen, ook niet door te vertrekken en terug te komen. Een geslaagde verificatie wist de vergrendeling. Zie de [vergrendeling van 24 uur](#lock).

### Worden niet-geverifieerde leden automatisch gekickt?

Niet bij een nieuwe captcha: de tijd tot kick staat standaard uit. Niet-geverifieerde leden blijven op de server zonder toegang tot de kanalen. Stel een tijd tot kick in, of sluit de DM's van de server, om te voorkomen dat ze je leden privé berichten sturen. Met Premium herinnert de [herinnering aan niet-geverifieerden](#reminder) hen eraan zich te verifiëren.

### En als een lid de Activity niet kan openen?

Het ontvangt een link om dezelfde verificatie in zijn browser te doen, door in te loggen met Discord. Zie [Als de Activity niet opent](#fallback).

### Mijn leden weigeren de Activity te openen, wat nu?

Zet de status van de captcha op “**Toetsenblok in Discord (afgeraden)**”: de opdracht wordt een code die je op een toetsenblok intikt, zonder Discord te verlaten. Het toetsenblok is minder veilig dan de Activity en herkent geen dubbele accounts. Zie [Het toetsenblok in Discord](#keypad).

### Kan ik de captcha alleen tijdens een raid inschakelen?

Ja. Zet de activering op **Automatisch** en de actie van de Auto RaidMode op “**Naar de captcha sturen**” of “**Captcha bevroren tijdens de raid**”. De rest van de tijd komen nieuwkomers direct binnen.

### Moet ik de Discord-community inschakelen om de captcha te gebruiken?

Nee, de captcha werkt zonder community. Als die is ingeschakeld, controleer dan of het verificatiekanaal tot de standaardkanalen van de [Onboarding](../guides/onboarding.md) behoort.

### Kan ik een lid van de captcha vrijstellen?

Ja, met het commando `/bypass captcha [user]`. Het lid heeft 10 minuten om te joinen zonder de captcha op te lossen, en als het al aanwezig is, wordt de captcha automatisch opgelost.

### Kan ik de rol @Niet geverifieerd en het kanaal #verificatie hernoemen?

Ja, je kunt ze vrij hernoemen. Verwijder ze niet, want RaidProtect heeft ze nodig om de captcha te laten werken en stelt hun machtigingen automatisch in.
