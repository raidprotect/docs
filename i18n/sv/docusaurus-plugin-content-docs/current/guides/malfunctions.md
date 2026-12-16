---
title: Problem och fel
description: "Har du problem med RaidProtect? Här hittar du lösningarna på de vanligaste felen så att din bot fungerar som den ska igen."
---

Har du problem med RaidProtect? Lösningen finns förmodligen här.

Ibland fungerar inte allt som det ska. Här är de **vanligaste problemen** du kan stöta på, och hur du löser dem. 🤗 

Om den här sidan inte svarar på ett problem du har, [**tveka inte att kontakta vår support**](https://raidprotect.bot/discord), som gärna hjälper dig!

## Boten visar ett fel när jag kör ett kommando {#commands}

Om kommandot inte lyckas **kan RaidProtect visa ett fel** i stället för det förväntade resultatet. I de flesta fall står det en ledtråd i meddelandet, men det kan också vara ett mer allmänt meddelande. Så här löser du problemet i de flesta fall. 🧐 

- **Gör det som står.** Vissa fel förklarar problemet tydligt. Om boten ber dig göra något, gör det.

- **Kontrollera kommandots parametrar.** Kommandot kan helt enkelt vara felskrivet, så titta i hjälpen för att se hur det används. Kom ihåg att hakparenteserna ([]) inte ska skrivas med.

- **Kontrollera botens behörigheter.** Den ska ha behörigheten **Administratör** och ligga på samma nivå som administratörerna i rollordningen.

- **Försök med kommandot igen.** Ibland löser sig problemet utan att man vet varför.

Om du fortfarande får ett fel trots de här tipsen, [kontakta vår support](https://raidprotect.bot/discord) så att vi kan hjälpa dig. 🤝 

## Botens loggkanal skapades inte av sig själv {#logs}

För att varna dig om de åtgärder den vidtar behöver RaidProtect en loggkanal. Kanalen skapas automatiskt när boten går med första gången, men ibland skapas ingen kanal. Så här åtgärdar du det. ⚙️ 

- **Se till att boten verkligen är Administratör.** För att boten ska fungera som den ska måste den ha behörigheten Administratör. Om den inte har det går du till rollinställningarna och ger rollen RaidProtect den behörigheten. Sedan återstår bara att initiera boten för hand så att allt fungerar (se strax nedan)!

- **Kontrollera att boten är korrekt initierad.** Det sker normalt automatiskt, men du kan tvinga fram initieringen med [kommandot `/setup`](../setup.md#install). Loggkanalen bör då skapas automatiskt.

- **Ange en kanal för hand.** Om inget fungerar, ingen panik: du kan välja loggkanalen själv! Kör [kommandot `/settings`](../setup.md#settings), öppna fliken ”**Verktyg**” och klicka sedan på ”**Konfigurera**” bredvid ”**RaidProtect-loggar**”. Där kan du välja en allmän kanal och, om du vill, en kanal för moderering och en för captchan: om de lämnas tomma faller de två tillbaka på den allmänna kanalen.

## En användare spammade, men boten sanktionerade inte {#anti-spam}

[Antispam](../features/anti-spam.mdx) är en av RaidProtects viktigaste funktioner, och det kan vara besvärligt om den inte fungerar. Men var lugn: oftast är det inget allvarligt. 😇 

- **Om antispam ber om att spammet ska upphöra** men inte sanktionerar beror det förmodligen på bristande behörigheter. Kom ihåg att boten ska ha behörigheten Administratör och ligga på samma nivå som administratörerna i rollordningen. Skärmen [”**Hierarki**”](../setup.md#hierarchy) i `/settings` listar de roller som ligger över den.

- **Kontrollera antispams konfiguration.** Det är löjligt enkelt, men en del glömmer att de har ignorerat en kanal. En kanal vars namn innehåller ”spam” ignoreras dessutom alltid.

- **Kör en simulering.** På skärmen ”**Meddelanden**” i antispam talar knappen ”**Simulera**” om, för en given medlem, kanal och typ av spam, om antispam skulle utlösas och annars varför (modulen avstängd, kanal eller roll ignorerad, medlem över boten …). [Kommandot `/feedback`](../features/utilities.mdx#feedback) erbjuder också den här diagnosen när du anmäler en bugg i antispam.

- **Kontrollera spammarens behörigheter.** Medlemmar i personalen (Administratör, Hantera server, Hantera meddelanden) ignoreras så länge du inte själv har ignorerat någon roll eller medlem. Om du testar antispam på din egen server kanske den därför inte upptäcker dig.

- **Är spammet tillräckligt långt?** Antispam reagerar på en mängd meddelanden, inte på ett enstaka meddelande. Var inte för otålig, och kontrollera att sanktionen för den aktuella [utlösaren](../features/anti-spam.mdx#triggers) inte är avstängd.

Om ett spam trots det fortfarande inte upptäcks, [kontakta oss på vår supportserver](https://raidprotect.bot/discord) och bifoga en **skärmbild av problemet**.

## Användare kommer in på servern utan att göra captchan {#captcha}

Det här problemet är ganska vanligt, men beror på **hur din server är konfigurerad**. Så här åtgärdar du det. 🏥 

- **Har du en automatisk roll?** Om du har ställt in en bot (annan än RaidProtect) som ger en roll åt nyanlända på din server kan det störa captchan. Ersätt den med [RaidProtects automatiska roller](../features/onboarding.md#autorole), som ges när captchan är klarad.

- **Har du aktiverat captchan?** Det är en valfri funktion: aktivera den under fliken ”**Ankomster**” i [`/settings`](../setup.md#settings). Läs [sidan om captchan](../features/captcha.md#config) för att veta mer.

- **Hur utlöses den?** Med ”**Automatisk**” gäller captchan bara under en raid eller vid en hög [DISCON](../features/discon.md)-nivå: resten av tiden kommer de nyanlända in direkt. Välj ”**Alltid**” så att varje nyanländ gör captchan.

- **Kringgår en roll eller en kanal den?** Captchans skärm pekar ut de kanaler som verifieringsrollen fortfarande kan se och de roller som ger tillgång till servern utan att göra captchan, med en knapp för att åtgärda det.

## Kommandot /snipe hittar inga meddelanden {#snipe}

[Kommandot `/snipe`](../features/moderation.mdx#snipe) läser de meddelanden som RaidProtect håller i minnet, i 30 minuter (24 timmar med [Premium](/sv/premium)). Utan aktiv antispam eller aktiva anmälningar är den här cachningen avstängd som standard: aktivera ”**Cachelagring av meddelanden**” under fliken ”**Verktyg**” i [`/settings`](../setup.md#settings). Bara meddelanden som raderats efter att den aktiverats kan hittas.

## Användare kan fortfarande skriva när jag låser en kanal {#lock}

Låskommandot verkar magiskt, men det har också sina svagheter. Som [det står i den här dokumentationen](../features/channel-lock.md#lock) **verkar kommandot bara på rollen @everyone**. Det betyder att om en roll uttryckligen har behörighet att skriva i kanalen du vill låsa, kan den ändå göra det. En bild säger mer än tusen ord, så här ser det ut i praktiken. 🔍 

![Skärmbild av inställningen för kanallåsning](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
