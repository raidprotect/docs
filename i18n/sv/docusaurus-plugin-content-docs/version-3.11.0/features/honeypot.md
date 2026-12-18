---
title: HoneyPot
description: "RaidProtects HoneyPot är en fällkanal mot spam som upptäcker och sanktionerar kapade konton och spamrobotar på din Discord-server, helt automatiskt."
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<HoneypotMockup />

RaidProtects **HoneyPot** (en fällkanal) är en funktion mot spam: en kanal där **[ingen ska skriva](/sv/learn/honeypot-warming)**. Riktiga medlemmar vet att de ska undvika kanalen, så de enda som skriver där är **[kapade konton](/sv/learn/token-grabber)** eller spamrobotar. RaidProtect sanktionerar dem automatiskt.

:::info
**Du har redan ScamLens som standard.** Bedrägeriskyddet [ScamLens](./scam-images.md) är aktivt på din server utan någon konfiguration. Det är specialiserat på **bedrägeribilder**, upptäcker och raderar dem och sanktionerar det komprometterade kontot med mycket hög tillförlitlighet. För bedrägerier via bilder räcker alltså ScamLens gott och väl. HoneyPot är mest användbar om du vill ha maximal säkerhet och stoppa **andra typer av spam**: länkspam, textraider och robotar.
:::

## ❓ Så fungerar det {#working}

