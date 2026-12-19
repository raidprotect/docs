---
title: Kopie zapasowe
description: "Kopie zapasowe RaidProtect zapisują strukturę Twojego serwera Discord (kanały, role, uprawnienia, ustawienia, emoji) i przywracają ją kilkoma kliknięciami po raidzie lub pomyłce."
---

**Kopia zapasowa** zapisuje strukturę Twojego serwera w danym momencie: kategorie, kanały, role, uprawnienia kanałów, ustawienia serwera, emoji, naklejki i dźwięki. Po raidzie, przejętym koncie staffu albo błędnej operacji przywracasz ją z poziomu Discorda: RaidProtect odtwarza to, czego brakuje, albo cofa cały serwer do dawnego stanu.

## ⚙️ Otwórz kopie zapasowe {#open}

1. Użyj komendy `/backup` albo [komendy `/settings`](../setup.md#settings), a potem zakładki „**Narzędzia**”.
2. W `/settings` kliknij „**Skonfiguruj**” obok „**Kopie zapasowe**”.

Menu wyświetla kopie zapasowe serwera, a przy każdej jej nazwę, datę, liczbę kanałów i ról, identyfikator (na przykład `b_4J3`) i osobę, która ją utworzyła. Ikona pojawia się za nazwą kopii zapasowej, gdy serwer zmienił się od tego czasu. Menu pokazuje też, [kto może przywracać](#access), oraz [historię przywróceń](#history).

Tworzenie i zmiana nazwy kopii zapasowej wymagają uprawnienia „**Administrator**”. Usuwanie jest zarezerwowane dla osób, które mogą ją [przywrócić](#access).

## 💾 Utwórz kopię zapasową {#create}

1. W `/backup` kliknij „**Utwórz**”.
2. Nadaj jej nazwę albo zostaw pole puste, aby nazwać ją „Kopia zapasowa”: jej data zawsze wyświetla się obok.

Kopia zapasowa jest przechowywana, dopóki jej nie usuniesz.

**Limity:** 1 kopia zapasowa bez Premium, 5 z [Premium](/pl/premium). Gdy limit zostanie osiągnięty, usuń kopię, aby utworzyć kolejną.

| Zapisane w kopii zapasowej | Niezapisane |
| --- | --- |
| Kategorie i kanały wraz z uprawnieniami (overrides) | Wiadomości |
| Role wraz z uprawnieniami i kolejnością | Członkowie i ich role |
| Ustawienia serwera (nazwa, powiadomienia, kanały systemowe…) | Własność serwera |
| Emoji, naklejki i dźwięki | Pliki, których Discord już nie przechowuje |

RaidProtect nie kopiuje obrazów: emoji, naklejka, dźwięk lub ikona serwera wracają, dopóki Discord przechowuje oryginalny plik. W przeciwnym razie mówi o tym wynik przywracania.

## 🔎 Szczegóły kopii zapasowej {#card}

Kliknij „**Otwórz**” obok kopii zapasowej, aby zobaczyć jej datę, osobę, która ją utworzyła, i zawartość (kategorie, kanały, role).

Sekcja „**Od tej kopii**” zlicza, co zmieniło się na serwerze od tego czasu: kanały i role utworzone, usunięte lub zmienione, zmienione ustawienia serwera, zmieniona kolejność kanałów lub ról, zmienione emoji, naklejki i dźwięki.

Trzy przyciski:

- „**Przywróć**” otwiera [podgląd przywracania](#restore) w trybie „**Odtwórz i przywróć stan**”. Członek, który nie może przywracać, widzi nad kopią zapasową, dlaczego, a przycisk jest wyszarzony.
- „**Zmień nazwę**” zmienia jej nazwę.
- „**Usuń**” usuwa ją po potwierdzeniu. Usuniętej kopii zapasowej nie da się odzyskać. Ten przycisk mają tylko osoby, które mogą przywracać.

## ♻️ Przywróć kopię zapasową {#restore}

Przywracanie zawsze zaczyna się od **podglądu**: RaidProtect porównuje serwer z kopią zapasową i wypisuje, co zrobi, niczego nie zmieniając.

### Trzy tryby {#modes}

Wybierz tryb w menu „**Tryb**” podglądu:

| Tryb | Co robi RaidProtect |
| --- | --- |
| **Odtwórz to, czego brakuje** | Odtwarza usunięte kategorie, kanały, role, emoji, naklejki i dźwięki. Nic nie jest usuwane ani przemianowywane: to, co powstało po kopii zapasowej, zostaje. |
| **Odtwórz i przywróć stan** | Odtwarza to, czego brakuje, i przywraca to, co istnieje, do stanu z kopii zapasowej: nazwy, uprawnienia, kolejność kanałów i ról, ustawienia serwera. Nic nie jest usuwane. |
| **Zastąp serwer** | Dopasowuje serwer do kopii zapasowej: odtwarza to, czego brakuje, przywraca dawny stan tego, co zmieniono, usuwa to, co powstało od tego czasu, i przywraca kolejność kanałów i ról. Wracają też ikona, baner i obrazy serwera. |

Aby zastąpić serwer, przepisz jego nazwę, a potem kliknij „**Potwierdź**” albo „**Zostaw serwer bez zmian**”, aby zrezygnować.

:::danger
Zastąpienia nie da się cofnąć. Usunięty kanał traci swoje wiadomości, a usunięta rola jest odbierana jej członkom.
:::

### Przywróć tylko część {#partial}

W podglądzie menu „**Elementy**” ogranicza przywracanie do ról, kanałów i kategorii, które wybierzesz. Kanał zabiera ze sobą swoją kategorię. Reszta serwera pozostaje nietknięta.

Emoji, naklejki, dźwięki i obrazy serwera wracają tylko przy pełnym przywracaniu.

### O czym informuje podgląd {#blocked}

Zanim cokolwiek ruszy, podgląd mówi, czego nie da się zrobić:

- rola umieszczona nad rolą RaidProtect nie może być ani odtworzona, ani zmieniona, ani usunięta. Podnieś rolę RaidProtect, a potem kliknij „**Odśwież**”;
- rola umieszczona nad Twoją najwyższą rolą nie może zostać przez Ciebie ani odtworzona, ani zmieniona, ani usunięta. Może to zrobić właściciel serwera lub członek z wyższą rolą;
- role RaidProtect zachowują swoje obecne uprawnienia i nigdy nie są usuwane;
- roli bota, integracji lub boostów nie da się odtworzyć: tworzy ją tylko Discord;
- serwer społeczności zawsze zachowuje kanał z zasadami i kanał z aktualizacjami;
- RaidProtect nie nadaje uprawnienia, którego sam nie ma, i nie odbiera uprawnienia, którego nie ma;
- jeśli kanały ustawiają „**Zarządzaj uprawnieniami**” w swoich overrides, RaidProtect potrzebuje uprawnienia „**Administrator**”: Discord pozwala na to tylko administratorowi. Nadaj je roli RaidProtect w Ustawienia serwera > Role, a potem uruchom podgląd ponownie.

Podgląd ostrzega też, gdy odtworzona lub zmieniona rola otrzyma niebezpieczne uprawnienia, a zwłaszcza gdy otrzymują je **wszyscy członkowie serwera** (@everyone). Kontynuuj tylko wtedy, gdy wiesz, skąd pochodzą te uprawnienia.

Informuje też, kiedy odtworzony kanał będzie pusty i które ustawienia RaidProtect pójdą za odtworzonymi elementami.

### Ustawienia RaidProtect podążają za zmianami {#rewire}

Gdy kanał lub rola używane przez RaidProtect zostaną odtworzone, ustawienie, które na nie wskazywało, przechodzi na odtworzoną wersję: rola jail lub rola wyciszenia [kar](./sanctions.mdx), kanały [logów](./logs.md), kanał i rola [captchy](./captcha.md), role i kanały ignorowane przez [anti-spam](./anti-spam.mdx) i [automod](./automod.md) oraz pozostałe. Wynik podaje, ile ustawień podążyło za zmianami.

Jeśli kanał captchy zniknął, captcha została wyłączona: włącz ją ponownie w `/settings`.

### Podczas przywracania {#progress}

RaidProtect wykonuje mniej więcej jedną zmianę na sekundę, krok po kroku: role, kategorie i kanały, uprawnienia kanałów, kolejność, ustawienia serwera, a potem emoji, naklejki i dźwięki. Przywracanie trwa dalej, jeśli zamkniesz wiadomość. Podsumowanie pojawia się w wiadomości (najpóźniej po 14 minutach) i na kanale [logów RaidProtect](./moderation.mdx#logs), ze szczegółami tego, co zrobiono: role i kanały odtworzone, przywrócone do dawnego stanu lub usunięte, przywrócona kolejność…

- „**Anuluj przywracanie**” je zatrzymuje. To, co już zrobiono, zostaje.
- Tylko jedno przywracanie naraz na serwer.
- Przywracania trafiają do wspólnej kolejki, w której serwery Premium są przed innymi.
- Bez Premium jedno przywracanie co 10 minut. Z [Premium](/pl/premium) nie ma czekania.

Jeśli Discord odrzuci kilka zmian z rzędu (na przykład odebrane RaidProtect uprawnienie), przywracanie się zatrzymuje. Wynik wypisuje błędy i ich przyczynę: usuń to, co blokuje, a potem uruchom podgląd ponownie, aby znaleźć to, co zostało.

## 🔐 Kto może przywracać {#access}

Przywracanie odtwarza, zmienia lub usuwa kanały i role. Domyślnie może je uruchomić **tylko właściciel serwera**.

Właściciel może udostępnić je administratorom w „**Kto może przywracać**”, w `/backup`:

| Wybór | Kto przywraca |
| --- | --- |
| **Tylko właściciel** | Nikt poza właścicielem. To ustawienie domyślne. |
| **Administratorzy** | Właściciel i wszyscy administratorzy serwera. |

:::warning
Przejęte konto administratora mogłoby zastąpić serwer kopią zapasową. Udostępniaj przywracanie tylko zaufanym administratorom.
:::

Osoby, które mogą przywrócić kopię zapasową, są też jedynymi, które mogą ją usunąć.

## 📜 Historia przywróceń {#history}

Przycisk „**Historia**” w `/backup` pokazuje 10 ostatnich przywróceń serwera, od najnowszego do najstarszego: użytą kopię zapasową i tryb, liczbę wykonanych zmian i błędów, osobę, która je uruchomiła, i kiedy.

Każde przywracanie ma identyfikator (na przykład `r_8KQ2ZD`), powtórzony w powodzie zmian w dzienniku audytu Discorda.

[Logi serwera](./logs.md) notują każdą utworzoną lub usuniętą kopię zapasową. Przywrócenia trafiają na kanał [logów RaidProtect](./moderation.mdx#logs).
