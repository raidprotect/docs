---
title: Beveiligingsaudit
description: "De opdracht /audit van RaidProtect analyseert de beveiliging van je Discord-server, spoort configuratiefouten op en biedt aan ze met één klik te herstellen."
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

<AuditMockup />

De opdracht `/audit` analyseert de configuratie van je Discord-server en spoort beveiligingslekken op: te ruime machtigingen, een te laag verificatieniveau, [onbeschermde beheerdersrollen](/nl/learn/least-privilege), enzovoort. Daarna biedt ze aan de meeste problemen met één klik te herstellen.

Gebruik de opdracht: ```/audit```

:::info
De opdracht is voorbehouden aan leden met de machtiging `Beheerder`. Het rapport is alleen voor jou zichtbaar (tijdelijk antwoord).
:::

## ❓ Werking van de audit {#working}

RaidProtect geeft je server een **totaalscore op 100**, met een grade (van **S** tot **E**) en een beoordeling: **Uitstekend** (90 en hoger), **Goed** (70 en hoger), **Kan beter** (40 en hoger) of **Kritiek** (minder dan 40).

Het rapport is verdeeld in drie categorieën, elk met een eigen score:

- **Serverconfiguratie**
- **Rollen**
- **Kanalen**

Klik op de knop “**Details**” van een categorie om het resultaat van elke controle te zien, en dan op “**Terug**” om terug te keren naar het rapport. De knop “**Vernieuwen**” start de analyse opnieuw na je wijzigingen.

### Uitgevoerde controles {#checks}

| Categorie | Controle |
|---|---|
| Serverconfiguratie | **Verificatieniveau** |
| Serverconfiguratie | **Filter voor expliciete inhoud** |
| Serverconfiguratie | **Tweestapsverificatie (2FA) voor moderatie** |
| Serverconfiguratie | **Standaardmeldingen** |
| Serverconfiguratie | **Raidmeldingen** |
| Serverconfiguratie | **DM Lock (openbare server)** * |
| Serverconfiguratie | **Aantal bots** * |
| Rollen | **Permissies van @everyone** |
| Rollen | **Zelf te verkrijgen rollen** |
| Rollen | **Rollen toegekend door uitnodigingen** |
| Rollen | **Beheerdersrollen** |
| Rollen | **Bots met beheerdersrechten** * |
| Kanalen | **Kanaalpermissies voor @everyone** |
| Kanalen | **Overbodige kanaalpermissies** |
| Kanalen | **Spreekrechten van teamrollen** * |
| Kanalen | **Oude webhooks** * |

De controles met een `*` zijn **indicatief**: ze verschijnen in het rapport maar hebben geen invloed op de score. **DM Lock (openbare server)** verschijnt alleen op community- of openbare servers.

Enkele toelichtingen bij deze controles:

