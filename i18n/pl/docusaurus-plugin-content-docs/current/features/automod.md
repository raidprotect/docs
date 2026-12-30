---
title: "AutoMod Discord: blokuj linki, słowa i obrazy"
heading: "AutoMod: filtruj linki, słowa i obrazy"
sidebar_label: Automod
description: "Blokuj linki, zakazane słowa, zaproszenia i obrazy z oszustwami na swoim serwerze Discord dzięki AutoModowi ustawianemu z poziomu RaidProtect."
keywords: ["wyzwiska", "przekleństwa", "zakazane słowa", "filtr", "blokada słów", "blokada linków", "reklamy", "zaproszenia Discord", "antylink"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Link z [oszustwem](/learn/discord-scams), wyzwisko albo zaproszenie na inny serwer może pojawić się o każdej porze, także wtedy, gdy nie ma żadnego moderatora. **Automod** RaidProtect sam usuwa takie treści własnymi filtrami i filtrami **AutoModa Discorda**, zebranymi na jednym ekranie. Każdy filtr ma własną karę dla autora wiadomości.

<InBrief>

- <BotIcon name="Filter" />**Do czego służy:** blokuje linki, pliki, słowa, zaproszenia i pseudonimy, których nie chcesz.
- <BotIcon name="ScamLens" />**Domyślnie:** filtr [Obrazy](#images) jest włączony. Pozostałe włączasz według potrzeb.
- <BotIcon name="Settings" />**Gdzie go ustawić:** <SettingsPath to={['Ochrona', 'Automod']} />

</InBrief>

## <BotIcon name="Filter" />Jak działa Automod? {#working}

Dwa narzędzia mają prawie taką samą nazwę:

- **AutoMod Discorda** jest wbudowany w Discorda. Blokuje wiadomość **przed wysłaniem**, więc nikt jej nie widzi. RaidProtect tworzy i ustawia jego reguły za Ciebie.
- **Automod RaidProtect** to ekran, który zbiera wszystkie filtry. Dla tych, których Discord nie oferuje, RaidProtect czyta wiadomość i usuwa ją **tuż po wysłaniu**.

Oto filtry, w kolejności, w jakiej widać je na ekranie:

| Filtr | Czego dotyczy | Kto go stosuje |
| --- | --- | --- |
| [Obrazy](#images) | Znane obrazy z oszustwami | RaidProtect |
| [Pliki](#files) | Zabronione rozszerzenia, np. `.exe` | RaidProtect |
| [Linki](#links) | Wszystkie linki albo tylko niebezpieczne | Discord blokuje, RaidProtect analizuje |
| [Wiadomości](#rules) | Słowa, regexy i gotowe reguły | Discord, a RaidProtect z <PremiumTag /> |
| [Inne serwery](#servers) | Zaproszenia, przekazane wiadomości i tagi serwerów | RaidProtect albo Discord, gdy wszystkie zaproszenia są odrzucane |
| [Profile członków](#profile) | Problematyczne pseudonimy | Discord, a RaidProtect z <PremiumTag /> |
| [Filtry Discorda](#discord) | Spam, spam wzmianek i oznaczone słowa | Discord |

## <BotIcon name="Settings" />Konfiguracja Automoda {#config}

1. Uruchom [komendę `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Ochrona**”.
3. Kliknij „**Konfiguruj**” obok „**Automod**”.
4. Kliknij „**Konfiguruj**” obok filtra, który chcesz ustawić.

<Settings start="automod" />

Dopóki filtr jest wyłączony, przypomina o tym dół jego ekranu: „**Filtr jest wyłączony**: powyższe reguły nie obowiązują”, z przyciskiem „**Włącz**”. Jeśli wyjdziesz z ekranu filtra, który zmieniłeś, ale nie włączyłeś, RaidProtect zaproponuje włączenie go przed wyjściem („**Zostaw wyłączony**” jest zaznaczone domyślnie).

## <BotIcon name="ScamLens" />Obrazy z oszustwami {#images}

Filtr **Obrazy** jest **domyślnie włączony**, bez żadnej konfiguracji.

<FeatureCard icon="ScamLens" to="/docs/features/scam-images">

ScamLens usuwa znane obrazy z oszustwami (oszustwa kryptowalutowe, fałszywe giveaway'e, fałszywe promocje kasyn) i karze ich autora. Zobacz, jak działa, jak wybrać karę i jak wygląda katalog obrazów.

</FeatureCard>

## <BotIcon name="Rules" />Rozszerzenia plików {#files}

Filtr **Rozszerzenia plików** usuwa pliki z zabronionym rozszerzeniem. Możesz blokować wybrane rozszerzenia (czarna lista) albo dopuszczać tylko wybrane (biała lista), na całym serwerze lub kanał po kanale.

- Twój zespół (uprawnienia **Zarządzaj serwerem** lub **Zarządzaj wiadomościami**) nigdy nie jest sprawdzany.
- Liczą się też pliki z przekazanej wiadomości.
- Wątek stosuje reguły swojego kanału.

### Konfiguracja {#files-config}

<SettingsPath to={['Ochrona', 'Automod', 'Pliki']} />

1. Włącz filtr przełącznikiem w prawym górnym rogu.
2. W „**Cały serwer**” wybierz tryb: „**Wyłączone**”, „**Czarna lista**” albo „**Biała lista**”.
3. Zaznacz **grupy**: Pliki wykonywalne, Obrazy, Filmy, Audio, Archiwa, Dokumenty.
4. W razie potrzeby wpisz inne rozszerzenia oddzielone przecinkami, na przykład `exe, msi`. Kropka jest opcjonalna.

Jedna reguła przyjmuje najwyżej 50 własnych rozszerzeń, poza grupami.

<Settings start="files" />

:::warning
Biała lista bez rozszerzeń nie przyjmuje żadnego pliku: każdy wysłany plik jest usuwany.
:::

### Reguły dla kanałów i kategorii {#files-channels}

Selektor „**Dodaj, zmień lub usuń kanał**” służy do wszystkiego:

- **Dodanie reguły**: wybierz „**Dodaj kanał**”, a potem kanał, wątek lub kategorię. Reguła kategorii obowiązuje we wszystkich jej kanałach.
- **Zmiana reguły**: wybierz kanał, który ma już ustawienia.
- **Usunięcie reguły**: wybierz tryb „**Usuń**”.

Reguły się sumują: rozszerzenie, którego żadna reguła nie wymienia, przechodzi przez wszystkie reguły. Jeśli kilka reguł wymienia to samo rozszerzenie, decyduje **ta najbardziej szczegółowa**: kanał, potem kategoria, potem serwer. Na przykład `.exe` dozwolony na kanale przechodzi mimo czarnej listy serwera.

| | Darmowe | <PremiumTag /> |
|---|---|---|
| **Reguły dla kanałów** | 1 (pierwszy ustawiony kanał) | 20 kanałów lub kategorii |
| **Reguła kategorii** | Nie | Tak |

Bez Premium nadmiarowe reguły są zachowane, ale nieaktywne.

### Uszkodzone pliki {#files-disguised}

Plik przemianowany tak, by udawał obraz lub film (`.exe` przemianowany na `.png`), jest rozpoznawany: Discord nie potrafi odczytać go jako prawdziwego obrazu.

Biała lista zawsze go odrzuca. Opcja „**Zawsze odrzucaj uszkodzone pliki**” usuwa go też na wszystkich kanałach, nawet bez białej listy.

### Kara {#files-sanction}

Każdy odrzucony plik jest usuwany razem z wiadomością. W „**Kara za usunięte wiadomości**” wybierz dodatkowo karę dla jej autora albo „**Tylko usunięcie wiadomości**”. Kara jest nakładana najwyżej raz na minutę dla członka.

Każda usunięta wiadomość jest zapisywana w [logach moderacji](./moderation.mdx#logs), razem z plikiem, kanałem i rozszerzeniem, którego dotyczy. Kary pojawiają się w [historii kar](./sanctions.mdx) z powodem „Plik z zabronionym rozszerzeniem”.

### Wyjątki {#files-ignored}

Na dole ekranu kliknij „**Edytuj**” obok „**Wyjątki**”, aby wybrać role i członków, których pliki zawsze przechodzą, maksymalnie 25 dla każdego selektora. Dla kanału lepiej nadaj mu [własną regułę](#files-channels).

## <BotIcon name="Search" />Linki {#links}

Ekran **Linki** zbiera wszystko, co dotyczy linków wysyłanych w wiadomościach. Są dwa sposoby:

- **[Blokowanie linków](#links-block)**: wszystkie linki są odrzucane, poza tymi, które dozwolisz.
- **[Analiza linków](#links-scan)**: linki przechodzą, a RaidProtect usuwa tylko te problematyczne.

Możesz włączyć oba: analiza sprawdza wtedy to, co przepuszcza blokowanie (wyjęte spod reguł role i kanały, dozwolone domeny). Jedna lista [dozwolonych domen](#links-domains) obowiązuje dla obu.

<SettingsPath to={['Ochrona', 'Automod', 'Linki']} />

<Settings start="links" />

### Blokowanie linków {#links-block}

Discord odrzuca każdą wiadomość z linkiem jeszcze przed wysłaniem, poza linkami do Twoich [dozwolonych domen](#links-domains) i [stron z GIF-ami](#links-gifs).

To [gotowa reguła](#rules-catalog) „**Linki**” z ekranu Wiadomości: ma te same ustawienia (wyjątki, komunikat dla autora, kara) i trafia do Discorda po kliknięciu „**Zapisz**”.

#### GIF-y {#links-gifs}

GIF wybrany w Discordzie to tak naprawdę link. Dlatego reguła przepuszcza **Tenor**, **Klipy**, **Giphy** i **Imgur**. Aby zablokować którąś z tych stron, odznacz ją w „**Dozwolone strony z GIF-ami i obrazami**”, a potem zapisz.

### Analiza linków {#links-scan}

RaidProtect podąża za każdym wysłanym linkiem aż do celu, nawet skróconym albo wpisanym bez `https://`, i porównuje go z listami złośliwych stron. Edytowane wiadomości też są sprawdzane. Analiza jest domyślnie wyłączona.

<SettingsPath to={['Ochrona', 'Automod', 'Linki', 'Analiza linków']} />

1. Włącz analizę przełącznikiem w prawym górnym rogu.
2. W „**Usuwane linki**” zaznacz, co RaidProtect ma usuwać.
3. W „**Działanie**” wybierz, co dzieje się dalej.

<Settings start="linkScan" />

| Typ linku | Co obejmuje | Na początku |
| --- | --- | --- |
| **Niebezpieczne linki** | Phishing, oszustwa, wirusy lub IP loggery, które zapisują adres IP członków. | Usuwane |
| **Podejrzane linki** | Naśladują znaną stronę albo dziwnie przekierowują. Bez dowodu: strona może być uczciwa. | Zgłaszane |
| **Strony dla dorosłych** | Pornografia i erotyka. | Przechodzą |
| **Strony szokujące (gore)** | Prawdziwa przemoc, obrażenia. | Przechodzą |
| **Gry hazardowe** <PremiumTag /> | Kasyna i zakłady online. | Przechodzą |
| **Strony randkowe** <PremiumTag /> | Tinder, Badoo, Meetic i inne serwisy randkowe. | Przechodzą |
| **Piractwo** <PremiumTag /> | Filmy, seriale, gry i programy udostępniane nielegalnie. | Przechodzą |
| **Skrócone linki i przekierowania** <PremiumTag /> | bit.ly i inne albo link, który prowadzi na inną stronę. | Przechodzą |

- Niebezpieczny lub podejrzany link, który **odznaczysz**, nadal jest zgłaszany Twojemu zespołowi.
- Strony dla dorosłych i szokujące są nadal dozwolone na **kanałach 18+**.
- **Skrócony link** jest zawsze rozwijany: jeśli prowadzi na niebezpieczną stronę, jest traktowany jak niebezpieczny link, bez Premium.

### Działanie {#links-action}

Działanie dotyczy wszystkich zaznaczonych linków:

- „**Tylko usunięcie wiadomości**”: wiadomość znika, bez kary.
- „**Usuń i wyślij alert**”: wiadomość znika, a Twój zespół wybiera karę z poziomu [alertu](#links-alerts).
- **Kara**: wiadomość znika, a jej autor dostaje karę automatycznie, na wybrany przez Ciebie czas. Członek dostaje najwyżej jedną karę na minutę.

Autor usuniętej wiadomości dostaje o tym informację na kanale: krótką wiadomość, usuwaną po 8 sekundach. Możesz ją wyłączyć w „**Alerty**”.

### Alerty {#links-alerts}

Każdy alert to [zgłoszenie](./reports.md): pokazuje link, adres, do którego prowadzi, i powód. Twój zespół je przejmuje, a potem może:

- wybrać karę;
- usunąć wiadomość przyciskiem „**Usuń wiadomość**” (uprawnienie **Zarządzaj wiadomościami**);
- przepuszczać tę stronę w przyszłości przyciskiem „**Zezwól na tę domenę**” (uprawnienie **Zarządzaj serwerem**).

Alerty trafiają na Twój [kanał zgłoszeń](./reports.md#config-channel), a jeśli go nie masz, do logów moderacji. Kliknij „**Edytuj**” obok „**Alerty**”, aby wybrać inny kanał, rolę do oznaczenia albo nie oznaczać nikogo. Wzmianka jest wysyłana co najwyżej raz na 5 minut.

### Dozwolone domeny {#links-domains}

Ta sama lista obowiązuje dla blokowania i analizy, razem z poddomenami. Wpisuj domeny w postaci `przyklad.pl`, po jednej w wierszu lub oddzielone przecinkami. Każda zmiana działa od razu.

Analiza nigdy nie usuwa dozwolonej domeny, ale pozostaje czujna:

- jeśli domena jest na liście złośliwych stron, dostajesz alert;
- jeśli przekierowuje na inną stronę, sprawdzany jest cel.

**Limity:** 25 domen, 100 z <PremiumTag />.

### Zaproszenia {#links-invites}

Zaproszenia Discorda ustawia się w [Inne serwery](#servers), a ekran Linki przypomina, co się z nimi dzieje. Gdy „**Blokuj linki**” jest włączone:

- jeśli Inne serwery sortuje je według listy, blokowanie je przepuszcza, a decydują Twoje listy;
- w przeciwnym razie są blokowane jak pozostałe linki.

Opcja „**Blokuj też zaproszenia**” w regule Linki odrzuca je wszystkie, nawet te, które Twoje listy akceptują.

### Przetestuj link {#links-test}

Na dole ekranu analizy kliknij „**Przetestuj link**” i wklej adres: RaidProtect podąży za nim i powie, co by z nim zrobił, niczego nie usuwając.

### Wyjątki {#links-ignored}

Domyślnie analiza nie sprawdza ani Twojego zespołu (uprawnienia **Zarządzaj serwerem** lub **Zarządzaj wiadomościami**), ani botów. W „**Wyjątki**” możesz:

- włączyć ich do sprawdzania, z wyjątkiem właściciela serwera;
- wybrać kanały, role i członków, których linki zawsze przechodzą.

Bot nigdy nie dostaje kary, usuwana jest tylko jego wiadomość.

### Ustawienia zaawansowane <span className="badge-premium">Premium</span> {#links-advanced}

Z <PremiumTag /> każdy typ linku ma własne działanie: zgłoszenie, usunięcie, usunięcie z alertem albo usunięcie z karą. Wybierasz też tematy dozwolone na kanałach 18+.

## <BotIcon name="Custom" />Wiadomości {#rules}

Reguły **Wiadomości** blokują słowa, regexy (wzorce tekstu) albo [gotowe reguły](#rules-catalog) RaidProtect. Tak jak [Filtry Discorda](#discord), przechodzą przez AutoMod Discorda: wiadomość jest blokowana, zanim zostanie wysłana.

Discord przyjmuje tylko **6 reguł słów na serwer**. RaidProtect mieści w nich wszystkie Twoje reguły, do **25 reguł**. „**Miejsce w Discordzie**” pokazuje, ile z tych 6 jest zajętych, także przez innych administratorów i inne boty. Z <PremiumTag /> RaidProtect [sam stosuje](#rules-raidprotect) reguły, które się tam nie mieszczą.

<SettingsPath to={['Ochrona', 'Automod', 'Wiadomości']} />

<Settings start="contentRules" />

### Dodaj regułę {#rules-add}

Wybierz typ reguły w menu „**Dodaj regułę…**”:

| Typ | Co blokuje reguła |
| --- | --- |
| **Lista słów** | Wiadomości zawierające jedno ze słów lub wyrażeń, po jednym w wierszu. |
| **Regex** | Wiadomości, w których któryś regex znajduje fragment, jeden regex w wierszu. Dla wprawionych: źle napisany regex blokuje zwykłe wiadomości. |
| **Wzmianki** | Wzmianki członków i ról wpisane w wiadomości: wszystkie poza wybranymi albo tylko wybrane. |
| **Gotowa reguła** | Zobacz [Gotowe reguły](#rules-catalog). |

- **Dżokery:** `słowo*` blokuje to, co zaczyna się od „słowo”, a `*słowo*` wszystko, co je zawiera.
- **Słowa i regexy razem:** reguła słów może też przyjmować regexy, i odwrotnie. Jej ekran ma wiersz „**Zablokowane słowa**” i wiersz „**Regex**”, a wiadomość jest blokowana, gdy tylko jedno z nich coś znajdzie.
- **Wzmianki:** ping odpowiedzi zawsze przechodzi, a `@everyone` i `@here` nie są objęte.
- **Przykład:** zalecamy dodać wiadomość do zablokowania, na potrzeby [sprawdzeń](#rules-checks).

Po przekroczeniu 25 reguł wiadomości usuń jedną, aby dodać następną.

<details>
<summary>Limity reguł i składnia regexów</summary>

| Element | Limit |
| --- | --- |
| **Zablokowane słowa** | 1000 na regułę, każde najwyżej 60 znaków |
| **Regex** | 10 na regułę, każdy najwyżej 260 znaków |
| **Członkowie i role reguły Wzmianki** | 25 członków i 25 ról |
| **Dozwolone słowa** | 100 na regułę, każde najwyżej 60 znaków |
| **Wyjątki** | 25 ról i 25 kanałów lub kategorii |
| **Przykłady** | 10 wiadomości do zablokowania i 10 do przepuszczenia |

Regexy pisze się w dialekcie Discorda (Rust): bez asercji wyprzedzających i wstecznych oraz bez odwołań wstecznych. Najpierw wypróbuj je na [regex101](https://regex101.com/?flavor=rust). Regex, który Discord by odrzucił, jest zgłaszany przed zapisem, razem z problematycznym fragmentem.

</details>

### Gotowe reguły {#rules-catalog}

RaidProtect pisze i utrzymuje te reguły za Ciebie:

| Reguła | Co blokuje |
| --- | --- |
| **Natywne emoji** | Emoji Unicode (😀, 🎉…), łącznie z flagami. Niestandardowe emoji serwerów przechodzą, podobnie jak te, które dodasz w „**Dozwolone emoji**”. |
| **Dozwolone alfabety** | Wiadomości napisane innym alfabetem niż wybrane (łaciński, cyrylica, grecki, hebrajski, arabski, koreański, japoński, chiński, tajski, indyjski). Cyfry, interpunkcja i emoji zawsze przechodzą. |
| **Zalgo** | Tekst przeładowany nałożonymi na siebie znakami diakrytycznymi, który wchodzi na sąsiednie wiadomości. |
| **Niewidoczne znaki** | Niewidoczne spacje, które służą do omijania filtrów lub wysyłania pustych wiadomości. |
| **Linki** | Wiadomości zawierające link, także ukryty, oraz linki wpisane bez `https://` do rozszerzeń domen najczęściej używanych w oszustwach (`.top`, `.cfd`, `.sbs`, `.xin`…). |
| **Zaproszenia** | Wszystkie zaproszenia Discorda, poza własnym adresem Twojego serwera. |
| **Formatowanie** | Wybrane formatowanie: duże nagłówki, mały tekst, cytaty, listy, bloki kodu, spoilery, ukryte linki. |

Dwie z tych reguł włącza się też w innych miejscach Automoda:

- **Linki**, z ekranu [Linki](#links-block). Stosuje Twoje [dozwolone domeny](#links-domains) i przepuszcza [GIF-y](#links-gifs), chyba że odznaczysz ich stronę.
- **Zaproszenia**, w trybie „**Wszystkie odrzucone**” z [Inne serwery](#servers-working).

Gdy reguła ma nową wersję, mówi o tym jej wiersz „**Wersja**”. Bez Premium kliknij „**Zaktualizuj**”. Z <PremiumTag /> reguła sama przechodzi na najnowszą wersję.

### Ustawienia reguły {#rules-settings}

Kliknij regułę w „**Edytuj regułę…**”, aby ustawić:

| Ustawienie | Działanie |
| --- | --- |
| „**Dozwolone słowa & Wyjątki**” | Słowa, role i kanały, które reguła przepuszcza. |
| „**Nazwa, komunikat i powód**” | Nazwa reguły, komunikat wyświetlany autorowi zablokowanej wiadomości zamiast komunikatu Discorda oraz powód dołączany do kar. |
| „**Kara**” | Kara RaidProtect nakładana, gdy reguła blokuje wiadomość. Nowa reguła zaczyna od 10-minutowego timeoutu. „**Brak, tylko zablokowana wiadomość**” nie nakłada kary. |
| „**Przykłady**” | Wiadomości, które reguła ma blokować, i inne, podobne, które ma przepuszczać. Gdy wiadomość do przepuszczenia zostaje zablokowana, ekran wskazuje słowo lub regex, który za to odpowiada. |

- **Dozwolone słowa:** nigdy nie uruchamiają reguły, nawet jeśli zawierają zablokowane słowo. Dżokery `*` są akceptowane. Reguły Zalgo, Niewidoczne znaki i Formatowanie ich nie mają.
- **Wyjątki:** wybierz role oraz kanały lub kategorie, po najwyżej 25 każdego rodzaju. Kategoria obejmuje wszystkie swoje kanały. Pojedynczego członka nie można wyłączyć spod reguły. Discord przyjmuje 20 ról na regułę: powyżej tego reguła musi być [stosowana przez RaidProtect](#rules-raidprotect).
- **Komunikat własny reguły:** kosztuje jedną z 6 reguł Discorda, dzieloną tylko z regułami, które mają ten sam komunikat.
- **Kilka reguł na tę samą wiadomość:** obowiązuje najcięższa kara.

### Gdzie reguła jest stosowana {#rules-placement}

Pod opisem reguły mówi o tym jeden wiersz:

- „**Discord, reguła „Wiadomości”**”: stosuje ją Discord.
- „**RaidProtect**”: stosuje ją RaidProtect, z <PremiumTag />.
- „**Niestosowana**”, z powodem: 6 reguł Discorda jest zajętych, jest za dużo wyjątków albo wzorzec jest dla Discorda nieczytelny.

Gdy 6 reguł Discorda jest zajętych, miejsca dostają najstarsze reguły. Bez Premium lista o tym informuje: wyłącz regułę, która może poczekać, a jej miejsce przy zapisie przejdzie do następnej.

### Reguły stosowane przez RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

<PremiumCard only compact>

Reguła, która nie mieści się w Discordzie, jest stosowana przez RaidProtect, z tymi samymi słowami, wyjątkami i karą. Tak jest, gdy:

- 6 reguł słów Discorda jest zajętych;
- reguła wyłącza spod działania ponad 20 ról;
- Discord nie potrafi odczytać jej wzorca;
- [reguła profilu](#profile-raidprotect) ma własne wyjątki albo reguła profilu serwera należy do administratora lub innego bota.

Discord blokuje wiadomość, zanim zostanie wysłana. RaidProtect usuwa ją tuż po wysłaniu i sprawdza też edytowane wiadomości. Reguły nigdy nie dotyczą członków z uprawnieniem **Administrator** lub **Zarządzaj serwerem**, tak jak w Discordzie.

„**Budżet wykonania**”, na górze listy, pokazuje, jaką część zajmują już te reguły. Reguła, która by go przekroczyła, jest odrzucana: uprość ją albo wyłącz inną. Jeśli reguła staje się zbyt ciężka do sprawdzania, RaidProtect ją wyłącza, a jej ekran o tym informuje: zmień jej wzorzec, aby ją uruchomić ponownie.

Jeśli serwer straci Premium, te reguły zostają zachowane, ale nie są już stosowane.

</PremiumCard>

### Sprawdzanie przed zapisaniem {#rules-checks}

Przed zapisem RaidProtect testuje każdą regułę:

- **Na Twoich przykładach**, przy każdej zmianie: reguła musi blokować wiadomości do zablokowania i przepuszczać pozostałe.
- **Na zwykłych wiadomościach i pseudonimach**, w wielu językach. Jeśli reguła zablokowałaby ich zauważalną część, RaidProtect ostrzega przykładami, a powyżej pewnej granicy odmawia zapisu.
- **W zestawieniu z innymi regułami**: reguła, która zablokowałaby wszystkie wiadomości albo już istnieje, jest odrzucana.

Reguła do poprawienia blokuje zapis: ekran mówi, która i dlaczego.

### Zapisz {#rules-save}

Zmiany czekają, dopóki nie klikniesz „**Zapisz**”: wtedy trafiają do Discorda jednym ruchem. „**Odrzuć zmiany**” wraca do ostatniej zapisanej wersji. Ekran Automoda przypomina o niezapisanych zmianach i pokazuje, kto je wprowadził.

:::warning
RaidProtect potrzebuje uprawnienia **Zarządzaj serwerem**, aby tworzyć swoje reguły AutoMod, oraz **Moderuj członków**, aby nakładać timeouty.
:::

### Reguły innych administratorów {#rules-adopt}

RaidProtect nie zmienia reguł słów utworzonych przez administratora lub innego bota. Są wymienione w „**Reguły innych administratorów**”.

Wybierz jedną w „**Przejmij regułę…**”, aby zarządzać nią z poziomu RaidProtect: staje się jedną regułą, ze swoimi słowami, regexami, wyjątkami i komunikatem, a oryginał jest usuwany po utworzeniu reguł RaidProtect.

Jeśli przejęta reguła nie znajdzie miejsca w Discordzie, ekran ostrzega, że oryginał zostanie usunięty bez zastąpienia: zrób dla niej miejsce albo usuń ją z przejmowania, aby zachować oryginał.

## <BotIcon name="Invite" />Inne serwery {#servers}

Filtr **Inne serwery** kontroluje wszystko, co odsyła do innych serwerów Discord: **zaproszenia**, **przekazane wiadomości**, **linki do kanałów** i **linki do wydarzeń**, a także **tagi serwerów** wyświetlane przez Twoich członków. Blokuje dziką reklamę oraz serwery konkurencyjne lub złośliwe, nie ruszając Twoich partnerów.

### Jak to działa? {#servers-working}

Trzy zachowania ustawia się osobno:

| Zachowanie | Co się dzieje, gdy zostanie odrzucone |
|---|---|
| **Zaproszenie** | Wiadomość z zaproszeniem jest usuwana. |
| **Przekazana wiadomość lub link do kanału** | Wiadomość przekazana z tego serwera albo zawierająca link do jednego z jego kanałów lub wydarzeń jest usuwana. |
| **Wyświetlany tag serwera** | Członek trafia do **kwarantanny** z [rolą jail](./sanctions.mdx#jail). Zostaje ona zdjęta, gdy tylko usunie tag. |

Każde działa w jednym z tych trybów:

| Tryb | Skutek |
|---|---|
| „**Wyłączone**” | Nic nie jest filtrowane. |
| „**Czarna lista**” | Serwery z listy są odrzucane, pozostałe przechodzą. |
| „**Biała lista**” | Przechodzą tylko serwery z listy, wszystkie inne są odrzucane. |
| „**Wszystkie odrzucone**”, tylko dla zaproszeń | Discord odrzuca każde zaproszenie przed wysłaniem, bez względu na Twoje listy. To [gotowa reguła](#rules-catalog) „**Zaproszenia**”. |

**Co jest czytane.** Linki zaproszeń `ptb.` i `canary.` też się liczą. Zaproszenia ukryte w embedzie, komponencie lub przekazanej wiadomości są czytane, podobnie jak wiadomości edytowane po fakcie.

**Co zawsze przechodzi.** Twój własny serwer, przez dowolne z jego zaproszeń, oraz zaproszenia i tagi serwerów RaidProtect. Twój zespół (uprawnienia **Zarządzaj serwerem** lub **Zarządzaj wiadomościami**) nigdy nie jest sprawdzany.

### Konfiguracja {#servers-config}

<SettingsPath to={['Ochrona', 'Automod', 'Inne serwery']} />

Włącz filtr przełącznikiem w prawym górnym rogu, a potem wybierz tryb dla każdego zachowania.

<Settings start="serverRefs" />

:::tip
Aby zezwolić tylko na zaproszenia swoich partnerów, ustaw „**Zaproszenie**” na „**Biała lista**” i dodaj partnerów do białej listy. Pusta biała lista odrzuca wszystkie zaproszenia do innych serwerów.
:::

### Listy serwerów {#servers-lists}

<SettingsPath to={['Ochrona', 'Automod', 'Inne serwery', 'Listy']} />

Ten ekran zbiera, od góry do dołu, czarną listę i jej dwa [przełączniki](#servers-switches), białą listę i jej dwa przełączniki, a potem [zaproszenia do znajomych i grup](#servers-private). Każda lista ma swój selektor, „**Czarna lista**” i „**Biała lista**”, z liczbą serwerów, które zawiera.

1. W selektorze listy wybierz „**Dodaj serwery**”.
2. Wklej jedno lub kilka jeszcze ważnych zaproszeń (np. `discord.gg/przyklad`), oddzielonych przecinkami, spacjami lub znakami nowego wiersza.

RaidProtect odczytuje z nich nazwę i identyfikator każdego serwera. Samego identyfikatora nie przyjmuje. Nieprawidłowe lub wygasłe zaproszenie jest zgłaszane, bez blokowania pozostałych. Serwer, który jest już na drugiej liście, przechodzi na tę.

Aby usunąć serwery, zaznacz je w selektorze ich listy.

**Limity:** 25 serwerów na listę, 50 na listę z <PremiumTag />. Drugi selektor pokazuje dalszą część listy powyżej 25 serwerów. Bez Premium jest wyszarzony i zapowiada dodatkowe 25 miejsc. Serwer, który wraca na darmowy plan, zachowuje swoje wpisy.

#### Przełączniki list {#servers-switches}

Cztery przełączniki uzupełniają listy, nie zajmując na nich miejsca. Każdy czyta się jak wpis swojej listy: „**Uwzględnij**” go dodaje, „**Usuń**” go zdejmuje.

| Przełącznik | Lista | Wpływ na zaproszenia |
|---|---|---|
| „**Serwery 18+**” | Czarna | Odrzuca zaproszenia na serwer, który Discord oznacza jako 18+. |
| „**Serwery poniżej 1000 członków**” | Czarna | Odrzuca zaproszenia na małe serwery. |
| „**Serwery zweryfikowane**” | Biała | Przyjmuje zaproszenia na serwer zweryfikowany przez Discorda (marki, wydawcy, twórcy) oraz oficjalne serwery Discorda, jak Discord Town Hall i Discord Developers. |
| „**Serwery powyżej 10 000 członków**” | Biała | Przyjmuje zaproszenia na duże serwery. |

Przełączniki czarnej listy działają tylko wtedy, gdy „**Zaproszenie**” jest na czarnej liście, a przełączniki białej listy tylko wtedy, gdy jest na białej. Przełącznik bez skutku sygnalizuje to pod swoją nazwą.

Przekazane wiadomości, linki do kanałów i tagi zawierają tylko identyfikator serwera: progi liczby członków i 18+ ich nie dotyczą. Serwery zweryfikowane obowiązują za to także dla pozostałych zachowań ustawionych na białą listę.

Z <PremiumTag /> oba progi liczby członków można zmienić: przycisk „**Konfiguruj**” zastępuje „**Uwzględnij**” i otwiera okno, w którym zaznaczasz przełącznik i wpisujesz liczbę członków (do 1 000 000). Puste pole przywraca wartość domyślną: 1000 dla małych serwerów i 10 000 dla dużych.

#### Zaproszenia do znajomych i grup <span className="badge-premium">Premium</span> {#servers-private}

Zaproszenie do znajomych lub prywatnej grupy nie prowadzi na żaden serwer. Na dole ekranu list selektor „**Zaproszenia do znajomych i grup**” ustawia ich los osobno, o ile tryb „**Zaproszenie**” nie jest ustawiony na „**Wyłączone**”:

- „**Zgodnie z listą**” *(domyślnie)*: przy czarnej liście przechodzą, przy białej są usuwane.
- „**Zawsze dozwolone**”: akceptowane, niezależnie od listy.
- „**Zawsze usuwane**”: usuwane, niezależnie od listy.

Bez Premium zawsze działają zgodnie z listą.

### Kara {#servers-sanction}

Każda odrzucona wiadomość jest usuwana. W „**Kara za usunięte wiadomości**” wybierz dodatkowo karę dla jej autora albo „**Tylko usunięcie wiadomości**”. Dla timeoutu, jail lub bana wybierz też jej czas trwania.

Kara jest nakładana najwyżej raz na minutę dla członka: członek, który wkleja kilka zaproszeń pod rząd, dostaje karę tylko raz.

Jeśli [AutoMod Discorda](./anti-spam.mdx#automod) już zablokował wiadomość, nie ma czego usuwać: naszą karę stosujemy tylko wtedy, gdy jest cięższa niż kara Discorda.

### Wyjątki {#servers-ignored}

Ekran „**Wyjątki**” zbiera to, co filtr zawsze przepuszcza, po najwyżej 25 dla każdego selektora. Dotyczące ich wiadomości nie są ani usuwane, ani karane:

- „**Ignorowane kanały i kategorie**”: wszystkie wiadomości z tych kanałów, ich wątków i kanałów z tych kategorii. Na przykład Twój kanał partnerstw. Można wybrać także kanały ogłoszeń i fora.
- „**Ignorowane role**”: wszystkie wiadomości członka, który ma jedną z tych ról.
- „**Ignorowani członkowie**”: wszystkie wiadomości tych członków. Przydatne dla członka zespołu, który wrzuca zaproszenia partnerów, nie mając uprawnienia Zarządzaj wiadomościami.

Kontrola wyświetlanego **tagu serwera** pozostaje aktywna na ignorowanych kanałach: dotyczy członka, a nie kanału, na którym pisze.

### Logi {#servers-logs}

Każda kara i każda kwarantanna są zapisywane w [logach moderacji](./moderation.mdx#logs), razem z serwerem i kanałem, których dotyczą. Wiadomość usunięta bez kary („**Tylko usunięcie wiadomości**”) też jest zapisywana.

Kary pojawiają się w [historii kar](./sanctions.mdx) z jednym z tych powodów:

- „Zaproszenie na odrzucony serwer”;
- „Odrzucone zaproszenie do znajomych lub grupy” <PremiumTag />;
- „Przekazana wiadomość lub link do kanału z odrzuconego serwera”;
- „Tag odrzuconego serwera”.

## <BotIcon name="User" />Profile członków {#profile}

Reguły **Profile członków** wychwytują problematyczne nazwy: symbole, które wynoszą na górę listy członków, stylizowane litery, inne alfabety albo słowa i regexy według Twojego wyboru.

Członek jest **objęty kwarantanną przez Discorda**: dopóki jego nazwa pasuje, nie może pisać, reagować ani dołączać do kanału głosowego. Kwarantanna jest zdejmowana, gdy tylko zmieni nazwę.

Discord przyjmuje tylko **jedną regułę profilu na serwer**, z najwyżej 10 regexami i 1000 słów. RaidProtect mieści w niej wszystkie Twoje reguły profilu, do **10 reguł**: „**Reguła profilu Discorda**” pokazuje zajęte miejsce. Z <PremiumTag /> RaidProtect [sam stosuje](#profile-raidprotect) te, które się tam nie mieszczą.

<SettingsPath to={['Ochrona', 'Automod', 'Profile członków']} />

<Settings start="profileRules" />

### Dodaj regułę {#profile-add}

Wybierz typ reguły w menu „**Dodaj regułę…**”:

| Typ | Co wychwytuje reguła |
| --- | --- |
| **Lista słów** | Nazwy, które zawierają jedno ze słów. Te same limity i te same dżokery co dla [wiadomości](#rules-add). |
| **Regex** | Nazwy, w których jeden z regexów znajduje fragment. Co najwyżej 10, w dialekcie Discorda. |
| **Hoisting** | Nazwy zaczynające się od symbolu (`!`, `.`, `(`…), aby wskoczyć na górę listy członków. |
| **Znaki specjalne w nazwie** | Nazwy ze stylizowanych liter (𝓐, Ⓐ, Ａ, ᴀ), które umykają wyszukiwaniu i filtrom. |
| **Dozwolone alfabety w nazwie** | Nazwy w innym alfabecie niż wybrane (łaciński, cyrylica, grecki, hebrajski, arabski, koreański, japoński, chiński, tajski, indyjski). Cyfry, interpunkcja i emoji zawsze przechodzą. |

Ostatnie trzy to gotowe reguły, utrzymywane przez RaidProtect tak jak te dla [wiadomości](#rules-catalog).

### Wykluczone role i rola do zmiany nazwy {#profile-common}

Dwa ustawienia obowiązują dla wszystkich Twoich reguł profilu. Wybiera się je na górze ekranu „**Profile członków**”:

| Ustawienie | Działanie |
| --- | --- |
| „**Wykluczone role**” | Ich członkowie nigdy nie trafiają do kwarantanny z powodu nazwy. Co najwyżej 20 ról. |
| „**Rola zmiany pseudonimu**” | Nadawana członkom w kwarantannie i zabierana, gdy tylko ich nazwa zostanie poprawiona. Z uprawnieniem **Zmień pseudonim** mogą sami poprawić swoją nazwę. „**Utwórz dla mnie**” tworzy rolę, która ma tylko to uprawnienie. |

:::warning
Aby nadać rolę do zmiany nazwy, RaidProtect potrzebuje uprawnienia **Zarządzaj rolami**, a jego rola musi być umieszczona nad rolą do zmiany nazwy. Rola z uprawnieniami moderacyjnymi lub zarządzana przez integrację nigdy nie jest nadawana. Ekran ostrzega, jeśli jest jakiś problem.
:::

### Ustawienia reguły {#profile-settings}

Kliknij regułę w „**Edytuj regułę…**”, aby ustawić jej nazwę, powód, dozwolone słowa oraz, dla reguły słów lub regexów, jej przykłady.

Reguła słów lub regexów może też nałożyć „**Dodatkowa kara**” poza kwarantanną, z powodem jako uzasadnieniem. „**Brak, tylko kwarantanna**” nie nakłada kary. Gotowe reguły dają kwarantannę, bez kary.

Reguły profili przechodzą przez te same [sprawdzenia](#rules-checks) i ten sam [zapis](#rules-save) co reguły dla wiadomości.

### Automatyczna zmiana pseudonimu <span className="badge-premium">Premium</span> {#profile-rename}

Z <PremiumTag /> RaidProtect może sam poprawić pseudonim członka objętego kwarantanną, co ją zdejmuje. Przełącznik „**Automatyczna zmiana pseudonimu**” znajduje się na ekranie każdej z trzech gotowych reguł:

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

Z <PremiumTag /> reguła profilu może mieć własne role wyłączone spod działania, oprócz tych wspólnych dla wszystkich reguł: kliknij „**Edytuj**” obok „**Dozwolone słowa & Wyjątki**” na ekranie reguły. Discord tego nie potrafi, więc RaidProtect stosuje tę regułę sam, tak jak te, które nie mieszczą się w regule profilu Discorda.

Nazwy członków są sprawdzane przy dołączeniu i przy każdej zmianie. Odrzucona nazwa obejmuje członka kwarantanną z [rolą Jail](./sanctions.mdx#jail), a ta jest zdejmowana, gdy tylko nazwa przestaje być problemem. Bez skonfigurowanej roli Jail te reguły nikogo nie obejmują kwarantanną: ekran o tym informuje.

### Reguła profilu administratora {#profile-adopt}

Jeśli administrator lub inny bot utworzył już regułę profilu serwera, zajmuje ona jedyne miejsce: Twoje reguły się tam nie mieszczą, dopóki istnieje. Z <PremiumTag /> [RaidProtect i tak je stosuje](#profile-raidprotect).

Aby ją przejąć, wybierz ją w „**Przejmij regułę…**”:

- jej słowa i regexy stają się Twoimi regułami;
- jej wyłączone role stają się rolami wszystkich Twoich reguł profilu;
- oryginał jest usuwany przy zapisie, tuż przed utworzeniem reguły RaidProtect.

## <BotIcon name="Discord" />Filtry Discorda {#discord}

**Filtry Discorda** to trzy filtry AutoMod Discorda, ustawiane z poziomu RaidProtect. Discord stosuje je sam: wiadomość jest blokowana, zanim zostanie wysłana, i nikt jej nie widzi.

- **Spam wzmianek**: blokuje wiadomość, która wspomina naraz zbyt wielu członków i ról.
- **Spam**: blokuje wiadomości, które Discord rozpoznaje jako spam. Co jest spamem, decyduje wyłącznie Discord.
- **Oznaczone słowa**: blokuje słowa z list, które Discord aktualizuje.

<SettingsPath to={['Ochrona', 'Automod', 'Filtry Discorda']} />

Wybierz filtr, a potem włącz go jego przełącznikiem. Filtr, który nigdy nie był ustawiany, startuje wyłączony. RaidProtect potrzebuje uprawnienia **Zarządzaj serwerem**, aby tworzyć i zmieniać reguły AutoMod Discorda.

### Spam wzmianek {#discord-mentions}

- „**Wzmianki na wiadomość**”: wybierz co najwyżej 5, 10, 15, 20, 30 lub 50 wzmianek na wiadomość (domyślnie 20) albo kliknij „**Niestandardowy**”, aby podać dowolną liczbę od 1 do 50. Każdy członek i każda rola liczą się raz.
- „**Wykrywanie rajdów wzmianek**”: Discord wykrywa też wzmianki wysyłane seriami w wielu wiadomościach. Jest włączone domyślnie.

### Oznaczone słowa {#discord-words}

- „**Listy Discorda**”: zaznacz listy do blokowania: „**Wulgaryzmy**”, „**Treści seksualne**” i „**Obelgi i wyzwiska**”. Dwie ostatnie są domyślnie zaznaczone.
- „**Dozwolone słowa**”: słowa nigdy niezablokowane, nawet jeśli są na liście. Jedno słowo na linię lub po przecinku, co najwyżej 60 znaków na słowo i co najwyżej 1 000 słów. Dżokery `*` Discorda są akceptowane.
- „**Najczęściej blokowane słowa**” <PremiumTag />: 20 słów z list Discorda, które zablokowały najwięcej wiadomości w ostatnich 30 dniach. Wybierz je w „**Zezwól**”, aby dodać je do dozwolonych słów. RaidProtect zachowuje tylko słowo, nigdy wiadomość.

#### Słowa dozwolone przez RaidProtect {#discord-allowed-words}

Listy Discorda błędnie blokują niektóre słowa w języku serwera. Opcja „**Słowa dozwolone przez RaidProtect**” je przepuszcza: po francusku jedna z list zezwala na słowo „retard” i wszystkie jego formy. Zaznacz ją w oknie dozwolonych słów.

RaidProtect aktualizuje te listy: z <PremiumTag /> przechodzą na najnowszą wersję same, a bez Premium po kliknięciu „**Zaktualizuj reguły**”.

### Ustawienia wspólne {#discord-common}

Każdy filtr ma własne ustawienia:

| Ustawienie | Działanie |
|---|---|
| „**Wyjątki**” | Role (co najwyżej 20) oraz kanały lub kategorie (co najwyżej 25), które filtr przepuszcza. Kategoria obejmuje wszystkie swoje kanały. Discord nie pozwala wykluczyć pojedynczego członka. |
| „**Komunikat dla autora**” | Komunikat, który Discord wyświetla autorowi zablokowanej wiadomości. Zostaw puste, aby nic nie wyświetlać. |
| „**Kanał alertu**” | Kanał, w którym Discord publikuje alert z zablokowaną wiadomością. Bez kanału nie ma alertu. |
| „**Kara**” | Kara RaidProtect nakładana, gdy Discord blokuje wiadomość: ostrzeżenie, timeout (domyślnie 10 minut), jail, wyrzucenie, softban lub ban. „**Brak, tylko zablokowana wiadomość**” nie nakłada kary. |

Zmiany trafiają do Discorda po zapisaniu.

### Reguły już utworzone w Discordzie {#discord-existing}

Discord przyjmuje tylko jeden filtr każdego typu na serwer. Jeśli ustawiłeś już któryś w ustawieniach serwera, RaidProtect przejmuje go wraz z jego ustawieniami i nazwą: zmienia go, nigdy nie zastępuje.

## Często zadawane pytania {#faq}

### Jak zablokować linki na moim serwerze Discord?

W `/settings` > Ochrona > Automod > Linki włącz „**Blokuj linki**”, dodaj swoje [dozwolone domeny](#links-domains) i zapisz. Aby przepuszczać linki i usuwać tylko niebezpieczne, włącz zamiast tego [analizę linków](#links-scan).

### Jak zakazać słów na Discordzie?

W `/settings` > Ochrona > Automod > Wiadomości dodaj regułę „**Lista słów**”, wpisz jedno słowo w wierszu i zapisz. Discord blokuje wtedy wiadomość przed wysłaniem. Dla wyzwisk i treści seksualnych możesz też włączyć gotowe listy Discorda w [Oznaczonych słowach](#discord-words).

### Jak zablokować zaproszenia na inne serwery Discord?

Włącz filtr [Inne serwery](#servers) i ustaw „**Zaproszenie**” na „**Wszystkie odrzucone**”: Discord odrzuca wtedy każde zaproszenie przed wysłaniem. Aby przepuścić wybrane serwery, wybierz „**Biała lista**” i dodaj je do listy.

### Czym różni się AutoMod Discorda od Automoda RaidProtect?

AutoMod Discorda jest wbudowany w Discorda i blokuje wiadomość przed wysłaniem. Automod RaidProtect ustawia te filtry za Ciebie i dodaje własne: obrazy z oszustwami, rozszerzenia plików, analizę linków i sortowanie zaproszeń. RaidProtect usuwa wtedy wiadomość tuż po wysłaniu.

### Dlaczego AutoMod nie blokuje wiadomości?

Discord nigdy nie sprawdza członków z uprawnieniem Administrator lub Zarządzaj serwerem: testuj na koncie bez tych uprawnień. Potem sprawdź, czy kliknąłeś „**Zapisz**”, czy rola lub kanał nie jest w wyjątkach i czy reguła nie jest oznaczona jako „[**Niestosowana**](#rules-placement)”.

### Czy Automod RaidProtect jest darmowy?

Tak, wszystkie filtry są darmowe. [Premium](/premium) dodaje głównie wyższe limity (domeny, serwery, reguły na kanał), kolejne typy linków do usuwania, automatyczną zmianę pseudonimu i reguły, które nie mieszczą się w Discordzie.

### Czy moi partnerzy nadal mogą udostępniać swoje zaproszenie?

Tak. Dodaj ich do białej listy filtra Inne serwery albo zostaw ich poza czarną listą. Możesz też [zignorować kanał](#servers-ignored), na którym publikujesz partnerstwa.

### Co się stanie, gdy członek usunie odrzucony tag?

Jego kwarantanna jest zdejmowana automatycznie.

### Czy moderatorzy są filtrowani?

Nie. Członkowie z uprawnieniem Zarządzaj serwerem lub Zarządzaj wiadomościami nigdy nie są brani na cel filtra Inne serwery.
