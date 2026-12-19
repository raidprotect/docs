---
title: Back-ups
description: "Met de back-ups van RaidProtect leg je de structuur van je Discord-server vast (kanalen, rollen, machtigingen, instellingen, emoji's) en herstel je die in een paar klikken na een raid of een vergissing."
---

Een **back-up** legt de structuur van je server vast op een bepaald moment: categorieën, kanalen, rollen, kanaalmachtigingen, serverinstellingen, emoji's, stickers en geluiden. Na een raid, een gekaapt staffaccount of een verkeerde handeling herstel je hem vanuit Discord: RaidProtect maakt opnieuw aan wat ontbreekt, of zet de hele server terug zoals hij was.

## ⚙️ De back-ups openen {#open}

1. Gebruik het commando `/backup`, of het [commando `/settings`](../setup.md#settings) en dan het tabblad “**Hulpmiddelen**”.
2. Klik in `/settings` op “**Configureren**” naast “**Back-ups**”.

Het menu toont de back-ups van de server, met per back-up de naam, de datum, het aantal kanalen en rollen, de id (zoals `b_4J3`) en wie hem heeft gemaakt. Een icoon volgt op de naam van een back-up als de server sindsdien is veranderd. Het menu toont ook [wie mag herstellen](#access) en de [geschiedenis van de herstellingen](#history).

Een back-up maken en hernoemen vraagt de machtiging “**Beheerder**”. Verwijderen is voorbehouden aan wie hem kan [herstellen](#access).

## 💾 Een back-up maken {#create}

1. Klik in `/backup` op “**Aanmaken**”.
2. Geef hem een naam, of laat het veld leeg om hem “Back-up” te noemen: de datum staat er altijd naast.

Een back-up blijft bewaard tot je hem verwijdert.

**Limieten:** 1 back-up zonder Premium, 5 met [Premium](/nl/premium). Is de limiet bereikt, verwijder dan een back-up om een andere te maken.

| Bewaard in een back-up | Niet bewaard |
| --- | --- |
| Categorieën en kanalen, met hun machtigingen (overrides) | De berichten |
| Rollen, met hun machtigingen en hun volgorde | De leden en hun rollen |
| Serverinstellingen (naam, meldingen, systeemkanalen…) | Het eigendom van de server |
| Emoji's, stickers en geluiden | Bestanden die Discord niet meer bewaart |

RaidProtect kopieert de afbeeldingen niet: een emoji, een sticker, een geluid of het servericoon komt terug zolang Discord het oorspronkelijke bestand bewaart. Anders staat dat in het resultaat van het herstel.

## 🔎 Het detail van een back-up {#card}

Klik op “**Openen**” naast een back-up om de datum, wie hem heeft gemaakt en de inhoud te zien (categorieën, kanalen, rollen).

Het deel “**Sinds deze back-up**” telt wat er sindsdien op de server is veranderd: kanalen en rollen die zijn gemaakt, verwijderd of gewijzigd, gewijzigde serverinstellingen, een veranderde volgorde van kanalen of rollen, gewijzigde emoji's, stickers en geluiden.

Drie knoppen:

- “**Herstellen**” opent de [voorvertoning van het herstel](#restore), in de modus “**Opnieuw aanmaken en terugzetten**”. Een lid dat niet kan herstellen, ziet boven de back-up waarom, en de knop is grijs.
- “**Hernoemen**” verandert de naam.
- “**Verwijderen**” haalt hem weg, na bevestiging. Een verwijderde back-up krijg je niet terug. Alleen wie kan herstellen, heeft deze knop.

## ♻️ Een back-up herstellen {#restore}

Een herstel begint altijd met een **voorvertoning**: RaidProtect vergelijkt de server met de back-up en toont wat het gaat doen, zonder iets te wijzigen.

### Drie modi {#modes}

Kies de modus in het menu “**Modus**” van de voorvertoning:

| Modus | Wat RaidProtect doet |
| --- | --- |
| **Opnieuw aanmaken wat ontbreekt** | Maakt de verwijderde categorieën, kanalen, rollen, emoji's, stickers en geluiden opnieuw aan. Er wordt niets verwijderd of hernoemd: wat sinds de back-up is gemaakt, blijft staan. |
| **Opnieuw aanmaken en terugzetten** | Maakt opnieuw aan wat ontbreekt en zet wat bestaat terug zoals in de back-up: namen, machtigingen, volgorde van kanalen en rollen, serverinstellingen. Er wordt niets verwijderd. |
| **De server vervangen** | Zet de server gelijk aan de back-up: maakt opnieuw aan wat ontbreekt, zet terug wat is gewijzigd, verwijdert wat sindsdien is gemaakt en herstelt de volgorde van kanalen en rollen. Het icoon, de banner en de afbeeldingen van de server komen ook terug. |

Om de server te vervangen, typ je de naam ervan over en klik je op “**Bevestigen**”, of op “**Server laten zoals hij is**” om af te zien.

:::danger
Een vervanging kun je niet ongedaan maken. Een verwijderd kanaal verliest zijn berichten en een verwijderde rol wordt bij haar leden weggehaald.
:::

### Slechts een deel herstellen {#partial}

In de voorvertoning beperkt het menu “**Items**” het herstel tot de rollen, kanalen en categorieën die je kiest. Een kanaal neemt zijn categorie mee. De rest van de server blijft onaangeroerd.

Emoji's, stickers, geluiden en afbeeldingen van de server komen alleen terug bij een volledig herstel.

### Wat de voorvertoning meldt {#blocked}

Voordat er iets start, zegt de voorvertoning wat niet kan:

- een rol boven de rol van RaidProtect kan niet opnieuw worden aangemaakt, gewijzigd of verwijderd. Verplaats de rol van RaidProtect omhoog en klik dan op “**Vernieuwen**”;
- een rol boven je hoogste rol kan niet door jou opnieuw worden aangemaakt, gewijzigd of verwijderd. De eigenaar van de server, of een lid dat hoger staat, kan dat wel;
- de rollen van RaidProtect houden hun huidige machtigingen en worden nooit verwijderd;
- de rol van een bot, een integratie of de boosts wordt niet opnieuw aangemaakt: alleen Discord maakt die;
- een communityserver houdt altijd zijn regelskanaal en zijn updateskanaal;
- RaidProtect geeft geen machtiging die het zelf niet heeft, en haalt geen machtiging weg die het niet heeft;
- als kanalen “**Machtigingen beheren**” instellen in hun overrides, heeft RaidProtect de machtiging “**Beheerder**” nodig: Discord laat dat alleen aan een beheerder over. Geef die aan de rol van RaidProtect in Serverinstellingen > Rollen en start de voorvertoning daarna opnieuw.

De voorvertoning waarschuwt ook wanneer een opnieuw aangemaakte of gewijzigde rol gevaarlijke machtigingen gaat krijgen, en vooral wanneer **alle leden van de server** (@everyone) ze krijgen. Ga alleen door als je weet waar die machtigingen vandaan komen.

Het meldt ook wanneer een opnieuw aangemaakt kanaal leeg zal zijn, en welke instellingen van RaidProtect meegaan met wat opnieuw wordt aangemaakt.

### De instellingen van RaidProtect gaan mee {#rewire}

Wanneer een kanaal of een rol die RaidProtect gebruikt opnieuw wordt aangemaakt, gaat de instelling die ernaar verwees over op de nieuwe versie: jailrol of mute-rol van de [sancties](./sanctions.mdx), kanalen van de [logs](./logs.md), kanaal en rol van de [captcha](./captcha.md), rollen en kanalen die door de [anti-spam](./anti-spam.mdx) en de [automod](./automod.md) worden genegeerd, en de andere. Het resultaat zegt hoeveel instellingen zijn meegegaan.

Als het captchakanaal was verdwenen, is de captcha uitgeschakeld: schakel hem weer in via `/settings`.

### Tijdens het herstel {#progress}

RaidProtect doet ongeveer één wijziging per seconde, stap voor stap: rollen, categorieën en kanalen, kanaalmachtigingen, volgorde, serverinstellingen, dan emoji's, stickers en geluiden. Het herstel gaat door als je het bericht sluit. De samenvatting komt in het bericht (uiterlijk na 14 minuten) en in het kanaal van de [logs van RaidProtect](./moderation.mdx#logs), met het detail van wat er is gedaan: rollen en kanalen die opnieuw zijn aangemaakt, teruggezet of verwijderd, volgorde hersteld…

- “**Herstelling annuleren**” stopt het. Wat al is gedaan, blijft.
- Per server kan er maar één herstel tegelijk lopen.
- De herstellen gaan door een gedeelde wachtrij, waarin Premium-servers voorrang krijgen.
- Zonder Premium kan er elke 10 minuten één herstel. Met [Premium](/nl/premium) hoef je niet te wachten.

Als Discord meerdere wijzigingen na elkaar weigert (bijvoorbeeld omdat RaidProtect een machtiging is afgenomen), stopt het herstel. Het resultaat toont de mislukkingen en hun reden: los op wat blokkeert en start de voorvertoning opnieuw om te zien wat er nog over is.

## 🔐 Wie mag herstellen {#access}

Een herstel maakt kanalen en rollen opnieuw aan, wijzigt of verwijdert ze. Standaard kan **alleen de eigenaar van de server** er een starten.

De eigenaar kan het openstellen voor beheerders via “**Wie mag herstellen**”, in `/backup`:

| Keuze | Wie herstelt |
| --- | --- |
| **Alleen de eigenaar** | Niemand anders dan de eigenaar. Dit is de standaardinstelling. |
| **Beheerders** | De eigenaar en alle beheerders van de server. |

:::warning
Een gekaapt beheerdersaccount zou de server kunnen vervangen door een back-up. Stel het herstel alleen open voor beheerders die je vertrouwt.
:::

Wie een back-up kan herstellen, is ook de enige die hem kan verwijderen.

## 📜 Geschiedenis van de herstellingen {#history}

De knop “**Geschiedenis**” van `/backup` toont de laatste 10 herstellen van de server, van de meest recente naar de oudste: de gebruikte back-up en modus, het aantal gemaakte wijzigingen en mislukkingen, wie het herstel startte en wanneer.

Elk herstel heeft een id (zoals `r_8KQ2ZD`), die terugkomt in de reden van de wijzigingen in het auditlog van Discord.

De [logs van de server](./logs.md) noteren elke back-up die wordt gemaakt of verwijderd. Herstellen gaan naar het kanaal van de [logs van RaidProtect](./moderation.mdx#logs).
