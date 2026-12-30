---
title: "Discord AutoMod: filtrera länkar, ord och bilder"
heading: "AutoMod: filtrera länkar, ord och bilder"
sidebar_label: Automod
description: "Blockera länkar, förbjudna ord, inbjudningar och bedrägeribilder på din Discord-server med AutoMod, inställt från RaidProtect."
keywords: ["svordomar", "fula ord", "förbjudna ord", "ordfilter", "blockera ett ord", "blockera länkar", "anti-länk", "Discord-inbjudningar", "reklam"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

En [bedrägerilänk](/learn/discord-scams), ett förolämpande ord eller en inbjudan till en annan server kan postas när som helst, även när ingen moderator är där. RaidProtects **Automod** tar bort sådant innehåll av sig själv, med egna filter och filtren i **Discords AutoMod**, samlade på en och samma skärm. Varje filter har sin egen sanktion för den som skrev meddelandet.

<InBrief>

- <BotIcon name="Filter" />**Vad den gör:** blockerar länkar, filer, ord, inbjudningar och namn som du inte vill ha.
- <BotIcon name="ScamLens" />**Som standard:** filtret [Bilder](#images) är aktivt. Du aktiverar de andra efter behov.
- <BotIcon name="Settings" />**Var den ställs in:** <SettingsPath to={['Skydd', 'Automod']} />

</InBrief>

## <BotIcon name="Filter" />Hur fungerar Automod? {#working}

Två verktyg har nästan samma namn:

- **Discords AutoMod** är inbyggd i Discord. Den blockerar meddelandet **före sändning**: ingen ser det. RaidProtect skapar och ställer in dess regler åt dig.
- **RaidProtects Automod** är skärmen som samlar alla filter. För de filter som Discord inte erbjuder läser RaidProtect meddelandet och raderar det **direkt efter sändning**.

Här är filtren, i den ordning skärmen visar dem:

| Filter | Vad det riktar sig mot | Vem som tillämpar det |
| --- | --- | --- |
| [Bilder](#images) | Kända bedrägeribilder | RaidProtect |
| [Filer](#files) | Nekade filändelser, som `.exe` | RaidProtect |
| [Länkar](#links) | Alla länkar, eller bara de farliga | Discord för blockeringen, RaidProtect för analysen |
| [Meddelanden](#rules) | Ord, regex och färdiga regler | Discord, och RaidProtect med <PremiumTag /> |
| [Andra servrar](#servers) | Inbjudningar, vidarebefordrade meddelanden och servertaggar | RaidProtect, eller Discord om alla inbjudningar nekas |
| [Medlemsprofiler](#profile) | Namn som är problematiska | Discord, och RaidProtect med <PremiumTag /> |
| [Discords filter](#discord) | Spam, nämningsspam och flaggade ord | Discord |

## <BotIcon name="Settings" />Ställ in Automod {#config}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Skydd**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Automod**”.
4. Klicka på ”**Konfigurera**” bredvid filtret som ska ställas in.

<Settings start="automod" />

Så länge ett filter är inaktiverat påminner botten av skärmen om det: ”**Filtret är inaktiverat**: reglerna ovan gäller inte”, med en knapp ”**Aktivera**”. Om du lämnar skärmen för ett filter som du har ändrat utan att aktivera det erbjuder RaidProtect att aktivera det innan du går (”**Låt vara avstängd**” är förvalt).

## <BotIcon name="ScamLens" />Bedrägeribilder {#images}

Filtret **Bilder** är **aktivt som standard**, utan att du ställer in något.

<FeatureCard icon="ScamLens" to="/docs/features/scam-images">

ScamLens tar bort kända bedrägeribilder (kryptobedrägerier, falska giveaways, falska kasinokampanjer) och sanktionerar deras författare. Läs om hur det fungerar, valet av sanktion och bildkatalogen.

</FeatureCard>

## <BotIcon name="Rules" />Filändelser {#files}

Filtret **Filändelser** raderar filer vars ändelse är nekad. Du kan blockera vissa ändelser (svartlista) eller bara tillåta vissa (vitlista), på hela servern eller kanal för kanal.

- Ditt team (behörigheterna **Hantera server** eller **Hantera meddelanden**) berörs aldrig.
- Filer i ett vidarebefordrat meddelande räknas också.
- En tråd följer sin kanals regler.

### Konfiguration {#files-config}

<SettingsPath to={['Skydd', 'Automod', 'Filer']} />

1. Aktivera filtret med omkopplaren uppe till höger.
2. Under ”**Hela servern**” väljer du ett läge: ”**Avaktiverad**”, ”**Svartlista**” eller ”**Vitlista**”.
3. Kryssa i **grupper**: Körbara filer, Bilder, Videor, Ljud, Arkiv, Dokument.
4. Vid behov skriver du in andra ändelser avgränsade med kommatecken, till exempel `exe, msi`. Punkten är valfri.

En regel accepterar högst 50 egna ändelser, utöver grupperna.

<Settings start="files" />

:::warning
En vitlista utan filändelser godtar inga filer: varje fil som skickas raderas.
:::

### Regler per kanal och kategori {#files-channels}

Väljaren ”**Lägg till, ändra eller ta bort en kanal**” används till allt:

- **Lägga till en regel**: välj ”**Lägg till en kanal**” och sedan en kanal, en tråd eller en kategori. En kategoriregel gäller alla dess kanaler.
- **Ändra en regel**: välj en kanal som redan är inställd.
- **Ta bort en regel**: välj läget ”**Ta bort**”.

Reglerna läggs ihop: en ändelse som ingen regel nämner går igenom alla regler. Om flera regler nämner samma ändelse avgör **den mest specifika**: kanal, sedan kategori, sedan server. Till exempel går en `.exe` som är tillåten i en kanal igenom trots serverns svartlista.

| | Gratis | <PremiumTag /> |
|---|---|---|
| **Regler per kanal** | 1 (den första kanalen som ställs in) | 20 kanaler eller kategorier |
| **Kategoriregel** | Nej | Ja |

Utan Premium sparas de överskjutande reglerna men är inaktiva.

### Korrupta filer {#files-disguised}

En fil som döpts om för att se ut som en bild eller en video (en `.exe` omdöpt till `.png`) upptäcks: Discord kan inte läsa den som en riktig bild.

En vitlista nekar den alltid. Alternativet ”**Neka alltid korrupta filer**” raderar den också i alla kanaler, även utan vitlista.

### Sanktion {#files-sanction}

Varje nekad fil raderas tillsammans med sitt meddelande. Under ”**Sanktion för raderade meddelanden**” väljer du dessutom en sanktion för den som skrev det, eller ”**Bara meddelandet raderas**”. Sanktionen tillämpas högst en gång per minut och medlem.

Varje raderat meddelande noteras i dina [modereringsloggar](./moderation.mdx#logs), med filen, kanalen och den ändelse som orsakade det. Sanktionerna visas i [sanktionshistoriken](./sanctions.mdx) med orsaken ”Fil med nekad ändelse”.

### Undantag {#files-ignored}

Längst ned på skärmen klickar du på ”**Ändra**” bredvid ”**Undantag**” för att välja de roller och medlemmar vars filer alltid släpps igenom, högst 25 för varje väljare. För en kanal ger du den hellre [sin egen regel](#files-channels).

## <BotIcon name="Search" />Länkar {#links}

Skärmen **Länkar** samlar allt som rör länkar som postas i meddelanden. Två sätt:

- **[Blockera länkar](#links-block)**: alla länkar nekas, utom dem du tillåter.
- **[Analysera länkar](#links-scan)**: länkarna går igenom, och RaidProtect raderar bara de problematiska.

Du kan aktivera båda: analysen kontrollerar då det som blockeringen släpper igenom (undantagna roller och kanaler, tillåtna domäner). En enda lista med [tillåtna domäner](#links-domains) gäller för båda.

<SettingsPath to={['Skydd', 'Automod', 'Länkar']} />

<Settings start="links" />

### Blockera länkar {#links-block}

Discord nekar varje meddelande som innehåller en länk, före sändning, utom till dina [tillåtna domäner](#links-domains) och [GIF-sajter](#links-gifs).

Det är den [färdiga regeln](#rules-catalog) ”**Länkar**” bland Meddelanden: den har samma inställningar (undantag, meddelande till författaren, sanktion) och skickas till Discord när du klickar på ”**Spara**”.

#### GIF {#links-gifs}

En GIF som väljs i Discord är egentligen en länk. Därför släpper regeln igenom **Tenor**, **Klipy**, **Giphy** och **Imgur**. Vill du blockera någon av de sajterna avmarkerar du den under ”**Tillåtna GIF- och bildsajter**” och sparar sedan.

### Länkanalys {#links-scan}

RaidProtect följer varje postad länk till dess mål, även förkortad eller skriven utan `https://`, och jämför den med listor över skadliga sajter. Redigerade meddelanden kontrolleras också. Analysen är inaktiverad som standard.

<SettingsPath to={['Skydd', 'Automod', 'Länkar', 'Länkanalys']} />

1. Aktivera analysen med omkopplaren uppe till höger.
2. Under ”**Raderade länkar**” kryssar du i vad RaidProtect raderar.
3. Under ”**Åtgärd**” väljer du vad som sedan händer.

<Settings start="linkScan" />

| Typ av länk | Vad den omfattar | Från början |
| --- | --- | --- |
| **Farliga länkar** | Nätfiske, bedrägeri, virus eller IP-loggare, som sparar medlemmarnas IP-adress. | Raderas |
| **Misstänkta länkar** | Imiterar en känd sajt eller omdirigerar på ett ovanligt sätt. Utan bevis: sajten kan vara ärlig. | Flaggas |
| **Vuxenwebbplatser** | Pornografi och erotik. | Släpps igenom |
| **Chockerande webbplatser (gore)** | Verkligt våld, skador. | Släpps igenom |
| **Spel om pengar** <PremiumTag /> | Kasinon och nätbetting. | Släpps igenom |
| **Dejtingsajter** <PremiumTag /> | Tinder, Badoo, Meetic och andra dejtingsajter. | Släpps igenom |
| **Piratkopiering** <PremiumTag /> | Filmer, serier, spel och program som delas olagligt. | Släpps igenom |
| **Förkortade länkar och omdirigeringar** <PremiumTag /> | bit.ly och andra, eller en länk som leder till en annan sajt. | Släpps igenom |

- En farlig eller misstänkt länk som du **avmarkerar** flaggas ändå för ditt team.
- Vuxenwebbplatser och chockerande webbplatser är fortsatt tillåtna i **18+-kanaler**.
- En **förkortad länk** följs alltid: om den leder till en farlig sajt behandlas den som en farlig länk, utan Premium.

### Åtgärd {#links-action}

Åtgärden gäller alla ikryssade länkar:

- ”**Bara meddelandet raderas**”: meddelandet försvinner, utan sanktion.
- ”**Radera och skicka en avisering**”: meddelandet försvinner, och ditt team väljer sanktion från [aviseringen](#links-alerts).
- **En sanktion**: meddelandet försvinner och författaren sanktioneras automatiskt, med den varaktighet du väljer. En medlem får högst en sanktion per minut.

Avsändaren till ett raderat meddelande får veta det i kanalen genom ett kort meddelande som tas bort efter 8 sekunder. Du kan stänga av det under ”**Aviseringar**”.

### Aviseringar {#links-alerts}

Varje avisering är en [anmälan](./reports.md): den visar länken, adressen den leder till och orsaken. Ditt team tar hand om den och kan sedan:

- välja en sanktion,
- radera meddelandet med ”**Radera meddelandet**” (behörigheten **Hantera meddelanden**),
- släppa igenom sajten i framtiden med ”**Tillåt den här domänen**” (behörigheten **Hantera server**).

Aviseringarna kommer till din [anmälningskanal](./reports.md#config-channel), eller till dina modereringsloggar om du inte har någon. Klicka på ”**Ändra**” bredvid ”**Aviseringar**” för att välja en annan kanal, rollen som ska nämnas, eller att inte nämna någon. En nämning skickas högst var 5:e minut.

### Tillåtna domäner {#links-domains}

Samma lista gäller för blockeringen och för analysen, underdomäner inräknade. Skriv domäner som `exempel.se`, en per rad eller kommaseparerade. Varje ändring gäller direkt.

Analysen raderar aldrig en tillåten domän, men den är fortfarande vaksam:

- om den finns i en lista över skadliga sajter får du en avisering,
- om den omdirigerar till en annan sajt är det målet som kontrolleras.

**Gränser:** 25 domäner, 100 med <PremiumTag />.

### Inbjudningar {#links-invites}

Discord-inbjudningar ställs in i [Andra servrar](#servers), och skärmen Länkar påminner om vad som händer med dem. När ”**Blockera länkar**” är aktivt:

- om Andra servrar sorterar dem med en lista släpper blockeringen igenom dem och dina listor avgör,
- annars blockeras de som andra länkar.

Alternativet ”**Blockera även inbjudningar**”, i regeln Länkar, nekar alla inbjudningar, även de som dina listor godkänner.

### Testa en länk {#links-test}

Längst ned på analysskärmen klickar du på ”**Testa en länk**” och klistrar in adressen: RaidProtect följer den och berättar vad den skulle göra, utan att radera något.

### Undantag {#links-ignored}

Som standard kontrollerar analysen varken ditt team (behörigheterna **Hantera server** eller **Hantera meddelanden**) eller botar. Under ”**Undantag**” kan du:

- inkludera dem, utom serverns ägare,
- välja kanaler, roller och medlemmar vars länkar alltid går igenom.

En bot sanktioneras aldrig, bara dess meddelande raderas.

### Avancerade inställningar <span className="badge-premium">Premium</span> {#links-advanced}

Med <PremiumTag /> har varje länktyp sin egen åtgärd: flagga, radera, radera och avisera, eller radera och sanktionera. Du väljer också vilka teman som är tillåtna i 18+-kanaler.

## <BotIcon name="Custom" />Meddelanden {#rules}

Reglerna för **Meddelanden** blockerar ord, regex (textmönster) eller RaidProtects [färdiga regler](#rules-catalog). Precis som [Discords filter](#discord) går de via Discords AutoMod: meddelandet blockeras innan det skickas.

Discord tillåter bara **6 ordregler per server**. RaidProtect lägger alla dina regler där, upp till **25 regler**. ”**Plats hos Discord**” visar hur många av de 6 som används, inklusive andra administratörers eller andra botars. Med <PremiumTag /> [tillämpar RaidProtect själv](#rules-raidprotect) de regler som inte ryms där.

<SettingsPath to={['Skydd', 'Automod', 'Meddelanden']} />

<Settings start="contentRules" />

### Lägg till en regel {#rules-add}

Välj regeltyp i menyn ”**Lägg till en regel…**”:

| Typ | Vad regeln blockerar |
| --- | --- |
| **Ordlista** | Meddelanden som innehåller något av orden eller uttrycken, ett per rad. |
| **Regex** | Meddelanden där någon av regexerna hittar en träff, en regex per rad. För vana användare: en dåligt skriven regex blockerar vanliga meddelanden. |
| **Omnämnanden** | Omnämnanden av medlemmar och roller i ett meddelande: alla utom de valda, eller bara de valda. |
| **Färdig regel** | Se [Färdiga regler](#rules-catalog). |

- **Jokertecken:** `ord*` blockerar det som börjar med ”ord”, `*ord*` allt som innehåller det.
- **Ord och regex tillsammans:** en ordregel kan också få regex, och tvärtom. Dess skärm har en rad ”**Blockerade ord**” och en rad ”**Regex**”, och den blockerar meddelandet så fort någon av dem hittar något.
- **Omnämnanden:** pingen i ett svar går alltid igenom, och `@everyone` och `@here` berörs inte.
- **Exempel:** ett meddelande som ska blockeras rekommenderas, för [kontrollerna](#rules-checks).

Över 25 regler för meddelanden måste du ta bort en för att lägga till en annan.

<details>
<summary>Regelgränser och regex-syntax</summary>

| Del | Gräns |
| --- | --- |
| **Blockerade ord** | 1 000 per regel, högst 60 tecken var |
| **Regex** | 10 per regel, högst 260 tecken var |
| **Medlemmar och roller i en Omnämnanden-regel** | 25 medlemmar och 25 roller |
| **Tillåtna ord** | 100 per regel, högst 60 tecken var |
| **Undantag** | 25 roller och 25 kanaler eller kategorier |
| **Exempel** | 10 meddelanden som ska blockeras och 10 som ska släppas igenom |

Regex skrivs i Discords dialekt (Rust): utan lookahead, lookbehind eller bakåtreferenser. Testa dem först på [regex101](https://regex101.com/?flavor=rust). En regex som Discord skulle neka flaggas före sparandet, med det problematiska stycket.

</details>

### Färdiga regler {#rules-catalog}

RaidProtect skriver och underhåller de här reglerna åt dig:

| Regel | Vad den blockerar |
| --- | --- |
| **Inbyggda emojis** | Unicode-emojis (😀, 🎉…), flaggor inräknade. Servrarnas anpassade emojis går igenom, liksom de du lägger till under ”**Tillåtna emojis**”. |
| **Tillåtna alfabet** | Meddelanden som skrivs med ett annat alfabet än de valda (latinskt, kyrilliskt, grekiskt, hebreiskt, arabiskt, koreanskt, japanskt, kinesiskt, thailändskt, indiskt). Siffror, skiljetecken och emojis går alltid igenom. |
| **Zalgo** | Text som är överlastad med staplade accenter och som flödar över på meddelandena runt omkring. |
| **Osynliga tecken** | Osynliga mellanslag som används för att kringgå filter eller skicka tomma meddelanden. |
| **Länkar** | Meddelanden som innehåller en länk, även dolda länkar och länkar skrivna utan `https://` till de domänändelser som oftast används av bedrägerier (`.top`, `.cfd`, `.sbs`, `.xin` …). |
| **Inbjudningar** | Alla Discord-inbjudningar, utom din servers egen anpassade adress. |
| **Formatering** | Den valda formateringen: stora rubriker, liten text, citat, listor, kodblock, spoilers, dolda länkar. |

Två av de här reglerna aktiveras också på annat håll i Automod:

- **Länkar**, från skärmen [Länkar](#links-block). Den följer dina [tillåtna domäner](#links-domains) och släpper igenom [GIF](#links-gifs), om du inte avmarkerar deras sajt.
- **Inbjudningar**, med läget ”**Alla nekas**” i [Andra servrar](#servers-working).

När en regel har en ny version säger raden ”**Version**” det. Utan Premium klickar du på ”**Uppdatera**”. Med <PremiumTag /> går den över till den senaste versionen av sig själv.

### En regels inställningar {#rules-settings}

Klicka på en regel i ”**Ändra en regel…**” för att ställa in:

| Inställning | Effekt |
| --- | --- |
| ”**Tillåtna ord & Undantag**” | De ord, roller och kanaler som regeln släpper igenom. |
| ”**Namn, meddelande och orsak**” | Regelns namn, meddelandet som visas för författaren till det blockerade meddelandet i stället för Discords, och orsaken som bifogas sanktionerna. |
| ”**Sanktion**” | RaidProtect-sanktionen som tillämpas när regeln blockerar ett meddelande. En ny regel börjar med en timeout på 10 minuter. ”**Ingen, bara blockerat meddelande**” sanktionerar inte. |
| ”**Exempel**” | Meddelanden som regeln ska blockera, och andra, liknande, som den ska släppa igenom. När ett meddelande som ska släppas igenom blockeras citerar skärmen ordet eller regexen som orsakade det. |

- **Tillåtna ord:** de utlöser aldrig regeln, även om de innehåller ett blockerat ord. Jokertecknen `*` accepteras. Reglerna Zalgo, Osynliga tecken och Formatering har inga.
- **Undantag:** välj roller och kanaler eller kategorier, högst 25 av varje. En kategori omfattar alla sina kanaler. En enskild medlem kan inte undantas. Discord accepterar 20 roller per regel: över det måste regeln [tillämpas av RaidProtect](#rules-raidprotect).
- **Eget meddelande för en regel:** det kostar en av Discords 6 regler, som bara delas med regler som har samma meddelande.
- **Flera regler på samma meddelande:** den tyngsta sanktionen tillämpas.

### Se var en regel tillämpas {#rules-placement}

Under regelns beskrivning säger en rad det:

- ”**Discord, regeln Meddelanden**”: Discord tillämpar den.
- ”**RaidProtect**”: RaidProtect tillämpar den, med <PremiumTag />.
- ”**Tillämpas inte**”, med orsaken: Discords 6 regler är fulla, för många undantag, eller ett mönster som Discord inte kan läsa.

När Discords 6 regler är fulla går platserna till de äldsta reglerna. Utan Premium flaggar listan det: inaktivera en regel som kan vänta, så går dess plats till nästa vid sparandet.

### Regler som tillämpas av RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

<PremiumCard only compact>

En regel som inte ryms hos Discord tillämpas av RaidProtect, med samma ord, samma undantag och samma sanktion. Det gäller när:

- Discords 6 ordregler är fulla,
- regeln undantar fler än 20 roller,
- Discord inte kan läsa dess mönster,
- en [profilregel](#profile-raidprotect) har egna undantag, eller serverns profilregel tillhör en administratör eller en annan bot.

Discord blockerar ett meddelande innan det skickas. RaidProtect raderar det direkt efteråt och kontrollerar även redigerade meddelanden. Medlemmar som har behörigheten **Administratör** eller **Hantera server** berörs aldrig, precis som hos Discord.

”**Körningsbudget**”, överst i listan, visar hur stor del som redan används av de här reglerna. En regel som skulle överskrida den nekas: gör den lättare, eller inaktivera en annan. Om en regel blir för tung att kontrollera stoppar RaidProtect den och dess skärm säger det: ändra dess mönster för att starta den igen.

Om servern förlorar Premium behålls reglerna men tillämpas inte längre.

</PremiumCard>

### Kontroller innan du sparar {#rules-checks}

Innan du sparar testar RaidProtect varje regel:

- **På dina exempel**, vid varje ändring: den ska blockera meddelandena som ska blockeras och släppa igenom de andra.
- **På vanliga meddelanden och namn**, på flera språk. Om den skulle blockera en märkbar andel varnar RaidProtect dig med exempel, och nekar sparandet över en gräns.
- **Mot de andra reglerna**: en regel som skulle blockera alla meddelanden, eller som redan finns som dubblett, nekas.

En regel som måste rättas hindrar sparandet: skärmen säger vilken och varför.

### Spara {#rules-save}

Dina ändringar väntar tills du klickar på ”**Spara**”: de skickas då till Discord på en gång. ”**Förkasta ändringarna**” går tillbaka till den senast sparade versionen. Automod-skärmen påminner om osparade ändringar, med vem som gjort dem.

:::warning
RaidProtect behöver behörigheten **Hantera server** för att skapa sina AutoMod-regler, och **Tidsgränsa medlemmar** för att ge timeouts.
:::

### Andra administratörers regler {#rules-adopt}

RaidProtect ändrar inte ordregler som skapats av en administratör eller en annan bot. De listas under ”**Andra administratörers regler**”.

Välj en i ”**Ta över en regel…**” för att hantera den från RaidProtect: den blir en enda regel, med sina ord, regex, undantag och meddelande, och originalet raderas när RaidProtects regler har skapats.

Om en övertagen regel inte får plats hos Discord varnar skärmen för att originalet raderas utan att ersättas: gör plats åt den, eller ta bort den för att behålla originalet.

## <BotIcon name="Invite" />Andra servrar {#servers}

Filtret **Andra servrar** kontrollerar allt som leder till andra Discord-servrar: **inbjudningar**, **vidarebefordrade meddelanden**, **kanallänkar** och **evenemangslänkar**, samt de **servertaggar** som dina medlemmar visar. Det stoppar vild reklam och konkurrerande eller skadliga servrar, utan att beröra dina partners.

### Hur fungerar det? {#servers-working}

Tre beteenden ställs in var för sig:

| Beteende | Vad som händer om det nekas |
|---|---|
| **Inbjudan** | Meddelandet som innehåller inbjudan raderas. |
| **Vidarebefordrat meddelande eller kanallänk** | Meddelandet som vidarebefordrats från den servern, eller som innehåller en länk till någon av dess kanaler eller evenemang, raderas. |
| **Visad servertagg** | Medlemmen sätts i **karantän** med [Jail-rollen](./sanctions.mdx#jail). Den hävs så fort medlemmen tar bort taggen. |

Vart och ett följer ett av de här lägena:

| Läge | Effekt |
|---|---|
| ”**Avaktiverad**” | Inget filtreras. |
| ”**Svartlista**” | Servrarna i listan nekas, de andra går igenom. |
| ”**Vitlista**” | Bara servrarna i listan går igenom, alla andra nekas. |
| ”**Alla nekas**”, bara för inbjudningar | Discord nekar varje inbjudan före sändning, utan hänsyn till dina listor. Det är den [färdiga regeln](#rules-catalog) ”**Inbjudningar**”. |

**Vad som läses.** Inbjudningslänkar med `ptb.` och `canary.` räknas också. Inbjudningar dolda i en embed, en komponent eller ett vidarebefordrat meddelande läses, liksom meddelanden som redigeras i efterhand.

**Vad som alltid går igenom.** Din egen server, via vilken som helst av dess inbjudningar, samt inbjudningar och taggar för RaidProtects servrar. Ditt team (behörigheterna **Hantera server** eller **Hantera meddelanden**) berörs aldrig.

### Konfiguration {#servers-config}

<SettingsPath to={['Skydd', 'Automod', 'Andra servrar']} />

Aktivera filtret med omkopplaren uppe till höger och välj sedan ett läge för varje beteende.

<Settings start="serverRefs" />

:::tip
Om du bara vill tillåta dina partners inbjudningar ställer du in ”**Inbjudan**” på ”**Vitlista**” och lägger till dina partners på vitlistan. En tom vitlista nekar alla inbjudningar till andra servrar.
:::

### Serverlistor {#servers-lists}

<SettingsPath to={['Skydd', 'Automod', 'Andra servrar', 'Listor']} />

Skärmen samlar, uppifrån och ned, svartlistan och dess två [omkopplare](#servers-switches), vitlistan och dess två omkopplare, och därefter [vän- och gruppinbjudningarna](#servers-private). Varje lista har sin väljare, ”**Svartlista**” och ”**Vitlista**”, med antalet servrar den innehåller.

1. Välj ”**Lägg till servrar**” i listans väljare.
2. Klistra in en eller flera giltiga inbjudningar (till exempel `discord.gg/exempel`), avgränsade med kommatecken, mellanslag eller radbrytningar.

RaidProtect läser där varje servers namn och ID. Enbart ett ID accepteras inte. En ogiltig eller utgången inbjudan flaggas utan att blockera de andra. En server som redan finns i den andra listan byter lista.

För att ta bort servrar markerar du dem i väljaren för deras lista.

**Gränser:** 25 servrar per lista, 50 per lista med <PremiumTag />. En andra väljare visar resten av listan över 25 servrar. Utan Premium är den nedtonad och anger de 25 extra platserna. En server som går tillbaka till gratis behåller sina poster.

#### Listornas reglage {#servers-switches}

Fyra omkopplare kompletterar listorna utan att ta någon plats. Var och en läses som en post i sin lista: ”**Inkludera**” lägger till den, ”**Ta bort**” tar bort den.

| Omkopplare | Lista | Effekt på inbjudningar |
|---|---|---|
| ”**18+-servrar**” | Svart | Nekar inbjudningar till en server som Discord markerat 18+. |
| ”**Servrar med färre än 1 000 medlemmar**” | Svart | Nekar inbjudningar till små servrar. |
| ”**Verifierade servrar**” | Vit | Accepterar inbjudningar till en server som verifierats av Discord (varumärken, utgivare, skapare) och Discords officiella servrar, som Discord Town Hall och Discord Developers. |
| ”**Servrar med fler än 10 000 medlemmar**” | Vit | Accepterar inbjudningar till stora servrar. |

Svartlistans omkopplare gäller bara om ”**Inbjudan**” är på svartlista, och vitlistans bara om den är på vitlista. En omkopplare utan effekt anger det under sitt namn.

Vidarebefordrade meddelanden, kanallänkar och taggar bär bara serverns ID: medlemsgränserna och 18+ berör dem inte. De verifierade servrarna gäller däremot också för de andra beteenden som ställts in på vitlista.

Med <PremiumTag /> kan de två medlemsgränserna anpassas: knappen ”**Konfigurera**” ersätter ”**Inkludera**” och öppnar ett fönster där du kryssar i omkopplaren och skriver antalet medlemmar (upp till 1 000 000). Lämnas den tom återgår gränsen till sitt standardvärde, 1 000 för små servrar och 10 000 för stora.

#### Vän- och gruppinbjudningar <span className="badge-premium">Premium</span> {#servers-private}

En vän- eller privat gruppinbjudan leder inte till någon server. Längst ned på listskärmen ställer väljaren ”**Vän- och gruppinbjudningar**” in deras öde separat, så fort läget ”**Inbjudan**” inte står på ”**Avaktiverad**”:

- ”**Följ listan**” *(standard)*: de släpps igenom på svartlista och raderas på vitlista.
- ”**Alltid tillåtna**”: godkänns, oavsett lista.
- ”**Alltid raderade**”: raderas, oavsett lista.

Utan Premium följer de alltid listan.

### Sanktion {#servers-sanction}

Varje nekat meddelande raderas. Under ”**Sanktion för raderade meddelanden**” väljer du dessutom en sanktion för den som skrev det, eller ”**Bara meddelandet raderas**”. För en timeout, en jail eller en ban väljer du också dess varaktighet.

Sanktionen tillämpas högst en gång per minut och medlem: en medlem som klistrar in flera inbjudningar i rad sanktioneras bara en gång.

Om [Discords AutoMod](./anti-spam.mdx#automod) redan har blockerat meddelandet finns inget att radera: vi tillämpar vår sanktion bara om den är hårdare än Discords.

### Undantag {#servers-ignored}

Skärmen ”**Undantag**” samlar det som filtret alltid släpper igenom, högst 25 för varje väljare. De berörda meddelandena raderas eller sanktioneras inte:

- ”**Ignorerade kanaler och kategorier**”: alla meddelanden i de kanalerna, deras trådar och kanalerna i de kategorierna. Till exempel din partnerskapskanal. Nyhetskanaler och forum kan också väljas.
- ”**Ignorerade roller**”: alla meddelanden från en medlem som har en av de rollerna.
- ”**Ignorerade medlemmar**”: alla meddelanden från de medlemmarna. Praktiskt för en teammedlem som postar dina partners inbjudningar utan att ha behörigheten Hantera meddelanden.

Kontrollen av den **visade servertaggen** förblir aktiv i ignorerade kanaler: den riktar sig mot medlemmen, inte mot kanalen där hen skriver.

### Loggar {#servers-logs}

Varje sanktion och varje karantän noteras i dina [modereringsloggar](./moderation.mdx#logs), med berörd server och kanal. Ett meddelande som raderats utan sanktion (”**Bara meddelandet raderas**”) noteras också.

Sanktionerna visas i [sanktionshistoriken](./sanctions.mdx), med en av de här orsakerna:

- ”Inbjudan till en nekad server”,
- ”Vän- eller gruppinbjudan nekad” <PremiumTag />,
- ”Vidarebefordrat meddelande eller kanallänk från en nekad server”,
- ”Tagg från en nekad server”.

## <BotIcon name="User" />Medlemsprofiler {#profile}

Reglerna för **Medlemsprofiler** upptäcker problematiska namn: symboler för att hamna överst i medlemslistan, stiliserade bokstäver, andra alfabet, eller ord och regex som du väljer.

Medlemmen **sätts i karantän av Discord**: så länge namnet matchar kan hen varken skriva, reagera eller gå med i en röstkanal. Karantänen hävs så fort namnet ändras.

Discord accepterar bara **en profilregel per server**, med högst 10 regex och 1 000 ord. RaidProtect lägger alla dina profilregler där, upp till **10 regler**: ”**Discords profilregel**” visar den använda platsen. Med <PremiumTag /> [tillämpar RaidProtect själv](#profile-raidprotect) de som inte ryms där.

<SettingsPath to={['Skydd', 'Automod', 'Medlemsprofiler']} />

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

Två inställningar gäller för alla dina profilregler. De väljs överst på skärmen ”**Medlemsprofiler**”:

| Inställning | Effekt |
| --- | --- |
| ”**Undantagna roller**” | Deras medlemmar sätts aldrig i karantän på grund av sitt namn. Högst 20 roller. |
| ”**Namnbytesroll**” | Ges till medlemmar som satts i karantän och tas bort så fort namnet är rättat. Med behörigheten **Ändra smeknamn** kan de rätta sitt namn själva. ”**Skapa en åt mig**” skapar en roll som bara har den behörigheten. |

:::warning
För att ge namnbytesrollen behöver RaidProtect behörigheten **Hantera roller**, och dess roll måste ligga ovanför namnbytesrollen. En roll som har moderationsbehörigheter, eller som hanteras av en integration, ges aldrig. Skärmen varnar om det finns ett problem.
:::

### En regels inställningar {#profile-settings}

Klicka på en regel i ”**Ändra en regel…**” för att ställa in dess namn, orsak, tillåtna ord och, för en ord- eller regexregel, dess exempel.

En ord- eller regexregel kan också ange en ”**Extra sanktion**” utöver karantänen, med orsaken som skäl. ”**Ingen, bara karantän**” sanktionerar inte. De färdiga reglerna sätter i karantän, utan sanktion.

Profilreglerna går via samma [kontroller](#rules-checks) och samma [sparande](#rules-save) som reglerna för meddelanden.

### Automatiskt namnbyte <span className="badge-premium">Premium</span> {#profile-rename}

Med <PremiumTag /> kan RaidProtect själv rätta namnet på en medlem som satts i karantän, vilket häver karantänen. Omkopplaren ”**Automatiskt namnbyte**” finns på skärmen för var och en av de tre färdiga reglerna:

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

Med <PremiumTag /> kan en profilregel ha egna undantagna roller, utöver dem som gäller för alla regler: klicka på ”**Ändra**” bredvid ”**Tillåtna ord & Undantag**” på regelns skärm. Discord kan inte göra det, så RaidProtect tillämpar den regeln själv, liksom de som inte ryms i Discords profilregel.

Medlemmarnas namn kontrolleras när de kommer och vid varje ändring. Ett nekat namn sätter medlemmen i karantän med [Jail-rollen](./sanctions.mdx#jail), och den hävs så fort namnet inte längre är problematiskt. Utan konfigurerad Jail-roll sätter de här reglerna ingen i karantän: skärmen anger det.

### En administratörs profilregel {#profile-adopt}

Om en administratör eller en annan bot redan har skapat serverns profilregel tar den den enda platsen: dina regler ryms inte där så länge den finns. Med <PremiumTag /> [tillämpar RaidProtect dem](#profile-raidprotect) ändå.

För att ta över den väljer du den i ”**Ta över regeln…**”:

- dess ord och regex blir dina regler,
- dess undantagna roller blir de för alla dina profilregler,
- originalet raderas vid sparandet, strax före RaidProtects regel skapas.

## <BotIcon name="Discord" />Discords filter {#discord}

**Discords filter** är de tre filtren i Discords AutoMod, som ställs in från RaidProtect. Discord tillämpar dem själv: meddelandet blockeras innan det skickas, och ingen ser det.

- **Nämningsspam**: blockerar ett meddelande som nämner för många medlemmar och roller på en gång.
- **Spam**: blockerar meddelanden som Discord känner igen som spam. Discord avgör själv vad som räknas som spam.
- **Flaggade ord**: blockerar orden i de listor som Discord håller uppdaterade.

<SettingsPath to={['Skydd', 'Automod', 'Discords filter']} />

Välj ett filter och aktivera det sedan med dess omkopplare. Ett filter som aldrig ställts in startar inaktiverat. RaidProtect behöver behörigheten **Hantera server** för att skapa och ändra Discords AutoMod-regler.

### Nämningsspam {#discord-mentions}

- ”**Nämningar per meddelande**”: välj högst 5, 10, 15, 20, 30 eller 50 nämningar per meddelande (20 som standard), eller klicka på ”**Anpassat**” för valfritt tal från 1 till 50. Varje medlem och varje roll räknas en gång.
- ”**Upptäckt av nämningsraider**”: Discord upptäcker också nämningar som skickas i skur över flera meddelanden. Den är aktiverad som standard.

### Flaggade ord {#discord-words}

- ”**Discords listor**”: kryssa i de listor som ska blockeras, ”**Svordomar**”, ”**Sexuellt innehåll**” och ”**Förolämpningar och okvädningsord**”. De två sista är ikryssade som standard.
- ”**Tillåtna ord**”: ord som aldrig blockeras, även om de finns i en lista. Ett ord per rad eller kommaseparerade, högst 60 tecken per ord och högst 1 000 ord. Discords jokertecken `*` fungerar.
- ”**Mest blockerade ord**” <PremiumTag />: de 20 orden i Discords listor som har blockerat flest meddelanden de senaste 30 dagarna. Välj dem i ”**Tillåt**” för att lägga till dem i dina tillåtna ord. RaidProtect sparar bara ordet, aldrig meddelandet.

#### Ord som RaidProtect tillåter {#discord-allowed-words}

Discords listor blockerar vissa ord av misstag på serverns språk. Alternativet ”**Ord som RaidProtect tillåter**” släpper igenom dem: på franska tillåter en lista ”retard” och alla dess former. Kryssa i det i fönstret för tillåtna ord.

RaidProtect håller de här listorna uppdaterade: de följer den senaste versionen med <PremiumTag />, eller när du klickar på ”**Uppdatera reglerna**” utan Premium.

### Gemensamma inställningar {#discord-common}

Varje filter har sina egna inställningar:

| Inställning | Effekt |
|---|---|
| ”**Undantag**” | De roller (högst 20) och kanaler eller kategorier (högst 25) som filtret släpper igenom. En kategori omfattar alla sina kanaler. Discord tillåter inte att en enskild medlem undantas. |
| ”**Meddelande till avsändaren**” | Meddelandet som Discord visar för avsändaren av det blockerade meddelandet. Lämna tomt för att inte visa något. |
| ”**Aviseringskanal**” | Kanalen där Discord postar en avisering med det blockerade meddelandet. Utan kanal skickas ingen avisering. |
| ”**Sanktion**” | RaidProtect-sanktionen som tillämpas när Discord blockerar ett meddelande: varning, timeout (10 minuter som standard), jail, kick, softban eller ban. ”**Ingen, bara blockerat meddelande**” sanktionerar inte. |

Ändringarna skickas till Discord när du sparar.

### Regler som redan finns i Discord {#discord-existing}

Discord godtar bara ett filter av varje typ per server. Om du redan har ställt in ett i serverns inställningar tar RaidProtect över det med dess inställningar och namn: det ändrar det och ersätter det aldrig.

## Vanliga frågor {#faq}

### Hur blockerar jag länkar på min Discord-server?

I `/settings` > Skydd > Automod > Länkar aktiverar du ”**Blockera länkar**”, lägger till dina [tillåtna domäner](#links-domains) och sparar. Vill du släppa igenom länkar och bara radera de farliga aktiverar du i stället [länkanalysen](#links-scan).

### Hur förbjuder jag ord på Discord?

I `/settings` > Skydd > Automod > Meddelanden lägger du till en regel ”**Ordlista**”, skriver ett ord per rad och sparar. Discord blockerar då meddelandet före sändning. För förolämpningar och sexuellt innehåll kan du också aktivera Discords färdiga listor i [Flaggade ord](#discord-words).

### Hur blockerar jag inbjudningar till andra Discord-servrar?

Aktivera filtret [Andra servrar](#servers) och ställ in ”**Inbjudan**” på ”**Alla nekas**”: Discord nekar då varje inbjudan före sändning. För att släppa igenom vissa servrar väljer du ”**Vitlista**” och lägger till dem i listan.

### Vad är skillnaden mellan Discords AutoMod och RaidProtects Automod?

Discords AutoMod är inbyggd i Discord och blockerar ett meddelande före sändning. RaidProtects Automod ställer in de filtren åt dig och lägger till egna: bedrägeribilder, filändelser, länkanalys och sortering av inbjudningar. RaidProtect raderar då meddelandet direkt efter sändning.

### Varför blockerar AutoMod inte ett meddelande?

Discord riktar sig aldrig mot medlemmar som har behörigheten Administratör eller Hantera server: testa med ett konto utan de behörigheterna. Kontrollera sedan att du har klickat på ”**Spara**”, att rollen eller kanalen inte finns bland undantagen och att regeln inte är markerad ”[**Tillämpas inte**](#rules-placement)”.

### Är RaidProtects Automod gratis?

Ja, alla filter kan användas gratis. [Premium](/premium) ger främst högre gränser (domäner, servrar, regler per kanal), fler typer av länkar att radera, automatiskt namnbyte och regler som inte ryms hos Discord.

### Kan mina partners fortfarande dela sin inbjudan?

Ja. Lägg till dem på vitlistan för filtret Andra servrar, eller låt dem stå utanför svartlistan. Du kan också [ignorera kanalen](#servers-ignored) där du publicerar dina partnerskap.

### Vad händer när en medlem tar bort den nekade taggen?

Karantänen hävs automatiskt.

### Filtreras moderatorerna?

Nej. Medlemmar som har behörigheten Hantera server eller Hantera meddelanden berörs aldrig av filtret Andra servrar.
