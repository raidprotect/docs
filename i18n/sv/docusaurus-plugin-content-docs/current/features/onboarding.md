---
title: "Välkomstmeddelande på Discord och automatiska roller"
heading: "Ankomster: välkomna och granska nya medlemmar"
sidebar_label: Ankomster och välkomst
description: "Välkomna nya medlemmar på din Discord-server med ett meddelande och ett kort, ge dem en automatisk roll och filtrera nya konton."
keywords: ["välkomstmeddelande", "joinmeddelande", "hejdå-meddelande", "autorole", "automatisk roll", "kontoålder", "nya konton", "profilbild"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

En ny medlem på din Discord-server ska känna sig väntad och få rätt roll, utan att någon i teamet behöver ta hand om det. RaidProtect skickar ett **välkomstmeddelande** med ett kort i medlemmens namn och ger hen sina **automatiska roller**. Boten kontrollerar också tillagda **botar** och håller **konton som skapats för tillfället** borta, ofta använda vid [raider](/learn/discord-raid).

<InBrief>

- <BotIcon name="User" />**Vad den gör:** välkomnar varje ny medlem, ger rollerna och nekar för nya konton.
- <BotIcon name="Time" />**Som standard:** inget välkomstmeddelande förrän du har valt en kanal.
- <BotIcon name="Settings" />**Var den ställs in:** <SettingsPath to={['Ankomster']} />, bredvid [captchan](./captcha.md) och [Auto RaidMode](./raid-mode.md).

</InBrief>

## <BotIcon name="User" />Vad händer när en medlem kommer? {#working}

RaidProtect kontrollerar först kontot och välkomnar sedan. Ett nekat konto får därför varken automatisk roll eller välkomstmeddelande.

1. **Boten kontrollerar ankomsten.** [Raidläget](./raid-mode.md#action), [minsta kontoåldern](#minage) och därefter [captchan](./captcha.md) gäller, om de är aktiva.
2. **Boten välkomnar medlemmen.** När medlemmen släppts in får hen sina [automatiska roller](#autorole) och sitt [välkomstmeddelande](#welcome-message).

## <BotIcon name="ChannelText" />Välkomstmeddelande {#welcome-message}

Välkomstmeddelandet skickas i den kanal du väljer när en medlem släpps in på servern. Det innehåller din text, om du har skrivit en, och ett **välkomstkort** som skapas för varje medlem: avataren, ”Välkommen till” följt av serverns namn, och medlemsnumret, utan att räkna botar.

<Settings start="welcome" />

### Aktivera välkomstmeddelandet {#welcome-config}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Ankomster**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Välkomstmeddelande**”.
4. Under ”**Välkomstkanal**” väljer du den textkanal dit meddelandet ska skickas. När du väljer en kanal aktiveras meddelandet.

Välkomstkanalen kan inte vara kanalen för captchan, jail, HoneyPot eller DISCON. Om kanalen raderas töms inställningen.

Omkopplaren uppe till höger på skärmen aktiverar eller stänger av välkomstmeddelandet. En förhandsvisning av meddelandet visas under skärmen och uppdateras vid varje ändring.

Knappen ”**Ta bort kanalen**”, som visas under väljaren när en kanal är vald, tar bort den: meddelandet postas då inte längre offentligt, bara välkomstkortet i [captchans Activity](./captcha.md#activity) är kvar.

:::info
För att känna igen botar behöver RaidProtect behörigheten **Hantera server**. Utan den varnar skärmen för välkomstmeddelandet dig, och kortets nummer liksom `{server.human_count}` räknar också botar.
:::

### Text och variabler {#welcome-text}

<SettingsPath to={['Ankomster', 'Välkomstmeddelande', 'Meddelandets innehåll', 'Text']} />

Skriv ditt meddelande i ”**Meddelande 1**” (högst 400 tecken per meddelande) och bekräfta. Lämna alla fält tomma för att bara skicka kortet: meddelandet skickas då utan text, och kortet och [knapparna](#welcome-buttons) visas ensamma, utan färgstapel.

<SettingsModal name="welcomeText" />

**Flera slumpmässigt valda meddelanden:** fyll också i ”**Meddelande 2**” för att variera välkomsten. Varje ny medlem får ett av de ifyllda meddelandena, slumpmässigt valt, och förhandsvisningen på skärmen visar det första. Du har 2 meddelanden i gratisversionen och 4 med [Premium](/premium) (”**Meddelande 3 (Premium)**” och ”**Meddelande 4 (Premium)**”).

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

<SettingsPath to={['Ankomster', 'Välkomstmeddelande', 'Meddelandets innehåll', 'Utseende']} />

Knappen ”**Utseende**” öppnar ett fönster med två inställningar:

<SettingsModal name="welcomeLook" />

| Inställning | Val |
|---|---|
| ”**Meddelandets format**” | ”**Embed**” *(standard)*: det klassiska formatet, texten och kortet i en embed. ”**Komponenter V2**”: texten, kortet och knapparna i ett enda block, med Discords nya layout. |
| ”**Kortets bakgrund**” | ”**RaidProtect**” *(standard)*: RaidProtects toning. ”**Enfärgad ljus**” eller ”**Enfärgad mörk**”: en enfärgad bakgrund, utan toning. ”**Egen färg**” (<PremiumTag />): den färg du vill ha, med färgväljaren ”**Bakgrundsfärg (premium)**”. |

Utan Premium sparas inte en egen färg, men dina andra val sparas.

### Alternativ {#welcome-mention}

<SettingsPath to={['Ankomster', 'Välkomstmeddelande', 'Alternativ']} />

Raden ”**Alternativ**” sammanfattar meddelandets alternativ. Klicka på ”**Ställ in**” för att ändra dem i ett fönster:

<SettingsModal name="welcomeOptions" />

- ”**Nämn medlemmen**”, ikryssad som standard: omnämnandet aviserar medlemmen när hens välkomstmeddelande postas. Det nämner bara nyanlända, aldrig `@everyone` eller roller.
- ”**Ta bort välkomsten om medlemmen lämnar snabbt**”, inte ikryssad som standard: om medlemmen lämnar servern inom 30 minuter (24 timmar med [Premium](/premium)) tas hens välkomstmeddelande bort. Många avhopp samtidigt, till exempel efter en raid, hanteras tillsammans.

### Knappar {#welcome-buttons}

<SettingsPath to={['Ankomster', 'Välkomstmeddelande', 'Hantera knapparna']} />

Du kan lägga till knappar under meddelandet som leder till en kanal på servern, till exempel ”Läs reglerna”. Välj ”**Lägg till en knapp**”, ge den ett namn och välj kanalen att länka till.

Du kan också ge den en **emoji**: en standardemoji eller en emoji från den här servern (`<:namn:id>`, `:namn:` eller dess ID). En ogiltig emoji hindrar inte sparandet: knappen skapas utan emoji.

Om du vill ändra eller ta bort en knapp väljer du den i samma lista.

Om din server har en serverguide (Server Guide) med åtgärder erbjuder ”**Hantera knapparna**” också ”**Lägg till från serverguiden**” (”Hämtar åtgärderna från din serverguide”). Ett fönster, ”**Serverguidens knappar**”, listar guidens åtgärder: varje ikryssad åtgärd blir en knapp till sin kanal, med sin rubrik och sin emoji. En knapp som redan finns för samma kanal ersätts. Totalen håller sig inom gränsen nedan: går den över sparas ingenting och ett meddelande anger maxgränsen.

**Gränser:** 2 knappar i gratisversionen, 4 knappar i [premium](/premium)-versionen. Om Premium upphör visas bara de 2 första knapparna.

### Färg <span className="badge-premium">Premium</span> {#welcome-color}

<PremiumCard only compact>

Ge välkomstmeddelandet din egen färg: fältet till vänster och kortet får samma nyans.

Under ”**Meddelandets innehåll**” klickar du på ”**Färg**” och tar en färg i listan eller väljer din egen med ”**Egen färg**”.

Om du inte väljer något får meddelandet färgen från din [anpassade bot](/premium), annars standardfärgen.

</PremiumCard>

### Tillströmning och raider {#welcome-raid}

- **Gruppering:** när många medlemmar kommer samtidigt grupperas ankomsterna så att kanalen inte översvämmas.
- **Paus under en raid:** så länge RaidProtects [raidläge](./raid-mode.md) eller [Join lock](./join-lock.mdx) är aktivt skickas inget välkomstmeddelande.

## <BotIcon name="Role" />Automatiska roller {#autorole}

De automatiska rollerna ges till varje ny medlem direkt när hen kommer, eller efter att [captchan](./captcha.md) har klarats om den är aktiv. De ersätter captchans tidigare automatiska roll, vars inställning har tagits över automatiskt.

<SettingsPath to={['Ankomster', 'Automatiska roller']} />

Välj en eller flera roller. För att ta bort alla automatiska roller klickar du på ”**Återställ**”.

<Settings start="autorole" />

**Gränser:** 3 roller i gratisversionen, 10 roller i [premium](/premium)-versionen.

**Välj roller utan behörigheter:** en roll som ges vid ankomsten bör inte ge någon makt. RaidProtect nekar:

- roller som hanteras av en integration,
- roller placerade över dess egen eller din,
- roller som ger en modereringsbehörighet,
- captchans overifierade roll.

Boten varnar dig om en vald roll senare får behörigheter. När en vald roll har nekade behörigheter har felrutan en knapp ”**Ta bort dessa behörigheter**” (”**Åtgärda @roll**” om det finns flera roller) som tar bort dem åt dig. Villkoren är desamma som för [Tagg-rollen](./tag-role.md): behörigheten **Hantera roller**, en roll placerad högre och ingen behörighet som du inte själv har.

:::warning
Om din server använder en annan bot för sin automatiska roll finns risk att den ger rollen före captchan. Ersätt den med RaidProtects automatiska roller.
:::

## <BotIcon name="Bots" />Botars ankomst {#bots}

RaidProtects **antibot** kontrollerar botar som går med i din server.

<SettingsPath to={['Ankomster', 'Botar']} />

- **Botroller:** ges till varje bot när den kommer, **i stället för** de [automatiska rollerna](#autorole). Utan vald roll får botarna de automatiska rollerna. **Gränser:** 1 roll i gratisversionen, 15 med [Premium](/premium).
- **Kicka obehöriga botar:** varje tillagd bot kickas, om den inte [godkänts](#bypass-bot) i förväg. Inaktiverat som standard.
- **Hantering av botars ankomst:** vem som kan aktivera eller inaktivera kickningen och godkänna en bot med `/bypass bot`.

| Hantering av botars ankomst | Vem som kan göra det |
|---|---|
| ”**Bara ägaren**” | Serverns ägare. |
| ”**Autentiserade administratörer**” | Medlemmar med behörigheten Administratör och en öppen [Authentication Manager](./authentication-manager.mdx)-session på servern. |
| ”**Administratörer**” | Medlemmar med behörigheten Administratör, utan session. |

Som standard är det bara ägaren på servrar som redan hade RaidProtect, och autentiserade administratörer på nya. Serverns ägare kan alltid göra det, och bara hen ändrar den här inställningen.

För botroller nekar RaidProtect roller som hanteras av en integration, de som är placerade över dess egen eller din och de som ger behörigheten **Administratör**. En roll med en modereringsbehörighet accepteras, med en varning: reservera den för betrodda botar.

### Godkänna en bot {#bypass-bot}

<Command name="/bypass bot [bot]" />

Kommandot följer [hanteringen av botars ankomst](#bots): som standard måste du vara serverns ägare eller en autentiserad administratör. Ersätt `[bot]` med botten som ska godkännas: den kan gå med i servern **en gång**, inom 10 minuter, utan att kickas. Utan bot listar kommandot de botar som just nu är godkända. Varje godkännande noteras i dina loggar.

:::info
RaidProtect behöver behörigheten ”**Kicka medlemmar**” och en roll över botens för att kicka den. Annars anges det i loggen och botens stannar kvar.
:::

## <BotIcon name="Calendar" />Minsta kontoålder {#minage}

Raider använder ofta konton som skapats precis innan. Kräv en minsta ålder för nya medlemmars Discord-konton: konton som är för nya kickas eller hålls tillbaka. Filtret gäller vid varje ankomst, inte bara under en raid.

<SettingsPath to={['Ankomster', 'Minsta kontoålder']} />

1. Under ”**Minsta kontoålder**” väljer du 2 timmar, 12 timmar, 1 dag eller 2 dagar, eller ett ”**Eget värde**” (till exempel `0y 3d 1h`, högst 10 år).
2. Under ”**Åtgärd**” väljer du vad som händer med konton som är för nya.

Om du vill stänga av filtret klickar du på ”**Återställ**”. RaidProtect behöver behörigheten `KICK_MEMBERS`.

<Settings start="minage" />

### Åtgärder {#minage-action}

| Åtgärd | Effekt på ett för nytt konto |
|---|---|
| ”**Kicka**” (standard) | Kontot kickas vid varje försök så länge det är för nytt. |
| ”**Karantän tills kontot är gammalt nog**” | Kontot kommer in utan att se något av servern (via [Jail-rollen](./sanctions.mdx#jail)) och släpps ut ur karantänen så snart det har den ålder som krävs, vid det angivna datumet. |
| ”**Håll kvar vid ingången**” | Kontot fastnar på en [captcha](./captcha.md) som det bara kan lösa när åldern är uppnådd. |

Kontot får ett DM med datumet då det får tillgång till servern. Kickningar, karantäner och bannlysningar noteras i loggkanalen.

Två åtgärder kräver en annan inställning:

- ”**Karantän tills kontot är gammalt nog**” kräver en Jail-roll, inställd under fliken ”**Moderering**” > ”**Sanktioner**”. Utan den erbjuder RaidProtect dig att ställa in den eller i stället välja ”**Banna tills kontot är gammalt nog**”: kontot lämnar servern och bannet hävs automatiskt vid rätt datum.
- ”**Håll kvar vid ingången**” kräver en aktiv [captcha](./captcha.md).

### Godkänn ett för nytt konto {#bypass-minage}

<Command name="/bypass minage [user]" />

Ersätt `[user]` med medlemmens [ID](../guides/id.mdx): hen har 10 minuter på sig att gå med i servern utan att stoppas av kravet på ålder. Utan användare visar kommandot listan över de användare som just nu är godkända.

Kommandot häver också karantänen för ett för nytt konto. `/unjail` häver den inte: det anger vilket kommando som ska användas.

## Vanliga frågor {#faq}

### Hur sätter jag ett välkomstmeddelande på Discord?

Med RaidProtect kör du `/settings`, öppnar fliken ”**Ankomster**” och klickar på ”**Konfigurera**” bredvid ”**Välkomstmeddelande**”. Välj en kanal: meddelandet aktiveras, med en standardtext och ett kort i medlemmens namn. Därefter kan du ändra [texten](#welcome-text), [utseendet](#welcome-look) och [knapparna](#welcome-buttons).

### Hur ger jag nya medlemmar en roll automatiskt på Discord?

Öppna fliken ”**Ankomster**” i `/settings`, klicka på ”**Konfigurera**” bredvid ”**Automatiska roller**” och välj rollerna. Varje ny medlem får dem direkt när hen kommer, eller efter att [captchan](./captcha.md) klarats om den är aktiv.

### Varför skickas inte välkomstmeddelandet?

Kontrollera att omkopplaren är aktiverad och att en kanal är vald: om kanalen har raderats töms inställningen. Med captcha skickas meddelandet först när captchan är klarad. Det pausas också under en raid eller en [Join lock](./join-lock.mdx).

### Hur hindrar jag att botar läggs till på en Discord-server?

Aktivera ”**Kicka obehöriga botar**” i inställningarna för [botars ankomst](#bots): varje tillagd bot kickas, om du inte godkänt den i förväg med `/bypass bot [bot]`.

### Är välkomstmeddelandet gratis?

Ja, med kortet, 2 slumpmässigt valda meddelanden och 2 knappar. [Premium](/premium) ger 4 meddelanden och 4 knappar, och lägger till meddelandets färg och en egen färg för kortets bakgrund.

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
