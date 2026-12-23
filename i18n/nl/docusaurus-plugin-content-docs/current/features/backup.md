---
title: Back-ups
description: "Maak met RaidProtect een back-up van je Discord-server (kanalen, rollen, machtigingen, instellingen, emoji's), herstel hem na een raid en draai de wijzigingen van een lid in een paar klikken terug."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Een raid, een gekaapt staffaccount of een verkeerde handeling? Met `/backup` zet je je server terug zoals hij was, zonder alles met de hand opnieuw te doen.

| Jouw situatie | Wat je moet doen |
| --- | --- |
| Een lid heeft alles kapotgemaakt, of een kanaal is per ongeluk verwijderd | [Terugdraaien](#undo): alleen de gekozen wijzigingen worden ongedaan gemaakt. |
| De hele server is getroffen | [Een back-up herstellen](#restore): de server gaat terug naar de staat van een bepaalde dag. |
| Je bereidt een grote wijziging voor | [Een back-up maken](#create) voordat je begint. |

## ❓ Hoe werkt het? {#working}

RaidProtect bewaart twee dingen voor je:

- **De staat van de server** van 2 dagen geleden: dat is de [automatische back-up](#automatic). Hij start bij je eerste `/backup`.
- **Elke wijziging sindsdien**, met de dader en de datum: daarmee kun je [terugdraaien](#undo). Je hoeft niets in te schakelen.

Daar kun je je eigen back-ups aan toevoegen. RaidProtect herstelt nooit uit zichzelf iets: een **voorbeeld** toont wat er gaat veranderen, en er gebeurt niets voordat je bevestigt.

Alles gaat via `/backup`, of via `/settings` > Hulpmiddelen > Back-ups. Klik op de knoppen om het uit te proberen:

<Settings start="backup" />

## 💾 Een back-up maken {#create}

1. Klik in `/backup` op “**Maken**”.
2. Geef hem een naam en verstuur.

Hij blijft bewaard tot je hem verwijdert. Je hebt recht op **1 back-up**, of op **5** met <PremiumTag />

| Opgeslagen | Niet opgeslagen |
| --- | --- |
| Categorieën, kanalen en hun machtigingen | De berichten |
| Rollen, hun machtigingen en hun volgorde | De leden en hun rollen |
| Serverinstellingen | |
| Emoji's, stickers en geluiden | |

### Het detail van een back-up {#card}

Klik op “**Openen**” om te zien wat een back-up bevat en wat er sindsdien op de server is veranderd. Met het menu “**…**” hernoem of verwijder je hem.

## 🕒 De automatische back-up {#automatic}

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

## ⏪ Terugdraaien {#undo}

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

Alles wat het lid sindsdien heeft veranderd, is al aangevinkt: je hoeft alleen nog het voorbeeld te controleren.

### De filters {#undo-filters}

De drie filters kun je combineren. Klik voor een precieze periode op “**Datums kiezen…**” en schrijf gewoon `14/12 18:00`, `gisteren 18:00` of `3 uur geleden`.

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
Een opnieuw aangemaakt kanaal komt terug **zonder zijn berichten**. Een opnieuw aangemaakte webhook krijgt een nieuw adres: vervang het oude overal waar je het gebruikte.
:::

<details>
<summary>Staat een aangevinkte wijziging niet in het voorbeeld?</summary>

Het voorbeeld zegt hoeveel wijzigingen worden overgeslagen, en waarom:

- de server is al zoals daarvoor;
- het gewijzigde kanaal of de gewijzigde rol bestaat niet meer: vink ook het verwijderen ervan aan om het terug te krijgen;
- de rol staat boven die van RaidProtect: zet de rol van RaidProtect hoger en klik dan op “**Vernieuwen**”;
- er ontbreekt informatie om het ongedaan te maken.

</details>

<details>
<summary>Is de lijst met wijzigingen leeg?</summary>

RaidProtect leest de wijzigingen uit het auditlog van Discord: daarvoor heeft de bot de machtiging “**Auditlog bekijken**” nodig. Je hoeft de [logs](./logs.md) niet in te schakelen.

</details>

## ♻️ Een back-up herstellen {#restore}

1. Klik in `/backup` op “**Openen**” naast een back-up en dan op “**Herstellen**”.
2. Kies een [modus](#modes).
3. Lees het voorbeeld en bevestig.

<Settings start="backupRestore" />

### Welke modus kiezen? {#modes}

| Modus | Maakt aan wat ontbreekt | Zet gewijzigde dingen terug | Verwijdert wat nieuw is |
| --- | :---: | :---: | :---: |
| **Ontbrekende items hercreëren** | ✅ | ❌ | ❌ |
| **Opnieuw aanmaken en terugzetten** | ✅ | ✅ | ❌ |
| **Server vervangen** | ✅ | ✅ | ✅ |

Twijfel je? Kies dan “**Opnieuw aanmaken en terugzetten**”: er wordt niets verwijderd.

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
| Een kanaal stelt “**Machtigingen beheren**” in | Geef RaidProtect de machtiging “**Beheerder**”: Discord eist dat. |
| Het is de rol van een bot of van de boosts | Niets: alleen Discord kan die opnieuw aanmaken. |

RaidProtect verwijdert nooit zijn eigen rollen, en ook niet het regelkanaal en het updatekanaal van een communityserver.

</details>

<details>
<summary>Spreekt het voorbeeld van gevaarlijke machtigingen?</summary>

Een rol krijgt gevoelige machtigingen, soms zelfs **alle leden van de server** (@everyone). Ga alleen door als je weet waar ze vandaan komen.

</details>

<details>
<summary>Is een emoji of een afbeelding niet teruggekomen?</summary>

RaidProtect kopieert geen afbeeldingen. Ze komen terug zolang Discord het originele bestand bewaart. Anders staat het in het resultaat.

</details>

## ⏳ Tijdens de actie {#progress}

RaidProtect doet de wijzigingen één voor één. Je kunt het bericht sluiten: alles gaat door, en de samenvatting komt in de [logs van RaidProtect](./moderation.mdx#logs). Je kunt ook annuleren, maar wat al is gedaan, blijft zoals het is.

<details>
<summary>Waarom start het niet meteen?</summary>

Per server loopt maar één actie tegelijk, en een wachtrij wordt gedeeld door alle servers. Een server die in één uur al veel wijzigingen heeft gedaan, wacht ook even: het scherm geeft het starttijdstip, en alles begint zonder dat je iets doet. [Premium](/nl/premium)-servers gaan voor en zijn sneller.

</details>

<details>
<summary>Staan er mislukkingen in het resultaat?</summary>

Het resultaat geeft de reden van elke mislukking. Los op wat het blokkeert en start het voorbeeld opnieuw: het toont alleen wat er nog te doen is.

</details>

### Je RaidProtect-instellingen gaan mee {#rewire}

Is een logkanaal of een jailrol verwijderd en opnieuw aangemaakt? RaidProtect gebruikt de nieuwe versie, zonder dat je iets hoeft in te stellen. Eén uitzondering: als het kanaal van de [captcha](./captcha.md) was verdwenen, schakel je de captcha opnieuw in via `/settings`.

## 🔐 Wie kan herstellen? {#access}

Standaard kan **alleen de eigenaar van de server** herstellen, terugdraaien of een back-up verwijderen. Hij kan het in `/backup` > “**Wie kan herstellen**” voor alle beheerders toestaan.

Beheerders kunnen altijd een back-up maken en de lijst met wijzigingen zien.

:::warning
Een gekaapt beheerdersaccount zou de hele server kunnen vervangen. Open het herstellen alleen als je elke beheerder vertrouwt.
:::

## 📜 Geschiedenis {#history}

De knop “**Geschiedenis**” in `/backup` toont de laatste 10 herstelacties en terugdraaiacties: wie, wanneer en het resultaat. De [logs van de server](./logs.md) noteren ook elke back-up die wordt gemaakt of verwijderd.
