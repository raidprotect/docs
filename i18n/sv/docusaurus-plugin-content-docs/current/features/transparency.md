---
title: "Transparens i moderering på Discord"
heading: "Transparens: visa din moderering för dina medlemmar"
sidebar_label: Transparens
description: "Visa dina medlemmar hur din Discord-server modereras: regelbundna sammanfattningar, sanktioner publicerade i en kanal och kommandot /transparency."
keywords: ["offentliga straff", "annonsera bans", "visa sanktioner", "offentlig modlogg", "transparens"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

På en Discord-server ser medlemmarna inte vad ditt modereringsteam gör. RaidProtects **Transparens** visar dem det, utan att du behöver skriva några rapporter.

<TransparencyMockup />

<InBrief>

- <BotIcon name="Search" />**Vad den gör:** visar dina medlemmar hur många sanktioner som ges, vilka, och av vem om du vill.
- <BotIcon name="Settings" />**Var du ställer in den:** <SettingsPath to={['Moderering', 'Transparens']} />

</InBrief>

## <BotIcon name="Info" />Hur fungerar Transparens? {#working}

Den har tre delar som du kan kombinera:

| Del | Vad dina medlemmar ser |
|---|---|
| [Periodiska sammanfattningar](#recaps) | En sammanfattning i siffror av moderingen, publicerad med jämna mellanrum i en kanal. |
| [Offentlig modlogg](#modlog) | Varje modereringsåtgärd, en i taget, i en kanal. |
| [Kommandot `/transparency`](#command) | Den senaste rapporten, visad på begäran. |

## <BotIcon name="Settings" />Ställ in Transparens {#config}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Moderering**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Transparens**”.

Skärmen ger dig tillgång till ”**Periodiska sammanfattningar**”, ”**Offentlig modlogg**” och reglaget för ”**Kommandot /transparency**”.

<Settings start="transparency" />

## <BotIcon name="Calendar" />Periodiska sammanfattningar {#recaps}

En sammanfattning visar modereringsåtgärderna i siffror och publiceras automatiskt i en kanal med den frekvens du väljer. Den innehåller:

- det **totala antalet modereringsåtgärder** under perioden,
- fördelningen per typ av sanktion (bannlysningar, softbans, utkastningar, timeouts, mutes, fängslanden, varningar och andra åtgärder),
- antalet **bluffar som blockerats av [ScamLens](./scam-images.md)**,
- fördelningen mellan **automatiska** åtgärder och åtgärder **från teamet**.

### Skapa en sammanfattning {#create-recap}

<SettingsPath to={['Moderering', 'Transparens', 'Periodiska sammanfattningar']} />

1. Klicka på ”**Lägg till**” bredvid en ledig plats.
2. Skärmen för den nya sammanfattningen öppnas: ställ in dess **frekvens** och **kanal** för publicering, eventuellt en roll att **omnämna**, och klicka sedan på ”**Aktivera**” till höger om rubriken.

För att gå tillbaka till en sammanfattning senare klickar du på ”**Ändra**” bredvid den i listan.

<Settings start="recaps" />

En ny sammanfattning skapas avaktiverad. Som standard är den veckovis och publiceras vid ungefär 08:00 i kanalen för den offentliga modloggen.

Tillgängliga frekvenser är: **Varje vecka**, **Varannan vecka**, **Varje månad**, **Varje kvartal** och **Varje år**. Två sammanfattningar med samma frekvens kan inte publiceras i samma kanal.

Från en sammanfattnings skärm kan du också:

- ”**Byt namn**” på sammanfattningen (lämna fältet tomt för att använda frekvensens namn);
- ställa in dess publiceringstid under ”**Tid**” (se nedan);
- klicka på ”**Källa för /transparency**” för att göra den till källa för [kommandot `/transparency`](#command);
- ”**Radera**” den.

Du har rätt till **1 sammanfattning**, eller **5** med <PremiumTag /> (till exempel en veckosammanfattning för teamet och en offentlig månadssammanfattning).

### Publiceringstid {#recap-schedule}

1. På en sammanfattnings skärm klickar du på ”**Tid**”.
2. I fönstret väljer du ”**Publiceringstid**” (lokal tid, från `00:00` till `23:00`).

<SettingsModal name="recapSchedule" />

| Version | Tidpunkt för publicering |
|---|---|
| Gratis | Inom ett fönster på 12 timmar från den valda tiden |
| <PremiumTag /> | Vid den valda tiden, inom en timme |

Den valda tiden följer **serverns tidszon**, som visas under raden ”**Tid**”. Den ställs in en enda gång för hela servern:

<SettingsPath to={['Allmänt', 'Tidszon']} />

Klicka på ”**Ändra**” och välj sedan din förskjutning under ”**Tidszon (UTC)**”, eller ange en ”**Egen tidszon**” som `Europe/Paris`, som har företräde och hanterar sommartid automatiskt.

<SettingsModal name="timezone" />

## <BotIcon name="Logs" />Offentlig modlogg {#modlog}

Den offentliga modloggen publicerar **varje modereringsåtgärd** i en kanal som dina medlemmar kan se, med bara den information du väljer att visa.

<SettingsPath to={['Moderering', 'Transparens', 'Offentlig modlogg']} />

1. Välj en kanal, eller klicka på ”**Skapa en åt mig**” (RaidProtect skapar kanalen `public-modlog`, skrivskyddad för `@everyone`).
2. Under ”**Visad information**” väljer du: ”**Orsak**”, ”**Moderator**”, ”**Varaktighet**”, ”**Sanktionerad medlem**” (som standard: Orsak och Varaktighet).
3. Under ”**Publicerade sanktioner**” väljer du: ”**Manuella (teamet)**” och/eller ”**Automatiska (RaidProtect)**” (som standard: båda).
4. Klicka på ”**Aktivera**” till höger om skärmens rubrik.

<Settings start="modlog" />

När åtgärden är automatisk och visning av moderator är aktiverad anger modloggen ”RaidProtect” i stället för moderatorns namn.

Modloggens meddelanden aviserar ingen: varken den sanktionerade medlemmen eller moderatorn får något omnämnande.

## <BotIcon name="Search" />Kommandot `/transparency` {#command}

<Command name="/transparency" />

Alla medlemmar kan använda det för att se den **senaste transparensrapporten**, den för den senaste avslutade perioden. Bara medlemmen själv ser svaret.

- Kommandot måste aktiveras med reglaget ”**Kommandot /transparency**” på skärmen Transparens.
- Om du har flera sammanfattningar pekar knappen ”**Källa för /transparency**” på en sammanfattning ut den som den källa kommandot använder. Den sammanfattningen är markerad med en ⭐ i listan.

## Vanliga frågor {#faq}

### Hur visar jag sanktioner för mina medlemmar på Discord?

Aktivera den [offentliga modloggen](#modlog): RaidProtect publicerar varje modereringsåtgärd i den kanal du väljer, med den information du kryssar i. Vill du bara visa siffror kan du i stället schemalägga en [periodisk sammanfattning](#recaps).

### Är Transparens gratis?

Ja. Den gratis versionen innehåller 1 sammanfattning, publicerad inom ett fönster på 12 timmar. Med [Premium](/premium) kan du schemalägga 5, publicerade inom en timme.

### Får den sanktionerade medlemmen en avisering från den offentliga modloggen?

Nej. Modloggens meddelanden omnämner varken den sanktionerade medlemmen eller moderatorn.

### Hur många sammanfattningar kan jag schemalägga?

Bara en i den gratis versionen, upp till fem med [Premium](/premium).

### Vilken tid publiceras sammanfattningen?

Vid den tid du väljer, i den tidszon för servern som är inställd under fliken ”**Allmänt**” i `/settings`. I den gratis versionen sker publiceringen inom ett fönster på 12 timmar från den tiden, med Premium inom en timme.

### Ser mina medlemmar vem som har sanktionerat dem?

Bara om du kryssar i ”**Moderator**” bland den visade informationen i den offentliga modloggen. För en automatisk åtgärd anger modloggen då RaidProtect.
