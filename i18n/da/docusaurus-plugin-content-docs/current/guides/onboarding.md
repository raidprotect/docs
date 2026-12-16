---
title: Onboarding og captcha
description: "Indstil Discords onboarding, så RaidProtects captcha fungerer: gør verificeringskanalen synlig for nye medlemmer."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Hvis kanalen `#verificering` ikke er synlig som standard for nye medlemmer, kan de ikke komme igennem [captchaen](../features/captcha.md) og sidder fast. Denne guide handler om **Discords onboarding** (Serverindstillinger > Onboarding). For RaidProtects velkomstbesked og automatiske roller, se siden [Ankomster og velkomst](../features/onboarding.md).

I de fleste tilfælde retter RaidProtect problemet for dig: start med trin 1.

## 1️⃣ Lad RaidProtect rette det {#auto-fix}

1. Brug [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Ankomster**«.
3. Klik på »**Indstil**« ud for »**Captcha**«.
4. Hvis en boks fortæller, at verificeringskanalen **ikke er synlig som standard**, skal du klikke på:
   - »**Flyt til** _kategori_« for at placere kanalen i en kategori, som nye medlemmer allerede kan se,
   - eller »**Opret en ny kategori**«, så vi opretter en kategori »Velkomst«, som føjes til standardkanalerne.

Kanalens tilladelser bevares ved flytningen.

<Settings start="captcha" />

:::tip
Den samme skærm advarer også om **lækager** fra rollen `@Ikke verificeret`: roller, som Discords onboarding giver, og som omgår verificeringen, og kanaler, der stadig er synlige for medlemmer under verificering. Knappen »**Ret**« lukker de berørte kanaler. Se [advarslerne på captchaens skærm](../features/captcha.md#alerts).
:::

## 2️⃣ Tjek kanalens tilladelser {#permissions}

RaidProtect sætter selv tilladelserne for kanalen `#verificering` og rollen `@Ikke verificeret`. Hvis du har ændret dem, så tjek dem:

1. Åbn indstillingerne for kanalen `#verificering` (højreklik > **Rediger kanal**).
2. I fanen **Tilladelser**:
   - Sørg for, at `@everyone` **ikke** har tilladelse til at se kanalen.
   - Tjek, at rollen `@Ikke verificeret` **har** tilladelse til at **se kanalen** og **læse beskedhistorik**.
   - `@Ikke verificeret` **må ikke** kunne sende beskeder: verificeringen sker med knappen »**Verificér**«.

## 3️⃣ Tjek velkomstkategorien {#default-category}

Hvis du foretrækker at rette det manuelt:

1. Gå til **Serverindstillinger** > **Onboarding**.
2. I afsnittet **Standardkanaler** skal du tjekke, at den kategori, der indeholder `#verificering`, er markeret som synlig for nye medlemmer.
3. Flyt om nødvendigt `#verificering` til en markeret kategori.
4. Gem ændringerne.

![Skærmbillede af kontrol af velkomstkategorien](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## 4️⃣ Opdatér opsætningen i RaidProtect {#refresh-config}

1. Brug [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Ankomster**«.
3. Klik på »**Indstil**« ud for »**Captcha**«.
4. Hvis en boks stadig vises, skal du klikke på »**Opdatér**« for at starte kontrollen igen. Når boksen forsvinder, fungerer captchaen korrekt.

## 5️⃣ Test med en testkonto {#test-account}

For at bekræfte, at alt er sat rigtigt op:

1. Tilslut dig serveren med en anden Discord-konto.
2. Tjek, at kanalen `#verificering` er synlig ved ankomsten.
3. Klik på »**Verificér**«, og løs derefter puslespillet.
4. Når kontoen er verificeret, bør den have adgang til de andre kanaler.

## 🛠️ Almindelige problemer og løsninger {#common-issues}

| Problem | Løsning |
|---------|----------|
| 🔴 Kanalen `#verificering` forbliver usynlig | Klik på »**Flyt til** _kategori_« på captchaens skærm, eller læg kanalen i en **markeret kategori** i Discords onboarding. |
| 🚫 Rollen `@Ikke verificeret` kan ikke skrive | Det er normalt: medlemmet klikker på »**Verificér**«. |
| 🔓 Et ikke-verificeret medlem kan se andre kanaler | Klik på »**Ret**« i lækageboksen på captchaens skærm, og fjern de roller, som Discords onboarding giver ved ankomsten. |
| ❌ Captchaen fungerer ikke efter en ændring | Klik på »**Opdatér**« på captchaens skærm (fanen »**Ankomster**« i `/settings`). |

---

✅ Hvis du følger disse trin, bliver dit verificeringssystem fuldt funktionelt, så du kan byde medlemmerne trygt velkommen og effektivt blokere bots og raids.
