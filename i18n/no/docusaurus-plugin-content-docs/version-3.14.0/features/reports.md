---
title: Rapporter
description: "RaidProtects rapportsystem lar fellesskapet ditt melde fra om mistenkelig innhold og mistenkelige medlemmer, med en oversiktlig behandling for moderatorene dine."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

<ReportsMockup />

RaidProtects rapportsystem lar fellesskapet ditt melde fra til moderatorene om mistenkelige meldinger og medlemmer med noen få klikk, via et høyreklikk, en egen knapp eller kommandoen `/report`. Det kan settes opp slik at teamet ditt behandler rapportene mest mulig effektivt.

## ❓ Hvordan fungerer rapporter? {#working}
Medlemmer kan rapportere innhold på 4 hovedmåter.

1. **Høyreklikk på en melding**
Et medlem kan høyreklikke på en melding som etter medlemmets mening bryter reglene, velge **`Apper`** og deretter klikke på **`Rapporter melding`**. Et vindu åpnes der medlemmet oppgir årsaken til rapporten.

2. **Høyreklikk på en profil**
På samme måte kan et medlem høyreklikke på en profil som medlemmet synes er problematisk, velge **`Apper`** og deretter klikke på **`Rapporter bruker`**. Et vindu åpnes da der medlemmet kan angi hva som rapporteres (profilbilde, brukernavn, bio, aktivitet i talekanal, aktivitet i direktemeldinger) og årsaken. Vinduet tilbyr også «**Meldinger på serveren**»: rapporttråden tar da med de siste meldingene i kanalen, **slettede meldinger inkludert** (merket som slettet, med det rapporterte medlemmet i fet skrift), innenfor vinduet til [meldingene i minnet](./logs.md#cache) (30 minutter, 24 timer med Premium).

3. **Knapp på et informasjonspanel**
Hvis funksjonen «Rapportering» er slått på på et [informasjonspanel (`/display public`)](./display.mdx), er det en knapp «**Rapporter et medlem**» rett under panelet, slik at medlemmer raskt kan rapportere en bruker.

4. **Skråstrekkommando**
Medlemmer kan også rapportere en bruker med kommandoen **`/report`** i hvilken som helst kanal på serveren.

Bruk kommandoen: ```/report (member)```

Erstatt `(member)` med ønsket bruker. Årsaken skriver du deretter inn i et vindu, som ved høyreklikk på en profil.

:::info
Når du slår på rapporter, slås også [mellomlagringen av meldinger](./moderation.mdx#snipe) på: RaidProtect beholder meldingene i minnet i 30 minutter (24 timer med [Premium](/no/premium)) for å legge det rapporterte innholdet ved varselet.
:::

## 🚩 Konfigurasjon av rapporter {#config}

Rapportene kommer til en **rapportkanal**. Hvis du ikke velger noen, sendes de til den generelle loggkanalen din. Alle innstillingene finnes på én og samme skjerm:

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Moderering**».
3. Klikk på «**Konfigurer**» ved siden av «**Rapporter**».
4. Klikk på «**Aktiver**» til høyre for tittelen på skjermen for å slå på rapportsystemet.

<Settings start="reports" />

### Sette opp kanalen {#config-channel}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Moderering**».
3. Klikk på «**Konfigurer**» ved siden av «**Rapporter**».
4. Klikk på «**Rediger**» ved siden av «**Mottak av rapporter**».
5. I vinduet velger du ønsket kanal (_f.eks. #rapporter_), eller krysser av for «**Opprett en kanal for meg**» slik at RaidProtect oppretter en privat kanal `rapporter`.

Hvis du ikke velger noen kanal, eller velger loggkanalen, følger rapportene den generelle loggkanalen din.

<SettingsModal name="reportChannel" />

### Sette opp varslingsrollen {#config-role}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Moderering**».
3. Klikk på «**Konfigurer**» ved siden av «**Rapporter**».
4. Klikk på «**Rediger**» ved siden av «**Varslingsrolle**».
5. I vinduet velger du ønsket rolle (_f.eks. @Moderator eller @Rapportvarsler_), eller krysser av for en «**Annen omtale**»: `@everyone`, `@here` eller «**Opprett en rolle for meg**» (RaidProtect oppretter rollen `Ny rapport`).

Uten en rolle som er satt opp, er det `@here` som omtales.

<SettingsModal name="reportRole" />

:::warning
Kanalen må være forbeholdt moderatorer og administratorer for at rapportene skal behandles riktig.
:::

### Gruppering av rapporter {#group}

Bryteren «**Gruppering**» avgjør hvordan flere rapporter mot samme medlem vises:

- **Slått på** *(standard)*: rapportene mot samme medlem samles i ett enkelt varsel.
- **Slått av**: hver rapport oppretter sitt eget varsel.

Klikk på «**Aktiver**» eller «**Deaktiver**» ved siden av «**Gruppering**» på skjermen Rapporter.

<a id="config-notify"></a>

### Varsling av rapportøren {#notify}

Knappen «**Rediger**» ved siden av «**Varsling av rapportøren**» åpner et vindu der du velger hva medlemmet som sendte rapporten, får i DM når rapporten er behandlet:

| Nivå | Effekt |
|---|---|
| **Av** | Rapportører får ingen varsling. |
| **Bare behandling** *(standard)* | Rapportøren får beskjed om at rapporten er behandlet. |
| **Med utfallet** | Rapportøren får vite om rapporten ble godtatt eller avvist. |
| **Med moderatoren** | Rapportøren får også vite hvilken moderator som behandlet rapporten. |

Rapportøren får bare én melding per rapport, selv om den ble gruppert med andre.

<SettingsModal name="reportNotify" />

<a id="config-trusted-role"></a>

### Tillitsrolle <span className="badge-premium">Premium</span> {#trusted-role}

«**Tillitsrollen**» lar de mest pålitelige medlemmene dine handle umiddelbart i en nødssituasjon: når et medlem med denne rollen sender en rapport, kan medlemmet krysse av for «**Forebyggende tiltak**» for å gi den rapporterte brukeren en **forebyggende timeout på 24 timer**, mens man venter på at en moderator behandler rapporten.

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Moderering**».
3. Klikk på «**Konfigurer**» ved siden av «**Rapporter**».
4. Klikk på «**Rediger**» ved siden av «**Tillitsrolle**».
5. I vinduet velger du rollen, eller krysser av for «**Opprett en rolle for meg**» (RaidProtect oppretter rollen `Pålitelig rapportør`). La feltet stå tomt for å slå av tillitsrollen.

Slik fungerer den forebyggende timeouten:

- Den forebyggende timeouten er **stille**: den rapporterte brukeren får ingen DM før en moderator har bekreftet sanksjonen.
- Årsaken er «**Forebyggende sanksjon:**» etterfulgt av årsaken til rapporten.
- Hvis rapporten gjelder en melding, slettes meldingen.
- Varselet merkes som hastende: omtalen innledes med «**🛑 Hastet rapport**».
- Sanksjonen er knyttet til rapporten: moderatoren som behandler den, kan bekrefte eller avbryte sanksjonen.

:::info
Denne funksjonen er forbeholdt [**Premium**](/no/premium)-servere.
:::

### Rapportørenes omdømme {#bad-reporters}

Knappen «**Rediger**» ved siden av «**Falske rapportører**» åpner vinduet «**Rapportørenes omdømme**», som lar deg gripe inn overfor medlemmer hvis rapporter jevnlig blir avvist:

- **Terskel**: antall avviste rapporter før det handles (3, 5, 6, 10 eller 15; «**Deaktivert**» som standard).
- **Vindu**: perioden det regnes over (7, 14, 30, 60 eller 90 dager; 30 dager som standard).
- **Handling** når terskelen er nådd:
  - «**Varsle moderatorene**» *(standard)*: det sendes et varsel med knappen «**Blokker rapporter**» og en sanksjonsknapp (f.eks. «**Advar rapportøren**»).
  - «**Blokker automatisk**»: medlemmet kan ikke lenger sende rapporter.
  - «**Sanksjoner automatisk**»: den konfigurerte sanksjonen gis.
  - «**Blokker og sanksjoner**»: kombinerer de to foregående handlingene.
- **Sanksjon**: sanksjonen som gis til den falske rapportøren (Advarsel som standard, Timeout, Mute, Utkastelse eller Utestengelse).

<SettingsModal name="reportBad" />

:::info
Uten en konfigurert [mute-rolle](./sanctions.mdx#mute) faller sanksjonen Mute tilbake til en timeout.
:::

:::tip
Du kan også blokkere et medlem fra å sende rapporter manuelt når som helst med [kommandoen `/block`](./utilities.mdx#block).
:::

## Behandle rapporter {#manage}

Hver rapport kommer til den konfigurerte kanalen som et varsel med flere handlinger:

- **🙋 Ta saken:** Klikk på «**Ta saken**» for å si fra til de andre moderatorene at du tar deg av denne rapporten. Knappen blir da «**Tatt**».

- **✅ Løst:** Hvis rapporten er gyldig, men ingen sanksjon er nødvendig (saken er ordnet på en annen måte: en påminnelse, meldingen slettet av avsenderen selv …), klikker du på «**Løst**». Rapporten markeres som godtatt, uten at den rapporterte brukeren sanksjoneres. Hvis du vil sanksjonere, bruker du heller menyen «**Sanksjoner dette medlemmet…**» nedenfor.

- **❌ Avslå:** Hvis rapporten ikke er berettiget, klikker du på «**Avslå**». Avslagene telles med i [rapportørenes omdømme](#bad-reporters).

- **⚖️ Sanksjoner:** Menyen «**Sanksjoner dette medlemmet…**», som er tilgjengelig når rapporten er tatt, lar deg gi den rapporterte brukeren en sanksjon direkte, uten å forlate rapportkanalen.

Når [grupperingen](#group) er slått på, legges de neste rapportene mot samme medlem til det eksisterende varselet (for eksempel «**3 meldinger og 1 profil rapportert av 2 brukere**») i stedet for å opprette et nytt.

:::note
Sørg for at moderatorene dine er godt opplært i å bruke denne funksjonen, og oppmuntre de aktive medlemmene dine til å bruke den på en ansvarlig måte!
:::

## Ofte stilte spørsmål {#faq}

### Hvordan rapporterer jeg et medlem eller en melding?

Et medlem kan høyreklikke på en melding eller en profil, velge «Apper» og deretter «Rapporter melding» eller «Rapporter bruker». Medlemmet kan også bruke knappen på et informasjonspanel, eller kommandoen `/report (member)` i hvilken som helst kanal: årsaken skrives deretter inn i et vindu.

### Hvor havner rapportene?

De sendes til rapportkanalen du setter opp, eller ellers til den generelle loggkanalen din. Denne kanalen må være forbeholdt moderatorer og administratorer for at rapportene skal behandles riktig.

### Hvilken rolle omtales ved hver rapport?

Varslingsrollen du setter opp, eller `@everyone`. Uten innstilling omtaler RaidProtect `@here`.

### Hvordan begrenser jeg falske rapporter?

Innstillingen «Falske rapportører» gjelder medlemmer hvis rapporter jevnlig blir avvist. Du definerer en terskel og et beregningsvindu, og deretter en handling: varsle moderatorene, blokkere rapporter, sanksjonere, eller begge deler. Du kan også blokkere et medlem manuelt med [kommandoen `/block`](./utilities.mdx#block).
