---
title: "Anmeld på Discord: lad dine medlemmer give alarm"
heading: "Anmeldelser: lad dine medlemmer advare dig"
sidebar_label: Anmeldelser
description: "Lad dine medlemmer anmelde en besked eller en profil på din Discord-server. Dine moderatorer får en alarm og behandler den fra én kanal."
keywords: ["klage", "anmeld et medlem", "anmeld en besked", "ping mods", "tilkald moderatorer", "report"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

Dine moderatorer kan ikke læse alle kanaler på din Discord-server hele tiden, men dine medlemmer ser problemerne, når de opstår. Med RaidProtects **anmeldelser** giver de dit team besked om en mistænkelig besked eller et mistænkeligt medlem med et højreklik, en knap eller kommandoen `/report`. Hver alarm havner i en kanal, hvor dine moderatorer kan behandle den og sanktionere.

<ReportsMockup />

<InBrief>

- <BotIcon name="Report" />**Hvad den bruges til:** at modtage alt, hvad dine medlemmer finder mistænkeligt, på ét sted.
- <BotIcon name="ChannelText" />**Som standard:** alarmerne havner i din generelle logkanal og omtaler `@here`.
- <BotIcon name="Settings" />**Hvor du indstiller den:** <SettingsPath to={['Moderering', 'Anmeldelser']} />

</InBrief>

## <BotIcon name="Report" />Hvordan anmelder man en besked eller et medlem? {#working}

Når anmeldelser er [aktiveret](#config), har dine medlemmer 4 metoder. Efter et højreklik eller kommandoen åbnes et vindue, hvor årsagen angives.

1. **Højreklik på en besked:** vælg »**Apps**« og derefter »**Anmeld besked**«.
2. **Højreklik på en profil:** vælg »**Apps**« og derefter »**Anmeld bruger**«.
3. **Knap på et informationspanel:** hvis funktionen »Anmeldelse« er aktiveret på et [`/display public`-panel](./display.mdx), vises en knap »**Anmeld et medlem**« direkte under panelet.
4. **Kommandoen `/report`:** den kan bruges i enhver kanal på serveren.

<Command name="/report (member)" />

Erstat `(member)` med den ønskede bruger.

### Hvad medlemmet kan anmelde {#content}

Når et medlem anmeldes med et højreklik på profilen eller med `/report`, spørger vinduet også, hvad der er problemet: profilbillede, brugernavn, bio, aktivitet i stemmekanaler eller aktivitet i private beskeder.

Det tilbyder også »**Beskeder på serveren**«. Anmeldelsens tråd viser så kanalens seneste beskeder, **også slettede beskeder**: de er markeret som slettede, og det anmeldte medlem står med fed skrift. RaidProtect går lige så langt tilbage som de [beskeder, der er gemt i hukommelsen](./logs.md#cache): 30 minutter, eller 24 timer på en <PremiumTag />-server.

:::info
Når du aktiverer anmeldelser, aktiveres også [cachelagring af beskeder](./moderation.mdx#snipe): det er den, der gør det muligt at vedhæfte det anmeldte indhold til alarmen.
:::

## <BotIcon name="Settings" />Indstil anmeldelser {#config}

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Moderering**«.
3. Klik på »**Indstil**« ud for »**Anmeldelser**«.
4. Klik på »**Aktivér**« til højre for skærmens titel for at tænde anmeldelsessystemet.

Alle indstillingerne nedenfor findes på denne skærm.

<Settings start="reports" />

### Indstil kanalen {#config-channel}

<SettingsPath to={['Moderering', 'Anmeldelser', 'Modtagelse af anmeldelser']} />

Klik på »**Rediger**«, og vælg derefter den ønskede kanal (_fx #anmeldelser eller #reports_). Du kan også markere »**Opret en kanal til mig**«, så RaidProtect opretter en privat kanal `anmeldelser`.

Hvis du ikke vælger nogen kanal, eller hvis du vælger logkanalen, følger anmeldelserne din generelle logkanal.

<SettingsModal name="reportChannel" />

:::warning
Kanalen skal være forbeholdt moderatorer og administratorer, så anmeldelserne håndteres korrekt.
:::

### Indstil notifikationsrollen {#config-role}

<SettingsPath to={['Moderering', 'Anmeldelser', 'Notifikationsrolle']} />

Klik på »**Rediger**«, og vælg derefter den rolle, der skal omtales (_fx @Moderator eller @Notifs reports_), eller markér en »**Anden omtale**«: `@everyone`, `@here` eller »**Opret en rolle til mig**« (RaidProtect opretter rollen `Ny anmeldelse`).

Uden en indstillet rolle omtales `@here`.

<SettingsModal name="reportRole" />

### Gruppering af anmeldelser {#group}

<SettingsPath to={['Moderering', 'Anmeldelser', 'Gruppering']} />

Når flere anmeldelser gælder det samme medlem, kan du modtage dem samlet eller hver for sig. Klik på »**Aktivér**« eller »**Deaktivér**«:

- **Aktiveret** *(standard)*: de samles i én alarm. De følgende anmeldelser føjes til den, for eksempel »**3 beskeder & 1 profil anmeldt af 2 brugere**«.
- **Deaktiveret**: hver anmeldelse opretter sin egen alarm.

<a id="config-notify"></a>

### Notifikation til anmelderen {#notify}

<SettingsPath to={['Moderering', 'Anmeldelser', 'Notifikation til anmelderen']} />

Klik på »**Rediger**« for at vælge, hvad medlemmet, der har anmeldt, modtager i en privat besked, når anmeldelsen er behandlet:

| Niveau | Virkning |
|---|---|
| **Deaktiveret** | Anmeldere modtager ingen notifikation. |
| **Kun behandling** *(standard)* | Anmelderen får at vide, at anmeldelsen er behandlet. |
| **Med udfaldet** | Anmelderen får at vide, om anmeldelsen blev godkendt eller afvist. |
| **Med moderatoren** | Anmelderen får også at vide, hvilken moderator der behandlede anmeldelsen. |

Anmelderen modtager kun én besked pr. anmeldelse, selv om den blev grupperet med andre.

<SettingsModal name="reportNotify" />

<a id="config-trusted-role"></a>

### Tillidsrolle <span className="badge-premium">Premium</span> {#trusted-role}

<SettingsPath to={['Moderering', 'Anmeldelser', 'Tillidsrolle']} />

<PremiumCard only compact>

»**Tillidsrolle**« giver dine mest pålidelige medlemmer mulighed for at handle med det samme i en nødsituation. Når et medlem med denne rolle foretager en anmeldelse, kan vedkommende markere »**Forebyggende handling**«: den anmeldte bruger får en **forebyggende timeout på 24 timer**, indtil en moderator behandler anmeldelsen.

Klik på »**Rediger**«, og vælg derefter rollen, eller markér »**Opret en rolle til mig**« (RaidProtect opretter rollen `Betroet anmelder`). Lad feltet være tomt for at deaktivere tillidsrollen.

Sådan fungerer den forebyggende timeout:

- Den er **lydløs**: den anmeldte bruger får ikke en privat besked, før en moderator har bekræftet sanktionen.
- Dens årsag er »**Forebyggende sanktion:**« efterfulgt af anmeldelsens årsag.
- Hvis anmeldelsen gælder en besked, slettes den.
- Advarslen markeres som hastende: omtalen indledes med »**🛑 Hastende anmeldelse**«.
- Sanktionen er knyttet til anmeldelsen: moderatoren, der behandler den, kan bekræfte eller annullere den.

</PremiumCard>

### Anmeldernes omdømme {#bad-reporters}

<SettingsPath to={['Moderering', 'Anmeldelser', 'Falske anmeldere']} />

Nogle medlemmer anmelder forkert igen og igen. Klik på »**Rediger**« for at åbne vinduet »**Anmeldernes omdømme**« og beslutte, hvad der skal ske, når for mange af deres anmeldelser afvises:

| Indstilling | Rolle | Værdier | Standard |
|---|---|---|---|
| **Grænse** | Antal afviste anmeldelser før handling | 3, 5, 6, 10 eller 15 | »**Deaktiveret**« |
| **Periode** | Beregningsperiode | 7, 14, 30, 60 eller 90 dage | 30 dage |
| **Handling** | Hvad der sker, når grænsen er nået | Se nedenfor | »**Underret moderatorerne**« |
| **Sanktion** | Den sanktion, der gives til den falske anmelder | Advarsel, Timeout, Udsmidning eller Bandlysning | Advarsel |

De mulige handlinger:

- »**Underret moderatorerne**«: der sendes en alarm med knappen »**Bloker anmeldelser**« og en sanktionsknap (fx »**Advar anmelderen**«).
- »**Bloker automatisk**«: medlemmet kan ikke længere sende anmeldelser.
- »**Sanktionér automatisk**«: den indstillede sanktion gives.
- »**Bloker og sanktionér**«: kombinerer de to foregående handlinger.

<SettingsModal name="reportBad" />

Du kan også selv blokere et medlem fra anmeldelser når som helst med [kommandoen `/block`](./utilities.mdx#block).

:::info
Hvis din server har en [Mute-rolle](./sanctions.mdx#mute), går en timeout, der er længere end din [mute-grænse](./sanctions.mdx#mute-threshold), via den rolle.
:::

## <BotIcon name="Sanctions" />Håndter anmeldelser {#manage}

Hver anmeldelse kommer ind i den indstillede kanal som en advarsel med flere handlinger:

- »**Overtag**« fortæller de andre moderatorer, at du tager dig af denne anmeldelse. Knappen bliver derefter til »**Overtaget**«.
- »**Giv dette medlem en sanktion…**« er en menu, der er tilgængelig, når anmeldelsen er overtaget. Den giver direkte den anmeldte bruger en sanktion, uden at du forlader anmeldelseskanalen.
- »**Løst**« markerer anmeldelsen som accepteret uden at sanktionere den anmeldte bruger. Brug den, hvis anmeldelsen er gyldig, men situationen allerede er løst: en påmindelse, en besked slettet af forfatteren osv.
- »**Afvis**« afviser en anmeldelse, der ikke er berettiget. Afvisninger tæller med i [anmeldernes omdømme](#bad-reporters).

:::note
Sørg for, at dine moderatorer ved, hvordan de bruger disse handlinger, og opmuntr dine aktive medlemmer til at anmelde på en ansvarlig måde.
:::

## Ofte stillede spørgsmål {#faq}

### Hvordan anmelder man et medlem eller en besked?

Et medlem kan højreklikke på en besked eller en profil, vælge »**Apps**« og derefter »**Anmeld besked**« eller »**Anmeld bruger**«. Medlemmet kan også bruge knappen på et informationspanel eller kommandoen `/report (medlem)` i en vilkårlig kanal: årsagen skrives bagefter i et vindue.

### Hvordan tilføjer jeg en anmeldelsesknap på en Discord-server?

Opret et [informationspanel](./display.mdx) med `/display public`, og aktivér funktionen »Anmeldelse«. En knap »**Anmeld et medlem**« vises under panelet i den kanal, du vælger.

### Hvor havner anmeldelserne?

De sendes til den anmeldelseskanal, du indstiller, eller ellers til din generelle logkanal. Denne kanal skal være forbeholdt moderatorer og administratorer, så anmeldelserne behandles korrekt.

### Hvilken rolle bliver omtalt ved hver anmeldelse?

Den notifikationsrolle, du indstiller, eller `@everyone`. Uden indstilling omtaler RaidProtect `@here`.

### Får det medlem, der anmelder, besked om det videre forløb?

Ja, som standard: medlemmet får en privat besked, når anmeldelsen er behandlet. Du kan også lade medlemmet få udfaldet og moderatorens navn at vide eller slet ikke sende noget med indstillingen [Notifikation til anmelderen](#notify).

### Kan man se et anmeldt medlems slettede beskeder?

Ja, hvis anmeldelsen gælder »**Beskeder på serveren**«: tråden viser kanalens seneste beskeder, også de slettede, inden for en grænse på 30 minutter (24 timer på en [Premium](/premium)-server).

### Hvordan begrænser jeg falske anmeldelser?

Indstillingen »**Falske anmeldere**« virker på de medlemmer, hvis anmeldelser jævnligt bliver afvist. Du fastsætter en grænse og en beregningsperiode og derefter en handling: underret moderatorerne, bloker anmeldelserne, sanktionér eller begge dele. Du kan også blokere et medlem manuelt med [kommandoen `/block`](./utilities.mdx#block).

### Er RaidProtects anmeldelser gratis?

Ja. Kun [tillidsrollen](#trusted-role) og beskedhukommelsen udvidet til 24 timer er forbeholdt [Premium](/premium)-servere.
