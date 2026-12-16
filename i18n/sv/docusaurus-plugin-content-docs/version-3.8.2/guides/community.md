---
title: Aktivera Community
description: "Aktivera Discord-communityn på din server för att låsa upp de säkerhetsinställningar som RaidProtect behöver: Stängda DM, RaidMode med mera."
---

När du aktiverar Community blir flera avancerade säkerhetsinställningar i Discord tillgängliga, och vissa av RaidProtects funktioner behöver dem:
- [Stängda DM](../features/dm-lock.mdx) (**DM Lock**).
- [RaidMode](../features/raid-mode.md) och [Join lock](../features/join-lock.mdx), **bara** med åtgärden ”**Blockera inbjudningar**” under raiden (standardinställningen).

[Captchan](../features/captcha.md) och de andra åtgärderna i RaidMode (”**Kicka nyanlända**”, ”**Skicka till captcha**”, ”**Captcha fryst under raiden**”) fungerar utan Community.

## 🚦 Krav {#requirement}

- Vara administratör för Discord-servern.

## 🚩 Aktivera Community-funktionerna {#steps}

1. **Öppna din servers inställningar**
   - Klicka på serverns namn uppe till vänster > ”Serverinställningar”.

2. **Gå till avsnittet ”Community”**
   - Gå till fliken **Aktivera Community** i sidofältet och klicka sedan på **Kom igång**.

:::note
Om Community redan är aktiverat på din server heter avsnittet **Community-översikt**.
:::

3. **Följ aktiveringsguiden**
   - Aktivera e-postverifiering för alla medlemmar.
   - Aktivera filtret för explicit innehåll.
   - Ställ in en regelkanal och en kanal för tillkännagivanden.
   - Godkänn riktlinjerna för användning av Community-servrar.

4. **Slutför inställningen**
   - Klicka på ”Slutför inställningen”. Märket ”Community” visas på din server när aktiveringen är klar.

![Skärmbild av aktiveringen av Discord Community](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

## 💡 Använda modulerna Stängda DM och RaidMode efter aktiveringen {#use}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. För [Stängda DM](../features/dm-lock.mdx) öppnar du fliken ”**Skydd**” och klickar på ”**Redigera**” bredvid ”**Stängda DM**”.
3. För [RaidMode](../features/raid-mode.md#config) öppnar du fliken ”**Ankomster**” och klickar på ”**Konfigurera**” bredvid ”**Auto RaidMode**”.

Om en ruta bad dig aktivera Community klickar du på ”**Uppdatera**”: rutan försvinner när Community är aktiverat.
