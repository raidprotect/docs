---
title: Onboarding och captcha
description: "Ställ in Discords onboarding så att RaidProtects captcha fungerar: gör verifieringskanalen synlig för nya medlemmar."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Om kanalen `#verifiering` inte är synlig som standard för nya medlemmar kan de inte klara [captchan](../features/captcha.md) och blir fast. Den här guiden gäller **Discords Onboarding** (Serverinställningar > Onboarding). För RaidProtects välkomstmeddelande och automatiska roller, se sidan [Ankomster och välkomst](../features/onboarding.md).

I de flesta fall rättar RaidProtect till problemet åt dig: börja med steg 1.

## 1️⃣ Låt RaidProtect rätta till det {#auto-fix}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Ankomster**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Captcha**”.
4. Om en ruta visar att verifieringskanalen **inte är synlig som standard** klickar du på:
   - ”**Flytta till** _kategori_” för att placera kanalen i en kategori som redan är synlig för nya medlemmar,
   - eller ”**Skapa en ny kategori**” så att vi skapar en kategori ”Välkommen” som läggs till bland standardkanalerna.

Kanalens behörigheter bevaras när den flyttas.

<Settings start="captcha" />

:::tip
Samma skärm varnar för **läckor** i rollen `@Overifierad`: roller som Discords Onboarding ger och som kringgår verifieringen, kanaler som fortfarande är synliga för medlemmar som håller på att verifieras. Knappen ”**Åtgärda**” stänger de berörda kanalerna. Se [varningarna på captchaskärmen](../features/captcha.md#alerts).
:::

## 2️⃣ Kontrollera kanalens behörigheter {#permissions}

RaidProtect ställer själv in behörigheterna för kanalen `#verifiering` och rollen `@Overifierad`. Om du har ändrat dem bör du kontrollera dem:

1. Öppna inställningarna för kanalen `#verifiering` (högerklicka > **Redigera kanal**).
2. På fliken **Behörigheter**:
   - Kontrollera att `@everyone` **inte har** behörighet att visa kanalen.
   - Kontrollera att rollen `@Overifierad` **har** behörighet att **visa kanalen** och **läsa meddelandehistoriken**.
   - `@Overifierad` **får inte** kunna skicka meddelanden: verifieringen sker med knappen ”**Verifiera**”.

## 3️⃣ Kontrollera välkomstkategorin {#default-category}

Om du hellre rättar till det för hand:

1. Gå till **Serverinställningar** > **Onboarding**.
2. I avsnittet **Standardkanaler** kontrollerar du att kategorin som innehåller `#verifiering` är markerad som synlig för nya medlemmar.
3. Flytta vid behov `#verifiering` till en markerad kategori.
4. Spara ändringarna.

![Skärmbild av kontrollen av välkomstkategorin](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## 4️⃣ Uppdatera konfigurationen i RaidProtect {#refresh-config}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Ankomster**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Captcha**”.
4. Om en ruta fortfarande visas klickar du på ”**Uppdatera**” för att köra kontrollen igen. När rutan försvinner fungerar captchan som den ska.

## 5️⃣ Testa med ett testkonto {#test-account}

För att bekräfta att allt är rätt konfigurerat:

1. Gå med i servern med ett annat Discord-konto.
2. Kontrollera att kanalen `#verifiering` syns när du kommer in.
3. Klicka på ”**Verifiera**” och lös sedan pusslet.
4. När kontot är verifierat bör det ha åtkomst till de andra kanalerna.

## 🛠️ Vanliga problem och lösningar {#common-issues}

| Problem | Lösning |
|---------|----------|
| 🔴 Kanalen `#verifiering` förblir osynlig | Klicka på ”**Flytta till** _kategori_” på captchaskärmen, eller lägg kanalen i en **markerad kategori** i Discords Onboarding. |
| 🚫 Rollen `@Overifierad` kan inte skriva | Normalt: medlemmen klickar på ”**Verifiera**”. |
| 🔓 En overifierad medlem ser andra kanaler | Klicka på ”**Åtgärda**” i läckrutan på captchaskärmen och ta bort de roller som Discords Onboarding ger vid ankomsten. |
| ❌ Captchan fungerar inte efter en ändring | Klicka på ”**Uppdatera**” på captchaskärmen (fliken ”**Ankomster**” i `/settings`). |

---

✅ Genom att följa de här stegen blir ditt verifieringssystem helt i drift för att välkomna medlemmar tryggt och effektivt blockera botar eller raider.