- **Zelf te verkrijgen rollen**: het gaat om rollen die een lid zonder moderator krijgt, met hun bron: onboarding van Discord, [automatische rol](./onboarding.md#autorole) van RaidProtect, boost, abonnement, integratie of gekoppelde rol.
- **Spreekrechten van teamrollen**: een rol met een moderatiemachtiging die in sommige kanalen spreekrechten (schrijven, praten…) heeft die elders al gedekt zijn. We laten ze staan, omdat ze het team het woord laten tijdens een [`/lock`](./channel-lock.md) of op niveau 1 van [DISCON](./discon.md). Controleer alleen dat elke vermelde rol echt een teamrol is: anders ontsnapt ze aan de vergrendelingen.

Als RaidProtect machtigingen mist om goed te werken, wordt naast de score een aparte waarschuwing getoond. Een controle waarvoor een ontbrekende machtiging nodig is (bijvoorbeeld Webhooks beheren) wordt gemeld als niet beoordeeld.

:::info
Als RaidProtect sommige kanalen van je server niet kan zien, toont het rapport een blok “**Onvolledige analyse**”: die kanalen worden niet geanalyseerd en de score heeft alleen betrekking op de rest.
:::

## 🔧 Lekken met één klik herstellen {#fix}

De controles die automatisch kunnen worden hersteld, tonen een knop “**Herstellen**”:

| Controle | Toegepast herstel |
|---|---|
| Verificatieniveau | Zet het verificatieniveau van de server op **Gemiddeld** (“Gemiddeld” of hoger is goed, “Laag” geeft een waarschuwing, “Geen” een mislukking) |
| Filter voor expliciete inhoud | Schakelt het filter in voor **alle leden** |
| Standaardmeldingen | Zet de standaardmeldingen op **alleen @vermeldingen** |
| Permissies van @everyone | Haalt de gevoelige machtigingen van de rol @everyone weg |
| Overbodige kanaalpermissies | Opent de lijst met op te schonen kanalen, daarna “**Alles herstellen**” |

Voor **beheerdersrollen** bestaat er geen automatisch herstel: de audit stelt voor ze te beschermen met de knoppen “**Toevoegen**” of “**Alles toevoegen**”, die ze aan de [Authentication Manager](./authentication-manager.mdx) toevoegen.

:::warning
Om de herstellingen toe te passen heeft RaidProtect de machtigingen `Server beheren` en `Rollen beheren` nodig.
:::

### Overbodige kanaalpermissies {#redundant}

Een kanaalmachtiging is **overbodig** als ze niets verandert: ze is al op serverniveau toegekend, al toegekend door de @everyone-machtiging van het kanaal, of het is een weigering zonder effect. Je moet ze dan op meerdere plaatsen aanpassen om echt te werken, wat blinde vlekken oplevert.

De lijst specificeert per kanaal elke machtiging en waarom ze overbodig is:

- De knop “**Negeren**” van een kanaal haalt het uit de lijst, uit de score en uit “**Alles herstellen**”. Je kunt het terugzetten via de “**Genegeerde items**”.
- Een categorie herstellen herstelt ook de kanalen die ermee zijn gesynchroniseerd.
- De machtigingen van een rol **Beheerder** staan apart, onder “**Zonder effect op een Beheerder-rol**”: Discord negeert ze en wij verwijderen ze nooit, want ze gaan gelden als die rol Beheerder verliest.

De analyse houdt rekening met lopende vergrendelingen, door [`/lock`](./channel-lock.md) of door [DISCON](./discon.md).

## ✅ Een bewuste melding terzijde leggen {#ignore}

Sommige meldingen komen overeen met bewuste keuzes: een vertrouwde beheerdersrol, een machtiging die bewust aan `@everyone` is gelaten, enzovoort. Met de knop “**Markeren als OK**”, beschikbaar in de details van een categorie, kies je een item en “**Negeer**” je het.

Een genegeerde melding verdwijnt uit het rapport en weegt niet meer mee in je score. Je kunt op elk moment de lijst met genegeerde items bekijken (knop “**Genegeerde items**”) en elk daarvan terugzetten met “**Herstellen**” of “**Alles herstellen**”.

## Veelgestelde vragen {#faq}

### Waarom volstaat het verificatieniveau “Gemiddeld”?

Het niveau “Gemiddeld” weert al accounts die minder dan 5 minuten geleden zijn gemaakt, wat de meeste wegwerpaccounts blokkeert. Het is dus het niveau dat de knop “**Herstellen**” toepast.

### Waarom verwijdert de audit de kanaalmachtigingen van mijn beheerdersrollen niet?

Discord negeert de kanaalmachtigingen van een rol die Beheerder heeft. We tonen ze apart zonder ze te verwijderen: ze werken weer als die rol Beheerder verliest.

### Kan ik een kanaal uitsluiten van de analyse van overbodige machtigingen?

Ja: klik op “**Negeren**” naast het kanaal in de lijst met overbodige machtigingen. Het telt niet meer mee in de score en je kunt het terugzetten via de genegeerde items.
