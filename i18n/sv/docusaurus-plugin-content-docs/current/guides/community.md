---
title: "Aktivera Community på en Discord-server"
sidebar_label: Aktivera Community
description: "Aktivera Community på din Discord-server i fyra steg för att låsa upp RaidProtects stängda DM och blockering av inbjudningar."
keywords: ["community-server", "aktivera community", "gemenskapsserver", "community-funktioner"]
---

Community är ett läge i Discord som låser upp fler säkerhetsinställningar på din server. Vissa av RaidProtects skydd bygger på det. Den här guiden visar hur du aktiverar det.

Community behövs för:
- [Stängda DM](../features/dm-lock.mdx);
- [RaidMode](../features/raid-mode.md) och [Join lock](../features/join-lock.mdx), **bara** med åtgärden ”**Blockera inbjudningar**” under raiden (standardinställningen).

[Captchan](../features/captcha.md) och de andra åtgärderna i RaidMode (”**Kicka nyanlända**”, ”**Skicka till captcha**”, ”**Captcha fryst under raiden**”) fungerar utan Community.

## <BotIcon name="ServerOwner" />Innan du börjar {#requirement}

Du måste vara administratör för Discord-servern.

## <BotIcon name="Succeed" />Aktivera Community {#steps}

1. **Öppna din servers inställningar.** Klicka på serverns namn uppe till vänster och sedan på ”**Serverinställningar**”.

2. **Öppna fliken ”Aktivera Community”** i sidofältet och klicka sedan på ”**Kom igång**”. Om fliken heter ”**Community-översikt**” är det redan aktiverat: du behöver inte göra något.

   ![Skärmbild av aktiveringen av Discord Community](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

3. **Följ Discords guide**:
   - aktivera e-postverifiering för alla medlemmar;
   - aktivera filtret för explicit innehåll;
   - välj en regelkanal och en kanal för tillkännagivanden;
   - godkänn riktlinjerna för användning av Community-servrar.

4. **Klicka på ”Slutför inställningen”.** Märket ”Community” visas då på din server.

## <BotIcon name="Settings" />Aktivera RaidProtects skydd {#use}

Är Community aktivt? Ställ nu in de skydd som behövde det, med [kommandot `/settings`](../setup.md#settings):

- **[Stängda DM](../features/dm-lock.mdx)**: <SettingsPath to={['Skydd', 'Stängda DM']} />, knappen ”**Ändra**”.
- **[Raidläge](../features/raid-mode.md#config)**: <SettingsPath to={['Ankomster', 'Auto RaidMode']} />, knappen ”**Konfigurera**”.

Om en ruta bad dig aktivera Community klickar du på ”**Uppdatera**”: rutan försvinner när Community är aktiverat.

## Vanliga frågor {#faq}

### Gör Community Discord-servern publik?

Nej. Discord anger det på aktiveringssidan: Community gör inte din server synlig i sökningarna i Serverupptäckt.

### Kan man använda RaidProtect utan att aktivera Community?

Ja. [Captchan](../features/captcha.md) fungerar utan det, och [raidläget](../features/raid-mode.md#action) också, om du väljer en annan åtgärd än ”**Blockera inbjudningar**”. [Stängda DM](../features/dm-lock.mdx) kräver däremot alltid Community.
