---
title: "DISCON: din Discord-servers alarmniveau"
heading: "DISCON: din servers alarmniveau"
sidebar_label: DISCON
description: "Sæt din Discord-servers fareniveau med ét klik: DISCON har 5 niveauer, der strammer beskyttelsen under et raid og fjerner den igen bagefter."
keywords: ["alarmniveau", "nødsituation", "server under angreb", "paniktilstand", "fare", "DEFCON"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Under et [raid](/learn/discord-raid) har dit team ikke tid til at åbne `/settings` for at ændre Discords verifikation, aktivere captchaen og lukke DM'er én for én. **DISCON** er din Discord-servers fareniveau, efter DEFCON-modellen: ét klik på panelet, og RaidProtect anvender på én gang alle beskyttelser for det valgte niveau. Et nyt klik for at gå ned igen, og det fortryder det, det havde aktiveret.

<InBrief>

- <BotIcon name="Alert" />**Hvad den bruges til:** at stramme alle serverens beskyttelser med ét klik og derefter vende tilbage til normal.
- <BotIcon name="Time" />**Som standard:** serveren er på niveau 5, »Alt er fint«.
- <BotIcon name="Settings" />**Hvor du indstiller den:** <SettingsPath to={['Beskyttelse', 'DISCON']} />

</InBrief>

## <BotIcon name="Activity" />Hvordan virker den? {#working}

- **Fem niveauer**: fra niveau 5 (roligt) til niveau 1 (katastrofe). Jo lavere niveau, jo strengere beskyttelse.
- **Et panel til teamet**: en besked i en kanal forbeholdt staff med én knap pr. niveau. Ét klik skifter niveau.
- **Virkninger beregnet til din server**: hvad et niveau gør, afhænger af din indstilling (captcha indstillet eller ej, Community-tilstand, Auto RaidModes handling). Niveauoversigten, der vises i indstillingerne og på panelet, beskriver præcis, hvad der vil ske hos dig.
- **En tilbagevenden til tilstanden før**: når niveauet sænkes, slår vi kun det fra, som DISCON selv har aktiveret. En captcha, en Lukning af DM eller en raidtilstand, du havde aktiveret manuelt, forbliver på plads.
- **En altid manuel ændring**: niveauet skifter aldrig af sig selv, det er dit team, der bestemmer.

## <BotIcon name="Alert" />De fem niveauer {#levels}

| Niveau | Navn | Hvad vi anvender |
|---|---|---|
| 🔵 **DISCON 5** | Alt er fint | Middel Discord-verifikation, intet andet. Det er standardniveauet. |
| 🟢 **DISCON 4** | Årvågenhed | [Captcha](./captcha.md) aktiveret, hvis den er indstillet (kanal og rolle). Uden captcha hæves Discord-verifikationen til høj i stedet. |
| 🟡 **DISCON 3** | Alarm | Højeste Discord-verifikation, captcha aktiveret, hvis den er indstillet, [Lukning af DM](./dm-lock.mdx). Captchaen gælder for **alle** nyankomne. |
| 🔴 **DISCON 2** | Kritisk | Hele niveau 3, plus **frosset captcha**: ingen kommer ind. Uden captcha aktiverer vi [raidtilstanden](./raid-mode.md) i stedet. |
| ⚪ **DISCON 1** | Katastrofe | Hele niveau 2, plus **låsning**: `@everyone` kan ikke længere skrive, reagere, tale i en talekanal eller bruge kommandoer. |

### Discord-verifikation {#verification}

Hvert niveau fastsætter din servers Discord-verifikationsniveau: middel på niveau 5 og 4 (høj på niveau 4, hvis captchaen ikke er indstillet), højeste fra niveau 3 til niveau 1.

### Captcha ved ankomst og frosset captcha {#captcha}

- **Niveau 4**: vi aktiverer captchaen, hvis den er indstillet, selv hvis du havde deaktiveret den, uden at røre ved dens kanal eller rolle. Den følger så din indstilling for [udløsning](./captcha.md#trigger): med **Automatisk** gælder den stadig ikke for nogen uden for et raid.
- **Niveau 3**: captchaen gælder for alle nyankomne, uanset dens udløsning (se [forrang over udløserne](#priority)).
- **Niveau 2 og 1**: vi aktiverer captchaen og **fryser** den. De nyankomne får verifikationsrollen og venter: de kan ikke løse prøven, så længe serveren er på niveau 2 eller 1. Når alarmen er hævet, tager de captchaen helt normalt, uden at skulle tilmelde sig igen. Når niveauet sænkes, giver vi captchaen tilbage den tilstand, den havde før.

### Lukning af DM {#dm-lock}

Fra niveau 3 aktiverer vi [Lukning af DM](./dm-lock.mdx): det er gennem DM'er, at svindel kommer, når serveren lukkes. Den kræver [Community-tilstand](../guides/community.md) og tilladelsen »**Administrer server**« til RaidProtect. Uden disse forudsætninger anvendes niveauet alligevel, og en advarsel fortæller dig, at blokeringen af DM'er ikke kunne aktiveres.

### Låsning på niveau 1 {#lockdown}

På niveau 1 fjerner vi taletilladelserne fra rollen `@everyone`: send beskeder (også i tråde), tilføj reaktioner, opret tråde, send talebeskeder, vedhæft filer, tal i en talekanal og brug appkommandoer. De genindsættes uændrede, når niveauet sænkes.

## <BotIcon name="Captcha" />Forudsætninger for niveau 2 og 1 {#requirements}

For at niveau 2 og 1 virkelig kan holde de nyankomne tilbage ved indgangen, skal en af disse to betingelser være opfyldt:

- **En indstillet captcha** (verificeringskanal og -rolle): det er den anbefalede løsning. Den frosne captcha holder alle tilbage og lader derefter de legitime medlemmer komme ind, når roen er vendt tilbage. [Indstil captchaen](./captcha.md#config).
- **Ellers Auto RaidModes handling sat til »Smid nyankomne ud«** <PremiumTag />: uden captcha aktiverer vi raidtilstanden, og det er dens handling, der afgør de nyankomnes skæbne. Med handlingen »**Bloker invitationer**« (standardindstillingen) smider raidtilstanden, som DISCON åbner, ingen ud. Indstil den i [Auto RaidModes indstillinger](./raid-mode.md#config).

Låsningen på niveau 1 kræver også, at RaidProtect kan ændre rollen `@everyone` (tilladelsen »**Administrer roller**«). Hvis den ikke kan, får du en advarsel.

## <BotIcon name="Locking" />Hvad niveau 1 ikke låser {#lockdown-leaks}

Låsningen rører kun rollen `@everyone`. Et medlem beholder derfor taleretten, hvis en anden kilde giver den:

- **En rolle, der er fået uden en moderator**, og som selv har disse tilladelser: roller fra spørgsmålene i Discords Onboarding, RaidProtects [automatiske roller](./onboarding.md#autorole).
- **En kanaltilladelse** givet til en af disse roller.
- **En `@everyone`-tilladelse givet på en kanal** (for eksempel »Send beskeder« tilladt i `#generelt`).

DISCON-indstillingen opregner disse adgange i en orange boks. For at neutralisere dem skal du fjerne disse tilladelser fra de berørte roller og lade dem stå hos `@everyone` på serverniveau: serverens tilladelse er nok, og tilladelsen på kanalen bliver unødvendig.

:::tip
Dit teams roller kan beholde deres egne kanaltilladelser: det er dem, der gør, at de kan fortsætte med at modere under låsningen.
:::

## <BotIcon name="Filter" />Forrang over de automatiske udløsere {#priority}

[Captchaen](./captcha.md#trigger) har en indstilling for udløsning (Automatisk, Intelligent, Altid). Fra **niveau 3** går DISCON forud for denne indstilling: captchaen gælder for **alle** nyankomne, uden en vurdering fra sag til sag. DISCON er en beslutning fra dit team: den vinder over en automatisk udløser.

Til det skal captchaen være [indstillet](./captcha.md#config) med sin kanal og sin rolle. Er den kun deaktiveret, aktiverer vi den, så længe alarmen varer. Har den aldrig været indstillet, kan DISCON ikke påtvinge den: Discords verifikation skærpes, og på niveau 2 og 1 tager [raidtilstanden](./raid-mode.md) over.

## <BotIcon name="Settings" />Indstil DISCON {#config}

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Beskyttelse**«.
3. Klik på »**Indstil**« ud for »**DISCON**«.
4. Vælg panelets kanal (tekst eller tale) i vælgeren, eller klik på »**Opret panelets kanal**«.
5. Som valgfri mulighed ([Premium](/premium)) kan du vælge en talekanal med status eller klikke på »**Opret statuskanalen**«.

Under indstillingen finder du det nuværende niveau, de fem niveauknapper og **niveauoversigten**, der beskriver, hvad hvert niveau vil gøre på din server.

<Settings start="discon" />

### Panelets kanal {#panel-channel}

Panelets knapper kræver ingen tilladelse: **det er adgangen til kanalen, der fungerer som kontrol**. Vælg derfor en kanal, der er forbeholdt dit team.

- En kanal, der er synlig for hele serveren, afvises: et hvilket som helst medlem kunne skifte niveau der.
- En talekanal passer også: panelet sendes så i dens indbyggede tekstkanal.
- »**Opret panelets kanal**« opretter en kanal `#discon`, der er usynlig for `@everyone`. Åbn den derefter for dit teams roller.

### Talekanal med status <span className="badge-premium">Premium</span> {#voice}

<PremiumCard only compact>

En talekanal, hvis navn viser det nuværende niveau, synligt med et enkelt blik i kanallisten: `🔵 DISCON 5`, `🟢 DISCON 4`, `🟡 DISCON 3`, `🔴 DISCON 2`, `⚪ DISCON 1`. Ingen kan oprette forbindelse til den. »**Opret statuskanalen**« opretter den ved siden af panelets kanal med de samme tilladelser.

Discord begrænser omdøbning af en kanal til cirka 2 gange hvert 10. minut. Hvis du skifter niveau hurtigere, kan talekanalens navn komme bagud: stol så på panelet.

</PremiumCard>

## <BotIcon name="Display" />DISCON-panelet {#panel}

Panelet er en besked, der sendes i den valgte kanal. Det viser det nuværende niveau, forklaringen til de fem niveauer med deres virkninger på din server og fem niveauknapper. Dets farve følger det nuværende niveau.

For at skifte niveau skal du klikke på den tilsvarende knap. Kan niveauet kun anvendes delvist (captcha ikke indstillet, Community-tilstand mangler, tilladelse mangler), fortæller en advarsel, som kun du kan se, dig det.

DISCON-panelet er også den [reserverede plads for `/display staff`](./display.mdx#staff): du kan tilføje blokke til det fra `/display staff`, men dets kanal indstilles kun fra DISCON-indstillingen.

## <BotIcon name="Logs" />DISCON-logs {#logs}

Hvert niveauskift noteres i dine [serverlogs](./moderation.mdx#logs) sammen med medlemmet, der foretog det:

- »**Fareniveauet** er hævet fra 5 til 3 af @Moderator.«
- »**Fareniveauet** er sænket fra 3 til 5 af @Moderator.«

## Ofte stillede spørgsmål {#faq}

### Hvordan låser man en hel Discord-server under et raid?

Sæt DISCON på niveau 1 fra panelet eller fra `/settings`. `@everyone` kan ikke længere skrive, reagere, tale i en talekanal eller bruge kommandoer, og tilladelserne sættes tilbage uændrede, når niveauet sænkes. For kun at lukke visse kanaler skal du bruge [`/lock`](./channel-lock.md).

### Hvilket DISCON-niveau skal jeg vælge?

Bliv på niveau 5, når alt er fint, og gå til niveau 4 af påpasselighed. På niveau 3 tager alle nyankomne captchaen, og DM'er lukkes. På niveau 2 kommer ingen ind, hvis captchaen er indstillet. Niveau 1 forhindrer desuden `@everyone` i at skrive.

### Er DISCON gratis?

Ja, panelet og de fem niveauer er gratis. Talekanalen med status er forbeholdt [Premium](/premium), ligesom Auto RaidModes handling »**Smid nyankomne ud**«, der er nyttig på niveau 2 og 1, hvis du ikke har en captcha.

### Hvem kan ændre DISCON-niveauet?

Enhver, der kan se panelets kanal. Knapperne kontrollerer ingen tilladelse: det er kanalen, forbeholdt teamet, der fungerer som filter. Administratorer kan også skifte niveau fra `/settings`.

### Ændres DISCON-niveauet automatisk under et raid?

Nej. DISCON styres altid af dit team. [Auto RaidMode](./raid-mode.md) er stadig den automatiske beskyttelse mod bølger af ankomster.

### Hvad sker der, når man går ned til niveau 5?

Vi sætter verifikationen til middel igen og fortryder det, som DISCON havde aktiveret: captcha, captchaens tilstand, Lukning af DM, raidtilstand og låsning. Det, du selv havde aktiveret, før du gik op, forbliver på plads.

### Virker niveau 2 uden captcha?

Ja, men det aktiverer så raidtilstanden, som kun smider de nyankomne ud, hvis Auto RaidModes handling er »Smid nyankomne ud«. For at niveau 2 skal holde alle tilbage, skal du indstille captchaen.

### Hvorfor kan nogle medlemmer stadig skrive på niveau 1?

Låsningen fjerner kun taleretten fra rollen `@everyone`. En rolle ved ankomsten eller en kanaltilladelse, der giver tilladelse til at skrive, giver den alligevel tilbage. DISCON-indstillingen opregner disse adgange, så du kan fjerne dem.

### Er talekanalen med status obligatorisk?

Nej, den er valgfri og forbeholdt Premium. Panelet er nok til at styre og vise niveauet.
