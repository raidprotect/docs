---
title: Kopie zapasowe
description: "Kopie zapasowe RaidProtect zapisują strukturę Twojego serwera Discord (kanały, role, uprawnienia, ustawienia, emoji) i przywracają ją kilkoma kliknięciami po raidzie lub pomyłce."
---

**Kopia zapasowa** zapisuje strukturę Twojego serwera w danym momencie: kategorie, kanały, role, uprawnienia kanałów, ustawienia serwera, emoji, naklejki i dźwięki. Po raidzie, przejętym koncie staffu albo błędnej operacji przywracasz ją z poziomu Discorda: RaidProtect odtwarza to, czego brakuje, albo cofa cały serwer do dawnego stanu.

## ⚙️ Otwórz kopie zapasowe {#open}

1. Użyj komendy `/backup` albo [komendy `/settings`](../setup.md#settings), a potem zakładki „**Narzędzia**”.
2. W `/settings` kliknij „**Skonfiguruj**” obok „**Kopie zapasowe**”.

Menu wyświetla kopie zapasowe serwera, a przy każdej jej nazwę, datę, liczbę kanałów i ról, identyfikator (na przykład `b_4J3`) i osobę, która ją utworzyła. Ikona pojawia się za nazwą kopii zapasowej, gdy serwer zmienił się od tego czasu. Menu pokazuje też, [kto może przywracać](#access), oraz [historię przywróceń](#history).

Tworzenie, zmiana nazwy i usuwanie kopii zapasowej wymagają uprawnienia „**Administrator**”.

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

- „**Przywróć**” otwiera [podgląd przywracania](#restore).
- „**Zmień nazwę**” zmienia jej nazwę.
- „**Usuń**” usuwa ją po potwierdzeniu. Usuniętej kopii zapasowej nie da się odzyskać.

## ♻️ Przywróć kopię zapasową {#restore}

Przywracanie zawsze zaczyna się od **podglądu**: RaidProtect porównuje serwer z kopią zapasową i wypisuje, co zrobi, niczego nie zmieniając.

### Dwa tryby {#modes}

| Tryb | Co robi RaidProtect |
| --- | --- |
| **Odtwórz to, czego brakuje** | Odtwarza usunięte kategorie, kanały, role, emoji, naklejki i dźwięki. Nic nie jest usuwane ani przemianowywane: to, co powstało po kopii zapasowej, zostaje. |
| **Zastąp serwer** | Dopasowuje serwer do kopii zapasowej: odtwarza to, czego brakuje, przywraca dawny stan tego, co zmieniono, usuwa to, co powstało od tego czasu, i przywraca kolejność kanałów i ról. Wracają też ikona, baner i obrazy serwera. |

Aby zastąpić serwer, przepisz jego nazwę na potwierdzenie.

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

RaidProtect wykonuje mniej więcej jedną zmianę na sekundę, krok po kroku: role, kategorie i kanały, uprawnienia kanałów, kolejność, ustawienia serwera, a potem emoji, naklejki i dźwięki. Przywracanie trwa dalej, jeśli zamkniesz wiadomość. Podsumowanie pojawia się w wiadomości (najpóźniej po 14 minutach) i w [logach serwera](./logs.md).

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
| **Administratorzy, po uwierzytelnieniu** | Właściciel i administratorzy, którzy uwierzytelniają się przed każdym przywracaniem. Zalecane przy udostępnianiu przywracania. |
| **Administratorzy** | Właściciel i administratorzy, bez dodatkowego uwierzytelniania. |

:::tip
Przejęte konto administratora mogłoby zastąpić serwer kopią zapasową. Uwierzytelnienie przed przywracaniem temu zapobiega.
:::

Na serwerze, który używa [Authentication Managera](./authentication-manager.mdx) (co najmniej jedna aktywna rola chroniona), przywrócenie wymaga uwierzytelnienia się swoim profilem: PIN, OTP lub passkey. Utwórz swój profil albo dodaj do niego metodę za pomocą [`/auth-profile`](./authentication-manager.mdx#auth-profile).

## 📜 Historia przywróceń {#history}

Przycisk „**Historia**” w `/backup` pokazuje 10 ostatnich przywróceń serwera, od najnowszego do najstarszego: użytą kopię zapasową i tryb, liczbę wykonanych zmian i błędów, osobę, która je uruchomiła, i kiedy.

Każde przywracanie ma identyfikator (na przykład `r_8KQ2ZD`), powtórzony w powodzie zmian w dzienniku audytu Discorda.

[Logi serwera](./logs.md) notują każdą utworzoną, usuniętą lub przywróconą kopię zapasową.
