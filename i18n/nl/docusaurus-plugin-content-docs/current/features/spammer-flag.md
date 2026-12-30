---
title: "Spammeraccounts op Discord blokkeren bij binnenkomst"
heading: "Door Discord gemarkeerde accounts blokkeren"
sidebar_label: Door Discord gemarkeerde accounts
description: "Zet accounts die Discord als spammer markeert in quarantaine, kick of ban ze zodra ze je Discord-server joinen."
keywords: ["verdacht account", "spammer", "spammerlabel", "gemarkeerd account", "spamaccount"]
---

Discord markeert sommige accounts als spammer, maar laat ze servers wel joinen. Met de functie **Door Discord gemarkeerde accounts** past RaidProtect een sanctie toe op die accounts: bij binnenkomst, en zodra een lid dat er al is wordt gemarkeerd.

<PremiumCard only />

<InBrief>

- <BotIcon name="Warning" />**Waarvoor:** spammeraccounts die Discord al kent weren voor ze je leden storen.
- <BotIcon name="Sanctions" />**Standaard:** zodra de functie is ingeschakeld, wordt een gemarkeerd account in quarantaine gezet.
- <BotIcon name="Settings" />**Waar instellen:** <SettingsPath to={['Aankomsten', 'Door Discord gemarkeerde accounts']} />

</InBrief>

## <BotIcon name="Warning" />Hoe herkent RaidProtect de gemarkeerde accounts? {#working}

Discord zet zelf een markering op deze accounts. RaidProtect leest de markeringen die Discord zichtbaar maakt, zonder extra verzoek. Er zijn er twee, en je kiest voor elk een sanctie:

| Markering | Wat het is | Duur |
|---|---|---|
| “**Account gemarkeerd als spammer**” | Discord verbergt de berichten van het account achter een waarschuwing. | De markering blijft tot Discord haar verwijdert. |
| “**Ongebruikelijke DM-activiteit**” | Het account verstuurt privéberichten in bulk. | Discord verwijdert haar zelf, vaak binnen enkele uren. |

<ExperimentCard title="Ongebruikelijke DM-activiteit">

Deze markering is een experiment, alleen beschikbaar in de bètaversie van RaidProtect.

</ExperimentCard>

## <BotIcon name="Settings" />De sancties instellen {#config}

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open het tabblad “**Aankomsten**”.
3. Klik op “**Instellen**” naast “**Door Discord gemarkeerde accounts**”.
4. Schakel de functie in en kies daarna de sanctie voor elke markering.

Zonder Premium is het scherm wel te bekijken, maar er wordt geen sanctie toegepast.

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

### Benodigde machtigingen {#permissions}

De rol van RaidProtect moet **boven** de hoogste rol van het lid staan, en RaidProtect moet de machtiging hebben die bij de sanctie hoort. Anders wordt de sanctie niet toegepast.

| Sanctie | Machtiging van RaidProtect |
|---|---|
| Quarantaine | “**Rollen beheren**” |
| Kick | “**Leden kicken**” |
| Ban | “**Leden bannen**” |

## Veelgestelde vragen {#faq}

### Hoe blokkeer je spammeraccounts op Discord?

Schakel met een [Premium](/premium)-server “**Door Discord gemarkeerde accounts**” in via het tabblad “**Aankomsten**” van `/settings` en kies dan quarantaine, kick of ban. De sanctie wordt toegepast zodra het account binnenkomt. Voor leden die spammen zonder door Discord te zijn gemarkeerd, gebruik je de [antispam](./anti-spam.mdx).

### Waarom markeert Discord een account als spammer?

Dat beslist Discord, niet RaidProtect. Bij een account dat als spammer is gemarkeerd, worden de berichten achter een waarschuwing verborgen. De markering “**Ongebruikelijke DM-activiteit**” richt zich op accounts die privéberichten in bulk versturen.

### Kan RaidProtect een spammarkering verwijderen?

Nee, alleen Discord kan dat. RaidProtect heft de quarantaine op zodra de markering verdwijnt.

### Waarom wordt een gemarkeerd lid niet gesanctioneerd?

Controleer of de functie is ingeschakeld, of de server Premium is, of de sanctie niet “**Niets doen**” is, en of het lid geen bot is en niet tot het team behoort. De rol van RaidProtect moet ook boven die van het lid staan.

### Een lid zit in quarantaine, hoe bevrijd ik het?

Niet met `/unjail`: de quarantaine wordt opgeheven zodra Discord de markering verwijdert. Als je denkt dat het een vergissing is, schakel je de functie uit of zet je de sanctie van de markering op “**Niets doen**”.

### Wat gebeurt er als mijn server Premium verliest?

Er wordt geen enkele sanctie meer toegepast, en lopende quarantaines worden opgeheven bij het volgende bericht of de volgende update van het lid.
