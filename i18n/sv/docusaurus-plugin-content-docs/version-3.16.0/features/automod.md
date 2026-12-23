---
title: Automod
description: "RaidProtects Automod ställer in Discords AutoMod (nämningsspam, spam, flaggade ord, dina egna ord, regex och färdiga regler, medlemmarnas namn), analyserar länkar och tar automatiskt bort bedrägeribilder, filer med nekade filändelser och referenser till andra Discord-servrar: inbjudningar, vidarebefordrade meddelanden, kanal- eller evenemangslänkar och servertaggar."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtects **Automod** samlar de filter som automatiskt tar bort oönskat innehåll så fort det postas. Varje filter har sin egen sanktion för den som skrev meddelandet.

Filtren visas i ordningen Bilder, Filer, Länkar, Meddelanden, Andra servrar, Medlemsprofiler och sedan Discords filter.

Så här öppnar du den:

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Skydd**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Automod**”.

<Settings start="automod" />

:::tip
Så länge ett filter är inaktiverat påminner nedre delen av dess skärm om det: ”**Filtret är avstängt**: reglerna ovan gäller inte”, med en knapp ”**Aktivera**”.
:::

## 🖼️ Bedrägeribilder {#images}

Filtret **Bilder** raderar kända bedrägeribilder (kryptobedrägerier, falska giveaways, falska kasinoerbjudanden) och sanktionerar den som postade dem. Det är **aktivt som standard**, utan att du behöver ställa in något.

Alla detaljer, sanktionen och bildkatalogen finns på sidan [Bedrägeribilder](./scam-images.md).

## 📎 Filändelser {#files}

Filtret **Filändelser** raderar filer vars filändelse är nekad. Du kan blockera vissa filändelser (svartlista) eller bara tillåta vissa (vitlista), på hela servern eller kanal för kanal. Ditt team (behörigheten **Hantera server** eller **Hantera meddelanden**) berörs aldrig.

Filer i ett vidarebefordrat meddelande räknas också, och en tråd följer reglerna för sin kanal.

### Konfiguration {#files-config}

1. Klicka på ”**Konfigurera**” bredvid ”**Filer**” (filtret Filändelser) i Automod.
2. Aktivera filtret med reglaget uppe till höger.
3. Välj ett läge under ”**Hela servern**”: ”**Av**”, ”**Svartlista**” eller ”**Vitlista**”.
4. Markera **grupper** (Körbara filer, Bilder, Videor, Ljud, Arkiv, Dokument) och/eller skriv in andra filändelser åtskilda av kommatecken, till exempel `exe, msi`. Punkten är valfri. En regel godtar högst 50 egna filändelser, utöver grupperna.

<Settings start="files" />

:::warning
En vitlista utan filändelser godtar inga filer: varje fil som skickas raderas.
:::

### Regler per kanal och kategori {#files-channels}

I väljaren ”**Lägg till, ändra eller ta bort en kanal**” väljer du ”**Lägg till en kanal**” för att ge en kanal, en tråd eller en kategori en regel, eller en kanal som redan är inställd för att ändra dess regel. Om du vill ta bort en regel väljer du läget ”**Ta bort**”. En kategoriregel gäller för alla kanaler i kategorin.

Reglerna läggs ihop, utom för en filändelse som nämns av flera regler: den **mest specifika** regeln avgör (kanal, sedan kategori, sedan server). Till exempel släpps en `.exe` som är tillåten i en kanal igenom trots serverns svartlista. En filändelse som ingen regel nämner passerar alla regler.

| | Gratis | <span className="badge-premium">Premium</span> |
|---|---|---|
| **Regler per kanal** | 1 (den första kanalen som ställs in) | 20 kanaler eller kategorier |
| **Kategoriregel** | Nej | Ja |

Utan Premium sparas de överskjutande reglerna men är inaktiva.

### Korrupta filer {#files-disguised}

En fil som döpts om för att se ut som en bild eller en video (en `.exe` omdöpt till `.png`) känns igen: Discord kan inte läsa den som en riktig bild. En vitlista nekar den alltid. Alternativet ”**Neka alltid korrupta filer**” raderar den också i alla kanaler, även utan vitlista.

### Sanktion {#files-sanction}

Varje nekad fil raderas tillsammans med sitt meddelande. Under ”**Sanktion för raderade meddelanden**” väljer du dessutom en sanktion för den som skrev det, eller ”**Bara meddelandet raderas**”. Sanktionen tillämpas högst en gång per minut och medlem.

