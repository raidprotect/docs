---
title: Antiraid
description: "RaidProtects raidläge blockerar omedelbart massinträden på din Discord-server, automatiskt så fort en misstänkt våg upptäcks."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

{/* <RaidModeMockup /> : föråldrad sedan 3.5.0 (visar kick som raidlägets enda åtgärd) */}

## Raidläge {#raid-mode}

RaidProtects **raidläge** är en nödfunktion som hanterar nya användare som försöker gå med på din server under en [misstänkt våg av inträden](/sv/learn/discord-raid), i högst 24 timmar. Vår skyddsbot aktiverar det själv så fort den upptäcker en våg, och du kan också starta det för hand. Du väljer vad vi gör med de nyanlända: blockera inbjudningar, kicka dem eller skicka dem till [captchan](./captcha.md). Om du vill stänga servern för nya medlemmar under längre tid använder du [kommandot `/joinlock`](./join-lock.mdx).

### ❓ Så fungerar raidläget {#working}

- **Upptäckt:** **Auto RaidMode** aktiverar raidläget när för många användare går med på din server samtidigt. Som standard utlöses det vid 10 inträden på 10 sekunder.
- **Reaktion:** under raidläget hanteras de nyanlända enligt den [åtgärd under raiden](#action) som du har valt. Kontona i den våg som utlöste läget hanteras också: de kickas, eller skickas tillbaka bakom captchan med captcha-åtgärderna.
- **Slut:** raidläget stängs av av sig självt efter den [inställda varaktigheten](#duration), 5 minuter som standard.
- **Loggar:** ett meddelande läggs upp i loggkanalen varje gång läget aktiveras och inaktiveras.
- **Välkomnande:** [välkomstmeddelandet](./onboarding.md#welcome-message) tystnar under vågen, så att välkomstkanalen inte översvämmas.

:::warning
Med åtgärden ”**Blockera inbjudningar**” (standard) är Discords communityfunktioner nödvändiga för raidläget. [Följ vår guide för att kontrollera att Community är aktiverat på din server.](../guides/community.md) De andra åtgärderna fungerar utan Community.
:::

#### Aktivering {#enable}

En användare med behörighet att kicka kan aktivera raidläget för hand.

Använd kommandot: ```/raidmode [status] [duration]```

- Utan alternativ visar kommandot raidlägets status, med en knapp för att aktivera eller inaktivera det.
- Ersätt `[status]` med **True** för att aktivera det och **False** för att inaktivera det.
- Ersätt `[duration]` med önskad varaktighet (till exempel `30m` eller `2h`, högst 24 timmar). Utan varaktighet använder vi den som Auto RaidMode har.

Ett meddelande läggs automatiskt upp i loggkanalen för att visa att läget har aktiverats. Det manuella raidläget tillämpar samma [åtgärd](#action) som Auto RaidMode.

#### Inaktivering {#disable}

Raidläget inaktiveras av sig självt när varaktigheten är slut. Du kan också stoppa det tidigare med kommandot `/raidmode`, när hotet är över. 😇

:::info
Kommandot `raidmode` kan [användas med prefix](../guides/prefix.md).
:::

### 🚨 Konfiguration av det automatiska raidläget {#config}

Om din server ofta får många nya medlemmar samtidigt är det klokt att ändra tröskeln för att undvika falska positiva. Alla inställningar finns på samma skärm.

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Ankomster**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Auto RaidMode**”.

Reglaget uppe till höger på skärmen aktiverar eller inaktiverar Auto RaidMode. RaidProtect behöver behörigheten `MANAGE_GUILD`.

<Settings start="antiraid" />

#### Tröskel för antal medlemmar {#threshold}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Ankomster**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Auto RaidMode**”.
4. Under ”**Antal medlemmar / 10 sekunder**” väljer du 10, 15, 20 eller 30 medlemmar, eller ett ”**Eget värde**”.

Tröskeln räknas över ett fönster på 10 sekunder. Standardvärdet är 10 medlemmar.

:::note
Vi rekommenderar ett värde mellan 10 och 20 medlemmar på 10 sekunder för att systemet ska fungera effektivt.
:::

#### Raidlägets varaktighet {#duration}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Ankomster**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Auto RaidMode**”.
4. Under ”**Tid före avaktivering**” väljer du 1, 2, 5 eller 10 minuter, eller ett ”**Eget värde**” från 10 sekunder till 24 timmar (till exempel `5m 30s`).

Standardvaraktigheten är 5 minuter.

#### Åtgärd under raiden {#action}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Ankomster**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Auto RaidMode**”.
4. Under ”**Åtgärd under raiden**” väljer du den åtgärd som ska tillämpas på de nyanlända.

| Åtgärd | Effekt på de nyanlända | Tillgänglighet |
|---|---|---|
| ”**Blockera inbjudningar**” (standard) | Discord stänger serverns inbjudningar, ingen ny kommer in. | Gratis, kräver Community |
| ”**Kicka nyanlända**” | Varje nyanländ kickas och får ett DM som uppmanar hen att komma tillbaka när raidläget är avstängt. | [Premium](/sv/premium) |
| ”**Skicka till captcha**” | De nyanlända gör captchan i stället för att kickas. | Gratis, kräver aktiv captcha |
| ”**Captcha fryst under raiden**” | De nyanlända väntar bakom captchan och gör den efter vågen. | Gratis, kräver aktiv captcha |

:::tip
Med captcha-åtgärderna ställer du in [captchans utlösning](./captcha.md#trigger) på **Automatisk**: då krävs captchan bara under raider, och dina nyanlända kommer in direkt resten av tiden.
:::

#### Utkastningsläge <span className="badge-premium">Premium</span> {#kick-mode}

Den gamla knappen ”**Utkastningsläge**” har blivit åtgärden ”**Kicka nyanlända**” under [åtgärd under raiden](#action). Den är fortfarande reserverad för [**Premium**](/sv/premium)-servrar och fungerar utan Discord Community. Om Premium går ut går åtgärden tillbaka till ”**Blockera inbjudningar**”. På samma sätt faller en captcha-åtgärd vars captcha inte kan användas tillbaka på det vanliga läget (vågen kickas, sedan blockeras inbjudningarna), aldrig på kick.

#### Stäng DM automatiskt {#close-dm}

Du kan ställa in **Auto RaidMode** så att den **stänger serverns DM automatiskt** så fort den aktiveras. Det ger ett extra skyddslager under en raid: nya konton kan inte längre kontakta dina medlemmar privat för att [nätfiska](/sv/learn/token-grabber) dem eller lura dem.

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Ankomster**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Auto RaidMode**”.
4. Klicka på ”**Aktivera**” bredvid ”**Stäng DM**”.

När raidläget tar slut går DM tillbaka till sin tidigare inställning.

:::info
Det här alternativet gäller bara med åtgärden ”**Blockera inbjudningar**”, som använder Discords säkerhetsåtgärder. Det kompletterar [permanent stängning av DM](./dm-lock.mdx): utan permanent stängning är DM bara stängda under en pågående raid.
:::

### 🎫 Bypass av raidläget {#bypass-raid}

Väntar du på en legitim medlem medan en raid pågår? Låt hen gå med trots raidläget:

Använd kommandot: ```/bypass raid [user]```

Ersätt `[user]` med önskat [ID](../guides/id.mdx). Användaren får 10 minuter på sig att gå med på servern utan att kickas av raidläget. Du kan också använda kommandot utan att ange någon användare för att se den aktuella listan över bypassade användare (högst 7 användare samtidigt).

:::warning
Bypass av raidläget gäller bara med åtgärden ”**Kicka nyanlända**”: en användare som är blockerad redan vid inbjudan kan inte bypassas. Med captcha-åtgärderna använder du i stället [bypass av captchan](./captcha.md#bypass).
:::

## Minsta kontoålder {#minage}

Kontots minsta ålder har ett eget avsnitt på sidan [Ankomster och välkomnande](./onboarding.md#minage): inställning av åldern, val av åtgärd (kick, jail tills kontot är gammalt nog, kvarhållning vid ingången) och bypass.

### 🎂 Bypass av kontots minsta ålder {#bypass-minage}

Använd kommandot ```/bypass minage [user]```, som beskrivs i [bypass av minsta kontoålder](./onboarding.md#bypass-minage).

## Vanliga frågor {#faq}

### Aktiveras raidläget automatiskt?

Ja. Som standard aktiverar vi raidläget så fort 10 användare går med på din server på 10 sekunder. Tröskeln kan ställas in i Auto RaidModes inställningar.

### Vad gör raidläget med nya medlemmar?

Det beror på vilken åtgärd du har valt: blockera inbjudningar (standard), kicka de nyanlända ([Premium](/sv/premium)), skicka dem till captchan eller låta dem vänta bakom en fryst captcha tills vågen är över.

### Hur aktiverar jag raidläget för hand?

En användare med behörighet att kicka kör kommandot `/raidmode`. Ett meddelande läggs då upp i loggkanalen för att visa att läget har aktiverats, och den valda åtgärden tillämpas på de nyanlända.

### Inaktiveras raidläget av sig självt?

Ja. Det stängs av efter den varaktighet som du har valt i `/raidmode`, eller annars efter Auto RaidModes varaktighet (5 minuter som standard, högst 24 timmar). Du kan stoppa det tidigare med samma kommando.

### Måste jag aktivera Discord Community?

Bara för åtgärden ”**Blockera inbjudningar**”, som använder Discords stängning av inbjudningar. Åtgärderna ”**Kicka nyanlända**”, ”**Skicka till captcha**” och ”**Captcha fryst under raiden**” fungerar utan.

### Kan jag låta en legitim medlem gå med under en raid?

Ja, med kommandot `/bypass raid [user]` när åtgärden är ”**Kicka nyanlända**”: medlemmen har då 10 minuter på sig att gå med utan att kickas (högst 7 bypassade användare samtidigt). Med captcha-åtgärderna använder du `/bypass captcha [user]`.
