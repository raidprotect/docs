---
title: "Uzamčení kanálu na Discordu: /lock a /unlock"
heading: "Uzamčení kanálu nebo kategorie"
sidebar_label: Uzamčení kanálů
description: "Uzamkněte kanál Discordu nebo celou kategorii příkazem /lock: nikdo v něm nenapíše na zvolenou dobu nebo do /unlock."
keywords: ["zákaz psaní", "zablokovat kanál", "zavřít kanál", "lock", "unlock", "uzamknout"]
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : zatím skryto */}

Hádka graduje, spam, oznámení, které má zůstat vidět? Příkazem `/lock` uzamknete kanál na Discordu: členové ho stále přečtou, ale nic do něj nenapíšou. Otevře se příkazem `/unlock` nebo sám po zvolené době.

<InBrief>

- <BotIcon name="Locking" />**K čemu to je:** zabránit členům psát do kanálu nebo kategorie, než se situace uklidní.
- <BotIcon name="Time" />**Ve výchozím stavu:** kanál zůstane uzamčený do `/unlock`, pokud nezadáte dobu.
- <BotIcon name="SupportsCommand" />**Příkazy:** `/lock` a `/unlock`

</InBrief>

## <BotIcon name="Locking" />Uzamknutí kanálu {#lock}

<Command name="/lock [#channel] [duration] [reason] [--silent]" />

RaidProtect odebere roli `@everyone` oprávnění posílat zprávy v kanálu i v jeho vláknech.

- **`[#channel]`**: zmínka nebo [ID](../guides/id.mdx) kanálu. Bez kanálu uzamkneme ten, ve kterém příkaz zadáte.
- **`[duration]`**: po uplynutí této doby se kanál [odemkne sám](#lock-duration).
- **`[reason]`**: proč je kanál uzamčený (*úklid chatu*, *důležité oznámení*…).
- **`--silent`**: v kanálu se nic neohlásí, potvrzení dostanete jen vy.

Příkaz funguje pro textové kanály, kanály oznámení, hlasové kanály, fóra, média, přednáškové kanály a kategorie, ne však pro vlákna. Stejný kanál lze uzamknout jen jednou za 10 minut.

:::warning
`/lock` působí jen na `@everyone`. Pokud role, kterou má každý, má v kanálu výslovné oprávnění psát, její členové budou moct dál diskutovat: toto oprávnění jí odeberte.

U rolí vašeho týmu je naopak toto oprávnění užitečné: tým smí psát i během `/lock`. [Audit](./audit.md) ho už nehlásí jako nadbytečné.
:::

### Dočasné uzamčení {#lock-duration}

Přidejte `[dobu]`, například `15m`, `1h` nebo `2d`, a RaidProtect **kanál odemkne automaticky**. Nemusíte na to myslet. Doba nesmí přesáhnout maximální dobu sankce.

### Uzamknout kategorii {#lock-category}

Zadejte místo kanálu kategorii: všechny její viditelné kanály (kromě vláken) se uzamknou najednou a `/unlock` na kategorii je odemkne společně.

Kanál, do kterého se už nedá psát (pravidla, oznámení), zůstane při uzamčení i odemčení beze změny. Když dočasné uzamčení kategorie vyprší, jediný řádek v logu uvede kategorii a počet odemčených kanálů.

## <BotIcon name="Key" />Odemknutí kanálu {#unlock}

<Command name="/unlock [#channel] [reason] [--silent]" />

RaidProtect vrátí roli `@everyone` oprávnění posílat zprávy tak, jak byla před uzamčením. Můžete uvést `[reason]` (*diskuse znovu otevřena*, *oznámení skončilo*…). S `--silent` se v kanálu nic neohlásí.

`/lock` a `/unlock` lze používat i [s prefixem](../guides/prefix.md). K úpravě oprávnění kanálu potřebuje RaidProtect „**Spravovat kanály**“ a „**Spravovat role**“.

## <BotIcon name="Settings" />Zámek v názvu kanálu {#config}

S touto volbou `/lock` přejmenuje kanál na `🔒-název-kanálu` a `/unlock` zámek odstraní. Členové vidí stav kanálu přímo v seznamu. Ve výchozím stavu je **vypnutá**.

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Nástroje**“.
3. Klikněte na „**Zapnout**“ (nebo „**Vypnout**“) vedle položky „**Uzamčení kanálu**“.

<Settings start="home:utilities" />

Přejmenování vyžaduje oprávnění „**Spravovat kanály**“.

## Časté otázky {#faq}

### Jak uzamknout kanál na Discordu?

Napište `/lock` do kanálu, který chcete zavřít, nebo `/lock #kanál` z jiného kanálu. Členové do něj nemohou psát, dokud nezadáte `/unlock`. Potřebujete oprávnění „**Spravovat zprávy**“.

### Jak uzamknout kanál na Discordu dočasně?

Přidejte k příkazu dobu, například `/lock #obecné 1h`. RaidProtect kanál na konci sám odemkne.

### Dá se uzamknout jiný kanál než ten, ve kterém jsem?

Ano, uveďte kanál jako první argument: `/lock #obecné 30m Probíhá raid`.

### Jak uzamknout více kanálů najednou?

Dejte je do jedné kategorie a uzamkněte kategorii příkazem `/lock`: všechny její viditelné kanály se uzamknou najednou. Chcete-li při útoku umlčet celý server, nastavte raději [DISCON](./discon.md) na úroveň 1.

### Proč někteří členové v uzamčeném kanálu stále píšou?

Uzamčení odebírá slovo jen roli `@everyone`. Role, která má v tomto kanálu výslovné oprávnění psát, si ho ponechá.

### Jak přidat zámek do názvu uzamčených kanálů?

V `/settings`, na záložce Nástroje, zapněte „Uzamčení kanálu“. Možnost je ve výchozím stavu vypnutá.
