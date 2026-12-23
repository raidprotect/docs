---
title: Door Discord gemarkeerde accounts
description: "RaidProtect sanctioneert de accounts die Discord markeert als spammer of met ongebruikelijke DM-activiteit: quarantaine, kick of ban, zodra het account binnenkomt."
---

Discord markeert sommige accounts als spammer, maar laat ze wel servers joinen. De functie **Door Discord gemarkeerde accounts** van RaidProtect, voorbehouden aan [Premium](/nl/premium)-servers, past een sanctie toe op deze accounts: bij hun aankomst, en zodra een lid dat al aanwezig is wordt gemarkeerd.

<PremiumCard only />

## ❓ Werking {#working}

RaidProtect leest de markeringen die Discord zichtbaar maakt, zonder extra verzoek. Er bestaan twee markeringen, elk met zijn eigen sanctie:

| Markering | Wat het is | Duur |
|---|---|---|
| “**Account gemarkeerd als spammer**” | Discord verbergt de berichten van het account achter een waarschuwing. | De markering blijft tot Discord haar verwijdert. |
| “**Ongebruikelijke DM-activiteit**” | Het account verstuurt privéberichten in bulk. | Discord verwijdert haar zelf, vaak binnen enkele uren. |

:::info Alleen beta
De markering “**Ongebruikelijke DM-activiteit**” is alleen beschikbaar in de bètaversie van RaidProtect.
:::

## 🛠️ Instellen {#config}

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open het tabblad “**Aankomsten**”.
3. Klik op “**Instellen**” naast “**Door Discord gemarkeerde accounts**”.
4. Schakel de functie in en kies daarna de sanctie voor elke markering.

Handelen op gemarkeerde accounts is voorbehouden aan Premium-servers: zonder Premium blijft het scherm raadpleegbaar, maar wordt er geen sanctie toegepast.

### De sancties {#actions}

| Sanctie | Effect |
|---|---|
| “**Niets doen**” | De markering wordt genegeerd. |
| “**Quarantaine**”, standaard | Het lid krijgt de [jailrol](./sanctions.mdx#jail). De quarantaine wordt opgeheven zodra Discord de markering verwijdert. |
| “**Kick**” | Het lid wordt gekickt, en opnieuw bij zijn terugkeer als het nog steeds is gemarkeerd. |
| “**Ban**” | Definitief bij de markering als spammer; bij DM-activiteit tot het einde van de markering. |

- **Voor de quarantaine is een jailrol nodig**, ingesteld in het tabblad “**Moderatie**” > “**Sancties**”. Zonder jailrol weigert RaidProtect de quarantaine in te schakelen en zegt het je dat.
- **`/unjail` heft de quarantaine niet op**: ze eindigt zodra Discord de markering verwijdert, of wanneer je de functie uitschakelt.
- **Twee markeringen tegelijk**: de zwaarste van de twee sancties wordt toegepast.

De sancties verschijnen in [`/sanctions`](./sanctions.mdx#search) met de moderator “**Discord-markering**”.

### Wie nooit wordt getroffen {#exempt}

- de **bots**;
- het **team**: de leden met de machtiging “**Server beheren**” of “**Berichten beheren**” (beheerders vallen er ook onder).

De rol van RaidProtect moet **boven** de hoogste rol van het lid staan, en RaidProtect moet de bijbehorende machtiging hebben (“**Rollen beheren**”, “**Leden kicken**” of “**Leden bannen**”). Anders wordt de sanctie niet toegepast.

## Veelgestelde vragen {#faq}

### Waarom wordt een gemarkeerd lid niet gesanctioneerd?

Controleer of de functie is ingeschakeld, of de server Premium is, of de sanctie niet “**Niets doen**” is, en of het lid geen bot is en niet tot het team behoort. De rol van RaidProtect moet ook boven die van het lid staan.

### Een lid zit in quarantaine, hoe bevrijd ik het?

Niet met `/unjail`: de quarantaine wordt opgeheven zodra Discord de markering verwijdert. Als je denkt dat het een vergissing is, schakel je de functie uit of zet je de sanctie van de markering op “**Niets doen**”.

### Wat gebeurt er als mijn server Premium verliest?

Er wordt geen enkele sanctie meer toegepast, en lopende quarantaines worden opgeheven bij het volgende bericht of de volgende update van het lid.
