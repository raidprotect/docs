---
title: "Anti-scam på Discord: blockera bedrägeribilder"
heading: "Blockera bedrägeribilder med ScamLens"
sidebar_label: Bedrägeribilder
description: "ScamLens, RaidProtects anti-scam, tar bort bedrägeribilder från din Discord-server och sanktionerar kapade konton. Aktivt som standard."
keywords: ["bedrägeri", "scam", "falsk bild", "fejkad giveaway", "MrBeast", "krypto", "casino", "phishing", "skärmdump"]
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

En medlem på din Discord-server postar plötsligt en falsk giveaway eller en kasinoreklam: det är ofta ett [kapat konto](/learn/token-grabber) som sprider ett bedrägeri. **ScamLens**, RaidProtects anti-scam, analyserar postade bilder, tar bort kända **bedrägeribilder** och sanktionerar kontot som skickade dem.

<AntiScamMockup />

<InBrief>

- <BotIcon name="ScamLens" />**Vad den gör:** tar bort [bedrägeribilder](/learn/discord-scams) (krypto, falska giveaways, falska kasinokampanjer) innan en medlem hinner gå i fällan.
- <BotIcon name="Time" />**Som standard:** aktivt så fort RaidProtect kommer till din server, utan att du ställer in något.
- <BotIcon name="Settings" />**Var den ställs in:** <SettingsPath to={['Skydd', 'Automod', 'Bilder']} />

</InBrief>

## <BotIcon name="ScamLens" />Hur fungerar det? {#working}

ScamLens jämför varje postad bild med kända bedrägerier. Bilder som läggs till i ett meddelande genom redigering analyseras som i ett nytt meddelande.

Vad som händer beror på resultatet:

