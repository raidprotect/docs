---
title: "HoneyPot til Discord: fældekanalen mod spammere"
heading: "HoneyPot: en fældekanal mod spammere"
sidebar_label: HoneyPot
description: "Opret en fældekanal på din Discord-server: hackede konti og spambots, der skriver i den, bliver sanktioneret, og deres beskeder slettet."
keywords: ["fældekanal", "botfælde", "lokkekanal", "honningkrukke", "fang spambots"]
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

En [hacket konto](/learn/token-grabber) eller en spambot sender ofte den samme besked i alle kanaler på en Discord-server. RaidProtects **HoneyPot** bruger det til at fange dem: det er en antispam-fældekanal, hvor **[ingen må skrive](/learn/honeypot-warming)**. Dine rigtige medlemmer undgår den, og dem, der alligevel skriver i den, bliver sanktioneret automatisk.

<HoneypotMockup />

<InBrief>

- <BotIcon name="HoneyPotWhite" />**Hvad den bruges til:** fange [hackede konti](/learn/hacked-account) og bots, der spammer links eller tekst.
- <BotIcon name="Sanctions" />**Som standard:** når den er aktiveret, giver den en softban med det samme.
- <BotIcon name="Settings" />**Hvor du indstiller den:** <SettingsPath to={['Beskyttelse', 'HoneyPot']} />

</InBrief>

## <BotIcon name="HoneyPotWhite" />Hvordan virker fældekanalen? {#working}

Når du aktiverer HoneyPot, opretter RaidProtect en tekstkanal **helt øverst på din server** med et tydeligt, tilfældigt valgt navn. Kanalen har tre kendetegn:

