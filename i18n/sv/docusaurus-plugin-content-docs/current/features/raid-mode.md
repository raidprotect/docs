---
title: "Antiraid för Discord: skydda din server"
heading: "Antiraid: blockera massankomster"
sidebar_label: Antiraid
description: "RaidProtects antiraid upptäcker vågor av nya konton på din Discord-server och stoppar dem automatiskt. Inställningar, kommandon och vanliga frågor."
keywords: ["attack", "raid", "massanslutningar", "botraid", "server attackerad", "raidskydd", "anti-raid"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

En [Discord-raid](/learn/discord-raid) är en våg av konton som går med på din server på några sekunder för att spamma den eller trakassera dina medlemmar. RaidProtects **antiraid** upptäcker vågen och stoppar den på egen hand, även när ingen moderator är online. Du väljer vad boten gör med de nyanlända: blockera inbjudningar, kicka dem eller skicka dem till [captchan](./captcha.md).

<RaidModeMockup />

<InBrief>

- <BotIcon name="AntiraidWhite" />**Vad den gör:** stoppar ett massinträde av konton och öppnar sedan servern igen när vågen har lagt sig.
- <BotIcon name="Time" />**Som standard:** den utlöses vid 10 inträden på 10 sekunder och varar i 5 minuter.
- <BotIcon name="Settings" />**Var du ställer in den:** <SettingsPath to={['Ankomster', 'Auto RaidMode']} />

</InBrief>

## <BotIcon name="AntiraidWhite" />Hur fungerar antiraid? {#raid-mode}

<Anchor id="working" />Under en raid kommer kontona snabbare än dina moderatorer hinner banna dem. RaidProtect tar därför inte ett konto i taget: den sätter servern i **raidläge**, som agerar på alla nyanlända på en gång.

1. **Den upptäcker vågen.** **Auto RaidMode** räknar inträdena under 10 sekunder. Över din tröskel aktiverar den raidläget.
2. **Den blockerar de nyanlända.** Som standard stänger Discord inbjudningarna. Du kan välja [en annan åtgärd](#action).
3. **Den hanterar vågen.** Konton som redan har kommit in kickas, eller skickas tillbaka bakom captchan om du har valt en captcha-åtgärd.
4. **Den öppnar servern igen.** Raidläget stängs av efter den [valda varaktigheten](#duration), högst 24 timmar.

Ett meddelande i din loggkanal meddelar varje aktivering och inaktivering. [Välkomstmeddelandet](./onboarding.md#welcome-message) pausas under tiden, så att välkomstkanalen inte översvämmas.

## <BotIcon name="Settings" />Ställ in den automatiska antiraiden {#config}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Ankomster**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Auto RaidMode**”.
4. Aktivera den med reglaget uppe till höger.

Alla inställningarna nedan finns på den här skärmen. RaidProtect behöver behörigheten **Hantera server**.

<Settings start="antiraid" />

### Antal inträden {#threshold}

<SettingsPath to={['Ankomster', 'Auto RaidMode', 'Antal medlemmar / 10 sekunder']} />

Välj 10, 15, 20 eller 30 medlemmar på 10 sekunder, eller ett ”**Eget värde**”. Mellan 10 och 20 passar de flesta servrar. Om många medlemmar ofta kommer samtidigt hos dig, höj talet: annars kan ett enkelt tillkännagivande eller ett partnerskap utlösa raidläget utan att det finns någon raid (ett falskt positivt).

### Varaktighet {#duration}

<SettingsPath to={['Ankomster', 'Auto RaidMode', 'Tid före avaktivering']} />

Välj 1, 2, 5 eller 10 minuter, eller ett ”**Eget värde**” från 10 sekunder till 24 timmar (till exempel `5m 30s`). Som standard varar raidläget i 5 minuter.

### Åtgärd under raiden {#action}

<SettingsPath to={['Ankomster', 'Auto RaidMode', 'Åtgärd under raiden']} />

| Åtgärd | Vad som händer med nya konton | Tillgänglighet |
|---|---|---|
| ”**Blockera inbjudningar**” (standard) | Discord stänger serverns inbjudningar, ingen kommer in. | Gratis, kräver Community |
| ”**Kicka nyanlända**” | Varje nyanländ kickas och får ett DM som uppmanar hen att komma tillbaka efter raiden. | <PremiumTag /> |
| ”**Skicka till captcha**” | De nyanlända måste klara captchan för att komma in. | Gratis, kräver aktiv captcha |
| ”**Captcha fryst under raiden**” | De nyanlända väntar tills vågen är över innan de gör captchan. | Gratis, kräver aktiv captcha |

:::warning
”**Blockera inbjudningar**” kräver Discords communityfunktioner. [Kontrollera att Community är aktiverat på din server.](../guides/community.md) De andra åtgärderna fungerar utan.

Om du väljer en captcha-åtgärd när captchan inte kan användas kickar RaidProtect vågen och blockerar sedan inbjudningarna.
:::

:::tip
Med en captcha-åtgärd ställer du in [captchans utlösning](./captcha.md#trigger) på **Automatisk**: dina nya medlemmar gör den då bara under en raid.
:::

#### Kicka nyanlända <span className="badge-premium">Premium</span> {#kick-mode}

<PremiumCard only compact>

Åtgärden ”**Kicka nyanlända**” fungerar utan Discord Community. Den ersätter den gamla knappen ”**Utkastningsläge**”. Om Premium upphör återgår åtgärden till ”**Blockera inbjudningar**”.

</PremiumCard>

### Stäng DM under en raid {#close-dm}

<SettingsPath to={['Ankomster', 'Auto RaidMode', 'Stäng DM']} />

Raiders passar ofta på att skicka [bedrägerier](/learn/token-grabber) och nätfiske till dina medlemmar i DM. Med det här alternativet stängs DM mellan serverns medlemmar så fort Auto RaidMode aktiveras, och går tillbaka till sin tidigare inställning när raiden är över.

Det gäller bara med åtgärden ”**Blockera inbjudningar**”. För att stänga DM permanent, använd [Stängda DM](./dm-lock.mdx).

## <BotIcon name="Alert" />Aktivera eller stoppa raidläget för hand {#enable}

Ser du en raid börja under tröskeln, eller väntar du dig en attack? Vänta inte på upptäckten.

<Command name="/raidmode [status] [duration]" />

- **Utan alternativ** visar kommandot raidlägets status, med en knapp för att aktivera eller stoppa det.
- <Anchor id="disable" />**`[status]`**: `True` för att aktivera det, `False` för att stoppa det.
- **`[duration]`**: till exempel `30m` eller `2h`, högst 24 timmar. Utan varaktighet gäller Auto RaidModes.

Det manuella raidläget tillämpar samma [åtgärd](#action) som Auto RaidMode. Kommandot kan också [användas med prefix](../guides/prefix.md).

För att stänga servern för nya medlemmar i mer än 24 timmar, använd i stället [Join lock](./join-lock.mdx) med `/joinlock`.

## <BotIcon name="User" />Släpp in en medlem under en raid {#bypass-raid}

Väntar du på någon du litar på? Ge hen 10 minuter att gå med på servern utan att kickas.

<Command name="/bypass raid [user]" />

Ersätt `[user]` med hens [ID](../guides/id.mdx). Utan användare visar kommandot listan över tillåtna medlemmar, högst 7 samtidigt.

:::warning
Kommandot fungerar bara med åtgärden ”**Kicka nyanlända**”. Om inbjudningarna är blockerade släpper Discord inte in någon. Med en captcha-åtgärd, använd [bypass av captchan](./captcha.md#bypass).
:::

## <BotIcon name="Calendar" />Neka för nya konton {#minage}

Raider använder ofta konton som skapades samma dag. Du kan neka dem året runt, inte bara under en våg.

<FeatureCard icon="Calendar" title="Minsta kontoålder" to="/docs/features/onboarding#minage">

Välj den ålder som krävs och vad som händer med för unga konton: kick, karantän tills de har rätt ålder, eller väntan bakom captchan.

</FeatureCard>

### Tillåt ett nytt konto {#bypass-minage}

<Command name="/bypass minage [user]" />

Allt förklaras i [bypass av minsta kontoålder](./onboarding.md#bypass-minage).

## Vanliga frågor {#faq}

### Min Discord-server utsätts för en raid, vad gör jag?

Aktivera raidläget direkt med `/raidmode` för att stoppa inträdena. Om raiders som redan kommit in spammar, lås de berörda kanalerna med [`/lock`](./channel-lock.md), eller sätt [DISCON](./discon.md) på nivå 1 för att ta bort `@everyone`s rätt att skriva. När det har lugnat sig, banna de kvarvarande kontona och reparera berörda kanaler eller roller med [säkerhetskopiorna](./backup.md).

### Hur skyddar jag min Discord-server mot raider?

Aktivera Auto RaidMode, kräv en [minsta kontoålder](./onboarding.md#minage) och lägg till en [captcha](./captcha.md) vid ingången. [Antispam](./anti-spam.mdx) tar hand om meddelandena från dem som ändå tar sig in.

### Är RaidProtects antiraid gratis?

Ja. Den automatiska upptäckten, kommandot `/raidmode`, blockeringen av inbjudningar och de två captcha-åtgärderna är gratis. Bara åtgärden ”**Kicka nyanlända**” är förbehållen [Premium](/premium)-servrar.

### Raidläget aktiverades utan raid, hur undviker jag det?

Många medlemmar kom samtidigt, till exempel efter ett tillkännagivande. Stoppa det med `/raidmode` och höj sedan [antalet inträden](#threshold) i Auto RaidModes inställningar.

### Vad är skillnaden mellan antiraid och antispam?

Antiraid övervakar **inträdena**: den stoppar en våg av konton som går med på servern. [Antispam](./anti-spam.mdx) övervakar **meddelandena**: den sanktionerar en medlem som skickar för många.

### Aktiveras raidläget automatiskt?

Ja. Som standard aktiverar vi raidläget så fort 10 användare går med på din server på 10 sekunder. Tröskeln kan ställas in i Auto RaidModes inställningar.

### Vad gör raidläget med nya medlemmar?

Det beror på vilken åtgärd du har valt: blockera inbjudningar (standard), kicka de nyanlända ([Premium](/premium)), skicka dem till captchan eller låta dem vänta bakom en fryst captcha tills vågen är över.

### Hur aktiverar jag raidläget för hand?

En användare med behörighet att kicka kör kommandot `/raidmode`. Ett meddelande läggs då upp i loggkanalen för att visa att läget har aktiverats, och den valda åtgärden tillämpas på de nyanlända.

### Inaktiveras raidläget av sig självt?

Ja. Det stängs av efter den varaktighet som du har valt i `/raidmode`, eller annars efter Auto RaidModes varaktighet (5 minuter som standard, högst 24 timmar). Du kan stoppa det tidigare med samma kommando.

### Måste jag aktivera Discord Community?

Bara för åtgärden ”**Blockera inbjudningar**”, som använder Discords stängning av inbjudningar. Åtgärderna ”**Kicka nyanlända**”, ”**Skicka till captcha**” och ”**Captcha fryst under raiden**” fungerar utan.

### Kan jag låta en legitim medlem gå med under en raid?

Ja, med kommandot `/bypass raid [user]` när åtgärden är ”**Kicka nyanlända**”: medlemmen har då 10 minuter på sig att gå med utan att kickas (högst 7 bypassade användare samtidigt). Med captcha-åtgärderna använder du `/bypass captcha [user]`.
