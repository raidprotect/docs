---
title: Fejl og problemer
description: "Har du problemer med RaidProtect? Her finder du løsningerne på de mest almindelige fejl, så din bot kommer på fode igen."
---

Har du problemer med RaidProtect? Løsningen findes sikkert her.

Nogle gange fungerer tingene ikke helt som forventet. Her er de **mest almindelige problemer**, du kan støde på, og hvordan du løser dem. 🤗 

Hvis denne side ikke svarer på et problem, du oplever, [**så tøv ikke med at kontakte vores support**](https://raidprotect.bot/discord), som med glæde hjælper dig!

## Botten viser en fejl, når jeg bruger en kommando {#commands}

Hvis kommandoen ikke bliver udført, **kan RaidProtect vise en fejl** i stedet for det forventede resultat. I de fleste tilfælde står der en anvisning i beskeden, men det kan også være en mere generel besked. Sådan løser du problemet i de fleste tilfælde. 🧐 

- **Gør det, der står.** Nogle fejl forklarer tydeligt problemet. Hvis botten beder dig om at gøre noget, så gør det.

- **Kontrollér kommandoens parametre.** Det kan simpelthen være, at kommandoen er skrevet forkert, så se i hjælpen, hvordan den bruges. Husk, at de kantede parenteser ([]) ikke skal med.

- **Kontrollér botens tilladelser.** Den skal have tilladelsen **Administrator** og stå på samme niveau som administratorerne i rollernes rækkefølge.

- **Prøv kommandoen igen.** Nogle gange løser problemet sig, uden at man ved hvorfor.

Hvis du stadig får en fejl, selv om du har fulgt disse råd, så [kontakt vores support](https://raidprotect.bot/discord), så vi kan hjælpe dig. 🤝 

## Botens logkanal blev ikke oprettet af sig selv {#logs}

For at give dig besked om de handlinger, den udfører, har RaidProtect brug for en logkanal. Kanalen oprettes automatisk, når botten kommer til serveren for første gang, men nogle gange bliver der ikke oprettet nogen kanal. Sådan afhjælper du det. ⚙️ 

- **Sørg for, at botten er Administrator.** For at botten fungerer ordentligt, skal den have tilladelsen Administrator. Hvis det ikke er gjort, så gå til rolleindstillingerne og giv RaidProtect-rollen denne tilladelse. Så skal du bare initialisere botten manuelt, for at alt virker (se lige nedenfor)!

- **Kontrollér, at botten er korrekt initialiseret.** Det sker normalt automatisk, men du kan fremtvinge initialiseringen med [kommandoen `/setup`](../setup.md#install). Logkanalen bør blive oprettet automatisk.

- **Vælg en kanal manuelt.** Hvis intet virker, så rolig, du kan selv vælge logkanalen! Kør [kommandoen `/settings`](../setup.md#settings), åbn fanen »**Værktøjer**«, og klik på »**Indstil**« ved siden af »**RaidProtect-logs**«. Her kan du vælge en generel kanal og, hvis du vil, en kanal dedikeret til moderering og en anden til captchaen: hvis de to lades tomme, bruges den generelle kanal.

## En bruger spammede, men botten sanktionerede ikke vedkommende {#anti-spam}

[Anti-spam](../features/anti-spam.mdx) er en af RaidProtects vigtigste funktioner, og det kan være irriterende, hvis den ikke virker. Men rolig, det meste af tiden er det ikke noget alvorligt. 😇 

- **Hvis anti-spam beder om, at spammen stopper**, men ikke sanktionerer, skyldes det sandsynligvis manglende tilladelser. Husk, at botten skal have tilladelsen Administrator og stå på samme niveau som administratorerne i rollernes rækkefølge. Skærmen [»**Hierarki**«](../setup.md#hierarchy) i `/settings` viser de roller, der er placeret over den.

- **Kontrollér anti-spams indstillinger.** Det er dumt nok, men nogle glemmer, at de har ignoreret en kanal. En kanal, hvis navn indeholder »spam«, ignoreres også altid.

- **Kør en simulering.** På skærmen »**Beskeder**« i anti-spam fortæller knappen »**Simulér**« dig for et givent medlem, en given kanal og en given type spam, om anti-spam ville udløses, og hvis ikke, hvorfor (modulet er slukket, kanalen eller rollen er ignoreret, medlemmet står over botten…). [Kommandoen `/feedback`](../features/utilities.mdx#feedback) tilbyder også denne diagnose, når du anmelder en fejl i anti-spam.

- **Kontrollér spammerens tilladelser.** Staff-medlemmer (Administrator, Administrer server, Administrer beskeder) ignoreres, så længe du ikke selv har ignoreret nogen roller eller medlemmer. Hvis du tester anti-spam på din egen server, er der derfor risiko for, at den ikke opdager dig.

- **Er spammen lang nok?** Anti-spam reagerer på et antal beskeder, ikke på en enkelt besked. Vær ikke for hurtig, og kontrollér, at sanktionen for den pågældende [udløser](../features/anti-spam.mdx#triggers) ikke er deaktiveret.

Hvis en spam trods alt stadig ikke opdages, så [kontakt os på vores supportserver](https://raidprotect.bot/discord), og vedhæft et **skærmbillede af problemet**.

## Brugerne får adgang til serveren uden at bestå captchaen {#captcha}

Dette problem er ret almindeligt, men afhænger af **din servers indstillinger**. Lad os se, hvordan du afhjælper det. 🏥 

- **Har du en automatisk rolle?** Hvis du har indstillet en bot (andre end RaidProtect) til at give nye ankomne en rolle på din server, kan det forstyrre captchaen. Erstat den med [RaidProtects automatiske roller](../features/onboarding.md#autorole), som gives, når captchaen er bestået.

- **Har du aktiveret captchaen?** Det er en valgfri funktion: aktivér den under fanen »**Ankomster**« i [`/settings`](../setup.md#settings). Se [siden om captchaen](../features/captcha.md#config) for at få mere at vide.

- **Hvordan udløses den?** Med »**Automatisk**« gælder captchaen kun under et raid eller et højt [DISCON](../features/discon.md)-niveau: resten af tiden kommer de nyankomne direkte ind. Vælg »**Altid**«, så hver nyankommen skal tage captchaen.

- **Er der en rolle eller en kanal, der omgår den?** Captchaens skærm viser de kanaler, som verificeringsrollen stadig kan se, og de roller, der giver adgang til serveren uden at tage den, med en knap til at rette det.

## Kommandoen /snipe finder ingen beskeder {#snipe}

[Kommandoen `/snipe`](../features/moderation.mdx#snipe) læser de beskeder, som RaidProtect har i hukommelsen i 30 minutter (24 timer med [Premium](/da/premium)). Uden aktiv anti-spam eller aktive anmeldelser er denne caching slået fra som standard: aktivér »**Caching af beskeder**« under fanen »**Værktøjer**« i [`/settings`](../setup.md#settings). Kun beskeder, der er slettet, efter den blev aktiveret, kan findes.

## Brugerne kan stadig skrive, når jeg låser en kanal {#lock}

Låsekommandoen virker magisk, men den har også sine svagheder. Som [nævnt i denne dokumentation](../features/channel-lock.md#lock) **virker kommandoen kun på rollen @everyone**. Det betyder, at hvis en rolle i den kanal, du vil låse, udtrykkeligt har tilladelse til at skrive, kan den stadig gøre det. Et billede siger mere end tusind ord, så her er, hvordan det ser ud i praksis. 🔍 

![Skærmbillede af indstillingen til at låse en kanal](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
