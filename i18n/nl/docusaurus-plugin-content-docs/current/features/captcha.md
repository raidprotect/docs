---
title: Captcha (Verificatie)
description: "De captcha van RaidProtect blokkeert selfbots en raids: elk nieuw lid moet bewijzen dat het een mens is voordat het toegang krijgt tot je Discord-server."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

<CaptchaMockup />

De **captcha** van RaidProtect vraagt elk nieuw lid een klein puzzeltje op te lossen voordat het toegang krijgt tot je Discord-server. Zo blokkeert hij [selfbots](/nl/learn/self-bot) en [raids](/nl/learn/discord-raid) door accounts die geen mens zijn eruit te filteren.

Het is een van de populairste functies van RaidProtect en het blijft volledig optioneel. Jij bepaalt wanneer hij verplicht is: bij elke nieuwe aankomst, alleen tijdens een raid, of ook voor verdachte accounts.

:::tip Waarom een captcha?
Een raid draait bijna altijd op wegwerpaccounts die in serie worden aangemaakt en allemaal binnen enkele seconden joinen. Een mens lost een klein puzzeltje moeiteloos op; een script lukt dat niet, of valt door de mand. De captcha stopt die accounts dus **voordat** ze ook maar één bericht kunnen sturen.
:::

## ❓ Hoe werkt de captcha? {#working}

