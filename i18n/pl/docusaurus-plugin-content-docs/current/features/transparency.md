---
title: "Przejrzystość moderacji na Discordzie"
heading: "Przejrzystość: pokaż członkom swoją moderację"
sidebar_label: Przejrzystość
description: "Pokaż członkom, jak moderowany jest Twój serwer Discord: regularne podsumowania, kary publikowane na kanale i komenda /transparency."
keywords: ["publiczne kary", "ogłaszanie banów", "pokazywać kary", "jawne bany"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

Na serwerze Discord członkowie nie widzą, co robi Twój zespół moderacji. **Przejrzystość** RaidProtect im to pokazuje, a Ty nie musisz pisać żadnych sprawozdań.

<TransparencyMockup />

<InBrief>

- <BotIcon name="Search" />**Do czego służy:** do pokazania członkom, ile kar zostało nałożonych, jakich, a jeśli chcesz, także przez kogo.
- <BotIcon name="Settings" />**Gdzie ustawić:** <SettingsPath to={['Moderacja', 'Przejrzystość']} />

</InBrief>

## <BotIcon name="Info" />Jak działa Przejrzystość? {#working}

Składa się z trzech części, które możesz łączyć:

| Część | Co widzą Twoi członkowie |
|---|---|
| [Cykliczne podsumowania](#recaps) | Liczbowe podsumowanie moderacji, publikowane regularnie na kanale. |
| [Publiczny modlog](#modlog) | Każde działanie moderacyjne z osobna, na kanale. |
| [Komenda `/transparency`](#command) | Ostatni raport, wyświetlany na żądanie. |

## <BotIcon name="Settings" />Konfiguracja Przejrzystości {#config}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Moderacja**”.
3. Kliknij „**Konfiguruj**” obok „**Przejrzystość**”.

Ekran daje dostęp do „**Cyklicznych podsumowań**”, „**Publicznego modlogu**” i przełącznika „**Komenda /transparency**”.

<Settings start="transparency" />

## <BotIcon name="Calendar" />Cykliczne podsumowania {#recaps}

Podsumowanie to liczbowy raport z działań moderacyjnych, publikowany automatycznie na kanale z wybraną częstotliwością. Zawiera:

- **łączną liczbę działań moderacyjnych** w danym okresie;
- podział według rodzaju kary (bany, softbany, wyrzucenia, timeouty, wyciszenia, jaile, ostrzeżenia i inne działania);
- liczbę **oszustw zablokowanych przez [ScamLens](./scam-images.md)**;
- podział na działania **automatyczne** i działania **zespołu**.

### Tworzenie podsumowania {#create-recap}

<SettingsPath to={['Moderacja', 'Przejrzystość', 'Cykliczne podsumowania']} />

1. Kliknij „**Dodaj**” obok wolnego miejsca.
2. Otworzy się ekran nowego podsumowania: ustaw jego **częstotliwość**, **kanał** publikacji, ewentualnie rolę do **wspomnienia**, a potem kliknij „**Włącz**” po prawej stronie tytułu.

Aby później wrócić do podsumowania, kliknij „**Edytuj**” obok niego na liście.

<Settings start="recaps" />

Nowe podsumowanie jest tworzone jako wyłączone. Domyślnie jest tygodniowe i publikowane około 08:00 na kanale publicznego modlogu.

Dostępne częstotliwości to: **Co tydzień**, **Co dwa tygodnie**, **Co miesiąc**, **Co kwartał** i **Co rok**. Dwa podsumowania o tej samej częstotliwości nie mogą być publikowane na tym samym kanale.

Z ekranu podsumowania możesz też:

- „**Zmień nazwę**” podsumowania (zostaw pole puste, żeby przyjąć nazwę częstotliwości);
- ustawić jego „**Godzinę**” publikacji (patrz niżej);
- kliknąć „**Zasil /transparency**”, żeby uczynić je źródłem [komendy `/transparency`](#command);
- „**Usuń**” je.

Masz prawo do **1 podsumowania**, a z <PremiumTag /> do **5** (na przykład tygodniowe dla zespołu i miesięczne publiczne).

### Godzina publikacji {#recap-schedule}

1. Na ekranie podsumowania kliknij „**Godzina**”.
2. W oknie wybierz „**Godzina publikacji**” (czas lokalny, od `00:00` do `23:00`).

<SettingsModal name="recapSchedule" />

| Wersja | Moment publikacji |
|---|---|
| Darmowa | W przedziale 12 godz. od wybranej godziny |
| <PremiumTag /> | Około wybranej godziny, z dokładnością do 1 godz. |

Wybrana godzina zależy od **strefy czasowej serwera**, o której przypomina wiersz „**Godzina**”. Ustawia się ją raz dla całego serwera:

<SettingsPath to={['Ogólne', 'Strefa czasowa']} />

Kliknij „**Edytuj**”, a potem wybierz przesunięcie w „**Strefa (UTC)**” albo wpisz „**Własna strefa czasowa**”, na przykład `Europe/Paris`, która ma pierwszeństwo i automatycznie uwzględnia czas letni.

<SettingsModal name="timezone" />

## <BotIcon name="Logs" />Publiczny modlog {#modlog}

Publiczny modlog publikuje **każde działanie moderacyjne** na kanale widocznym dla Twoich członków, tylko z tymi informacjami, które wybierzesz do wyświetlania.

<SettingsPath to={['Moderacja', 'Przejrzystość', 'Publiczny modlog']} />

1. Wybierz kanał albo kliknij „**Utwórz dla mnie**” (RaidProtect tworzy kanał `public-modlog`, tylko do odczytu dla `@everyone`).
2. W „**Wyświetlane informacje**” wybierz: „**Powód**”, „**Moderator**”, „**Czas trwania**”, „**Ukarany członek**” (domyślnie: Powód i Czas trwania).
3. W „**Publikowane kary**” wybierz: „**Ręczne (zespół)**” i/lub „**Automatyczne (RaidProtect)**” (domyślnie: obie).
4. Kliknij „**Włącz**” po prawej stronie tytułu ekranu.

<Settings start="modlog" />

Gdy działanie jest automatyczne, a wyświetlanie moderatora jest włączone, modlog podaje „RaidProtect” zamiast nazwy moderatora.

Wiadomości modlogu nikogo nie powiadamiają: ani ukarany członek, ani moderator nie dostają wzmianki.

## <BotIcon name="Search" />Komenda `/transparency` {#command}

<Command name="/transparency" />

Może jej użyć każdy członek, aby zobaczyć **ostatni raport przejrzystości**, czyli z ostatniego zakończonego okresu. Odpowiedź widzi tylko on.

- Komendę trzeba włączyć przełącznikiem „**Komenda /transparency**” na ekranie Przejrzystość.
- Jeśli masz kilka podsumowań, przycisk „**Zasil /transparency**” przy podsumowaniu wskazuje je jako źródło używane przez komendę. To podsumowanie jest oznaczone ⭐ na liście.

## Najczęstsze pytania {#faq}

### Jak pokazać członkom kary na Discordzie?

Włącz [publiczny modlog](#modlog): RaidProtect publikuje każde działanie moderacyjne na wybranym kanale, z informacjami, które zaznaczysz. Jeśli chcesz pokazać same liczby, zaplanuj raczej [cykliczne podsumowanie](#recaps).

### Czy Przejrzystość jest darmowa?

Tak. Wersja darmowa obejmuje 1 podsumowanie, publikowane w przedziale 12 godzin. [Premium](/premium) pozwala zaplanować 5 podsumowań, publikowanych z dokładnością do godziny.

### Czy ukarany członek dostaje powiadomienie z publicznego modlogu?

Nie. Wiadomości modlogu nie wspominają ani ukaranego członka, ani moderatora.

### Ile podsumowań mogę zaplanować?

Tylko jedno w wersji darmowej, do pięciu z [Premium](/premium).

### O której godzinie podsumowanie jest publikowane?

O godzinie, którą wybierzesz, w strefie czasowej serwera ustawionej w zakładce „**Ogólne**” w `/settings`. W wersji darmowej publikacja odbywa się w przedziale 12 godzin od tej godziny, a w Premium z dokładnością do godziny.

### Czy moi członkowie widzą, kto ich ukarał?

Tylko jeśli zaznaczysz „**Moderator**” w wyświetlanych informacjach publicznego modlogu. Przy działaniu automatycznym modlog podaje wtedy RaidProtect.
