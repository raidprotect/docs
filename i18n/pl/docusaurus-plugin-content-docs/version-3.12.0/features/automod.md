---
title: Automod
description: "Automod RaidProtect ustawia filtry AutoMod Discorda (spam wzmianek, spam, oznaczone słowa) i automatycznie usuwa obrazy oszustw, pliki z zabronionymi rozszerzeniami i odwołania do innych serwerów Discord: zaproszenia, przekazane wiadomości, linki do kanałów lub wydarzeń oraz tagi serwerów."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

**Automod** RaidProtect zbiera filtry, które automatycznie usuwają niechciane treści zaraz po opublikowaniu. Każdy filtr ma własną karę dla autora wiadomości.

Filtry wyświetlają się w kolejności Pliki, Obrazy, a potem Inne serwery.

Aby go otworzyć:

1. Uruchom [komendę `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Ochrona**”.
3. Kliknij „**Konfiguruj**” obok „**Automod**”.

<Settings start="automod" />

:::tip
Dopóki filtr jest wyłączony, dół jego ekranu o tym przypomina: „**Filtr jest wyłączony**: powyższe reguły nie obowiązują”, z przyciskiem „**Włącz**”.
:::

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

## 🖼️ Obrazy oszustw {#images}

Filtr **Obrazy** usuwa znane obrazy oszustw (oszustwa kryptowalutowe, fałszywe giveaway, fałszywe promocje kasyn) i karze ich autora. Jest **domyślnie aktywny**, bez żadnej konfiguracji.

Wszystkie szczegóły, kara i katalog obrazów są na stronie [Obrazy oszustw](./scam-images.md).

## 🔗 Inne serwery {#servers}

Filtr **Inne serwery** kontroluje wszystko, co odsyła do innych serwerów Discord: **zaproszenia**, **przekazane wiadomości**, **linki do kanałów** i **linki do wydarzeń**, a także **tagi serwerów** wyświetlane przez Twoich członków. Blokuje dziką reklamę oraz serwery konkurencyjne lub złośliwe, nie ruszając Twoich partnerów.

### Jak to działa? {#servers-working}

Trzy zachowania ustawia się osobno, każde w jednym z tych trybów:

- „**Wyłączone**”: nic nie jest filtrowane.
- „**Czarna lista**”: serwery z listy są odrzucane, pozostałe przechodzą.
- „**Biała lista**”: przechodzą tylko serwery z listy, wszystkie inne są odrzucane.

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

## Często zadawane pytania {#faq}

### Czy moi partnerzy nadal mogą udostępniać swoje zaproszenie?

Tak. Dodaj ich do białej listy filtra Inne serwery albo zostaw ich poza czarną listą. Możesz też [zignorować kanał](#servers-ignored), na którym publikujesz partnerstwa.

### Co się dzieje, gdy członek usunie odrzucony tag?

Jego kwarantanna jest zdejmowana automatycznie.

### Czy moderatorzy są filtrowani?

Nie. Członkowie z uprawnieniem Zarządzaj serwerem lub Zarządzaj wiadomościami nigdy nie są brani na cel filtra Inne serwery.
