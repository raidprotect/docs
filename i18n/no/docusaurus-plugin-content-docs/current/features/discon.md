---
title: "DISCON: varselnivået til Discord-serveren din"
heading: "DISCON: varslingsnivået til serveren din"
sidebar_label: DISCON
description: "Still inn faregraden på Discord-serveren din med ett klikk: DISCON har 5 nivåer som skjerper beskyttelsen under et raid og fjerner den igjen etterpå."
keywords: ["varselnivå", "nødstilfelle", "server under angrep", "panikkmodus", "fare", "DEFCON"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Under et [raid](/learn/discord-raid) har teamet ditt ikke tid til å åpne `/settings` for å endre Discord-verifiseringen, slå på captchaen og stenge DM-ene én etter én. **DISCON** er faregraden til Discord-serveren din, etter modell av DEFCON: ett klikk på panelet, og RaidProtect bruker alle beskyttelsene på det valgte nivået på én gang. Et nytt klikk for å gå ned igjen, og det angrer det den hadde slått på.

<InBrief>

- <BotIcon name="Alert" />**Hva den brukes til:** skjerpe alle beskyttelsene på serveren med ett klikk, og så gå tilbake til normalen.
- <BotIcon name="Time" />**Som standard:** serveren står på nivå 5, «Alt er bra».
- <BotIcon name="Settings" />**Hvor du stiller den inn:** <SettingsPath to={['Beskyttelse', 'DISCON']} />

</InBrief>

## <BotIcon name="Activity" />Hvordan fungerer det? {#working}

- **Fem nivåer**: fra nivå 5 (rolig) til nivå 1 (katastrofe). Jo lavere nivå, jo strengere beskyttelse.
- **Et panel for teamet**: en melding i en kanal forbeholdt staben, med én knapp per nivå. Ett klikk endrer nivået.
- **Effekter beregnet for serveren din**: hva et nivå gjør, avhenger av konfigurasjonen din (captcha satt opp eller ikke, fellesskapsmodus, handlingen til Auto RaidMode). Oversikten som vises i konfigurasjonen og på panelet, beskriver nøyaktig hva som vil skje hos deg.
- **En retur til tilstanden før**: når vi går ned, slår vi bare av det DISCON selv hadde slått på. En captcha, en stenging av DM-er eller en raidmodus som du hadde slått på for hånd, blir stående.
- **En endring som alltid er manuell**: nivået flytter seg aldri av seg selv, det er teamet ditt som bestemmer.

## <BotIcon name="Alert" />De fem nivåene {#levels}

| Nivå | Navn | Hva vi gjør |
|---|---|---|
| 🔵 **DISCON 5** | Alt er bra | Middels Discord-verifisering, ingenting annet. Dette er standardnivået. |
| 🟢 **DISCON 4** | Våkenhet | [Captcha](./captcha.md) slått på hvis den er satt opp (kanal og rolle). Uten captcha heves Discord-verifiseringen til høy i stedet. |
| 🟡 **DISCON 3** | Varsel | Maksimal Discord-verifisering, captcha slått på hvis den er satt opp, [stengte DM](./dm-lock.mdx). Captchaen gjelder **alle** nye ankomster. |
| 🔴 **DISCON 2** | Kritisk | Hele nivå 3, pluss **captcha på vent**: ingen slipper inn. Uten captcha slår vi i stedet på [raidmodus](./raid-mode.md). |
| ⚪ **DISCON 1** | Katastrofe | Hele nivå 2, pluss **låsing**: `@everyone` kan ikke lenger skrive, reagere, snakke i talekanaler eller bruke kommandoer. |

### Discord-verifisering {#verification}

Hvert nivå setter Discords verifiseringsnivå for serveren din: middels på nivå 5 og 4 (høy på nivå 4 hvis captchaen ikke er satt opp), maksimal fra nivå 3 til nivå 1.

### Captcha ved inngangen og captcha på vent {#captcha}

- **Nivå 4**: vi slår på captchaen hvis den er satt opp, selv om du hadde slått den av, uten å røre kanalen eller rollen den bruker. Den følger da innstillingen din for [utløsning](./captcha.md#trigger): på **Automatisk** gjelder den fortsatt ingen utenfor et raid.
- **Nivå 3**: captchaen gjelder alle nye ankomster, uansett utløsning (se [prioritet over utløserne](#priority)).
- **Nivå 2 og 1**: vi slår på captchaen og setter den **på vent**. De nyankomne får verifiseringsrollen og venter: de kan ikke løse prøven så lenge serveren står på nivå 2 eller 1. Når varselet er over, tar de captchaen som vanlig, uten å måtte bli med på nytt. Når vi går ned, gir vi captchaen tilbake tilstanden den hadde før.

### Stengte DM {#dm-lock}

Fra nivå 3 slår vi på [stengte DM](./dm-lock.mdx): det er via DM svindelen går når serveren stenges. Funksjonen krever [fellesskapsmodus](../guides/community.md) og tillatelsen «**Administrer server**» for RaidProtect. Uten disse forutsetningene brukes nivået likevel, og en advarsel forteller at blokkeringen av DM ikke kunne slås på.

### Låsing på nivå 1 {#lockdown}

På nivå 1 fjerner vi talerettighetene fra rollen `@everyone`: sende meldinger (også i tråder), legge til reaksjoner, opprette tråder, sende talemeldinger, legge ved filer, snakke i talekanaler og bruke appkommandoer. De gjenopprettes uendret når du går ned igjen.

## <BotIcon name="Captcha" />Forutsetninger for nivå 2 og 1 {#requirements}

For at nivå 2 og 1 virkelig skal holde de nye ankomstene tilbake ved inngangen, må en av disse to betingelsene være oppfylt:

- **En captcha som er satt opp** (kanal og verifiseringsrolle): dette er den anbefalte løsningen. Captchaen på vent holder alle tilbake, og slipper så inn de legitime medlemmene når roen har lagt seg. [Sett opp captchaen](./captcha.md#config).
- **Ellers handlingen «Kast ut nyankomne» i Auto RaidMode** <PremiumTag />: uten captcha slår vi på raidmodus, og det er handlingen dens som avgjør hva som skjer med de nyankomne. Med handlingen «**Blokker invitasjoner**» (standardinnstillingen) kaster raidmodusen som DISCON har åpnet, ingen ut. Still den inn i [oppsettet av Auto RaidMode](./raid-mode.md#config).

Låsingen på nivå 1 krever også at RaidProtect kan endre rollen `@everyone` (tillatelsen «**Administrer roller**»). Hvis den ikke klarer det, får du en advarsel.

## <BotIcon name="Locking" />Hva nivå 1 ikke låser {#lockdown-leaks}

Låsingen rammer bare rollen `@everyone`. Et medlem beholder derfor taleretten hvis en annen kilde gir den:

- **En rolle som er fått uten moderator** og som selv har disse tillatelsene: rollene fra spørsmålene i Discords velkomstprosess, RaidProtects [automatiske roller](./onboarding.md#autorole).
- **En kanaltillatelse** som er satt for en av disse rollene.
- **En `@everyone`-tillatelse satt på en kanal** (for eksempel «Send meldinger» tillatt i `#generelt`).

DISCON-konfigurasjonen lister disse tilgangene i en oransje rute. For å nøytralisere dem fjerner du disse tillatelsene fra rollene det gjelder, og lar dem ligge hos `@everyone` på servernivå: serverens tillatelse er nok, og kanaltillatelsen blir overflødig.

:::tip
Teamets roller kan beholde sine egne kanaltillatelser: det er det som gjør at de kan fortsette å moderere under låsingen.
:::

## <BotIcon name="Filter" />Prioritet over de automatiske utløserne {#priority}

[Captchaen](./captcha.md#trigger) har en innstilling for utløsning (Automatisk, Smart, Alltid). Fra og med **nivå 3** går DISCON foran denne innstillingen: captchaen gjelder **alle** nyankomne, uten vurdering i hvert enkelt tilfelle. DISCON er en beslutning fra teamet ditt: den går foran en automatisk utløser.

For det må captchaen være [satt opp](./captcha.md#config), med kanal og rolle. Hvis den bare er slått av, slår vi den på så lenge varselet varer. Hvis den aldri har vært satt opp, kan ikke DISCON pålegge den: Discord-verifiseringen skjerpes, og på nivå 2 og 1 tar [raidmodus](./raid-mode.md) over.

## <BotIcon name="Settings" />Sett opp DISCON {#config}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Beskyttelse**».
3. Klikk på «**Konfigurer**» ved siden av «**DISCON**».
4. Velg panelkanalen (tekst eller tale) i velgeren, eller klikk på «**Opprett panelkanalen**».
5. Valgfritt ([Premium](/premium)): velg en talekanal for status, eller klikk på «**Opprett statuskanalen**».

Under konfigurasjonen finner du det nåværende nivået, de fem nivåknappene og **nivåoversikten**, som beskriver hva hvert nivå vil gjøre på serveren din.

<Settings start="discon" />

### Panelkanal {#panel-channel}

Knappene på panelet krever ingen tillatelse: **det er tilgangen til kanalen som fungerer som kontroll**. Velg derfor en kanal som er forbeholdt teamet ditt.

- En kanal som er synlig for hele serveren, nektes: hvilket som helst medlem kunne da endre nivået der.
- En talekanal passer også: panelet postes da i tekstkanalen som er innebygd i den.
- «**Opprett panelkanalen**» oppretter en kanal `#discon` som er usynlig for `@everyone`. Åpne den deretter for rollene til teamet ditt.

### Talekanal for status <span className="badge-premium">Premium</span> {#voice}

<PremiumCard only compact>

En talekanal hvis navn viser det gjeldende nivået, synlig med et blikk i kanallisten: `🔵 DISCON 5`, `🟢 DISCON 4`, `🟡 DISCON 3`, `🔴 DISCON 2`, `⚪ DISCON 1`. Ingen kan koble til den. «**Opprett statuskanalen**» oppretter den ved siden av panelkanalen, med de samme tillatelsene.

Discord begrenser omdøping av en kanal til omtrent 2 ganger per 10 minutter. Hvis du bytter nivå raskere, kan navnet på talekanalen ligge etter: stol da på panelet.

</PremiumCard>

## <BotIcon name="Display" />DISCON-panelet {#panel}

Panelet er en melding som postes i kanalen du har valgt. Det viser det gjeldende nivået, forklaringen til de fem nivåene med effektene deres på serveren din, og fem nivåknapper. Fargen følger det gjeldende nivået.

For å bytte nivå klikker du på den aktuelle knappen. Hvis nivået bare kan brukes delvis (captcha ikke satt opp, fellesskapsmodus mangler, tillatelse mangler), forteller en advarsel, som bare du ser, deg det.

DISCON-panelet er også den [reserverte plassen til `/display staff`](./display.mdx#staff): du kan legge til blokker der fra `/display staff`, men kanalen settes bare i DISCON-konfigurasjonen.

## <BotIcon name="Logs" />DISCON-logger {#logs}

Hver endring av nivå registreres i [serverloggene](./moderation.mdx#logs) dine, med medlemmet som gjorde den:

- «**Farenivået** ble hevet fra 5 til 3 av @Moderator.»
- «**Farenivået** ble senket fra 3 til 5 av @Moderator.»

## Ofte stilte spørsmål {#faq}

### Hvordan låser jeg en hel Discord-server under et raid?

Sett DISCON på nivå 1 fra panelet eller fra `/settings`. `@everyone` kan ikke lenger skrive, reagere, snakke i talekanaler eller bruke kommandoer, og tillatelsene settes tilbake som de var når du går ned. For å stenge bare noen kanaler bruker du [`/lock`](./channel-lock.md).

### Hvilket DISCON-nivå bør jeg velge?

Bli på nivå 5 når alt er bra, og gå til nivå 4 som en forholdsregel. På nivå 3 tar alle nyankomne captchaen, og DM-ene er stengt. På nivå 2 kommer ingen inn lenger, hvis captchaen er satt opp. Nivå 1 hindrer i tillegg `@everyone` i å skrive.

### Er DISCON gratis?

Ja, panelet og de fem nivåene er gratis. Statustalekanalen er forbeholdt [Premium](/premium), akkurat som handlingen «**Kast ut nyankomne**» i Auto RaidMode, som er nyttig på nivå 2 og 1 hvis du ikke har captcha.

### Hvem kan endre DISCON-nivået?

Alle som ser panelkanalen. Knappene sjekker ingen tillatelse: det er kanalen, som er forbeholdt teamet, som fungerer som filter. Administratorer kan også endre nivå fra `/settings`.

### Endres DISCON-nivået automatisk under et raid?

Nei. DISCON styres alltid av teamet ditt. [Auto RaidMode](./raid-mode.md) forblir den automatiske beskyttelsen mot bølger av ankomster.

### Hva skjer når vi går ned til nivå 5?

Vi setter verifiseringen tilbake til middels og tilbakestiller det DISCON hadde slått på: captcha, captchamodus, stengte DM, raidmodus og låsing. Det du hadde slått på selv før du gikk opp, blir stående.

### Fungerer nivå 2 uten captcha?

Ja, men da slår det på raidmodus, som bare kaster ut nye ankomster hvis handlingen til Auto RaidMode er «Kast ut nye ankomster». For at nivå 2 skal holde alle tilbake, setter du opp captchaen.

### Hvorfor kan noen medlemmer fortsatt skrive på nivå 1?

Låsingen fjerner bare taleretten til rollen `@everyone`. En ankomstrolle eller en kanaltillatelse som gir tillatelse til å skrive, gir den likevel tilbake. DISCON-konfigurasjonen lister disse tilgangene slik at du kan fjerne dem.

### Er statustalekanalen obligatorisk?

Nei, den er valgfri og forbeholdt Premium. Panelet er nok til å styre og vise nivået.
