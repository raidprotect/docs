---
title: "Discord bot nyelvének megváltoztatása a RaidProtecten"
sidebar_label: Nyelv
description: "Változtasd meg a RaidProtect nyelvét a Discord szervereden: 30 nyelv közül választhatsz, vagy követheti a szerver nyelvét automatikusan."
keywords: ["fordítás", "angol", "magyar", "nyelvváltás"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

A RaidProtect a Discord összes nyelvén beszél. Te választod ki, milyen nyelven látják a tagjaid a nyilvános üzeneteit, vagy hagyhatod, hogy a szerver nyelvét kövesse.

- **Nyilvános üzenetek** (naplók, captcha, jelentések…): a szerverhez beállított nyelven jelennek meg.
- **Privát vagy ideiglenes üzenetek**: a bot használójának a nyelvén jelennek meg, amelyet [ő maga választhat](#me).

## <BotIcon name="Settings" />A bot nyelvének megváltoztatása {#change}

1. Add ki a [`/settings` parancsot](./setup.md#settings).
2. Az „**Általános**” lapon kattints a „**Nyelv**” melletti „**Szerkesztés**” gombra.
3. Válaszd ki a kívánt nyelvet, majd hagyd jóvá. A latin ábécés nyelvek az első listában vannak, a többi a másodikban, a „**További nyelvek**” alatt.

<SettingsModal name="lang" />

A módosítás azonnal érvénybe lép, és megjelenik a szerver naplóiban.

### A szerver nyelvének követése {#follow}

Az első lehetőség, „**A szerver nyelvének követése**”, a Discord Közösség beállításaiban megadott fő nyelvet használja. Ez az alapértelmezett beállítás.

## <BotIcon name="User" />A válaszaid nyelvének kiválasztása {#me}

<Command name="/me" />

Alapértelmezés szerint a RaidProtect a Discord-alkalmazásod nyelvén válaszol neked. Ennek megváltoztatásához használd a `/me` parancsot, és válassz egy nyelvet a listából. Ez minden szerveren érvényes a neked adott válaszokra, a többi tagnál semmi sem változik.

Az alapbeállításhoz való visszatéréshez válaszd a „**A Discord nyelvének követése**” lehetőséget.

## <BotIcon name="Language" />Elérhető nyelvek {#supported}

| Lista | Nyelvek |
|---|---|
| **Latin ábécé** | Francia, angol, spanyol, német, brazil portugál, olasz, török, vietnami, indonéz, cseh, dán, horvát, litván, magyar, holland, norvég, lengyel, román, finn, svéd |
| „**További nyelvek**” | Japán, egyszerűsített kínai, hagyományos kínai, koreai, orosz, ukrán, bolgár, görög, hindi, thai |

Aki brit angolt vagy latin-amerikai spanyolt használ, az angol, illetve spanyol nyelvet kapja.

Hiányzik egy nyelv? [Javasold, vagy szavazz](https://suggestions.raidprotect.bot) a már javasoltakra.

## Gyakori kérdések {#faq}

### Hogyan állítsam magyarra a RaidProtectet?

A `/settings` parancs „**Általános**” lapján kattints a „**Nyelv**” melletti „**Szerkesztés**” gombra, majd válaszd a magyart. A nyelvet a telepítés közben is kiválaszthatod a `/setup` paranccsal.

### Miért válaszol a bot más nyelven, mint a szerver nyelve?

A privát vagy ideiglenes válaszok a bot használójának a nyelvén jelennek meg, nem a szerveréén. Csak a nyilvános üzenetek követik a `/settings` parancsban választott nyelvet. A saját nyelvedet a [`/me`](#me) paranccsal választhatod ki.
