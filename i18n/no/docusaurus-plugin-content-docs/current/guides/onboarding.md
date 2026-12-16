---
title: Onboarding og Captcha
description: "Sett opp Discords onboarding slik at RaidProtects captcha fungerer: gjør verifiseringskanalen synlig for nye medlemmer."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Hvis kanalen `#verifisering` ikke er synlig som standard for nye medlemmer, kan de ikke gjennomføre [captchaen](../features/captcha.md) og blir sittende fast. Denne guiden gjelder **Discords Onboarding** (Serverinnstillinger > Onboarding). For RaidProtects velkomstmelding og autoroller, se siden [Ankomster og velkomst](../features/onboarding.md).

I de fleste tilfeller retter RaidProtect opp problemet for deg: begynn med steg 1.

## 1️⃣ La RaidProtect rette opp {#auto-fix}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Ankomster**».
3. Klikk på «**Konfigurer**» ved siden av «**Captcha**».
4. Hvis en boks viser at verifiseringskanalen **ikke er synlig som standard**, klikk på:
   - «**Flytt til** _kategori_» for å plassere kanalen i en kategori som allerede er synlig for nye medlemmer,
   - eller «**Opprett en ny kategori**» for at vi skal opprette en kategori «Velkommen» som legges til standardkanalene.

Tillatelsene til kanalen beholdes når den flyttes.

<Settings start="captcha" />

:::tip
Samme skjerm viser også **lekkasjer** for rollen `@Ikke verifisert`: roller gitt av Discords Onboarding som omgår verifiseringen, og kanaler som fortsatt er synlige for medlemmer under verifisering. Knappen «**Rett opp**» stenger de berørte kanalene. Se [varslene på Captcha-skjermen](../features/captcha.md#alerts).
:::

## 2️⃣ Sjekk tillatelsene til kanalen {#permissions}

RaidProtect setter selv tillatelsene til kanalen `#verifisering` og rollen `@Ikke verifisert`. Hvis du har endret dem, sjekk dem:

1. Åpne innstillingene for kanalen `#verifisering` (høyreklikk > **Rediger kanal**).
2. I fanen **Tillatelser**:
   - Sørg for at `@everyone` **ikke har** tillatelsen til å se kanalen.
   - Sjekk at rollen `@Ikke verifisert` **har** tillatelsen til å **se kanalen** og **lese meldingshistorikken**.
   - `@Ikke verifisert` **skal ikke** kunne sende meldinger: verifiseringen skjer med knappen «**Verifiser**».

## 3️⃣ Sjekk velkomstkategorien {#default-category}

Hvis du heller vil rette det manuelt:

1. Gå til **Serverinnstillinger** > **Onboarding**.
2. I delen **Standardkanaler** sjekker du at kategorien som inneholder `#verifisering`, er krysset av som synlig for nye medlemmer.
3. Om nødvendig flytter du `#verifisering` til en kategori som er krysset av.
4. Lagre endringene.

![Skjermbilde av kontroll av velkomstkategorien](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## 4️⃣ Oppdater oppsettet i RaidProtect {#refresh-config}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Ankomster**».
3. Klikk på «**Konfigurer**» ved siden av «**Captcha**».
4. Hvis en boks fortsatt vises, klikk på «**Oppdater**» for å kjøre kontrollen på nytt. Når boksen forsvinner, fungerer captchaen som den skal.

## 5️⃣ Test med en testkonto {#test-account}

For å bekrefte at alt er riktig satt opp:

1. Bli med på serveren med en annen Discord-konto.
2. Sjekk at kanalen `#verifisering` er synlig ved ankomst.
3. Klikk på «**Verifiser**» og løs puslespillet.
4. Når kontoen er verifisert, bør den ha tilgang til de andre kanalene.

## 🛠️ Vanlige problemer og løsninger {#common-issues}

| Problem | Løsning |
|---------|----------|
| 🔴 Kanalen `#verifisering` forblir usynlig | Klikk på «**Flytt til** _kategori_» på Captcha-skjermen, eller legg kanalen i en **kategori som er krysset av** i Discords Onboarding. |
| 🚫 Rollen `@Ikke verifisert` kan ikke skrive | Normalt: medlemmet klikker på «**Verifiser**». |
| 🔓 Et uverifisert medlem ser andre kanaler | Klikk på «**Rett opp**» i lekkasjeboksen på Captcha-skjermen, og fjern rollene som Discords Onboarding gir ved ankomst. |
| ❌ Captchaen fungerer ikke etter en endring | Klikk på «**Oppdater**» på Captcha-skjermen (fanen «**Ankomster**» i `/settings`). |

---

✅ Når du følger disse stegene, er verifiseringssystemet ditt fullt operativt for å ta imot medlemmer trygt og effektivt stoppe boter eller raid.