När du aktiverar HoneyPot skapar RaidProtect en textkanal **allra högst upp på din server**, med ett tydligt namn som slumpas fram. Kanalen har tre kännetecken:
- **Alla kan skriva där**, även medlemmar som ännu inte har klarat captchan och de som har [jailrollen](./sanctions.mdx#jail). Det är med flit: ett kapat konto eller en robot ska inte kunna undvika fällan.
- **Ett varningsmeddelande** (”SKICKA INGA MEDDELANDEN HÄR”) läggs upp när kanalen skapas, med en knapp ”**Översätt**” så att alla kan läsa det på sitt eget språk.
- **En räknare för markerade konton** visas som en knapp bredvid ”**Översätt**” så fort det första kontot har gått i fällan.

Så fort en medlem skriver i kanalen:
- RaidProtect tillämpar den **sanktion du har valt** (ban, softban, kick, timeout, jail eller mute), utan att skicka något DM till hen.
- De **meddelanden som medlemmen har skickat under de senaste 10 minuterna** raderas på hela servern, för att stoppa spam som redan har hunnit spridas till andra kanaler.
- Åtgärden läggs till i loggarna för automatisk moderering (orsak: *Spam via kapat användarkonto*).

Om du har valt en [frist före sanktion](#grace) får medlemmen först chansen att säga att det var ett misstag.

## 🛠️ Ställ in HoneyPot {#config}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Skydd**”.
3. Klicka på ”**Konfigurera**” bredvid ”**HoneyPot**”.
4. Klicka på ”**Aktivera**” uppe till höger: RaidProtect skapar kanalen, ställer in behörigheterna och lägger upp varningsmeddelandet.

<Settings start="honeypot" />

När kanalen är skapad kan du:
- **Skapa kanalen på nytt** (knappen bredvid ”**HoneyPot-kanal**”): den gamla kanalen raderas och en ny skapas, med ett nytt namn. Det är bra om du tror att en medlem har delat fällkanalens namn för att hjälpa andra konton att undvika den.
- **Inaktivera** (reglaget uppe till höger): kanalen raderas och funktionen stängs av.

:::warning Behörigheter som krävs
RaidProtect behöver behörigheterna `Hantera kanaler` och `Banna medlemmar`. Utan dem visas en felruta och knapparna är gråade.
:::

### Välj sanktion {#sanction}

Som standard tillämpar HoneyPot en **Softban**. Flera [sanktioner](/sv/learn/discord-sanctions) finns i väljaren ”**Tillämpad sanktion**”:

| Sanktion | Effekt | Tillgänglighet |
|---|---|---|
| **Ban** | Utesluter medlemmen från servern och raderar hens senaste meddelanden. Tillfällig (1 dag som standard). | Gratis |
| **Softban** | Bannar och hävs direkt: meddelandena raderas, men medlemmen kan komma tillbaka | Gratis |
| **Kick** | Utesluter medlemmen, som fritt kan komma tillbaka | Premium |
| **Timeout** | Hindrar medlemmen från att prata under en vald tid (högst 28 dagar) | Premium |
| **Jail** | Ger den [jailroll](./sanctions.mdx#jail) som är konfigurerad på din server | Premium |
| **Mute** | Ger den [mute-roll](./sanctions.mdx#mute) som är konfigurerad på din server | Premium |

För sanktioner med varaktighet (Ban, Timeout, Jail, Mute) väljer du en tid i väljaren ”**Varaktighet**” (1 dag som standard), eller ”**Eget värde**” för att ange en egen (till exempel `5m`, `1h`, `2d`, lägst 1 minut). Väljaren är gråad för Softban och Kick, som inte har någon varaktighet.

Förslagen i väljaren följer sanktionen:

| Sanktion | Föreslagna värden |
|---|---|
| **Ban** | Permanent, 1 dag, 7 dagar, 30 dagar |
| **Jail** | Permanent, 1 timme, 1 dag, 7 dagar |
| **Mute** | 5 minuter, 1 timme, 1 dag, 7 dagar |
| **Timeout** | 5 minuter, 1 timme, 1 dag, 28 dagar |

Ban och Jail kan vara **permanenta**: sanktionen hävs inte av sig själv. När du byter sanktion behålls den valda tiden om den fortfarande är möjlig (en permanent sanktion går inte över till Timeout eller Mute, och en Timeout håller sig under 28 dagar).

:::tip
**Softban** är en bra kompromiss: den rensar meddelandena och sparkar ut det kapade kontot, men den rättmätige ägaren kan komma tillbaka när kontot är säkrat.
:::

:::info
Bara **Ban** och **Softban** låter Discord radera det kapade kontots meddelanden på **hela servern** på en gång.  
För de andra sanktionerna (Kick, Timeout, Jail, Mute) raderar RaidProtect själv meddelandena: de är reserverade för [Premium](/sv/premium)-servrar.
:::

:::info
- En **Jail** eller **Mute** utan konfigurerad roll blir en **Timeout**. Väljaren visar det under sanktionen.
- Om din server förlorar Premium går en Premium-sanktion automatiskt tillbaka till **Softban** vid nästa utlösning.
:::

### Frist före sanktion {#grace}

En medlem som menar väl kan skriva i HoneyPot av misstag. **Fristen före sanktion** ger hen tid att säga till innan sanktionen tillämpas.

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Skydd**”.
3. Klicka på ”**Konfigurera**” bredvid ”**HoneyPot**”.
4. Under ”**Frist före sanktion**” väljer du ”**Direkt sanktion**” (standard) eller ”**Fråga först, sanktion efter**” 30 sekunder, 1 minut, 2 minuter eller 5 minuter.

Med en frist:
- **tas** meddelandet **bort** och medlemmen **nämns** i fällkanalen, med knappen ”**Det var ett misstag**”;
- bara den medlemmen kan klicka på knappen. Om hen klickar i tid tillämpas ingen sanktion;
- om ingen klickar innan fristen går ut slår sanktionen till.

:::info
En spamrobot lägger vanligtvis upp samma text överallt. Ett konto som lägger upp **samma meddelande** någon annanstans sanktioneras **direkt**, utan att vänta.
:::

### Ignorerade medlemmar {#ignore}

Du kan välja **vem som inte sanktioneras** vid ett meddelande i HoneyPot, i väljaren ”**Ignorerade medlemmar**”:
- ”**Ingen (utom medlemmar som inte kan modereras)**” *(standard)*: alla sanktioneras, även personalen. Bara medlemmar som boten inte kan moderera (en roll högre än RaidProtects) skonas automatiskt.
- ”**Personal (Admin / Hantera server / Hantera kanaler)**”: medlemmar med behörigheten `Administratör`, `Hantera server` eller `Hantera kanaler` sanktioneras inte.
- ”**Medlemmar som Antispam ignorerar**”: RaidProtect återanvänder de roller och medlemmar som [Antispam](./anti-spam.mdx#ignore) ignorerar. Om listan är tom ignoreras medlemmar med behörigheten `Administratör`, `Hantera server` eller `Hantera meddelanden`.

:::info
RaidProtect **sanktionerar aldrig sig självt eller andra botar**, oavsett inställning. Botar utlöser inte HoneyPot.
:::

## ℹ️ Kommandot /honeypot {#command}

Kommandot `/honeypot` öppnar direkt konfigurationsskärmen för HoneyPot, utan omvägen via `/settings`. Det kräver behörigheten `Hantera server`.

Använd kommandot: ```/honeypot```

## 🤝 HoneyPot och ScamLens är bättre tillsammans {#scamlens-combo}

RaidProtect har redan **[ScamLens](./scam-images.md)** inbyggt. Det analyserar bilder och raderar de som är kända bedrägerier (krypto, falska giveaways, falska kasinoerbjudanden).

De två arbetar hand i hand:
- **ScamLens går först.** Om bilden som läggs upp i HoneyPot redan är känd är det ScamLens som raderar meddelandet och sanktionerar det komprometterade kontot. HoneyPots sanktion tillämpas då inte ovanpå. Om ScamLens raderar meddelandet utan att sanktionera, sanktionerar HoneyPot genast, utan [frist](#grace).
- **HoneyPot tar över** för allt annat: nya bilder som ännu inte är kända, länkspam, massomnämnanden, textraider och robotar.
- **Varje ny bild som fångas av en HoneyPot berikar ScamLens**, som sedan kan blockera den på alla skyddade servrar.
- **ScamLens följer din HoneyPot:** så länge du inte ger det en egen inställning tillämpar det [sanktionen och varaktigheten](./scam-images.md#config) från din HoneyPot.

ScamLens är redan aktivt som standard på din server. **Att aktivera HoneyPot förstör ingenting**: det kompletterar bara det som redan finns och hjälper RaidProtect att skydda hela communityn bättre.

## Vanliga frågor {#faq}

### Är HoneyPot användbart om jag redan har ScamLens?

För bedrägerier via bilder räcker ScamLens gott och väl: det är aktivt som standard och upptäcker, raderar och sanktionerar helt själv. HoneyPot är mest användbart för att stoppa andra typer av spam, som länkspam, textraider och robotar.

### Vilken sanktion tillämpar HoneyPot?

Som standard en Softban. Du kan välja en annan sanktion: Ban och Softban är gratis, medan Kick, Timeout, Jail och Mute är reserverade för Premium-servrar. HoneyPots Ban varar 1 dag som standard, och den tiden kan du ändra.

### En medlem skrev i HoneyPot av misstag, vad gör jag?

Aktivera fristen före sanktion: meddelandet tas bort, medlemmen nämns och har 30 sekunder till 5 minuter på sig att klicka på ”Det var ett misstag”. Om hen klickar i tid sanktioneras hen inte. Ett konto som har lagt upp samma meddelande någon annanstans sanktioneras däremot direkt.

### Sanktioneras personalen om de skriver i HoneyPot?

Det beror på alternativet ”Ignorerade medlemmar”. Som standard sanktioneras alla, även personalen. RaidProtect sanktionerar aldrig sig självt, och botar utlöser aldrig fällan.

### Vad händer med meddelandena från ett konto som har gått i HoneyPot-fällan?

Utöver sanktionen raderas de meddelanden som medlemmen har skickat under de senaste 10 minuterna på hela servern, för att stoppa spam som redan har hunnit spridas till andra kanaler.
