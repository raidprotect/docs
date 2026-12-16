---
title: Przejrzystość
description: "Przejrzystość RaidProtect pokazuje członkom, jak moderowany jest serwer: cykliczne podsumowania, publiczny modlog i komenda /transparency."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

<TransparencyMockup />

Przejrzystość pozwala pokazać członkom, jak moderowany jest serwer. Opiera się na trzech uzupełniających się elementach: **cyklicznych podsumowaniach moderacji**, **publicznym modlogu** i **komendzie `/transparency`**.

## 🛠️ Konfiguracja Przejrzystości {#config}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Moderacja**”.
3. Kliknij „**Konfiguruj**” obok „**Przejrzystość**”.

Ekran daje dostęp do „**Cyklicznych podsumowań**”, „**Publicznego modlogu**” i przełącznika „**Komenda /transparency**”.

<Settings start="transparency" />

## 📊 Cykliczne podsumowania {#recaps}

Podsumowanie to zbiorcze zestawienie działań moderacyjnych, publikowane automatycznie na kanale z wybraną częstotliwością.

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Moderacja**”.
3. Kliknij „**Konfiguruj**” obok „**Przejrzystość**”.
4. Kliknij „**Konfiguruj**” obok „**Cykliczne podsumowania**”.
5. Kliknij „**Dodaj**” obok wolnego miejsca.
6. Otwiera się ekran nowego podsumowania: ustaw jego **częstotliwość**, **kanał** publikacji, ewentualnie rolę do **oznaczenia**, a potem kliknij „**Włącz**” po prawej stronie tytułu.

Aby później wrócić do podsumowania, kliknij „**Edytuj**” obok niego na liście.

<Settings start="recaps" />

Nowe podsumowanie jest tworzone jako wyłączone, cotygodniowe, publikowane około 08:00, na kanale publicznego modlogu. Dostępne częstotliwości to: **Co tydzień** (domyślnie), **Co dwa tygodnie**, **Co miesiąc**, **Co kwartał** i **Co rok**. Dwa podsumowania o tej samej częstotliwości nie mogą być publikowane na tym samym kanale.

Z ekranu podsumowania możesz też:

- „**Zmień nazwę**” podsumowania (zostaw pole puste, żeby przyjąć nazwę częstotliwości);
- ustawić jego „**Godzinę**” publikacji (patrz niżej);
- kliknąć „**Zasil /transparency**”, żeby uczynić je źródłem [komendy `/transparency`](#command);
- „**Usuń**” je.

Podsumowanie zawiera:
- **łączną liczbę działań moderacyjnych** w danym okresie;
- podział według rodzaju kary (bany, softbany, wyrzucenia, timeouty, mute'y, jaile, ostrzeżenia i inne działania);
- liczbę **oszustw zablokowanych przez [ScamLens](./scam-images.md)**;
- podział na działania **automatyczne** i działania **zespołu**.

**Limity:** 1 podsumowanie w wersji darmowej, 5 podsumowań w wersji [Premium](/pl/premium) (na przykład cotygodniowe podsumowanie dla zespołu i miesięczne publiczne).

### Godzina publikacji {#recap-schedule}

1. Na ekranie podsumowania kliknij „**Godzina**”.
2. W oknie wybierz „**Godzina publikacji**” (czas lokalny, od `00:00` do `23:00`).

<SettingsModal name="recapSchedule" />

| Wersja | Moment publikacji |
|---|---|
| Darmowa | W przedziale 12 godz. od wybranej godziny |
| [Premium](/pl/premium) | Około wybranej godziny, z dokładnością do 1 godz. |

Wybrana godzina zależy od **strefy czasowej serwera**, wyświetlanej pod wierszem „**Godzina**”. Ustawia się ją raz dla całego serwera, w zakładce „**Ogólne**”:

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Ogólne**”.
3. Kliknij „**Edytuj**” obok „**Strefa czasowa**”.
4. Wybierz przesunięcie w „**Strefa (UTC)**” albo wpisz „**Własna strefa czasowa**”, na przykład `Europe/Paris`, która ma pierwszeństwo i automatycznie uwzględnia czas letni.

<SettingsModal name="timezone" />

## 📢 Publiczny modlog {#modlog}

Publiczny modlog publikuje **każde działanie moderacyjne** na kanale widocznym dla Twoich członków, tylko z tymi informacjami, które wybierzesz do wyświetlania.

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Moderacja**”.
3. Kliknij „**Konfiguruj**” obok „**Przejrzystość**”.
4. Kliknij „**Konfiguruj**” obok „**Publiczny modlog**”.
5. Wybierz kanał albo kliknij „**Utwórz dla mnie**” (RaidProtect tworzy kanał `public-modlog`, tylko do odczytu dla @everyone).
6. W „**Wyświetlane informacje**” wybierz: „**Powód**”, „**Moderator**”, „**Czas trwania**”, „**Ukarany członek**” (domyślnie: Powód i Czas trwania).
7. W „**Publikowane kary**” wybierz: „**Ręczne (zespół)**” i/lub „**Automatyczne (RaidProtect)**” (domyślnie: obie).
8. Kliknij „**Włącz**” po prawej stronie tytułu ekranu.

<Settings start="modlog" />

Gdy działanie jest automatyczne, a wyświetlanie moderatora jest włączone, modlog podaje „RaidProtect” zamiast nazwy moderatora.

Wiadomości modlogu nikogo nie powiadamiają: ani ukarany członek, ani moderator nie dostają wzmianki.

## 📜 Komenda `/transparency` {#command}

Użyj komendy: ```/transparency```

Pozwala każdemu członkowi zobaczyć **ostatni raport przejrzystości** za zamknięty okres (odpowiedź widoczna tylko dla członka).

- Komendę trzeba włączyć przełącznikiem „**Komenda /transparency**” na ekranie Przejrzystość.
- Jeśli masz kilka podsumowań, przycisk „**Zasil /transparency**” przy podsumowaniu wskazuje je jako źródło używane przez komendę. To podsumowanie jest oznaczone ⭐ na liście.

## Najczęstsze pytania {#faq}

### Ile podsumowań mogę zaplanować?

Tylko jedno w wersji darmowej, do pięciu z [Premium](/pl/premium).

### O której godzinie podsumowanie jest publikowane?

O godzinie, którą wybierzesz, w strefie czasowej serwera ustawionej w zakładce „**Ogólne**” w `/settings`. W wersji darmowej publikacja odbywa się w przedziale 12 godzin od tej godziny, a w Premium z dokładnością do godziny.

### Czy moi członkowie widzą, kto ich ukarał?

Tylko jeśli zaznaczysz „**Moderator**” w wyświetlanych informacjach publicznego modlogu. Przy działaniu automatycznym modlog podaje wtedy RaidProtect.
