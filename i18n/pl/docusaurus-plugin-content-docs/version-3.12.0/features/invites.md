---
title: Zaproszenia
description: "Komenda /invites RaidProtect pokazuje zaproszenia Twojego serwera Discord na tle limitu 1000, wraz ze statystykami, tworzy zaawansowane zaproszenia i utrzymuje serwer poniżej limitu."
---

Discord nie pozwala na więcej niż **1000 zaproszeń** na serwer: po osiągnięciu tej liczby nikt nie może tworzyć kolejnych, ani Twoi członkowie, ani partnerzy. Komenda `/invites` pokazuje, jak wygląda Twój serwer, kto tworzy zaproszenia i które naprawdę są używane, a także tworzy zaproszenia z ustawieniami, których Discord nie oferuje w swoim interfejsie.

Użyj komendy: ```/invites```

Odpowiedź jest widoczna tylko dla Ciebie i nikogo w niej nie wspomina. Komenda domyślnie wymaga uprawnienia **Zarządzaj serwerem**, a RaidProtect potrzebuje go również, żeby odczytać zaproszenia.

## 📊 Statystyki zaproszeń {#stats}

Panel „**Zaproszenia serwera**” pokazuje liczbę zaproszeń serwera na tle limitu 1000. Gdy serwer zbliża się do limitu lub go osiągnął, wyświetla się ramka z ostrzeżeniem, która przypomina o usunięciu zbędnych zaproszeń w Ustawieniach serwera > Zaproszenia.

Poniżej sekcja „**Statystyki**” podaje szczegóły:

| Statystyka | Co pokazuje |
|---|---|
| „**Wygaśnięcie**” | Odsetek zaproszeń bez terminu ważności w formie wskaźnika, liczbę zaproszeń z terminem i bez niego oraz ile wygasa w ciągu 24 godzin. |
| „**Użycia**” | Odsetek zaproszeń już użytych w formie wskaźnika, łączną liczbę użyć i liczbę zaproszeń nigdy nieużytych. |
| „**Najczęściej używane**” | 3 najczęściej używane zaproszenia, z liczbą użyć i twórcą. Własny URL pojawia się tu, gdy został użyty co najmniej raz. |
| „**Najlepsi twórcy**” | 3 członkowie, którzy sprowadzili najwięcej osób. Każdy wiersz podaje obie liczby: pogrubioną, według której ułożono ranking, i drugą w nawiasie. Przycisk obok tytułu układa ranking albo „**Wg zaproszonych osób**” *(domyślnie, suma użyć ich zaproszeń)*, albo „**Wg zaproszeń**” utworzonych. |

### Wykres z 15 dni {#chart}

Wykres pokazuje zaproszenia utworzone każdego dnia w ciągu ostatnich 15 dni, wraz z sumą, okresem i dniem szczytu. Dane pochodzą z dziennika zdarzeń Discorda, więc liczą się też zaproszenia usunięte od tego czasu. Bez uprawnienia **Wyświetlaj dziennik zdarzeń** RaidProtect widzi tylko zaproszenia nadal aktywne i wykres o tym informuje.

