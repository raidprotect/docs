---
title: "Alternative konti på Discord: find og sanktionér dem"
heading: "Alternative konti: find og sanktionér dem"
sidebar_label: Alternative konti
description: "Find alternative konti på din Discord-server, knyt dem med /alt, og forhindr et bandlyst medlem i at vende tilbage med en ny konto."
keywords: ["alt account", "ekstra konto", "anden konto", "dobbeltkonto", "omgå et ban", "bannet bruger tilbage", "ban evasion"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Du bandlyser et medlem fra din Discord-server, og dagen efter er vedkommende tilbage med en ny konto. Med RaidProtects **alternative konti** kan dit team erklære, at flere konti tilhører den samme person. Den enes [sanktioner](./sanctions.mdx) udvides så til de andre.

<ExperimentCard title="Identity Update">

**Identity Update** er et eksperiment, der kun er for <PremiumTag />-servere.

</ExperimentCard>

<InBrief>

- <BotIcon name="User" />**Hvad de bruges til:** knytte en persons konti sammen, så vedkommende ikke omgår sine sanktioner.
- <BotIcon name="Alert" />**Som standard:** ved captchaen advarer en sandsynlig alternativ konto dit team. Botten knytter kun selv konti med tilliden »**Stærk**«.
- <BotIcon name="Settings" />**Hvor du indstiller dem:** <SettingsPath to={['Moderering', 'Alternative konti']} />

</InBrief>

## <BotIcon name="User" />Hvordan virker alternative konti? {#working}

En **gruppe** samler de konti, som dit team ser som den samme person. Grupperne hører til din server: intet deles med andre servere. En konto kommer i en gruppe på to måder:

- **Af dit team** med [kommandoen `/alt`](#alt).
- **Af captchaen:** [captchaens Activity](./captcha.md#activity-alts) kan selv knytte to konti, som den er sikker på er den samme person, eller [advare dit team](#alerts) om en sandsynlig forbindelse. Den bygger på enheden, [aldrig på IP-adressen](#ip).

Når kontoerne er knyttet sammen:

- **Delte sanktioner** <PremiumTag />: bandlysning, udsmid, mute, jail og timeout udvides til gruppens andre konti efter den [tilstand](#modes), du vælger for hver sanktion. Sanktionen forbliver i den berørte kontos navn, de andre får dens status. Timeouts og mutes fra Discords AutoMod udvides også.
- **Fælles ophævelse:** ophæver du sanktionen på en af kontoerne, uanset hvilken, ophæves den for alle.
- **Samlet søgning**: at [søge i sanktionerne](./sanctions.mdx#search) for en konto viser også dem fra gruppens andre konti.
- **Logs**: forbindelser, fjernelser og skift af hovedkonto registreres i [modereringslogs](./moderation.mdx#logs). En sanktions log nævner de tilknyttede konti med deres brugernavn og har i embed-format en knap »**Tilknyttede konti**«, der åbner panelet `/alt` for det sanktionerede medlem.

En sanktion udvides **aldrig** til konti, der modererer serveren (administration, administration af serveren, bandlysning, udsmid eller udelukkelse af medlemmer), til ejeren eller til bots.

**Grænser:** der er ingen grænse for antallet af konti pr. gruppe eller for antallet af grupper. En sanktion udvides til **10 tilknyttede konti** ad gangen: de næste sanktioneres ved deres næste besked eller ved deres ankomst, og knappen under sanktionen sanktionerer dem med det samme.

## <BotIcon name="Invite" />Knyt konti sammen med /alt {#alt}

<Command name="/alt [user] [other]" />

<Settings start="alt:panel" />

- **Uden indstillinger** viser kommandoen listen over serverens grupper af tilknyttede konti. Knappen »**Knyt konti**« knytter to medlemmer af serveren eller to konti, der ikke er på serveren, via deres id'er.
- **Med `[user]`** viser den kontoens gruppe, eller kontoen alene, hvis den ikke er knyttet til andre. Hver konto vises med sin status (bandlyst fra serveren, på serveren, ikke på serveren, i karantæne), hovedkontoen først.
- **Med `[user]` og `[other]`** knytter den direkte de to konti, der erklæres som den samme person.

Erstat `[user]` og `[other]` med omtalen eller [id'et](../guides/id.mdx) på de ønskede konti. Bots kan ikke knyttes. Knapperne i `/alt` kræver den samme tilladelse som kommandoen.

Hvis en af gruppens konti allerede er bandlyst, deler de tilknyttede konti den samme bandlysning <PremiumTag />. RaidProtect foreslår, at du »**Bandlys også**« de andre konti, »**Ophæv bandlysningen**« af den bandlyste konto for alle eller beslutter »**Senere**«.

### Administrer en gruppe {#manage-group}

I en gruppes panel tilføjer »**Knyt et medlem**« en konto: et medlem af serveren eller Discord-id'et på en konto, der ikke er på serveren. Hver konto har også sin menu »...«:

- »**Hovedkonto**« gør den til den konto, der bliver tilbage, når [Én konto pr. person](#single-account) er aktiv.
- »**Åbn dens /alt**« viser dens panel.
- »**Fjern fra gruppen**« bryder forbindelsen. En fjernet konto behandles ikke længere som den samme person, men hvis den blev bandlyst sammen med gruppen, forbliver den bandlyst.

Du finder også et medlems tilknyttede konti i [modereringsvisningen `/modview`](./moderation.mdx#modview) med knappen »**Administrer**«.

## <BotIcon name="Settings" />Indstilling af alternative konti {#config}

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Moderering**«.
3. Klik på »**Indstil**« ud for »**Alternative konti**«.

<Settings start="alts" />

Skærmen åbner med indstillingen [Én konto pr. person](#single-account), og derefter kommer sanktionerne for tilknyttede konti.

### Sanktioner for tilknyttede konti <span className="badge-premium">Premium</span> {#modes}

<SettingsPath to={['Moderering', 'Alternative konti', 'Sanktioner for tilknyttede konti']} />

<PremiumCard only compact>

For hver sanktion vælger du, hvordan den udvides til gruppen: klik på »**Rediger**«, og vælg en tilstand for hver. Vælgeren »**Sæt alle til…**« på skærmen anvender den samme tilstand på alle sanktioner på én gang.

</PremiumCard>

<SettingsModal name="altsModes" />

| Tilstand | Virkning | Berørte sanktioner |
|---|---|---|
| »**Med det samme**« *(standard)* | Bandlysning: alle tilknyttede konti bandlyses straks, uanset om de er til stede. Udsmid: de tilknyttede konti, der er på serveren, smides også ud. Mute, jail og timeout: de konti, der er til stede, sanktioneres med det samme, de andre ved ankomst. | Alle |
| »**Til stede med det samme, de øvrige ved ankomst**« | De konti, der er til stede, bandlyses straks, de fraværende konti bandlyses, hvis de tilslutter sig serveren under bandlysningen. | Bandlysning |
| »**Fælde**« | Kun den berørte konto sanktioneres. En anden konto i gruppen, der ankommer eller skriver under sanktionen, anses for omgåelse og får [sanktionen for omgåelse](#evasion). | Alle undtagen udsmid |
| »**Deaktiveret**« | Sanktionen rammer kun den valgte konto. | Alle |

### Gruppesanktion {#group-sanction}

Når en sanktion udvides til flere konti, viser historikken ([`/sanctions`](./sanctions.mdx#search), `/modview`) **én enkelt gruppesanktion**, for eksempel »**Gruppebandlysning**«. Den viser de berørte konti (»**Konti**«) med hver kontos status.

- Hvis du annullerer, sletter eller ændrer (årsag, varighed) gruppesanktionen, gælder det alle kontoerne på én gang.
- Hver konto beholder sin egen linje, markeret »Del af gruppesanktionen«. Det er den eneste, kontoen ser i `/my-sanctions`.

### Sanktion for omgåelse {#evasion}

<SettingsPath to={['Moderering', 'Alternative konti', 'Sanktion for omgåelse']} />

Den gives til en tilknyttet konto i tilstanden »**Fælde**«: den kommer ind på serveren eller skriver, mens gruppens sanktion står på. Klik på »**Rediger**«, og vælg derefter »**Sanktion**« og om nødvendigt dens »**Varighed**«:

- »**Resten af sanktionen**« *(standard)*: kontoen deler gruppens sanktion til dens ophør, uden en sanktion i eget navn.
- **En sanktion** (Bandlysning, Udsmid, Mute, Jail eller Timeout): den sættes i kontoens navn, med sin egen varighed, og gælder derefter for hele gruppen. En mute eller en jail vender tilbage, hvis kontoen forlader serveren og tilslutter sig igen. Lad varigheden stå tom for en permanent sanktion (fx `1h`, `3d`, `2w`).

<SettingsModal name="altsEvasion" />

:::info
En timeout kræver altid en varighed på højst 28 dage. Mute og jail kræver, at deres [rolle](./sanctions.mdx#config) er indstillet.
:::

### Én konto pr. person {#single-account}

<SettingsPath to={['Moderering', 'Alternative konti', 'Én konto pr. person']} />

Klik på »**Aktivér**«, så kun gruppens **hovedkonto** færdes på serveren. De andre konti sættes i **karantæne** med [Jail-rollen](./sanctions.mdx#jail) (sanktionen »**Karantæne**« i historikken). De kommer ud af sig selv, hvis de bliver hovedkonto, eller hvis de fjernes fra gruppen.

:::info
Denne indstilling kræver en [Jail-rolle](./sanctions.mdx#jail). Hvis der ikke er nogen, foreslår et vindue »**Aktivér og indstil jail**«: indstillingen aktiveres, og de sekundære konti sættes i karantæne, så snart rollen findes.
:::

For at skifte en gruppes hovedkonto skal du bruge `/alt` med en af kontoerne og derefter vælgeren »**Rediger en konto i gruppen**«.

RaidProtect husker, om en forbindelse kommer fra dit team eller fra botten (som [captchaen](./captcha.md#activity-alts)). Hvis du manuelt bekræfter en forbindelse, som botten har sat, bliver den til en forbindelse fra dit team, og en forbindelse sat af dit team bliver aldrig igen til en fra botten.

### Advarsler om alternative konti {#alerts}

<SettingsPath to={['Moderering', 'Alternative konti', 'Advarsler om alternative konti']} />

Dit team får en advarsel i to tilfælde:

- **Ved captchaen,** når en nyankommen sandsynligvis er knyttet til et medlem af din server. Dit team vælger, om kontoerne skal knyttes. En forbindelse, der er lagt automatisk, giver ingen advarsel.
- **Ved en sanktion,** når RaidProtect kender sandsynlige alternative konti til det sanktionerede medlem. De vises i sanktionens bekræftelse eller i en advarsel »**Sandsynlig alternativ konto: … (sanktioneret medlem)**«.

Klik på »**Grænser**« eller »**Kanal og rolle**« for at indstille advarslerne. Linjens oversigt beskriver hver grænse og nævner kanalen og rollen.

**Grænser:**

| Indstilling | Værdier | Standard |
|---|---|---|
| »**Advarselsgrænse**« | »**Aldrig**« (tvivlen bliver i captchaens logs), »**Svag**«, »**Sandsynlig**« eller »**Stærk**«: den sikkerhed, hvorfra teamet advares | Sandsynlig |
| »**Grænse for automatisk forbindelse**« | »**Sandsynlig**«, »**Stærk**« eller »**Aldrig automatisk**«: den sikkerhed, hvorfra captchaen knytter af sig selv. Teamet og grupper, der allerede er dannet, knyttes aldrig automatisk | Stærk |

Advarselsgrænsen forbliver strengt under grænsen for automatisk forbindelse.

**Kanal og rolle:**

- »**Advarselskanal**«: valgfri. Uden valgt kanal går advarslerne til kanalen for [rapporter](./reports.md) og derefter til captchaens logs, uden omtale.
- »**Omtale**«: en rolle, `@everyone` eller `@here`. Rollen får besked ved den første mistænkte og derefter for hver 5. advarsel eller hver time.
- »**Opret kanalen**« og »**Opret rollen**«: RaidProtect opretter en kanal #advarsler-alternative-konti, lukket for `@everyone`, og en rolle »Advarsler alternative konti«. Et afkrydset felt går forud for den valgte kanal eller rolle.

**Behandl en advarsel:** hver sandsynlig konto har sin linje og sin menu »...«. Vælg »**Link**« eller »**Behold uden link**« ved tvivl, »**Fjern link**« eller »**Behold linket**« for en forbindelse, der er lagt automatisk. Et valg erstatter menuen med udfaldet og navnet på den, der traf afgørelsen. Advarslen er behandlet, når alle dens linjer er det.

## Ofte stillede spørgsmål {#faq}

### Hvordan ser jeg, om et medlem har en alternativ konto på Discord?

Med RaidProtects [captcha](./captcha.md#activity-alts) bliver en nyankommen, der sandsynligvis styres af den samme person som et medlem af din server, meldt til dit team. For at se de konti, der allerede er knyttet til et medlem, bruger du `/alt` med medlemmets omtale eller [id](../guides/id.mdx).

### Hvordan forhindrer jeg et bandlyst medlem i at vende tilbage med en anden konto?

Knyt kontoerne sammen med `/alt`. I tilstanden »**Med det samme**« bandlyser du alle de andre, når du bandlyser en, også dem, der ikke er på serveren. Udvidelsen af sanktioner er forbeholdt [Premium](/premium)-servere.

### Hvordan forbyder jeg alternative konti på en Discord-server?

Aktivér [Én konto pr. person](#single-account): kun hovedkontoen i hver gruppe beholder adgang til serveren, de andre sættes i karantæne med Jail-rollen. Indstillingen virker på de konti, der er knyttet af dit team eller af captchaen.

### Deles alternative konti mellem servere?

Nej. Grupperne hører til din server, og intet deles med andre servere.

### Bruger RaidProtect IP-adressen til at finde alternative konti? {#ip}

Nej. Vi henter aldrig IP-adressen: botten modtager den ikke fra Discord, og [captchaens Activity](./captcha.md#privacy) går gennem Discords proxy, som ikke videregiver den. Alternative konti knyttes sammen af dit team med `/alt` eller opdages ved kontrollen af enheden, udført med medlemmets samtykke. En forbindelse, der kun hviler på enheden, anvendes aldrig automatisk: den foreslås til dit team. Læs vores artikel om [captcha og verificering på Discord](/learn/captcha-discord#alts) for at vide mere.

### Hvad sker der, når jeg ophæver bandlysningen af en af kontoerne?

At ophæve sanktionen på en af kontoerne ophæver den for alle gruppens konti.

### Kan jeg knytte en konto, der ikke er på min server?

Ja. Klik på »**Knyt et medlem**« i panelet `/alt`, og angiv dens Discord-id.

### Hvem kan bruge /alt?

Medlemmer med tilladelsen **Bandlys medlemmer**.
