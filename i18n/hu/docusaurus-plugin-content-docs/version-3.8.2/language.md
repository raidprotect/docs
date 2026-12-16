---
title: Nyelv
description: "Állítsd a RaidProtect nyelvét a közösségedhez: a bot 11 nyelven beszél, a franciától a japánig, vagy követi a Discord-szervered nyelvét."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

A RaidProtect-tel kiválaszthatod, milyen nyelven kommunikáljon a bot, hogy a lehető legjobban illeszkedjen a Discord-közösségedhez.

**Nyilvános üzenetek:** a beállított nyelv a RaidProtect által a szervereden küldött nyilvános üzenetekre vonatkozik (naplók, captcha, jelentések stb.).

**Ideiglenes üzenetek:** a privát vagy átmeneti üzenetek annak a felhasználónak a nyelvén jelennek meg, aki a bottal interakcióba lép.

## 🌐 A támogatott nyelvek listája {#supported}

- **Francia**
- **Angol**
- **Spanyol**
- **Német**
- **Brazil portugál**
- **Olasz**
- **Török**
- **Vietnami**
- **Japán**
- **Egyszerűsített kínai**
- **Hagyományos kínai**

Csak a teljesen lefordított nyelvek érhetők el. A más nyelven Discordot használó tagoknak szóló ideiglenes válaszok angolul jelennek meg.

## ⚙️ A bot nyelvének módosítása {#change}

1. Add ki a [`/settings` parancsot](./setup.md#settings).
2. Az „**Általános**” lapon kattints a „**Nyelv**” melletti „**Szerkesztés**” gombra.
3. Válaszd ki a kívánt nyelvet a listából, majd erősítsd meg.

<SettingsModal name="lang" />

A módosítás azonnal érvénybe lép, és megjelenik a szerver naplóiban.

### A szerver nyelvének követése {#follow}

Az első lehetőség, „**A szerver nyelvének követése**”, a Discord Közösség beállításaiban megadott fő nyelvet használja. Ez az alapértelmezett beállítás. Ha ez a nyelv nem szerepel a támogatott nyelvek között, a RaidProtect angolul beszél.

:::info
A RaidProtect nyelvi támogatása folyamatosan bővül! [Javasold](https://suggestions.raidprotect.bot) a botra kívánt nyelveket, vagy [szavazz](https://suggestions.raidprotect.bot) a már javasolt nyelvekre, hogy felkerüljenek.
:::
