---
title: "Discord HoneyPot: fällkanalen mot spammare"
heading: "HoneyPot: en fällkanal mot spammare"
sidebar_label: HoneyPot
description: "Skapa en fällkanal på din Discord-server: kapade konton och spamrobotar som skriver där sanktioneras, och deras meddelanden raderas."
keywords: ["fällkanal", "botfälla", "lockbeteskanal", "honungsfälla", "fånga spambottar"]
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Ett [kapat konto](/learn/token-grabber) eller en spamrobot lägger ofta upp samma meddelande i alla kanaler på en Discord-server. RaidProtects **HoneyPot** använder det för att fånga dem: en antispam-fällkanal där **[ingen ska skriva](/learn/honeypot-warming)**. Dina riktiga medlemmar undviker den, och de som skriver där ändå sanktioneras automatiskt.

<HoneypotMockup />

<InBrief>

- <BotIcon name="HoneyPotWhite" />**Vad den gör:** fångar [kapade konton](/learn/hacked-account) och robotar som spammar länkar eller text.
- <BotIcon name="Sanctions" />**Som standard:** när den är aktiverad ger den en omedelbar softban.
- <BotIcon name="Settings" />**Var du ställer in den:** <SettingsPath to={['Skydd', 'HoneyPot']} />

</InBrief>

## <BotIcon name="HoneyPotWhite" />Hur fungerar fällkanalen? {#working}

När du aktiverar HoneyPot skapar RaidProtect en textkanal **allra högst upp på din server**, med ett tydligt namn som slumpas fram. Kanalen har tre kännetecken:

- **Alla kan skriva där**, även medlemmar som ännu inte har klarat captchan och de som har [jailrollen](./sanctions.mdx#jail). Det är med flit: ett kapat konto eller en robot ska inte kunna undvika fällan.
- **Ett varningsmeddelande** (”SKICKA INGA MEDDELANDEN HÄR”) läggs upp när kanalen skapas, med en knapp ”**Översätt**” så att alla kan läsa det på sitt eget språk.
- **En räknare för markerade konton** visas som en knapp bredvid ”**Översätt**” så fort det första kontot har gått i fällan.

Så fort en medlem skriver i kanalen:

1. RaidProtect tillämpar **sanktionen du har valt** (ban, softban, kick, timeout eller jail), utan att skicka något privat meddelande till medlemmen.
2. De **meddelanden som medlemmen har skickat de senaste 10 minuterna** raderas på hela servern, för att stoppa spam som redan har hunnit spridas till andra kanaler.
3. Åtgärden läggs till i loggarna för automatisk moderering (orsak: *Spam via kapat användarkonto*).

Om du har valt en [frist före sanktion](#grace) får medlemmen först chansen att säga att det var ett misstag.

## <BotIcon name="Settings" />Ställ in HoneyPot {#config}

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

### Öppna skärmen med /honeypot {#command}

Kommandot `/honeypot` öppnar den här skärmen direkt, utan att gå via `/settings`.

<Command name="/honeypot" />

### Välj sanktion {#sanction}

<SettingsPath to={['Skydd', 'HoneyPot', 'Sanktion som tillämpas']} />

Som standard ger HoneyPot en **Softban**. Det är en bra kompromiss: den rensar meddelandena och kickar det kapade kontot, men dess rättmätiga ägare kan komma tillbaka när kontot är säkrat. Andra [sanktioner](/learn/discord-sanctions) finns också:

| Sanktion | Effekt | Erbjudna varaktigheter | Tillgänglighet |
|---|---|---|---|
| **Ban** | Utesluter medlemmen från servern och raderar hens senaste meddelanden. Tillfällig (1 dag som standard). | Permanent, 1 dag, 7 dagar, 30 dagar | Gratis |
| **Softban** | Bannar och hävar sedan bannet: raderar meddelandena, men medlemmen kan komma tillbaka | Ingen | Gratis |
| **Kick** | Utesluter medlemmen, som fritt kan komma tillbaka | Ingen | <PremiumTag /> |
| **Timeout** | Hindrar medlemmen från att skriva under en vald tid (högst 28 dagar utan Mute-roll) | 5 minuter, 1 timme, 1 dag, 28 dagar | <PremiumTag /> |
| **Jail** | Ger den [jailroll](./sanctions.mdx#jail) som är inställd på din server | Permanent, 1 timme, 1 dag, 7 dagar | <PremiumTag /> |

För sanktioner med varaktighet väljer du den i väljaren ”**Varaktighet**” (1 dag som standard), eller ”**Eget värde**” för att ange en egen (till exempel `5m`, `1h`, `2d`; minst 1 minut). Väljaren är gråad för Softban och Kick.

En **permanent** Ban eller Jail hävs inte av sig själv. Om du byter sanktion behålls den valda varaktigheten när den fortfarande är möjlig (en permanent kan inte bli en Timeout).

Bara **Ban** och **Softban** låter Discord radera det kapade kontots meddelanden på **hela servern** på en gång.

<PremiumCard only>

För de andra sanktionerna (Kick, Timeout, Jail) raderar RaidProtect själv meddelandena.

</PremiumCard>

:::info När sanktionen byts
- En **Jail** utan konfigurerad roll blir en **Timeout**. Väljaren visar det under sanktionen.
- Om din server har en [Mute-roll](./sanctions.mdx#mute) går en timeout som är längre än din [Mute-tröskel](./sanctions.mdx#mute-threshold) via den rollen.
- Om din server förlorar Premium går en Premium-sanktion automatiskt tillbaka till **Softban** vid nästa utlösning.
:::

### Frist före sanktion {#grace}

<SettingsPath to={['Skydd', 'HoneyPot', 'Frist före sanktion']} />

En välvillig medlem kan skriva i HoneyPot av misstag. **Fristen före sanktion** ger hen tid att säga till innan hen sanktioneras. Välj ”**Direkt sanktion**” (standard) eller ”**Fråga först, sanktion efter**” 30 sekunder, 1 minut, 2 minuter eller 5 minuter.

Med en frist:

- meddelandet **tas bort** och medlemmen **nämns** i fällkanalen, med knappen ”**Det var ett misstag**”;
- bara den medlemmen kan klicka på knappen. Om hen klickar i tid tillämpas ingen sanktion;
- om ingen klickar innan fristen går ut slår sanktionen till.

:::info
En spamrobot lägger vanligtvis upp samma text överallt. Ett konto som lägger upp **samma meddelande** någon annanstans sanktioneras **direkt**, utan att vänta.
:::

### Ignorerade medlemmar {#ignore}

<SettingsPath to={['Skydd', 'HoneyPot', 'Ignorerade medlemmar']} />

Välj **vem som inte sanktioneras** vid ett meddelande i HoneyPot:

- ”**Ingen (utom medlemmar som inte kan modereras)**” *(standard)*: alla sanktioneras, även personalen. Bara medlemmar som boten inte kan moderera (en roll högre än RaidProtects) skonas automatiskt.
- ”**Personal (Admin / Hantera server / Hantera kanaler)**”: medlemmar med behörigheten `Administratör`, `Hantera server` eller `Hantera kanaler` sanktioneras inte.
- ”**Medlemmar som Antispam ignorerar**”: RaidProtect återanvänder de roller och medlemmar som [Antispam](./anti-spam.mdx#ignore) ignorerar. Om listan är tom ignoreras medlemmar med behörigheten `Administratör`, `Hantera server` eller `Hantera meddelanden`.

RaidProtect **sanktionerar aldrig sig självt eller andra botar** i något fall: botar utlöser inte HoneyPot.

## <BotIcon name="ScamLens" />HoneyPot och ScamLens: vem gör vad? {#scamlens-combo}

**[ScamLens](./scam-images.md)** är RaidProtects skydd mot bedrägerier. Det är aktivt som standard på din server, utan någon inställning: det analyserar bilder, raderar de som är kända bedrägerier (krypto, falska giveaways, falska kasinoerbjudanden) och sanktionerar det komprometterade kontot, med mycket hög tillförlitlighet.

För bedrägerier via bilder räcker alltså ScamLens gott och väl. HoneyPot kompletterar det om du vill ha maximal säkerhet och blockera **andra typer av spam**. När båda är aktiva:

- **ScamLens går först.** Om bilden som läggs upp i HoneyPot redan är känd är det ScamLens som raderar meddelandet och sanktionerar det komprometterade kontot, och HoneyPots sanktion tillämpas inte dessutom. Om ScamLens raderar meddelandet utan att sanktionera sanktionerar HoneyPot genast, utan [frist](#grace).
- **HoneyPot tar över** för allt annat: nya bilder som ännu inte är kända, länkspam, massomnämnanden, textraider och robotar.
- **Varje ny bild som fångas av en HoneyPot berikar ScamLens**, som sedan kan blockera den på alla skyddade servrar.
- **ScamLens följer din HoneyPot:** så länge du inte ger det en egen inställning tillämpar det [sanktionen och varaktigheten](./scam-images.md#config) från din HoneyPot.

## Vanliga frågor {#faq}

### Hur blockerar jag spamrobotar på Discord?

Aktivera HoneyPot i `/settings`, fliken Skydd: en robot som skriver i alla kanaler skriver också i fällkanalen, och sanktioneras automatiskt. [Antispam](./anti-spam.mdx) tar hand om medlemmar som skickar för många meddelanden i de andra kanalerna, och [ScamLens](./scam-images.md) om bedrägeribilder.

### Hur skapar jag en HoneyPot-kanal på Discord?

Du behöver inte skapa kanalen själv. Kör kommandot `/honeypot` och klicka sedan på ”**Aktivera**”: RaidProtect skapar fällkanalen högst upp på servern, ställer in dess behörigheter och lägger upp varningsmeddelandet där.

### Är HoneyPot gratis?

Ja. Fällkanalen är gratis, med Softban eller Ban som sanktion. Kick, Timeout och Jail är förbehållna [Premium](/premium)-servrar.

### Är HoneyPot användbart om jag redan har ScamLens?

För bedrägerier via bilder räcker ScamLens gott och väl: det är aktivt som standard och upptäcker, raderar och sanktionerar helt själv. HoneyPot är mest användbart för att stoppa andra typer av spam, som länkspam, textraider och robotar.

### Vilken sanktion ger HoneyPot?

Som standard en Softban. Du kan välja en annan sanktion: Ban och Softban är gratis, medan Kick, Timeout och Jail är reserverade för Premium-servrar. HoneyPots Ban varar 1 dag som standard, och den tiden kan du ändra.

### En medlem skrev i HoneyPot av misstag, vad gör jag?

Aktivera fristen före sanktion: meddelandet tas bort, medlemmen nämns och har 30 sekunder till 5 minuter på sig att klicka på ”**Det var ett misstag**”. Om hen klickar i tid sanktioneras hen inte. Ett konto som har lagt upp samma meddelande någon annanstans sanktioneras däremot direkt.

### Sanktioneras personalen om de skriver i HoneyPot?

Det beror på alternativet ”**Ignorerade medlemmar**”. Som standard sanktioneras alla, även personalen. RaidProtect sanktionerar aldrig sig självt, och botar utlöser aldrig fällan.

### Vad händer med meddelandena från ett konto som HoneyPot har fångat?

Utöver sanktionen raderas de meddelanden som medlemmen har skickat under de senaste 10 minuterna på hela servern, för att stoppa spam som redan har hunnit spridas till andra kanaler.