De captcha werkt met een rol **@Niet geverifieerd** en een kanaal **#verificatie**. Wanneer een gebruiker op je server joint:
- **In de wachtrij:** we geven hem de rol **@Niet geverifieerd**, waardoor hij alleen nog het kanaal **#verificatie** kan zien. Hij wordt daar vermeld, waarna de vermelding wordt verwijderd: zo vindt hij het kanaal terug.
- **Opdracht:** in het kanaal klikt hij op de knop “**Verifiëren**” van het bericht “**Verificatiesysteem**” en lost hij een puzzel op in de [RaidProtect-Activity](#activity), zonder Discord te verlaten. Als je voor het [toetsenblok in Discord](#keypad) hebt gekozen, tikt hij in plaats daarvan een code in die op een afbeelding staat.
- **Geslaagd:** de rol **@Niet geverifieerd** wordt verwijderd en het lid krijgt toegang tot de server. Op dat moment worden ook zijn [automatische rollen](./onboarding.md#autorole) en het [welkomstbericht](./onboarding.md#welcome-message) verstuurd.
- **Mislukt:** als zijn pogingen op zijn, wordt hij gekickt, in de jail geplaatst of enkele minuten geblokkeerd voordat hij het opnieuw kan proberen, afhankelijk van je instelling. Elke ronde opgebruikte pogingen wordt bij het lid genoteerd, ook als het de server verlaat (ook na een mislukte poging): een [tweede mislukking binnen 24 uur](#lock) vergrendelt de captcha voor 24 uur.
- **Logs:** elke aankomst wordt in het logkanaal vastgelegd met de aanmaakdatum van het account, evenals geslaagde pogingen, mislukte pogingen en verlopen termijnen. De log van een geslaagde verificatie vermeldt de afgelegde opdracht (“**Puzzel van de Activity**”, “**Toetsenblok in Discord**” of “**Ingevoerde code**”) en de benodigde tijd.
- **Diagnose:** RaidProtect ontdekt zelf problemen met machtigingen, met de zichtbaarheid van het kanaal in de [Onboarding](../guides/onboarding.md) van Discord en met lekken van de rol **@Niet geverifieerd**, en stelt voor ze te herstellen.

Het bericht “**Verificatiesysteem**” blijft staan voor alle nieuwkomers: één bericht, altijd hetzelfde, en niemand kan in **#verificatie** schrijven. Met de knop “**Translate**” wordt het vertaald naar de taal van het lid. Als het bericht wordt verwijderd, plaatst RaidProtect het zelf opnieuw bij de volgende aankomst, bij het openen van het Captcha-scherm of met `/display`.

:::info
**Standaard geen kick.** Een nieuwe captcha kickt leden die hem niet oplossen niet: ze blijven zonder toegang op de server tot ze zijn geverifieerd. Je kunt een [tijd tot kick](#timeout) instellen.
:::
:::warning
**Beheer van machtigingen:** de machtigingen van de rol **@Niet geverifieerd** worden automatisch door RaidProtect ingesteld. Je mag de rol en het kanaal hernoemen, maar verwijder ze niet. RaidProtect heeft de machtigingen `KICK_MEMBERS` en `MANAGE_ROLES` nodig en moet boven de rol **@Niet geverifieerd** staan.
:::

### De puzzel in de Activity {#activity}

De knop “**Verifiëren**” opent de **RaidProtect-Activity**: het lid lost direct in Discord een klein puzzeltje op, op computer en op mobiel, in de kleuren van je server en met de kanaallinks van je [Onboarding](../guides/onboarding.md). Op een [Premium](/nl/premium)-server met een pictogram wordt dat getoond in plaats van het RaidProtect-logo. Na de verificatie ontdekt het lid daar zijn [welkomstkaart](./onboarding.md#welcome-message).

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
- **Gegevens wissen:** een lid kan via [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot) vragen om zijn verificatiegegevens te wissen. Het doorloopt de captcha dan opnieuw, en zijn sancties blijven staan.

</details>

### Als de Activity niet opent {#fallback}

Op sommige apparaten start de Activity niet. Na enkele seconden krijgt het lid dan een knop “**Verifiëren in de browser**”: dezelfde verificatie opent in zijn browser, waar het inlogt met Discord. De link loopt via de proxy van Discord, dus RaidProtect ziet daar evenmin zijn IP-adres. Als de pagina ook niet opent, stuurt een nieuwe klik op “**Verifiëren**” dezelfde link opnieuw.

### Het toetsenblok in Discord {#keypad}

Sommige leden aarzelen om een Activity te openen, omdat ze die voor oplichting aanzien. Je kunt hun in plaats daarvan een captcha aanbieden die volledig in Discord blijft: kies in de keuzelijst “**Status**” voor “**Toetsenblok in Discord (afgeraden)**”.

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

- **Controle van het apparaat:** om automaten en dubbele accounts te herkennen, controleert de Activity het apparaat van het lid. Wat we vastleggen dient om een eerder gezien apparaat te herkennen, niet om te weten wie het gebruikt. De stap die het lid informeert en om toestemming vraagt, stel je in met de [toestemming](#consent).

<details>
<summary>Wat RaidProtect wel en niet vastlegt</summary>

- **In Discord, zonder externe site:** de Activity opent in Discord en haar uitwisselingen lopen via de proxy van Discord, die ons het IP-adres van het lid niet doorgeeft. We zien het nooit, dus we kunnen het niet bewaren en niet vergelijken. Dat geldt ook voor de [verificatie in de browser](#fallback). De bot zelf ontvangt het evenmin: Discord geeft het aan geen enkele bot.
- **Je team ziet alleen het resultaat:** geslaagd, mislukt, beoordeling of een koppeling van dubbele accounts, nooit de kenmerken van het apparaat.

</details>

Een lid kan via [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot) vragen om zijn verificatiegegevens te wissen. Lees ons artikel over [de captcha en verificatie op Discord](/nl/learn/captcha-discord) om de verschillende manieren om leden te verifiëren te begrijpen.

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

Het herkennen van dubbele accounts maakt deel uit van de **Identity Update**, die nog een experiment is: hij is nog niet op alle servers beschikbaar.

</ExperimentCard>

## 🚪 Hoe stel je de captcha in? {#config}

De captcha instellen is eenvoudig en snel.

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open het tabblad “**Aankomsten**”.
3. Klik op “**Configureren**” naast “**Captcha**”.
4. Kies het kanaal waarin de captcha's worden afgelegd, of gebruik de knop “**Maak er een voor mij aan**”.
5. Klik op “**Inschakelen**”. De rol **@Niet geverifieerd** wordt aangemaakt en zijn machtigingen worden in alle kanalen ingesteld.

De captcha start met de activering **Altijd**, met 3 pogingen, 30 seconden om de puzzel op te lossen en zonder tijd tot kick. Daarna pas je elke instelling aan vanuit het Captcha-scherm, waarvan de volgende secties de volgorde van boven naar beneden aanhouden.

<Settings start="captcha" />

### Status {#display-mode}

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

De regel “**Moeilijkheid**” vat deze instellingen samen. Klik ernaast op “**Bewerken**” om ze in een venster te wijzigen.

<SettingsModal name="captchaDifficulty" />

| Instelling | Waarden | Standaard |
|---|---|---|
| “**Pogingen**” | van 1 tot 10 pogingen | 3 pogingen |
| “**Pogingen op**” | “**Pogingen op: Kick**”, “**Pogingen op: Jail**” of “**Pogingen op: 10 min blokkeren**” | Kick |
| “**Oplostijd**” | Uitgeschakeld, 15, 30 of 45 seconden, 1, 2, 3 of 5 minuten: de tijd die het lid krijgt om de puzzel op te lossen, geteld vanaf de eerste opdracht | 30 seconden |
| “**Aangeboden opdrachten**” | “**Puzzel**” (het stuk naar zijn plek schuiven) en “**Punten verbinden**”, minstens één: elke nieuwe opdracht wordt willekeurig getrokken uit de aangevinkte. Alleen met de Activity | Beide |

:::info
De keuze “**Pogingen op: Jail**” zet het lid in de [jail](./sanctions.mdx#jail) in plaats van het te kicken. Daarvoor is een jailrol nodig die is ingesteld in het tabblad “**Moderatie**” > “**Sancties**”. De keuze “**Pogingen op: 10 min blokkeren**” houdt het lid op de server: het wacht 10 minuten en begint dan opnieuw met nieuwe pogingen.
:::

:::note
Welke actie je ook kiest, een tweede ronde opgebruikte pogingen binnen 24 uur vergrendelt de captcha voor 24 uur: zie de [vergrendeling van 24 uur](#lock).
:::

:::tip Voorbeeldinstelling
Houd voor een community-server die voor iedereen openstaat de activering op **Altijd**, met 3 pogingen en 30 seconden, en “**Pogingen op: 10 min blokkeren**”: een echt lid dat zich vergist probeert snel opnieuw, terwijl een script zijn tijd verspilt. Kies voor een meer gesloten server, waar je vooral op uitnodiging binnenkomt, liever de activering **Automatisch**: de captcha geldt dan alleen tijdens een raid of een hoge DISCON-alert, afhankelijk van de [Auto RaidMode](./raid-mode.md#action).
:::

### Herinnering aan niet-geverifieerden <span className="badge-premium">Premium</span> {#reminder}

Een lid dat de captcha niet heeft opgelost, vergeet hem vaak. Met [Premium](/nl/premium) herinnert RaidProtect het eraan: op de gekozen dagen vermeldt hij de rol **@Niet geverifieerd** in het captcha-kanaal en verwijdert hij zijn bericht een tot twee seconden later. Elk lid dat de captcha niet heeft opgelost, krijgt een melding die hem terugbrengt naar de captcha, zonder dat het kanaal een spoor bewaart.

Klik op “**Herinnering**”, naast de regel “**Herinnering aan niet-geverifieerden**”, om hem in een venster in te stellen:

| Instelling | Waarden |
|---|---|
| “**Frequentie**” | “**Elke dag**”, of één dag op 2 tot 7 |
| “**Tijdvak, in de tijdzone van de server**” | een blok van 3 uur, van “**Tussen 0 u en 3 u**” tot “**Tussen 21 u en 0 u**” |
| “**Behalve deze dagen**” | de dagen van de week waarop de herinnering niet wordt verstuurd, bijvoorbeeld in het weekend |

Het verzendtijdstip verschilt elke dag binnen het tijdvak, volgens de [tijdzone van de server](./transparency.md#recap-schedule). Er wordt niets verstuurd als geen enkel lid de rol **@Niet geverifieerd** heeft. Als RaidProtect niet in het captcha-kanaal kan schrijven, toont de regel “**Herinnering aan niet-geverifieerden**” een alert en noemt hij de ontbrekende machtigingen.

### Vergrendeling van 24 uur bij de tweede mislukking {#lock}

Elke ronde opgebruikte pogingen wordt bij het lid genoteerd, ook als het daarna de server verlaat; een lid dat vertrekt na een mislukte poging telt ook mee. Een **tweede mislukking binnen 24 uur** vergrendelt de captcha voor 24 uur: het lid kan het niet meer proberen, ook niet door de server te verlaten en opnieuw te joinen.

- Met de actie “**Blokkeren**” wordt de blokkade verlengd tot het einde van de vergrendeling, en de mislukkingslog vermeldt dat.
- Een geslaagde captcha wist de vergrendeling.
- Je hoeft niets in te stellen: de vergrendeling geldt op elke server die de captcha gebruikt, en alleen voor die server.

### Tijd tot kick {#timeout}

De keuzelijst “**Tijd tot kick**” biedt “**Uitgeschakeld**” (standaard), 5, 15 of 30 minuten, 1 uur, of een “**Aangepaste waarde**” van 30 seconden tot 1 uur, tot 24 uur met [Premium](/nl/premium). Deze tijd wordt geteld vanaf de aankomst van het lid: als het niet op tijd is geverifieerd, krijgt het jouw actie bij mislukken (kick, jail of blokkade). De deadline blijft behouden na een herstart van de bot.

:::warning
Met de tijd uitgeschakeld blijven niet-geverifieerde accounts op de server en kunnen ze je leden een DM sturen. Stel een tijd in, of sluit de DM's met [DM's sluiten](./dm-lock.mdx). Boven 15 minuten vraagt het scherm je ook om DM's sluiten in te schakelen: gedurende die hele tijd blijven niet-geverifieerde accounts op de server.
:::

:::tip Welke tijd kies je?
Een tijd van 15 tot 30 minuten geeft een echt lid de tijd om terug te keren naar Discord en de captcha te doorlopen, terwijl accounts die nooit terugkomen toch worden opgeruimd.
:::

### Toestemming voor de Activity {#consent}

Vóór de puzzel kan de Activity een stap tonen die het lid informeert over de vastgelegde gegevens en om toestemming vraagt. Met de keuzelijst “**Toestemming voor de Activity**” kies je aan wie ze wordt getoond:

| Keuze | Aan wie de stap wordt getoond |
|---|---|
| “**Leden in de EER**”, standaard | Aan leden in de Europese Economische Ruimte, en aan leden van wie het land onbekend is, die als leden in de EER worden behandeld. |
| “**Iedereen**” | Aan alle leden, ongeacht hun land. |

Een lid dat weigert, krijgt jouw actie bij mislukken, net als na opgebruikte pogingen.

### Logs {#logs}

Als je server populair is, kunnen de logs van de captcha je hoofdlogkanaal vol laten lopen. Om ze naar een ander kanaal te sturen, klik je op “**Bewerken**” naast het verificatiekanaal en kies je er een in “**Logs van de captcha**”, onder dat kanaal. Zonder gekozen kanaal gaan ze naar het logkanaal van de server. Je vindt deze instelling ook in het tabblad “**Hulpmiddelen**” > “**RaidProtect-logs**”, op de regel “**Captcha**”.

Het captcha-kanaal kan geen logs ontvangen, omdat niet-geverifieerde leden er toegang toe hebben: RaidProtect weigert het als logkanaal te kiezen, en weigert een kanaal dat logs ontvangt als captcha-kanaal.

### Alerts van het Captcha-scherm {#alerts}

Het Captcha-scherm toont meldingsblokken wanneer iets de verificatie belemmert:

<details>
<summary>De vier mogelijke alerts en hoe je ze oplost</summary>

- **Kanaal onzichtbaar bij aankomst:** het verificatiekanaal staat in geen enkel standaardkanaal van de Onboarding van Discord. Klik op “**Verplaatsen naar** _categorie_” of “**Nieuwe categorie maken**” zodat wij het corrigeren, of volg de [gids over Onboarding](../guides/onboarding.md).
- **Lekken van de rol @Niet geverifieerd:** rollen die de Onboarding van Discord tegelijk met **@Niet geverifieerd** toekent omzeilen de verificatie, de rol **@Niet geverifieerd** heeft machtigingen, **@everyone** heeft de machtiging `ADMINISTRATOR`, of er blijven kanalen zichtbaar voor leden in verificatie (of in de jail). De knop “**Corrigeren**” sluit de betrokken kanalen. Als het zo bedoeld is, houdt “**Markeren als OK**” de alert uit, net als de uitzonderingen van de [audit](./audit.md#ignore).
- **Verificatieniveau Hoog:** dit niveau van Discord laat je 10 minuten wachten voordat je kunt schrijven. De captcha filtert al bij de ingang: het aanbevolen niveau bij de captcha is **Gemiddeld**.
- **Ontbrekende machtigingen:** RaidProtect heeft `KICK_MEMBERS` en `MANAGE_ROLES` nodig.

</details>

Klik op “**Vernieuwen**” zodra het probleem is opgelost.

### De captcha testen {#test-mode}

Er hoeft niets te worden ingeschakeld: een al geverifieerd lid van je team (de eigenaar, of een lid met de machtiging **Beheerder** of **Server beheren**) kan altijd op “**Verifiëren**” klikken om de captcha opnieuw te doen. De pogingen en de oplostijd gelden zoals voor een nieuwkomer. Er wordt niets toegepast: de log van de captcha (“**Test van het team**”) zegt wat er zou zijn gedaan.

De knop “**Captcha testen**”, bovenaan het Captcha-scherm, opent de Activity ook op dezelfde manier (zelfde machtiging vereist), ook voordat je een verificatiekanaal hebt gekozen.

## ✨ Extra functies {#additional-features}

### Automatische rol {#autorole}

De automatische rol stel je niet meer in bij de captcha: hij is opgegaan in de [Automatische rollen](./onboarding.md#autorole) van het tabblad “**Aankomsten**”, die meerdere rollen accepteren. Je oude instelling is daar automatisch overgenomen. Als de captcha actief is, worden die rollen gegeven nadat de captcha is geslaagd.

:::tip Geef de ledenrol na de verificatie
Zet in de automatische rollen de rol die je kanalen opent: die wordt pas gegeven wanneer de captcha is geslaagd, dus een account dat niet is geverifieerd ziet je kanalen niet, als ze voor die rol zijn gereserveerd.
:::

### Een lid terugsturen naar de captcha {#reverify}

Lijkt een account je na zijn aankomst verdacht, of is het geverifieerd voordat je de captcha inschakelde? Stuur het terug naar de captcha:

- met het commando ```/reverify (member) [reason]```;
- of met een rechtsklik op het lid: **Apps** → **Naar captcha sturen**.

Het lid verliest zijn rollen, krijgt **@Niet geverifieerd** en doet de verificatie opnieuw als een nieuwkomer. Als het slaagt, krijgt het zijn rollen terug. Als het mislukt, geldt jouw regel bij mislukken (kick, jail of blokkade), evenals de [tijd tot kick](#timeout). Het terugsturen wordt in zijn dossier vastgelegd als een sanctie “**Terug naar de captcha**”.

Je hebt de machtiging **Leden time-out geven** nodig, en RaidProtect heeft **Rollen beheren** en **Leden kicken** nodig. Terugsturen wordt geweigerd voor de eigenaar van de server, voor een lid van wie de hoogste rol gelijk is aan of hoger is dan de jouwe, voor een lid dat al in verificatie zit, en voor een lid in de jail: hef eerst zijn jail op, anders zou het slagen voor de captcha hem de toegang teruggeven die de jail hem ontneemt.

### Captcha-bypass {#bypass}

Gebruik het commando: ```/bypass captcha [user]```

Vervang `[user]` door de gewenste [ID](../guides/id.mdx). Die gebruiker heeft 10 minuten om op de server te joinen zonder de captcha te hoeven oplossen. Als de gebruiker al aanwezig is, wordt de captcha automatisch opgelost. Je kunt het commando ook zonder gebruiker gebruiken om de huidige lijst van bypass-gebruikers te zien.

:::tip Voor wie is dit?
Voor een vertrouwd persoon die zonder wachten binnen moet: een partner, een gast, een moderator die je net hebt aangeworven. Waarschuw hem dat hij binnen 10 minuten na het commando moet joinen.
:::

## 🤝 Captcha en anti-raid werken beter samen {#raid}

De captcha werkt samen met de andere beschermingen voor aankomsten:
- **[Auto RaidMode](./raid-mode.md#action):** met de actie “**Naar de captcha sturen**” doorlopen de nieuwkomers van een golf de captcha in plaats van gekickt te worden. Met “**Captcha bevroren tijdens de raid**” wachten ze achter de captcha en doorlopen ze hem na de golf.
- **[Minimale accountleeftijd](./onboarding.md#minage):** de actie “**Bij de ingang vasthouden**” houdt een te recent account tegen bij een captcha die het pas kan oplossen als de leeftijd is bereikt.
- **[DISCON](./discon.md#captcha):** vanaf niveau 4 wordt de captcha ingeschakeld als hij is ingesteld, ook als je hem had uitgeschakeld. Vanaf niveau 3 geldt hij voor alle nieuwkomers, ongeacht zijn activering.

## Veelgestelde vragen {#faq}

### Hoeveel tijd heeft een lid om de captcha op te lossen?

Het lid heeft standaard 3 pogingen (1 tot 10) en standaard 30 seconden om de puzzel op te lossen (uit te schakelen, tot 5 minuten), geteld vanaf de eerste opdracht. Standaard geldt geen tijd tot kick, maar je kunt er een instellen tot 1 uur (24 uur met [Premium](/nl/premium)).

### Wat gebeurt er als een lid de captcha niet haalt?

Als zijn pogingen op zijn, wordt het uit de server gekickt, of, als je daarvoor hebt gekozen, in de jail geplaatst of 10 minuten geblokkeerd voordat het het opnieuw kan proberen. Elke opgebruikte ronde wordt bij het lid genoteerd, ook als het de server verlaat, na een mislukte poging net als bij opgebruikte pogingen: als het een tweede keer mislukt binnen 24 uur, wordt de captcha 24 uur vergrendeld en kan het niet meer proberen, ook niet door te vertrekken en terug te komen. Een geslaagde captcha wist de vergrendeling. Zie de [vergrendeling van 24 uur](#lock).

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
