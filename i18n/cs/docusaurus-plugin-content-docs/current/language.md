---
title: "Změna jazyka RaidProtectu na Discordu"
sidebar_label: Jazyk
description: "Změňte jazyk RaidProtectu na svém Discord serveru: 30 jazyků včetně češtiny, nebo ať se řídí jazykem vašeho serveru."
keywords: ["překlad", "angličtina", "čeština", "změnit jazyk"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect mluví všemi jazyky Discordu. Vyberete jazyk, který členové uvidí ve veřejných zprávách bota, nebo ho necháte řídit se jazykem serveru.

- **Veřejné zprávy** (logy, captcha, nahlášení…): zobrazují se v jazyce zvoleném pro server.
- **Soukromé nebo dočasné zprávy**: zobrazují se v jazyce toho, kdo bota používá, a každý si ho může [zvolit sám](#me).

## <BotIcon name="Settings" />Změna jazyka bota {#change}

1. Použijte [příkaz `/settings`](./setup.md#settings).
2. Na kartě „**Obecné**“ klikněte na „**Upravit**“ vedle položky „**Jazyk**“.
3. Vyberte požadovaný jazyk a potvrďte. Jazyky s latinkou jsou v prvním seznamu, ostatní ve druhém, „**Další jazyky**“.

<SettingsModal name="lang" />

Změna se projeví okamžitě a zapíše se do logů serveru.

### Řídit se jazykem serveru {#follow}

První možnost, „**Řídit se jazykem serveru**“, převezme hlavní jazyk nastavený v nastavení Komunity na Discordu. Je to výchozí nastavení.

## <BotIcon name="User" />Volba jazyka vašich odpovědí {#me}

<Command name="/me" />

Ve výchozím nastavení vám RaidProtect odpovídá v jazyce vaší aplikace Discord. Chcete-li ho změnit, použijte `/me` a vyberte jazyk ze seznamu. Platí pro vaše odpovědi na všech serverech a pro ostatní členy nic nemění.

Chcete-li se vrátit k původnímu nastavení, vyberte „**Podle jazyka Discordu**“.

## <BotIcon name="Language" />Dostupné jazyky {#supported}

| Seznam | Jazyky |
|---|---|
| **Latinka** | francouzština, angličtina, španělština, němčina, brazilská portugalština, italština, turečtina, vietnamština, indonéština, čeština, dánština, chorvatština, litevština, maďarština, nizozemština, norština, polština, rumunština, finština, švédština |
| „**Další jazyky**“ | japonština, zjednodušená čínština, tradiční čínština, korejština, ruština, ukrajinština, bulharština, řečtina, hindština, thajština |

Člen, který používá britskou angličtinu nebo latinskoamerickou španělštinu, dostane angličtinu nebo španělštinu.

Chybí vám nějaký jazyk? [Navrhněte ho nebo hlasujte](https://suggestions.raidprotect.bot) pro ty, které už někdo navrhl.

## Časté otázky {#faq}

### Jak nastavit RaidProtect v češtině?

V `/settings` na záložce „**Obecné**“ klikněte na „**Upravit**“ vedle položky „**Jazyk**“ a vyberte češtinu. Jazyk můžete zvolit i při instalaci příkazem `/setup`.

### Proč mi bot odpovídá jiným jazykem, než jaký má server?

Soukromé nebo dočasné odpovědi se zobrazují v jazyce toho, kdo bota používá, ne v jazyce serveru. Jazyk nastavený v `/settings` se řídí jen veřejné zprávy. Svůj jazyk zvolíte pomocí [`/me`](#me).
