---
title: "Discord Onboarding och captcha: få dem att fungera ihop"
sidebar_label: Onboarding och captcha
description: "Syns inte verifieringskanalen för dina nya medlemmar? Ställ in Discords Onboarding så att de kan klara captchan."
keywords: ["Discord onboarding", "välkomstfrågor", "standardkanaler", "välkomstskärm"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Discords **Onboarding** avgör vilka kanaler dina nya medlemmar ser. Om `#verifiering` inte ingår hittar de inte [captchan](../features/captcha.md) och blir fast vid ingången. I de flesta fall åtgärdar RaidProtect problemet åt dig: börja med steg 1.

Onboarding finns under **Serverinställningar** > **Onboarding**. För RaidProtects välkomstmeddelande och automatiska roller, se i stället sidan [Ankomster och välkomst](../features/onboarding.md).

## <BotIcon name="Settings" />Steg 1: låt RaidProtect åtgärda det {#auto-fix}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Ankomster**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Captcha**”.
4. Om en ruta visar att verifieringskanalen **inte är synlig som standard** klickar du på:
   - ”**Flytta till** _kategori_” för att lägga kanalen i en kategori som nya medlemmar redan ser.
   - eller ”**Skapa en ny kategori**” så att vi skapar en kategori ”Välkommen” som läggs till bland standardkanalerna.

Kanalen behåller sina behörigheter när den flyttas.

<Settings start="captcha" />

Samma skärm varnar för **läckor** i rollen `@Overifierad`: en roll som Onboarding ger och som kringgår verifieringen, eller en kanal som fortfarande är synlig för medlemmar under verifiering. Knappen ”**Åtgärda**” stänger de berörda kanalerna. Se [varningarna på captchaskärmen](../features/captcha.md#alerts).

## <BotIcon name="Key" />Steg 2: kontrollera kanalens behörigheter {#permissions}

RaidProtect ställer själv in behörigheterna för kanalen `#verifiering` och rollen `@Overifierad`. Om du har ändrat dem bör du kontrollera dem:

1. Högerklicka på kanalen `#verifiering` och klicka på ”**Ändra kanalen**”.
2. Öppna fliken ”**Behörigheter**” och kontrollera att:
   - `@everyone` **inte har** behörighet att se kanalen.
   - `@Overifierad` **har** behörigheterna **visa kanalen** och **läsa meddelandehistoriken**.
   - `@Overifierad` **inte kan** skicka meddelanden. Det är normalt: verifieringen sker med knappen ”**Verifiera**”.

## <BotIcon name="ChannelText" />Steg 3: kontrollera standardkanalerna {#default-category}

Om du hellre åtgärdar det för hand, utan steg 1:

1. Öppna **Serverinställningar** > **Onboarding**.
2. I avsnittet **Standardkanaler** kontrollerar du att kategorin som innehåller `#verifiering` är markerad.
3. Om den inte är det markerar du den eller flyttar `#verifiering` till en markerad kategori.
4. Spara ändringarna.

![Skärmbild av kontrollen av välkomstkategorin](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## <BotIcon name="Refresh" />Steg 4: kör om kontrollen i RaidProtect {#refresh-config}

<SettingsPath to={['Ankomster', 'Captcha']} />

Om en ruta fortfarande visas klickar du på ”**Uppdatera**”. När rutan har försvunnit fungerar captchan som den ska.

## <BotIcon name="User" />Steg 5: testa med ett annat konto {#test-account}

1. Gå med i servern med ett annat Discord-konto.
2. Kontrollera att kanalen `#verifiering` syns när kontot kommer in.
3. Klicka på ”**Verifiera**” och lös pusslet.
4. Kontrollera att kontot nu har tillgång till de andra kanalerna.

## <BotIcon name="Warning" />Vanliga problem och lösningar {#common-issues}

| Problem | Lösning |
|---------|----------|
| Kanalen `#verifiering` förblir osynlig | Klicka på ”**Flytta till** _kategori_” på captchaskärmen, eller lägg kanalen i en **markerad kategori** i Onboarding. |
| Rollen `@Overifierad` kan inte skriva | Det är normalt: medlemmen klickar på ”**Verifiera**”. |
| En overifierad medlem ser andra kanaler | Klicka på ”**Åtgärda**” i läckrutan på captchaskärmen och ta bort de roller som Onboarding ger vid ankomsten. |
| Captchan fungerar inte efter en ändring | Klicka på ”**Uppdatera**” på captchaskärmen. |

För andra captchaproblem, se [problem och fel](./malfunctions.md#captcha).
