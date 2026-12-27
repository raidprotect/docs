---
title: "HoneyPot på Discord: fellekanalen mot spammere"
heading: "HoneyPot: en fellekanal mot spammere"
sidebar_label: HoneyPot
description: "Lag en fellekanal på Discord-serveren din: kapra kontoer og spamboter som skriver der, sanksjoneres, og meldingene deres slettes."
keywords: ["fellekanal", "botfelle", "lokkekanal", "honningkrukke", "fange spamboter"]
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

En [kapra konto](/learn/token-grabber) eller en spambot poster ofte den samme meldingen i alle kanalene på en Discord-server. **HoneyPot** i RaidProtect bruker det til å fange dem: det er en antispam-fellekanal der **[ingen skal skrive](/learn/honeypot-warming)**. De ekte medlemmene dine unngår den, og de som likevel poster der, sanksjoneres automatisk.

<HoneypotMockup />

<InBrief>

- <BotIcon name="HoneyPotWhite" />**Hva den brukes til:** fange [kaprede kontoer](/learn/hacked-account) og boter som spammer lenker eller tekst.
- <BotIcon name="Sanctions" />**Som standard:** når den er slått på, gir den en softban med en gang.
- <BotIcon name="Settings" />**Hvor du stiller den inn:** <SettingsPath to={['Beskyttelse', 'HoneyPot']} />

</InBrief>

## <BotIcon name="HoneyPotWhite" />Hvordan fungerer fellekanalen? {#working}

Når du slår på HoneyPot, oppretter RaidProtect en tekstkanal **helt øverst på serveren din**, med et tydelig navn som velges tilfeldig. Kanalen har tre kjennetegn:

- **Alle kan skrive der**, også medlemmer som ikke har bestått captchaen ennå og de som har [Jail-rollen](./sanctions.mdx#jail). Det er med vilje: en kapra konto eller en bot skal ikke kunne unngå fellen.
- **En advarselsmelding** («IKKE SEND MELDINGER HER») postes når kanalen opprettes, med en knapp «**Translate**» slik at alle kan lese den på sitt eget språk.
- **En teller for merkede kontoer** vises som en knapp ved siden av «**Translate**» så snart den første kontoen er tatt.

Så snart et medlem poster i kanalen:

1. RaidProtect gir **sanksjonen du har valgt** (utestengelse, softban, utkastelse, timeout eller jail), uten å sende medlemmet en privat melding.
2. **Meldingene medlemmet har sendt de siste 10 minuttene**, slettes på hele serveren, for å stoppe spammen hvis den allerede har spredt seg til andre kanaler.
3. Handlingen legges til i loggene for automatisk moderering (årsak: *Spam fra en kompromittert brukerkonto*).

Hvis du har valgt en [frist før sanksjon](#grace), får medlemmet først en sjanse til å si at det var en feil.

## <BotIcon name="Settings" />Sett opp HoneyPot {#config}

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

### Åpne skjermen med /honeypot {#command}

Kommandoen `/honeypot` åpner denne skjermen direkte, uten å gå via `/settings`.

<Command name="/honeypot" />

### Velge sanksjon {#sanction}

<SettingsPath to={['Beskyttelse', 'HoneyPot', 'Sanksjon som brukes']} />

Som standard gir HoneyPot en **softban**. Det er et godt kompromiss: den rydder bort meldingene og kaster ut den kapra kontoen, men den rettmessige eieren kan komme tilbake når kontoen er sikret. Andre [sanksjoner](/learn/discord-sanctions) er tilgjengelige:

| Sanksjon | Effekt | Foreslåtte varigheter | Tilgjengelighet |
|---|---|---|---|
| **Utestengelse** | Utestenger medlemmet fra serveren og sletter de siste meldingene. Midlertidig (1 dag som standard). | Permanent, 1 dag, 7 dager, 30 dager | Gratis |
| **Softban** | Utestenger og opphever deretter utestengelsen: meldingene slettes, men medlemmet kan komme tilbake | Ingen | Gratis |
| **Utkastelse (Kick)** | Kaster ut medlemmet, som fritt kan komme tilbake | Ingen | <PremiumTag /> |
| **Timeout** | Hindrer medlemmet i å snakke i en valgt tid (maks 28 dager uten Mute-rolle) | 5 minutter, 1 time, 1 dag, 28 dager | <PremiumTag /> |
| **Jail** | Gir [Jail-rollen](./sanctions.mdx#jail) som er satt opp på serveren din | Permanent, 1 time, 1 dag, 7 dager | <PremiumTag /> |

For sanksjoner med varighet velger du den i velgeren «**Varighet**» (1 dag som standard), eller «**Egendefinert verdi**» for å skrive din egen (for eksempel `5m`, `1h`, `2d`, minst 1 minutt). Velgeren er nedtonet for softban og utkastelse.

En **permanent** utestengelse eller jail oppheves ikke av seg selv. Hvis du bytter sanksjon, beholdes den valgte varigheten når den fortsatt er mulig (en permanent sanksjon blir ikke til en timeout).

Bare **utestengelse** og **softban** lar Discord slette meldingene fra den kapra kontoen **overalt på serveren** i ett steg.

<PremiumCard only>

For de andre sanksjonene (utkastelse, timeout, jail) sletter RaidProtect meldingene selv.

</PremiumCard>

:::info Når sanksjonen endres
- En **jail** uten oppsatt rolle blir en **timeout**. Menyen viser dette under sanksjonen.
- Hvis serveren din har en [Mute-rolle](./sanctions.mdx#mute), går en timeout som er lengre enn din [Mute-terskel](./sanctions.mdx#mute-threshold), via denne rollen.
- Hvis serveren mister Premium, går en Premium-sanksjon automatisk tilbake til **softban** neste gang fellen utløses.
:::

### Frist før sanksjon {#grace}

<SettingsPath to={['Beskyttelse', 'HoneyPot', 'Frist før sanksjon']} />

Et medlem i god tro kan skrive i HoneyPot ved en feil. **Fristen før sanksjon** gir medlemmet tid til å si fra før det sanksjoneres. Velg «**Umiddelbar sanksjon**» (standard) eller «**Spør først, sanksjon etter**» 30 sekunder, 1 minutt, 2 minutter eller 5 minutter.

Med en frist:

- meldingen **fjernes**, og medlemmet **nevnes** i fellekanalen, med knappen «**Det var en feil**».
- bare dette medlemmet kan klikke på knappen. Hvis medlemmet klikker i tide, gis ingen sanksjon.
- hvis ingen klikker før fristen er ute, utløses sanksjonen.

:::info
En spambot poster som regel den samme teksten overalt. En konto som poster **den samme meldingen** andre steder, sanksjoneres **med en gang**, uten å vente.
:::

### Ignorerte medlemmer {#ignore}

<SettingsPath to={['Beskyttelse', 'HoneyPot', 'Ignorerte medlemmer']} />

Velg **hvem som ikke sanksjoneres** ved en melding i HoneyPot:

- «**Ingen (unntatt medlemmer som ikke kan modereres)**» *(standard)*: alle sanksjoneres, også staben. Bare medlemmer som boten ikke kan moderere (en rolle som står høyere enn RaidProtects), skånes automatisk.
- «**Staben (Admin / Administrer server / Administrer kanaler)**»: medlemmer med tillatelsen `Administrator`, `Administrer server` eller `Administrer kanaler` sanksjoneres ikke.
- «**Medlemmer som Antispam ignorerer**»: RaidProtect bruker på nytt rollene og medlemmene som [Anti-spam](./anti-spam.mdx#ignore) ignorerer. Hvis den listen er tom, ignoreres medlemmer med tillatelsen `Administrator`, `Administrer server` eller `Administrer meldinger`.

RaidProtect **sanksjonerer aldri seg selv eller andre boter**, uansett valg: boter utløser ikke HoneyPot.

## <BotIcon name="ScamLens" />HoneyPot og ScamLens: hvem gjør hva? {#scamlens-combo}

**[ScamLens](./scam-images.md)** er svindelvernet i RaidProtect. Det er aktivt som standard på serveren din, uten noe oppsett: det analyserer bilder, sletter dem som er kjente svindler (krypto, falske giveaways, falske kasinotilbud) og sanksjonerer den kompromitterte kontoen, med svært høy treffsikkerhet.

Mot svindel med bilder er ScamLens derfor mer enn nok. HoneyPot kommer i tillegg hvis du vil ha maksimal sikkerhet og blokkere **andre typer spam**. Når begge er aktive:

- **ScamLens kommer først.** Hvis bildet som er postet i HoneyPot allerede er kjent, er det ScamLens som sletter meldingen og sanksjonerer den kompromitterte kontoen. Sanksjonen fra HoneyPot gis ikke i tillegg. Hvis ScamLens sletter meldingen uten å sanksjonere, sanksjonerer HoneyPot med en gang, uten [frist](#grace).
- **HoneyPot tar over** for alt det andre: nye bilder som ikke er kjente ennå, lenkespam, masse-nevninger, tekstraid og boter.
- **Hvert nye bilde som fanges av en HoneyPot, gjør ScamLens bedre.** ScamLens kan deretter blokkere det på alle beskyttede servere.
- **ScamLens følger HoneyPot**: så lenge du ikke gir den et eget oppsett, bruker den [sanksjonen og varigheten](./scam-images.md#config) fra HoneyPot.

## Ofte stilte spørsmål {#faq}

### Hvordan blokkerer jeg spamboter på Discord?

Slå på HoneyPot i `/settings`, fanen Beskyttelse: en bot som poster i alle kanaler, skriver også i fellekanalen og sanksjoneres automatisk. [Antispam](./anti-spam.mdx) tar seg av medlemmer som sender for mange meldinger i de andre kanalene, og [ScamLens](./scam-images.md) av svindelbilder.

### Hvordan oppretter jeg en HoneyPot-kanal på Discord?

Du trenger ikke opprette kanalen selv. Skriv kommandoen `/honeypot` og klikk på «**Slå på**»: RaidProtect oppretter fellekanalen øverst på serveren, stiller inn tillatelsene og poster advarselsmeldingen der.

### Er HoneyPot gratis?

Ja. Fellekanalen er gratis, med softban eller utestengelse som sanksjon. Utkastelse, timeout og jail er forbeholdt [Premium](/premium)-servere.

### Er HoneyPot nyttig hvis jeg allerede har ScamLens?

Mot svindel med bilder er ScamLens mer enn nok: den er aktiv som standard og oppdager, sletter og sanksjonerer helt på egen hånd. HoneyPot er mest nyttig for å blokkere andre typer spam, som lenkespam, tekstraid og boter.

### Hvilken sanksjon gir HoneyPot?

Som standard en softban. Du kan velge en annen sanksjon: utestengelse og softban er gratis, mens utkastelse, timeout og jail er forbeholdt Premium-servere. Utestengelsen fra HoneyPot varer 1 dag som standard, og du kan endre varigheten.

### Et medlem skrev i HoneyPot ved en feil, hva gjør jeg?

Slå på fristen før sanksjon: meldingen fjernes, medlemmet nevnes og har fra 30 sekunder til 5 minutter på å klikke på «**Det var en feil**». Klikker medlemmet i tide, sanksjoneres det ikke. En konto som har postet den samme meldingen andre steder, sanksjoneres derimot med en gang.

### Sanksjoneres staben hvis den skriver i HoneyPot?

Det avhenger av valget «**Ignorerte medlemmer**». Som standard sanksjoneres alle, også staben. RaidProtect sanksjonerer aldri seg selv, og boter utløser aldri fellen.

### Hva skjer med meldingene til en konto som er fanget av HoneyPot?

I tillegg til sanksjonen slettes meldingene medlemmet har sendt de siste 10 minuttene på hele serveren, for å stoppe spammen hvis den allerede har spredt seg til andre kanaler.
