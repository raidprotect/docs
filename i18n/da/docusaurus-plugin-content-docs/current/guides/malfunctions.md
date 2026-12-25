---
title: "RaidProtect virker ikke: hvad kan du gøre?"
sidebar_label: Fejl og problemer
description: "Kommandofejl, anti-spam der ikke reagerer, captcha der omgås: løsninger på de mest almindelige problemer med RaidProtect på Discord."
keywords: ["svarer ikke", "virker ikke", "virker ikke længere", "fejl", "offline", "problem", "manglende tilladelse"]
---

Viser RaidProtect en fejl, sanktionerer den ikke en spammer, eller lader den medlemmer komme ind uden captcha? Denne side samler de mest almindelige problemer på en Discord-server og viser, hvordan du løser dem.

Tjek først to ting, som hjælper i de fleste tilfælde nedenfor:
- RaidProtect har tilladelsen **Administrator**.
- Dens rolle står på samme niveau som administratorernes. Skærmen [»**Hierarki**«](../setup.md#hierarchy) i `/settings` viser de roller, der står over den.

Hvis dit problem ikke står på denne side, eller hvis løsningen ikke er nok, kan du [kontakte vores support](https://raidprotect.bot/discord).

## Botten viser en fejl, når jeg bruger en kommando {#commands}

Fejlmeddelelsen siger ofte, hvad der er galt, men den kan også være mere generel. Prøv i denne rækkefølge:

1. **Følg det, der står.** Hvis botten beder dig om at gøre noget, så gør det.
2. **Tjek kommandoens parametre.** Se i [kommandolisten](../commands.mdx), hvordan den skrives. Kantede parenteser (`[]`) skal ikke skrives.
3. **Tjek botens tilladelser:** tilladelsen **Administrator** og en rolle på samme niveau som administratorernes.
4. **Prøv kommandoen igen.** Problemet kan være midlertidigt.

Fortsætter fejlen? [Kontakt vores support](https://raidprotect.bot/discord).

## Botens logkanal blev ikke oprettet af sig selv {#logs}

RaidProtect giver dig besked om sine handlinger i en logkanal. Den opretter kanalen, første gang den kommer ind på din server. Hvis kanalen ikke findes:

1. **Giv botten tilladelsen Administrator.** Åbn din servers rolleindstillinger, og giv den til rollen RaidProtect.
2. **Start installationen igen** med [kommandoen `/setup`](../setup.md#install): logkanalen oprettes sammen med den.
3. **Vælg selv en kanal,** hvis intet andet hjælper: <SettingsPath to={['Værktøjer', 'RaidProtect-logs']} />, knappen »**Indstil**«.

På denne skærm vælger du en generel kanal og, hvis du vil, en kanal til moderation og en anden til captcha. Hvis de to sidste står tomme, bruger de den generelle kanal.

## En bruger spammede, men botten sanktionerede ikke vedkommende {#anti-spam}

Start med en simulering. På skærmen »**Beskeder**« i [anti-spam](../features/anti-spam.mdx) skal du klikke på »**Simulér**«. For et givet medlem, en given kanal og en given type spam fortæller RaidProtect dig, om anti-spam ville blive udløst, og ellers hvorfor (modul slået fra, kanal eller rolle ignoreret, medlem over botten osv.). [Kommandoen `/feedback`](../features/utilities.mdx#feedback) tilbyder også denne diagnose, når du melder en fejl i anti-spam.

Disse årsager er mulige:

- **Botten beder om, at spammen stopper, men sanktionerer ikke.** Den mangler sandsynligvis en tilladelse: den skal være Administrator og have en rolle på samme niveau som administratorernes. Skærmen [»**Hierarki**«](../setup.md#hierarchy) i `/settings` viser de roller, der står over den.
- **Kanalen er ignoreret.** Tjek de ignorerede kanaler i anti-spam-indstillingerne. En kanal, hvis navn indeholder »spam«, ignoreres også, så længe kontakten »**Ignorer «spam»-kanaler**« er [slået til](../features/anti-spam.mdx#ignore).
- **Spammeren er en del af staffen.** Medlemmer med Administrator, Administrer server eller Administrer beskeder ignoreres, så længe du ikke selv har ignoreret nogen roller eller medlemmer. Hvis du tester anti-spam på din egen server, er der derfor risiko for, at den ikke opdager dig.
- **Spammen er for kort.** Anti-spam reagerer på en mængde beskeder, ikke på én enkelt besked.
- **Sanktionen er slået fra.** Tjek sanktionen for den pågældende [udløser](../features/anti-spam.mdx#triggers).

Hvis en spam stadig ikke bliver opdaget, kan du [kontakte os på vores supportserver](https://raidprotect.bot/discord) med et **skærmbillede af problemet**.

## Brugerne får adgang til serveren uden at bestå captchaen {#captcha}

Årsagen ligger oftest i **din servers indstillinger:**

- **Er captcha slået til?** Det er en valgfri funktion. Slå den til i <SettingsPath to={['Ankomster', 'Captcha']} /> ved at følge [captcha-siden](../features/captcha.md#config).
- **Hvad udløser den?** Med »**Automatisk**« gælder captcha kun under et raid eller ved et højt [DISCON](../features/discon.md)-niveau: resten af tiden kommer nye medlemmer direkte ind. Vælg »**Altid**«, for at alle nye medlemmer skal igennem captcha.
- **Giver en anden bot en rolle ved ankomst?** Den rolle kan åbne dine kanaler før captcha. Erstat den med [RaidProtects automatiske roller](../features/onboarding.md#autorole), som gives, når captcha er bestået.
- **Omgår en rolle eller en kanal den?** Captcha-skærmen viser de kanaler, som verifikationsrollen stadig kan se, og de roller, der giver adgang til serveren uden at bestå den, med en knap til at rette det.

Vises verifikationskanalen ikke for nye medlemmer? Følg guiden [Discord-velkomst og captcha](./onboarding.md).

## Kommandoen /snipe finder ingen beskeder {#snipe}

[Kommandoen `/snipe`](../features/moderation.mdx#snipe) læser de beskeder, som RaidProtect gemmer i hukommelsen i 30 minutter (24 timer med [Premium](/premium)). Uden aktiv anti-spam eller aktive rapporter gemmes der som standard ingenting.

Slå »**Caching af beskeder**« til i <SettingsPath to={['Værktøjer', 'Caching af beskeder']} />. Kun beskeder, der slettes, efter at den er slået til, kan findes igen.

## Brugerne kan stadig skrive, når jeg låser en kanal {#lock}

[Kommandoen `/lock`](../features/channel-lock.md#lock) **virker kun på rollen `@everyone`**. Hvis en anden rolle udtrykkeligt har tilladelse til at skrive i kanalen, kan dens medlemmer stadig skrive.

I kanalens tilladelser skal du sætte »**Send beskeder**« tilbage på skråstregen (/) for den rolle i stedet for det grønne flueben:

![Skærmbillede af indstillingen til at låse en kanal](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
