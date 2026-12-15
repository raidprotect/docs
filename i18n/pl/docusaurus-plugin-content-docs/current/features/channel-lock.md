---
title: Blokada kanałów
description: "Komenda /lock w RaidProtect w jednej chwili blokuje kanał, uniemożliwiając pisanie wiadomości, tymczasowo lub do odblokowania."
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : na razie ukryta */}

Czasem trzeba tymczasowo zablokować kanał, aby użytkownicy nie mogli w nim wysyłać wiadomości. Dzięki komendzie blokady to dziecinnie proste!

## 🔒 Zablokuj kanał {#lock}

Użyj komendy: ```/lock [#channel] [duration] [reason] [--silent]```

Ta komenda odbiera roli **@everyone** uprawnienia do wysyłania wiadomości i wysyłania wiadomości w wątkach na wskazanym kanale, uniemożliwiając wszystkim użytkownikom pisanie w nim.

- Zamień `[#channel]` na wzmiankę albo [identyfikator](../guides/id.mdx) kanału do zablokowania. Bez kanału blokujemy ten, na którym wpisujesz komendę. Akceptowane są kanały tekstowe, ogłoszeń, głosowe, fora, kanały mediów, kanały sceny oraz kategorie; wątki nie są akceptowane.
- Zamień `[reason]`, aby wskazać, dlaczego kanał jest zablokowany (np. *sprzątanie czatu*, *ważne ogłoszenie* itp.).
- Dodaj `--silent`, aby nic nie ogłaszać na kanale: tylko Ty dostaniesz potwierdzenie.

:::info
Ten sam kanał można zablokować tylko raz na 10 minut.
:::

### Blokada kategorii {#lock-category}

Zablokowanie kategorii blokuje też od razu wszystkie jej widoczne kanały (poza wątkami), a `/unlock` na kategorii odblokowuje je razem. Kanał, na którym i tak nie można pisać (regulamin, ogłoszenia), zostaje bez zmian, zarówno przy blokowaniu, jak i odblokowywaniu. Gdy tymczasowa blokada kategorii wygaśnie, jedna linia logu wskazuje kategorię i liczbę odblokowanych kanałów.

### Blokada tymczasowa {#lock-duration}

Parametr `[duration]` pozwala **automatycznie odblokować kanał** po podanym czasie (np. `15m`, `1h`, `2d`). Przydaje się do szybkiego uspokojenia sytuacji bez konieczności pamiętania o ręcznym odblokowaniu kanału. Czas jest ograniczony do maksymalnego czasu trwania kary.

## 🔓 Odblokuj kanał {#unlock}

Użyj komendy: ```/unlock [#channel] [reason] [--silent]```

Ta komenda przywraca roli **@everyone** uprawnienia do wysyłania wiadomości w takim stanie, w jakim były przed blokadą, dzięki czemu użytkownicy znów mogą w nim pisać. Zamień `[reason]`, aby wskazać, dlaczego kanał jest odblokowany (np. *dyskusja wznowiona*, *ogłoszenie zakończone* itp.). Z `--silent` nic nie jest ogłaszane na kanale.

:::warning
Aby blokada działała poprawnie, żadna rola dostępna dla wszystkich nie może mieć jawnego uprawnienia do pisania na tym kanale. W przeciwnym razie członkowie z tymi rolami nadal będą mogli rozmawiać. Natomiast uprawnienia nadane rolom Twojego zespołu są przydatne: pozwalają staffowi pisać podczas `/lock`, a [audyt](./audit.md) nie oznacza ich już jako zbędnych.
:::
:::info
Komend `lock` i `unlock` można [używać z prefiksem](../guides/prefix.md). Wymagają uprawnienia „**Zarządzaj wiadomościami**”. RaidProtect potrzebuje uprawnień „**Zarządzaj kanałami**” i „**Zarządzaj rolami**”, aby zmieniać uprawnienia kanału.
:::

## ✏️ Konfiguracja kłódki {#config}

Możesz wybrać, czy zablokowane kanały mają być przemianowywane z kłódką: `/lock` zmienia wtedy nazwę kanału na `🔒-nazwa-kanału`, a `/unlock` usuwa prefiks. Dzięki temu stan kanału widać od razu na liście kanałów. Ta opcja jest **domyślnie wyłączona**.

Aby włączyć lub wyłączyć kłódkę:
1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Narzędzia**”.
3. Kliknij „**Włącz**” (lub „**Wyłącz**”) obok „**Blokada kanału**”. Przycisk działa jak przełącznik, wystarczy jedno kliknięcie.

<Settings start="home:utilities" />

:::info
Zmiana nazwy wymaga uprawnienia „**Zarządzaj kanałami**”.
:::

## Najczęstsze pytania {#faq}

### Czy można zablokować inny kanał niż ten, na którym się jest?

Tak, podaj kanał jako pierwszy argument: `/lock #ogólny 30m Trwa rajd`.

### Dlaczego niektórzy członkowie nadal mogą pisać na zablokowanym kanale?

Blokada odbiera możliwość pisania tylko roli @everyone. Rola, która ma jawne uprawnienie do pisania na tym kanale, zachowuje je.

### Jak dodać kłódkę do nazwy zablokowanych kanałów?

W `/settings`, w zakładce Narzędzia, włącz „Blokada kanału”. Opcja jest domyślnie wyłączona.
