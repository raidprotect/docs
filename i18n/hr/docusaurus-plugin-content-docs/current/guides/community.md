---
title: "Uključivanje zajednice na Discord poslužitelju"
sidebar_label: Uključivanje zajednice
description: "Uključite zajednicu na svom Discord poslužitelju u četiri koraka i otključajte zatvaranje privatnih poruka i blokiranje pozivnica RaidProtecta."
keywords: ["server zajednice", "uključiti zajednicu", "community", "community server"]
---

Zajednica je Discordov način rada koji na Vašem poslužitelju otključava dodatne sigurnosne postavke. Neke se RaidProtectove zaštite oslanjaju na nju. Ovaj vodič pokazuje kako je uključiti.

Zajednica je potrebna za:
- [Zatvaranje privatnih poruka](../features/dm-lock.mdx);
- [RaidMode](../features/raid-mode.md) i [Join lock](../features/join-lock.mdx), **samo** uz radnju tijekom raida „**Blokiraj pozivnice**” (zadana postavka).

[Captcha](../features/captcha.md) i ostale radnje RaidModea („**Izbaci pridošlice**”, „**Pošalji na captchu**”, „**Captcha zamrznuta tijekom raida**”) rade i bez zajednice.

## <BotIcon name="ServerOwner" />Prije početka {#requirement}

Morate biti administrator Discord poslužitelja.

## <BotIcon name="Succeed" />Uključivanje zajednice {#steps}

1. **Otvorite postavke poslužitelja.** Kliknite naziv poslužitelja gore lijevo, zatim „**Postavke poslužitelja**”.

2. **Otvorite karticu „Uključi zajednicu”** na bočnoj traci, zatim kliknite „**Započni**”. Ako se kartica zove „**Pregled zajednice**”, već je uključena: ne trebate ništa činiti.

   ![Snimka zaslona uključivanja Discord zajednice](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

3. **Slijedite Discordov čarobnjak**:
   - uključite provjeru e-pošte za sve članove;
   - uključite filtar eksplicitnog sadržaja;
   - odaberite kanal s pravilima i kanal s obavijestima;
   - prihvatite smjernice za zajednice poslužitelja.

4. **Kliknite „Završi postavljanje”.** Značka „Zajednica” tada se prikazuje na poslužitelju.

## <BotIcon name="Settings" />Uključivanje RaidProtectovih zaštita {#use}

Zajednica je aktivna? Sada podesite zaštite kojima je bila potrebna, pomoću [naredbe `/settings`](../setup.md#settings):

- **[Zatvaranje privatnih poruka](../features/dm-lock.mdx)**: <SettingsPath to={['Zaštita', 'Zatvaranje privatnih poruka']} />, gumb „**Izmijeni**”.
- **[Raid način](../features/raid-mode.md#config)**: <SettingsPath to={['Dolasci', 'Auto RaidMode']} />, gumb „**Podesi**”.

Ako Vas je okvir tražio da uključite zajednicu, kliknite „**Osvježi**”: nestat će nakon što se zajednica uključi.

## Često postavljana pitanja {#faq}

### Čini li uključivanje zajednice Discord poslužitelj javnim?

Ne. Discord to navodi na stranici za uključivanje: zajednica ne čini Vaš poslužitelj vidljivim u pretraživanju Otkrivanja poslužitelja.

### Može li se RaidProtect koristiti bez uključivanja zajednice?

Da. [Captcha](../features/captcha.md) radi i bez nje, a tako i [raid način](../features/raid-mode.md#action), ako odaberete drugu radnju od „**Blokiraj pozivnice**”. [Zatvaranje privatnih poruka](../features/dm-lock.mdx) pak uvijek traži zajednicu.
