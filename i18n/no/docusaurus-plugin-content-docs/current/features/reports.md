---
title: "Rapportere på Discord: la medlemmene varsle teamet"
heading: "Rapporter: la medlemmene varsle deg"
sidebar_label: Rapporter
description: "La medlemmene rapportere en melding eller en profil på Discord-serveren din. Moderatorene får et varsel og behandler det fra én kanal."
keywords: ["klage", "rapportere et medlem", "rapportere en melding", "pinge mods", "varsle moderatorer", "report"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

Moderatorene dine kan ikke lese alle kanalene på Discord-serveren din hele tiden, men medlemmene ser problemene når de dukker opp. Med **rapporteringen** i RaidProtect varsler de teamet ditt om en mistenkelig melding eller et mistenkelig medlem, med et høyreklikk, en knapp eller kommandoen `/report`. Hvert varsel kommer til en kanal der moderatorene kan behandle det og sanksjonere.

<ReportsMockup />

<InBrief>

- <BotIcon name="Report" />**Hva det brukes til:** få alt medlemmene synes er mistenkelig, samlet på ett sted.
- <BotIcon name="ChannelText" />**Som standard:** varslene kommer til den generelle loggkanalen din og omtaler `@here`.
- <BotIcon name="Settings" />**Hvor du stiller det inn:** <SettingsPath to={['Moderering', 'Rapporter']} />

</InBrief>

## <BotIcon name="Report" />Hvordan rapportere en melding eller et medlem? {#working}

Når rapportene er [slått på](#config), har medlemmene 4 måter å rapportere på. Etter et høyreklikk eller kommandoen åpnes et vindu der de oppgir årsaken.

1. **Høyreklikk på en melding:** velg «**Apper**», deretter «**Rapporter melding**».
2. **Høyreklikk på en profil:** velg «**Apper**», deretter «**Rapporter bruker**».
3. **Knapp på et infopanel:** hvis funksjonen «Rapportering» er slått på på et [`/display public`-panel](./display.mdx), vises en knapp «**Rapporter et medlem**» rett under panelet.
4. **Kommandoen `/report`:** den kan brukes i hvilken som helst kanal på serveren.

<Command name="/report (member)" />

Erstatt `(member)` med brukeren du vil rapportere.

### Hva medlemmet kan rapportere {#content}

For et medlem, rapportert med et høyreklikk på profilen eller med `/report`, spør vinduet også hva som er problemet: profilbilde, brukernavn, bio, aktivitet i talekanal eller aktivitet i direktemeldinger.

Vinduet tilbyr også «**Meldinger på serveren**». Rapporttråden tar da med de siste meldingene i kanalen, **slettede meldinger inkludert**: de er merket som slettet, og det rapporterte medlemmet står i fet skrift. RaidProtect går så langt tilbake som [meldingene i minnet](./logs.md#cache) rekker: 30 minutter, eller 24 timer på en <PremiumTag />-server.

:::info
Når du slår på rapporter, slås også [mellomlagring av meldinger](./moderation.mdx#snipe) på: det er den som gjør at det rapporterte innholdet kan legges ved varselet.
:::

## <BotIcon name="Settings" />Konfigurere rapporter {#config}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Moderering**».
3. Klikk på «**Konfigurer**» ved siden av «**Rapporter**».
4. Klikk på «**Aktiver**» til høyre for tittelen på skjermen for å slå på rapportsystemet.

Alle innstillingene nedenfor finner du på denne skjermen.

<Settings start="reports" />

### Sette opp kanalen {#config-channel}

<SettingsPath to={['Moderering', 'Rapporter', 'Mottak av rapporter']} />

Klikk på «**Endre**», og velg kanalen du vil bruke (_f.eks. #rapporter eller #reports_). Du kan også krysse av for «**Opprett en kanal for meg**», slik at RaidProtect oppretter en privat kanal `rapporter`.

Hvis du ikke velger noen kanal, eller velger loggkanalen, følger rapportene den generelle loggkanalen din.

<SettingsModal name="reportChannel" />

:::warning
Kanalen må være forbeholdt moderatorer og administratorer for at rapportene skal behandles riktig.
:::

### Sette opp varslingsrollen {#config-role}

<SettingsPath to={['Moderering', 'Rapporter', 'Varslingsrolle']} />

Klikk på «**Endre**», og velg rollen som skal omtales (_f.eks. @Moderator eller @Varsler rapporter_), eller velg en «**Annen omtale**»: `@everyone`, `@here` eller «**Opprett en rolle for meg**» (RaidProtect oppretter rollen `Ny rapport`).

Uten en rolle som er satt opp, er det `@here` som omtales.

<SettingsModal name="reportRole" />

### Gruppering av rapporter {#group}

<SettingsPath to={['Moderering', 'Rapporter', 'Gruppering']} />

Når flere rapporter gjelder samme medlem, kan du få dem samlet eller hver for seg. Klikk på «**Aktiver**» eller «**Deaktiver**»:

- **Aktivert** *(standard)*: de samles i ett varsel. Nye rapporter legges til i det, for eksempel «**3 meldinger og 1 profil rapportert av 2 brukere**».
- **Deaktivert**: hver rapport oppretter sitt eget varsel.

<a id="config-notify"></a>

### Varsling av rapportøren {#notify}

<SettingsPath to={['Moderering', 'Rapporter', 'Varsling av rapportøren']} />

Klikk på «**Endre**» for å velge hva medlemmet som rapporterte, får i DM når rapporten er behandlet:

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

<SettingsPath to={['Moderering', 'Rapporter', 'Tillitsrolle']} />

<PremiumCard only compact>

«**Tillitsrolle**» lar de mest pålitelige medlemmene dine handle umiddelbart i en nødsituasjon. Når et medlem med denne rollen sender en rapport, kan medlemmet krysse av for «**Forebyggende tiltak**»: det rapporterte medlemmet får en **forebyggende timeout på 24 timer**, mens en moderator behandler rapporten.

Klikk på «**Endre**», og velg rollen, eller kryss av for «**Opprett en rolle for meg**» (RaidProtect oppretter rollen `Pålitelig rapportør`). La feltet stå tomt for å deaktivere tillitsrollen.

Slik fungerer den forebyggende timeouten:

- Den er **stille**: det rapporterte medlemmet får ingen DM før en moderator har bekreftet sanksjonen.
- Årsaken er «**Forebyggende sanksjon:**» etterfulgt av årsaken til rapporten.
- Hvis rapporten gjelder en melding, slettes meldingen.
- Varselet merkes som hastende: omtalen innledes med «**🛑 Hastet rapport**».
- Sanksjonen er knyttet til rapporten: moderatoren som behandler den, kan bekrefte eller avbryte sanksjonen.

</PremiumCard>

### Rapportørenes omdømme {#bad-reporters}

<SettingsPath to={['Moderering', 'Rapporter', 'Falske rapportører']} />

Noen medlemmer rapporterer feilaktig, igjen og igjen. Klikk på «**Endre**» for å åpne vinduet «**Rapportørenes omdømme**» og bestemme hva som skjer når for mange av rapportene deres blir avvist:

| Innstilling | Rolle | Verdier | Standard |
|---|---|---|---|
| **Terskel** | Antall avviste rapporter før det handles | 3, 5, 6, 10 eller 15 | «**Deaktivert**» |
| **Vindu** | Perioden det regnes over | 7, 14, 30, 60 eller 90 dager | 30 dager |
| **Handling** | Hva som skjer når terskelen er nådd | Se nedenfor | «**Varsle moderatorene**» |
| **Sanksjon** | Sanksjonen som brukes på den falske rapportøren | Advarsel, Timeout, Utkastelse eller Utestengelse | Advarsel |

Mulige handlinger:

- «**Varsle moderatorene**»: et varsel sendes med knappen «**Blokker rapporter**» og en sanksjonsknapp (f.eks. «**Gi rapportøren en advarsel**»).
- «**Blokker automatisk**»: medlemmet kan ikke lenger sende rapporter.
- «**Sanksjoner automatisk**»: den konfigurerte sanksjonen brukes.
- «**Blokker og sanksjoner**»: kombinerer de to foregående handlingene.

<SettingsModal name="reportBad" />

Du kan også selv blokkere et medlem fra rapporter når som helst med [kommandoen `/block`](./utilities.mdx#block).

:::info
Hvis serveren din har en [Mute-rolle](./sanctions.mdx#mute), går en timeout som er lengre enn din [Mute-terskel](./sanctions.mdx#mute-threshold), via denne rollen.
:::

## <BotIcon name="Sanctions" />Behandle rapporter {#manage}

Hver rapport kommer til den konfigurerte kanalen som et varsel med flere handlinger:

- «**Ta saken**» viser de andre moderatorene at du tar deg av denne rapporten. Knappen blir da «**Tatt**».
- «**Sanksjoner dette medlemmet…**» er en meny som er tilgjengelig når rapporten er tatt. Den bruker en sanksjon direkte på det rapporterte medlemmet, uten at du forlater rapportkanalen.
- «**Løst**» markerer rapporten som godtatt, uten å sanksjonere det rapporterte medlemmet. Bruk den hvis rapporten er gyldig, men situasjonen allerede er løst: en påminnelse, en melding slettet av avsenderen …
- «**Avslå**» avviser en rapport som ikke er berettiget. Avslagene teller med i [rapportørenes omdømme](#bad-reporters).

:::note
Pass på at moderatorene dine vet hvordan de bruker disse handlingene, og oppfordre aktive medlemmer til å rapportere på en ansvarlig måte.
:::

## Ofte stilte spørsmål {#faq}

### Hvordan rapportere et medlem eller en melding?

Et medlem kan høyreklikke på en melding eller en profil, velge «**Apper**» og deretter «**Rapporter melding**» eller «**Rapporter bruker**». Medlemmet kan også bruke knappen på et infopanel, eller kommandoen `/report (member)` i hvilken som helst kanal: årsaken skrives deretter inn i et vindu.

### Hvordan legge til en rapporteringsknapp på en Discord-server?

Lag et [infopanel](./display.mdx) med `/display public` og slå på funksjonen «Rapportering». En knapp «**Rapporter et medlem**» vises under panelet, i kanalen du velger.

### Hvor kommer rapportene?

De sendes til rapportkanalen du setter opp, eller ellers til den generelle loggkanalen din. Denne kanalen må være forbeholdt moderatorer og administratorer for at rapportene skal behandles riktig.

### Hvilken rolle omtales for hver rapport?

Varslingsrollen du setter opp, eller `@everyone`. Uten innstilling omtaler RaidProtect `@here`.

### Får medlemmet som rapporterer, beskjed om hva som skjer videre?

Ja, som standard: medlemmet får en privatmelding når rapporten er behandlet. Du kan også la medlemmet få vite utfallet og navnet på moderatoren, eller ikke sende noe, med innstillingen [Varsling av rapportøren](#notify).

### Kan man se de slettede meldingene til et rapportert medlem?

Ja, hvis rapporten gjelder «**Meldinger på serveren**»: tråden tar med de siste meldingene i kanalen, også de som er slettet, innenfor 30 minutter (24 timer på en [Premium](/premium)-server).

### Hvordan begrense falske rapporter?

Innstillingen «**Falske rapportører**» virker på medlemmer hvis rapporter jevnlig avslås. Du bestemmer en terskel og et beregningsvindu, deretter en handling: varsle moderatorene, blokkere rapporter, sanksjonere, eller begge deler. Du kan også blokkere et medlem manuelt med [kommandoen `/block`](./utilities.mdx#block).

### Er rapportene i RaidProtect gratis?

Ja. Bare [tillitsrollen](#trusted-role) og minnet for meldinger utvidet til 24 timer er forbeholdt [Premium](/premium)-servere.
