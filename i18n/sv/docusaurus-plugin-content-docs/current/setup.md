---
title: "Installera RaidProtect på din Discord-server"
sidebar_label: Installation
description: "Installera RaidProtect på din Discord-server på några minuter: guiden /setup aktiverar de rekommenderade skydden och /settings sköter resten."
keywords: ["installera", "bjuda in botten", "lägga till botten", "konfigurera", "ställa in", "kom igång"]
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Installera RaidProtect på en Discord-server","description":"Installera och konfigurera skyddsboten RaidProtect med kommandona /setup och /settings.","step":[{"@type":"HowToStep","position":1,"name":"Starta /setup","text":"Skriv /setup i en kanal där boten är aktiv för att öppna installationsguiden."},{"@type":"HowToStep","position":2,"name":"Välj skydd","text":"Gå igenom avsnitten Allmänt, Ankomster, Skydd och Moderering. De skydd som rekommenderas för din server är redan förkryssade: justera dem."},{"@type":"HowToStep","position":3,"name":"Godkänn sammanfattningen","text":"Boten visar en sammanfattning av vad den kommer att skapa, ändra och ställa in. Klicka på ”Installera” för att tillämpa den."},{"@type":"HowToStep","position":4,"name":"Justera med /settings","text":"Använd /settings när du vill: kontrollpanelen samlar inställningarna i fem flikar, Allmänt, Ankomster, Skydd, Moderering och Verktyg."}]}).replace(/</g, '\\u003c')}</script>
</Head>

