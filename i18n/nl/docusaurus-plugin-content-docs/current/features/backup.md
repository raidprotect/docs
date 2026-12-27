---
title: "Discord-server back-up maken en herstellen"
heading: "Back-ups: je server herstellen na een probleem"
sidebar_label: Back-ups
description: "Maak een back-up van je Discord-server, herstel hem na een raid en draai de wijzigingen van een lid in een paar klikken terug."
keywords: ["backup", "server herstellen", "verwijderd kanaal terughalen", "verwijderde kanalen", "nuke", "server vernield", "kwaadwillende mod", "server kopiëren", "ongedaan maken"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import BackupMockup from '@site/src/components/DiscordMessage/mockups/backup';

Een raid, een [gehackt staffaccount](/learn/hacked-account) of een verkeerde handeling? Met de back-up van RaidProtect zet je je Discord-server terug zoals hij was, zonder alles met de hand opnieuw te doen.

<BackupMockup />

<InBrief>

- <BotIcon name="Backup" />**Waarvoor:** je kanalen, je rollen en hun machtigingen terugvinden na een raid of een fout.
- <BotIcon name="Time" />**Standaard:** met een automatische back-up kun je tot 2 dagen terug. Hij start bij je eerste `/backup`.
- <BotIcon name="Settings" />**Waar vind je hem:** `/backup`, of <SettingsPath to={['Hulpmiddelen', 'Back-ups']} />

</InBrief>

| Jouw situatie | Wat je moet doen |
| --- | --- |
| Een lid heeft [alles kapotgemaakt](/learn/discord-nuke), of een kanaal is per ongeluk verwijderd | [Terugdraaien](#undo): alleen de gekozen wijzigingen worden ongedaan gemaakt. |
| De hele server is getroffen | [Een back-up herstellen](#restore): de server krijgt de staat van een bepaalde dag terug. |
| Je bereidt een grote wijziging voor | [Een back-up maken](#create) voordat je begint. |

## <BotIcon name="Info" />Hoe werkt het? {#working}

RaidProtect bewaart twee dingen voor je:

- **De staat van de server** van 2 dagen geleden: dat is de [automatische back-up](#automatic). Hij start bij je eerste `/backup`.
- **Elke wijziging sindsdien**, met haar dader en datum: daarmee kun je [terugdraaien](#undo). Je hoeft niets in te schakelen.

Je kunt er je eigen back-ups aan toevoegen. RaidProtect herstelt nooit iets uit zichzelf: een **voorbeeld** toont wat er gaat veranderen, en er beweegt niets zolang je niet hebt bevestigd.

<Command name="/backup" />

Alles gebeurt in dit commando. Klik op de knoppen om het uit te proberen:

<Settings start="backup" />

## <BotIcon name="Backup" />Een back-up maken {#create}

1. Klik in `/backup` op “**Maken**”.
2. Geef hem een naam en verstuur.

Hij wordt bewaard tot je hem verwijdert. Je hebt recht op **1 back-up**, of **5** met <PremiumTag />.

| Opgeslagen | Niet opgeslagen |
| --- | --- |
| Categorieën, kanalen en hun machtigingen | De berichten |
| Rollen, hun machtigingen en hun volgorde | De leden en hun rollen |
| Serverinstellingen | |
| Emoji's, stickers en geluiden | |

### Het detail van een back-up {#card}

Klik op “**Openen**” om te zien wat een back-up bevat en wat er sindsdien op de server is veranderd. Met het menu “**…**” hernoem of verwijder je hem.

## <BotIcon name="Time" />De automatische back-up {#automatic}

Er is er één per server. Hij schuift elke dag op, zodat je altijd een recente staat bij de hand hebt, ook als je nooit een back-up hebt gemaakt.

**Open `/backup` nu één keer**: daarmee start hij.

| | Zonder Premium | <PremiumTag /> |
| --- | --- | --- |
| Je kunt teruggaan tot | 2 dagen | 30 dagen |

- Hij telt niet mee voor je limiet van back-ups.
- Als RaidProtect tijdens een raid wordt gekickt, vind je hem terug zodra je de bot opnieuw uitnodigt. Dat werkt alleen als `/backup` al een keer was geopend.
- Als je hem pas na een raid voor het eerst opent, toont hij toch de server van vóór de wijzigingen van de laatste 2 dagen (30 met Premium).

<details>
<summary>Waarom staat er “Wordt voorbereid” in het menu?</summary>

RaidProtect leest je server, vlak nadat `/backup` voor het eerst is geopend. Wacht even en open het menu daarna opnieuw.

</details>

## <BotIcon name="Rollback" />Terugdraaien {#undo}

Bij terugdraaien worden **alleen de wijzigingen die je kiest** ongedaan gemaakt. De rest van de server blijft zoals het is.

1. Open in `/backup` de “**Automatische back-up**”.
2. Filter zo nodig op lid, periode of type en klik dan op “**Wijzigingen bekijken**”.
3. Vink de wijzigingen aan die ongedaan moeten worden gemaakt. Met een filter zijn ze al aangevinkt.
4. Klik op “**Voorbeeld bekijken**” om te controleren wat er gaat veranderen.
5. Klik op “**Terugdraaien**”.

<Settings start="backupAuto" />

### Na een gekaapt account {#undo-member}

1. **Haal de machtigingen van het lid weg, of ban het.** Anders kan het opnieuw beginnen terwijl RaidProtect herstelt.
2. Kies bij “**Filteren op lid**” het account van het lid.
3. Geef bij “**Filteren op periode**” aan wanneer alles begon.

Alles wat het lid sindsdien heeft gewijzigd is al aangevinkt: je hoeft alleen het voorbeeld te controleren.

### De filters {#undo-filters}

De drie filters combineer je. Voor een precieze periode klik je op “**Datums kiezen…**” en schrijf je bijvoorbeeld `14/12 18:00`, `gisteren 18:00` of `3 uur geleden`.

Een terugdraaiactie maakt **maximaal 500 wijzigingen** ongedaan. Wil je meer, start dan een tweede, of [herstel een back-up](#restore).

### Wat je kunt terugdraaien {#undo-kinds}

| Kan worden teruggedraaid | Kan niet worden teruggedraaid |
| --- | --- |
| Gemaakte, verwijderde of gewijzigde kanalen, categorieën en rollen | Verwijderde berichten |
| Serverinstellingen | Gekickte of gebande leden |
| Emoji's, stickers, geluiden, webhooks en evenementen | Verwijderde bots en integraties |
| Rollen die aan een lid zijn gegeven of afgenomen, bijnamen | Verwijderde uitnodigingen, threads en AutoMod-regels |
| Toegevoegde bots, uitnodigingen, threads en AutoMod-regels | |

:::warning
Een opnieuw gemaakt kanaal komt terug **zonder zijn berichten**. Een opnieuw gemaakte [webhook](/learn/discord-webhook) krijgt een ander adres: vervang het oude overal waar je het gebruikte.
:::

<details>
<summary>Staat een aangevinkte wijziging niet in het voorbeeld?</summary>

Het voorbeeld zegt hoeveel wijzigingen zijn overgeslagen, en waarom:

- de server is al zoals voorheen;
- het gewijzigde kanaal of de gewijzigde rol bestaat niet meer: vink ook de verwijdering ervan aan om het terug te krijgen;
- de rol staat boven die van RaidProtect: zet de rol van RaidProtect hoger en klik dan op “**Vernieuwen**”;
- er ontbreekt informatie om het ongedaan te maken.

</details>

<details>
<summary>Is de lijst met wijzigingen leeg?</summary>

RaidProtect leest de wijzigingen in het auditlogboek van Discord: hij heeft de machtiging “**Auditlog bekijken**” nodig. Je hoeft de [logs](./logs.md) niet in te schakelen.

</details>

## <BotIcon name="Refresh" />Een back-up herstellen {#restore}

1. Klik in `/backup` op “**Openen**” naast een back-up en dan op “**Herstellen**”.
2. Kies een [modus](#modes).
3. Lees het voorbeeld en bevestig.

<Settings start="backupRestore" />

### Welke modus kies je? {#modes}

| Modus | Maakt aan wat ontbreekt | Zet gewijzigde dingen terug | Verwijdert wat nieuw is |
| --- | :---: | :---: | :---: |
| **Ontbrekende items opnieuw aanmaken** | Ja | Nee | Nee |
| **Opnieuw aanmaken en terugzetten** | Ja | Ja | Nee |
| **Server vervangen** | Ja | Ja | Ja |

Twijfel je, houd dan “**Opnieuw aanmaken en terugzetten**”: er wordt niets verwijderd.

:::danger
“**Server vervangen**” kan niet ongedaan worden gemaakt. Een verwijderd kanaal verliest zijn berichten, en een verwijderde rol wordt bij de leden weggehaald. RaidProtect vraagt je daarom om de naam van de server over te typen voordat het begint.
:::

### Maar een deel herstellen {#partial}

In het voorbeeld kun je in het menu “**Items**” alleen bepaalde rollen, kanalen of categorieën kiezen. De emoji's, stickers, geluiden en afbeeldingen van de server komen alleen terug bij een volledig herstel.

<details>
<summary>Zegt het voorbeeld dat een item niet kan worden hersteld?</summary>

| Wat het blokkeert | Wat je moet doen |
| --- | --- |
| De rol staat boven die van RaidProtect | Zet de rol van RaidProtect hoger en klik dan op “**Vernieuwen**”. |
| De rol staat boven die van jou | Vraag het aan de eigenaar, of aan een lid dat hoger staat. |
| RaidProtect heeft de machtiging niet die het moet teruggeven | Geef die machtiging aan de rol van RaidProtect. |
| Een kanaal stelt “**Machtigingen beheren**” in | Geef de machtiging “**Beheerder**” aan RaidProtect: Discord eist dat. |
| Het is de rol van een bot of van boosts | Niets: alleen Discord kan hem opnieuw maken. |

RaidProtect verwijdert nooit zijn eigen rollen, en ook niet het regelkanaal en het updatekanaal van een communityserver.

</details>

<details>
<summary>Spreekt het voorbeeld van gevaarlijke machtigingen?</summary>

Een rol krijgt gevoelige machtigingen, soms zelfs **alle leden van de server** (`@everyone`). Ga alleen door als je weet waar ze vandaan komen.

</details>

<details>
<summary>Is een emoji of een afbeelding niet teruggekomen?</summary>

RaidProtect kopieert geen afbeeldingen. Ze komen terug zolang Discord het originele bestand bewaart. Anders staat het in het resultaat.

</details>

## <BotIcon name="Activity" />Tijdens de bewerking {#progress}

RaidProtect voert de wijzigingen één voor één uit. Je kunt het bericht sluiten: alles gaat door, en de samenvatting komt in de [logs van RaidProtect](./moderation.mdx#logs). Je kunt ook annuleren, maar wat al gedaan is, blijft.

<details>
<summary>Waarom start het niet meteen?</summary>

Er draait maar één bewerking tegelijk per server, en een wachtrij wordt gedeeld door alle servers. Een server die in een uur al veel wijzigingen heeft gedaan, wacht ook even: het scherm geeft het starttijdstip, en alles begint zonder jou. [Premium](/premium)-servers gaan voor en zijn sneller.

</details>

<details>
<summary>Staan er mislukkingen in het resultaat?</summary>

Het resultaat geeft de reden van elke mislukking. Los op wat blokkeert en start het voorbeeld dan opnieuw: het toont alleen wat nog moet gebeuren.

</details>

### Je RaidProtect-instellingen gaan mee {#rewire}

Een verwijderd en opnieuw gemaakt logkanaal of jailrol? RaidProtect gebruikt de nieuwe versie, zonder dat je iets hoeft in te stellen. Enige uitzondering: als het kanaal van de [captcha](./captcha.md) was verdwenen, schakel je de captcha opnieuw in via `/settings`.

## <BotIcon name="Key" />Wie kan herstellen? {#access}

Standaard kan **alleen de eigenaar van de server** herstellen, terugdraaien of een back-up verwijderen. Hij kan het in `/backup` > “**Wie kan herstellen**” voor alle beheerders toestaan.

Beheerders kunnen altijd een back-up maken en de lijst met wijzigingen zien.

:::warning
Een gekaapt beheerdersaccount zou de hele server kunnen vervangen. Open het herstellen alleen als je elke beheerder vertrouwt.
:::

## <BotIcon name="AuditLogs" />Geschiedenis {#history}

De knop “**Geschiedenis**” van `/backup` toont de laatste 10 herstellingen en terugdraaiacties: wie, wanneer en het resultaat. De [serverlogs](./logs.md) noteren ook elke back-up die is gemaakt of verwijderd.

## Veelgestelde vragen {#faq}

### Hoe haal je een verwijderd Discord-kanaal terug?

Voer `/backup` uit en open de “**Automatische back-up**”. Klik op “**Wijzigingen bekijken**”, vink de verwijdering van het kanaal aan, controleer het voorbeeld en klik op “**Terugdraaien**”. Het kanaal wordt opnieuw gemaakt met zijn machtigingen, maar zonder berichten. Je kunt 2 dagen terug, 30 met [Premium](/premium). Standaard kan [alleen de eigenaar van de server](#access) dit doen.

### Kun je de berichten van een verwijderd Discord-kanaal terughalen?

Nee. Een back-up bevat de kanalen, de rollen, de machtigingen en de instellingen van de server, nooit de berichten. Een opnieuw gemaakt kanaal komt leeg terug.

### Hoe maak je een back-up van je Discord-server?

Voer `/backup` uit, klik op “**Maken**”, geef de back-up een naam en verstuur. Hij wordt bewaard tot je hem verwijdert. Daarnaast werkt RaidProtect elke dag een automatische back-up bij, zodra je `/backup` één keer hebt geopend.

### Wat te doen als een staffaccount is gehackt?

Haal eerst de machtigingen van het lid weg, of ban het. Open in `/backup` daarna de “**Automatische back-up**” en filter de wijzigingen op dat lid: je kunt [alles ongedaan maken wat het heeft gewijzigd](#undo-member) zonder de rest van de server aan te raken.

### Is de back-up van een server gratis?

Ja. Je hebt recht op 1 back-up die je zelf maakt, naast de automatische back-up die 2 dagen terug gaat. Met [Premium](/premium) ga je naar 5 back-ups en 30 dagen, en je bewerkingen gaan voor in de wachtrij.
