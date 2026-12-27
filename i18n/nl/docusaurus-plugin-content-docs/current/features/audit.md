---
title: "Discord-beveiligingsaudit: controleer je server"
heading: "Beveiligingsaudit: de zwakke plekken van je server vinden"
sidebar_label: Beveiligingsaudit
description: "Controleer de beveiliging van je Discord-server met /audit: een score op 100, de lijst met zwakke plekken en een knop om de meeste te herstellen."
keywords: ["server veilig", "beveiliging controleren", "gevaarlijke rechten", "kwetsbaarheden", "veiligheidscheck", "diagnose"]
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

Eén machtiging te veel voor `@everyone` of een [onbeschermde beheerdersrol](/learn/least-privilege) is genoeg om een Discord-server in gevaar te brengen, en zulke zwakke plekken blijven makkelijk onopgemerkt. De **beveiligingsaudit** van RaidProtect analyseert de configuratie van je server, somt de zwakke plekken op en stelt voor de meeste met één klik te herstellen.

<AuditMockup />

<InBrief>

- <BotIcon name="Search" />**Waarvoor:** gevaarlijke instellingen van je server opsporen en herstellen.
- <BotIcon name="TrendingUp" />**Resultaat:** een score op 100 en een cijfer, van S tot E.
- <BotIcon name="SupportsCommand" />**Commando:** `/audit`

</InBrief>

## <BotIcon name="Search" />De beveiligingsaudit starten {#working}

<Command name="/audit" />

Alleen jij ziet het rapport (tijdelijk antwoord). RaidProtect geeft je server een **totaalscore op 100**, met een cijfer (van **S** tot **E**) en een beoordeling:

| Score | Beoordeling |
|---|---|
| 90 en meer | **Uitstekend** |
| 70 en meer | **Goed** |
| 40 en meer | **Kan beter** |
| Minder dan 40 | **Kritiek** |

Het rapport is opgedeeld in drie categorieën, elk met een eigen score: **Serverconfiguratie**, **Rollen** en **Kanalen**.

- “**Details**” toont het resultaat van elke controle van een categorie.
- “**Terug**” gaat terug naar het rapport.
- “**Vernieuwen**” start de analyse opnieuw na je wijzigingen.

### Uitgevoerde controles {#checks}

**Indicatieve** controles verschijnen in het rapport, maar tellen niet mee in de score.

| Categorie | Tellen mee in de score | Indicatief |
|---|---|---|
| **Serverconfiguratie** | Verificatieniveau, filter voor expliciete inhoud, tweestapsverificatie (2FA) voor moderatie, standaardmeldingen, raidwaarschuwingen | DM Lock (openbare server), aantal bots |
| **Rollen** | Machtigingen van `@everyone`, zelf toe te kennen rollen, rollen die door uitnodigingen worden toegekend, beheerdersrollen | Beheerdersbots |
| **Kanalen** | Kanaalmachtigingen voor `@everyone`, overbodige kanaalmachtigingen | Spraakrechten van teamrollen, oude [webhooks](/learn/discord-webhook) |

Enkele toelichtingen bij deze controles:

