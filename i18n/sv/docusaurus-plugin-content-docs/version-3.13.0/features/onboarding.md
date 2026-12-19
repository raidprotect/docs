---
title: Ankomster och välkomst
description: "RaidProtects välkomstfunktion hälsar nya medlemmar på din Discord-server välkomna, ger dem deras roller och filtrerar bort för nya konton."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtects **välkomstfunktion** tar hand om nya medlemmar på din Discord-server redan när de kommer: ett **välkomstmeddelande** med ett kort i deras namn, **automatiska roller** och en **minsta kontoålder** som håller borta konton som skapats för tillfället och ofta används vid [raider](/sv/learn/discord-raid). De tre inställningarna finns på fliken ”**Ankomster**” i `/settings`, bredvid [captchan](./captcha.md) och [Auto RaidMode](./raid-mode.md).

## ❓ Hur fungerar det? {#working}

När en användare går med i din server gäller [raidläget](./raid-mode.md#action), den [minsta kontoåldern](#minage) och därefter [captchan](./captcha.md) innan hen släpps in. När hen har släppts in får hen sina [automatiska roller](#autorole) och sitt [välkomstmeddelande](#welcome-message).

## 👋 Välkomstmeddelande {#welcome-message}

Välkomstmeddelandet skickas till den kanal du väljer när en medlem släpps in på servern. Det innehåller ett **välkomstkort** som skapas för varje medlem (hens avatar, ”Välkommen till” följt av serverns namn och hens medlemsnummer, utan att räkna botar), föregått av din text om du har skrivit en. För att känna igen botar behöver RaidProtect behörigheten **Hantera server**: utan den varnar välkomstmeddelandets skärm dig, och kortets nummer liksom `{server.human_count}` räknar då också botarna.

<Settings start="welcome" />

### Aktivera välkomstmeddelandet {#welcome-config}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Ankomster**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Välkomstmeddelande**”.
4. Under ”**Välkomstkanal**” väljer du den textkanal dit meddelandet ska skickas. När du väljer en kanal aktiveras meddelandet.

Knappen ”**Ta bort kanalen**”, som visas under väljaren när en kanal är vald, tar bort den: meddelandet postas då inte längre offentligt, bara välkomstkortet i [captchans Activity](./captcha.md#activity) är kvar.

Omkopplaren uppe till höger på skärmen aktiverar eller stänger av välkomstmeddelandet. En förhandsvisning av meddelandet visas under skärmen och uppdateras vid varje ändring.

:::info
Välkomstkanalen kan inte vara kanalen för captchan, jail, HoneyPot eller DISCON. Om kanalen raderas töms inställningen.
:::

### Text och variabler {#welcome-text}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Ankomster**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Välkomstmeddelande**”.
4. Under ”**Meddelandets innehåll**” klickar du på ”**Text**”.
5. Skriv ditt meddelande i ”**Meddelande 1**” (högst 400 tecken per meddelande) och bekräfta. Lämna alla fält tomma om du bara vill skicka kortet: meddelandet skickas då utan text, och kortet och [knapparna](#welcome-buttons) visas ensamma, utan färgfältet.

<SettingsModal name="welcomeText" />

**Flera slumpmässigt valda meddelanden:** fyll också i ”**Meddelande 2**” för att variera välkomsten. Varje ny medlem får ett av de ifyllda meddelandena, slumpmässigt valt, och förhandsvisningen på skärmen visar det första. Du har 2 meddelanden i gratisversionen och 4 med [Premium](/sv/premium) (”**Meddelande 3 (Premium)**” och ”**Meddelande 4 (Premium)**”).

Så länge du aldrig har ställt in någon text används standardtexten, ”Välkommen `{user.mention}` till **`{server.name}`**! 🎉”, på serverns språk. Du kan använda de här variablerna:

| Variabel | Ersätts av |
|---|---|
| `{user.mention}` | Omnämnandet av medlemmen |
| `{user.name}` | Hens användarnamn |
| `{user.displayname}` | Hens visningsnamn |
| `{user.id}` | Hens [ID](../guides/id.mdx) |
| `{user.created}` | Datumet då hens konto skapades, relativt (till exempel ”för 3 år sedan”) |
| `{server.name}` | Serverns namn |
| `{server.member_count}` | Antalet medlemmar på servern |
| `{server.human_count}` | Antalet medlemmar på servern, utan botar |
| `{server.id}` | Serverns ID |

:::tip
`{user.created}` hjälper ditt team att med en blick se ett konto som skapades samma dag, till exempel: ”Välkommen `{user.mention}`, kontot skapades `{user.created}`.”
:::

### Utseende {#welcome-look}

Knappen ”**Utseende**” under ”**Meddelandets innehåll**” öppnar ett fönster med två inställningar:

<SettingsModal name="welcomeLook" />

| Inställning | Val |
|---|---|
| ”**Meddelandets format**” | ”**Embed**” *(standard)*: det klassiska formatet, texten och kortet i en embed. ”**Komponenter V2**”: texten, kortet och knapparna i ett enda block, med Discords nya layout. |
| ”**Kortets bakgrund**” | ”**RaidProtect**” *(standard)*: RaidProtects toning. ”**Enfärgad ljus**” eller ”**Enfärgad mörk**”: en enfärgad bakgrund, utan toning. ”**Egen färg**” (**Premium**): valfri färg, med färgväljaren ”**Bakgrundsfärg (premium)**”. |

Utan Premium sparas inte en egen färg, men dina andra val sparas.

### Alternativ {#welcome-mention}

Raden ”**Alternativ**” sammanfattar meddelandets alternativ. Klicka på ”**Ställ in**” för att ändra dem i ett fönster:

<SettingsModal name="welcomeOptions" />

- ”**Nämn medlemmen**”, ikryssad som standard: omnämnandet aviserar medlemmen när hens välkomstmeddelande postas. Det nämner bara nyanlända, aldrig @everyone eller roller.
- ”**Ta bort välkomsten om medlemmen lämnar snabbt**”, inte ikryssad som standard: om medlemmen lämnar servern inom 30 minuter (24 timmar med [Premium](/sv/premium)) tas hens välkomstmeddelande bort. Många avhopp samtidigt, till exempel efter en raid, hanteras tillsammans.

### Knappar {#welcome-buttons}

Du kan lägga till knappar under meddelandet som leder till en kanal på servern, till exempel ”Läs reglerna”.

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Ankomster**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Välkomstmeddelande**”.
4. Under ”**Hantera knapparna**” väljer du ”**Lägg till en knapp**”.
5. Ge knappen ett namn, välj den kanal som ska länkas och, om du vill, en **emoji**: en vanlig emoji eller en emoji från den här servern (`<:namn:id>`, `:namn:` eller dess ID). En ogiltig emoji hindrar inte att knappen sparas: knappen skapas utan emoji.

Om du vill ändra eller ta bort en knapp väljer du den i samma lista.

Om din server har en serverguide (Server Guide) med åtgärder erbjuder ”**Hantera knapparna**” också ”**Lägg till från serverguiden**” (”Hämtar åtgärderna från din serverguide”). Ett fönster, ”**Serverguidens knappar**”, listar guidens åtgärder: varje ikryssad åtgärd blir en knapp till sin kanal, med sin rubrik och sin emoji. En knapp som redan finns för samma kanal ersätts. Totalen håller sig inom gränsen nedan: går den över sparas ingenting och ett meddelande anger maxgränsen.

**Gränser:** 2 knappar i gratisversionen, 4 knappar i [premium](/sv/premium)-versionen. Om Premium upphör visas bara de 2 första knapparna.

### Färg <span className="badge-premium">Premium</span> {#welcome-color}

Med [Premium](/sv/premium) klickar du på ”**Färg**” under ”**Meddelandets innehåll**” för att välja färgen på fältet till vänster om meddelandet: en RaidProtect-färg i listan eller valfri färg med färgväljaren ”**Egen färg**”. Om du ändrar den ersätter den färgen i listan. Om du inte väljer något använder meddelandet färgen på botens smeknamn om du har [anpassat](/sv/premium) den, annars standardfärgen. Välkomstkortet tonas i samma färg.

### Tillströmning och raider {#welcome-raid}

- **Gruppering:** när många medlemmar kommer samtidigt grupperas ankomsterna så att kanalen inte översvämmas.
- **Paus under en raid:** så länge RaidProtects [raidläge](./raid-mode.md) eller [Join lock](./join-lock.mdx) är aktivt skickas inget välkomstmeddelande.

## 🏷️ Automatiska roller {#autorole}

De automatiska rollerna ges till varje ny medlem direkt när hen kommer, eller efter att [captchan](./captcha.md) har klarats om den är aktiv. De ersätter captchans tidigare automatiska roll, vars inställning har tagits över automatiskt.

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Ankomster**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Automatiska roller**”.
4. Välj en eller flera roller.

Om du vill ta bort alla automatiska roller klickar du på ”**Återställ**”.

<Settings start="autorole" />

**Gränser:** 3 roller i gratisversionen, 10 roller i [premium](/sv/premium)-versionen.

:::warning
Välj roller utan behörigheter: en roll som ges vid ankomsten bör inte ge någon makt. RaidProtect nekar roller som hanteras av en integration, roller som ligger över dess egen eller över din, roller som ger en modereringsbehörighet och captchans overifierade roll. Den varnar dig om en vald roll får behörigheter senare. När en vald roll har nekade behörigheter erbjuder felrutan en knapp ”**Ta bort dessa behörigheter**” (”**Åtgärda @roll**” om det finns flera roller) som tar bort dem åt dig, på samma villkor som för [Tagg-rollen](./tag-role.md): behörigheten **Hantera roller**, en roll som ligger högre och ingen behörighet som du inte själv har.
:::
:::info
Om din server använder en annan bot för sin automatiska roll finns risk att den ger rollen före captchan. Ersätt den med RaidProtects automatiska roller.
:::

## 🤖 Botars ankomst {#bots}

Det här är RaidProtects **antibot**: den kontrollerar de botar som går med i din server.

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Ankomster**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Botar**”.

- **Botroller**: ges till varje bot direkt när den kommer, **i stället för** de [automatiska rollerna](#autorole). Om ingen roll är vald får botarna de automatiska rollerna. **Gränser:** 1 roll i gratisversionen, 15 med [Premium](/sv/premium).
- **Kicka obehöriga botar**: varje bot som läggs till kickas, om den inte har [godkänts](#bypass-bot) innan. Avstängt som standard.
- **Hantering av botars ankomst**: vem som kan aktivera eller avaktivera kicken och godkänna en bot med `/bypass bot`: ”**Bara ägaren**”, ”**Autentiserade administratörer**” (behörigheten Administratör och en öppen [Authentication Manager](./authentication-manager.mdx)-session på servern) eller ”**Administratörer**” (behörigheten Administratör räcker). Serverns ägare kan alltid, och bara hen ändrar den här inställningen. Standard: bara ägaren på servrar som redan hade RaidProtect, autentiserade administratörer på nya.

RaidProtect nekar roller som hanteras av en integration, roller som ligger över dess egen eller över din och roller som ger behörigheten **Administratör**. En roll med en modereringsbehörighet godkänns, med en varning: reservera den för betrodda botar.

### Godkänna en bot {#bypass-bot}

Använd kommandot: ```/bypass bot [bot]```

Ersätt `[bot]` med den bot som ska godkännas: den kan gå med i servern **en gång**, inom 10 minuter, utan att kickas. Utan bot listar kommandot de botar som just nu är godkända. Varje godkännande noteras i dina loggar.

:::info
RaidProtect behöver behörigheten ”**Kicka medlemmar**” och en roll över botens för att kicka den. Annars anges det i loggen och botens stannar kvar.
:::

## 🎂 Minsta kontoålder {#minage}

För att stärka säkerheten kan du kräva en minsta ålder för nya medlemmars Discord-konton. Konton som skapats strax före en raid kommer inte in. Filtret gäller vid varje ankomst.

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Ankomster**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Minsta kontoålder**”.
4. Under ”**Minsta kontoålder**” väljer du 2 timmar, 12 timmar, 1 dag eller 2 dagar, eller ett ”**Eget värde**” (till exempel `0y 3d 1h`, högst 10 år).
5. Under ”**Åtgärd**” väljer du vad som händer med för nya konton.

Om du vill stänga av filtret klickar du på ”**Återställ**”. RaidProtect behöver behörigheten `KICK_MEMBERS`.

<Settings start="minage" />

### Åtgärder {#minage-action}

| Åtgärd | Effekt på ett för nytt konto |
|---|---|
| ”**Kicka**” (standard) | Kontot kickas vid varje försök så länge det är för nytt. |
| ”**Karantän tills kontot är gammalt nog**” | Kontot kommer in utan att se något av servern (via [Jail-rollen](./sanctions.mdx#jail)) och släpps ut ur karantänen så snart det har den ålder som krävs, vid det angivna datumet. |
| ”**Håll kvar vid ingången**” | Kontot fastnar på en [captcha](./captcha.md) som det bara kan lösa när åldern är uppnådd. |

Kontot får ett DM med datumet då det får tillgång till servern. Kickningar, karantäner och bannlysningar noteras i loggkanalen.

:::info
- ”**Karantän tills kontot är gammalt nog**” kräver en Jail-roll, konfigurerad på fliken ”**Moderering**” > ”**Sanktioner**”. Utan den erbjuder RaidProtect dig att konfigurera den eller att falla tillbaka på ”**Banna tills kontot är gammalt nog**”: kontot lämnar servern och dess ban hävs automatiskt vid rätt datum.
- ”**Håll kvar vid ingången**” kräver en aktiv [captcha](./captcha.md).
:::

### 🎫 Kringgå minsta ålder {#bypass-minage}

Använd kommandot: ```/bypass minage [user]```

Ersätt `[user]` med önskat [ID](../guides/id.mdx), så har användaren 10 minuter på sig att gå med i servern utan att blockeras av den ålder som krävs. Du kan också använda kommandot utan att ange någon användare för att se den aktuella listan över användare som får kringgå. Det hävar också karantänen för ett för nytt konto. `/unjail` hävar den inte: det anger vilket kommando som ska användas.

## Vanliga frågor {#faq}

### När skickas välkomstmeddelandet?

När medlemmen släpps in: direkt när hen kommer om captchan inte gäller, annars efter att captchan har klarats. Det skickas inte under en raid eller en Join lock.

### Kan man ta bort välkomstkortet?

Nej, välkomstkortet bifogas varje välkomstmeddelande. Däremot kan du ändra dess bakgrund under [Utseende](#welcome-look): RaidProtects toning, en enfärgad ljus eller mörk bakgrund, eller en valfri färg med Premium.

### Hur många automatiska roller kan man ge?

3 roller i gratisversionen och 10 med Premium. Roller som har en modereringsbehörighet nekas.

### Ges de automatiska rollerna före captchan?

Nej. När captchan gäller för medlemmen ges hens automatiska roller efter att captchan har klarats.

### Vilken minsta ålder ska man välja?

Ett värde på några timmar upp till 1 dag räcker för att hålla borta de flesta konton som skapats för en raid, utan att störa de riktiga medlemmarna. [Kommandot `/setup`](../setup.md) sätter 6 timmar som standard.

### Bannas ett för nytt konto?

Nej, inte som standard: det kickas vid varje försök. Du kan också sätta det i karantän tills kontot är gammalt nog eller hålla kvar det bakom captchan. Det tillfälliga bannet är bara en reservlösning när Jail-rollen inte är konfigurerad.
