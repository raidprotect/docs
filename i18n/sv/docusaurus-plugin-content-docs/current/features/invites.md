---
title: "Discord-inbjudningar: spårning, gräns och rensning"
heading: "Inbjudningar: spåra, skapa och rensa dem"
sidebar_label: Inbjudningar
description: "Se vem som bjuder in till din Discord-server, skapa skräddarsydda inbjudningar och håll dig under gränsen på 1 000 med kommandot /invites."
keywords: ["vem bjöd in vem", "inbjudningslänkar", "invite tracker", "vem skapade inbjudan", "räkna inbjudningar", "radera inbjudningar"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

En Discord-server kan inte ha fler än **1 000 inbjudningar**: när gränsen är nådd kan ingen skapa fler, varken dina medlemmar eller dina partner. RaidProtects kommando `/invites` visar hur din server ligger till, vem som skapar inbjudningarna och vilka som verkligen används. Det skapar också inbjudningar med inställningar som Discord inte erbjuder i sitt gränssnitt.

<InBrief>

- <BotIcon name="Invite" />**Vad det gör:** följer serverns inbjudningar, skapar skräddarsydda och tar bort de som inte används längre.
- <BotIcon name="Settings" />**Kommandot:** `/invites`

</InBrief>

<Command name="/invites" />

Bara du ser svaret, och ingen nämns i det. RaidProtect behöver också behörigheten **Hantera server** för att läsa inbjudningarna.

## <BotIcon name="Activity" />Statistik över inbjudningar {#stats}

Panelen ”**Serverns inbjudningar**” visar antalet inbjudningar på servern av 1 000. När servern närmar sig gränsen, eller har nått den, visas en ruta som säger det och påminner om att ta bort onödiga inbjudningar under Serverinställningar > Inbjudningar.

<Settings start="invites" />

Under den beskriver avsnittet ”**Statistik**”:

| Statistik | Vad den visar |
|---|---|
| ”**Utgång**” | Andelen inbjudningar utan utgångsdatum, som en mätare, antalet inbjudningar med och utan utgångsdatum och hur många som går ut inom 24 timmar. |
| ”**Användningar**” | Andelen inbjudningar som redan har använts, som en mätare, det totala antalet användningar och antalet inbjudningar som aldrig har använts. |
| ”**Mest använda**” | De 3 mest använda inbjudningarna, med antal användningar och skapare. Den anpassade URL:en står med så fort den har använts minst en gång. |
| ”**Främsta skaparna**” | De 3 medlemmar som har fått flest personer att komma. Varje rad visar båda siffrorna: den som rankningen bygger på i fetstil, den andra inom parentes. Knappen bredvid rubriken rankar antingen ”**Efter inbjudna personer**” *(standard, summan av användningarna av deras inbjudningar)* eller ”**Efter inbjudningar**” som de har skapat. |

### Diagram över 15 dagar {#chart}

Ett diagram visar de inbjudningar som skapats varje dag under de senaste 15 dagarna, med totalen, perioden och dagen för toppen. Det läses ur Discords granskningslogg, så inbjudningar som har tagits bort sedan dess räknas också. Utan behörigheten **Visa granskningslogg** ser RaidProtect bara de inbjudningar som fortfarande är aktiva, och diagrammet säger det.

:::tip
Har du många inbjudningar utan utgångsdatum som aldrig har använts? Det är de som fyller gränsen. Ta bort dem under Serverinställningar > Inbjudningar och skapa i stället inbjudningar som går ut. Den [automatiska gränsen](#auto-limit) <PremiumTag /> sköter det åt dig.
:::

## <BotIcon name="Invite" />Skapa en inbjudan {#create}

Knappen ”**Skapa en inbjudan**”, bredvid panelens rubrik, öppnar en redigerare. Ställ in inbjudan med menyerna och klicka sedan på ”**Skapa**”. Knappen är gråad när servern har nått 1 000 inbjudningar.

Du behöver behörigheten **Skapa inbjudan** i den valda kanalen, och RaidProtect behöver den också.

| Inställning | Val |
|---|---|
| ”**Kanal**” | Kanalen dit de inbjudna kommer: text, aviseringar, röst, scen, forum eller media. |
| ”**Utgång**” | 30 minuter, 1 timme, 6 timmar, 12 timmar, 1 dag, 7 dagar *(standard)* eller Aldrig, eller ”**Anpassat**”: en varaktighet från 1 minut till 7 dagar, till exempel `2h30m` eller `3d`. |
| ”**Max antal användningar**” | Ingen gräns *(standard)*, 1, 5, 10, 25, 50 eller 100 användningar, eller ”**Anpassat**”: ett tal från 1 till 100. |
| ”**Roller som ges vid ankomst**” | De roller som en medlem får när hen går med via den här inbjudan. |
| ”**Tillfälligt medlemskap**” | När det är på kickas en medlem som kommit via den här inbjudan när hen kopplar från, om hen inte har fått en roll under tiden. |
| ”**Användarlista**” | Valfri: bara de här användarna kan använda inbjudan. Den fylls i när du klickar på ”**Skapa**”. |

**Användarlista:** i fönstret som öppnas vid skapandet klistrar du in [ID:n](../guides/id.mdx) åtskilda med kommatecken, eller bifogar en `.csv`- eller `.txt`-fil med ett ID per rad, även för användare som inte finns på servern. Lämna tomt så kan alla använda den. Discord tillämpar listan i bakgrunden: det kan dröja en stund innan den gäller.

När inbjudan är skapad sammanfattar RaidProtect dess inställningar: kanal, utgång, användningar, roller och användarlista.

:::warning Nekade roller
En inbjudan ger aldrig en roll som har en [känslig behörighet](/learn/discord-permissions) (administratör, hantering, moderering …), inte ens när det är ägaren som skapar den: [säkerhetsgranskningen](./audit.md) skulle genast flagga en sådan inbjudan. Redigeraren nekar rollen och anger vilka behörigheter det gäller.
:::

## <BotIcon name="Filter" />Automatisk gräns <span className="badge-premium">Premium</span> {#auto-limit}

<PremiumCard only compact>

Den automatiska gränsen håller servern under Discords 1 000 inbjudningar. En medlem som vill ta med en vän till sin röstkanal, ditt team eller dina partner kan alltid skapa en inbjudan, utan att någon behöver städa.

I panelen för `/invites` väljer du gränsen i väljaren i avsnittet ”**Automatisk gräns**”: ”**Av**” *(standard)*, högst 999, 990 eller 950 inbjudningar.

Över gränsen tar varje ny inbjudan bort en gammal, oavsett om den skapades med `/invites`, från Discord eller av en annan bot:

- **De äldsta och minst använda försvinner först.** En inbjudan som är 300 dagar gammal och aldrig har använts försvinner långt före en inbjudan av samma ålder som har använts 50 gånger.
- **Tas aldrig bort:** den anpassade URL:en, en inbjudan som är yngre än en dag, RaidProtects inbjudan till din server och den som just har skapats.

Varje borttagning noteras i Discords granskningslogg. Om du har en kanal för serverns [loggar](./logs.md) sammanfattar RaidProtect varje rensning där: de inbjudningar som tagits bort och hur många som ligger kvar över gränsen för att det inte fanns tillräckligt gamla inbjudningar.

Ligger servern redan över den valda gränsen? Panelen anger det: vid nästa skapande tar RaidProtect bort de äldsta och minst använda för att komma tillbaka under den. Utan behörigheten **Hantera server** kan boten inte ta bort någon inbjudan, och panelen säger det.

</PremiumCard>

## <BotIcon name="AntispamWhite" />Antispam för inbjudningar {#antispam}

Skapar en medlem många inbjudningar på kort tid? Antispam kan ta hand om det. Inställningen öppnas från `/invites` eller från antispam i `/settings`.

<FeatureCard icon="AntispamWhite" to="/docs/features/anti-spam#invites">

En medlem som skapar för många inbjudningar på kort tid sanktioneras, och de inbjudningar hen just har skapat i följd tas bort.

</FeatureCard>

## <BotIcon name="Trash" />Prune av inbjudningar <span className="badge-experiment">Experiment</span> {#prune}

Prune är en storstädning av inbjudningar. Den testas på några servrar. Knappen ”**Prune**”, under panelen, tar bort på en gång de inbjudningar som uppfyller **alla** valda villkor:

| Villkor | Vad det väljer ut |
|---|---|
| ”**Inbjudans skapare**” | ”**Har lämnat servern**”, ”**Utan någon roll**” eller ”**Utan någon roll i en lista**”: välj sedan rollerna. Som standard ”**Spelar ingen roll vem som skapat**”. |
| ”**Inbjudans kanal**” | Bara inbjudningar till den kanalen. |
| ”**Aldrig använd**” | Inbjudningar som aldrig har använts. |
| ”**Utan utgångsdatum**” | Inbjudningar som aldrig går ut. |
| ”**Tillfälligt medlemskap**” | Inbjudningar med tillfälligt medlemskap. |
| ”**Ålder och användningar**” | Inbjudningar som är äldre än ett visst antal dagar, eller som har använts fler än ett visst antal gånger. |

”**Förhandsvisning**” räknar de berörda inbjudningarna och visar några av dem, med skapare, användningar och kanal. Ingenting tas bort innan du klickar på ”**Ta bort N inbjudningar**”. Borttagningen fortsätter även om du stänger meddelandet: sammanfattningen kommer i meddelandet och i serverns loggar. Den anpassade URL:en tas aldrig bort.

| | Gratis | <PremiumTag /> |
|---|---|---|
| Frekvens | En prune per vecka | En prune per dag |
| Inbjudningar per prune | Högst 100: de minst använda, sedan de äldsta | Ingen gräns |

## Vanliga frågor {#faq}

### Hur många inbjudningar kan en Discord-server ha?

Högst 1 000. Kör `/invites` för att se hur många din server redan har, och hur många som aldrig har använts.

### Hur ser jag vem som bjuder in flest personer på en Discord-server?

Kör `/invites` och titta på ”**Främsta skaparna**”: avsnittet visar de 3 medlemmar som har fått flest personer att komma. Du kan också rangordna dem efter antal skapade inbjudningar.

### Hur skapar jag en Discord-inbjudan som ger en roll?

Klicka på ”**Skapa en inbjudan**” i `/invites`, välj rollerna under ”**Roller som ges vid ankomst**” och klicka sedan på ”**Skapa**”. Roller med en känslig behörighet nekas.

### Hur tar jag bort onödiga Discord-inbjudningar?

För hand, under Serverinställningar > Inbjudningar. Med [Premium](/premium) tar den [automatiska gränsen](#auto-limit) bort de äldsta och minst använda när servern går över det valda antalet.

### Vad händer när en server når 1 000 inbjudningar?

Discord nekar alla nya inbjudningar: varken dina medlemmar, ditt team eller dina partner kan skapa fler förrän du har tagit bort några. `/invites` varnar dig när gränsen närmar sig. Ta bort onödiga inbjudningar under Serverinställningar > Inbjudningar, eller aktivera den [automatiska gränsen](#auto-limit) så att du aldrig når den.

### Varför visar diagrammet inte inbjudningar som har tagits bort?

RaidProtect läser dem ur Discords granskningslogg, vilket kräver behörigheten **Visa granskningslogg**. Utan den räknas bara de inbjudningar som fortfarande är aktiva.

### Kan jag reservera en inbjudan åt vissa personer?

Ja: fyll i användarlistan med deras ID:n när du skapar inbjudan, eller bifoga en fil. Bara de användarna kan gå med via den inbjudan.

### Förblir en bannad medlems inbjudningar aktiva?

Ja, så länge ingen tar bort dem: de fortsätter att få folk att komma. RaidProtect kan [ta bort inbjudningarna från en sanktionerad medlem](./sanctions.mdx#delete-invites), på begäran eller, med Premium, efter varje sanktion du väljer.

### Hur kontrollerar jag en inbjudan från en annan server?

Använd [`/inviteinfo`](./utilities.mdx#inviteinfo): kommandot analyserar en inbjudan innan du klickar på den.