| Resultat | Meddelande | Författare |
|---|---|---|
| **Säker träff** | Tas bort direkt | Sanktioneras. Sanktionsloggen anger den berörda kanalen. |
| **Osäker träff** | Tas bort som försiktighetsåtgärd | Ingen omedelbar sanktion: [ditt team avgör](#incident). |
| **Bedrägeri som bekräftas senare** | Tas bort när det sker | Ingen automatisk sanktion: [ditt team avgör](#confirmed-later). |

Sanktionsorsaken är ”Bedrägeri (kryptobilder) upptäckt”. På en <PremiumTag />-server får den sanktionerade medlemmen också ett privat meddelande.

Meddelandets text används inte för att känna igen ett bedrägeri. Den används bara för att hitta kopior av ett redigerat bedrägerimeddelande: samma text som samma författare postat i andra kanaler tas bort tillsammans med det.

ScamLens hanterar bara **bilder**. Andra typer av spam hanteras av [Antispam](./anti-spam.mdx) och [HoneyPot](./honeypot.md).

### Osäker träff {#incident}

Meddelanden från samma medlem som tagits bort som försiktighetsåtgärd bildar ett **ärende**, beskrivet i en enda modereringslogg. Den skickas en minut efter det första meddelandet, om inte medlemmen har sanktionerats under tiden. Den kompletteras sedan för varje nytt meddelande: berörda kanaler, bilder dolda som spoiler.

Knapparna ”**Sanktionera**” och ”**Ignorera**” i loggen låter ditt team avgöra, med behörigheten `Tidsgränsa medlemmar`. Om ScamLens bekräftar bedrägeriet inom 15 minuter efter det sista meddelandet tillämpas sanktionen av sig själv och noteras i loggen.

### Bedrägeri som bekräftas senare {#confirmed-later}

RaidProtect tar bort meddelandet men sanktionerar inte själv. Ett kort i dina modereringsloggar visar den planerade sanktionen, med knapparna ”**Sanktionera**” och ”**Ignorera**”. Du behöver behörigheten `Tidsgränsa medlemmar` för att avgöra. Efter 24 timmar från att meddelandet skickades skickas inget kort.

## <BotIcon name="Settings" />Ställ in ScamLens {#config}

ScamLens är ett av filtren i [Automod](./automod.md). Det ställs in på skärmen ”**Bildfilter**”.

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Skydd**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Automod**”.
4. Klicka på ”**Konfigurera**” bredvid ”**Bilder**”.

<Settings start="imageFilter" />

### Aktivera eller inaktivera ScamLens {#toggle}

På skärmen ”**Bildfilter**” klickar du på ”**Avaktivera**” (eller ”**Aktivera**”) uppe till höger. Varje ändring noteras i dina loggar.

### Välj sanktion och varaktighet {#sanction}

| Väljare | Möjliga val | ”**Standard**” |
|---|---|---|
| ”**Tillämpad sanktion**” | Bannlysning, Softban, Jail, Kick, Timeout eller Varning | Sanktionen från din [HoneyPot](./honeypot.md#sanction) om den är aktiv, annars en Timeout |
| ”**Sanktionens varaktighet**” | 5 minuter, 1 timme, 1 dag eller ”**Eget värde**” (till exempel `30m`, `2h`, `7d`) | Varaktigheten från din HoneyPot om den är aktiv, annars **1 dag** |

En varaktighet som väljs här gäller bara ScamLens, oberoende av Antispam och HoneyPot. Den gäller också sanktioner som kommer i efterhand.

- En **Jail** utan konfigurerad roll blir en **Timeout**.
- Om din server har en [Mute-roll](./sanctions.mdx#mute) går en timeout som är längre än din [Mute-tröskel](./sanctions.mdx#mute-threshold) via den rollen.
- Det offentliga meddelandet som tillkännager sanktionen följer inställningen ”**Offentligt sanktionsmeddelande**” i [Antispam](./anti-spam.mdx#public-message), som kan inaktiveras med <PremiumTag />.

## <BotIcon name="Custom" />Bildkatalog <span className="badge-premium">Premium</span> {#catalog}

Den globala katalogen ”Crypto Scam”, som vi sköter, tillämpas på alla servrar.

<PremiumCard only compact>

Utöver den här katalogen kan du blockera **dina egna bilder**, oavsett innehåll: skärmbilder av falsk Nitro, bilder från ett bedrägeri som riktar sig mot ditt community, bilder som är förbjudna på din server …

**Gränser:** 2 listor per server, 10 bilder per uppladdning.

</PremiumCard>

### Skapa en lista {#lists}

<SettingsPath to={['Skydd', 'Automod', 'Bilder', 'Bildkatalog']} />

1. Klicka på ”**Skapa en lista**” och ge den ett namn.
2. Välj listans ”**Kontrollkanal**”.
3. Klicka på ”**Lägg till bilder**” och skicka upp till 10 bilder. Resultatet anger de bilder som lagts till, de varianter som kopplats, ignorerade dubbletter och nekade bilder.

Bilderna i en lista tas bort så fort de dyker upp igen på din server, och författaren får [filtrets sanktion](#sanction), eller [listans egen](#list-sanction) om du gett den en. Sanktionsorsaken nämner listan (”Bild från listan _namn_”). Utan sanktion noteras borttagningen i dina modereringsloggar, med kanal och lista.

### Listans sanktion {#list-sanction}

Varje lista har en egen skärm. Klicka på ”**Ställ in**” bredvid listan och välj sedan ”**Den här listans sanktion**” och, vid behov, dess varaktighet. ”**Som filtret**” (standard) behåller sanktionen från bildfiltret.

### Radera en lista {#delete-list}

På listans skärm raderar ”**Radera listan**” den efter bekräftelse. Det är slutgiltigt: dess referensbilder upptäcks inte längre och dess egen sanktion försvinner. Redan utdelade sanktioner finns kvar. En lista som skapats med Premium kan raderas även när prenumerationen har upphört.

### Kontrollkanal {#review}

När en bild liknar en bild i din lista utan att det är en säker träff flaggar vi den i listans **kontrollkanal** (”Kontroll krävs: listan …”), med två knappar:

- ”**Bekräfta, det är förbjudet**”: bilden går in i katalogen, meddelandet tas bort och författaren sanktioneras.
- ”**Avfärda, det är okej**”: den här bilden utlöser inte längre någon kontroll.

Du behöver behörigheten `Hantera server` för att avgöra. Utan kontrollkanal blir du inte varnad för osäkra träffar.

## <BotIcon name="Activity" />Transparens {#reports}

Varje bedrägeri som ScamLens blockerar:

- visas i serverns [Transparens-sammanställningar](./transparency.md#recaps) (”X bedrägerier blockerade av ScamLens”);
- räknas i räknaren för anmälda konton i [HoneyPot](./honeypot.md);
- stärker skyddet för **alla servrar** som använder RaidProtect.

### Våra månadsrapporter {#recaps}

Varje månad publicerar vi **[Hotrapporten](/blog/tags/threats)**, en offentlig sammanställning av ScamLens aktivitet. Siffrorna är ackumulerade sedan [lanseringen den 14 februari 2026](/blog/scamlens-early-activation), för alla servrar som skyddas av RaidProtect:

| Rapport | Raderade bedrägeribilder | Identifierade kapade konton |
|---|---|---|
| [Sammanfattning efter 1 månad](/blog/scamlens-1-month-recap) *(mars 2026)* | 260 000 | 15 000 |
| [April 2026](/blog/threat-weather-april-2026) | 1 400 000 | 40 000 |
| [Maj 2026](/blog/threat-weather-may-2026) | 2 300 000 | 80 000 |
| [Juni 2026](/blog/threat-weather-june-2026) | 4 000 000 | 160 000 |

## Vanliga frågor {#faq}

### Hur blockerar jag bedrägeribilder på Discord?

Lägg till RaidProtect på din server: ScamLens är aktiverat från start. Det tar bort kända bedrägeribilder och sanktionerar kontot som postar dem, utan att du ställer in något.

### Varför postar en medlem på min server kasino- eller kryptobilder?

Kontot är ofta [kapat](/learn/token-grabber): någon annan använder det för att sprida bedrägeriet. ScamLens tar bort bilderna och [sanktionerar kontot](#sanction).

### Är ScamLens gratis?

Ja. Upptäckt av kända bedrägeribilder, borttagning och sanktion är gratis och aktiva som standard. Bara [bildkatalogen](#catalog), för att blockera dina egna bilder, är reserverad för [Premium](/premium)-servrar.

### Hur blockerar jag en specifik bild på min Discord-server?

Med [Premium](/premium) skapar du en [bildlista](#lists) och lägger till bilden. Den tas bort så fort den dyker upp igen på din server, och författaren får den sanktion du valt.

### Måste jag ställa in ScamLens?

Nej. ScamLens är aktiverat som standard så fort RaidProtect kommer till din server. Du är skyddad direkt, utan att ställa in något.

### Blockerar ScamLens något annat än bilder?

Nej, ScamLens hanterar bara bilder. Som standard blockerar det kända bedrägeribilder. Premium-servrar kan också lägga till sina egna bilder med bildkatalogen. Andra typer av spam hanteras av [Antispam](./anti-spam.mdx) och [HoneyPot](./honeypot.md).

### Vilken sanktion tillämpas på en bedrägeribild?

Som standard tillämpar ScamLens sanktionen och varaktigheten från din [HoneyPot](./honeypot.md#sanction), eller en Timeout på en dag om HoneyPot inte är aktiverat. Du kan välja en annan sanktion och varaktighet i `/settings`, fliken Skydd, modulen Automod, skärmen Bildfilter.

### Hur inaktiverar jag ScamLens?

I `/settings`, fliken Skydd, klicka på ”**Konfigurera**” bredvid Automod och sedan bredvid Bilder, och använd omkopplaren uppe till höger på skärmen Bildfilter.
