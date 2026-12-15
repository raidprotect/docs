---
title: Jazyk
description: "Změňte jazyk RaidProtectu podle své komunity: bot mluví 11 jazyky, od francouzštiny po japonštinu, nebo se řídí jazykem vašeho serveru na Discordu."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect vám umožňuje zvolit jazyk, kterým bot mluví, aby co nejlépe vyhovoval vaší komunitě na Discordu.

**Veřejné zprávy:** nastavený jazyk se použije u veřejných zpráv, které RaidProtect posílá na vašem serveru (logy, captcha, nahlášení atd.).

**Efemérní zprávy:** soukromé nebo dočasné zprávy se nadále zobrazují v jazyce uživatele, který s botem komunikuje.

## 🌐 Seznam podporovaných jazyků {#supported}

- **Francouzština**
- **Angličtina**
- **Španělština**
- **Němčina**
- **Brazilská portugalština**
- **Italština**
- **Turečtina**
- **Vietnamština**
- **Japonština**
- **Zjednodušená čínština**
- **Tradiční čínština**

Nabízejí se pouze jazyky přeložené celé. Efemérní odpovědi členovi, který používá Discord v jiném jazyce, se zobrazují v angličtině.

## ⚙️ Změna jazyka bota {#change}

1. Použijte [příkaz `/settings`](./setup.md#settings).
2. Na kartě „**Obecné**“ klikněte na „**Upravit**“ vedle položky „**Jazyk**“.
3. Vyberte ze seznamu požadovaný jazyk a potvrďte.

<SettingsModal name="lang" />

Změna se projeví okamžitě a zapíše se do logů serveru.

### Řídit se jazykem serveru {#follow}

První možnost, „**Řídit se jazykem serveru**“, převezme hlavní jazyk nastavený v nastavení Komunity na Discordu. Je to výchozí nastavení. Pokud tento jazyk není mezi podporovanými, RaidProtect mluví anglicky.

:::info
Jazyková podpora RaidProtectu se neustále rozvíjí! [Navrhněte](https://suggestions.raidprotect.bot) jazyky, které byste na botovi rádi viděli, nebo [hlasujte](https://suggestions.raidprotect.bot) pro navržené jazyky, aby byly přidány.
:::
