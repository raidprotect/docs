---
title: Uključivanje zajednice
description: "Uključite zajednicu na svom Discord poslužitelju kako biste otključali sigurnosne postavke koje RaidProtect treba: zatvaranje privatnih poruka, RaidMode i više."
---

Uključivanje zajednice čini dostupnima nekoliko naprednih Discordovih sigurnosnih postavki, koje su potrebne nekim RaidProtectovim značajkama:
- [Zatvaranje privatnih poruka](../features/dm-lock.mdx) (**DM Lock**);
- [RaidMode](../features/raid-mode.md) i [Join lock](../features/join-lock.mdx), **samo** uz radnju tijekom raida „**Blokiraj pozivnice**” (zadana postavka).

[Captcha](../features/captcha.md) i ostale radnje RaidModea („**Izbaci pridošlice**”, „**Pošalji na captchu**”, „**Captcha zamrznuta tijekom raida**”) rade i bez zajednice.

## 🚦 Preduvjeti {#requirement}

- Biti administrator Discord poslužitelja.

## 🚩 Uključivanje funkcija zajednice {#steps}

1. **Otvorite postavke svog poslužitelja**
   - Kliknite naziv poslužitelja gore lijevo > „Postavke poslužitelja”.

2. **Otvorite odjeljak „Zajednica”**
   - U bočnoj traci otvorite karticu **Omogući zajednicu**, zatim kliknite **Započni**.

:::note
Ako je zajednica na Vašem poslužitelju već uključena, odjeljak će se zvati **Pregled zajednice**.
:::

3. **Slijedite čarobnjak za uključivanje**
   - Uključite provjeru e-pošte za sve članove.
   - Uključite filtar eksplicitnog sadržaja.
   - Postavite kanal za pravila i kanal za obavijesti.
   - Prihvatite smjernice za korištenje poslužitelja zajednice.

4. **Dovršite postavljanje**
   - Kliknite „Završi postavljanje”. Značka „Zajednica” prikazat će se na Vašem poslužitelju kad se uključivanje dovrši.

![Snimka zaslona uključivanja Discord zajednice](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

## 💡 Korištenje modula DM Lock i RaidMode nakon uključivanja {#use}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Za [zatvaranje privatnih poruka](../features/dm-lock.mdx) otvorite karticu „**Zaštita**” i kliknite „**Uredi**” pokraj „**Zatvaranje privatnih poruka**”.
3. Za [RaidMode](../features/raid-mode.md#config) otvorite karticu „**Dolasci**” i kliknite „**Postavi**” pokraj „**Auto RaidMode**”.

Ako Vas je okvir tražio da uključite zajednicu, kliknite „**Osvježi**”: nestat će nakon što se zajednica uključi.