- **Alle kan skrive i den**, også medlemmer, der endnu ikke har bestået captchaen, og dem, der har [Jail-rollen](./sanctions.mdx#jail). Det er med vilje: en hacket konto eller en bot må ikke kunne undgå fælden.
- **En advarselsbesked** (»SEND IKKE NOGEN BESKED HER«) bliver sendt, når kanalen oprettes, med en knap »**Translate**«, så alle kan læse den på deres eget sprog.
- **En tæller for markerede konti** vises som en knap ved siden af »**Translate**«, så snart den første konto er fanget.

Så snart et medlem skriver i kanalen:

1. RaidProtect giver den **sanktion, du har valgt** (bandlysning, softban, udsmid, timeout eller jail), uden at sende en privat besked til medlemmet.
2. De **beskeder, som medlemmet har sendt de seneste 10 minutter,** slettes på hele serveren for at stoppe spammen, hvis den allerede har bredt sig til andre kanaler.
3. Handlingen tilføjes til logs over automatisk moderation (årsag: *Spam fra en kompromitteret brugerkonto*).

Hvis du har valgt en [frist før sanktion](#grace), får medlemmet først en chance for at sige, at det var en fejl.

## <BotIcon name="Settings" />Sæt HoneyPot op {#config}

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Beskyttelse**«.
3. Klik på »**Indstil**« ved siden af »**HoneyPot**«.
4. Klik på »**Aktivér**« øverst til højre: RaidProtect opretter kanalen, indstiller tilladelserne og sender advarselsbeskeden.

<Settings start="honeypot" />

Når kanalen er oprettet, kan du:

- **Genskabe kanalen** (knappen ved siden af »**HoneyPot-kanal**«): sletter den gamle kanal og opretter en ny med et nyt navn. Nyttigt, hvis du tror, at et medlem har delt navnet på fældekanalen for at hjælpe andre konti med at undgå den.
- **Deaktivere** (kontakten øverst til højre): sletter kanalen og stopper funktionen.

:::warning Nødvendige tilladelser
RaidProtect har brug for tilladelserne `Administrer kanaler` og `Bandlys medlemmer`. Uden dem vises en fejlboks, og knapperne er nedtonede.
:::

### Åbn skærmen med /honeypot {#command}

Kommandoen `/honeypot` åbner denne skærm direkte uden om `/settings`.

<Command name="/honeypot" />

### Vælg sanktionen {#sanction}

<SettingsPath to={['Beskyttelse', 'HoneyPot', 'Sanktion, der gives']} />

Som standard giver HoneyPot en **softban**. Det er et godt kompromis: den rydder beskederne og smider den hackede konto ud, men dens retmæssige ejer kan vende tilbage, når kontoen er sikret. Andre [sanktioner](/learn/discord-sanctions) er tilgængelige:

| Sanktion | Virkning | Foreslåede varigheder | Tilgængelighed |
|---|---|---|---|
| **Bandlysning** | Udelukker medlemmet fra serveren og sletter dets seneste beskeder. Midlertidig (1 dag som standard). | Permanent, 1 dag, 7 dage, 30 dage | Gratis |
| **Softban** | Bandlyser og ophæver derefter bandlysningen: sletter beskederne, men medlemmet kan vende tilbage | Ingen | Gratis |
| **Udsmid (Kick)** | Smider medlemmet ud, som frit kan vende tilbage | Ingen | <PremiumTag /> |
| **Timeout** | Forhindrer medlemmet i at skrive i en valgt periode (højst 28 dage uden Mute-rolle) | 5 minutter, 1 time, 1 dag, 28 dage | <PremiumTag /> |
| **Jail** | Giver den [Jail-rolle](./sanctions.mdx#jail), der er indstillet på din server | Permanent, 1 time, 1 dag, 7 dage | <PremiumTag /> |

Ved sanktioner med varighed vælger du den i vælgeren »**Varighed**« (1 dag som standard), eller »**Tilpasset værdi**«, hvis du vil skrive din egen (for eksempel `5m`, `1h`, `2d`, mindst 1 minut). Vælgeren er nedtonet for softban og udsmid.

En **permanent** bandlysning eller jail ophæves ikke af sig selv. Hvis du skifter sanktion, bevares den valgte varighed, når den stadig er mulig (en permanent varighed bliver ikke til en timeout).

Kun **Bandlysning** og **Softban** gør det muligt for Discord at slette den hackede kontos beskeder **overalt på serveren** på én gang.

<PremiumCard only>

Ved de andre sanktioner (Kick, Timeout, Jail) sletter RaidProtect selv beskederne.

</PremiumCard>

:::info Når sanktionen ændres
- En **Jail** uden indstillet rolle bliver til en **Timeout**. Menuen angiver det under sanktionen.
- Hvis din server har en [Mute-rolle](./sanctions.mdx#mute), går en timeout, der er længere end din [mute-grænse](./sanctions.mdx#mute-threshold), via den rolle.
- Hvis din server mister Premium, vender en Premium-sanktion automatisk tilbage til **Softban** ved næste udløsning.
:::

### Frist før sanktion {#grace}

<SettingsPath to={['Beskyttelse', 'HoneyPot', 'Frist før sanktion']} />

Et medlem i god tro kan skrive i HoneyPot ved en fejl. **Fristen før sanktion** giver vedkommende tid til at sige det, før sanktionen gives. Vælg »**Øjeblikkelig sanktion**« (standard) eller »**Spørg først, sanktion efter**« 30 sekunder, 1 minut, 2 minutter eller 5 minutter.

Med en frist:

- beskeden **fjernes**, og medlemmet **nævnes** i fældekanalen med knappen »**Det var en fejl**«.
- kun dette medlem kan klikke på knappen. Hvis medlemmet klikker i tide, gives ingen sanktion.
- falder sanktionen, hvis der ikke er klikket, før fristen udløber.

:::info
En spambot sender som regel den samme tekst overalt. En konto, der skriver **den samme besked** andre steder, sanktioneres **med det samme** uden at vente.
:::

### Ignorerede medlemmer {#ignore}

<SettingsPath to={['Beskyttelse', 'HoneyPot', 'Ignorerede medlemmer']} />

Vælg **hvem der ikke bliver sanktioneret**, når der skrives en besked i HoneyPot:

- »**Ingen (undtagen medlemmer, der ikke kan modereres)**« *(standard)*: alle sanktioneres, også staff. Kun medlemmer, som botten ikke kan moderere (en rolle højere end RaidProtects), skånes automatisk.
- »**Staff (Admin / Administrer server / Administrer kanaler)**«: medlemmer med tilladelsen `Administrator`, `Administrer server` eller `Administrer kanaler` sanktioneres ikke.
- »**Medlemmer, der ignoreres af Antispam**«: RaidProtect genbruger de roller og medlemmer, der ignoreres af [Anti-spam](./anti-spam.mdx#ignore). Hvis listen er tom, ignoreres de medlemmer, der har tilladelsen `Administrator`, `Administrer server` eller `Administrer beskeder`.

Uanset valg **sanktionerer RaidProtect aldrig sig selv eller andre bots**: bots udløser ikke HoneyPot.

## <BotIcon name="ScamLens" />HoneyPot og ScamLens: hvem gør hvad? {#scamlens-combo}

**[ScamLens](./scam-images.md)** er RaidProtects beskyttelse mod svindel. Den er aktiv som standard på din server uden nogen indstilling: den analyserer billeder, sletter dem, der er kendt svindel (krypto, falske giveaways, falske kasinotilbud), og sanktionerer den kompromitterede konto med meget høj pålidelighed.

Til svindel med billeder er ScamLens derfor rigeligt. HoneyPot supplerer den, hvis du vil have maksimal sikkerhed og blokere **andre typer spam**. Når begge er aktive:

- **ScamLens går først.** Hvis billedet, der er sendt i HoneyPot, allerede er kendt, er det ScamLens, der sletter beskeden og sanktionerer den kompromitterede konto. HoneyPots sanktion gives ikke oven i. Hvis ScamLens sletter beskeden uden at sanktionere, sanktionerer HoneyPot med det samme uden [frist](#grace).
- **HoneyPot overtager** alt det andet: nye billeder, der endnu ikke er kendt, linkspam, masseomtaler, tekstraids og bots.
- **Hvert nyt billede, der fanges af en HoneyPot, styrker ScamLens**, som derefter kan blokere det på alle beskyttede servere.
- **ScamLens følger din HoneyPot**: så længe du ikke giver den en egen indstilling, bruger den [sanktionen og varigheden](./scam-images.md#config) fra din HoneyPot.

## Ofte stillede spørgsmål {#faq}

### Hvordan blokerer jeg spambots på Discord?

Aktivér HoneyPot i `/settings` under fanen Beskyttelse: en bot, der skriver i alle kanaler, skriver også i fældekanalen og bliver sanktioneret automatisk. [Anti-spam](./anti-spam.mdx) tager sig af medlemmer, der sender for mange beskeder i de andre kanaler, og [ScamLens](./scam-images.md) af svindelbilleder.

### Hvordan opretter jeg en HoneyPot-kanal på Discord?

Du behøver ikke selv oprette kanalen. Kør kommandoen `/honeypot`, og klik på »**Aktivér**«: RaidProtect opretter fældekanalen øverst på serveren, indstiller dens tilladelser og sender advarselsbeskeden i den.

### Er HoneyPot gratis?

Ja. Fældekanalen er gratis med softban eller bandlysning som sanktion. Udsmid, timeout og jail er forbeholdt [Premium](/premium)-servere.

### Er HoneyPot nyttig, hvis jeg allerede har ScamLens?

Mod svindel med billeder er ScamLens rigeligt: den er aktiv som standard og opdager, sletter og sanktionerer helt af sig selv. HoneyPot er især nyttig til at blokere andre typer spam, som linkspam, tekstraids og bots.

### Hvilken sanktion giver HoneyPot?

Som standard en Softban. Du kan vælge en anden sanktion: Bandlysning og Softban er gratis, mens Kick, Timeout og Jail er forbeholdt Premium-servere. Bandlysning i HoneyPot varer 1 dag som standard, og den varighed kan du ændre.

### Et medlem har skrevet i HoneyPot ved en fejl. Hvad gør jeg?

Aktivér fristen før sanktion: beskeden fjernes, medlemmet nævnes og har 30 sekunder til 5 minutter til at klikke på »**Det var en fejl**«. Hvis medlemmet klikker i tide, bliver det ikke sanktioneret. En konto, der har sendt den samme besked andre steder, sanktioneres derimod med det samme.

### Bliver staff sanktioneret, hvis de skriver i HoneyPot?

Det afhænger af indstillingen »**Ignorerede medlemmer**«. Som standard bliver alle sanktioneret, også staff. RaidProtect sanktionerer aldrig sig selv, og bots udløser aldrig fælden.

### Hvad sker der med beskederne fra en konto, der er fanget af HoneyPot?

Ud over sanktionen bliver de beskeder, medlemmet har sendt inden for de seneste 10 minutter, slettet på hele serveren for at stoppe spammen, hvis den allerede har bredt sig til andre kanaler.
