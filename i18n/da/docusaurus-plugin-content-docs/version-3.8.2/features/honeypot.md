---
title: HoneyPot
description: "RaidProtects HoneyPot er en fældekanal mod spam, som automatisk opdager og sanktionerer hackede konti og spambots på din Discord-server."
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<HoneypotMockup />

RaidProtects **HoneyPot** (eller fældekanal) er en funktion mod spam: en kanal, hvor **[ingen må skrive](/da/learn/honeypot-warming)**. Rigtige medlemmer ved, at de skal holde sig fra kanalen, så de eneste, der skriver i den, er **[hackede konti](/da/learn/token-grabber)** eller spambots. RaidProtect sanktionerer dem automatisk.

:::info
**Du har allerede ScamLens som standard.** Anti-svindel-funktionen [ScamLens](./scam-images.md) er aktiv på din server uden nogen indstilling: den er specialiseret i **svindelbilleder**, opdager og sletter dem og sanktionerer den kompromitterede konto med meget høj pålidelighed. Mod svindel med billeder er ScamLens derfor rigeligt. HoneyPot er især nyttig, hvis du vil have maksimal sikkerhed og blokere **andre typer spam**: linkspam, tekstraids og bots.
:::

## ❓ Hvordan virker det? {#working}

Når du aktiverer HoneyPot, opretter RaidProtect en tekstkanal **helt øverst på din server** med et tydeligt, tilfældigt valgt navn. Kanalen har tre kendetegn:
- **Alle kan skrive i den**, også medlemmer, der endnu ikke har bestået captchaen, og dem, der har [Jail-rollen](./sanctions.mdx#jail). Det er med vilje: en hacket konto eller en bot må ikke kunne undgå fælden.
- **En advarselsbesked** (»SEND IKKE NOGEN BESKED HER«) bliver sendt, når kanalen oprettes, med en knap »**Translate**«, så alle kan læse den på deres eget sprog.
- **En tæller for markerede konti** vises som en knap ved siden af »**Translate**«, så snart den første konto er fanget.

Så snart et medlem skriver i kanalen:
- anvender RaidProtect den **sanktion, du har valgt** (bandlysning, softban, udsmidning, timeout, jail eller mute) uden at sende vedkommende en privat besked.
- bliver de **beskeder, medlemmet har sendt inden for de seneste 10 minutter**, slettet på hele serveren for at stoppe spammen, hvis den allerede har bredt sig til andre kanaler.
- tilføjes handlingen til loggen over automatisk moderering (årsag: *Spam fra en kompromitteret brugerkonto*).

Hvis du har valgt en [frist før sanktion](#grace), får medlemmet først en chance for at sige, at det var en fejl.

## 🛠️ Opsæt HoneyPot {#config}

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

### Vælg sanktionen {#sanction}

Som standard giver HoneyPot en **Softban**. Flere [sanktioner](/da/learn/discord-sanctions) kan vælges i menuen »**Sanktion, der gives**«:

| Sanktion | Virkning | Tilgængelighed |
|---|---|---|
| **Bandlysning** | Fjerner medlemmet fra serveren og sletter vedkommendes seneste beskeder. Midlertidig (1 dag som standard). | Gratis |
| **Softban** | Bandlyser og ophæver bandlysningen igen: beskederne slettes, men medlemmet kan vende tilbage | Gratis |
| **Udsmidning (Kick)** | Fjerner medlemmet, som frit kan vende tilbage | Premium |
| **Timeout** | Forhindrer medlemmet i at skrive i et valgt tidsrum (maks. 28 dage) | Premium |
| **Jail** | Giver den [Jail-rolle](./sanctions.mdx#jail), der er indstillet på din server | Premium |
| **Mute** | Giver den [Mute-rolle](./sanctions.mdx#mute), der er indstillet på din server | Premium |

Ved sanktioner med varighed (Bandlysning, Timeout, Jail, Mute) vælger du en varighed i menuen »**Varighed**« (1 dag som standard), eller »**Tilpasset værdi**« for at skrive din egen (for eksempel `5m`, `1h`, `2d`; mindst 1 minut). Menuen er nedtonet ved Softban og Udsmidning, som ikke har nogen varighed.

Forslagene i menuen følger sanktionen:

| Sanktion | Foreslåede værdier |
|---|---|
| **Bandlysning** | Permanent, 1 dag, 7 dage, 30 dage |
| **Jail** | Permanent, 1 time, 1 dag, 7 dage |
| **Mute** | 5 minutter, 1 time, 1 dag, 7 dage |
| **Timeout** | 5 minutter, 1 time, 1 dag, 28 dage |

Bandlysning og Jail kan være **permanente**: sanktionen ophæves ikke af sig selv. Når du skifter sanktion, bevares den valgte varighed, hvis den stadig er mulig (en permanent varighed overføres ikke til en Timeout eller en Mute, og en Timeout bliver under 28 dage).

:::tip
**Softban** er et godt kompromis: den rydder beskederne og fjerner den hackede konto, men den retmæssige ejer kan vende tilbage, når kontoen er sikret.
:::

:::info
Kun **Bandlysning** og **Softban** gør det muligt for Discord at slette den hackede kontos beskeder **overalt på serveren** på én gang.  
Ved de andre sanktioner (Kick, Timeout, Jail, Mute) sletter RaidProtect selv beskederne: de er forbeholdt [Premium](/da/premium)-servere.
:::

:::info
- En **Jail** eller **Mute** uden indstillet rolle bliver til en **Timeout**. Menuen angiver det under sanktionen.
- Hvis din server mister Premium, vender en Premium-sanktion automatisk tilbage til **Softban** ved næste udløsning.
:::

### Frist før sanktion {#grace}

Et velmenende medlem kan komme til at skrive i HoneyPot ved en fejl. **Fristen før sanktion** giver vedkommende tid til at sige det, før der gives en sanktion.

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Beskyttelse**«.
3. Klik på »**Indstil**« ved siden af »**HoneyPot**«.
4. Under »**Frist før sanktion**« vælger du »**Øjeblikkelig sanktion**« (standard) eller »**Spørg først, sanktion efter**« 30 sekunder, 1 minut, 2 minutter eller 5 minutter.

Med en frist:
- bliver beskeden **fjernet**, og medlemmet bliver **omtalt** i fældekanalen med knappen »**Det var en fejl**«.
- kan kun dette medlem klikke på knappen. Hvis medlemmet klikker i tide, gives der ingen sanktion.
- falder sanktionen, hvis der ikke er klikket, før fristen udløber.

:::info
En spambot sender som regel den samme tekst overalt. En konto, der skriver **den samme besked** andre steder, sanktioneres **med det samme** uden at vente.
:::

### Ignorerede medlemmer {#ignore}

Du kan vælge, **hvem der ikke sanktioneres**, når de skriver i HoneyPot, i menuen »**Ignorerede medlemmer**«:
- »**Ingen (undtagen medlemmer, der ikke kan modereres)**« *(standard)*: alle sanktioneres, også staff. Kun medlemmer, som botten ikke kan moderere (en rolle højere end RaidProtects), skånes automatisk.
- »**Staff (Admin / Administrer server / Administrer kanaler)**«: medlemmer med tilladelsen `Administrator`, `Administrer server` eller `Administrer kanaler` sanktioneres ikke.
- »**Medlemmer, der ignoreres af Antispam**«: RaidProtect genbruger de roller og medlemmer, der ignoreres af [Anti-spam](./anti-spam.mdx#ignore). Hvis listen er tom, ignoreres de medlemmer, der har tilladelsen `Administrator`, `Administrer server` eller `Administrer beskeder`.

:::info
RaidProtect **sanktionerer under ingen omstændigheder sig selv eller andre bots**. Bots udløser ikke HoneyPot.
:::

## ℹ️ Kommandoen /honeypot {#command}

Kommandoen `/honeypot` åbner direkte indstillingsskærmen for HoneyPot uden om `/settings`. Den kræver tilladelsen `Administrer server`.

Brug kommandoen: ```/honeypot```

## 🤝 HoneyPot og ScamLens er bedst sammen {#scamlens-combo}

RaidProtect har allerede **[ScamLens](./scam-images.md)** indbygget. Den analyserer billeder og sletter dem, der er kendt svindel (krypto, falske giveaways, falske kasinotilbud).

De to arbejder hånd i hånd:
- **ScamLens går først.** Hvis billedet, der er sendt i HoneyPot, allerede er kendt, er det ScamLens, der sletter beskeden og sanktionerer den kompromitterede konto. HoneyPots sanktion gives ikke oveni. Hvis ScamLens sletter beskeden uden at sanktionere, sanktionerer HoneyPot straks uden [frist](#grace).
- **HoneyPot overtager** alt det andet: nye billeder, der endnu ikke er kendt, linkspam, masseomtaler, tekstraids og bots.
- **Hvert nyt billede, der fanges af en HoneyPot, styrker ScamLens**, som derefter kan blokere det på alle beskyttede servere.
- **ScamLens følger din HoneyPot**: så længe du ikke giver den en egen indstilling, bruger den [sanktionen og varigheden](./scam-images.md#config) fra din HoneyPot.

ScamLens er allerede aktiv som standard på din server. **Hvis du aktiverer HoneyPot, går der ikke noget i stykker**: den supplerer blot det, der allerede findes, og hjælper RaidProtect med at beskytte hele fællesskabet bedre.

## Ofte stillede spørgsmål {#faq}

### Er HoneyPot nyttig, hvis jeg allerede har ScamLens?

Mod svindel med billeder er ScamLens rigeligt: den er aktiv som standard og opdager, sletter og sanktionerer helt af sig selv. HoneyPot er især nyttig til at blokere andre typer spam, som linkspam, tekstraids og bots.

### Hvilken sanktion giver HoneyPot?

Som standard en Softban. Du kan vælge en anden sanktion: Bandlysning og Softban er gratis, mens Kick, Timeout, Jail og Mute er forbeholdt Premium-servere. Bandlysning i HoneyPot varer 1 dag som standard, og den varighed kan du ændre.

### Et medlem har skrevet i HoneyPot ved en fejl. Hvad gør jeg?

Aktivér fristen før sanktion: beskeden fjernes, medlemmet bliver omtalt og har fra 30 sekunder til 5 minutter til at klikke på »Det var en fejl«. Hvis medlemmet klikker i tide, sanktioneres vedkommende ikke. En konto, der har sendt den samme besked andre steder, sanktioneres derimod med det samme.

### Sanktioneres staff-medlemmer, hvis de skriver i HoneyPot?

Det afhænger af indstillingen »Ignorerede medlemmer«. Som standard sanktioneres alle, også staff. RaidProtect sanktionerer aldrig sig selv, og bots udløser aldrig fælden.

### Hvad sker der med beskederne fra en konto, der er fanget af HoneyPot?

Ud over sanktionen bliver de beskeder, medlemmet har sendt inden for de seneste 10 minutter, slettet på hele serveren for at stoppe spammen, hvis den allerede har bredt sig til andre kanaler.
