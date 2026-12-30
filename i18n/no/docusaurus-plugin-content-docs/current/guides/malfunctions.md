---
title: "RaidProtect fungerer ikke: hva gjør jeg?"
sidebar_label: Feil og problemer
description: "Kommandofeil, antispam som ikke reagerer, captcha som blir omgått: løsningene på de vanligste problemene med RaidProtect på Discord."
keywords: ["svarer ikke", "virker ikke", "sluttet å virke", "feil", "frakoblet", "problem", "manglende tillatelse"]
---

RaidProtect viser en feil, sanksjonerer ikke en spammer eller slipper inn medlemmer uten captcha? Denne siden samler de vanligste problemene på en Discord-server og forklarer hvordan du løser dem.

Sjekk først to ting, som er nyttige i de fleste tilfellene nedenfor:
- RaidProtect har tillatelsen **Administrator**.
- Rollen er plassert på samme nivå som administratorene. Skjermen [«**Hierarki**»](../setup.md#hierarchy) i `/settings` viser rollene som står over den.

Hvis problemet ditt ikke står på denne siden, eller løsningen ikke er nok, [kontakt supporten vår](https://raidprotect.bot/discord).

## Boten viser en feil når jeg bruker en kommando {#commands}

Feilmeldingen sier ofte hva som er galt, men den kan også være mer generell. Prøv i denne rekkefølgen:

1. **Følg det som står.** Hvis boten ber deg gjøre noe, gjør det.
2. **Sjekk parameterne til kommandoen.** Se i [kommandolisten](../commands.mdx) hvordan den skrives. Hakeparentesene (`[]`) skal ikke skrives.
3. **Sjekk tillatelsene til boten**: tillatelsen **Administrator**, og en rolle på samme nivå som administratorene.
4. **Prøv kommandoen på nytt.** Problemet kan være midlertidig.

Vedvarer feilen? [Kontakt supporten vår](https://raidprotect.bot/discord).

## Loggkanalen til boten ble ikke opprettet av seg selv {#logs}

RaidProtect varsler deg om handlingene sine i en loggkanal. Den opprettes når boten kommer inn på serveren din for første gang. Hvis kanalen ikke finnes:

1. **Gi boten tillatelsen Administrator.** Åpne rolleinnstillingene på serveren din og gi den til rollen RaidProtect.
2. **Start installasjonen på nytt** med [kommandoen `/setup`](../setup.md#install): loggkanalen opprettes sammen med den.
3. **Velg en kanal selv** hvis ingenting hjelper: <SettingsPath to={['Verktøy', 'RaidProtect-logger']} />, knappen «**Konfigurer**».

På denne skjermen velger du en generell kanal og, hvis du vil, én kanal for moderering og én for captchaen. Hvis du lar dem stå tomme, bruker disse to den generelle kanalen.

## En bruker spammet, men boten sanksjonerte ikke {#anti-spam}

Begynn med en simulering. På skjermen «**Meldinger**» i [antispam](../features/anti-spam.mdx) klikker du på «**Simuler**». For et gitt medlem, en gitt kanal og en gitt type spam forteller RaidProtect deg om antispam ville utløst, og hvis ikke, hvorfor (modulen er av, kanalen eller rollen ignoreres, medlemmet står over boten …). [Kommandoen `/feedback`](../features/utilities.mdx#feedback) tilbyr også denne diagnosen når du melder fra om en antispam-feil.

Dette er mulige årsaker:

- **Boten ber om at spammen stoppes, men sanksjonerer ikke.** Den mangler sannsynligvis en tillatelse: den må være Administrator, med en rolle på samme nivå som administratorene. Skjermen [«**Hierarki**»](../setup.md#hierarchy) i `/settings` viser rollene som står over den.
- **Kanalen ignoreres.** Sjekk de ignorerte kanalene i antispam-oppsettet. En kanal med «spam» i navnet ignoreres også så lenge bryteren «**Ignorer «spam»-kanaler**» er [slått på](../features/anti-spam.mdx#ignore).
- **Spammeren er en del av staben.** Medlemmer med Administrator, Administrer server eller Administrer meldinger ignoreres så lenge du ikke selv har ignorert noen roller eller medlemmer. Hvis du tester antispam på din egen server, kan det derfor hende at du ikke blir oppdaget.
- **Spammen er for kort.** Antispam reagerer på et antall meldinger, ikke på én enkelt melding.
- **Sanksjonen er slått av.** Sjekk sanksjonen til den aktuelle [utløseren](../features/anti-spam.mdx#triggers).

Hvis en spam fortsatt ikke blir oppdaget, [kontakt oss på supportserveren vår](https://raidprotect.bot/discord) med et **skjermbilde av problemet**.

## Brukere kommer inn på serveren uten å bestå captchaen {#captcha}

Årsaken ligger oftest i **oppsettet av serveren din**:

- **Er captchaen slått på?** Den er valgfri. Slå den på i <SettingsPath to={['Ankomster', 'Captcha']} />, ved å følge [captcha-siden](../features/captcha.md#config).
- **Hva er utløseren?** Med «**Automatisk**» gjelder captchaen bare under et raid eller et høyt [DISCON](../features/discon.md)-nivå: resten av tiden kommer nye medlemmer rett inn. Velg «**Alltid**» for at alle nye medlemmer skal ta captchaen.
- **Gir en annen bot en rolle ved ankomst?** Den rollen kan åpne kanalene dine før captchaen. Bytt den ut med [autorollene til RaidProtect](../features/onboarding.md#autorole), som gis etter at captchaen er bestått.
- **Omgår en rolle eller en kanal den?** Captcha-skjermen viser kanalene som verifiseringsrollen fortsatt kan se, og rollene som gir tilgang til serveren uten å ta captchaen, med en knapp for å rette opp.

Vises ikke verifiseringskanalen for nye medlemmer? Følg guiden [Discord-onboarding og captcha](./onboarding.md).

## Kommandoen /snipe finner ingen melding {#snipe}

[Kommandoen `/snipe`](../features/moderation.mdx#snipe) leser meldingene RaidProtect holder i minnet i 30 minutter (24 timer med [Premium](/premium)). Uten aktiv antispam eller aktive rapporter lagres ingenting som standard.

Slå på «**Mellomlagring av meldinger**» i <SettingsPath to={['Verktøy', 'Mellomlagring av meldinger']} />. Bare meldinger som slettes etter at den er slått på, kan hentes frem.

## Brukerne kan fortsatt skrive når jeg låser en kanal {#lock}

[Kommandoen `/lock`](../features/channel-lock.md#lock) **virker bare på rollen `@everyone`**. Hvis en annen rolle uttrykkelig har tillatelse til å skrive i kanalen, kan medlemmene med den rollen fortsatt snakke.

I tillatelsene til kanalen setter du «**Send meldinger**» tilbake til skråstreken (/) for den rollen, i stedet for det grønne hakket:

![Skjermbilde av oppsettet for kanallåsing](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
