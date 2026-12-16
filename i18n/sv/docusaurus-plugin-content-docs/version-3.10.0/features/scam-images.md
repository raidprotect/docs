---
title: Bedrägeribilder
description: "ScamLens, RaidProtects bedrägeriskydd, upptäcker och raderar automatiskt bedrägeribilder på din Discord-server. Aktivt som standard, utan konfiguration."
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect skyddar automatiskt din server mot **bedrägeribilder** (kryptobedrägerier, falska giveaways, falska kasinoerbjudanden). Skyddet heter **ScamLens**: det analyserar de bilder som läggs upp, raderar de som är kända bedrägerier och sanktionerar kontot bakom meddelandet (ofta ett [kapat konto](/sv/learn/token-grabber)).

<AntiScamMockup />

:::tip Ingen konfiguration behövs
ScamLens är **aktiverat som standard så fort RaidProtect kommer till din server**. Du är skyddad direkt, utan att ställa in något.
:::

## ❓ Så fungerar det {#working}

ScamLens jämför varje bild som läggs upp med kända bedrägerier, även bilder som läggs till i ett meddelande genom att redigera det: de analyseras som bilderna i ett nytt meddelande. Meddelandenas text används inte för att känna igen ett bedrägeri. Den används bara för att hitta kopior av ett ändrat bedrägerimeddelande: samma text som samma författare har lagt upp i andra kanaler raderas tillsammans med det.

Beroende på vilken träff som hittas:

- **Säker träff:** meddelandet **raderas** omedelbart och dess författare **sanktioneras**. Sanktionsloggen anger vilken kanal det gällde.
- **Osäker träff:** meddelandet raderas **som en försiktighetsåtgärd**, utan sanktion. Meddelanden som raderas så från samma medlem bildar en **incident**, som beskrivs i en enda modereringslogg: den skickas en minut efter det första meddelandet, om inte medlemmen har sanktionerats under tiden, och kompletteras sedan vid varje nytt meddelande (berörda kanaler, bilder dolda som spoiler). Dess knappar ”**Sanktionera**” och ”**Ignorera**” låter ditt team avgöra, med behörigheten `Moderera medlemmar`. Om ScamLens bekräftar bedrägeriet inom 15 minuter efter det sista meddelandet tillämpas sanktionen av sig själv och noteras i loggen.
- **Bedrägeri bekräftat senare:** RaidProtect raderar meddelandet men sanktionerar inte av sig själv. Ett kort i dina modereringsloggar anger den planerade sanktionen, med knapparna ”**Sanktionera**” och ”**Ignorera**”. Du behöver behörigheten `Moderera medlemmar` för att avgöra. Efter 24 timmar från att meddelandet skickades skickas inget kort.

Sanktionens orsak är ”Bedrägeri (kryptobilder) upptäckt”. På en [Premium](/sv/premium)-server får den sanktionerade medlemmen också ett DM.

ScamLens hanterar bara **bilder**. Andra typer av spam hanteras av [Antispam](./anti-spam.mdx) och [HoneyPot](./honeypot.md).

## 🔧 Konfigurera ScamLens {#config}

ScamLens ställs in i modulen **Automod** under fliken ”**Skydd**”, på skärmen ”**Bildfilter**”.

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Skydd**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Automod**”.
4. Klicka på ”**Konfigurera**” bredvid ”**Bilder**”.

<Settings start="imageFilter" />

### Aktivera eller inaktivera ScamLens {#toggle}

På skärmen ”**Bildfilter**” klickar du på ”**Avaktivera**” (eller ”**Aktivera**”) uppe till höger. Varje ändring noteras i dina loggar.

### Välj sanktion och varaktighet {#sanction}

