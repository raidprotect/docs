---
title: "A Közösség bekapcsolása Discord-szerveren"
sidebar_label: A Közösség bekapcsolása
description: "Kapcsold be a Közösség módot a Discord-szervereden négy lépésben, hogy működjön a RaidProtect privátüzenet-zárolása és meghívóblokkolása."
keywords: ["közösségi szerver", "közösség bekapcsolása", "community", "community szerver"]
---

A Közösség a Discord egy módja, amely további biztonsági beállításokat tesz elérhetővé a szervereden. A RaidProtect egyes védelmei erre épülnek. Ez az útmutató megmutatja, hogyan kapcsold be.

A Közösség szükséges ezekhez:
- a [Privát üzenetek zárolása](../features/dm-lock.mdx);
- a [RaidMode](../features/raid-mode.md) és a [Join lock](../features/join-lock.mdx), **csak** a „**Meghívók blokkolása**” raid alatti művelettel (ez az alapértelmezett beállítás).

A [captcha](../features/captcha.md) és a RaidMode többi művelete („**Az érkezők kirúgása**”, „**Küldés a captchára**”, „**Captcha felfüggesztve a raid alatt**”) a Közösség nélkül is működik.

## <BotIcon name="ServerOwner" />Mielőtt elkezdenéd {#requirement}

A Discord-szerveren adminisztrátornak kell lenned.

## <BotIcon name="Succeed" />A Közösség bekapcsolása {#steps}

1. **Nyisd meg a szervered beállításait.** Kattints a szerver nevére a bal felső sarokban, majd a „**Szerverbeállítások**” elemre.

2. **Nyisd meg a „Közösség engedélyezése” lapot** az oldalsávban, majd kattints a „**Kezdés**” gombra. Ha a lap neve „**Közösség áttekintése**”, akkor már be van kapcsolva: nincs dolgod.

   ![Képernyőkép a Discord Közösség bekapcsolásáról](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

3. **Kövesd a Discord varázslóját**:
   - kapcsold be az e-mailes ellenőrzést minden tag számára;
   - kapcsold be az explicit tartalmak szűrőjét;
   - válassz egy szabálycsatornát és egy hírcsatornát;
   - fogadd el a közösségi szerverek használati irányelveit.

4. **Kattints a „Beállítás befejezése” gombra.** A „Közösség” jelvény ezután megjelenik a szervereden.

## <BotIcon name="Settings" />A RaidProtect védelmeinek bekapcsolása {#use}

Aktív a Közösség? Állítsd be most azokat a védelmeket, amelyeknek szükségük volt rá, a [`/settings` paranccsal](../setup.md#settings):

- **[Privát üzenetek zárolása](../features/dm-lock.mdx)**: <SettingsPath to={['Védelem', 'Privát üzenetek zárolása']} />, „**Szerkesztés**” gomb.
- **[Raid mód](../features/raid-mode.md#config)**: <SettingsPath to={['Érkezések', 'Auto RaidMode']} />, „**Beállítás**” gomb.

Ha egy keret kérte a Közösség bekapcsolását, kattints a „**Frissítés**” gombra: a keret eltűnik, amint a Közösség be van kapcsolva.

## Gyakori kérdések {#faq}

### A Közösség bekapcsolása nyilvánossá teszi a Discord-szervert?

Nem. A Discord ezt az aktiválási oldalon is jelzi: a Közösség nem teszi láthatóvá a szerveredet a Szerverfelfedező keresésében.

### Használható a RaidProtect a Közösség bekapcsolása nélkül?

Igen. A [captcha](../features/captcha.md) nélküle is működik, a [raid mód](../features/raid-mode.md#action) is, ha a „**Meghívók blokkolása**” helyett másik műveletet választasz. A [Privát üzenetek zárolása](../features/dm-lock.mdx) viszont mindig igényli a Közösséget.
