---
title: Transparens
description: "RaidProtects Transparens visar dina medlemmar hur servern modereras: periodiska sammanfattningar, offentlig modlogg och kommandot /transparency."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

<TransparencyMockup />

Med Transparens kan du visa dina medlemmar hur servern modereras. Den bygger på tre delar som kompletterar varandra: **periodiska modereringssammanfattningar**, en **offentlig modlogg** och **kommandot `/transparency`**.

## 🛠️ Konfigurera Transparens {#config}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Moderering**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Transparens**”.

Skärmen ger dig tillgång till ”**Periodiska sammanfattningar**”, ”**Offentlig modlogg**” och reglaget för ”**Kommandot /transparency**”.

<Settings start="transparency" />

## 📊 Periodiska sammanfattningar {#recaps}

En sammanfattning är en samlad översikt över modereringsåtgärder, som publiceras automatiskt i en kanal med den frekvens du har valt.

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Moderering**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Transparens**”.
4. Klicka på ”**Konfigurera**” bredvid ”**Periodiska sammanfattningar**”.
5. Klicka på ”**Lägg till**” bredvid en ledig plats.
6. Skärmen för den nya sammanfattningen öppnas: ställ in dess **frekvens**, **kanalen** den publiceras i och eventuellt en roll att **nämna**, och klicka sedan på ”**Aktivera**” till höger om rubriken.

För att gå tillbaka till en sammanfattning senare klickar du på ”**Ändra**” bredvid den i listan.

<Settings start="recaps" />

En ny sammanfattning skapas avaktiverad, veckovis, publicerad vid ungefär 08:00, i den offentliga modloggens kanal. Frekvenserna som finns är: **Varje vecka** (standard), **Varannan vecka**, **Varje månad**, **Varje kvartal** och **Varje år**. Två sammanfattningar med samma frekvens kan inte publiceras i samma kanal.

Från en sammanfattnings skärm kan du också:

- ”**Byt namn**” på sammanfattningen (lämna fältet tomt för att använda frekvensens namn);
- ställa in dess publiceringstid under ”**Tid**” (se nedan);
- klicka på ”**Källa för /transparency**” för att göra den till källa för [kommandot `/transparency`](#command);
- ”**Radera**” den.

Sammanfattningen innehåller:
- det **totala antalet modereringsåtgärder** under perioden;
- uppdelningen per typ av sanktion (bans, softbans, kickar, timeouts, mutes, jails, varningar och andra åtgärder);
- antalet **bedrägerier som blockerats av [ScamLens](./scam-images.md)**;
- fördelningen mellan **automatiska** åtgärder och åtgärder **från teamet**.

**Gränser:** 1 sammanfattning i den gratis versionen, 5 sammanfattningar med [Premium](/sv/premium) (till exempel en veckosammanfattning för teamet och en offentlig månadssammanfattning).

### Publiceringstid {#recap-schedule}

1. På en sammanfattnings skärm klickar du på ”**Tid**”.
2. I fönstret väljer du ”**Publiceringstid**” (lokal tid, från `00:00` till `23:00`).

<SettingsModal name="recapSchedule" />

| Version | Tidpunkt för publicering |
|---|---|
| Gratis | Inom ett fönster på 12 timmar från den valda tiden |
| [Premium](/sv/premium) | Vid ungefär den valda tiden, inom en timme |

Den valda tiden följer **serverns tidszon**, som visas under raden ”**Tid**”. Den ställs in en enda gång för hela servern, under fliken ”**Allmänt**”:

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Allmänt**”.
3. Klicka på ”**Ändra**” bredvid ”**Tidszon**”.
4. Välj din förskjutning i ”**Tidszon (UTC)**”, eller ange en ”**Egen tidszon (valfritt)**” som `Europe/Paris`, som går före och hanterar sommartid automatiskt.

<SettingsModal name="timezone" />

## 📢 Offentlig modlogg {#modlog}

Den offentliga modloggen publicerar **varje modereringsåtgärd** i en kanal som dina medlemmar kan se, med bara den information du väljer att visa.

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Moderering**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Transparens**”.
4. Klicka på ”**Konfigurera**” bredvid ”**Offentlig modlogg**”.
5. Välj en kanal, eller klicka på ”**Skapa en åt mig**” (RaidProtect skapar kanalen `offentlig-modlogg`, skrivskyddad för @everyone).
6. Under ”**Visad information**” väljer du: ”**Orsak**”, ”**Moderator**”, ”**Varaktighet**”, ”**Sanktionerad medlem**” (som standard: Orsak och Varaktighet).
7. Under ”**Publicerade sanktioner**” väljer du: ”**Manuella (teamet)**” och/eller ”**Automatiska (RaidProtect)**” (som standard: båda).
8. Klicka på ”**Aktivera**” till höger om skärmens rubrik.

<Settings start="modlog" />

När åtgärden är automatisk och visningen av moderatorn är på anger modloggen ”RaidProtect” i stället för moderatorns namn.

Modloggens meddelanden aviserar ingen: varken den sanktionerade medlemmen eller moderatorn får något omnämnande.

## 📜 Kommandot `/transparency` {#command}

Använd kommandot: ```/transparency```

Det låter vilken medlem som helst läsa den **senaste transparensrapporten** för den avslutade perioden (efemärt svar, bara synligt för medlemmen).

- Kommandot måste aktiveras med reglaget ”**Kommandot /transparency**” på skärmen Transparens.
- Om du har flera sammanfattningar pekar knappen ”**Källa för /transparency**” på en sammanfattning ut den som den källa kommandot använder. Den sammanfattningen är markerad med en ⭐ i listan.

## Vanliga frågor {#faq}

### Hur många sammanfattningar kan jag schemalägga?

Bara en i den gratis versionen, upp till fem med [Premium](/sv/premium).

### Vilken tid publiceras sammanfattningen?

Vid den tid du väljer, i den tidszon för servern som är inställd under fliken ”**Allmänt**” i `/settings`. I den gratis versionen sker publiceringen inom ett fönster på 12 timmar från den tiden, med Premium inom en timme.

### Ser mina medlemmar vem som har sanktionerat dem?

Bara om du kryssar i ”**Moderator**” bland den visade informationen i den offentliga modloggen. För en automatisk åtgärd anger modloggen då RaidProtect.
