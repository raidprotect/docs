---
title: Inbjudningar
description: "RaidProtects kommando /invites visar serverns Discord-inbjudningar mot gränsen på 1 000, med statistik, skapar avancerade inbjudningar och håller servern under gränsen."
---

Discord tillåter inte fler än **1 000 inbjudningar** per server: när det antalet är nått kan ingen skapa fler, varken dina medlemmar eller dina partner. Kommandot `/invites` visar hur din server ligger till, vem som skapar inbjudningarna och vilka som verkligen används, och skapar inbjudningar med inställningar som Discord inte erbjuder i sitt gränssnitt.

Använd kommandot: ```/invites```

Svaret är efemärt: bara du ser det, och ingen nämns i det. Kommandot kräver som standard behörigheten **Hantera server**, och RaidProtect behöver den också för att läsa inbjudningarna.

## 📊 Statistik för inbjudningar {#stats}

Panelen ”**Serverns inbjudningar**” visar antalet inbjudningar på servern av 1 000. När servern närmar sig gränsen, eller har nått den, visas en ruta som säger det och påminner om att ta bort onödiga inbjudningar under Serverinställningar > Inbjudningar.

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
Många inbjudningar som saknar utgångsdatum och aldrig har använts? Det är de som fyller gränsen. Ta bort dem under Serverinställningar > Inbjudningar och skapa i stället inbjudningar som går ut. Den [automatiska gränsen](#auto-limit) sköter det åt dig.
:::

## ➕ Skapa en inbjudan {#create}

Knappen ”**Skapa en inbjudan**”, bredvid panelens rubrik, öppnar en redigerare. Ställ in inbjudan med menyerna och klicka sedan på ”**Skapa**”.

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
En inbjudan ger aldrig en roll som har en känslig behörighet (administratör, hantering, moderering …), inte ens när det är ägaren som skapar den: [säkerhetsgranskningen](./audit.md) skulle genast flagga en sådan inbjudan. Redigeraren nekar rollen och anger vilka behörigheter det gäller.
:::

:::info
För att skapa en inbjudan behöver du behörigheten **Skapa inbjudan** i den valda kanalen, och det behöver RaidProtect också. Knappen är gråad när servern har nått 1 000 inbjudningar.
:::

## 🔢 Automatisk gräns <span className="badge-premium">Premium</span> {#auto-limit}

När de 1 000 inbjudningarna är nådda kan ingen skapa fler: varken medlemmen som vill få med en vän i sin röstkanal, ditt team eller dina partner. Den automatiska gränsen håller servern under Discords 1 000: alla kan alltid skapa en inbjudan när de behöver, utan att någon behöver städa.

I panelen för `/invites` väljer du gränsen i väljaren i avsnittet ”**Automatisk gräns**”: ”**Av**” *(standard)*, högst 999, 990 eller 950 inbjudningar.

Över gränsen tar varje ny inbjudan bort en gammal, oavsett om den skapades med `/invites`, från Discord eller av en annan bot:

- **de äldsta och minst använda försvinner först.** En inbjudan som är 300 dagar gammal och aldrig använd försvinner långt före en inbjudan av samma ålder som har använts 50 gånger;
- **tas aldrig bort:** den anpassade URL:en, en inbjudan som är yngre än en dag, RaidProtects inbjudan till din server och den som just har skapats.

Varje borttagning noteras i Discords granskningslogg. Om du har en kanal för serverns [loggar](./logs.md) sammanfattar RaidProtect varje rensning där: de inbjudningar som tagits bort och hur många som ligger kvar över gränsen för att det inte fanns tillräckligt gamla inbjudningar.

:::tip
Ligger servern redan över den valda gränsen? Panelen visar det: vid nästa skapande tar RaidProtect bort de äldsta och minst använda för att komma tillbaka under gränsen.
:::

:::warning
Utan behörigheten **Hantera server** kan RaidProtect inte ta bort några inbjudningar, och panelen säger det.
:::

## 🛡️ Antispam för inbjudningar {#antispam}

En medlem som skapar för många inbjudningar på kort tid sanktioneras, och inbjudningarna från skuren raderas. Inställningen öppnas från `/invites` eller från antispam i `/settings`: se [Antispam för inbjudningar](./anti-spam.mdx#invites).

## 🧹 Prune av inbjudningar <span className="badge-experiment">Experiment</span> {#prune}

Prune testas på några servrar. Knappen ”**Prune**”, under panelen, tar bort på en gång de inbjudningar som uppfyller **alla** valda villkor:

| Villkor | Vad det väljer ut |
|---|---|
| ”**Inbjudans skapare**” | ”**Har lämnat servern**”, ”**Utan någon roll**” eller ”**Utan någon roll i en lista**”: välj sedan rollerna. Som standard ”**Spelar ingen roll vem som skapat**”. |
| ”**Inbjudans kanal**” | Bara inbjudningar till den kanalen. |
| ”**Aldrig använd**” | Inbjudningar som aldrig har använts. |
| ”**Utan utgångsdatum**” | Inbjudningar som aldrig går ut. |
| ”**Tillfälligt medlemskap**” | Inbjudningar med tillfälligt medlemskap. |
| ”**Ålder och användningar**” | Inbjudningar som är äldre än ett visst antal dagar, eller som har använts fler än ett visst antal gånger. |

”**Förhandsvisning**” räknar de berörda inbjudningarna och visar några av dem, med skapare, användningar och kanal. Ingenting tas bort innan du klickar på ”**Ta bort N inbjudningar**”. Borttagningen fortsätter även om du stänger meddelandet: sammanfattningen kommer i meddelandet och i serverns loggar. Den anpassade URL:en tas aldrig bort.

| | Gratis | <span className="badge-premium">Premium</span> |
|---|---|---|
| Frekvens | En prune per vecka | En prune per dag |
| Inbjudningar per prune | Högst 100: de minst använda, sedan de äldsta | Ingen gräns |

## Vanliga frågor {#faq}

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