Har du precis lagt till RaidProtect på din Discord-server? Två kommandon räcker för att konfigurera den: [`/setup`](#install) installerar de rekommenderade skydden på en gång, och med [`/settings`](#settings) kan du sedan justera allt när du vill. Finns boten inte på din server än? [Bjud in den](https://raidprotect.bot/invite) först.

## <BotIcon name="Info" />Var ska jag börja {#etapes}

För en server som börjar från noll, följ den här ordningen:

1. **Kontrollera botens placering.** RaidProtect behöver behörigheten **Administratör** och en roll på samma nivå som administratörerna: den kan inte sanktionera medlemmar som är [placerade över den](#hierarchy).
2. **Starta [`/setup`](#install)** och välj vilka skydd som ska installeras. RaidProtect skapar loggkanalen samt de kanaler och roller som behövs, efter att ha visat dig en sammanfattning.
3. **Ställ in ankomsterna** i fliken ”**Ankomster**” i [`/settings`](#settings): [captcha](./features/captcha.md), [Auto RaidMode](./features/raid-mode.md) och [välkomst av nya medlemmar](./features/onboarding.md).
4. **Ställ in sanktionerna** i fliken ”**Moderering**”: [jail- och mute-rollerna](./features/sanctions.mdx). RaidProtects [loggkanal](./features/moderation.mdx#logs) kontrollerar du i fliken ”**Verktyg**”.
5. **Ställ in [antispam](./features/anti-spam.mdx)** i fliken ”**Skydd**”: en förinställning räcker för att komma igång.

:::info Discord Community
Bara några få inställningar kräver Discords [Community-läge](./guides/community.md), som blockeringen av inbjudningar i Auto RaidMode och [stängda DM](./features/dm-lock.mdx). Captcha fungerar utan.
:::

## <BotIcon name="Succeed" />Installera skydden med /setup {#install}

<Command name="/setup" />

Guiden leder dig avsnitt för avsnitt. Ingenting skapas eller ändras före den slutliga sammanfattningen, utom språket, som gäller så fort du väljer det.

### Följ guiden {#recommended}

<Settings start="setup:0" />

1. <Anchor id="wizard" />Kör kommandot `/setup`. Om RaidProtect saknar behörigheter, eller om roller ligger över dess egen, säger guiden till. När knappen ”**Kontrollera igen**” visas, åtgärda problemet och klicka på den.
2. Gå igenom avsnitten **Allmänt**, **Ankomster**, **Skydd** och **Moderering** med ”**Nästa**”. Kryssa i de skydd du vill ha i varje avsnitt. Klicka på ”**Kompakt vy**” för att se allt på en skärm.
3. Klicka på ”**Fortsätt**” för att visa sammanfattningen av vad som skapas, ändras eller ställs in.
4. Klicka på ”**Installera**” för att tillämpa den.

Guiden kryssar redan i de skydd som rekommenderas för din server, utifrån dess storlek och om den är publik, har Community-läge eller en tagg, och berättar varför. Så här ser det ut i varje avsnitt, med startinställning:

| Avsnitt | Skydd | Startinställning |
|---|---|---|
| **Allmänt** | Serverns [språk](./language.md) | Samma som din Discord-server |
| | [Meddelandekommandon](./guides/prefix.md) | Prefixet `?` |
| **Ankomster** | [Auto RaidMode](./features/raid-mode.md) | 10 medlemmar på 10 sekunder |
| | [Captcha](./features/captcha.md) | Kanalen `#verifiering` och rollen `@Overifierad` |
| | [Lägsta kontoålder](./features/onboarding.md#minage) | 6 timmar |
| | [Välkomstmeddelande](./features/onboarding.md#welcome-message) | I kanalen du väljer |
| **Skydd** | [Antispam](./features/anti-spam.mdx) | Aktiverat |
| | [Andra servrar](./features/automod.md#servers) | Tar bort inbjudningar till andra servrar |
| | [HoneyPot](./features/honeypot.md) | En fällkanal |
| | [Förebyggande slowmode](./features/slowmode.md) <PremiumTag /> | I kanalen du väljer |
| | [Stängda DM](./features/dm-lock.mdx) | Aktiverade |
| **Moderering** | [Anmälningar](./features/reports.md) | Aktiverade |
| | [Tagg-roll](./features/tag-role.md) | Rollen `@Tagg` |

[DISCON](./features/discon.md) förklaras också i guiden: det är alltid aktivt och inget behöver installeras. De [automatiska rollerna](./features/onboarding.md#autorole) finns däremot inte med där: ställ in dem i fliken ”**Ankomster**” i `/settings`.

### Vad RaidProtect ändrar på din server {#changes}

Utöver de valda skydden gör installationen följande:

- **skapar kanalen `#raidprotect-logs`** om den inte finns, synlig för administratörer och för den som lade till boten;
- **tar bort farliga behörigheter från `@everyone`**: Administratör, Banna medlemmar, Kicka medlemmar, Hantera server, kanaler, roller, meddelanden, webhooks och trådar, Nämn `@everyone`, Tidsgränsa medlemmar.

Till sist visar en förhandsvisning av [säkerhetsgranskningen](./features/audit.md) vad som fortfarande kan förbättras. Genvägar låter dig testa captcha, anpassa välkomstmeddelandet eller öppna alla inställningar.

### Kör /setup igen senare {#rerun}

Du kan köra `/setup` igen på en server som redan är konfigurerad, eller för att återuppta ett steg som misslyckades. De aktiva skydden är redan förkryssade och görs inte om: captcha-panelen som finns och de stängda DM som redan är aktiva behålls.

:::warning Inaktivera ett skydd
Att avmarkera ett skydd i `/setup` inaktiverar det inte. Använd [`/settings`](#settings) för att stänga av det.
:::

## <BotIcon name="Settings" />Ändra konfigurationen med /settings {#settings}

<Command name="/settings" />

Kommandot öppnar RaidProtects kontrollpanel, i ett tillfälligt meddelande som bara du ser.

### Kontrollpanelen {#menu}

Utforska den nedan, knapparna går att klicka på:

<Settings start="home:arrivals" />

Varje rad visar inställningens nuvarande värde och en knapp: ”**Konfigurera**” öppnar en egen skärm, ”**Ändra**” öppnar ett inmatningsfönster. Alla ändringar gäller direkt.

| Flik | Vad du ställer in där |
|---|---|
| **Allmänt** | [Språk](./language.md), [meddelandekommandon](./guides/prefix.md), [behörigheter](./guides/prefix.md#permissions), serverns [tidszon](#timezone) och [rollhierarki](#hierarchy) |
| **Ankomster** | [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [lägsta kontoålder](./features/onboarding.md#minage), [automatiska roller](./features/onboarding.md#autorole) och [välkomstmeddelande](./features/onboarding.md#welcome-message) |
| **Skydd** | [DISCON](./features/discon.md), [antispam](./features/anti-spam.mdx), [AutoMod](./features/automod.md) ([bildfilter](./features/scam-images.md), [länkar](./features/automod.md#links), [andra servrar](./features/automod.md#servers) och [filändelser](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [förebyggande slowmode](./features/slowmode.md), [Authentication Manager](./features/authentication-manager.mdx) och [stängda DM](./features/dm-lock.mdx) |
| **Moderering** | [Sanktioner](./features/sanctions.mdx), [modereringspolicyer](./features/sanctions.mdx#escalation), [dubbelkonton](./features/alt-accounts.md) (Identity Update, experiment förbehållet Premium-servrar), [serverloggar](./features/logs.md), [anmälningar](./features/reports.md) och [transparens](./features/transparency.md) |
| **Verktyg** | [Säkerhetskopior](./features/backup.md), [tagg-roll](./features/tag-role.md), [kanallås](./features/channel-lock.md), [roll i tjänst](./features/moderation.mdx#onduty), [RaidProtect-loggar](./features/moderation.mdx#logs) och cachelagring av meddelanden |

Skärmar som är förbehållna [Premium](/premium) går fortfarande att titta på. Efter en uppdatering markerar ett märke **Nytt** under två veckor de inställningar som nyss tillkommit, samt deras flik tills du har öppnat den.

<details>
<summary>En knapp är grå eller en åtgärd nekas</summary>

`/settings` öppnas även om RaidProtect saknar behörigheterna **Hantera kanaler** eller **Hantera roller**. Varje åtgärd som kräver dem (”**Skapa en åt mig**”, aktivera captcha eller välja dess kanal, kanalen för HoneyPot, jail eller anmälningar) nekas då med namnen på de behörigheter som saknas.

På captcha-skärmen är kanalväljaren och knapparna ”**Skapa**” och ”**Aktivera**” gråa tills RaidProtect har **Kicka medlemmar** och **Hantera roller**.

</details>

### Rollhierarki {#hierarchy}

Discord låter en bot bara hantera roller som ligger under dess högsta roll. Om en roll ligger över RaidProtect kan boten varken ge eller ta bort den, och inte heller sanktionera en medlem som har den. Skärmen ”**Hierarki**” visar vilka roller det gäller:

<SettingsPath to={['Allmänt', 'Hierarki']} />

Klicka på ”**Kontrollera**”.

<Settings start="hierarchy" />

Skärmen visar placeringen för RaidProtects högsta roll, och sedan:

- **Inställningar som inte kan fungera**: de roller över RaidProtect som den ändå måste ge eller ta bort, till exempel jail-rollen eller en automatisk roll, med den inställning som använder dem.
- **Roller över RaidProtect**: var och en med sitt antal medlemmar. RaidProtect kan inte sanktionera dessa medlemmar.
- **Roller som hanteras av en integration**: de som tillhör en bot, boostar eller en prenumeration. Ingen ger dem manuellt; om de ligger över RaidProtect hindrar de bara den från att sanktionera medlemmarna som har dem.

**För att åtgärda det**, öppna Serverinställningar > Roller och dra RaidProtects roll över de roller den ska hantera. Klicka sedan på ”**Kontrollera igen**”. ”**Så flyttar du upp RaidProtect**” påminner om dessa steg.

:::info
Du kan bara flytta en roll till under din egen högsta roll, om du inte är serverns ägare.
:::

### Tidszon {#timezone}

<SettingsPath to={['Allmänt', 'Tidszon']} />

Den används för allt som RaidProtect publicerar vid en fast tid, som [transparenssammanfattningarna](./features/transparency.md#recaps). Klicka på ”**Ändra**” och välj sedan din UTC-förskjutning, eller ange ett tidszons-ID som `Europe/Paris` så hanteras sommartid automatiskt. Utan inställning går servern på UTC.

### Återställ en inställning {#reset}

Öppna inställningen i `/settings` och klicka på ”**Återställ**”. Den återställs direkt, utan bekräftelse. Bara destruktiva åtgärder, som att ta bort captcha, ber dig bekräfta.

### Anpassa boten <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

Knappen ”**Anpassa**” längst ned i kontrollpanelen ändrar hur RaidProtect ser ut på din server: smeknamn, avatar, banner, typsnitt, effekt och färger på smeknamnet.

Bilderna ska vara PNG, JPEG, GIF eller WebP, upp till 10 MB. När Premium upphör återgår avatar, banner och smeknamnets stil till RaidProtects; smeknamnet behålls.

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />Vilken konfiguration passar din server? {#quelle-config}

Guiden `/setup` täcker redan det mesta. För att gå längre, eller för att förbereda installationen med en AI, utgå från det som oroar dig:

| Ditt problem | Vad du ska ställa in |
|---|---|
| [Raider](/learn/discord-raid): vågor av konton som dyker upp på en gång | [Auto RaidMode](./features/raid-mode.md) blockerar eller filtrerar ankomsterna medan attacken pågår. Med [DISCON](./features/discon.md) kan du skärpa hela servern med ett klick. |
| [Spam](/learn/spam-discord), reklam, bedrägerilänkar | [Antispam](./features/anti-spam.mdx) sanktionerar automatiskt. [HoneyPot](./features/honeypot.md) fångar spamkonton i en fälla. |
| [Botar](/learn/self-bot) som går med i massor | [Captcha](./features/captcha.md) får varje nykomling att bevisa att hen är människa. [Lägsta kontoålder](./features/onboarding.md#minage) stoppar konton som skapades dagen innan. |
| Bedrägerier i bildform (falska giveaways, nätfiske) | [Bildfiltret](./features/scam-images.md) upptäcker och tar bort dem. |
| Risk för [nuke](/learn/discord-nuke) eller kapade konton hos personalen | Tillämpa [minsta möjliga behörighet](/learn/least-privilege) och använd [Authentication Manager](./features/authentication-manager.mdx). |
| En community som kan hjälpa dig att moderera | Aktivera [anmälningar](./features/reports.md). |

Justera sedan [sanktionerna](./features/sanctions.mdx) (kick, timeout, ban, jail) efter din server.

Har du ett konfigurationsproblem? Läs om [felsökning](./guides/malfunctions.md) eller gå med i vår [supportserver](https://raidprotect.bot/discord).

## Vanliga frågor {#faq}

### Hur lägger jag till RaidProtect på en Discord-server?

[Bjud in RaidProtect](https://raidprotect.bot/invite) från vår officiella webbplats, ge den behörigheten Administratör och kör sedan `/setup`. Kopior av boten sprids under samma namn: använd ingen annan länk.

### Vem kan använda /setup och /settings?

Båda kommandona är förbehållna serverns administratörer.

### Varför behöver RaidProtect behörigheten Administratör?

Den gör att boten automatiskt kan moderera alla dina kanaler. Placera också dess roll på samma nivå som administratörernas: Discord låter den inte sanktionera en medlem vars roll ligger över dess egen.

### Hur inaktiverar jag en funktion i RaidProtect?

Öppna `/settings`, gå till funktionens flik och inaktivera den. Det räcker inte att köra `/setup` igen och avmarkera skyddet.