:::tip
Masz dużo zaproszeń bez terminu ważności i nigdy nieużytych? To one wypełniają limit. Usuń je w Ustawieniach serwera > Zaproszenia i twórz raczej zaproszenia, które wygasają. [Automatyczny limit](#auto-limit) zrobi to za Ciebie.
:::

## ➕ Tworzenie zaproszenia {#create}

Przycisk „**Utwórz zaproszenie**”, obok tytułu panelu, otwiera edytor. Ustaw zaproszenie za pomocą menu, a potem kliknij „**Utwórz**”.

| Ustawienie | Wybór |
|---|---|
| „**Kanał**” | Kanał, na który trafią zaproszeni: tekstowy, ogłoszeń, głosowy, sceny, forum lub mediów. |
| „**Wygaśnięcie**” | 30 minut, 1 godzina, 6 godzin, 12 godzin, 1 dzień, 7 dni *(domyślnie)* lub Nigdy, albo „**Własny**”: czas od 1 minuty do 7 dni, na przykład `2h30m` lub `3d`. |
| „**Maks. liczba użyć**” | Bez limitu *(domyślnie)*, 1, 5, 10, 25, 50 lub 100 użyć albo „**Własna**”: liczba od 1 do 100. |
| „**Role nadawane po dołączeniu**” | Role, które dostaje członek dołączający przez to zaproszenie. |
| „**Tymczasowe członkostwo**” | Po włączeniu członek, który dołączył przez to zaproszenie, zostaje wyrzucony, gdy się rozłączy, chyba że w międzyczasie dostał rolę. |
| „**Lista użytkowników**” | Opcjonalna: tylko ci użytkownicy będą mogli użyć zaproszenia. Wypełnia się ją po kliknięciu „**Utwórz**”. |

**Lista użytkowników:** w oknie, które otwiera się przy tworzeniu, wklej [identyfikatory](../guides/id.mdx) oddzielone przecinkami albo dołącz plik `.csv` lub `.txt` z jednym identyfikatorem w wierszu, także dla użytkowników spoza serwera. Zostaw puste, żeby każdy mógł z niego skorzystać. Discord stosuje listę w tle: może minąć chwila, zanim zacznie działać.

Po utworzeniu zaproszenia RaidProtect podsumowuje jego ustawienia: kanał, wygaśnięcie, użycia, role i listę użytkowników.

:::warning Odrzucone role
Zaproszenie nigdy nie nadaje roli z wrażliwym uprawnieniem (administrator, zarządzanie, moderacja…), nawet jeśli tworzy je właściciel: [audyt bezpieczeństwa](./audit.md) od razu zgłosiłby takie zaproszenie. Edytor odrzuca rolę i wymienia uprawnienia, które to powodują.
:::

:::info
Aby utworzyć zaproszenie, potrzebujesz uprawnienia **Twórz zaproszenia** na wybranym kanale, a RaidProtect również. Przycisk jest wyszarzony, gdy serwer osiągnął 1000 zaproszeń.
:::

## 🔢 Automatyczny limit <span className="badge-premium">Premium</span> {#auto-limit}

Gdy osiągnie się 1000 zaproszeń, nikt nie może tworzyć kolejnych: ani członek, który chce sprowadzić znajomego na kanał głosowy, ani Twój zespół, ani partnerzy. Automatyczny limit utrzymuje serwer poniżej 1000 zaproszeń z limitu Discorda: każdy może zawsze utworzyć zaproszenie, gdy go potrzebuje, a nikt nie musi robić porządków.

W panelu `/invites` wybierz limit w selektorze sekcji „**Automatyczny limit**”: „**Wyłączony**” *(domyślnie)*, maksymalnie 999, 990 lub 950 zaproszeń.

Powyżej limitu każde nowe zaproszenie usuwa jedno ze starszych, niezależnie od tego, czy utworzono je przez `/invites`, w Discordzie czy przez innego bota:

- **najpierw znikają najstarsze i najrzadziej używane.** Zaproszenie sprzed 300 dni, nigdy nieużyte, znika znacznie wcześniej niż zaproszenie w tym samym wieku użyte 50 razy;
- **nigdy nie są usuwane**: własny URL, zaproszenie młodsze niż jeden dzień, zaproszenie RaidProtect na Twój serwer oraz to, które właśnie utworzono.

Każde usunięcie jest zapisywane w dzienniku zdarzeń Discorda. Jeśli masz kanał [logów](./logs.md) serwera, RaidProtect podsumowuje na nim każde przejście: usunięte zaproszenia i ile zostaje ponad limitem z braku wystarczająco starych zaproszeń.

:::tip
Serwer już przekracza wybrany limit? Panel o tym informuje: przy następnym utworzeniu RaidProtect usunie najstarsze i najrzadziej używane zaproszenia, żeby do niego wrócić.
:::

:::warning
Bez uprawnienia **Zarządzaj serwerem** RaidProtect nie może usunąć żadnego zaproszenia, a panel o tym informuje.
:::

## 🛡️ Antyspam zaproszeń {#antispam}

Członek, który w krótkim czasie tworzy zbyt wiele zaproszeń, zostaje ukarany, a zaproszenia z serii są usuwane. Ustawienie otwiera się z `/invites` lub z anti-spamu w `/settings`: zobacz [Antyspam zaproszeń](./anti-spam.mdx#invites).

## 🧹 Prune zaproszeń <span className="badge-experiment">Eksperyment</span> {#prune}

Prune jest testowany na kilku serwerach. Przycisk „**Prune**”, pod panelem, usuwa za jednym razem zaproszenia, które spełniają **wszystkie** wybrane warunki:

| Warunek | Co wybiera |
|---|---|
| „**Twórca zaproszenia**” | „**Opuścił serwer**”, „**Bez żadnej roli**” albo „**Bez żadnej roli z listy**”: wybierz wtedy role. Domyślnie „**Dowolny twórca**”. |
| „**Kanał zaproszenia**” | Tylko zaproszenia prowadzące na ten kanał. |
| „**Nigdy nieużyte**” | Zaproszenia, które nigdy nie zostały użyte. |
| „**Bez terminu ważności**” | Zaproszenia, które nigdy nie wygasają. |
| „**Tymczasowe członkostwo**” | Zaproszenia z tymczasowym członkostwem. |
| „**Wiek i użycia**” | Zaproszenia starsze niż podana liczba dni lub użyte więcej razy niż podana liczba. |

„**Podgląd**” zlicza zaproszenia, których to dotyczy, i pokazuje kilka z nich, z twórcą, użyciami i kanałem. Nic nie jest usuwane, dopóki nie klikniesz „**Usuń zaproszenia**”. Usuwanie trwa nawet po zamknięciu wiadomości: podsumowanie trafia do wiadomości i do logów serwera. Własny URL nigdy nie jest usuwany.

| | Za darmo | <span className="badge-premium">Premium</span> |
|---|---|---|
| Częstotliwość | Jeden prune na tydzień | Jeden prune na dzień |
| Zaproszenia na prune | Maksymalnie 100: najrzadziej używane, potem najstarsze | Bez limitu |

## Najczęstsze pytania {#faq}

### Co się dzieje, gdy serwer osiągnie 1000 zaproszeń?

Discord odrzuca każde nowe zaproszenie: ani Twoi członkowie, ani zespół, ani partnerzy nie mogą ich tworzyć, dopóki nie usuniesz części. `/invites` ostrzega Cię, gdy zbliżasz się do limitu. Usuń zbędne zaproszenia w Ustawieniach serwera > Zaproszenia albo włącz [automatyczny limit](#auto-limit), żeby nigdy go nie osiągnąć.

### Dlaczego wykres nie pokazuje usuniętych zaproszeń?

RaidProtect odczytuje je z dziennika zdarzeń Discorda, co wymaga uprawnienia **Wyświetlaj dziennik zdarzeń**. Bez niego liczone są tylko zaproszenia nadal aktywne.

### Czy można zarezerwować zaproszenie dla wybranych osób?

Tak: przy tworzeniu wypełnij listę użytkowników ich identyfikatorami albo dołącz plik. Tylko ci użytkownicy będą mogli dołączyć przez to zaproszenie.

### Czy zaproszenia zbanowanego członka pozostają aktywne?

Tak, dopóki nikt ich nie usunie: nadal sprowadzają ludzi. RaidProtect może [usunąć zaproszenia ukaranego członka](./sanctions.mdx#delete-invites), na żądanie lub, w Premium, po każdej wybranej przez Ciebie karze.

### Jak sprawdzić zaproszenie z innego serwera?

Użyj [`/inviteinfo`](./utilities.mdx#inviteinfo): komenda analizuje zaproszenie, zanim w nie klikniesz.
