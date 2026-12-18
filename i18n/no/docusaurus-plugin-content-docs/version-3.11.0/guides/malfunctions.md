---
title: Feil og problemer
description: "Har du et problem med RaidProtect? Her finner du løsningene på de vanligste feilene, så boten din er i orden igjen."
---

Har du et problem med RaidProtect? Løsningen finner du sannsynligvis her.

Noen ganger fungerer ikke alt som forventet. Her er de **vanligste problemene** du kan støte på, og hvordan du løser dem. 🤗 

Hvis denne siden ikke gir svar på et problem du har, [**ta gjerne kontakt med supporten vår**](https://raidprotect.bot/discord), som hjelper deg med glede!

## Boten viser en feil når jeg bruker en kommando {#commands}

Hvis kommandoen ikke blir utført, **kan RaidProtect vise en feil** i stedet for det forventede resultatet. I de fleste tilfeller står det en veiledning i meldingen, men det kan også være en mer generell melding. Slik løser du problemet i de fleste tilfeller. 🧐 

- **Gjør det som står.** Noen feil forklarer problemet tydelig. Hvis boten ber deg om å gjøre noe, gjør det.

- **Sjekk parameterne til kommandoen.** Kanskje kommandoen rett og slett er skrevet feil, så se i hjelpen hvordan den brukes. Husk at hakeparentesene ([]) ikke skal være med.

- **Sjekk tillatelsene til boten.** Den må ha tillatelsen **Administrator** og stå på samme nivå som administratorene i rollerekkefølgen.

- **Prøv kommandoen på nytt.** Noen ganger løser problemet seg uten at man vet hvorfor.

Hvis du fortsatt får en feil etter å ha fulgt disse rådene, [kontakt supporten vår](https://raidprotect.bot/discord) så vi kan hjelpe deg. 🤝 

## Loggkanalen til boten ble ikke opprettet av seg selv {#logs}

For å varsle deg om handlingene den utfører, trenger RaidProtect en loggkanal. Kanalen opprettes automatisk når boten blir med første gang, men av og til opprettes ingen kanal. Slik løser du dette. ⚙️ 

- **Sørg for at boten er Administrator.** For at boten skal fungere som den skal, må den ha tillatelsen Administrator. Hvis den ikke har det, går du til rolleinnstillingene og gir RaidProtect-rollen denne tillatelsen. Da gjenstår det bare å sette opp boten manuelt for at alt skal fungere (se rett nedenfor)!

- **Sjekk at boten er riktig satt opp.** Dette skjer normalt automatisk, men du kan tvinge oppsettet med [kommandoen `/setup`](../setup.md#install). Loggkanalen bør da opprettes automatisk.

- **Velg en kanal manuelt.** Hvis ingenting fungerer, ikke få panikk: du kan velge loggkanalen selv! Bruk [kommandoen `/settings`](../setup.md#settings), åpne fanen «**Verktøy**» og klikk på «**Konfigurer**» ved siden av «**RaidProtect-logger**». Der kan du velge en generell kanal, og om du vil en egen kanal for moderering og en for captcha: hvis de to siste står tomme, brukes den generelle kanalen i stedet.

## En bruker spammet, men boten sanksjonerte ikke {#anti-spam}

[Anti-spam](../features/anti-spam.mdx) er en av hovedfunksjonene i RaidProtect, og det kan være irriterende hvis den ikke fungerer. Men ta det med ro: som oftest er det ikke noe alvorlig. 😇 

- **Hvis anti-spam ber om at spammen stopper**, men ikke sanksjonerer, skyldes det sannsynligvis manglende tillatelser. Husk at boten må ha tillatelsen Administrator og stå på samme nivå som administratorene i rollerekkefølgen. Skjermen [«**Hierarki**»](../setup.md#hierarchy) i `/settings` lister rollene som står over den.

- **Sjekk oppsettet av anti-spam.** Det er veldig enkelt, men noen glemmer at de har ignorert en kanal. En kanal med «spam» i navnet ignoreres også alltid.

- **Kjør en simulering.** På skjermen «**Meldinger**» i anti-spam forteller knappen «**Simuler**» deg, for et gitt medlem, en gitt kanal og en gitt type spam, om anti-spam ville utløst, og hvis ikke hvorfor (modulen er av, kanalen eller rollen er ignorert, medlemmet står over boten …). [Kommandoen `/feedback`](../features/utilities.mdx#feedback) tilbyr også denne diagnosen når du rapporterer en feil i anti-spam.

- **Sjekk tillatelsene til spammeren.** Medlemmer av staben (Administrator, Administrer server, Administrer meldinger) ignoreres så lenge du ikke selv har ignorert noen rolle eller noe medlem. Hvis du tester anti-spam på din egen server, er det derfor fare for at den ikke oppdager deg.

- **Er spammen lang nok?** Anti-spam reagerer på et volum av meldinger, ikke på en enkelt melding. Ikke vær for utålmodig, og sjekk at sanksjonen for den aktuelle [utløseren](../features/anti-spam.mdx#triggers) ikke er slått av.

Hvis spammen likevel ikke oppdages, [kontakt oss på supportserveren vår](https://raidprotect.bot/discord) og legg ved et **skjermbilde av problemet**.

## Brukere kommer inn på serveren uten å bestå captchaen {#captcha}

Dette problemet er ganske vanlig, men avhenger av **oppsettet av serveren din**. La oss se hvordan du løser det. 🏥 

- **Har du en automatisk rolle?** Hvis du har satt opp en bot (annet enn RaidProtect) til å gi en rolle til nyankomne på serveren din, kan det forstyrre captchaen. Bytt den ut med [de automatiske rollene til RaidProtect](../features/onboarding.md#autorole), som gis når captchaen er bestått.

- **Har du slått på captchaen?** Det er en valgfri funksjon: slå den på i fanen «**Ankomster**» i [`/settings`](../setup.md#settings). Se [siden om captcha](../features/captcha.md#config) for å lære mer.

- **Hva er utløsingen satt til?** Med «**Automatisk**» gjelder captchaen bare under et raid eller et høyt [DISCON](../features/discon.md)-nivå: resten av tiden kommer de nyankomne rett inn. Velg «**Alltid**» for at hver nyankommen skal ta captchaen.

- **Er det en rolle eller en kanal som omgår den?** Skjermen for captchaen peker ut kanalene som verifiseringsrollen fortsatt kan se, og rollene som gir tilgang til serveren uten å ta den, med en knapp for å rette opp.

## Kommandoen /snipe finner ingen melding {#snipe}

[Kommandoen `/snipe`](../features/moderation.mdx#snipe) leser meldingene RaidProtect holder i minnet, i 30 minutter (24 timer med [Premium](/no/premium)). Uten aktiv anti-spam eller aktive rapporter er denne mellomlagringen slått av som standard: slå på «**Mellomlagring av meldinger**» i fanen «**Verktøy**» i [`/settings`](../setup.md#settings). Bare meldinger som slettes etter at den er slått på, kan hentes frem.

## Brukerne kan fortsatt skrive når jeg låser en kanal {#lock}

Låsekommandoen virker magisk, men den har også sine svakheter. Som [nevnt i denne dokumentasjonen](../features/channel-lock.md#lock) **virker kommandoen bare på rollen @everyone**. Det betyr at hvis en rolle i kanalen du vil låse, uttrykkelig har tillatelse til å skrive, kan den fortsatt gjøre det. Et bilde sier mer enn tusen ord, så her er hvordan det ser ut i praksis. 🔍 

![Skjermbilde av oppsettet for kanallåsing](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
