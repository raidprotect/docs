---
title: "Dobbeltkontoer på Discord: oppdag og sanksjoner dem"
heading: "Dobbeltkontoer: oppdag og sanksjoner dem"
sidebar_label: Dobbeltkontoer
description: "Oppdag dobbeltkontoer på Discord-serveren din, koble dem med /alt og hindre et utestengt medlem i å komme tilbake med en ny konto."
keywords: ["alt-konto", "ekstra konto", "annen konto", "dobbeltkonto", "omgå en ban", "utestengt bruker tilbake", "ban evasion"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Du utestenger et medlem fra Discord-serveren din, og dagen etter er medlemmet tilbake med en ny konto. Med **dobbeltkontoer** i RaidProtect kan teamet ditt erklære at flere kontoer tilhører samme person. [Sanksjonene](./sanctions.mdx) mot én konto gjelder da også de andre.

<ExperimentCard title="Identity Update">

**Identity Update** er et eksperiment kun for <PremiumTag />-servere.

</ExperimentCard>

<InBrief>

- <BotIcon name="User" />**Hva den brukes til:** koble kontoene til samme person, slik at personen ikke kan omgå sanksjonene sine.
- <BotIcon name="Alert" />**Som standard:** ved captchaen varsler en sannsynlig dobbeltkonto teamet ditt. Boten kobler bare kontoer med sikkerheten «**Sterk**» på egen hånd.
- <BotIcon name="Settings" />**Hvor du stiller den inn:** <SettingsPath to={['Moderering', 'Dobbeltkontoer']} />

</InBrief>

## <BotIcon name="User" />Hvordan fungerer dobbeltkontoer? {#working}

En **gruppe** samler kontoene som teamet ditt mener tilhører samme person. Gruppene tilhører serveren din: ingenting deles med andre servere. En konto kommer inn i en gruppe på to måter:

- **Av teamet ditt**, med [kommandoen `/alt`](#alt).
- **Av captchaen:** [captcha-Activityen](./captcha.md#activity-alts) kan koble to kontoer selv når den er sikker på at det er samme person, eller [varsle teamet ditt](#alerts) om en sannsynlig kobling. Den bygger på enheten, [aldri på IP-adressen](#ip).

Når kontoene er koblet:

- **Delte sanksjoner** <PremiumTag />: utestengelse, utkastelse, mute, jail og timeout gjelder også de andre kontoene i gruppen, etter [modusen](#modes) du velger for hver sanksjon. Sanksjonen står fortsatt i navnet til den valgte kontoen, og de andre får statusen. Timeouts og mutes satt av Discords AutoMod gjelder også de andre kontoene.
- **Felles opphevelse:** hvis du opphever sanksjonen mot én av kontoene, uansett hvilken, oppheves den for alle.
- **Gruppesøk**: når du [søker etter sanksjoner](./sanctions.mdx#search) mot en konto, vises også sanksjonene mot de andre kontoene i gruppen.
- **Logger**: koblinger, fjerninger og endringer av hovedkonto registreres i [modereringsloggene](./moderation.mdx#logs). Loggen over en sanksjon nevner de koblede kontoene med brukernavnet deres, og i embed-format har den en knapp «**Koblede kontoer**» som åpner `/alt`-panelet til det sanksjonerte medlemmet.

En sanksjon gjelder **aldri** kontoer som modererer serveren (administrasjon, serveradministrasjon, utestengelse, utkastelse eller utestengelse av medlemmer fra kanaler), eieren eller boter.

**Grenser:** ingen grense for antall kontoer per gruppe eller antall grupper. En sanksjon gjelder **10 koblede kontoer** om gangen: de neste sanksjoneres ved neste melding eller når de ankommer, og knappen under sanksjonen sanksjonerer dem med en gang.

## <BotIcon name="Invite" />Koble kontoer med /alt {#alt}

<Command name="/alt [user] [other]" />

<Settings start="alt:panel" />

- **Uten valg** viser kommandoen listen over gruppene med koblede kontoer på serveren. Knappen «**Koble kontoer**» der kobler to medlemmer på serveren, eller to kontoer som ikke er der, via ID-ene deres.
- **Med `[user]`** viser den gruppen til kontoen, eller bare kontoen hvis den ikke er koblet til noen andre. Hver konto vises med status (utestengt fra serveren, på serveren, ikke på serveren, i karantene), med hovedkontoen øverst.
- **Med `[user]` og `[other]`** kobler den de to kontoene direkte, erklært som samme person.

Bytt ut `[user]` og `[other]` med omtalen eller [ID-en](../guides/id.mdx) til de ønskede kontoene. Boter kan ikke kobles. Knappene i `/alt` krever samme tillatelse som kommandoen.

Hvis en av kontoene i gruppen allerede er utestengt, deler de koblede kontoene samme utestengelse <PremiumTag />. RaidProtect foreslår at du «**Utesteng også**» de andre kontoene, «**Opphev utestengelsen**» for den utestengte kontoen for alle, eller bestemmer deg «**Senere**».

### Administrer en gruppe {#manage-group}

Fra panelet til en gruppe legger «**Koble et medlem**» til en konto: et medlem på serveren, eller Discord-ID-en til en konto som ikke er på serveren. Hver konto har også en «...»-meny:

- «**Hovedkonto**» gjør den til kontoen som blir igjen når [Én konto per person](#single-account) er slått på.
- «**Åpne dens /alt**» viser panelet til kontoen.
- «**Fjern fra gruppen**» bryter koblingen. En konto som er fjernet, behandles ikke lenger som samme person, men hvis den ble utestengt sammen med gruppen, forblir den utestengt.

Du finner også koblede kontoer for et medlem i [modereringsvisningen `/modview`](./moderation.mdx#modview), med knappen «**Administrer**».

## <BotIcon name="Settings" />Oppsett av dobbeltkontoer {#config}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Moderering**».
3. Klikk på «**Konfigurer**» ved siden av «**Dobbeltkontoer**».

<Settings start="alts" />

Skjermen åpnes på innstillingen [Én konto per person](#single-account), og deretter kommer sanksjonene for koblede kontoer.

### Sanksjoner for lenkede kontoer <span className="badge-premium">Premium</span> {#modes}

<SettingsPath to={['Moderering', 'Dobbeltkontoer', 'Sanksjoner for lenkede kontoer']} />

<PremiumCard only compact>

For hver sanksjon velger du hvordan den gjelder gruppen: klikk på «**Rediger**», og velg deretter en modus for hver av dem. Velgeren «**Sett alt til…**» på skjermen bruker samme modus på alle sanksjonene på én gang.

</PremiumCard>

<SettingsModal name="altsModes" />

| Modus | Effekt | Sanksjoner det gjelder |
|---|---|---|
| «**Med en gang**» *(standard)* | Utestengelse: alle koblede kontoer utestenges umiddelbart, enten de er til stede eller ikke. Utkastelse: de koblede kontoene som er på serveren, kastes også ut. Mute, jail og timeout: kontoene som er til stede, sanksjoneres med en gang, de andre når de ankommer. | Alle |
| «**Til stede med en gang, de andre ved ankomst**» | Kontoene som er til stede, utestenges umiddelbart, og kontoene som er fraværende, utestenges hvis de blir med på serveren mens utestengelsen varer. | Utestengelse |
| «**Felle**» | Bare den valgte kontoen sanksjoneres. En annen konto i gruppen som ankommer eller skriver mens sanksjonen varer, regnes som omgåelse og får [sanksjonen for omgåelse](#evasion). | Alle unntatt utkastelse |
| «**Av**» | Sanksjonen gjelder bare den valgte kontoen. | Alle |

### Gruppesanksjon {#group-sanction}

Når en sanksjon gjelder flere kontoer, viser historikken ([`/sanctions`](./sanctions.mdx#search), `/modview`) **én enkelt gruppesanksjon**, for eksempel «**Gruppeutestengelse**». Den lister de berørte kontoene («**Kontoer**») med status for hver av dem.

- Å oppheve, slette eller endre (årsak, varighet) gruppesanksjonen virker på alle kontoene samtidig.
- Hver konto beholder sin egen linje, merket «Del av gruppesanksjonen». Det er den eneste linjen kontoen ser i `/my-sanctions`.

### Sanksjon for omgåelse {#evasion}

<SettingsPath to={['Moderering', 'Dobbeltkontoer', 'Sanksjon for omgåelse']} />

Den gjelder en koblet konto i modusen «**Felle**»: kontoen kommer til serveren eller skriver der mens gruppens sanksjon varer. Klikk på «**Rediger**», og velg deretter «**Sanksjon**» og eventuelt «**Varighet**»:

- «**Resten av sanksjonen**» *(standard)*: kontoen deler gruppens sanksjon til den tar slutt, uten en sanksjon i eget navn.
- **En sanksjon** (Utestengelse, Utkastelse, Mute, Jail eller Timeout): den gis i kontoens eget navn, med egen varighet, og gjelder deretter for hele gruppen. En mute eller en jail kommer tilbake hvis kontoen forlater serveren og blir med igjen. La varigheten stå tom for en permanent sanksjon (f.eks. `1h`, `3d`, `2w`).

<SettingsModal name="altsEvasion" />

:::info
En timeout krever alltid en varighet, på maks 28 dager. Mute og jail krever at [rollen](./sanctions.mdx#config) deres er konfigurert.
:::

### Én konto per person {#single-account}

<SettingsPath to={['Moderering', 'Dobbeltkontoer', 'Én konto per person']} />

Klikk på «**Slå på**» for at bare **hovedkontoen** i hver gruppe skal ferdes på serveren. De andre kontoene settes i **karantene** med [jail-rollen](./sanctions.mdx#jail) (sanksjonen «**Karantene**» i historikken). De kommer ut av seg selv hvis de blir hovedkonto eller fjernes fra gruppen.

:::info
Denne innstillingen krever en [jail-rolle](./sanctions.mdx#jail). Hvis det ikke finnes noen, foreslår et vindu «**Slå på og konfigurer jail**»: innstillingen slås på, og de sekundære kontoene settes i karantene så snart rollen finnes.
:::

For å bytte hovedkonto i en gruppe bruker du `/alt` med en av kontoene og deretter velgeren «**Rediger en konto i gruppen**».

RaidProtect husker om en kobling kommer fra teamet ditt eller fra boten ([captchaen](./captcha.md#activity-alts)). Å bekrefte en kobling som boten har satt, manuelt gjør den til en kobling fra teamet ditt, og en kobling som teamet ditt har satt, blir aldri en kobling fra boten igjen.

### Varsler om dobbeltkontoer {#alerts}

<SettingsPath to={['Moderering', 'Dobbeltkontoer', 'Varsler om dobbeltkontoer']} />

Teamet ditt varsles i to tilfeller:

- **Ved captchaen**, når et nytt medlem sannsynligvis er koblet til et medlem på serveren din. Teamet ditt velger om det skal kobles. En kobling som settes automatisk, varsler ikke.
- **Ved en sanksjon**, når RaidProtect kjenner sannsynlige dobbeltkontoer til det sanksjonerte medlemmet. De meldes til deg i bekreftelsen av sanksjonen eller i et varsel «**Sannsynlig dobbeltkonto: … (sanksjonert medlem)**».

Klikk på «**Terskler**» eller «**Kanal og rolle**» for å stille inn disse varslene. Oppsummeringen på linjen beskriver hver terskel og nevner kanalen og rollen.

**Terskler:**

| Innstilling | Verdier | Standard |
|---|---|---|
| «**Varselterskel**» | «**Aldri**» (tvilstilfellene blir i captcha-loggene), «**Svak**», «**Sannsynlig**» eller «**Sterk**»: sikkerheten fra og med der teamet varsles | Sannsynlig |
| «**Terskel for automatisk lenking**» | «**Sannsynlig**», «**Sterk**» eller «**Aldri automatisk**»: sikkerheten fra og med der captchaen kobler selv. Teamet og grupper som allerede er dannet, kobles aldri automatisk | Sterk |

Varselterskelen forblir strengt lavere enn terskelen for automatisk lenking.

**Kanal og rolle:**

- «**Varselkanal**»: valgfri. Uten valgt kanal går varslene til kanalen for [rapporter](./reports.md), deretter til captcha-loggene, uten omtale.
- «**Omtale**»: en rolle, `@everyone` eller `@here`. Rollen varsles ved første mistenkte, deretter for hvert 5. varsel eller hver time.
- «**Opprett kanalen**» og «**Opprett rollen**»: RaidProtect oppretter en kanal #varsler-dobbeltkontoer, stengt for `@everyone`, og en rolle «Dobbeltkonto-varsler». Et avkrysset valg går foran den valgte kanalen eller rollen.

**Behandle et varsel:** hver sannsynlige konto har sin linje og sin «...»-meny. Velg «**Koble**» eller «**Behold ukoblet**» ved tvil, «**Fjern kobling**» eller «**Behold koblet**» for en kobling som er satt automatisk. Et valg erstatter menyen med utfallet og navnet til den som avgjorde. Varselet er behandlet når alle linjene er det.

## Ofte stilte spørsmål {#faq}

### Hvordan oppdager jeg om et medlem har en dobbeltkonto på Discord?

Med [captchaen](./captcha.md#activity-alts) i RaidProtect meldes et nytt medlem som sannsynligvis styres av samme person som et medlem på serveren din, til teamet ditt. For å se kontoene som allerede er koblet til et medlem, bruker du `/alt` med omtalen eller [ID-en](../guides/id.mdx) til medlemmet.

### Hvordan hindrer jeg et utestengt medlem i å komme tilbake med en annen konto?

Koble kontoene med `/alt`. I modusen «**Med en gang**» utestenger du alle de andre når du utestenger én, også dem som ikke er på serveren. At sanksjoner gjelder flere kontoer, er forbeholdt [Premium](/premium)-servere.

### Hvordan forbyr jeg dobbeltkontoer på en Discord-server?

Slå på [Én konto per person](#single-account): bare hovedkontoen i hver gruppe beholder tilgangen til serveren, de andre settes i karantene med Jail-rollen. Innstillingen virker på kontoene som er koblet av teamet ditt eller av captchaen.

### Deles dobbeltkontoer mellom servere?

Nei. Gruppene tilhører serveren din, og ingenting deles med andre servere.

### Bruker RaidProtect IP-adressen til å oppdage dobbeltkontoer? {#ip}

Nei. Vi henter aldri IP-adressen: boten får den ikke fra Discord, og [captcha-Activityen](./captcha.md#privacy) går via Discords proxy, som ikke sender den videre. Dobbeltkontoer kobles av teamet ditt med `/alt`, eller oppdages av enhetskontrollen, som gjøres med medlemmets samtykke. En kobling som bare bygger på enheten, brukes aldri automatisk: den foreslås for teamet ditt. Hvis du vil vite mer, kan du lese artikkelen vår om [captcha og verifisering på Discord](/learn/captcha-discord#alts).

### Hva skjer når jeg opphever utestengelsen av en av kontoene?

Å oppheve sanksjonen mot én av kontoene opphever den for alle kontoene i gruppen.

### Kan jeg koble en konto som ikke er på serveren min?

Ja. I `/alt`-panelet klikker du på «**Koble et medlem**» og skriver inn Discord-ID-en.

### Hvem kan bruke /alt?

Medlemmer som har tillatelsen **Utesteng medlemmer**.