Varje raderat meddelande noteras i dina [modereringsloggar](./moderation.mdx#logs), med filen, kanalen och filändelsen det gäller. Sanktionerna visas i [sanktionshistoriken](./sanctions.mdx) med orsaken ”Fil med en nekad filändelse”.

### Undantag {#files-ignored}

Längst ned på skärmen klickar du på ”**Ändra**” bredvid ”**Undantag**” för att välja de roller och medlemmar vars filer alltid släpps igenom, högst 25 för varje väljare. För en kanal ger du den hellre [sin egen regel](#files-channels).

## 🌐 Länkar {#links}

Skärmen **Länkar** samlar allt som rör länkar som postas i meddelanden: blockera dem, analysera dem, sortera inbjudningar, och en enda lista med tillåtna domäner.

Det finns två sätt att göra det på:

- **[Blockera länkar](#links-block)**: alla länkar nekas, utom de du tillåter.
- **[Analysera länkar](#links-scan)**: länkarna släpps igenom, och RaidProtect raderar bara de som är ett problem.

Du kan aktivera båda: analysen kontrollerar då det som blockeringen släpper igenom (undantagna roller och kanaler, tillåtna domäner).

Öppna den genom att klicka på ”**Konfigurera**” bredvid ”**Länkar**” i Automod.

<Settings start="links" />

### Blockera länkar {#links-block}

Discord nekar alla meddelanden som innehåller en länk, innan de skickas, utom länkar till dina [tillåtna domäner](#links-domains). Det är den [färdiga regeln](#rules-catalog) ”**Länkar**” under Meddelanden: den har samma inställningar (undantag, meddelande till avsändaren, sanktion) och skickas till Discord när du klickar på ”**Spara**”.

En GIF från Discords väljare räknas som en länk. Lägg till `tenor.com` bland de tillåtna domänerna för att släppa igenom GIF:ar.

### Länkanalys {#links-scan}

RaidProtect följer varje postad länk till dess mål, även om den är förkortad eller skriven utan `https://`, och jämför den med listor över skadliga webbplatser. Redigerade meddelanden kontrolleras också. Analysen är inaktiverad som standard:

1. På skärmen Länkar klickar du på ”**Konfigurera**” bredvid ”**Länkanalys**”.
2. Aktivera den med reglaget uppe till höger.
3. Under ”**Raderade länkar**” kryssar du i det som RaidProtect ska radera.
4. Under ”**Åtgärd**” väljer du vad som händer sedan.

<Settings start="linkScan" />

| Typ av länk | Vad den omfattar | Från början |
| --- | --- | --- |
| **Farliga länkar** | Nätfiske, bedrägeri, virus eller IP-loggare, som sparar medlemmarnas IP-adress. | Raderas |
| **Misstänkta länkar** | Härmar en känd webbplats eller omdirigerar på ett onormalt sätt. Inget är bevisat: webbplatsen kan vara ärlig. | Aviseras |
| **Vuxenwebbplatser** | Pornografi och erotik. | Släpps igenom |
| **Chockerande webbplatser (gore)** | Verkligt våld, skador. | Släpps igenom |
| **Spel om pengar** <span className="badge-premium">Premium</span> | Nätkasinon och vadslagning på nätet. | Släpps igenom |
| **Dejtingsajter** <span className="badge-premium">Premium</span> | Tinder, Badoo, Meetic och andra dejtingsajter. | Släpps igenom |
| **Piratkopiering** <span className="badge-premium">Premium</span> | Filmer, serier, spel och programvara som delas olagligt. | Släpps igenom |
| **Förkortade länkar och omdirigeringar** <span className="badge-premium">Premium</span> | bit.ly och liknande, eller en länk som leder till en annan webbplats. | Släpps igenom |

Om du avmarkerar farliga eller misstänkta länkar får ditt team ändå en avisering om dem. Vuxenwebbplatser och chockerande webbplatser är fortfarande tillåtna i 18+-kanaler. En förkortad länk följs alltid: leder den till en farlig webbplats behandlas den som en farlig länk, utan Premium.

### Åtgärd {#links-action}

Åtgärden gäller för alla ikryssade länkar:

- ”**Bara meddelandet raderas**”: meddelandet försvinner, utan sanktion.
- ”**Radera och skicka en avisering**”: meddelandet försvinner, och ditt team väljer sanktionen från [aviseringen](#links-alerts).
- **En sanktion**: meddelandet försvinner och avsändaren sanktioneras automatiskt, med den varaktighet du väljer. En medlem får högst en sanktion per minut.

Avsändaren till ett raderat meddelande får veta det i kanalen genom ett kort meddelande som tas bort efter 8 sekunder. Du kan stänga av det under ”**Aviseringar**”.

### Aviseringar {#links-alerts}

Varje avisering är en [anmälan](./reports.md): den visar länken, adressen den leder till och orsaken. Ditt team tar hand om den, väljer en sanktion, raderar meddelandet med ”**Radera meddelandet**” eller släpper igenom webbplatsen i fortsättningen med ”**Tillåt den här domänen**”.

För att radera meddelandet krävs behörigheten **Hantera meddelanden**, för att tillåta en domän krävs **Hantera server**.

Aviseringarna kommer till din [anmälningskanal](./reports.md#config-channel), eller till dina modereringsloggar om du inte har någon. Klicka på ”**Ändra**” bredvid ”**Aviseringar**” för att välja en annan kanal, rollen som ska nämnas, eller att inte nämna någon. En nämning skickas högst var 5:e minut.

### Tillåtna domäner {#links-domains}

En enda lista gäller för både blockeringen och analysen, underdomäner inräknade. Skriv domänerna som `exempel.se`, en per rad eller kommaseparerade. Varje ändring gäller direkt.

En tillåten domän raderas aldrig av analysen. Om den finns i en lista över skadliga webbplatser får du en avisering. Om den omdirigerar till en annan webbplats är det målet som kontrolleras.

**Gränser:** 25 domäner, 100 med [Premium](/sv/premium).

### Inbjudningar {#links-invites}

Discord-inbjudningar ställs in under [Andra servrar](#servers), och skärmen Länkar påminner om vad som händer med dem. När ”**Blockera länkar**” är aktivt:

- om Andra servrar sorterar dem med en lista släpper blockeringen igenom dem och dina listor avgör;
- annars blockeras de som andra länkar.

Alternativet ”**Blockera även inbjudningar**”, i regeln Länkar, nekar alla inbjudningar, även de som dina listor godkänner.

### Testa en länk {#links-test}

Längst ner på analysens skärm klickar du på ”**Testa en länk**” och klistrar in adressen: RaidProtect följer den och berättar vad som skulle hända med den, utan att radera något.

### Undantag {#links-ignored}

Som standard kontrollerar analysen varken ditt team (behörigheten **Hantera server** eller **Hantera meddelanden**) eller botar. Under ”**Undantag**” kan du inkludera dem, utom serverns ägare, och välja kanaler, roller och medlemmar vars länkar alltid släpps igenom. En bot sanktioneras aldrig, bara dess meddelande raderas.

### Avancerade inställningar <span className="badge-premium">Premium</span> {#links-advanced}

Med [Premium](/sv/premium) har varje typ av länk sin egen åtgärd: avisera, radera, radera och avisera, eller radera och sanktionera. Du väljer också vilka teman som är tillåtna i 18+-kanaler.

## ✉️ Meddelanden {#rules}

Reglerna under **Meddelanden** blockerar ord, regex eller RaidProtects [färdiga regler](#rules-catalog) i meddelanden. Precis som [Discords filter](#discord) går de via Discords AutoMod: meddelandet blockeras innan det skickas.

Discord godtar bara 6 ordregler per server. RaidProtect samlar alla dina regler i dem, upp till **25 regler**: ”**Plats hos Discord**” visar hur många av de 6 som används, inklusive andra administratörers eller andra botars. Med [Premium](/sv/premium) [tillämpar RaidProtect själv](#rules-raidprotect) de regler som inte får plats.

För att öppna dem klickar du på ”**Konfigurera**” bredvid ”**Meddelanden**” i Automod.

<Settings start="contentRules" />

### Lägg till en regel {#rules-add}

Välj regeltyp i menyn ”**Lägg till en regel…**”:

| Typ | Vad regeln blockerar |
| --- | --- |
| **Ordlista** | Meddelanden som innehåller något av orden. Ett ord eller uttryck per rad, högst 60 tecken vardera och högst 1 000 ord. Discords jokertecken fungerar: `ord*` blockerar det som börjar med ”ord”, `*ord*` allt som innehåller det. |
| **Regex** | Meddelanden där någon av regexerna hittar en träff. En regex per rad, högst 10, högst 260 tecken vardera, i Discords dialekt (Rust): utan lookahead, lookbehind eller bakåtreferenser. En regex som Discord skulle neka flaggas innan du sparar, med den del som orsakar problemet. Reserverad för vana användare: en dåligt skriven regex blockerar vanliga meddelanden. Testa den först på [regex101](https://regex101.com/?flavor=rust). |
| **Omnämnanden** | Omnämnanden av medlemmar och roller som skrivs i ett meddelande: alla utom de valda, eller bara de valda (högst 25 medlemmar och 25 roller). Pingen i ett svar går alltid igenom, och `@everyone` och `@here` berörs inte. |
| **Färdig regel** | Se [Färdiga regler](#rules-catalog). |

En ordregel kan också få regex, och tvärtom: dess skärm har en rad ”**Blockerade ord**” och en rad ”**Regex**”, och den blockerar meddelandet så fort någon av dem hittar något. Ett **exempel** på ett meddelande som ska blockeras rekommenderas: se [Kontroller](#rules-checks).

En server har högst 25 regler för meddelanden. För att lägga till en till tar du bort en annan.

### Färdiga regler {#rules-catalog}

RaidProtect skriver och underhåller de här reglerna åt dig:

| Regel | Vad den blockerar |
| --- | --- |
| **Inbyggda emojis** | Unicode-emojis (😀, 🎉…), flaggor inräknade. Servrarnas anpassade emojis går igenom, liksom de du lägger till under ”**Tillåtna emojis**”. |
| **Tillåtna alfabet** | Meddelanden som skrivs med ett annat alfabet än de valda (latinskt, kyrilliskt, grekiskt, hebreiskt, arabiskt, koreanskt, japanskt, kinesiskt, thailändskt, indiskt). Siffror, skiljetecken och emojis går alltid igenom. |
| **Zalgo** | Text som är överlastad med staplade accenter och som flödar över på meddelandena runt omkring. |
| **Osynliga tecken** | Osynliga mellanslag som används för att kringgå filter eller skicka tomma meddelanden. |
| **Länkar** | Meddelanden som innehåller en länk, även maskerade länkar och länkar skrivna utan `https://` till de domänändelser som bedragare använder mest (`.top`, `.cfd`, `.sbs`, `.xin`…). Den kan också aktiveras från skärmen [Länkar](#links-block) och följer dina [tillåtna domäner](#links-domains). |
| **Inbjudningar** | Alla Discord-inbjudningar, utom din servers anpassade adress. Den aktiveras också med läget ”**Alla nekas**” under [Andra servrar](#servers-working). |
| **Formatering** | Den valda formateringen: stora rubriker, liten text, citat, listor, kodblock, spoilers, maskerade länkar. |

När en regel har en ny version visar regelns rad ”**Version**” det. Utan Premium klickar du på ”**Uppdatera**”. Med [Premium](/sv/premium) går den själv över till den senaste versionen.

### En regels inställningar {#rules-settings}

Klicka på en regel i ”**Ändra en regel…**” för att ställa in:

| Inställning | Effekt |
| --- | --- |
| ”**Tillåtna ord och undantag**” | De tillåtna orden utlöser aldrig regeln, även om de innehåller ett blockerat ord: högst 100, högst 60 tecken vardera, jokertecken `*` fungerar. Reglerna Zalgo, Osynliga tecken och Formatering har inga. Undantagen är de roller och kanaler eller kategorier (högst 25 av varje) vars meddelanden går igenom. En kategori omfattar alla sina kanaler. Discord godtar 20 roller per regel: över det måste regeln [tillämpas av RaidProtect](#rules-raidprotect). En enskild medlem kan inte undantas. |
| ”**Namn, meddelande och orsak**” | Regelns namn, meddelandet som visas för avsändaren av det blockerade meddelandet i stället för Discords, och orsaken som följer med sanktionerna. Ett eget meddelande kostar regeln en av Discords 6 regler, som den bara delar med regler som har samma meddelande. |
| ”**Sanktion**” | RaidProtect-sanktionen som tillämpas när regeln blockerar ett meddelande. En ny regel börjar med en timeout på 10 minuter. ”**Ingen, bara blockerat meddelande**” sanktionerar inte. Om flera regler blockerar samma meddelande gäller den tyngsta sanktionen. |
| ”**Exempel**” | Meddelanden som regeln måste blockera, och andra, liknande, som den måste släppa igenom. Högst 10 i varje lista. När ett meddelande som ska släppas igenom blockeras visar skärmen vilket ord eller vilken regex som är orsaken. |

Under regelns beskrivning visar en rad var den körs: ”**Discord, regeln ”Meddelanden”**”, ”**RaidProtect**” med Premium, eller ”**Tillämpas inte**” med orsaken (Discords 6 regler är fulla, för många undantag, ett mönster som Discord inte kan läsa).

När Discords 6 regler är fulla går platserna till de äldsta reglerna. Utan Premium visar listan det: inaktivera en regel som kan vänta, så går dess plats till nästa regel när du sparar. Om en övertagen regel inte hittar någon plats varnar skärmen för att originalet raderas från Discord utan att ersättas: gör plats åt den, eller ta bort den för att behålla originalet.

### Regler som tillämpas av RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

Med [Premium](/sv/premium) tillämpas en regel som inte får plats hos Discord av RaidProtect, med samma ord, samma undantag och samma sanktion. Det gäller när:

- Discords 6 ordregler är fulla;
- regeln undantar fler än 20 roller;
- Discord inte kan läsa dess mönster;
- en [profilregel](#profile-raidprotect) har egna undantag, eller serverns profilregel tillhör en administratör eller en annan bot.

Discord blockerar ett meddelande innan det skickas. RaidProtect raderar det direkt efteråt och kontrollerar även redigerade meddelanden. Medlemmar som har behörigheten **Administratör** eller **Hantera server** berörs aldrig, precis som hos Discord.

”**Körningsbudget**” högst upp i listan visar hur stor del som reglerna redan använder. En regel som skulle överskrida budgeten nekas: gör den lättare eller inaktivera en annan. Om en regel blir för tung att kontrollera stoppar RaidProtect den, och regelns skärm visar det: ändra mönstret för att starta den igen.

Om servern förlorar Premium behålls reglerna men tillämpas inte längre.

### Kontroller innan du sparar {#rules-checks}

Innan du sparar testar RaidProtect varje regel:

- dess exempel körs om vid varje ändring: den måste blockera de meddelanden som ska blockeras och släppa igenom de andra;
- den provas på vanliga meddelanden och smeknamn, på flera språk. Om den skulle blockera en märkbar del av dem varnar RaidProtect dig med exempel, och vägrar spara den över en viss gräns;
- en regel som skulle blockera alla meddelanden, eller som redan finns som dubblett, nekas.

En regel som behöver rättas hindrar sparandet: skärmen visar vilken och varför.

### Spara {#rules-save}

Dina ändringar väntar tills du klickar på ”**Spara**”: då skickas de till Discord på en gång. ”**Förkasta ändringarna**” går tillbaka till den senast sparade versionen. Automod-skärmen påminner om osparade ändringar och om vem som gjorde dem.

:::warning
RaidProtect behöver behörigheten **Hantera server** för att skapa sina AutoMod-regler, och **Tidsgränsa medlemmar** för att ge timeouts.
:::

### Andra administratörers regler {#rules-adopt}

RaidProtect ändrar inte ordregler som skapats av en administratör eller en annan bot. De listas under ”**Andra administratörers regler**”.

Välj en i ”**Ta över en regel…**” för att hantera den från RaidProtect: den blir en enda regel, med sina ord, regex, undantag och meddelande, och originalet raderas när RaidProtects regler har skapats.

## 🔗 Andra servrar {#servers}

Filtret **Andra servrar** kontrollerar allt som leder till andra Discord-servrar: **inbjudningar**, **vidarebefordrade meddelanden**, **kanallänkar** och **evenemangslänkar**, samt de **servertaggar** som dina medlemmar visar. Det stoppar vild reklam och konkurrerande eller skadliga servrar, utan att beröra dina partners.

### Hur fungerar det? {#servers-working}

Tre beteenden ställs in var för sig, var och en i ett av de här lägena:

- ”**Av**”: ingenting filtreras.
- ”**Svartlista**”: servrarna på listan nekas, alla andra släpps igenom.
- ”**Vitlista**”: bara servrarna på listan släpps igenom, alla andra nekas.
- ”**Alla nekas**”, bara för inbjudningar: Discord nekar alla inbjudningar innan de skickas, utan hänsyn till dina listor. Det är den [färdiga regeln](#rules-catalog) ”**Inbjudningar**”.

| Beteende | Vad som händer om det nekas |
|---|---|
| **Inbjudan** | Meddelandet med inbjudan raderas. Länkar med `ptb.` och `canary.` räknas också, och inbjudningar som är gömda i en embed, en komponent eller ett vidarebefordrat meddelande läses, liksom meddelanden som redigeras i efterhand. |
| **Vidarebefordrat meddelande eller kanallänk** | Meddelandet som vidarebefordrats från den servern, eller som innehåller en länk till någon av dess kanaler eller evenemang, raderas. |
| **Visad servertagg** | Medlemmen sätts i **karantän** med [Jail-rollen](./sanctions.mdx#jail). Den hävs så fort medlemmen tar bort taggen. |

Din egen server släpps alltid igenom, med vilken som helst av dess inbjudningar, och ditt team (behörigheten **Hantera server** eller **Hantera meddelanden**) berörs aldrig. Inbjudningar och taggar från RaidProtects servrar släpps också alltid igenom.

### Konfiguration {#servers-config}

1. Klicka på ”**Konfigurera**” bredvid ”**Andra servrar**” i Automod.
2. Aktivera filtret med reglaget uppe till höger och välj sedan ett läge för varje beteende.

<Settings start="serverRefs" />

#### Vän- och gruppinbjudningar <span className="badge-premium">Premium</span> {#servers-private}

En vän- eller gruppinbjudan leder inte till någon server. Längst ned på skärmen för [listorna](#servers-lists) styr väljaren ”**Vän- och gruppinbjudningar**” hur de hanteras separat, så snart läget ”**Inbjudan**” inte står på ”**Av**”:

- ”**Följ listan**” *(standard)*: de släpps igenom på svartlista och raderas på vitlista.
- ”**Alltid tillåtna**”: godkänns, oavsett lista.
- ”**Alltid raderade**”: raderas, oavsett lista.

Utan Premium följer de alltid listan.

:::tip
Om du lämnar skärmen för ett filter som du har ändrat utan att aktivera det, föreslår RaidProtect att du aktiverar det innan du går (”**Låt vara avstängd**” är förvalt).
:::

### Sanktion {#servers-sanction}

Varje nekat meddelande raderas. Under ”**Sanktion för raderade meddelanden**” väljer du dessutom en sanktion för den som skrev det, eller ”**Bara meddelandet raderas**”. För en timeout, en mute, en jail eller en ban väljer du också dess varaktighet.

Sanktionen tillämpas högst en gång per minut och medlem: en medlem som klistrar in flera inbjudningar i rad sanktioneras bara en gång.

Om [Discords AutoMod](./anti-spam.mdx#automod) redan har blockerat meddelandet finns inget att radera: vi tillämpar vår sanktion bara om den är hårdare än Discords.

### Undantag {#servers-ignored}

Skärmen ”**Undantag**” samlar det som filtret alltid släpper igenom, högst 25 för varje väljare:

- ”**Ignorerade kanaler och kategorier**”: till exempel din kanal för partnerskap. Inget meddelande från de här kanalerna, deras trådar eller kanalerna i de här kategorierna raderas eller sanktioneras. Aviseringskanaler och forum kan också väljas.
- ”**Ignorerade roller**”: inget meddelande från en medlem som har någon av de här rollerna raderas eller sanktioneras.
- ”**Ignorerade medlemmar**”: inget meddelande från de här medlemmarna raderas eller sanktioneras. Praktiskt för en medlem i ditt team som postar dina partners inbjudningar utan att ha behörigheten Hantera meddelanden.

Kontrollen av den **visade servertaggen** förblir aktiv i ignorerade kanaler: den riktar sig mot medlemmen, inte mot kanalen där hen skriver.

### Serverlistor {#servers-lists}

Listorna har en egen skärm: klicka på ”**Konfigurera**” bredvid ”**Listor**” på filtrets skärm. Uppifrån och ned samlar den svartlistan och dess två reglage, vitlistan och dess två reglage, och därefter [vän- och gruppinbjudningarna](#servers-private).

Varje lista har sin egen väljare, ”**Svartlista**” och ”**Vitlista**”, med antalet servrar den innehåller. En andra väljare visar resten av listan efter 25 servrar.

1. Välj ”**Lägg till servrar**” i listans väljare.
2. Klistra in en eller flera inbjudningar som fortfarande gäller (t.ex. `discord.gg/exempel`), åtskilda av kommatecken, mellanslag eller radbrytningar: varje servers namn och ID läses ur dem. Enbart ett ID godtas inte. En ogiltig eller utgången inbjudan rapporteras utan att blockera de andra.

En server som redan finns byter helt enkelt lista. Om du vill ta bort servrar markerar du dem i väljaren för deras lista.

**Gränser:** 25 servrar per lista, 50 per lista med [Premium](/sv/premium). Utan Premium är den andra väljaren nedtonad och visar de 25 extra platserna. En server som går tillbaka till gratis behåller sina poster.

#### Listornas reglage {#servers-switches}

Fyra reglage kompletterar listorna utan att ta plats i dem. Var och en läses som en post i sin lista: ”**Inkludera**” lägger till den, ”**Ta bort**” tar bort den. Under svartlistan:

- ”**18+-servrar**”: nekar inbjudningar till en server som Discord har markerat 18+.
- ”**Servrar med färre än 1 000 medlemmar**”: nekar inbjudningar till små servrar.

Under vitlistan:

- ”**Verifierade servrar**”: godkänner inbjudningar till en server som Discord har verifierat (varumärken, utgivare, skapare) och Discords officiella servrar, som Discord Town Hall och Discord Developers.
- ”**Servrar med fler än 10 000 medlemmar**”: godkänner inbjudningar till stora servrar.

Svartlistans reglage används bara om ”**Inbjudan**” står på svartlista, och vitlistans bara om det står på vitlista (verifierade servrar gäller också för de andra beteenden som är inställda på vitlista). Ett reglage utan effekt anger det under sitt namn. Vidarebefordrade meddelanden, kanallänkar och taggar bär bara serverns ID: gränserna för medlemsantal och 18+ gäller dem inte. Din server och RaidProtects servrar släpps alltid igenom.

Med [Premium](/sv/premium) kan de två gränserna för medlemsantal anpassas: knappen ”**Konfigurera**” ersätter ”**Inkludera**” och öppnar ett fönster där du markerar reglaget och anger antalet medlemmar (upp till 1 000 000). Om fältet lämnas tomt återgår gränsen till standardvärdet, 1 000 för små servrar och 10 000 för stora.

:::tip
Om du bara vill tillåta dina partners inbjudningar ställer du in ”**Inbjudan**” på ”**Vitlista**” och lägger till dina partners på vitlistan. En tom vitlista nekar alla inbjudningar till andra servrar.
:::

### Loggar {#servers-logs}

Varje sanktion och varje karantän noteras i dina [modereringsloggar](./moderation.mdx#logs), med berörd server och kanal. Ett meddelande som raderats utan sanktion (”**Bara meddelandet raderas**”) noteras också. Sanktionerna visas i [sanktionshistoriken](./sanctions.mdx), med orsakerna ”Inbjudan till en server nekades”, ”Vän- eller gruppinbjudan nekades” (Premium), ”Vidarebefordrat meddelande, kanal- eller evenemangslänk från en server nekades” eller ”Servertagg nekades”.

## 👤 Medlemsprofiler {#profile}

Reglerna under **Medlemsprofiler** upptäcker namn som skapar problem: symboler för att hamna överst i medlemslistan, stiliserade bokstäver, andra alfabet, eller ord och regex som du väljer. Medlemmen **sätts i karantän av Discord**: så länge namnet matchar kan hen inte skriva, reagera eller gå med i en röstkanal. Karantänen hävs så fort medlemmen byter namn.

Discord godtar bara **en profilregel per server**, med högst 10 regex och 1 000 ord. RaidProtect samlar alla dina profilregler i den, upp till **10 regler**: ”**Discords profilregel**” visar hur mycket plats som används. Med [Premium](/sv/premium) [tillämpar RaidProtect själv](#profile-raidprotect) dem som inte får plats.

För att öppna dem klickar du på ”**Konfigurera**” bredvid ”**Medlemsprofiler**” i Automod.

<Settings start="profileRules" />

### Lägg till en regel {#profile-add}

Välj regeltyp i menyn ”**Lägg till en regel…**”:

| Typ | Vad regeln upptäcker |
| --- | --- |
| **Ordlista** | Namn som innehåller något av orden. Samma gränser och samma jokertecken som för [meddelanden](#rules-add). |
| **Regex** | Namn där någon av regexerna hittar en träff. Högst 10, i Discords dialekt. |
| **Hoisting** | Namn som börjar med en symbol (`!`, `.`, `(`…) för att hamna överst i medlemslistan. |
| **Specialtecken i namnet** | Namn med stiliserade bokstäver (𝓐, Ⓐ, Ａ, ᴀ), som undgår sökningen och filtren. |
| **Tillåtna alfabet i namnet** | Namn som skrivs med ett annat alfabet än de valda (latinskt, kyrilliskt, grekiskt, hebreiskt, arabiskt, koreanskt, japanskt, kinesiskt, thailändskt, indiskt). Siffror, skiljetecken och emojis går alltid igenom. |

De tre sista är färdiga regler, som RaidProtect underhåller på samma sätt som de för [meddelanden](#rules-catalog).

### Undantagna roller och namnbytesroll {#profile-common}

Två inställningar gäller för alla dina profilregler. Du väljer dem högst upp på skärmen ”**Medlemsprofiler**”:

| Inställning | Effekt |
| --- | --- |
| ”**Undantagna roller**” | Deras medlemmar sätts aldrig i karantän på grund av sitt namn. Högst 20 roller. |
| ”**Namnbytesroll**” | Ges till medlemmar som satts i karantän och tas bort så fort namnet är rättat. Med behörigheten **Ändra smeknamn** kan de rätta sitt namn själva. ”**Skapa en åt mig**” skapar en roll som bara har den behörigheten. |

:::warning
För att ge namnbytesrollen behöver RaidProtect behörigheten **Hantera roller**, och dess roll måste ligga ovanför namnbytesrollen. En roll som har moderationsbehörigheter, eller som hanteras av en integration, ges aldrig. Skärmen varnar om det finns ett problem.
:::

### En regels inställningar {#profile-settings}

Klicka på en regel i ”**Ändra en regel…**” för att ställa in dess namn, orsak, tillåtna ord och, för en ord- eller regexregel, dess exempel. En ord- eller regexregel kan också ge en ”**Extra sanktion**” utöver karantänen, med orsaken som skäl. ”**Ingen, bara karantän**” sanktionerar inte. De färdiga reglerna sätter i karantän, utan sanktion.

Profilreglerna går via samma [kontroller](#rules-checks) och samma [sparande](#rules-save) som reglerna för meddelanden.

### Automatiskt namnbyte <span className="badge-premium">Premium</span> {#profile-rename}

Med [Premium](/sv/premium) kan RaidProtect själv rätta smeknamnet på en medlem som satts i karantän, vilket häver karantänen. Reglaget ”**Automatiskt namnbyte**” finns på skärmen för var och en av de tre färdiga reglerna:

| Regel | Vad RaidProtect gör |
| --- | --- |
| **Hoisting** | Tar bort symbolerna i början av smeknamnet. |
| **Specialtecken i namnet** | Ersätter stiliserade bokstäver med vanliga bokstäver. |
| **Tillåtna alfabet i namnet** | Tar bort bokstäver från andra alfabet, eller använder ett annat av medlemmens namn (visningsnamnet eller användarnamnet). |

En medlem får nytt namn först när regeln har satt hen i karantän. Om inget lämpligt namn går att hitta får medlemmen [namnbytesrollen](#profile-common) i stället.

:::warning
RaidProtect behöver behörigheten **Hantera smeknamn** för att byta namn på en medlem. Utan den är namnbytet pausat och skärmen visar det.
:::

### Profilregler som tillämpas av RaidProtect <span className="badge-premium">Premium</span> {#profile-raidprotect}

Med [Premium](/sv/premium) kan en profilregel ha egna undantagna roller, utöver dem som gäller för alla regler: klicka på ”**Ändra**” bredvid ”**Tillåtna ord och undantag**” på regelns skärm. Discord kan inte göra det, så RaidProtect tillämpar den regeln själv, precis som de regler som inte får plats i Discords profilregel.

Medlemmarnas namn kontrolleras när de går med och vid varje ändring. Ett nekat namn sätter medlemmen i karantän med [Jail-rollen](./sanctions.mdx#jail), och den hävs så fort namnet inte längre skapar problem. Utan en konfigurerad Jail-roll sätter de här reglerna ingen i karantän: skärmen visar det.

### En administratörs profilregel {#profile-adopt}

Om en administratör eller en annan bot redan har skapat serverns profilregel tar den den enda platsen: dina regler får inte plats så länge den finns (med Premium [tillämpar RaidProtect dem](#profile-raidprotect)). Välj den i ”**Ta över regeln…**”: dess ord och regex blir dina regler, dess undantagna roller börjar gälla för alla dina profilregler, och originalet raderas när du sparar, strax innan RaidProtects regel skapas.

## 🛡️ Discords filter {#discord}

**Discords filter** är de tre filtren i Discords AutoMod, som ställs in från RaidProtect. Discord tillämpar dem själv: meddelandet blockeras innan det skickas, och ingen ser det.

- **Nämningsspam**: blockerar ett meddelande som nämner för många medlemmar och roller på en gång.
- **Spam**: blockerar meddelanden som Discord känner igen som spam. Discord avgör själv vad som räknas som spam.
- **Flaggade ord**: blockerar orden i de listor som Discord håller uppdaterade.

För att öppna dem klickar du på ”**Konfigurera**” bredvid ”**Discords filter**” i Automod och väljer sedan ett filter. Varje filter aktiveras med sin egen strömbrytare. Ett filter som aldrig har ställts in startar avstängt.

:::warning
RaidProtect behöver behörigheten **Hantera server** för att skapa och ändra Discords AutoMod-regler.
:::

### Nämningsspam {#discord-mentions}

- ”**Nämningar per meddelande**”: välj högst 5, 10, 15, 20, 30 eller 50 nämningar per meddelande (20 som standard), eller klicka på ”**Anpassat**” för valfritt tal från 1 till 50. Varje medlem och varje roll räknas en gång.
- ”**Upptäckt av nämningsraider**”: Discord upptäcker också nämningar som skickas i skur över flera meddelanden. Den är aktiverad som standard.

### Flaggade ord {#discord-words}

- ”**Discords listor**”: kryssa i de listor som ska blockeras, ”**Svordomar**”, ”**Sexuellt innehåll**” och ”**Förolämpningar och okvädningsord**”. De två sista är ikryssade som standard.
- ”**Tillåtna ord**”: ord som aldrig blockeras, även om de finns i en lista. Ett ord per rad eller kommaseparerade, högst 60 tecken per ord och högst 1 000 ord. Discords jokertecken `*` fungerar.
- ”**Ord som RaidProtect tillåter**”: ord som Discords listor felaktigt blockerar på serverns språk. För franska tillåter en lista ”retard” (franska för ”försening”) och alla dess former. Kryssa i den i fönstret för tillåtna ord. RaidProtect håller listorna uppdaterade: de följer den senaste versionen med [Premium](/sv/premium), eller när du klickar på ”**Uppdatera reglerna**” utan Premium.
- ”**Mest blockerade ord**” <span className="badge-premium">Premium</span>: de 20 orden i Discords listor som blockerade flest meddelanden de senaste 30 dagarna. Välj dem i ”**Tillåt**” för att lägga till dem bland dina tillåtna ord. RaidProtect sparar bara ordet, aldrig meddelandet.

### Gemensamma inställningar {#discord-common}

Varje filter har sina egna inställningar:

| Inställning | Effekt |
|---|---|
| ”**Undantag**” | De roller (högst 20) och kanaler eller kategorier (högst 25) som filtret släpper igenom. En kategori omfattar alla sina kanaler. Discord tillåter inte att en enskild medlem undantas. |
| ”**Meddelande till avsändaren**” | Meddelandet som Discord visar för avsändaren av det blockerade meddelandet. Lämna tomt för att inte visa något. |
| ”**Aviseringskanal**” | Kanalen där Discord postar en avisering med det blockerade meddelandet. Utan kanal skickas ingen avisering. |
| ”**Sanktion**” | RaidProtect-sanktionen som tillämpas när Discord blockerar ett meddelande: varning, timeout (10 minuter som standard), mute, jail, kick, softban eller ban. ”**Ingen, bara blockerat meddelande**” sanktionerar inte. |

Ändringarna skickas till Discord när du sparar.

### Regler som redan finns i Discord {#discord-existing}

Discord godtar bara ett filter av varje typ per server. Om du redan har ställt in ett i serverns inställningar tar RaidProtect över det med dess inställningar och namn: det ändrar det och ersätter det aldrig.

## Vanliga frågor {#faq}

### Hur blockerar jag länkar på min Discord-server?

I `/settings` > Skydd > Automod > Länkar aktiverar du ”**Blockera länkar**”, lägger till dina [tillåtna domäner](#links-domains) och sparar. Vill du släppa igenom länkar och bara radera de farliga aktiverar du i stället [länkanalysen](#links-scan).

### Kan mina partners fortfarande dela sin inbjudan?

Ja. Lägg till dem på vitlistan för filtret Andra servrar, eller låt dem stå utanför svartlistan. Du kan också [ignorera kanalen](#servers-ignored) där du publicerar dina partnerskap.

### Vad händer när en medlem tar bort den nekade taggen?

Karantänen hävs automatiskt.

### Filtreras moderatorerna?

Nej. Medlemmar som har behörigheten Hantera server eller Hantera meddelanden berörs aldrig av filtret Andra servrar.
