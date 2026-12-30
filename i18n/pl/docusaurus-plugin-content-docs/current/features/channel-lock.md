---
title: "Zablokuj kanał Discord: /lock i /unlock"
heading: "Zablokuj kanał lub kategorię"
sidebar_label: Blokada kanałów
description: "Zablokuj kanał Discord lub całą kategorię komendą /lock: nikt już tam nie pisze, na wybrany czas albo do /unlock."
keywords: ["zakaz pisania", "zablokować kanał", "zamknąć kanał", "lock", "unlock", "wyciszyć kanał"]
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : na razie ukryta */}

Kłótnia się zaogniła, spam, ogłoszenie, które ma zostać widoczne? Komendą `/lock` blokujesz kanał Discord: członkowie nadal mogą go czytać, ale nie mogą już pisać. Odblokowujesz go przez `/unlock` albo sam otwiera się po wybranym czasie.

<InBrief>

- <BotIcon name="Locking" />**Do czego służy:** uniemożliwia członkom pisanie na kanale lub w kategorii, dopóki sytuacja się nie uspokoi.
- <BotIcon name="Time" />**Domyślnie:** kanał pozostaje zablokowany do `/unlock`, chyba że podasz czas.
- <BotIcon name="SupportsCommand" />**Komendy:** `/lock` i `/unlock`

</InBrief>

## <BotIcon name="Locking" />Zablokuj kanał {#lock}

<Command name="/lock [#channel] [duration] [reason] [--silent]" />

RaidProtect odbiera roli `@everyone` uprawnienie do wysyłania wiadomości na kanale i w jego wątkach.

- **`[#channel]`**: wzmianka lub [identyfikator](../guides/id.mdx) kanału. Bez kanału blokujemy ten, na którym wpisujesz komendę.
- **`[duration]`**: po tym czasie kanał [odblokowuje się sam](#lock-duration).
- **`[reason]`**: dlaczego kanał jest zablokowany (*porządki na czacie*, *ważne ogłoszenie*…).
- **`--silent`**: nic nie jest ogłaszane na kanale, potwierdzenie dostajesz tylko Ty.

Komenda przyjmuje kanały tekstowe, ogłoszeń, głosowe, fora, kanały mediów, kanały sceny oraz kategorie, ale nie wątki. Ten sam kanał można zablokować tylko raz na 10 minut.

:::warning
`/lock` działa tylko na `@everyone`. Jeśli rola, którą ma każdy, ma jawne uprawnienie do pisania na tym kanale, jej członkowie nadal będą mogli rozmawiać: odbierz jej to uprawnienie.

Dla ról Twojego zespołu to uprawnienie jest za to przydatne: staff zachowuje głos podczas `/lock`. [Audyt](./audit.md) nie oznacza go już jako zbędnego.
:::

### Blokada tymczasowa {#lock-duration}

Dodaj `[duration]`, na przykład `15m`, `1h` lub `2d`, a RaidProtect **odblokuje kanał automatycznie**. Nie musisz o tym pamiętać. Czas nie może przekraczać maksymalnego czasu kary.

### Blokada kategorii {#lock-category}

Podaj kategorię zamiast kanału: wszystkie jej widoczne kanały (poza wątkami) są blokowane naraz, a `/unlock` na kategorii odblokowuje je razem.

Kanał już zamknięty do pisania (regulamin, ogłoszenia) zostaje bez zmian, przy blokowaniu i odblokowywaniu. Gdy tymczasowa blokada kategorii wygasa, jeden wiersz logu podaje kategorię i liczbę odblokowanych kanałów.

## <BotIcon name="Key" />Odblokuj kanał {#unlock}

<Command name="/unlock [#channel] [reason] [--silent]" />

RaidProtect przywraca `@everyone` uprawnienia do wysyłania wiadomości w stanie sprzed blokady. Możesz podać `[reason]` (*dyskusja wznowiona*, *ogłoszenie zakończone*…). Z `--silent` nic nie jest ogłaszane na kanale.

`/lock` i `/unlock` można też [używać z prefiksem](../guides/prefix.md). Aby zmieniać uprawnienia kanału, RaidProtect potrzebuje „**Zarządzaj kanałami**” i „**Zarządzaj rolami**”.

## <BotIcon name="Settings" />Kłódka w nazwie kanału {#config}

Z tą opcją `/lock` zmienia nazwę kanału na `🔒-nazwa-kanału`, a `/unlock` zdejmuje kłódkę. Członkowie widzą stan kanału od razu na liście. Opcja jest **domyślnie wyłączona**.

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Narzędzia**”.
3. Kliknij „**Włącz**” (lub „**Wyłącz**”) obok „**Blokada kanału**”.

<Settings start="home:utilities" />

Zmiana nazwy wymaga uprawnienia „**Zarządzaj kanałami**”.

## Najczęstsze pytania {#faq}

### Jak zablokować kanał na Discordzie?

Wpisz `/lock` na kanale do zamknięcia albo `/lock #kanał` z innego kanału. Członkowie nie mogą już tam pisać, dopóki nie wpiszesz `/unlock`. Potrzebne jest uprawnienie „**Zarządzaj wiadomościami**”.

### Jak zablokować kanał Discord tymczasowo?

Dodaj do komendy czas, na przykład `/lock #ogólny 1h`. RaidProtect sam odblokuje kanał na końcu.

### Czy można zablokować inny kanał niż ten, na którym się jest?

Tak, podaj kanał jako pierwszy argument: `/lock #ogólny 30m Trwa rajd`.

### Jak zablokować kilka kanałów naraz?

Umieść je w kategorii i zablokuj kategorię przez `/lock`: wszystkie jej widoczne kanały są blokowane naraz. Aby uciszyć cały serwer podczas ataku, lepiej przełącz [DISCON](./discon.md) na poziom 1.

### Dlaczego niektórzy członkowie nadal mogą pisać na zablokowanym kanale?

Blokada odbiera możliwość pisania tylko roli `@everyone`. Rola, która ma jawne uprawnienie do pisania na tym kanale, zachowuje je.

### Jak dodać kłódkę do nazwy zablokowanych kanałów?

W `/settings`, w zakładce Narzędzia, włącz „Blokada kanału”. Opcja jest domyślnie wyłączona.