I väljaren ”**Tillämpad sanktion**” väljer du:
- ”**Standard**”: sanktionen från din [HoneyPot](./honeypot.md#sanction) om den är aktiv, annars en timeout;
- eller en bestämd sanktion: Ban, Softban, Jail, Kick, Mute, Timeout eller Varning.

I väljaren ”**Sanktionens varaktighet**” väljer du 5 minuter, 1 timme, 1 dag eller ”**Eget värde**” (till exempel `30m`, `2h`, `7d`). Alternativet ”**Standard**” följer din HoneyPots varaktighet om den är aktiv, annars **1 dag**. En varaktighet som väljs här gäller bara ScamLens, oberoende av Antispam och HoneyPot. Den gäller också sanktioner som kommer i efterhand.

:::info
- En **Jail** eller **Mute** utan konfigurerad roll blir en **Timeout**.
- Det offentliga meddelandet som tillkännager sanktionen följer inställningen ”**Offentligt sanktionsmeddelande**” i [Antispam](./anti-spam.mdx#public-message), som kan stängas av med Premium.
:::

## 🗂️ Bildkatalog <span className="badge-premium">Premium</span> {#catalog}

Utöver den globala katalogen ”Crypto Scam”, som vi sköter och som gäller på alla servrar, kan [Premium](/sv/premium)-servrar blockera **sina egna bilder**, oavsett innehåll: skärmbilder av falska Nitro, bilder från ett bedrägeri som riktar sig mot din community, bilder som är förbjudna på din server …

**Gränser:** 2 listor per server, 10 bilder per uppladdning.

### Skapa en lista {#lists}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Skydd**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Automod**”.
4. Klicka på ”**Konfigurera**” bredvid ”**Bilder**”.
5. Under ”**Bildkatalog**” klickar du på ”**Skapa en lista**” och ger den ett namn.
6. Välj listans ”**Kontrollkanal**”.
7. Klicka på ”**Lägg till bilder**” och skicka upp till 10 bilder. Resultatet anger vilka bilder som lagts till, vilka varianter som kopplats ihop, vilka dubbletter som ignorerats och vilka bilder som nekats.

Bilderna i en lista raderas så fort de dyker upp igen på din server, och deras författare får den sanktion som valts ovan, eller listans egen om du har gett den en (se nedan). Sanktionens orsak nämner listan (”Bild från listan ”_namn_””). Utan sanktion noteras raderingen i dina modereringsloggar, med kanal och lista.

### Listans sanktion {#list-sanction}

Varje lista har en egen skärm. Klicka på ”**Ställ in**” bredvid listan och välj sedan ”**Den här listans sanktion**” och, vid behov, dess varaktighet. ”**Som filtret**” (standard) behåller sanktionen från bildfiltret.

### Radera en lista {#delete-list}

På listans skärm raderar ”**Radera listan**” den efter bekräftelse: dess referensbilder upptäcks inte längre och dess egen sanktion försvinner. Sanktioner som redan har tillämpats ligger kvar. Det går inte att ångra. En lista som skapats med Premium kan raderas även när prenumerationen har tagit slut.

### Kontrollkanal {#review}

När en bild liknar en bild i din lista utan att det är en säker träff flaggar vi den i listans **kontrollkanal** (”Kontroll krävs: listan …”), med två knappar:
- ”**Bekräfta, det är förbjudet**”: bilden går in i katalogen, meddelandet raderas och dess författare sanktioneras;
- ”**Avfärda, det är okej**”: den här bilden utlöser inte längre någon kontroll.

Du behöver behörigheten `Hantera server` för att avgöra. Utan kontrollkanal förblir osäkra träffar tysta.

## 📊 Transparens {#reports}

Varje bedrägeri som ScamLens blockerar:

- visas i serverns [sammanfattningar i Transparens](./transparency.md#recaps) (”X bedrägerier blockerade av ScamLens”);
- räknas i räknaren för markerade konton i [HoneyPot](./honeypot.md);
- stärker skyddet för **alla servrar** som använder RaidProtect.

### Våra månadsrapporter {#recaps}

Varje månad publicerar vi **[Hotvädret](/blog/tags/threats)**, en offentlig sammanställning av ScamLens aktivitet. Siffrorna är ackumulerade sedan [lanseringen den 14 februari 2026](/blog/scamlens-early-activation), över alla servrar som skyddas av RaidProtect:

| Rapport | Raderade bedrägeribilder | Identifierade kapade konton |
|---|---|---|
| [Sammanfattning efter 1 månad](/blog/scamlens-1-month-recap) *(mars 2026)* | 260 000 | 15 000 |
| [April 2026](/blog/threat-weather-april-2026) | 1 400 000 | 40 000 |
| [Maj 2026](/blog/threat-weather-may-2026) | 2 300 000 | 80 000 |
| [Juni 2026](/blog/threat-weather-june-2026) | 4 000 000 | 160 000 |

## Vanliga frågor {#faq}

### Måste jag konfigurera ScamLens?

Nej. ScamLens är aktiverat som standard så fort RaidProtect kommer till din server. Du är skyddad direkt, utan att ställa in något.

### Blockerar ScamLens något annat än bilder?

Nej, ScamLens hanterar bara bilder. Som standard blockerar det kända bedrägeribilder. Premium-servrar kan också lägga till sina egna bilder med bildkatalogen. Andra typer av spam hanteras av [Antispam](./anti-spam.mdx) och [HoneyPot](./honeypot.md).

### Vilken sanktion tillämpas på en bedrägeribild?

Som standard tillämpar ScamLens sanktionen och varaktigheten från din [HoneyPot](./honeypot.md#sanction), eller en Timeout på en dag om HoneyPot inte är aktiverat. Du kan välja en annan sanktion och en annan varaktighet i /settings, fliken Skydd, modulen Automod, skärmen Bildfilter.

### Hur inaktiverar jag ScamLens?

I /settings, fliken Skydd, klickar du på ”Konfigurera” bredvid Automod, sedan bredvid Bilder, och använder reglaget uppe till höger på skärmen Bildfilter.
