---
title: Nyelv
description: "Állítsd a RaidProtect nyelvét a közösségedhez: a bot a Discord összes nyelvén beszél, vagy követi a Discord-szervered nyelvét."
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
- **Indonéz**
- **Cseh**
- **Dán**
- **Horvát**
- **Litván**
- **Magyar**
- **Holland**
- **Norvég**
- **Lengyel**
- **Román**
- **Finn**
- **Svéd**
- **Japán**
- **Egyszerűsített kínai**
- **Hagyományos kínai**
- **Koreai**
- **Orosz**
- **Ukrán**
- **Bolgár**
- **Görög**
- **Hindi**
- **Thai**

Ez a Discord összes nyelve: aki brit angolt vagy latin-amerikai spanyolt használ, angol, illetve spanyol nyelvű üzeneteket kap.

## ⚙️ A bot nyelvének módosítása {#change}

1. Add ki a [`/settings` parancsot](./setup.md#settings).
2. Az „**Általános**” lapon kattints a „**Nyelv**” melletti „**Szerkesztés**” gombra.
3. Válaszd ki a kívánt nyelvet, majd erősítsd meg. A latin betűs nyelvek az első listában vannak, a többi (japán, kínai, koreai, orosz, ukrán, bolgár, görög, hindi, thai) a másodikban, az „**Egyéb nyelvek**” alatt.

<SettingsModal name="lang" />

A módosítás azonnal érvénybe lép, és megjelenik a szerver naplóiban.

### A szerver nyelvének követése {#follow}

Az első lehetőség, „**A szerver nyelvének követése**”, a Discord Közösség beállításaiban megadott fő nyelvet használja. Ez az alapértelmezett beállítás.

:::info
A RaidProtect nyelvi támogatása folyamatosan bővül! [Javasold](https://suggestions.raidprotect.bot) a botra kívánt nyelveket, vagy [szavazz](https://suggestions.raidprotect.bot) a már javasolt nyelvekre, hogy felkerüljenek.
:::
