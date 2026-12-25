---
title: "RaidProtect fungerar inte: vad kan du göra?"
sidebar_label: Problem och fel
description: "Kommandofel, antispam som inte reagerar, captcha som kringgås: lösningarna på de vanligaste problemen med RaidProtect på Discord."
keywords: ["svarar inte", "fungerar inte", "slutat fungera", "bugg", "offline", "problem", "saknar behörighet"]
---

Visar RaidProtect ett fel, sanktionerar inte en spammare eller släpper in medlemmar utan captcha? Den här sidan samlar de vanligaste problemen på en Discord-server och hur du löser dem.

Kontrollera först två saker, som gäller i de flesta fallen nedan:
- RaidProtect har behörigheten **Administratör**.
- Botens roll ligger på samma nivå som serverns administratörer. Skärmen [”**Hierarki**”](../setup.md#hierarchy) i `/settings` listar de roller som ligger över den.

Om ditt problem inte finns på den här sidan, eller om lösningen inte räcker, [kontakta vår support](https://raidprotect.bot/discord).

## Boten visar ett fel när jag kör ett kommando {#commands}

Felmeddelandet anger ofta vad som är fel, men det kan också vara mer allmänt. Prova i den här ordningen:

1. **Följ det som står.** Om boten ber dig göra något, gör det.
2. **Kontrollera kommandots parametrar.** Se i [kommandolistan](../commands.mdx) hur det ska skrivas. Hakparenteserna (`[]`) ska inte skrivas.
3. **Kontrollera botens behörigheter**: behörigheten **Administratör** och en roll på samma nivå som administratörerna.
4. **Försök med kommandot igen.** Problemet kan vara tillfälligt.

Kvarstår felet? [Kontakta vår support](https://raidprotect.bot/discord).

## Botens loggkanal skapades inte av sig själv {#logs}

RaidProtect meddelar dig om sina åtgärder i en loggkanal. Den skapas när boten går med i din server för första gången. Om kanalen saknas:

1. **Ge boten behörigheten Administratör.** Öppna rollinställningarna för din server och ge den till RaidProtects roll.
2. **Kör installationen igen** med [kommandot `/setup`](../setup.md#install): loggkanalen skapas med det.
3. **Välj en kanal själv** om inget annat hjälper: <SettingsPath to={['Verktyg', 'RaidProtect-loggar']} />, knappen ”**Konfigurera**”.

På den här skärmen väljer du en allmän kanal och, om du vill, en kanal för moderering och en för captcha. Lämnas de två sista tomma används den allmänna kanalen.

## En användare spammade, men boten sanktionerade inte {#anti-spam}

Börja med en simulering. På skärmen ”**Meddelanden**” i [antispam](../features/anti-spam.mdx) klickar du på ”**Simulera**”. För en given medlem, kanal och typ av spam talar RaidProtect om ifall antispam skulle utlösas, och annars varför (modulen är avstängd, kanalen eller rollen ignoreras, medlemmen står över boten …). [Kommandot `/feedback`](../features/utilities.mdx#feedback) erbjuder också den här diagnosen när du anmäler ett antispamfel.

Det här kan vara orsakerna:

- **Boten ber spammaren sluta men sanktionerar inte.** Troligen saknar den en behörighet: den ska vara Administratör, med en roll på samma nivå som administratörerna. Skärmen [”**Hierarki**”](../setup.md#hierarchy) i `/settings` listar de roller som ligger över den.
- **Kanalen ignoreras.** Kontrollera de ignorerade kanalerna i antispams konfiguration. En kanal vars namn innehåller ”spam” ignoreras också så länge reglaget ”**Ignorera «spam»-kanaler**” är [aktiverat](../features/anti-spam.mdx#ignore).
- **Spammaren tillhör personalen.** Medlemmar med Administratör, Hantera server eller Hantera meddelanden ignoreras så länge du inte själv har ignorerat någon roll eller medlem. Om du testar antispam på din egen server är det därför möjligt att den inte upptäcker dig.
- **Spammet är för kort.** Antispam reagerar på en mängd meddelanden, inte på ett enstaka meddelande.
- **Sanktionen är avaktiverad.** Kontrollera sanktionen för den aktuella [utlösaren](../features/anti-spam.mdx#triggers).

Om ett spam trots det fortfarande inte upptäcks, [kontakta oss på vår supportserver](https://raidprotect.bot/discord) med en **skärmbild av problemet**.

## Användare kommer in på servern utan att göra captchan {#captcha}

Orsaken ligger oftast i **din servers konfiguration**:

- **Är captchan aktiverad?** Det är en valfri funktion. Aktivera den i <SettingsPath to={['Ankomster', 'Captcha']} /> och följ [sidan om captchan](../features/captcha.md#config).
- **Hur utlöses den?** Med ”**Automatisk**” gäller captchan bara under en raid eller vid en hög [DISCON](../features/discon.md)-nivå: resten av tiden kommer nyanlända in direkt. Välj ”**Alltid**” så att varje nyanländ klarar captchan.
- **Ger en annan bot en roll vid ankomsten?** Rollen kan öppna dina kanaler före captchan. Ersätt den med [RaidProtects automatiska roller](../features/onboarding.md#autorole), som ges när captchan är klarad.
- **Kringgår en roll eller en kanal den?** Captchaskärmen pekar ut de kanaler som verifieringsrollen fortfarande kan se och de roller som ger tillgång till servern utan att captchan klaras, med en knapp för att åtgärda det.

Syns verifieringskanalen inte för nya medlemmar? Följ guiden [Discord Onboarding och captcha](./onboarding.md).

## Kommandot /snipe hittar inga meddelanden {#snipe}

[Kommandot `/snipe`](../features/moderation.mdx#snipe) läser de meddelanden som RaidProtect håller i minnet i 30 minuter (24 timmar med [Premium](/premium)). Utan aktiv antispam eller aktiva anmälningar sparas inget som standard.

Aktivera ”**Cachelagring av meddelanden**” i <SettingsPath to={['Verktyg', 'Cachelagring av meddelanden']} />. Bara meddelanden som raderas efter aktiveringen kan hittas igen.

## Användare kan fortfarande skriva när jag låser en kanal {#lock}

[Kommandot `/lock`](../features/channel-lock.md#lock) **verkar bara på rollen `@everyone`**. Om en annan roll uttryckligen har behörighet att skriva i kanalen kan dess medlemmar fortfarande skriva.

I kanalens behörigheter sätter du ”**Skicka meddelanden**” på snedstrecket (/) för den rollen, i stället för den gröna bocken:

![Skärmbild av inställningen för kanallåsning](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
