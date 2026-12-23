---
title: Installation
description: "Installera och konfigurera RaidProtect på din Discord-server på några minuter, med guiden /setup och sedan kontrollpanelen /settings."
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Konfigurera RaidProtect på en Discord-server","description":"Installera och konfigurera skyddsboten RaidProtect med kommandona /setup och /settings.","step":[{"@type":"HowToStep","position":1,"name":"Starta /setup","text":"Skriv /setup i en kanal där boten är aktiv för att öppna installationsguiden."},{"@type":"HowToStep","position":2,"name":"Välj moduler","text":"Välj vilka funktioner som ska installeras i menyn ”Välj moduler att installera” och klicka sedan på ”Aktivera”."},{"@type":"HowToStep","position":3,"name":"Bekräfta sammanfattningen","text":"Boten visar en sammanfattning av vad den kommer att skapa och aktivera. Klicka på ”Aktivera” igen för att genomföra det."},{"@type":"HowToStep","position":4,"name":"Justera med /settings","text":"Använd /settings när som helst: kontrollpanelen samlar inställningarna i fem flikar, Allmänt, Ankomster, Skydd, Moderering och Verktyg."}]}).replace(/</g, '\\u003c')}</script>
</Head>

RaidProtect konfigureras med två kommandon: [`/setup`](#install), en guide som installerar de viktigaste skydden på en gång, och [`/settings`](#settings), kontrollpanelen där du justerar allt annat när som helst. Den här guiden visar hur du använder dem.

## Så kommer du igång {#etapes}

För en server som börjar från noll rekommenderar vi den här ordningen:

1. **Starta [`/setup`](#install)** och välj vilka moduler som ska installeras. RaidProtect skapar loggkanalen och de kanaler och roller som behövs, och genomför ändringarna efter en sammanfattning.
2. **Öppna fliken ”Ankomster” i [`/settings`](#settings)**: ställ in [captcha](./features/captcha.md), [Auto RaidMode](./features/raid-mode.md) och [mottagandet av nya medlemmar](./features/onboarding.md).
3. **Öppna fliken ”Moderering”**: kontrollera loggkanalen och [sanktionerna](./features/sanctions.mdx) (rollerna för jail och mute).
4. **Ställ in [antispam](./features/anti-spam.mdx)** under fliken ”Skydd”: en förinställning räcker för att komma igång.

:::info Discord Community
Discords [Community-läge](./guides/community.md) krävs bara för vissa inställningar, till exempel blockeringen av inbjudningar i Auto RaidMode och [stängda DM](./features/dm-lock.mdx). Captcha fungerar utan det.
:::

## Guidad installation {#install}

Kommandot `/setup` är förbehållet administratörer. Det installerar de moduler du väljer på en gång, med beprövade standardvärden som du sedan justerar i `/settings`.

### 🔧 Välj moduler {#recommended}

1. Kör kommandot `/setup`.
2. Välj de funktioner du vill ha i menyn ”**Välj moduler att installera**”: Meddelandekommandon, Auto RaidMode, Captcha, Lägsta kontoålder, Antispam, Anmälningar, Tagg-roll, Stängda DM och HoneyPot. Moduler som redan är aktiva är förkryssade.
3. Klicka på ”**Aktivera**”.
4. Boten sammanfattar vad den kommer att skapa eller återanvända. Klicka på ”**Aktivera**” igen för att genomföra det, eller på ”**Tillbaka**” för att ändra urvalet.

<Settings start="setup" />

När du bekräftar gör RaidProtect följande:

- skapar kanalen `#raidprotect-logs` om den inte finns, synlig för administratörer och för den som lade till boten;
- tar bort farliga behörigheter från `@everyone` (Administratör, Banna medlemmar, Kicka medlemmar, Hantera server, Hantera kanaler, Hantera roller, Hantera meddelanden, Hantera webhooks, Hantera trådar, Nämn @everyone, Tidsgränsa medlemmar);
- aktiverar varje vald modul med sina standardvärden: prefixet `?`, Auto RaidMode vid 10 medlemmar på 10 sekunder, captcha med kanalen `#verifiering` och rollen `@Overifierad`, lägsta kontoålder på 6 timmar, antispam och anmälningar aktiverade, rollen `@Tagg`, stängda DM och fällkanalen i [HoneyPot](./features/honeypot.md).

:::tip Inaktivera en modul
Att avmarkera en modul i `/setup` inaktiverar den inte. Om du vill stänga av en funktion går du via [`/settings`](#settings).
:::

[Automatiska roller och välkomstmeddelandet](./features/onboarding.md) ingår inte i guiden: ställ in dem under fliken ”**Ankomster**” i `/settings`.

### 🧭 Den nya installationsguiden {#wizard}

En ny `/setup`-guide ersätter modullistan med ett guidat flöde:

- **Avsnitt för avsnitt**: Allmänt (med serverns språk), Ankomster, Skydd och Moderering, ett steg i taget. En **kompakt vy** samlar allt på en enda skärm, ett klick bort.
- **Förslag som passar din server**: beroende på serverns storlek, om den är offentlig, har Community eller har en tagg, förkryssar guiden de skydd som rekommenderas och förklarar varför.
- **Fler moduler**: [välkomstmeddelandet](./features/onboarding.md#welcome-message) (med sin kanal), filtret [Andra servrar](./features/automod.md#servers), som tar bort inbjudningar till andra servrar, och [förebyggande slowmode](./features/slowmode.md) ([Premium](/sv/premium)) i den kanal du väljer. [DISCON](./features/discon.md) förklaras där: det är alltid aktivt, utan att något behöver installeras.
- **En kontroll innan du börjar**: den visar vilka behörigheter RaidProtect saknar och vilka roller som ligger över dess egen, med en knapp ”**Kontrollera igen**”.
- **En sammanfattning** av vad som skapas, ändras eller ställs in. Inget genomförs förrän du klickar på ”**Installera**”.
- **En redan konfigurerad server kontrolleras, den görs inte om**: den captcha-panel som finns och de stängda DM som redan är aktiva behålls.
- **Och sedan**: en förhandsvisning av [säkerhetsgranskningen](./features/audit.md) avslutar installationen, med genvägar för att testa captchan, anpassa välkomstmeddelandet eller öppna alla inställningar. Ett steg som misslyckats återupptas genom att du kör `/setup` igen.

## Ändra konfigurationen {#settings}

Kommandot `/settings` öppnar RaidProtects kontrollpanel. Det är förbehållet administratörer och visas som ett tillfälligt privat meddelande som bara du ser.

### 🔍 Kontrollpanelen {#menu}

Inställningarna är ordnade i fem flikar:

- **Allmänt**: [språk](./language.md), [meddelandekommandon](./guides/prefix.md), [behörigheter](./guides/prefix.md#permissions), serverns tidszon och [rollhierarki](#hierarchy).
- **Ankomster**: [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [lägsta kontoålder](./features/onboarding.md#minage), [automatiska roller](./features/onboarding.md#autorole) och [välkomstmeddelande](./features/onboarding.md#welcome-message).
- **Skydd**: [DISCON](./features/discon.md), [antispam](./features/anti-spam.mdx), [AutoMod](./features/automod.md) ([bildfilter](./features/scam-images.md), [länkar](./features/automod.md#links), [andra servrar](./features/automod.md#servers) och [filändelser](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [förebyggande slowmode](./features/slowmode.md), [Authentication Manager](./features/authentication-manager.mdx) och [stängda DM](./features/dm-lock.mdx).
- **Moderering**: [sanktioner](./features/sanctions.mdx), [dubbelkonton](./features/alt-accounts.md)\*, loggar, [anmälningar](./features/reports.md) och [transparens](./features/transparency.md).
- **Verktyg**: [tagg-roll](./features/tag-role.md), [kanallåsning](./features/channel-lock.md), [tjänstgöringsroll](./features/moderation.mdx#onduty) och cachelagring av meddelanden.

\* Ingår i Identity Update, som är under testning och redan tillgänglig i beta.

Varje rad visar inställningens nuvarande värde och en knapp: ”**Konfigurera**” öppnar en egen skärm, ”**Ändra**” öppnar ett inmatningsfönster. Alla ändringar gäller direkt.

`/settings` öppnas även om RaidProtect saknar behörigheterna **Hantera kanaler** eller **Hantera roller**. Varje åtgärd som behöver dem (”**Skapa en åt mig**”, att aktivera captchan eller välja dess kanal, kanalen för HoneyPot, jail och anmälningar) nekas då, och de saknade behörigheterna nämns. På captcha-skärmen är kanalväljaren och knapparna ”**Skapa**” och ”**Aktivera**” nedtonade tills RaidProtect har **Kicka medlemmar** och **Hantera roller**.

Efter en uppdatering visar ett märke **Nytt** i två veckor de inställningar som just har tillkommit, och deras flik så länge du inte har öppnat den.

Utforska kontrollpanelen nedan, knapparna går att klicka på:

<Settings start="home:arrivals" />

:::info Premium-funktioner
Skärmar som är förbehållna [Premium](/sv/premium) går fortfarande att titta på.
:::

### 🕒 Tidszon {#timezone}

Tidszonen används för allt som RaidProtect publicerar på en fast tid, till exempel [transparenssammanfattningarna](./features/transparency.md#recaps).

1. Kör kommandot `/settings`.
2. Klicka på ”**Ändra**” bredvid ”**Tidszon**” under fliken ”**Allmänt**”.
3. Välj din UTC-förskjutning, eller ange ett tidszons-ID som `Europe/Paris` så att sommartid hanteras automatiskt.

Utan inställning går servern på UTC.

### 🪜 Rollhierarki {#hierarchy}

Discord låter en bot bara hantera roller som ligger under dess högsta roll. En roll som ligger över RaidProtect kan den varken ge, ta bort eller använda för att sanktionera en medlem som har den. Skärmen ”**Hierarki**” ger en överblick:

1. Kör kommandot `/settings`.
2. Klicka på ”**Kontrollera**” bredvid ”**Hierarki**” under fliken ”**Allmänt**”.

<Settings start="hierarchy" />

Skärmen visar placeringen för RaidProtects högsta roll, och sedan:

- **Inställningar som inte kan fungera**: de roller över RaidProtect som den ändå måste ge eller ta bort, till exempel jail-rollen eller en automatisk roll, med den inställning som använder dem.
- **Roller över RaidProtect**: var och en med sitt antal medlemmar. RaidProtect kan inte sanktionera dessa medlemmar.
- **Roller som hanteras av en integration**: roller från en bot, från boostar eller från en prenumeration. Ingen ger dem för hand. Ligger de över RaidProtect hindrar de bara den från att sanktionera medlemmarna som har dem.

För att rätta till det öppnar du Serverinställningar > Roller, drar RaidProtects roll över de roller den ska hantera och klickar sedan på ”**Kontrollera igen**”. ”**Så flyttar du upp RaidProtect**” påminner om stegen.

:::info
Du kan bara flytta en roll till under din egen högsta roll, om du inte är serverns ägare.
:::

### 🔄 Återställ en inställning {#reset}

1. Gå till den inställning du vill ändra.
2. Klicka på ”**Återställ**”.

Återställningen gäller direkt, utan bekräftelse. Bara destruktiva åtgärder, som att ta bort captchan, ber dig bekräfta.

### 🎨 Anpassa boten <span className="badge-premium">Premium</span> {#customize}

Knappen ”**Anpassa**” längst ned i kontrollpanelen ändrar hur RaidProtect ser ut på din server: smeknamn, avatar, banner, typsnitt, effekt och färger på smeknamnet.

<Settings start="customize" />

Bilderna kan vara PNG, JPEG, GIF eller WebP, upp till 10 MB. Om Premium upphör återgår avataren, bannern och smeknamnets stil till RaidProtects egna. Smeknamnet behålls.

## Vilken konfiguration passar din server? {#quelle-config}

Guiden `/setup` täcker redan det viktigaste. Om du börjar från noll, eller förbereder din installation med en AI, hitta det som motsvarar din server: varje behov pekar på den funktion som svarar mot det.

- **[Raider](/sv/learn/discord-raid), vågor av konton som dyker upp på en gång**: [Auto RaidMode](./features/raid-mode.md) blockerar eller filtrerar ankomsterna medan attacken pågår, och med [DISCON](./features/discon.md) kan du skärpa hela servern med ett klick.
- **[Spam](/sv/learn/spam-discord), reklam, bedrägerilänkar**: [antispam](./features/anti-spam.mdx) sanktionerar automatiskt, och [HoneyPot](./features/honeypot.md) fångar spamkonton i en fälla.
- **[Botar](/sv/learn/self-bot) som ansluter i stora mängder**: [captcha](./features/captcha.md) får varje nykomling att bevisa att hen är människa, och [lägsta kontoålder](./features/onboarding.md#minage) håller ute konton som skapades dagen innan.
- **Bedrägerier i bildform** (falska giveaways, nätfiske): [bildfiltret](./features/scam-images.md) upptäcker och tar bort dem.
- **Risk för [nuke](/sv/learn/discord-nuke) eller kapade personalkonton**: tillämpa [minsta möjliga behörighet](/sv/learn/least-privilege) och [Authentication Manager](./features/authentication-manager.mdx).
- **En community som kan hjälpa dig att moderera**: aktivera [anmälningar](./features/reports.md).

Justera sedan [sanktionerna](./features/sanctions.mdx) (kick, timeout, ban, jail) efter din server.

:::info Problem med konfigurationen?
Om du stöter på ett problem kan du läsa avsnittet [Felsökning](./guides/malfunctions.md) eller gå med i vår [supportserver](https://raidprotect.bot/discord) för att få hjälp.
:::
