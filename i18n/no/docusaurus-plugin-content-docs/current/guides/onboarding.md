---
title: "Discord-onboarding og captcha: få dem til å fungere sammen"
sidebar_label: Onboarding og Captcha
description: "Er verifiseringskanalen usynlig for nye medlemmer? Sett opp Discords onboarding så de kan ta captchaen."
keywords: ["Discord-onboarding", "velkomstspørsmål", "standardkanaler", "velkomstskjerm"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

**Onboarding** i Discord bestemmer hvilke kanaler nye medlemmer ser. Hvis `#verifisering` ikke er med, finner de ikke [captchaen](../features/captcha.md) og blir sittende fast ved inngangen. I de fleste tilfeller retter RaidProtect opp problemet for deg: begynn med trinn 1.

Onboarding finner du under **Serverinnstillinger** > **Onboarding**. For velkomstmeldingen og autorollene til RaidProtect, se heller siden [Ankomster og velkomst](../features/onboarding.md).

## <BotIcon name="Settings" />Trinn 1: la RaidProtect rette opp {#auto-fix}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Ankomster**».
3. Klikk på «**Konfigurer**» ved siden av «**Captcha**».
4. Hvis en boks viser at verifiseringskanalen **ikke er synlig som standard**, klikk på:
   - «**Flytt til** _kategori_» for å plassere kanalen i en kategori som allerede er synlig for nye medlemmer,
   - eller «**Opprett en ny kategori**» for at vi skal opprette en «Velkommen»-kategori som legges til standardkanalene.

Kanalen beholder tillatelsene sine når den flyttes.

<Settings start="captcha" />

Samme skjerm viser også **lekkasjer** for rollen `@Ikke verifisert`: en rolle gitt av Onboarding som omgår verifiseringen, eller en kanal som fortsatt er synlig for medlemmer under verifisering. Knappen «**Rett opp**» stenger de berørte kanalene. Se [varslene på Captcha-skjermen](../features/captcha.md#alerts).

## <BotIcon name="Key" />Trinn 2: sjekk tillatelsene til kanalen {#permissions}

RaidProtect setter selv tillatelsene til kanalen `#verifisering` og rollen `@Ikke verifisert`. Hvis du har endret dem, sjekk dem:

1. Høyreklikk på kanalen `#verifisering` og klikk på «**Rediger kanal**».
2. Åpne fanen «**Tillatelser**» og sjekk at:
   - `@everyone` **ikke har** tillatelsen til å se kanalen,
   - `@Ikke verifisert` **har** tillatelsene **se kanalen** og **lese meldingshistorikk**,
   - `@Ikke verifisert` **ikke kan** sende meldinger. Det er normalt: verifiseringen skjer med knappen «**Verifiser**».

## <BotIcon name="ChannelText" />Trinn 3: sjekk standardkanalene {#default-category}

Hvis du heller vil rette det manuelt, uten trinn 1:

1. Gå til **Serverinnstillinger** > **Onboarding**.
2. I delen **Standardkanaler** sjekker du at kategorien som inneholder `#verifisering`, er krysset av.
3. Hvis den ikke er det, kryss den av eller flytt `#verifisering` til en kategori som er krysset av.
4. Lagre endringene.

![Skjermbilde av kontroll av velkomstkategorien](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## <BotIcon name="Refresh" />Trinn 4: kjør verifiseringen på nytt i RaidProtect {#refresh-config}

<SettingsPath to={['Ankomster', 'Captcha']} />

Hvis en boks fortsatt vises, klikk på «**Oppdater**». Når boksen forsvinner, fungerer captchaen som den skal.

## <BotIcon name="User" />Trinn 5: test med en annen konto {#test-account}

1. Bli med på serveren med en annen Discord-konto.
2. Sjekk at kanalen `#verifisering` er synlig ved ankomst.
3. Klikk på «**Verifiser**», og løs puslespillet.
4. Sjekk at kontoen nå har tilgang til de andre kanalene.

## <BotIcon name="Warning" />Vanlige problemer og løsninger {#common-issues}

| Problem | Løsning |
|---------|----------|
| Kanalen `#verifisering` forblir usynlig | Klikk på «**Flytt til** _kategori_» på Captcha-skjermen, eller legg kanalen i en **kategori som er krysset av** i Onboarding. |
| Rollen `@Ikke verifisert` kan ikke skrive | Det er normalt: medlemmet klikker på «**Verifiser**». |
| Et uverifisert medlem ser andre kanaler | Klikk på «**Rett opp**» i lekkasjeboksen på Captcha-skjermen, og fjern rollene som Onboarding gir ved ankomst. |
| Captchaen fungerer ikke etter en endring | Klikk på «**Oppdater**» på Captcha-skjermen. |

For andre captcha-problemer, se [feil og problemer](./malfunctions.md#captcha).
