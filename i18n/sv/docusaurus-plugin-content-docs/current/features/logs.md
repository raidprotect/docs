---
title: "Discord-loggar: följ allt som händer på servern"
heading: "Loggar: se vem som gjorde vad på din server"
sidebar_label: Serverloggar
description: "Se vem som raderade ett meddelande, skapade en kanal eller ändrade en roll på din Discord-server: RaidProtects loggar noterar varje åtgärd och dess utförare."
keywords: ["meddelandehistorik", "raderat meddelande", "redigerat meddelande", "logg", "vem raderade", "övervaka", "röstkanal"]
---

import LogsMockup from '@site/src/components/DiscordMessage/mockups/logs';

Ett meddelande har försvunnit, en kanal har bytt namn, en medlem har förlorat sin roll: vem gjorde det? RaidProtects **serverloggar** håller koll på vad som händer på din Discord-server: vem som skapade en kanal, ändrade en roll, raderade ett meddelande eller kopplade från en medlem i en röstkanal. Varje logg börjar med sin utförare (”@mod skapade kanalen #allmänt.”) och visar före och efter en ändring.

<LogsMockup count={2} />

<InBrief>

- <BotIcon name="Logs" />**Vad de gör:** visar vem som gjorde vad, och när, på din server.
- <BotIcon name="ChannelText" />**Hur de är ordnade:** loggarna är indelade i 5 familjer, och du väljer en kanal för varje.
- <BotIcon name="Settings" />**Var du ställer in dem:** <SettingsPath to={['Moderering', 'Serverloggar']} />

</InBrief>

## <BotIcon name="Settings" />Ställ in loggarna {#config}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Moderering**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Serverloggar**”.
4. Välj en kanal för varje familj. [Loggformatet](#format) ställs in högst upp på samma skärm.

Varje familj samlar flera typer av loggar. Öppna en familj för att ställa in dem en och en, med två listor:

- **Skickade typer**: avmarkera en typ så skickas den inte längre någonstans.
- **Typer i en annan kanal**: ge en typ en egen kanal. En typ utan egen kanal följer sin familjs kanal.

Du kan använda **3 olika loggkanaler**, eller **15** med <PremiumTag />. Utan Premium är det bara de 3 första kanalerna som får loggar: de andra pausas och deras inställningar sparas.

RaidProtects egna loggar (kanalerna ”**Allmänt**”, ”**Moderering**” och ”**Captcha**”) ställs in separat, i <SettingsPath to={['Verktyg', 'RaidProtect-loggar']} />. De förklaras tillsammans med [modereringsloggarna](./moderation.mdx#logs).

## <BotIcon name="Filter" />Loggfamiljer {#families}

| Familj | Det som registreras |
| --- | --- |
| **Teknisk (server, kanaler och roller)** | **Server:** dess ändringar.<br />**Kanaler:** kategorier, kanaler, röstkanaler och trådar som skapas, ändras eller raderas, inklusive behörigheter. Trådar som en medlem går med i, lämnar eller tas bort från. Kanalernas nya ordning, med de flyttade kanalerna (högst 15).<br />**Roller och webhooks:** deras ändringar och rollernas nya ordning.<br />**Botar och integrationer:** botar som läggs till eller tas bort med sin roll, integrationer.<br />**Discords AutoMod:** dess regler, med ord och uttryck som läggs till eller tas bort.<br />**Schemalagda evenemang:** deras ändringar och intresserade medlemmar <PremiumTag />. |
| **Medlemmar** | Nya medlemmar (med kontots ålder) och avhopp (med datum för inträde och roller), inbjudningar som skapas eller raderas, godkända regler, roller som läggs till eller tas bort, smeknamn, avatarer, inaktiva medlemmar som tas bort och boostar. |
| **Meddelanden** | Raderade meddelanden, med vem som raderade dem, ändrade meddelanden, massradering, fästa eller lossade meddelanden. |
| **Röst** <PremiumTag /> | Anslutningar, avhopp med sessionens längd, kanalbyten, mikrofon, ljud, kamera och skärmdelning. Personalens åtgärder (tysta, stänga av ljud, flytta, koppla från) loggas separat, med sin utförare. Scener som startas, ändras eller avslutas, och medlemmar som tar ordet eller räcker upp handen. |
| **Emojis och reaktioner** | Emojis, stickers och soundboard-ljud som skapas, ändras eller raderas. Emojins bild visas bredvid loggen när den skapas eller ändras. Reaktioner som läggs till eller tas bort <PremiumTag /> är avmarkerade som standard. |

### Vad en logg visar {#content}

Ett ändrat meddelande visar före och efter. För ett långt meddelande visas bara de rader som har ändrats.

Medlemmar som nämns i en logg visas med sitt namn, även om de inte ser loggkanalen eller precis har lämnat servern. De får aldrig någon notis. Inbjudningar visas som kod, inte som klickbar länk.

När utföraren av en åtgärd har angett en **orsak** (synlig i Discords granskningslogg) visas den i loggen.

### Meddelanden som RaidProtect raderar {#raidprotect-deletions}

Meddelanden som RaidProtect själv raderar (antispam, HoneyPot, skydd mot bedrägerier, `/clear`) stannar i loggarna för den berörda modulen, utan dubbletter. När RaidProtect raderar ett meddelande utan sanktion, till exempel under [HoneyPots tid före sanktion](./honeypot.md#grace), slutar loggen för det raderade meddelandet med orsaken: `Honeypot (respitperiod före sanktionen)`.

## <BotIcon name="Custom" />Loggformat {#format}

Välj format under ”**Loggformat**”, högst upp på skärmen för serverloggar.

| Format | Visning |
| --- | --- |
| **Standard** | Tiden, ikonen, omnämnanden med sitt namn och sedan detaljerna. |
| **Ruta** | En färgad ruta per logg, med sin titel och detaljerna. |
| **Kompakt** <PremiumTag /> | En rad per logg: tiden, ikonen och omnämnandena. |

<LogsMockup format="default" count={1} />

<LogsMockup format="compact" />

En server som förlorar Premium går tillbaka till formatet Standard. Valet sparas till när servern återvänder.

## <BotIcon name="Search" />Loggarnas knappar {#buttons}

Beroende på typ av logg visas knappar under den:

| Knapp | Vad den gör |
| --- | --- |
| ”**Visa kanalen**”, ”**Visa meddelandet**”, ”**Visa evenemanget**”, ”**Visa emojin**” | En länk till det berörda objektet. |
| ”**Roll**” | Öppnar rollens kort från [`/roleinfo`](./utilities.mdx#roleinfo). |
| ”**Kanal**” | Öppnar kanalens eller trådens kort från [`/channel info`](./utilities.mdx#channel-info). |
| ”**Emoji**” | Öppnar emojins kort från [`/emojis info`](./utilities.mdx#emojis-info). |
| ”**Medlemsinfo**” | Öppnar medlemmens modereringskort ([`/modview`](./moderation.mdx)) i ett fönster. Du måste ha åtkomst till kommandot `/modview`. |

Fönstret ”**Medlemsinfo**” återger kortets texter. För att få hela kortet i chatten, med sina knappar, kryssa i ”**Skicka det fullständiga kortet med åtgärder till mig**” längst ned i fönstret.

## <BotIcon name="Time" />Meddelanden i minnet {#cache}

För att kunna hitta innehållet i ett raderat meddelande sparar RaidProtect de senaste meddelandena i minnet: **30 minuter** i gratisversionen, **24 timmar** med [Premium](/premium). Aktivera för det [cachelagring av meddelanden](./utilities.mdx#message-cache) i fliken ”**Verktyg**”. Den är redan aktiv om [antispam](./anti-spam.mdx) eller [anmälningar](./reports.md) används. Efter det visar loggen att innehållet inte har sparats. Samma tidsfönster gäller för [`/snipe`](./moderation.mdx#snipe), snipe-delen av `/modview` och rutan ”**Meddelanden på servern**” i [anmälningarna](./reports.md).

Med <PremiumTag /> kopieras också bilagorna i raderade meddelanden till loggen: 10 MB per fil, 100 MB per server. De äldsta ersätts först.

## Vanliga frågor {#faq}

### Hur ser jag vem som raderade ett meddelande på Discord?

Välj en kanal för familjen ”**Meddelanden**” i [serverloggarna](#config). Varje raderat meddelande noteras där, med den som raderade det. Innehållet visas om [cachelagring av meddelanden](#cache) är aktiv och meddelandet är yngre än 30 minuter, eller yngre än 24 timmar med [Premium](/premium).

### Hur aktiverar jag loggar på en Discord-server?

Kör `/settings`, öppna fliken ”**Moderering**” och klicka på ”**Konfigurera**” bredvid ”**Serverloggar**”. Välj sedan en kanal för varje loggfamilj.

### Varför visas inte innehållet i ett raderat meddelande i loggarna?

Antingen var [cachelagringen av meddelanden](#cache) avstängd, eller så var meddelandet för gammalt: RaidProtect sparar dem i 30 minuter, eller 24 timmar med [Premium](/premium). Loggen visar då att innehållet inte har sparats.

### Hur ser jag vem som kopplade från en medlem i en röstkanal?

Familjen ”**Röst**”, förbehållen [Premium](/premium), noterar personalens åtgärder med sin utförare: tysta, stänga av ljud, flytta eller koppla från en medlem.

### Är RaidProtects Discord-loggar gratis?

Ja, med 3 olika loggkanaler och 30 minuters meddelanden i minnet. [Premium](/premium) ger 15 kanaler och 24 timmar, och lägger till röstloggar, reaktioner, formatet Kompakt och kopiering av raderade bilagor.
