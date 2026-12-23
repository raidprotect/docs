---
title: HoneyPot
description: "RaidProtects HoneyPot er en fellekanal mot spam som oppdager og sanksjonerer kapra kontoer og spamboter på Discord-serveren din automatisk."
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<HoneypotMockup />

**HoneyPot** (eller fellekanalen) i RaidProtect er en funksjon mot spam: en kanal der **[ingen skal skrive](/no/learn/honeypot-warming)**. Ekte medlemmer vet at de skal holde seg unna denne kanalen, så de eneste som poster der, er **[kapra kontoer](/no/learn/token-grabber)** eller spamboter. RaidProtect sanksjonerer dem automatisk.

:::info
**Du har allerede ScamLens som standard.** Svindelbeskyttelsen [ScamLens](./scam-images.md) er aktiv på serveren din uten noe oppsett. Den er spesialisert på **svindelbilder**, og oppdager og sletter dem og sanksjonerer den kompromitterte kontoen med svært høy treffsikkerhet. Mot svindel med bilder er derfor ScamLens mer enn nok. HoneyPot er mest nyttig hvis du vil ha maksimal sikkerhet og blokkere **andre typer spam**: lenkespam, tekstraid og boter.
:::

## ❓ Hvordan fungerer det? {#working}

Når du slår på HoneyPot, oppretter RaidProtect en tekstkanal **helt øverst på serveren din**, med et tydelig navn som velges tilfeldig. Kanalen har tre kjennetegn:
- **Alle kan skrive der**, også medlemmer som ikke har bestått captchaen ennå og de som har [Jail-rollen](./sanctions.mdx#jail). Det er med vilje: en kapra konto eller en bot skal ikke kunne unngå fellen.
- **En advarselsmelding** («IKKE SEND MELDINGER HER») postes når kanalen opprettes, med en knapp «**Translate**» slik at alle kan lese den på sitt eget språk.
- **En teller for merkede kontoer** vises som en knapp ved siden av «**Translate**» så snart den første kontoen er tatt.

Så snart et medlem poster i kanalen:
- bruker RaidProtect **sanksjonen du har valgt** (utestengelse, softban, utkastelse, timeout, jail eller mute), uten å sende en direktemelding til medlemmet.
- slettes **meldingene medlemmet har sendt de siste 10 minuttene** på hele serveren, for å stoppe spammen hvis den allerede har spredt seg til andre kanaler.
- legges handlingen til i loggene for automatisk moderering (årsak: *Spam fra en kompromittert brukerkonto*).

Hvis du har valgt en [frist før sanksjon](#grace), får medlemmet først en sjanse til å si at det var en feil.

## 🛠️ Sette opp HoneyPot {#config}

1. Bruk [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Beskyttelse**».
3. Klikk på «**Konfigurer**» ved siden av «**HoneyPot**».
4. Klikk på «**Aktiver**» øverst til høyre: RaidProtect oppretter kanalen, stiller inn tillatelsene og poster advarselsmeldingen.

<Settings start="honeypot" />

Når kanalen er opprettet, kan du:
- **Opprette kanalen på nytt** (knappen ved siden av «**HoneyPot-kanal**»): sletter den gamle kanalen og oppretter en ny med et nytt navn. Nyttig hvis du tror at et medlem har delt navnet på fellekanalen for å hjelpe andre kontoer med å unngå den.
- **Deaktivere** (bryteren øverst til høyre): sletter kanalen og stopper funksjonen.

:::warning Nødvendige tillatelser
RaidProtect trenger tillatelsene `Administrer kanaler` og `Utesteng medlemmer`. Uten dem vises en feilmelding, og knappene er nedtonet.
:::

### Velge sanksjon {#sanction}

Som standard bruker HoneyPot en **softban**. Flere [sanksjoner](/no/learn/discord-sanctions) er tilgjengelige i menyen «**Sanksjon som brukes**»:

| Sanksjon | Effekt | Tilgjengelighet |
|---|---|---|
| **Utestengelse** | Utestenger medlemmet fra serveren og sletter de siste meldingene. Midlertidig (1 dag som standard). | Gratis |
| **Softban** | Utestenger og opphever utestengelsen med en gang: meldingene slettes, men medlemmet kan komme tilbake | Gratis |
| **Utkastelse (Kick)** | Kaster medlemmet ut, som fritt kan komme tilbake | Premium |
| **Timeout** | Hindrer medlemmet i å snakke i en valgt tid (maks 28 dager) | Premium |
| **Jail** | Gir [Jail-rollen](./sanctions.mdx#jail) som er satt opp på serveren din | Premium |
| **Mute** | Gir [Mute-rollen](./sanctions.mdx#mute) som er satt opp på serveren din | Premium |

For sanksjoner med varighet (utestengelse, timeout, jail, mute) velger du en varighet i menyen «**Varighet**» (1 dag som standard), eller «**Egendefinert verdi**» for å skrive inn din egen (for eksempel `5m`, `1h`, `2d`, minst 1 minutt). Menyen er nedtonet for softban og utkastelse, som ikke har noen varighet.

Forslagene i menyen følger sanksjonen:

| Sanksjon | Foreslåtte valg |
|---|---|
| **Utestengelse** | Permanent, 1 dag, 7 dager, 30 dager |
| **Jail** | Permanent, 1 time, 1 dag, 7 dager |
| **Mute** | 5 minutter, 1 time, 1 dag, 7 dager |
| **Timeout** | 5 minutter, 1 time, 1 dag, 28 dager |

Utestengelse og jail kan være **permanente**: sanksjonen oppheves ikke av seg selv. Når du bytter sanksjon, beholdes den valgte varigheten hvis den fortsatt er mulig (en permanent varighet føres ikke over til timeout eller mute, og en timeout holder seg under 28 dager).

:::tip
**Softban** er et godt kompromiss: den rydder bort meldingene og kaster ut den kapra kontoen, men den rettmessige eieren kan komme tilbake når kontoen er sikret igjen.
:::

:::info
Bare **utestengelse** og **softban** lar Discord slette meldingene fra den kapra kontoen **overalt på serveren** i ett steg.  
For de andre sanksjonene (utkastelse, timeout, jail, mute) sletter RaidProtect meldingene selv: de er forbeholdt [Premium](/no/premium)-servere.
:::

:::info
- En **jail** eller **mute** uten oppsatt rolle blir en **timeout**. Menyen viser dette under sanksjonen.
- Hvis serveren mister Premium, går en Premium-sanksjon automatisk tilbake til **softban** neste gang fellen utløses.
:::

### Frist før sanksjon {#grace}

Et medlem i god tro kan skrive i HoneyPot ved en feil. **Fristen før sanksjon** gir medlemmet tid til å si fra før det sanksjoneres.

1. Bruk [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Beskyttelse**».
3. Klikk på «**Konfigurer**» ved siden av «**HoneyPot**».
4. Under «**Frist før sanksjon**» velger du «**Umiddelbar sanksjon**» (standard) eller «**Spør først, sanksjon etter**» 30 sekunder, 1 minutt, 2 minutter eller 5 minutter.

Med en frist:
- fjernes meldingen, og medlemmet **nevnes** i fellekanalen, med knappen «**Det var en feil**»;
- bare dette medlemmet kan klikke på knappen. Hvis medlemmet klikker i tide, brukes ingen sanksjon;
- hvis ingen klikker før fristen er ute, utløses sanksjonen.

:::info
En spambot poster som regel den samme teksten overalt. En konto som poster **den samme meldingen** andre steder, sanksjoneres **med en gang**, uten å vente.
:::

### Ignorerte medlemmer {#ignore}

Du kan velge **hvem som ikke sanksjoneres** når de skriver i HoneyPot, i menyen «**Ignorerte medlemmer**»:
- «**Ingen (unntatt medlemmer som ikke kan modereres)**» *(standard)*: alle sanksjoneres, også staben. Bare medlemmer som boten ikke kan moderere (en rolle som står høyere enn RaidProtects), skånes automatisk.
- «**Staben (Admin / Administrer server / Administrer kanaler)**»: medlemmer med tillatelsen `Administrator`, `Administrer server` eller `Administrer kanaler` sanksjoneres ikke.
- «**Medlemmer som Antispam ignorerer**»: RaidProtect bruker på nytt rollene og medlemmene som [Anti-spam](./anti-spam.mdx#ignore) ignorerer. Hvis den listen er tom, ignoreres medlemmer med tillatelsen `Administrator`, `Administrer server` eller `Administrer meldinger`.

:::info
RaidProtect **sanksjonerer aldri seg selv eller andre boter**, uansett. Boter utløser ikke HoneyPot.
:::

## ℹ️ Kommandoen /honeypot {#command}

Kommandoen `/honeypot` åpner oppsettsskjermen for HoneyPot direkte, uten å gå via `/settings`. Den krever tillatelsen `Administrer server`.

Bruk kommandoen: ```/honeypot```

## 🤝 HoneyPot og ScamLens er best sammen {#scamlens-combo}

RaidProtect har allerede **[ScamLens](./scam-images.md)** innebygd. Den analyserer bilder og sletter de som er kjente svindelforsøk (krypto, falske giveaways, falske kasinotilbud).

De to jobber hånd i hånd:
- **ScamLens går først.** Hvis bildet som er postet i HoneyPot allerede er kjent, er det ScamLens som sletter meldingen og sanksjonerer den kompromitterte kontoen. Sanksjonen fra HoneyPot kommer ikke i tillegg. Hvis ScamLens sletter meldingen uten å sanksjonere, sanksjonerer HoneyPot med en gang, uten [frist](#grace).
- **HoneyPot tar over** for alt det andre: nye bilder som ikke er kjente ennå, lenkespam, masse-nevninger, tekstraid og boter.
- **Hvert nye bilde som fanges av en HoneyPot, gjør ScamLens bedre.** ScamLens kan deretter blokkere det på alle beskyttede servere.
- **ScamLens følger HoneyPot**: så lenge du ikke gir den et eget oppsett, bruker den [sanksjonen og varigheten](./scam-images.md#config) fra HoneyPot.

ScamLens er allerede aktiv som standard på serveren din. **Å slå på HoneyPot ødelegger ingenting**: den kommer bare i tillegg til det som allerede finnes, og hjelper RaidProtect med å beskytte hele fellesskapet bedre.

## Ofte stilte spørsmål {#faq}

### Er HoneyPot nyttig hvis jeg allerede har ScamLens?

Mot svindel med bilder er ScamLens mer enn nok: den er aktiv som standard og oppdager, sletter og sanksjonerer helt på egen hånd. HoneyPot er mest nyttig for å blokkere andre typer spam, som lenkespam, tekstraid og boter.

### Hvilken sanksjon bruker HoneyPot?

Som standard en softban. Du kan velge en annen sanksjon: utestengelse og softban er gratis, mens utkastelse, timeout, jail og mute er forbeholdt Premium-servere. Utestengelsen fra HoneyPot varer 1 dag som standard, og du kan endre varigheten.

### Et medlem skrev i HoneyPot ved en feil. Hva gjør jeg?

Slå på fristen før sanksjon: meldingen fjernes, medlemmet nevnes og har fra 30 sekunder til 5 minutter på seg til å klikke på «Det var en feil». Klikker medlemmet i tide, sanksjoneres det ikke. En konto som har postet den samme meldingen andre steder, sanksjoneres derimot med en gang.

### Sanksjoneres staben hvis de skriver i HoneyPot?

Det kommer an på valget «Ignorerte medlemmer». Som standard sanksjoneres alle, også staben. RaidProtect sanksjonerer aldri seg selv, og boter utløser aldri fellen.

### Hva skjer med meldingene til en konto som er tatt av HoneyPot?

I tillegg til sanksjonen slettes meldingene medlemmet har sendt de siste 10 minuttene på hele serveren, for å stoppe spammen hvis den allerede har spredt seg til andre kanaler.
