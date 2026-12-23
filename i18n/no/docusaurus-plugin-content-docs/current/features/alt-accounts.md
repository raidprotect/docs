---
title: Dobbeltkontoer
description: "RaidProtects dobbeltkontoer kobler sammen kontoene til én og samme person på Discord-serveren din: utestenger du én, utestenges de andre, uten omgåelse."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

**Dobbeltkontoer** lar teamet ditt oppgi at flere Discord-kontoer tilhører én og samme person. [Sanksjonene](./sanctions.mdx) mot den ene utvides da til de andre: et utestengt medlem kommer ikke tilbake med en ny konto for å omgå sanksjonen.

<ExperimentCard title="Identity Update">

Dobbeltkontoer er en del av **Identity Update**, under utprøving og allerede tilgjengelig i beta.

</ExperimentCard>

## ❓ Hvordan fungerer det? {#working}

- **Én gruppe per person**: en gruppe samler kontoene teamet ditt regner som én og samme person. Gruppene tilhører serveren din: ingenting deles med andre servere.
- **Delte sanksjoner** ([Premium](/no/premium)): utestengelse, utkastelse, mute, jail og timeout utvides til de andre kontoene i gruppen, etter [modusen](#modes) du velger for hver sanksjon. Sanksjonen forblir i navnet til den valgte kontoen, og de andre får statusen den gir. Den utvides aldri til kontoer som modererer serveren (administrasjon, administrasjon av serveren, utestengelse, utkastelse eller timeout av medlemmer), til eieren eller til boter. Uten Premium kan kontoer kobles og vises, men ingen sanksjon utvides: loggen over sanksjonen nevner da de andre kontoene til medlemmet.
- **Felles oppheving**: å oppheve sanksjonen mot én av kontoene, hvilken som helst, opphever den for alle, med eller uten Premium.
- **Gruppesøk**: når du [søker etter sanksjoner](./sanctions.mdx#search) mot en konto, vises også sanksjonene mot de andre kontoene i gruppen.
- **Discords AutoMod**: timeouts og mutes gitt av Discords AutoMod utvides også til koblede kontoer.
- **Oppdaget av captchaen**: [captcha-Activityen](./captcha.md#activity-alts) kan selv koble to kontoer når den er sikker på at de tilhører samme person, eller [varsle teamet ditt](#alerts) om en sannsynlig kobling. Den bygger på enheten, [aldri på IP-adressen](#ip).
- **Logger**: koblinger, fjerninger og endringer av hovedkonto registreres i [modereringsloggene](./moderation.mdx#logs). Loggen over en sanksjon nevner de koblede kontoene med brukernavnet deres, og i embed-format har den en knapp «**Koblede kontoer**» som åpner `/alt`-panelet til det sanksjonerte medlemmet.

**Grenser:** ingen på antall kontoer per gruppe eller antall grupper. En sanksjon utvides til **10 koblede kontoer** om gangen: de neste sanksjoneres ved neste melding eller når de ankommer, og knappen under sanksjonen sanksjonerer dem med en gang.

## 🔗 Koble kontoer med /alt {#alt}

Bruk kommandoen: ```/alt [user] [other]```

- Uten alternativ: viser listen over gruppene av koblede kontoer på serveren. Knappen «**Koble kontoer**» kobler der to medlemmer av serveren, eller to kontoer som ikke er på serveren, via ID-ene deres.
- Med `[user]`: viser gruppen til denne kontoen, eller bare denne kontoen hvis den ikke er koblet til noen andre. Hver konto vises med statusen sin (utestengt fra serveren, på serveren, ikke på serveren, i karantene), med hovedkontoen øverst.
- Med `[user]` og `[other]`: kobler de to kontoene direkte, oppgitt som samme person.

Hvis en av kontoene i gruppen allerede er utestengt ([Premium](/no/premium)), deler de koblede kontoene den samme utestengelsen: RaidProtect foreslår at du «**Utesteng også**» de andre kontoene, «**Opphev utestengelsen**» for den utestengte kontoen for alle, eller bestemmer deg «**Senere**».

Erstatt `[user]` og `[other]` med omtalen eller [ID-en](../guides/id.mdx) til kontoene du ønsker. Boter kan ikke kobles.

Fra panelet til en gruppe:

- «**Koble et medlem**» legger en konto til gruppen: et medlem av serveren, eller Discord-ID-en til en konto som ikke er på serveren.
- Hver konto har sin egen «...»-meny: «**Hovedkonto**» gjør den til kontoen som blir når [Én konto per person](#single-account) er aktivert, «**Åpne dens /alt**» viser panelet dens og «**Fjern fra gruppen**» bryter koblingen. En konto som er fjernet, behandles ikke lenger som samme person, men hvis den ble utestengt sammen med gruppen, forblir den utestengt.

Du finner også koblede kontoer for et medlem i [modereringsvisningen `/modview`](./moderation.mdx#modview), med knappen «**Administrer**».

:::info
Kommandoen `/alt` og knappene dens krever tillatelsen **Utesteng medlemmer**.
:::

## 🛠️ Konfigurasjon av dobbeltkontoer {#config}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Moderering**».
3. Klikk på «**Konfigurer**» ved siden av «**Dobbeltkontoer**».

<Settings start="alts" />

Skjermen åpner med den gratis innstillingen [Én konto per person](#single-account), og deretter kommer sanksjonene for koblede kontoer, merket Premium der de er det.

### Sanksjoner for lenkede kontoer <span className="badge-premium">Premium</span> {#modes}

For hver sanksjon velger du hvordan den utvides til gruppen:

1. På skjermen Dobbeltkontoer klikker du på «**Rediger**» ved siden av «**Sanksjoner for lenkede kontoer**».
2. I vinduet velger du en modus for hver sanksjon.

Velgeren «**Sett alt til…**» på skjermen bruker den samme modusen på alle sanksjonene på én gang.

<SettingsModal name="altsModes" />

| Modus | Effekt | Sanksjoner det gjelder |
|---|---|---|
| «**Med en gang**» *(standard)* | Utestengelse: alle koblede kontoer utestenges umiddelbart, enten de er til stede eller ikke. Utkastelse: de koblede kontoene som er på serveren, kastes også ut. Mute, jail og timeout: kontoene som er til stede, sanksjoneres med en gang, de andre når de ankommer. | Alle |
| «**Til stede med en gang, de andre ved ankomst**» | Kontoene som er til stede, utestenges umiddelbart, og kontoene som er fraværende, utestenges hvis de blir med på serveren mens utestengelsen varer. | Utestengelse |
| «**Felle**» | Bare den valgte kontoen sanksjoneres. En annen konto i gruppen som ankommer eller skriver mens sanksjonen varer, regnes som omgåelse og får [sanksjonen for omgåelse](#evasion). | Alle unntatt utkastelse |
| «**Av**» | Sanksjonen gjelder bare den valgte kontoen. | Alle |

### Gruppesanksjon {#group-sanction}

Når en sanksjon utvides til flere kontoer, vises den i historikken ([`/sanctions`](./sanctions.mdx#search), `/modview`) som **én enkelt gruppesanksjon** (for eksempel «**Gruppeutestengelse**»), som lister kontoene det gjelder («**Kontoer**») med status for hver. Hver konto beholder sin egen linje, merket «Del av gruppesanksjonen». Å avbryte, slette eller endre (årsak, varighet) gruppesanksjonen gjelder alle kontoene samtidig. En konto ser bare sin egen linje i `/my-sanctions`.

### Sanksjon for omgåelse {#evasion}

Sanksjonen for omgåelse gis til en koblet konto som er tatt i modusen «**Felle**»: den ankommer serveren eller skriver der mens gruppens sanksjon varer.

1. På skjermen Dobbeltkontoer klikker du på «**Rediger**» ved siden av «**Sanksjon for omgåelse**».
2. I vinduet velger du «**Sanksjon**» og om nødvendig «**Varighet**».

<SettingsModal name="altsEvasion" />

- «**Resten av sanksjonen**» *(standard)*: kontoen deler gruppens sanksjon til den tar slutt, uten en sanksjon i eget navn.
- **En sanksjon** (Utestengelse, Utkastelse, Mute, Jail eller Timeout): den gis i kontoens eget navn, med egen varighet, og gjelder deretter for hele gruppen. En mute eller en jail kommer tilbake hvis kontoen forlater serveren og blir med igjen. La varigheten stå tom for en permanent sanksjon (f.eks. `1h`, `3d`, `2w`).

:::info
En timeout krever alltid en varighet, på maks 28 dager. Mute og jail krever at [rollen](./sanctions.mdx#config) deres er konfigurert.
:::

### Én konto per person {#single-account}

Med denne innstillingen, gratis akkurat som oppdagelsen via captchaen, er det bare **hovedkontoen** i hver gruppe som beveger seg fritt på serveren. De andre kontoene settes i **karantene** med [jail-rollen](./sanctions.mdx#jail) (sanksjonen «**Karantene**» i historikken). De kommer seg ut av den av seg selv hvis de blir hovedkonto eller fjernes fra gruppen.

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Moderering**».
3. Klikk på «**Konfigurer**» ved siden av «**Dobbeltkontoer**».
4. Klikk på «**Aktiver**» ved siden av «**Én konto per person**».

:::info
Denne innstillingen krever en [jail-rolle](./sanctions.mdx#jail). Hvis det ikke finnes noen, foreslår et vindu «**Slå på og konfigurer jail**»: innstillingen slås på, og de sekundære kontoene settes i karantene så snart rollen finnes.
:::

For å bytte hovedkonto i en gruppe bruker du `/alt` med en av kontoene og deretter velgeren «**Rediger en konto i gruppen**».

RaidProtect husker om en kobling kommer fra teamet ditt eller fra boten ([captchaen](./captcha.md#activity-alts)). Å bekrefte en kobling som boten har satt, manuelt gjør den til en kobling fra teamet ditt, og en kobling som teamet ditt har satt, blir aldri en kobling fra boten igjen.

### Varsler om dobbeltkontoer {#alerts}

Ved captchaen varsler en ny ankomst som sannsynligvis er koblet til et medlem av serveren din, teamet ditt, som kobler eller ikke. En kobling som settes automatisk, varsler ikke. Et medlem du sanksjonerer, og som RaidProtect kjenner sannsynlige dobbeltkontoer til, blir også meldt til deg, i bekreftelsen av sanksjonen eller med et varsel «**Trolig dobbeltkonto: … (sanksjonert medlem)**».

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Moderering**».
3. Klikk på «**Konfigurer**» ved siden av «**Dobbeltkontoer**».
4. På linjen «**Varsler om dobbeltkontoer**» klikker du på «**Terskler**» eller «**Kanal og rolle**». Oppsummeringen på linjen beskriver hver terskel og nevner kanalen og rollen.

**Terskler:**

| Innstilling | Verdier | Standard |
|---|---|---|
| «**Varselterskel**» | «**Aldri**» (tvilstilfellene blir i captcha-loggene), «**Svak**», «**Sannsynlig**» eller «**Sterk**»: sikkerheten fra og med der teamet varsles | Sannsynlig |
| «**Terskel for automatisk lenking**» | «**Sannsynlig**», «**Sterk**» eller «**Aldri automatisk**»: sikkerheten fra og med der captchaen kobler selv. Teamet og grupper som allerede er dannet, kobles aldri automatisk | Sterk |

Varselterskelen forblir strengt lavere enn terskelen for automatisk lenking.

**Kanal og rolle:** velg «**Varselkanal**» (valgfritt: ellers rapportkanalen til [rapportene](./reports.md), deretter captcha-loggene, uten omtale) og «**Omtale**»: en rolle, @everyone eller @here. Avkryssingsboksene «**Opprett kanalen**» og «**Opprett rollen**» lar RaidProtect opprette en kanal #varsler-dobbeltkontoer, stengt for @everyone, og en rolle «Varsler dobbeltkontoer»: en avkrysset boks går foran den valgte kanalen eller rollen. Rollen varsles ved første mistenkte, deretter hvert 5. varsel eller hver time.

I et varsel har hver sannsynlige konto sin egen linje og «...»-meny: «**Koble**» eller «**Behold ukoblet**» for et tvilstilfelle, «**Fjern kobling**» eller «**Behold koblet**» for en kobling som er satt automatisk. Ett valg erstatter menyen med utfallet og navnet til den som avgjorde det. Varselet er behandlet når alle linjene er det.

## Ofte stilte spørsmål {#faq}

### Deles dobbeltkontoer mellom servere?

Nei. Gruppene tilhører serveren din, og ingenting deles med andre servere.

### Bruker RaidProtect IP-adressen for å oppdage dobbeltkontoer? {#ip}

Nei. Vi henter aldri IP-adressen: boten får den ikke fra Discord, og [captcha-Activityen](./captcha.md#privacy) går via Discords proxy, som ikke sender den videre. Dobbeltkontoer kobles av teamet ditt med `/alt`, eller oppdages av enhetskontrollen, som gjøres med medlemmets samtykke. En kobling som bare bygger på enheten, brukes aldri automatisk: den foreslås for teamet ditt. Hvis du vil vite mer, kan du lese artikkelen vår om [captcha og verifisering på Discord](/no/learn/captcha-discord#alts).

### Hva skjer når jeg opphever utestengelsen av en av kontoene?

Å oppheve sanksjonen mot én av kontoene opphever den for alle kontoene i gruppen.

### Kan jeg koble en konto som ikke er på serveren min?

Ja. I `/alt`-panelet klikker du på «**Koble et medlem**» og skriver inn Discord-ID-en.

### Hvem kan bruke /alt?

Medlemmer som har tillatelsen **Utesteng medlemmer**.
