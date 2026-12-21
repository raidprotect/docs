---
title: Serverloggar
description: "RaidProtects loggar följer allt som händer på din Discord-server: kanaler, roller, medlemmar, meddelanden, röst, emojis och reaktioner, med utföraren av varje åtgärd."
---

**Serverloggarna** sparar en logg över det som händer på din server: vem som skapade en kanal, ändrade en roll, raderade ett meddelande eller kopplade från en medlem från en röstkanal. Varje logg börjar med sin utförare (”@moderator skapade kanalen #allmänt.”) och visar före och efter för en ändring.

## ⚙️ Konfigurera loggarna {#config}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Moderering**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Serverloggar**”.
4. Välj en kanal för varje familj. [Loggformatet](#format) ställs in högst upp på samma skärm.

Öppna en familj för att ställa in dess typer, med två listor:

- **Skickade typer**: avmarkera en typ så skickas den inte längre någonstans.
- **Typer i en annan kanal**: ge en typ en egen kanal. En typ utan egen kanal följer sin familjs kanal.

**Gränser:** 3 olika loggkanaler i gratisversionen, 15 med [Premium](/sv/premium). Utan Premium är det bara de 3 första kanalerna som får loggar: de andra pausas och deras inställningar sparas.

RaidProtects egna loggar (kanalerna ”**Allmänt**”, ”**Moderering**” och ”**Captcha**”) ställs in separat, under fliken ”**Verktyg**” > ”**RaidProtect-loggar**”: se [modereringsloggarna](./moderation.mdx#logs).

## 📚 Loggfamiljer {#families}

| Familj | Det som registreras |
| --- | --- |
| **Teknisk (server, kanaler och roller)** | Ändringar av servern. Kategorier, kanaler, röstkanaler och trådar som skapas, ändras, raderas, ansluts till, lämnas eller där en medlem tas bort, inklusive behörigheter, och kanalernas nya ordning (med de flyttade kanalerna, högst 15). Roller (och deras nya ordning) och webhooks. Botar som läggs till eller tas bort med sin roll, integrationer, Discords AutoMod-regler (med ord och uttryck som läggs till eller tas bort) och schemalagda evenemang. Medlemmar som är intresserade av ett evenemang är förbehållna [Premium](/sv/premium). |
| **Medlemmar** | Nya medlemmar (med kontots ålder) och avhopp (med datum för inträde och roller), inbjudningar som skapas eller raderas, godkända regler, roller som läggs till eller tas bort, smeknamn, avatarer, inaktiva medlemmar som tas bort och boostar. |
| **Meddelanden** | Raderade meddelanden, med vem som raderade dem, ändrade meddelanden, massradering, fästa eller lossade meddelanden. |
| **Röst** <span className="badge-premium">Premium</span> | Anslutningar, avhopp med sessionens längd, kanalbyten, mikrofon, ljud, kamera och skärmdelning. Personalens åtgärder (tysta, stänga av ljud, flytta, koppla från) loggas separat, med sin utförare. Scener som startas, ändras eller avslutas, och medlemmar som tar ordet eller räcker upp handen. |
| **Emojis och reaktioner** | Emojis, stickers och soundboard-ljud som skapas, ändras eller raderas. Emojins bild visas bredvid loggen när den skapas eller ändras. Reaktioner som läggs till eller tas bort är förbehållna [Premium](/sv/premium) och är avmarkerade som standard. |

Ett ändrat meddelande visar före och efter. För ett långt meddelande visas bara de rader som har ändrats.

Medlemmar som nämns i en logg visas med sitt namn, även om de inte ser loggkanalen eller precis har lämnat servern. De får aldrig någon notis. Inbjudningar visas som kod, inte som klickbar länk.

När utföraren av en åtgärd har angett en **orsak** (synlig i Discords granskningslogg) visas den i loggen. Loggar som rör en roll har en knapp ”**Roll**” som öppnar rollens kort från [`/roleinfo`](./utilities.mdx#roleinfo), loggar som rör en kanal eller en tråd har en knapp ”**Kanal**” till [`/channel info`](./utilities.mdx#channel-info), och loggar som rör en emoji har en knapp ”**Emoji**” till [`/emojis info`](./utilities.mdx#emojis-info).

Meddelanden som RaidProtect själv raderar (antispam, HoneyPot, skydd mot bluffar, `/clear`) stannar i loggarna för den berörda modulen, utan dubbletter. När RaidProtect raderar ett meddelande utan sanktion, till exempel under [HoneyPots tid före sanktion](./honeypot.md#grace), slutar loggen för det raderade meddelandet med orsaken: `Honeypot (respitperiod före sanktionen)`.

## 🎨 Loggformat {#format}

Välj format under ”**Loggformat**”, högst upp på skärmen för serverloggar.

| Format | Visning |
| --- | --- |
| **Standard** | Tiden, ikonen, omnämnanden med sitt namn och sedan detaljerna. |
| **Ruta** | En färgad ruta per logg, med sin titel och detaljerna. |
| **Kompakt** <span className="badge-premium">Premium</span> | En rad per logg: tiden, ikonen och omnämnandena. |

En server som förlorar Premium går tillbaka till formatet Standard. Valet sparas till när servern återvänder.

## 🔘 Loggarnas knappar {#buttons}

Beroende på typ av logg bifogas knappar: ”**Visa kanalen**”, ”**Visa meddelandet**”, ”**Visa evenemanget**”, ”**Visa emojin**” (länkar) och ”**Medlemsinfo**”. ”**Medlemsinfo**” öppnar medlemmens modereringskort ([`/modview`](./moderation.mdx)) i ett fönster som återger dess texter. Rutan ”**Skicka det fullständiga kortet med åtgärder till mig**” längst ned i fönstret skickar hela kortet i chatten, med sina knappar. Du måste ha åtkomst till kommandot `/modview`.

## 💾 Meddelanden i minnet {#cache}

För att kunna hitta innehållet i ett raderat meddelande sparar RaidProtect de senaste meddelandena i minnet: **30 minuter** i gratisversionen, **24 timmar** med [Premium](/sv/premium). Efter det visar loggen att innehållet inte har sparats. Samma tidsfönster gäller för [`/snipe`](./moderation.mdx#snipe), snipe-delen av `/modview` och rutan ”**Meddelanden på servern**” i [anmälningarna](./reports.md).

Med Premium kopieras också bilagorna i raderade meddelanden till loggen (10 MB per fil, 100 MB per server, de äldsta ersätts först).