- **DM Lock (openbare server)**: verschijnt alleen op community- of openbare servers.
- **Zelf toe te kennen rollen**: rollen die een lid krijgt zonder moderator. Het rapport noemt hun bron: Discord-onboarding, [automatische rol](./onboarding.md#autorole) van RaidProtect, boost, abonnement, integratie of gekoppelde rol.
- **Spraakrechten van teamrollen**: een rol met een moderatiemachtiging die in sommige kanalen spraakrechten (schrijven, spreken…) heeft die al elders gelden. We laten ze staan, omdat ze het team het woord geven tijdens een [`/lock`](./channel-lock.md) of op niveau 1 van [DISCON](./discon.md). Controleer of elke vermelde rol echt een teamrol is: anders ontsnapt hij aan de vergrendelingen.

### Wanneer de audit niet alles ziet {#incomplete}

- **Ontbrekende machtiging:** als RaidProtect machtigingen mist om goed te werken, verschijnt er een waarschuwing naast de score. Een controle waarvoor een ontbrekende machtiging nodig is (bijvoorbeeld Webhooks beheren) wordt als niet beoordeeld gemeld.
- **Onzichtbaar kanaal:** ziet RaidProtect sommige kanalen niet, dan toont het rapport een vak “**Onvolledige analyse**”. Die kanalen worden niet geanalyseerd en de score gaat alleen over de rest.

## <BotIcon name="Custom" />Zwakke plekken met één klik herstellen {#fix}

De controles die automatisch kunnen worden hersteld, tonen een knop “**Herstellen**”:

| Controle | Toegepast herstel |
|---|---|
| Verificatieniveau | Zet het verificatieniveau van de server op **Gemiddeld** (“Gemiddeld” of hoger is goed, “Laag” geeft een waarschuwing, “Geen” een mislukking) |
| Filter voor expliciete inhoud | Schakelt het filter in voor **alle leden** |
| Standaardmeldingen | Zet de standaardmeldingen op **alleen @vermeldingen** |
| Permissies van `@everyone` | Haalt de gevoelige machtigingen van de rol `@everyone` weg |
| Overbodige kanaalpermissies | Opent de lijst met op te schonen kanalen, daarna “**Alles herstellen**” |

Voor **beheerdersrollen** bestaat er geen automatisch herstel: de audit stelt voor ze te beschermen met de knoppen “**Toevoegen**” of “**Alles toevoegen**”, die ze aan de [Authentication Manager](./authentication-manager.mdx) toevoegen.

:::warning
Om de herstellingen toe te passen heeft RaidProtect de machtigingen `Server beheren` en `Rollen beheren` nodig.
:::

### Overbodige kanaalpermissies {#redundant}

Een kanaalmachtiging is **overbodig** als ze niets verandert: ze is al op serverniveau toegekend, al toegekend via de machtiging `@everyone` van het kanaal, of het is een weigering zonder effect. Wil je ze ooit wijzigen, dan moet je ze op meerdere plekken aanpassen om echt effect te hebben, en het is makkelijk er een te vergeten.

De lijst specificeert per kanaal elke machtiging en waarom ze overbodig is:

- De knop “**Negeren**” van een kanaal haalt het uit de lijst, uit de score en uit “**Alles herstellen**”. Je kunt het terugzetten via de “**Genegeerde items**”.
- Een categorie herstellen herstelt ook de kanalen die ermee zijn gesynchroniseerd.
- De machtigingen van een rol **Beheerder** staan apart, onder “**Zonder effect op een Beheerder-rol**”: Discord negeert ze en wij verwijderen ze nooit, want ze gaan gelden als die rol Beheerder verliest.

De analyse houdt rekening met lopende vergrendelingen, door [`/lock`](./channel-lock.md) of door [DISCON](./discon.md).

## <BotIcon name="Success" />Een bewuste waarschuwing negeren {#ignore}

Sommige waarschuwingen horen bij bewuste keuzes: een vertrouwde beheerdersrol, een machtiging die bewust bij `@everyone` is gelaten, enzovoort.

1. Open de “**Details**” van de categorie.
2. Klik op “**Markeren als OK**”.
3. Kies het item en dan “**Negeren**”.

Een genegeerde waarschuwing verdwijnt uit het rapport en weegt niet meer mee in je score. De knop “**Genegeerde items**” toont de lijst op elk moment: “**Herstellen**” zet een item terug in de analyse, “**Alles herstellen**” zet ze allemaal terug.

## Veelgestelde vragen {#faq}

### Hoe weet ik of mijn Discord-server goed beveiligd is?

Start het commando `/audit` van RaidProtect. Het controleert de serverconfiguratie, de rollen en de kanalen en geeft dan een score op 100: vanaf 90 is hij uitstekend, onder 40 kritiek. Je hebt de machtiging `Beheerder` nodig.

### Hoe beveilig ik mijn Discord-server?

Begin met [de essentiële instellingen](/learn/secure-discord-server), die de audit gedeeltelijk controleert: een verificatieniveau “**Gemiddeld**” of hoger, het filter voor expliciete inhoud actief voor alle leden, tweestapsverificatie vereist voor moderatie en geen gevoelige machtigingen voor `@everyone`. Bescherm daarna je beheerdersrollen met de [Authentication Manager](./authentication-manager.mdx).

### Welke machtigingen haal ik bij `@everyone` weg op Discord?

Alle machtigingen die dienen om te beheren of te modereren, omdat elk lid van de server ervan profiteert: Beheerder, Server beheren, Rollen beheren, Kanalen beheren, Webhooks beheren, Berichten beheren, Threads beheren, Bijnamen beheren, Expressies beheren, Evenementen beheren, Leden bannen, Leden kicken, Leden een time-out geven, Auditlog bekijken en `@everyone` vermelden. Dat is het principe van het [minste privilege](/learn/least-privilege). De audit spoort ze op in de controle “**Machtigingen van `@everyone`**”, en de knop “**Herstellen**” haalt ze weg. Hij controleert ook de machtigingen die `@everyone` per kanaal heeft gekregen.

### Waarom toont de audit “Onvolledige analyse”?

RaidProtect ziet sommige kanalen van je server niet. Ze worden niet geanalyseerd en de score gaat alleen over de rest. Geef RaidProtect toegang tot die kanalen en klik dan op “**Vernieuwen**”.

### Waarom volstaat het verificatieniveau “Gemiddeld”?

Het niveau “Gemiddeld” weert al accounts die minder dan 5 minuten geleden zijn gemaakt, wat de meeste wegwerpaccounts blokkeert. Het is dus het niveau dat de knop “**Herstellen**” toepast.

### Waarom haalt de audit de kanaalmachtigingen van mijn beheerdersrollen niet weg?

Discord negeert de kanaalmachtigingen van een rol die Beheerder heeft. We tonen ze apart zonder ze te verwijderen: ze werken weer als die rol Beheerder verliest.

### Kan ik een kanaal uitsluiten van de analyse van overbodige machtigingen?

Ja: klik op “**Negeren**” naast het kanaal in de lijst met overbodige machtigingen. Het telt niet meer mee in de score en je kunt het terugzetten via de genegeerde items.
