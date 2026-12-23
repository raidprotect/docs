---
title: Alternative konti
description: "RaidProtects alternative konti knytter en persons konti sammen på din Discord-server: bandlyser du den ene, bandlyses de andre, uden omgåelse."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

**Alternative konti** lader dit team erklære, at flere Discord-konti tilhører den samme person. Den enes [sanktioner](./sanctions.mdx) udvides så til de andre: et bandlyst medlem vender ikke tilbage med en anden konto for at omgå sin sanktion.

<ExperimentCard title="Identity Update">

Alternative konti er en del af **Identity Update**, som er under afprøvning og allerede tilgængelig i beta.

</ExperimentCard>

## ❓ Hvordan virker det? {#working}

- **En gruppe pr. person**: en gruppe samler de konti, som dit team betragter som den samme person. Grupperne hører til din server: intet deles med andre servere.
- **Delte sanktioner** ([Premium](/da/premium)): bandlysning, udsmid, mute, jail og timeout udvides til gruppens andre konti efter den [tilstand](#modes), du vælger for hver sanktion. Sanktionen forbliver i den berørte kontos navn, de andre får dens status. Den udvides aldrig til konti, der modererer serveren (tilladelserne Administrator, Administrer server, Bandlys medlemmer, Smid medlemmer ud eller Sæt medlemmer på timeout), til ejeren eller til bots. Uden Premium kan kontoerne knyttes sammen og slås op, men ingen sanktion udvides: sanktionens log nævner så medlemmets andre konti.
- **Fælles ophævelse**: at ophæve sanktionen på en af kontoerne, uanset hvilken, ophæver den for alle, med eller uden Premium.
- **Samlet søgning**: at [søge i sanktionerne](./sanctions.mdx#search) for en konto viser også dem fra gruppens andre konti.
- **Discords AutoMod**: de timeouts og mutes, som Discords AutoMod sætter, udvides også til de tilknyttede konti.
- **Opdaget af captchaen**: [captchaens Activity](./captcha.md#activity-alts) kan selv knytte to konti sammen, når den er sikker på, at de er den samme person, eller [advare dit team](#alerts) om en sandsynlig forbindelse. Den støtter sig på enheden, [aldrig på IP-adressen](#ip).
- **Logs**: forbindelser, fjernelser og skift af hovedkonto registreres i [modereringslogs](./moderation.mdx#logs). En sanktions log nævner de tilknyttede konti med deres brugernavn og har i embed-format en knap »**Tilknyttede konti**«, der åbner panelet `/alt` for det sanktionerede medlem.

**Grænser:** ingen for antallet af konti pr. gruppe eller antallet af grupper. En sanktion udvides til **10 tilknyttede konti** ad gangen: de følgende sanktioneres ved deres næste besked eller ankomst, og knappen under sanktionen sanktionerer dem med det samme.

## 🔗 Knyt konti sammen med /alt {#alt}

Brug kommandoen: ```/alt [user] [other]```

- Uden valgmulighed: viser listen over serverens grupper af tilknyttede konti. Knappen »**Knyt konti**« knytter her to medlemmer af serveren eller to konti, der ikke er på serveren, sammen via deres id'er.
- Med `[user]`: viser denne kontos gruppe eller kun denne konto, hvis den ikke er knyttet til nogen anden. Hver konto vises med sin status (bandlyst fra serveren, på serveren, ikke på serveren, i karantæne), med hovedkontoen først.
- Med `[user]` og `[other]`: knytter de to konti direkte sammen, erklæret som den samme person.

Hvis en af gruppens konti allerede er bandlyst ([Premium](/da/premium)), deler de tilknyttede konti den samme bandlysning: RaidProtect foreslår at »**Bandlys også**« de andre konti, at »**Ophæv bandlysningen**« af den bandlyste konto for alle eller at beslutte »**Senere**«.

Erstat `[user]` og `[other]` med omtalen eller [id'et](../guides/id.mdx) for de ønskede konti. Bots kan ikke knyttes sammen.

Fra en gruppes panel:

- »**Knyt et medlem**« tilføjer en konto til gruppen: et medlem af serveren eller Discord-id'et for en konto, der ikke er på serveren.
- Hver konto har sin egen menu »...«: »**Hovedkonto**« gør den til den konto, der bliver, når [Én konto pr. person](#single-account) er aktiv, »**Åbn dens /alt**« viser dens panel, og »**Fjern fra gruppen**« bryder linket. En fjernet konto behandles ikke længere som den samme person, men hvis den er blevet bandlyst sammen med gruppen, forbliver den bandlyst.

Du finder også et medlems tilknyttede konti i [modereringsvisningen `/modview`](./moderation.mdx#modview) med knappen »**Administrer**«.

:::info
Kommandoen `/alt` og dens knapper kræver tilladelsen **Bandlys medlemmer**.
:::

## 🛠️ Indstilling af alternative konti {#config}

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Moderering**«.
3. Klik på »**Indstil**« ud for »**Alternative konti**«.

<Settings start="alts" />

Skærmen åbner på den gratis indstilling [Én konto pr. person](#single-account), og derefter kommer sanktionerne for tilknyttede konti, markeret Premium, hvor de er det.

### Sanktioner for tilknyttede konti <span className="badge-premium">Premium</span> {#modes}

For hver sanktion vælger du, hvordan den udvides til gruppen:

1. Klik på »**Rediger**« ud for »**Sanktioner for tilknyttede konti**« på skærmen Alternative konti.
2. Vælg en tilstand for hver sanktion i vinduet.

Vælgeren »**Sæt alle til…**« på skærmen anvender den samme tilstand på alle sanktioner på én gang.

<SettingsModal name="altsModes" />

| Tilstand | Virkning | Berørte sanktioner |
|---|---|---|
| »**Med det samme**« *(standard)* | Bandlysning: alle tilknyttede konti bandlyses straks, uanset om de er til stede. Udsmid: de tilknyttede konti, der er på serveren, smides også ud. Mute, jail og timeout: de konti, der er til stede, sanktioneres med det samme, de andre ved ankomst. | Alle |
| »**Til stede med det samme, de øvrige ved ankomst**« | De konti, der er til stede, bandlyses straks, de fraværende konti bandlyses, hvis de tilslutter sig serveren under bandlysningen. | Bandlysning |
| »**Fælde**« | Kun den berørte konto sanktioneres. En anden konto i gruppen, der ankommer eller skriver under sanktionen, anses for omgåelse og får [sanktionen for omgåelse](#evasion). | Alle undtagen udsmid |
| »**Deaktiveret**« | Sanktionen rammer kun den valgte konto. | Alle |

### Gruppesanktion {#group-sanction}

Når en sanktion udvides til flere konti, vises den i historikken ([`/sanctions`](./sanctions.mdx#search), `/modview`) som **én enkelt gruppesanktion** (for eksempel »**Gruppebandlysning**«), der opregner de berørte konti (»**Konti**«) med hver enkelts status. Hver konto beholder sin egen linje, markeret »Del af gruppesanktionen«. At annullere, slette eller redigere (årsag, varighed) gruppesanktionen virker på alle kontoerne på én gang. En konto ser kun sin egen linje i `/my-sanctions`.

### Sanktion for omgåelse {#evasion}

Sanktionen for omgåelse gælder en tilknyttet konto, der er fanget i tilstanden »**Fælde**«: den kommer ind på serveren eller skriver der under sin gruppes sanktion.

1. Klik på »**Rediger**« ud for »**Sanktion for omgåelse**« på skærmen Alternative konti.
2. Vælg »**Sanktion**« og om nødvendigt dens »**Varighed**« i vinduet.

<SettingsModal name="altsEvasion" />

- »**Resten af sanktionen**« *(standard)*: kontoen deler gruppens sanktion til dens ophør, uden en sanktion i eget navn.
- **En sanktion** (Bandlysning, Udsmid, Mute, Jail eller Timeout): den sættes i kontoens navn, med sin egen varighed, og gælder derefter for hele gruppen. En mute eller en jail vender tilbage, hvis kontoen forlader serveren og tilslutter sig igen. Lad varigheden stå tom for en permanent sanktion (fx `1h`, `3d`, `2w`).

:::info
En timeout kræver altid en varighed på højst 28 dage. Mute og jail kræver, at deres [rolle](./sanctions.mdx#config) er indstillet.
:::

### Én konto pr. person {#single-account}

Med denne indstilling, gratis ligesom opdagelsen via captchaen, er det kun hver gruppes **hovedkonto**, der færdes på serveren. De andre konti sættes i **karantæne** med [jail-rollen](./sanctions.mdx#jail) (sanktionen »**Karantæne**« i historikken). De kommer ud af sig selv, hvis de bliver hovedkonto, eller hvis de fjernes fra gruppen.

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Moderering**«.
3. Klik på »**Indstil**« ud for »**Alternative konti**«.
4. Klik på »**Aktivér**« ud for »**Én konto pr. person**«.

:::info
Denne indstilling kræver en [Jail-rolle](./sanctions.mdx#jail). Hvis der ikke er nogen, foreslår et vindue »**Aktivér og indstil jail**«: indstillingen aktiveres, og de sekundære konti sættes i karantæne, så snart rollen findes.
:::

For at skifte en gruppes hovedkonto skal du bruge `/alt` med en af kontoerne og derefter vælgeren »**Rediger en konto i gruppen**«.

RaidProtect husker, om en forbindelse kommer fra dit team eller fra botten (som [captchaen](./captcha.md#activity-alts)). Hvis du manuelt bekræfter en forbindelse, som botten har sat, bliver den til en forbindelse fra dit team, og en forbindelse sat af dit team bliver aldrig igen til en fra botten.

### Advarsler om alternative konti {#alerts}

Ved captchaen advarer en nyankommen, der sandsynligvis er knyttet til et medlem af din server, dit team, som så knytter eller ej. En forbindelse, der er sat automatisk, advarer ikke. Et medlem, som du sanktionerer, og som RaidProtect kender sandsynlige alternative konti til, bliver også meldt til dig, i sanktionens bekræftelse eller med en advarsel »**Sandsynlig alternativ konto: … (sanktioneret medlem)**«.

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Moderering**«.
3. Klik på »**Indstil**« ud for »**Alternative konti**«.
4. På linjen »**Advarsler om alternative konti**« skal du klikke på »**Grænser**« eller »**Kanal og rolle**«. Linjens oversigt beskriver hver grænse og nævner kanalen og rollen.

**Grænser:**

| Indstilling | Værdier | Standard |
|---|---|---|
| »**Advarselsgrænse**« | »**Aldrig**« (tvivlen bliver i captchaens logs), »**Svag**«, »**Sandsynlig**« eller »**Stærk**«: den sikkerhed, hvorfra teamet advares | Sandsynlig |
| »**Grænse for automatisk forbindelse**« | »**Sandsynlig**«, »**Stærk**« eller »**Aldrig automatisk**«: den sikkerhed, hvorfra captchaen knytter af sig selv. Teamet og grupper, der allerede er dannet, knyttes aldrig automatisk | Stærk |

Advarselsgrænsen forbliver strengt under grænsen for automatisk forbindelse.

**Kanal og rolle:** vælg »**Advarselskanal**« (valgfrit: ellers kanalen til [anmeldelser](./reports.md), derefter captchaens logs, uden omtale) og »**Omtale**«: en rolle, @everyone eller @here. Felterne »**Opret kanalen**« og »**Opret rollen**« lader RaidProtect oprette en kanal #advarsler-alternative-konti, lukket for @everyone, og en rolle »Advarsler alternative konti«. Et afkrydset felt går forud for den valgte kanal eller rolle. Rollen får besked ved den første mistænkte og derefter for hver 5. advarsel eller hver time.

I en advarsel har hver sandsynlig konto sin linje og sin menu »...«: »**Link**« eller »**Behold uden link**« for en tvivl, »**Fjern link**« eller »**Behold linket**« for en forbindelse, der er sat automatisk. Et valg erstatter menuen med udfaldet og navnet på den, der traf afgørelsen. Advarslen er behandlet, når alle dens linjer er det.

## Ofte stillede spørgsmål {#faq}

### Deles alternative konti mellem servere?

Nej. Grupperne hører til din server, og intet deles med andre servere.

### Bruger RaidProtect IP-adressen til at opdage alternative konti? {#ip}

Nej. Vi henter aldrig IP-adressen: botten modtager den ikke fra Discord, og [captchaens Activity](./captcha.md#privacy) går gennem Discords proxy, som ikke videregiver den. Alternative konti knyttes sammen af dit team med `/alt` eller opdages ved kontrollen af enheden, udført med medlemmets samtykke. En forbindelse, der kun hviler på enheden, anvendes aldrig automatisk: den foreslås til dit team. Læs vores artikel om [captcha og verificering på Discord](/da/learn/captcha-discord#alts) for at vide mere.

### Hvad sker der, når jeg ophæver bandlysningen af en af kontoerne?

At ophæve sanktionen på en af kontoerne ophæver den for alle gruppens konti.

### Kan jeg knytte en konto, der ikke er på min server?

Ja. Klik på »**Knyt et medlem**« i panelet `/alt`, og angiv dens Discord-id.

### Hvem kan bruge /alt?

Medlemmer med tilladelsen **Bandlys medlemmer**.
