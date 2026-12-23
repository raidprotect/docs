---
title: Automod
description: "Automod RaidProtect ustawia AutoMod Discorda (spam wzmianek, spam, oznaczone słowa, Twoje własne słowa, regexy, gotowe reguły, nazwy członków), analizuje linki i automatycznie usuwa obrazy oszustw, pliki z zabronionymi rozszerzeniami i odwołania do innych serwerów Discord: zaproszenia, przekazane wiadomości, linki do kanałów lub wydarzeń oraz tagi serwerów."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

**Automod** RaidProtect zbiera filtry, które automatycznie usuwają niechciane treści zaraz po opublikowaniu. Każdy filtr ma własną karę dla autora wiadomości.

Filtry wyświetlają się w kolejności Obrazy, Pliki, Linki, Wiadomości, Inne serwery, Profile członków, a potem Filtry Discorda.

Aby go otworzyć:

1. Uruchom [komendę `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Ochrona**”.
3. Kliknij „**Konfiguruj**” obok „**Automod**”.

<Settings start="automod" />

:::tip
Dopóki filtr jest wyłączony, dół jego ekranu o tym przypomina: „**Filtr jest wyłączony**: powyższe reguły nie obowiązują”, z przyciskiem „**Włącz**”.
:::

## 🖼️ Obrazy oszustw {#images}

Filtr **Obrazy** usuwa znane obrazy oszustw (oszustwa kryptowalutowe, fałszywe giveaway, fałszywe promocje kasyn) i karze ich autora. Jest **domyślnie aktywny**, bez żadnej konfiguracji.

Wszystkie szczegóły, kara i katalog obrazów są na stronie [Obrazy oszustw](./scam-images.md).

## 📎 Rozszerzenia plików {#files}

Filtr **Rozszerzenia plików** usuwa pliki z zabronionym rozszerzeniem. Możesz zablokować niektóre rozszerzenia (czarna lista) albo dopuścić tylko wybrane (biała lista), na całym serwerze lub kanał po kanale. Twój zespół (uprawnienia **Zarządzaj serwerem** lub **Zarządzaj wiadomościami**) nigdy nie jest brany na cel.

Pliki z przekazanej wiadomości też się liczą, a wątek stosuje reguły swojego kanału.

### Konfiguracja {#files-config}

1. W Automod kliknij „**Konfiguruj**” obok „**Pliki**” (filtr Rozszerzenia plików).
2. Włącz filtr przełącznikiem w prawym górnym rogu.
3. W „**Cały serwer**” wybierz tryb: „**Wyłączone**”, „**Czarna lista**” lub „**Biała lista**”.
4. Zaznacz **grupy** (Pliki wykonywalne, Obrazy, Wideo, Audio, Archiwa, Dokumenty) i/lub wpisz inne rozszerzenia oddzielone przecinkami, na przykład `exe, msi`. Kropka jest opcjonalna. Jedna reguła przyjmuje najwyżej 50 dowolnych rozszerzeń, oprócz grup.

<Settings start="files" />

:::warning
Biała lista bez rozszerzeń nie przyjmuje żadnego pliku: każdy wysłany plik jest usuwany.
:::

### Reguły dla kanałów i kategorii {#files-channels}

W selektorze „**Dodaj, zmień lub usuń kanał**” wybierz „**Dodaj kanał**”, aby nadać regułę kanałowi, wątkowi lub kategorii, albo wybierz kanał już ustawiony, aby zmienić jego regułę. Aby usunąć regułę, wybierz tryb „**Usuń**”. Reguła kategorii obowiązuje na wszystkich jej kanałach.

Reguły się sumują, z wyjątkiem rozszerzenia wymienionego przez kilka reguł: decyduje reguła **najbardziej szczegółowa** (kanał, potem kategoria, potem serwer). Na przykład `.exe` dozwolony na kanale przechodzi mimo czarnej listy serwera. Rozszerzenie, którego nie wymienia żadna reguła, przechodzi przez wszystkie reguły.

| | Darmowe | <span className="badge-premium">Premium</span> |
|---|---|---|
| **Reguły dla kanałów** | 1 (pierwszy ustawiony kanał) | 20 kanałów lub kategorii |
| **Reguła kategorii** | Nie | Tak |

Bez Premium nadmiarowe reguły są zachowane, ale nieaktywne.

### Uszkodzone pliki {#files-disguised}

Plik, któremu zmieniono nazwę, aby udawał obraz lub film (`.exe` przemianowany na `.png`), jest rozpoznawany: Discord nie potrafi odczytać go jako prawdziwego obrazu. Biała lista zawsze go odrzuca. Opcja „**Zawsze odrzucaj uszkodzone pliki**” usuwa go też na wszystkich kanałach, nawet bez białej listy.

### Kara {#files-sanction}

Każdy odrzucony plik jest usuwany razem z wiadomością. W „**Kara za usunięte wiadomości**” wybierz dodatkowo karę dla jej autora albo „**Tylko usunięcie wiadomości**”. Kara jest nakładana najwyżej raz na minutę dla członka.

Każda usunięta wiadomość jest odnotowywana w Twoich [logach moderacji](./moderation.mdx#logs), z plikiem, kanałem i rozszerzeniem, którego dotyczy. Kary pojawiają się w [historii kar](./sanctions.mdx) z powodem „Plik z niedozwolonym rozszerzeniem”.

### Wyjątki {#files-ignored}

Na dole ekranu kliknij „**Edytuj**” obok „**Wyjątki**”, aby wybrać role i członków, których pliki zawsze przechodzą, maksymalnie 25 dla każdego selektora. Dla kanału lepiej nadaj mu [własną regułę](#files-channels).

## 🌐 Linki {#links}

Ekran **Linki** zbiera wszystko, co dotyczy linków publikowanych w wiadomościach: ich blokowanie, analizę, sortowanie zaproszeń i jedną wspólną listę dozwolonych domen.

Są dwa sposoby działania:

- **[Blokowanie linków](#links-block)**: wszystkie linki są odrzucane, oprócz tych, na które zezwolisz.
- **[Analiza linków](#links-scan)**: linki przechodzą, a RaidProtect usuwa tylko te, które stanowią problem.

Możesz włączyć oba naraz: analiza sprawdza wtedy to, co przepuszcza blokowanie (wykluczone role i kanały, dozwolone domeny).

Aby go otworzyć, kliknij „**Konfiguruj**” obok „**Linki**” w Automodzie.

<Settings start="links" />

### Blokowanie linków {#links-block}

Discord odrzuca przed wysłaniem każdą wiadomość zawierającą link, chyba że prowadzi on do jednej z Twoich [dozwolonych domen](#links-domains). To [gotowa reguła](#rules-catalog) „**Linki**” z sekcji Wiadomości: ma te same ustawienia (wyjątki, komunikat dla autora, kara) i trafia do Discorda, gdy klikniesz „**Zapisz**”.

GIF z selektora Discorda liczy się jako link. Dodaj `tenor.com` do dozwolonych domen, aby przepuszczać GIF-y.

### Analiza linków {#links-scan}

RaidProtect podąża za każdym opublikowanym linkiem aż do celu, nawet jeśli jest skrócony lub zapisany bez `https://`, i porównuje go z listami złośliwych stron. Edytowane wiadomości też są sprawdzane. Analiza jest domyślnie wyłączona:

1. Na ekranie Linki kliknij „**Konfiguruj**” obok „**Analiza linków**”.
2. Włącz ją przełącznikiem w prawym górnym rogu.
3. W „**Usuwane linki**” zaznacz, co RaidProtect ma usuwać.
4. W „**Działanie**” wybierz, co ma się stać potem.

<Settings start="linkScan" />

| Typ linku | Co obejmuje | Na początku |
| --- | --- | --- |
| **Niebezpieczne linki** | Phishing, oszustwa, wirusy lub IP loggery, które zapisują adres IP członków. | Usuwane |
| **Podejrzane linki** | Podszywają się pod znaną stronę lub przekierowują w nietypowy sposób. Bez dowodu: strona może być uczciwa. | Zgłaszane |
| **Strony dla dorosłych** | Pornografia i erotyka. | Przechodzą |
| **Strony szokujące (gore)** | Prawdziwa przemoc, obrażenia. | Przechodzą |
| **Gry hazardowe** <span className="badge-premium">Premium</span> | Kasyna i zakłady online. | Przechodzą |
| **Strony randkowe** <span className="badge-premium">Premium</span> | Tinder, Badoo, Meetic i inne strony randkowe. | Przechodzą |
| **Piractwo** <span className="badge-premium">Premium</span> | Filmy, seriale, gry i programy udostępniane nielegalnie. | Przechodzą |
| **Skrócone linki i przekierowania** <span className="badge-premium">Premium</span> | bit.ly i podobne albo link, który prowadzi do innej strony. | Przechodzą |

Niebezpieczny lub podejrzany link, który odznaczysz, nadal jest zgłaszany Twojemu zespołowi. Strony dla dorosłych i strony szokujące pozostają dozwolone na kanałach 18+. Skrócony link jest zawsze sprawdzany aż do celu: jeśli prowadzi do niebezpiecznej strony, jest traktowany jak niebezpieczny link, bez Premium.

### Działanie {#links-action}

Działanie dotyczy wszystkich zaznaczonych linków:

- „**Tylko usunięcie wiadomości**”: wiadomość znika, bez kary.
- „**Usuń i wyślij alert**”: wiadomość znika, a Twój zespół wybiera karę z [alertu](#links-alerts).
- **Kara**: wiadomość znika, a jej autor jest karany automatycznie, na wybrany przez Ciebie czas. Członek dostaje co najwyżej jedną karę na minutę.

Autor usuniętej wiadomości dostaje o tym informację na kanale: krótką wiadomość, usuwaną po 8 sekundach. Możesz ją wyłączyć w „**Alerty**”.

### Alerty {#links-alerts}

Każdy alert to [zgłoszenie](./reports.md): pokazuje link, adres, do którego prowadzi, i powód. Twój zespół podejmuje je, wybiera karę, usuwa wiadomość przyciskiem „**Usuń wiadomość**” albo przepuszcza tę stronę w przyszłości przyciskiem „**Zezwól na tę domenę**”.

Usunięcie wiadomości wymaga uprawnienia **Zarządzaj wiadomościami**, a zezwolenie na domenę uprawnienia **Zarządzaj serwerem**.

Alerty trafiają na Twój [kanał zgłoszeń](./reports.md#config-channel), a jeśli go nie masz, do logów moderacji. Kliknij „**Edytuj**” obok „**Alerty**”, aby wybrać inny kanał, rolę do oznaczenia albo nie oznaczać nikogo. Wzmianka jest wysyłana co najwyżej raz na 5 minut.

### Dozwolone domeny {#links-domains}

Jedna lista obowiązuje dla blokowania i dla analizy, łącznie z subdomenami. Wpisuj domeny w postaci `przyklad.pl`, po jednej w wierszu lub oddzielone przecinkami. Każda zmiana działa od razu.

Analiza nigdy nie usuwa dozwolonej domeny. Jeśli domena znajduje się na liście złośliwych stron, dostajesz alert. Jeśli przekierowuje na inną stronę, sprawdzany jest cel przekierowania.

**Limity:** 25 domen, 100 z [Premium](/pl/premium).

### Zaproszenia {#links-invites}

Zaproszenia Discord ustawia się w [Inne serwery](#servers), a ekran Linki przypomina, co się z nimi dzieje. Gdy „**Blokuj linki**” jest włączone:

- jeśli Inne serwery sortują je za pomocą listy, blokowanie je przepuszcza i decydują Twoje listy;
- w przeciwnym razie są blokowane jak pozostałe linki.

Opcja „**Blokuj też zaproszenia**” w regule Linki odrzuca je wszystkie, nawet te, które Twoje listy akceptują.

### Przetestuj link {#links-test}

Na dole ekranu analizy kliknij „**Przetestuj link**” i wklej adres: RaidProtect sprawdza, dokąd prowadzi, i mówi, co by z nim zrobił, niczego nie usuwając.

### Wyjątki {#links-ignored}

Domyślnie analiza nie sprawdza ani Twojego zespołu (uprawnienia **Zarządzaj serwerem** lub **Zarządzaj wiadomościami**), ani botów. W „**Wyjątki**” możesz ich uwzględnić, oprócz właściciela serwera, i wybrać kanały, role oraz członków, których linki zawsze przechodzą. Bot nigdy nie jest karany, usuwana jest tylko jego wiadomość.

### Ustawienia zaawansowane <span className="badge-premium">Premium</span> {#links-advanced}

Z [Premium](/pl/premium) każdy typ linku ma własne działanie: zgłoś, usuń, usuń i powiadom albo usuń i ukarz. Wybierasz też kategorie dozwolone na kanałach 18+.

## ✉️ Wiadomości {#rules}

Reguły **Wiadomości** blokują w wiadomościach słowa, regexy lub [gotowe reguły](#rules-catalog) RaidProtect. Podobnie jak [Filtry Discorda](#discord), przechodzą przez AutoMod Discorda: wiadomość jest blokowana, zanim zostanie wysłana.

Discord przyjmuje tylko 6 reguł słów na serwer. RaidProtect mieści w nich wszystkie Twoje reguły, do **25 reguł**: „**Miejsce w Discordzie**” pokazuje, ile z 6 jest zajętych, łącznie z regułami innych administratorów lub innych botów. Z [Premium](/pl/premium) RaidProtect [sam stosuje](#rules-raidprotect) reguły, które się tam nie mieszczą.

Aby je otworzyć, kliknij „**Konfiguruj**” obok „**Wiadomości**” w Automodzie.

<Settings start="contentRules" />

### Dodaj regułę {#rules-add}

Wybierz typ reguły w menu „**Dodaj regułę…**”:

| Typ | Co blokuje reguła |
| --- | --- |
| **Lista słów** | Wiadomości, które zawierają jedno ze słów. Jedno słowo lub wyrażenie na linię, każde co najwyżej 60 znaków, i co najwyżej 1 000 słów. Dżokery Discorda są akceptowane: `słowo*` blokuje to, co zaczyna się od „słowo”, a `*słowo*` wszystko, co je zawiera. |
| **Regex** | Wiadomości, w których jeden z regexów znajduje fragment. Jeden regex na linię, co najwyżej 10, każdy co najwyżej 260 znaków, w dialekcie Discorda (Rust): bez asercji w przód lub wstecz i bez odwołań wstecznych. Regex, którego Discord by nie przyjął, jest zgłaszany przed zapisaniem, z fragmentem, który sprawia problem. Dla wprawionych: źle napisany regex blokuje zwykłe wiadomości. Najpierw wypróbuj go na [regex101](https://regex101.com/?flavor=rust). |
| **Wzmianki** | Wzmianki członków i ról wpisane w wiadomości: wszystkie oprócz wybranych albo tylko wybrane (co najwyżej 25 członków i 25 ról). Ping odpowiedzi zawsze przechodzi, a reguła nie dotyczy `@everyone` i `@here`. |
| **Gotowa reguła** | Zobacz [Gotowe reguły](#rules-catalog). |

Reguła słów może też dostać regexy, i odwrotnie: jej ekran ma linię „**Zablokowane słowa**” i linię „**Regex**”, a reguła blokuje wiadomość, gdy tylko jedno z dwojga coś znajdzie. Zalecany jest **przykład** wiadomości do zablokowania: zobacz [Sprawdzanie](#rules-checks).

Serwer ma co najwyżej 25 reguł dla wiadomości. Aby dodać kolejną, usuń inną.

### Gotowe reguły {#rules-catalog}

RaidProtect pisze i utrzymuje te reguły za Ciebie:

| Reguła | Co blokuje |
| --- | --- |
| **Natywne emoji** | Emoji Unicode (😀, 🎉…), łącznie z flagami. Niestandardowe emoji serwerów przechodzą, podobnie jak te, które dodasz w „**Dozwolone emoji**”. |
| **Dozwolone alfabety** | Wiadomości napisane innym alfabetem niż wybrane (łaciński, cyrylica, grecki, hebrajski, arabski, koreański, japoński, chiński, tajski, indyjski). Cyfry, interpunkcja i emoji zawsze przechodzą. |
| **Zalgo** | Tekst przeładowany nałożonymi na siebie znakami diakrytycznymi, który wchodzi na sąsiednie wiadomości. |
| **Niewidoczne znaki** | Niewidoczne spacje, które służą do omijania filtrów lub wysyłania pustych wiadomości. |
| **Linki** | Wiadomości, które zawierają link, w tym ukryte linki oraz linki bez `https://` do rozszerzeń domen najczęściej używanych w oszustwach (`.top`, `.cfd`, `.sbs`, `.xin`…). Włącza się ją także z ekranu [Linki](#links-block) i uwzględnia ona Twoje [dozwolone domeny](#links-domains). |
| **Zaproszenia** | Wszystkie zaproszenia Discord, oprócz własnego adresu Twojego serwera. Włącza się ją także trybem „**Wszystkie odrzucone**” w [Innych serwerach](#servers-working). |
| **Formatowanie** | Wybrane formatowanie: duże nagłówki, mały tekst, cytaty, listy, bloki kodu, spoilery, ukryte linki. |

Gdy reguła ma nową wersję, mówi o tym jej linia „**Wersja**”. Bez Premium kliknij „**Zaktualizuj**”. Z [Premium](/pl/premium) reguła sama przechodzi na najnowszą wersję.

### Ustawienia reguły {#rules-settings}

Kliknij regułę w „**Edytuj regułę…**”, aby ustawić:

| Ustawienie | Działanie |
| --- | --- |
| „**Dozwolone słowa i wyjątki**” | Dozwolone słowa nigdy nie uruchamiają reguły, nawet jeśli zawierają zablokowane słowo: co najwyżej 100, każde co najwyżej 60 znaków, dżokery `*` są akceptowane. Reguły Zalgo, Niewidoczne znaki i Formatowanie ich nie mają. Wyjątki to role oraz kanały lub kategorie (co najwyżej 25 każdego rodzaju), których wiadomości przechodzą. Kategoria obejmuje wszystkie swoje kanały. Discord przyjmuje 20 ról na regułę: powyżej tej liczby regułę musi [stosować RaidProtect](#rules-raidprotect). Pojedynczego członka nie można wykluczyć. |
| „**Nazwa, komunikat i powód**” | Nazwa reguły, komunikat wyświetlany autorowi zablokowanej wiadomości zamiast komunikatu Discorda oraz powód dołączany do kar. Własny komunikat kosztuje regułę jedną z 6 reguł Discorda, dzieloną tylko z regułami o tym samym komunikacie. |
| „**Kara**” | Kara RaidProtect nakładana, gdy reguła blokuje wiadomość. Nowa reguła zaczyna od timeoutu na 10 minut. „**Brak, tylko zablokowana wiadomość**” nie nakłada kary. Jeśli kilka reguł blokuje tę samą wiadomość, stosowana jest najcięższa kara. |
| „**Przykłady**” | Wiadomości, które reguła musi blokować, oraz inne, podobne, które musi przepuszczać. Co najwyżej 10 na każdej liście. Gdy wiadomość do przepuszczenia zostaje zablokowana, ekran podaje słowo lub regex, które to spowodowały. |

Pod opisem reguły osobna linia mówi, gdzie ona działa: „**Discord, reguła „Wiadomości”**”, „**RaidProtect**” z Premium albo „**Niestosowana**” z powodem (6 reguł Discorda jest zajętych, za dużo wyjątków, wzorzec, którego Discord nie potrafi odczytać).

Gdy 6 reguł Discorda jest zajętych, miejsca przypadają najstarszym regułom. Bez Premium lista to sygnalizuje: wyłącz regułę, która może poczekać, a jej miejsce wróci do następnej przy zapisie. Jeśli przejęta reguła nie znajdzie miejsca, ekran ostrzeże, że oryginał zostanie usunięty z Discorda bez zastąpienia: zrób dla niej miejsce albo usuń ją, aby zachować oryginał.

### Reguły stosowane przez RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

Z [Premium](/pl/premium) regułę, która nie mieści się w Discordzie, stosuje RaidProtect, z tymi samymi słowami, tymi samymi wyjątkami i tą samą karą. Dzieje się tak, gdy:

- 6 reguł słów Discorda jest zajętych;
- reguła wyklucza więcej niż 20 ról;
- Discord nie potrafi odczytać jej wzorca;
- [reguła profilu](#profile-raidprotect) ma własne wyjątki albo reguła profilu serwera należy do administratora lub innego bota.

Discord blokuje wiadomość, zanim zostanie wysłana. RaidProtect usuwa ją tuż po wysłaniu i sprawdza też edytowane wiadomości. Reguły nigdy nie dotyczą członków z uprawnieniem **Administrator** lub **Zarządzaj serwerem**, tak jak w Discordzie.

„**Budżet wykonania**” u góry listy pokazuje, jaką jego część już wykorzystują te reguły. Reguła, która by go przekroczyła, jest odrzucana: uprość ją albo wyłącz inną. Jeśli sprawdzanie reguły stanie się zbyt obciążające, RaidProtect ją wyłącza, a jej ekran o tym informuje: zmień jej wzorzec, aby uruchomić ją ponownie.

Jeśli serwer straci Premium, te reguły zostają zachowane, ale nie są już stosowane.

### Sprawdzanie przed zapisaniem {#rules-checks}

Przed zapisaniem RaidProtect testuje każdą regułę:

- jej przykłady są sprawdzane przy każdej zmianie: musi blokować wiadomości do zablokowania i przepuszczać pozostałe;
- jest wypróbowywana na zwykłych wiadomościach i pseudonimach, w kilku językach. Jeśli zablokowałaby zauważalną ich część, RaidProtect ostrzega Cię przykładami, a powyżej pewnego progu odmawia jej zapisania;
- reguła, która blokowałaby wszystkie wiadomości albo już istnieje jako duplikat, jest odrzucana.

Reguła do poprawienia blokuje zapisanie: ekran mówi, która i dlaczego.

### Zapisz {#rules-save}

Twoje zmiany czekają, dopóki nie klikniesz „**Zapisz**”: wtedy trafiają do Discorda za jednym razem. „**Odrzuć zmiany**” wraca do ostatniej zapisanej wersji. Ekran Automodu przypomina o niezapisanych zmianach i pokazuje, kto je wprowadził.

:::warning
RaidProtect potrzebuje uprawnienia **Zarządzaj serwerem**, aby tworzyć swoje reguły AutoMod, oraz **Moderuj członków**, aby nakładać timeouty.
:::

### Reguły innych administratorów {#rules-adopt}

RaidProtect nie zmienia reguł słów utworzonych przez administratora lub innego bota. Są wymienione w „**Reguły innych administratorów**”.

Wybierz jedną z nich w „**Przejmij regułę…**”, aby zarządzać nią z RaidProtect: staje się jedną regułą, ze swoimi słowami, regexami, wyjątkami i komunikatem, a oryginał jest usuwany po utworzeniu reguł RaidProtect.

## 🔗 Inne serwery {#servers}

Filtr **Inne serwery** kontroluje wszystko, co odsyła do innych serwerów Discord: **zaproszenia**, **przekazane wiadomości**, **linki do kanałów** i **linki do wydarzeń**, a także **tagi serwerów** wyświetlane przez Twoich członków. Blokuje dziką reklamę oraz serwery konkurencyjne lub złośliwe, nie ruszając Twoich partnerów.

### Jak to działa? {#servers-working}

Trzy zachowania ustawia się osobno, każde w jednym z tych trybów:

- „**Wyłączone**”: nic nie jest filtrowane.
- „**Czarna lista**”: serwery z listy są odrzucane, pozostałe przechodzą.
- „**Biała lista**”: przechodzą tylko serwery z listy, wszystkie inne są odrzucane.
- „**Wszystkie odrzucone**”, tylko dla zaproszeń: Discord odrzuca każde zaproszenie przed wysłaniem, bez względu na Twoje listy. To [gotowa reguła](#rules-catalog) „**Zaproszenia**”.

| Zachowanie | Co się dzieje, gdy zostanie odrzucone |
|---|---|
| **Zaproszenie** | Wiadomość z zaproszeniem jest usuwana. Linki `ptb.` i `canary.` też się liczą, a zaproszenia ukryte w embedzie, komponencie lub przekazanej wiadomości są odczytywane, tak jak wiadomości edytowane po fakcie. |
| **Przekazana wiadomość lub link do kanału** | Wiadomość przekazana z tego serwera albo zawierająca link do jednego z jego kanałów lub wydarzeń jest usuwana. |
| **Wyświetlany tag serwera** | Członek trafia do **kwarantanny** z [rolą jail](./sanctions.mdx#jail). Zostaje ona zdjęta, gdy tylko usunie tag. |

Twój własny serwer przechodzi zawsze, przez dowolne ze swoich zaproszeń, a Twój zespół (uprawnienia **Zarządzaj serwerem** lub **Zarządzaj wiadomościami**) nigdy nie jest brany na cel. Zaproszenia i tagi serwerów RaidProtect również zawsze przechodzą.

### Konfiguracja {#servers-config}

1. W Automod kliknij „**Konfiguruj**” obok „**Inne serwery**”.
2. Włącz filtr przełącznikiem w prawym górnym rogu, a potem wybierz tryb dla każdego zachowania.

<Settings start="serverRefs" />

#### Zaproszenia do znajomych i grup <span className="badge-premium">Premium</span> {#servers-private}

Zaproszenie do znajomych lub do grupy prywatnej nie prowadzi do żadnego serwera. Na dole ekranu [list](#servers-lists) selektor „**Zaproszenia do znajomych i grup**” ustawia ich los osobno, gdy tylko tryb „**Zaproszenie**” nie jest ustawiony na „**Wyłączone**”:

- „**Zgodnie z listą**” *(domyślnie)*: przy czarnej liście przechodzą, przy białej są usuwane.
- „**Zawsze dozwolone**”: akceptowane, niezależnie od listy.
- „**Zawsze usuwane**”: usuwane, niezależnie od listy.

Bez Premium zawsze działają zgodnie z listą.

:::tip
Jeśli opuścisz ekran filtra, który został zmieniony, ale nie włączony, RaidProtect zaproponuje jego włączenie przed wyjściem („**Zostaw wyłączony**” jest zaznaczone z góry).
:::

### Kara {#servers-sanction}

Każda odrzucona wiadomość jest usuwana. W „**Kara za usunięte wiadomości**” wybierz dodatkowo karę dla jej autora albo „**Tylko usunięcie wiadomości**”. Dla timeoutu, mute, jail lub bana wybierz też jej czas trwania.

Kara jest nakładana najwyżej raz na minutę dla członka: członek, który wkleja kilka zaproszeń pod rząd, dostaje karę tylko raz.

Jeśli [AutoMod Discorda](./anti-spam.mdx#automod) już zablokował wiadomość, nie ma czego usuwać: naszą karę stosujemy tylko wtedy, gdy jest cięższa niż kara Discorda.

### Wyjątki {#servers-ignored}

Ekran „**Wyjątki**” zbiera to, co filtr zawsze przepuszcza, maksymalnie 25 dla każdego selektora:

- „**Ignorowane kanały i kategorie**”: na przykład Twój kanał partnerstw. Żadna wiadomość z tych kanałów, ich wątków ani z kanałów tych kategorii nie jest usuwana ani karana. Można wybrać także kanały ogłoszeń i fora.
- „**Ignorowane role**”: żadna wiadomość członka, który ma jedną z tych ról, nie jest usuwana ani karana.
- „**Ignorowani członkowie**”: żadna wiadomość tych członków nie jest usuwana ani karana. Przydatne dla członka Twojego zespołu, który publikuje zaproszenia Twoich partnerów, nie mając uprawnienia Zarządzaj wiadomościami.

Kontrola wyświetlanego **tagu serwera** pozostaje aktywna na ignorowanych kanałach: dotyczy członka, a nie kanału, na którym pisze.

### Listy serwerów {#servers-lists}

Listy mają własny ekran: na ekranie filtra kliknij „**Konfiguruj**” obok „**Listy**”. Zbiera on, od góry do dołu, czarną listę i jej dwa przełączniki, białą listę i jej dwa przełączniki, a potem [zaproszenia do znajomych i grup](#servers-private).

Każda lista ma swój selektor, „**Czarna lista**” i „**Biała lista**”, z liczbą serwerów, które zawiera. Drugi selektor pokazuje dalszy ciąg listy po przekroczeniu 25 serwerów.

1. W selektorze listy wybierz „**Dodaj serwery**”.
2. Wklej jedno lub kilka nadal ważnych zaproszeń (np. `discord.gg/przyklad`), oddzielonych przecinkami, spacjami lub znakami nowej linii: z każdego zostaje odczytana nazwa i identyfikator serwera. Sam identyfikator nie jest akceptowany. Nieprawidłowe lub wygasłe zaproszenie jest zgłaszane i nie blokuje pozostałych.

Serwer, który już jest na liście, po prostu zmienia listę. Aby usunąć serwery, zaznacz je w selektorze ich listy.

**Limity:** 25 serwerów na listę, 50 na listę z [Premium](/pl/premium). Bez Premium drugi selektor jest wyszarzony i zapowiada 25 dodatkowych miejsc; serwer, który wraca do wersji darmowej, zachowuje swoje wpisy.

#### Przełączniki list {#servers-switches}

Cztery przełączniki uzupełniają listy, nie zajmując na nich miejsca. Każdy czyta się jak wpis na swojej liście: „**Uwzględnij**” go dodaje, „**Usuń**” go zdejmuje. Pod czarną listą:

- „**Serwery 18+**”: odrzuca zaproszenia do serwera, który Discord oznacza jako 18+.
- „**Serwery poniżej 1 000 członków**”: odrzuca zaproszenia do małych serwerów.

Pod białą listą:

- „**Serwery zweryfikowane**”: akceptuje zaproszenia do serwera zweryfikowanego przez Discord (marki, wydawcy, twórcy) oraz oficjalne serwery Discorda, takie jak Discord Town Hall i Discord Developers.
- „**Serwery powyżej 10 000 członków**”: akceptuje zaproszenia do dużych serwerów.

Przełączniki czarnej listy działają tylko wtedy, gdy „**Zaproszenie**” jest na czarnej liście, a przełączniki białej listy tylko wtedy, gdy jest na białej (serwery zweryfikowane dotyczą też innych zachowań ustawionych na białą listę). Przełącznik bez skutku sygnalizuje to pod swoją nazwą. Przekazane wiadomości, linki do kanałów i tagi zawierają tylko identyfikator serwera: progi liczby członków i 18+ ich nie dotyczą. Twój serwer i serwery RaidProtect przechodzą zawsze.

Z [Premium](/pl/premium) oba progi liczby członków można dostosować: przycisk „**Konfiguruj**” zastępuje „**Uwzględnij**” i otwiera okno, w którym zaznaczasz przełącznik i wpisujesz liczbę członków (do 1 000 000). Jeśli zostawisz puste pole, próg wraca do wartości domyślnej: 1 000 dla małych serwerów i 10 000 dla dużych.

:::tip
Aby zezwolić tylko na zaproszenia swoich partnerów, ustaw „**Zaproszenie**” na „**Biała lista**” i dodaj partnerów do białej listy. Pusta biała lista odrzuca wszystkie zaproszenia do innych serwerów.
:::

### Logi {#servers-logs}

Każda kara i każda kwarantanna są odnotowywane w Twoich [logach moderacji](./moderation.mdx#logs), z danym serwerem i kanałem. Wiadomość usunięta bez kary („**Tylko usunięcie wiadomości**”) też jest odnotowywana. Kary pojawiają się w [historii kar](./sanctions.mdx), z powodami „Odrzucono zaproszenie na serwer”, „Odrzucono zaproszenie do znajomych lub grupy” (Premium), „Odrzucono przekazaną wiadomość, link do kanału lub wydarzenia serwera” albo „Odrzucono tag serwera”.

## 👤 Profile członków {#profile}

Reguły **Profile członków** wychwytują nazwy, które sprawiają problem: symbole pozwalające wskoczyć na górę listy członków, stylizowane litery, inne alfabety albo słowa i regexy według Twojego wyboru. Członek zostaje **objęty kwarantanną przez Discord**: dopóki jego nazwa pasuje, nie może pisać, reagować ani dołączać do kanału głosowego. Kwarantanna kończy się, gdy tylko zmieni nazwę.

Discord przyjmuje tylko **jedną regułę profilu na serwer**, z co najwyżej 10 regexami i 1 000 słów. RaidProtect mieści w niej wszystkie Twoje reguły profili, do **10 reguł**: „**Reguła profilu w Discordzie**” pokazuje zajęte miejsce. Z [Premium](/pl/premium) RaidProtect [sam stosuje](#profile-raidprotect) te, które się tam nie mieszczą.

Aby je otworzyć, kliknij „**Konfiguruj**” obok „**Profile członków**” w Automodzie.

<Settings start="profileRules" />

### Dodaj regułę {#profile-add}

Wybierz typ reguły w menu „**Dodaj regułę…**”:

| Typ | Co wychwytuje reguła |
| --- | --- |
| **Lista słów** | Nazwy, które zawierają jedno ze słów. Te same limity i te same dżokery co dla [wiadomości](#rules-add). |
| **Regex** | Nazwy, w których jeden z regexów znajduje fragment. Co najwyżej 10, w dialekcie Discorda. |
| **Hoisting** | Nazwy zaczynające się od symbolu (`!`, `.`, `(`…), aby wskoczyć na górę listy członków. |
| **Znaki specjalne w nazwie** | Nazwy ze stylizowanych liter (𝓐, Ⓐ, Ａ, ᴀ), które umykają wyszukiwaniu i filtrom. |
| **Dozwolone alfabety w nazwie** | Nazwy w innym alfabecie niż wybrane (łaciński, cyrylica, grecki, hebrajski, arabski, koreański, japoński, chiński, tajski, indyjski). Cyfry, interpunkcja i emoji zawsze przechodzą. |

Ostatnie trzy to gotowe reguły, utrzymywane przez RaidProtect tak jak te dla [wiadomości](#rules-catalog).

### Wykluczone role i rola do zmiany nazwy {#profile-common}

Dwa ustawienia dotyczą wszystkich Twoich reguł profili. Wybierasz je u góry ekranu „**Profile członków**”:

| Ustawienie | Działanie |
| --- | --- |
| „**Wykluczone role**” | Ich członkowie nigdy nie trafiają do kwarantanny z powodu nazwy. Co najwyżej 20 ról. |
| „**Rola zmiany pseudonimu**” | Nadawana członkom w kwarantannie i zabierana, gdy tylko ich nazwa zostanie poprawiona. Z uprawnieniem **Zmień pseudonim** mogą sami poprawić swoją nazwę. „**Utwórz dla mnie**” tworzy rolę, która ma tylko to uprawnienie. |

:::warning
Aby nadać rolę do zmiany nazwy, RaidProtect potrzebuje uprawnienia **Zarządzaj rolami**, a jego rola musi być umieszczona nad rolą do zmiany nazwy. Rola z uprawnieniami moderacyjnymi lub zarządzana przez integrację nigdy nie jest nadawana. Ekran ostrzega, jeśli jest jakiś problem.
:::

### Ustawienia reguły {#profile-settings}

Kliknij regułę w „**Edytuj regułę…**”, aby ustawić jej nazwę, powód, dozwolone słowa, a w przypadku reguły słów lub regexów także przykłady. Reguła słów lub regexów może też nałożyć „**Dodatkową karę**” oprócz kwarantanny, z powodem jako uzasadnieniem. „**Brak, tylko kwarantanna**” nie nakłada kary. Gotowe reguły nakładają kwarantannę, bez kary.

Reguły profili przechodzą przez te same [sprawdzenia](#rules-checks) i ten sam [zapis](#rules-save) co reguły dla wiadomości.

### Automatyczna zmiana pseudonimu <span className="badge-premium">Premium</span> {#profile-rename}

Z [Premium](/pl/premium) RaidProtect może sam poprawić pseudonim członka objętego kwarantanną, co kończy kwarantannę. Przełącznik „**Automatyczna zmiana pseudonimu**” znajduje się na ekranie każdej z trzech gotowych reguł:

| Reguła | Co robi RaidProtect |
| --- | --- |
| **Hoisting** | Usuwa symbole z początku pseudonimu. |
| **Znaki specjalne w nazwie** | Zamienia stylizowane litery na zwykłe. |
| **Dozwolone alfabety w nazwie** | Usuwa litery z innych alfabetów albo przyjmuje inną nazwę członka (nazwę wyświetlaną lub nazwę użytkownika). |

Pseudonim członka zmienia się dopiero wtedy, gdy reguła obejmie go kwarantanną. Jeśli nie da się znaleźć poprawnej nazwy, członek dostaje zamiast tego [rolę do zmiany nazwy](#profile-common).

:::warning
RaidProtect potrzebuje uprawnienia **Zarządzaj pseudonimami**, aby zmienić pseudonim członka. Bez niego automatyczna zmiana jest wstrzymana, a ekran o tym informuje.
:::

### Reguły profilu stosowane przez RaidProtect <span className="badge-premium">Premium</span> {#profile-raidprotect}

Z [Premium](/pl/premium) reguła profilu może mieć własne wykluczone role, oprócz tych wspólnych dla wszystkich reguł: kliknij „**Edytuj**” obok „**Dozwolone słowa i wyjątki**” na ekranie reguły. Discord tego nie potrafi, więc RaidProtect stosuje tę regułę sam, tak jak te, które nie mieszczą się w regule profilu Discorda.

Nazwy członków są sprawdzane przy dołączeniu i przy każdej zmianie. Niedozwolona nazwa obejmuje członka kwarantanną za pomocą [roli jail](./sanctions.mdx#jail), a kwarantanna kończy się, gdy tylko nazwa przestaje sprawiać problem. Bez skonfigurowanej roli jail te reguły nie obejmują nikogo kwarantanną: ekran to sygnalizuje.

### Reguła profilu administratora {#profile-adopt}

Jeśli administrator lub inny bot utworzył już regułę profilu serwera, zajmuje ona jedyne miejsce: Twoje reguły się nie zmieszczą, dopóki istnieje (z Premium [stosuje je RaidProtect](#profile-raidprotect)). Wybierz ją w „**Przejmij regułę…**”: jej słowa i regexy stają się Twoimi regułami, jej wykluczone role stają się wykluczone ze wszystkich Twoich reguł profili, a oryginał jest usuwany przy zapisie, tuż przed utworzeniem reguły RaidProtect.

## 🛡️ Filtry Discorda {#discord}

**Filtry Discorda** to trzy filtry AutoMod Discorda, ustawiane z poziomu RaidProtect. Discord stosuje je sam: wiadomość jest blokowana, zanim zostanie wysłana, i nikt jej nie widzi.

- **Spam wzmianek**: blokuje wiadomość, która wspomina naraz zbyt wielu członków i ról.
- **Spam**: blokuje wiadomości, które Discord rozpoznaje jako spam. Co jest spamem, decyduje wyłącznie Discord.
- **Oznaczone słowa**: blokuje słowa z list, które Discord aktualizuje.

Aby je otworzyć, kliknij „**Konfiguruj**” obok „**Filtry Discorda**” w Automodzie, a potem wybierz filtr. Każdy filtr włączasz jego przełącznikiem. Filtr, który nigdy nie był ustawiany, startuje wyłączony.

:::warning
RaidProtect potrzebuje uprawnienia **Zarządzaj serwerem**, aby tworzyć i zmieniać reguły AutoMod Discorda.
:::

### Spam wzmianek {#discord-mentions}

- „**Wzmianki na wiadomość**”: wybierz co najwyżej 5, 10, 15, 20, 30 lub 50 wzmianek na wiadomość (domyślnie 20) albo kliknij „**Niestandardowy**”, aby podać dowolną liczbę od 1 do 50. Każdy członek i każda rola liczą się raz.
- „**Wykrywanie rajdów wzmianek**”: Discord wykrywa też wzmianki wysyłane seriami w wielu wiadomościach. Jest włączone domyślnie.

### Oznaczone słowa {#discord-words}

- „**Listy Discorda**”: zaznacz listy do blokowania: „**Wulgaryzmy**”, „**Treści seksualne**” i „**Obelgi i wyzwiska**”. Dwie ostatnie są domyślnie zaznaczone.
- „**Dozwolone słowa**”: słowa nigdy niezablokowane, nawet jeśli są na liście. Jedno słowo na linię lub po przecinku, co najwyżej 60 znaków na słowo i co najwyżej 1 000 słów. Dżokery `*` Discorda są akceptowane.
- „**Słowa dozwolone przez RaidProtect**”: słowa, które listy Discorda błędnie blokują w języku serwera. W przypadku francuskiego jedna lista dozwala słowo „retard” („spóźnienie”) i wszystkie jego formy: Discord bierze je za obelgę. Zaznacz ją w oknie dozwolonych słów. RaidProtect dba o aktualność tych list: przechodzą na najnowszą wersję z [Premium](/pl/premium) albo gdy klikniesz „**Zaktualizuj reguły**” bez Premium.
- „**Najczęściej blokowane słowa**” <span className="badge-premium">Premium</span>: 20 słów z list Discorda, które zablokowały najwięcej wiadomości w ciągu ostatnich 30 dni. Wybierz je w „**Dozwól**”, aby dodać je do dozwolonych słów. RaidProtect zachowuje tylko słowo, nigdy wiadomość.

### Ustawienia wspólne {#discord-common}

Każdy filtr ma własne ustawienia:

| Ustawienie | Działanie |
|---|---|
| „**Wyjątki**” | Role (co najwyżej 20) oraz kanały lub kategorie (co najwyżej 25), które filtr przepuszcza. Kategoria obejmuje wszystkie swoje kanały. Discord nie pozwala wykluczyć pojedynczego członka. |
| „**Komunikat dla autora**” | Komunikat, który Discord wyświetla autorowi zablokowanej wiadomości. Zostaw puste, aby nic nie wyświetlać. |
| „**Kanał alertu**” | Kanał, w którym Discord publikuje alert z zablokowaną wiadomością. Bez kanału nie ma alertu. |
| „**Kara**” | Kara RaidProtect nakładana, gdy Discord blokuje wiadomość: ostrzeżenie, timeout (domyślnie 10 minut), wyciszenie, jail, wyrzucenie, softban lub ban. „**Brak, tylko zablokowana wiadomość**” nie nakłada kary. |

Zmiany trafiają do Discorda po zapisaniu.

### Reguły już utworzone w Discordzie {#discord-existing}

Discord przyjmuje tylko jeden filtr każdego typu na serwer. Jeśli ustawiłeś już któryś w ustawieniach serwera, RaidProtect przejmuje go wraz z jego ustawieniami i nazwą: zmienia go, nigdy nie zastępuje.

## Często zadawane pytania {#faq}

### Jak zablokować linki na moim serwerze Discord?

W `/settings` > Ochrona > Automod > Linki włącz „**Blokuj linki**”, dodaj swoje [dozwolone domeny](#links-domains) i zapisz. Aby przepuszczać linki i usuwać tylko niebezpieczne, włącz zamiast tego [analizę linków](#links-scan).

### Czy moi partnerzy nadal mogą udostępniać swoje zaproszenie?

Tak. Dodaj ich do białej listy filtra Inne serwery albo zostaw ich poza czarną listą. Możesz też [zignorować kanał](#servers-ignored), na którym publikujesz partnerstwa.

### Co się dzieje, gdy członek usunie odrzucony tag?

Jego kwarantanna jest zdejmowana automatycznie.

### Czy moderatorzy są filtrowani?

Nie. Członkowie z uprawnieniem Zarządzaj serwerem lub Zarządzaj wiadomościami nigdy nie są brani na cel filtra Inne serwery.
