---
title: Uzamčení kanálů
description: "Příkaz /lock v RaidProtectu v okamžiku uzamkne kanál a zabrání odesílání zpráv, dočasně nebo do odemčení."
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : zatím skryto */}

Občas je potřeba kanál dočasně uzamknout, aby do něj uživatelé nemohli posílat zprávy. S příkazem pro uzamčení je to hračka!

## 🔒 Uzamknout kanál {#lock}

Použijte příkaz: ```/lock [#channel] [duration] [reason] [--silent]```

Tento příkaz odebere roli **@everyone** v daném kanálu oprávnění posílat zprávy a posílat zprávy ve vláknech, takže tam nemůže psát žádný uživatel.

- Nahraďte `[#channel]` zmínkou nebo [ID](../guides/id.mdx) kanálu, který chcete uzamknout. Bez kanálu uzamkneme ten, ve kterém příkaz zadáváte. Přijímají se textové kanály, kanály oznámení, hlasové kanály, fóra, mediální kanály, pódia a kategorie. Vlákna ne.
- Nahraďte `[reason]` důvodem, proč je kanál uzamčený (např. *úklid chatu*, *důležité oznámení* apod.).
- Přidejte `--silent`, pokud se v kanálu nemá nic oznamovat: potvrzení dostanete jen vy.

:::info
Jeden kanál lze uzamknout jen jednou za 10 minut.
:::

### Uzamknout kategorii {#lock-category}

Uzamčení kategorie uzamkne najednou i všechny její viditelné kanály (kromě vláken) a `/unlock` na kategorii je odemkne společně. Kanál, který je už uzavřený pro psaní (pravidla, oznámení), zůstane tak, jak je, při uzamčení i odemčení. Když dočasné uzamčení kategorie vyprší, jediný řádek logu uvede kategorii a počet odemčených kanálů.

### Dočasné uzamčení {#lock-duration}

Parametr `[duration]` umožňuje **kanál po uvedené době automaticky odemknout** (např. `15m`, `1h`, `2d`). Hodí se pro rychlé zklidnění, aniž byste museli myslet na ruční odemčení kanálu. Doba je omezena na maximální délku sankce.

## 🔓 Odemknout kanál {#unlock}

Použijte příkaz: ```/unlock [#channel] [reason] [--silent]```

Tento příkaz vrátí roli **@everyone** oprávnění posílat zprávy do stavu před uzamčením, takže tam uživatelé mohou opět psát. Nahraďte `[reason]` důvodem, proč je kanál odemčený (např. *diskuze znovu otevřena*, *oznámení skončilo* apod.). S `--silent` se v kanálu nic neoznamuje.

:::warning
Aby uzamčení fungovalo správně, žádná role otevřená všem nesmí mít v tomto kanálu výslovné oprávnění psát. Jinak budou moci členové s těmito rolemi dál chatovat. Výjimky nastavené pro role vašeho týmu naopak prospívají: nechávají týmu slovo během `/lock` a [audit](./audit.md) je už nehlásí jako nadbytečné.
:::
:::info
Příkazy `lock` a `unlock` lze [použít s prefixem](../guides/prefix.md). Vyžadují oprávnění „**Spravovat zprávy**“. RaidProtect potřebuje k úpravě oprávnění kanálu oprávnění „**Spravovat kanály**“ a „**Spravovat role**“.
:::

## ✏️ Nastavení zámku {#config}

Můžete zvolit, zda se uzamčené kanály přejmenují se zámkem: `/lock` pak přejmenuje kanál na `🔒-nazev-kanalu` a `/unlock` předponu odebere. Stav kanálu tak vidíte přímo v seznamu kanálů. Tato možnost je ve výchozím stavu **vypnutá**.

Zapnutí nebo vypnutí zámku:
1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Nástroje**“.
3. Klikněte na „**Zapnout**“ (nebo „**Vypnout**“) vedle položky „**Uzamčení kanálu**“. Tlačítko funguje jako přepínač, stačí jedno kliknutí.

<Settings start="home:utilities" />

:::info
Přejmenování vyžaduje oprávnění „**Spravovat kanály**“.
:::

## Časté otázky {#faq}

### Lze uzamknout jiný kanál než ten, ve kterém se nacházím?

Ano, uveďte kanál jako první argument: `/lock #obecné 30m Probíhá raid`.

### Proč mohou někteří členové v uzamčeném kanálu stále psát?

Uzamčení odebírá slovo jen roli @everyone. Role, která má v tomto kanálu výslovné oprávnění psát, si ho ponechá.

### Jak přidat zámek do názvu uzamčených kanálů?

V `/settings`, na záložce Nástroje, zapněte „Uzamčení kanálu“. Možnost je ve výchozím stavu vypnutá.
