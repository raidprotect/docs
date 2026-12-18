---
title: A Közösség bekapcsolása
description: "Kapcsold be a Discord Közösség módot a szervereden, hogy elérhetővé váljanak a RaidProtect által igényelt biztonsági beállítások: Privát üzenetek zárolása, RaidMode és egyebek."
---

A Közösség bekapcsolása a Discord több fejlett biztonsági beállítását teszi elérhetővé, amelyekre a RaidProtect egyes funkcióinak szükségük van:
- a [Privát üzenetek zárolása](../features/dm-lock.mdx) (**DM Lock**);
- a [RaidMode](../features/raid-mode.md) és a [Join lock](../features/join-lock.mdx), **csak** a „**Meghívók blokkolása**” raid alatti művelettel (ez az alapértelmezett beállítás).

A [captcha](../features/captcha.md) és a RaidMode többi művelete („**Az érkezők kirúgása**”, „**Küldés a captchára**”, „**Captcha felfüggesztve a raid alatt**”) a Közösség nélkül is működik.

## 🚦 Előfeltételek {#requirement}

- A Discord-szerver adminisztrátorának kell lenned.

## 🚩 A közösségi funkciók bekapcsolása {#steps}

1. **Nyisd meg a szervered beállításait**
   - Kattints a szerver nevére a bal felső sarokban > „Szerverbeállítások”.

2. **Lépj a „Közösség” szakaszhoz**
   - Az oldalsávban nyisd meg a **Közösség engedélyezése** lapot, majd kattints a **Kezdés** gombra.

:::note
Ha a Közösség már be van kapcsolva a szervereden, a szakasz neve **Közösség áttekintése** lesz.
:::

3. **Kövesd a bekapcsolási varázslót**
   - Kapcsold be az e-mailes ellenőrzést minden tag számára.
   - Kapcsold be az explicit tartalmak szűrőjét.
   - Állíts be egy szabálycsatornát és egy hírcsatornát.
   - Fogadd el a közösségi szerverek használati irányelveit.

4. **Fejezd be a beállítást**
   - Kattints a „Beállítás befejezése” gombra. A „Közösség” jelvény megjelenik a szervereden, amint a bekapcsolás befejeződött.

![Képernyőkép a Discord Közösség bekapcsolásáról](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

## 💡 A DM Lock és a RaidMode modulok használata a bekapcsolás után {#use}

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. A [Privát üzenetek zárolásához](../features/dm-lock.mdx) nyisd meg a „**Védelem**” lapot, és kattints a „**Szerkesztés**” gombra a „**Privát üzenetek zárolása**” mellett.
3. A [RaidMode](../features/raid-mode.md#config) használatához nyisd meg az „**Érkezések**” lapot, és kattints a „**Beállítás**” gombra az „**Auto RaidMode**” mellett.

Ha egy keret kérte a Közösség bekapcsolását, kattints a „**Frissítés**” gombra: a keret eltűnik, amint a Közösség be van kapcsolva.
