---
title: "Discord-onboarding og captcha: få dem til at virke sammen"
sidebar_label: Onboarding og captcha
description: "Er verificeringskanalen usynlig for nye medlemmer? Indstil Discords onboarding, så de kan bestå captchaen."
keywords: ["Discord-onboarding", "velkomstspørgsmål", "standardkanaler", "velkomstskærm"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Discords **onboarding** bestemmer, hvilke kanaler nye medlemmer ser. Hvis `#verificering` ikke er en af dem, finder de ikke [captchaen](../features/captcha.md) og sidder fast ved indgangen. I de fleste tilfælde retter RaidProtect problemet for dig: start med trin 1.

Onboarding findes under **Serverindstillinger** > **Onboarding**. For RaidProtects velkomstbesked og automatiske roller, se i stedet siden [Ankomster og velkomst](../features/onboarding.md).

## <BotIcon name="Settings" />Trin 1: lad RaidProtect rette det {#auto-fix}

1. Brug [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Ankomster**«.
3. Klik på »**Indstil**« ud for »**Captcha**«.
4. Hvis en boks fortæller, at verificeringskanalen **ikke er synlig som standard**, skal du klikke på:
   - »**Flyt til** _kategori_«, for at placere kanalen i en kategori, som nye medlemmer allerede kan se.
   - eller »**Opret en ny kategori**«, så vi opretter en kategori »Velkommen«, der føjes til standardkanalerne.

Kanalen beholder sine tilladelser, når den flyttes.

<Settings start="captcha" />

Den samme skærm viser **lækager** fra rollen `@Ikke verificeret`: en rolle, som onboarding giver, og som omgår verificeringen, eller en kanal, som medlemmer under verificering stadig kan se. Knappen »**Ret**« lukker de berørte kanaler. Se [advarslerne på captcha-skærmen](../features/captcha.md#alerts).

## <BotIcon name="Key" />Trin 2: tjek kanalens tilladelser {#permissions}

RaidProtect sætter selv tilladelserne for kanalen `#verificering` og rollen `@Ikke verificeret`. Hvis du har ændret dem, så tjek dem:

1. Højreklik på kanalen `#verificering`, og klik på **Rediger kanal**.
2. Åbn fanen **Tilladelser**, og tjek, at:
   - `@everyone` **ikke har** tilladelse til at se kanalen.
   - `@Ikke verificeret` **har** tilladelserne **se kanalen** og **læse beskedhistorik**.
   - `@Ikke verificeret` **ikke kan** sende beskeder. Det er normalt: verificeringen sker med knappen »**Verificér**«.

## <BotIcon name="ChannelText" />Trin 3: tjek standardkanalerne {#default-category}

Hvis du hellere vil rette det i hånden uden trin 1:

1. Åbn **Serverindstillinger** > **Onboarding**.
2. I afsnittet **Standardkanaler** skal du tjekke, at den kategori, der indeholder `#verificering`, er markeret.
3. Hvis den ikke er det, så markér den, eller flyt `#verificering` til en markeret kategori.
4. Gem ændringerne.

![Skærmbillede af kontrol af velkomstkategorien](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## <BotIcon name="Refresh" />Trin 4: genstart verificeringen i RaidProtect {#refresh-config}

<SettingsPath to={['Ankomster', 'Captcha']} />

Hvis en boks stadig vises, skal du klikke på »**Opdatér**«. Når boksen forsvinder, virker captchaen korrekt.

## <BotIcon name="User" />Trin 5: test med en anden konto {#test-account}

1. Tilslut dig serveren med en anden Discord-konto.
2. Tjek, at kanalen `#verificering` er synlig ved ankomsten.
3. Klik på »**Verificér**«, og løs derefter puslespillet.
4. Tjek, at kontoen nu har adgang til de andre kanaler.

## <BotIcon name="Warning" />Hyppige problemer og løsninger {#common-issues}

| Problem | Løsning |
|---------|----------|
| Kanalen `#verificering` forbliver usynlig | Klik på »**Flyt til** _kategori_« på captcha-skærmen, eller læg kanalen i en **markeret kategori** i onboarding. |
| Rollen `@Ikke verificeret` kan ikke skrive | Det er normalt: medlemmet klikker på »**Verificér**«. |
| Et ikke-verificeret medlem ser andre kanaler | Klik på »**Ret**« i lækageboksen på captcha-skærmen, og fjern de roller, som onboarding giver ved ankomsten. |
| Captchaen virker ikke efter en ændring | Klik på »**Opdatér**« på captcha-skærmen. |

Ved andre captcha-problemer kan du se [fejl og problemer](./malfunctions.md#captcha).
