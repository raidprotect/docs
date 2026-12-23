---
title: Captcha (weryfikacja)
description: "Captcha RaidProtect blokuje selfboty i rajdy: każdy nowy członek musi udowodnić, że jest człowiekiem, zanim wejdzie na Twój serwer Discord."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

<CaptchaMockup />

**Captcha** RaidProtect prosi każdego nowego członka o rozwiązanie małej łamigłówki, zanim wejdzie na Twój serwer Discord. Dzięki temu blokuje [selfboty](/pl/learn/self-bot) i [rajdy](/pl/learn/discord-raid), odsiewając konta, które nie należą do ludzi.

To jedna z najpopularniejszych funkcji RaidProtect i pozostaje całkowicie opcjonalna. Sam wybierasz, kiedy ją wymagać: przy każdym dołączeniu, tylko podczas rajdu albo także od podejrzanych kont.

:::tip Po co captcha?
Rajd opiera się niemal zawsze na kontach jednorazowych, tworzonych seryjnie, które dołączają wszystkie w ciągu kilku sekund. Człowiek rozwiązuje małą łamigłówkę bez wysiłku, a skrypt sobie z nią nie radzi albo zostaje wykryty. Captcha zatrzymuje więc takie konta **zanim** zdążą napisać choćby jedną wiadomość.
:::

## ❓ Jak działa captcha {#working}

Captcha opiera się na roli **@Niezweryfikowany** i kanale **#weryfikacja**. Gdy użytkownik dołącza do Twojego serwera:
- **Oczekiwanie:** nadajemy mu rolę **@Niezweryfikowany**, która ogranicza jego dostęp do samego kanału **#weryfikacja**. Zostaje tam wspomniany, a potem wzmianka jest usuwana: dzięki temu znajduje ten kanał.
- **Zadanie:** na kanale klika przycisk „**Zweryfikuj**” w wiadomości „**System weryfikacji**” i rozwiązuje łamigłówkę w [Activity RaidProtect](#activity), nie wychodząc z Discorda. Jeśli wybrano [klawiaturę w Discordzie](#keypad), zamiast tego wpisuje kod pokazany na obrazku.
- **Sukces:** rola **@Niezweryfikowany** zostaje zabrana, a członek uzyskuje dostęp do serwera. Wtedy trafiają do niego [role automatyczne](./onboarding.md#autorole) i [wiadomość powitalna](./onboarding.md#welcome-message).
- **Porażka:** gdy wykorzysta wszystkie próby, zostaje wyrzucony, trafia do jaila albo jest blokowany na kilka minut, zanim będzie mógł spróbować ponownie, zależnie od Twojego ustawienia. Każdy wyczerpany cykl prób jest odnotowywany przy członku, nawet jeśli opuści serwer (także po nieudanej próbie): [druga porażka w ciągu 24 h](#lock) blokuje captchę na 24 h.
- **Logi:** każde dołączenie jest odnotowane na kanale logów razem z datą utworzenia konta, podobnie jak sukcesy, porażki i przekroczone limity czasu. Log udanej weryfikacji podaje zaliczone zadanie („**Łamigłówka w Activity**”, „**Klawiatura w Discordzie**” lub „**Wpisany kod**”) oraz czas, w jakim je rozwiązano.
- **Diagnostyka:** RaidProtect sam wykrywa problemy z uprawnieniami, z widocznością kanału we [Wprowadzeniu](../guides/onboarding.md) Discorda oraz wycieki roli **@Niezweryfikowany** i proponuje ich naprawę.

Wiadomość „**System weryfikacji**” zostaje na miejscu dla wszystkich nowych członków: jedna wiadomość, zawsze ta sama, a nikt nie może pisać na kanale **#weryfikacja**. Jej przycisk „**Translate**” tłumaczy ją na język członka. Jeśli wiadomość zostanie usunięta, RaidProtect sam wyśle ją ponownie przy następnym dołączeniu, po otwarciu ekranu Captcha lub przez `/display`.

:::info
**Domyślnie bez wyrzucania.** Nowa captcha nie wyrzuca członków, którzy jej nie rozwiążą: zostają na serwerze bez dostępu do czasu weryfikacji. Możesz ustawić [czas do wyrzucenia](#timeout).
:::
:::warning
**Zarządzanie uprawnieniami:** uprawnienia roli **@Niezweryfikowany** są konfigurowane automatycznie przez RaidProtect. Możesz zmienić nazwę roli i kanału, ale ich nie usuwaj. RaidProtect potrzebuje uprawnień `KICK_MEMBERS` i `MANAGE_ROLES` i musi znajdować się nad rolą **@Niezweryfikowany**.
:::

### Łamigłówka w Activity {#activity}

Przycisk „**Zweryfikuj**” otwiera **Activity RaidProtect**: członek rozwiązuje małą łamigłówkę bezpośrednio w Discordzie, na komputerze i na telefonie, w kolorach Twojego serwera i z linkami do kanałów z Twojego [Wprowadzenia](../guides/onboarding.md). Na serwerze [Premium](/pl/premium), który ma ikonę, jest ona wyświetlana zamiast logo RaidProtect. Po weryfikacji członek zobaczy tam swoją [kartę powitalną](./onboarding.md#welcome-message).

Activity losuje jedno ze swoich dwóch zadań spośród tych zaznaczonych w ustawieniu [Trudność](#difficulty):

- **Przeciągnij element:** członek przeciąga logo (lub ikonę Twojego serwera) na właściwe miejsce.
- **Połącz kropki:** członek rysuje linię łączącą kropki po kolei (na przykład od 1 do 4), nie odrywając palca.

Podczas rajdu albo dla członka, któremu właśnie się nie udało, Activity może zaproponować trudniejsze zadanie. Każde zadanie sprawdza też gest członka: zbyt idealny, odtworzony lub wykonany przez skrypt ruch zostaje wykryty, nawet gdy element trafi na właściwe miejsce.

<details>
<summary>Wszystkie przypadki: nieudana łamigłówka, robot, przegląd zespołu, odmowa zgody</summary>

- **Nieudana łamigłówka:** każda porażka zużywa jedną próbę, a przewidziana kara następuje po wyczerpaniu prób. Activity najpierw ogłasza członkowi wynik, a dopiero potem kara jest nakładana.
- **Sukces:** członek jest zweryfikowany, gdy opuszcza ekran sukcesu. Jeśli w międzyczasie kliknie „**Zweryfikuj**”, jego weryfikacja zostaje zastosowana od razu, zamiast ponownie uruchamiać Activity.
- **Robot:** captcha rozwiązana przez automat jest karana natychmiast, tak jak po wyczerpaniu prób: wyrzucenie, jail lub blokada, zależnie od Twojego ustawienia.
- **Przegląd przez Twój zespół:** w razie wątpliwości członek zostaje zatrzymany przy wejściu, bez odliczania czasu, a Twój zespół dostaje automatyczny raport captchy. Trafia on na kanał [zgłoszeń](./reports.md), a jeśli go nie ustawiono, do [logów captchy](#logs), a w ostateczności do logów serwera. Gdy raport zostanie podjęty, można w nim wybrać „**Wpuść**”, „**Powiąż z innym członkiem**” (z [Identity Update](#activity-alts)) i „**Odrzuć**”, co stosuje Twoją akcję po porażce w captcha (wyrzucenie, jail lub blokada): menu kar nie jest tam dostępne.
- **Jail po wyczerpaniu prób:** ten jail nie ma czasu trwania i otwiera też raport do przeglądu. „**Wpuść**” zdejmuje jaila i weryfikuje członka; w przeciwnym razie ukarz go.
- **Odmowa zgody:** jeśli wyświetlono krok [zgody](#consent), a członek odmawia sprawdzenia swojego urządzenia, spotyka go akcja po porażce, jak po wyczerpaniu prób (wyrzucenie, jail lub blokada).
- **Usunięcie danych:** członek może poprosić o usunięcie swoich danych weryfikacji pod adresem [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Przechodzi wtedy captchę ponownie, a jego kary zostają.

</details>

### Jeśli Activity się nie otwiera {#fallback}

Na niektórych urządzeniach Activity się nie uruchamia. Po kilku sekundach członek dostaje wtedy przycisk „**Zweryfikuj w przeglądarce**”: ta sama weryfikacja otwiera się w jego przeglądarce, gdzie loguje się przez Discord. Link przechodzi przez serwer proxy Discorda, więc RaidProtect nie widzi tu jego adresu IP. Jeśli strona też się nie otworzy, kolejne kliknięcie „**Zweryfikuj**” wysyła ten sam link ponownie.

### Klawiatura w Discordzie {#keypad}

Niektórzy członkowie boją się otwierać Activity, bo biorą je za oszustwo. Możesz im zaproponować zamiast tego captchę, która w całości zostaje w Discordzie: w selektorze „**Stan**” wybierz „**Klawiatura w Discordzie (niezalecana)**”.

- Przycisk „**Zweryfikuj**” wysyła członkowi, w wiadomości widocznej tylko dla niego, obrazek z kodem składającym się z 5 znaków (cyfry i litery od A do F) oraz klawiaturę z 16 klawiszami, mieszanymi przy każdej captchy. „**Wyczyść**” zaczyna wpisywanie od nowa.
- Kod jest oceniany, gdy jest kompletny. Błędny kod kosztuje jedną próbę, przy tych samych [próbach i tej samej akcji po porażce](#difficulty) co w łamigłówce.
- Po sukcesie członek widzi, za ile czasu uzyska dostęp do serwera (około piętnastu sekund), i może kliknąć „**Otrzymuj powiadomienia o karach**”, aby dodać RaidProtect do swojego konta: dostanie wtedy powiadomienie o karze nawet po opuszczeniu serwera.
- Wiadomość „**System weryfikacji**” pozostaje ta sama, a [test zespołu](#test-mode) pokazuje klawiaturę: wyświetla się tylko wynik, nic nie jest stosowane.

:::warning Dlaczego niezalecana?
Klawiatura nie wykrywa podwójnych kont, a robot rozwiązuje ją łatwiej niż Activity. Ekran Captcha przypomina o tym pod ustawieniem stanu. Zostań przy Activity, chyba że Twoi członkowie naprawdę go odrzucają.
:::

Przejście z Activity na klawiaturę, lub odwrotnie, zostawia wiadomość captchy na miejscu. [Zgoda w Activity](#consent) nie dotyczy klawiatury: jej selektor znika z ekranu.

### Prywatność: bez adresu IP {#privacy}

RaidProtect nie pobiera adresu IP członków, którzy przechodzą captchę, a samo Activity pokazuje to członkowi.

- **Sprawdzanie urządzenia:** aby wykrywać automaty i podwójne konta, Activity sprawdza urządzenie członka. To, co odczytujemy, służy do rozpoznania już widzianego urządzenia, a nie do ustalenia, kto z niego korzysta. Krok, który informuje członka i prosi go o zgodę, ustawia się w [zgodzie](#consent).

<details>
<summary>Co RaidProtect odczytuje, a czego nie</summary>

- **W Discordzie, bez zewnętrznej strony:** Activity otwiera się w Discordzie, a jego komunikacja przechodzi przez serwer proxy Discorda, który nie przekazuje nam adresu IP członka. Nigdy go nie widzimy, więc nie możemy go ani przechowywać, ani porównywać. Dotyczy to także [weryfikacji w przeglądarce](#fallback). Sam bot również go nie otrzymuje: Discord nie przekazuje go żadnemu botowi.
- **Twój zespół widzi tylko wynik:** sukces, porażkę, przegląd lub powiązanie podwójnych kont, nigdy cech urządzenia.

</details>

Członek może poprosić o usunięcie swoich danych weryfikacji pod adresem [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Aby poznać różne sposoby weryfikowania członków, przeczytaj nasz artykuł o [captcha i weryfikacji na Discordzie](/pl/learn/captcha-discord).

### Podwójne konta wykryte przez captchę <span className="badge-experiment">Eksperyment</span> {#activity-alts}

Dzięki [Identity Update](./alt-accounts.md) Activity wykrywa też nowych członków, którzy prawdopodobnie należą do tej samej osoby co ktoś z Twojego serwera:

<details>
<summary>Pewne powiązanie, prawdopodobne powiązanie, niezastosowane powiązanie: co dzieje się w każdym przypadku</summary>

- **Pewne powiązanie:** konta są łączone automatycznie w [`/alt`](./alt-accounts.md#alt). Logi captchy to zaznaczają, z opcjami „**Rozłącz**” i „**Zostaw powiązane**” w menu „...” konta. Jeśli grupa zostanie ukarana albo jeśli [Jedno konto na osobę](./alt-accounts.md#single-account) wstrzymuje jej konta dodatkowe, nowy członek dostaje karę grupy lub trafia na kwarantannę.
- **Prawdopodobne powiązanie:** jeśli [Jedno konto na osobę](./alt-accounts.md#single-account) jest włączone, członek trafia do przeglądu. „**Powiąż z innym członkiem**” łączy ich w `/alt` i wpuszcza członka; jeśli nie wykryto żadnego konta, okno prosi Cię o wybranie członka („**Konto już na serwerze**”). W przeciwnym razie członek wchodzi, a Twój zespół dostaje [alert o podwójnym koncie](./alt-accounts.md#alerts): każde prawdopodobne konto ma w nim swój wiersz, z opcjami „**Powiąż**” i „**Zostaw niepowiązane**” w jego menu „...”. Jeden wybór rozstrzyga wiersz i podaje, kto to zrobił; alert jest obsłużony, gdy rozstrzygnięto wszystkie jego wiersze.
- **Pewne powiązanie niezastosowane:** nic nie jest łączone automatycznie, jeśli konto z grupy należy do zespołu serwera, jeśli nowy członek jest powiązany z kilkoma grupami `/alt` albo jeśli oba konta mają już własną grupę (dwie grupy nigdy nie są łączone automatycznie). Powiązanie jest wtedy proponowane Ci w ten sam sposób.

</details>

Widzisz tylko konta ze swojego serwera: o innych serwerach nic nie jest ujawniane. Poziom pewności, od którego zespół dostaje alert, oraz ten, od którego captcha łączy konta sama, ustawia się w [alertach o podwójnych kontach](./alt-accounts.md#alerts).

<ExperimentCard title="Identity Update">

Wykrywanie podwójnych kont należy do **Identity Update**, który jest w fazie eksperymentu: nie jest jeszcze dostępny na wszystkich serwerach.

</ExperimentCard>

## 🚪 Jak skonfigurować captchę? {#config}

Uruchomienie captchy jest proste i szybkie.

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Dołączenia**”.
3. Kliknij „**Konfiguruj**” obok „**Captcha**”.
4. Wybierz kanał, na którym będą przeprowadzane captche, albo użyj przycisku „**Utwórz dla mnie**”.
5. Kliknij „**Włącz**”. Rola **@Niezweryfikowany** zostaje utworzona, a jej uprawnienia ustawione na wszystkich kanałach.

Captcha startuje z uruchamianiem **Zawsze**, z 3 próbami, 30 sekundami na rozwiązanie łamigłówki i bez czasu do wyrzucenia. Każde ustawienie dopasujesz potem na ekranie Captcha, a poniższe sekcje idą w tej samej kolejności, od góry do dołu.

<Settings start="captcha" />

### Stan {#display-mode}

Selektor „**Stan**” włącza lub wyłącza captchę:

| Wybór | Efekt |
|---|---|
| „**Włączone**” | Wiadomość „**System weryfikacji**” jest wysyłana na kanał, a nowi członkowie przechodzą captchę zgodnie z [uruchamianiem](#trigger). |
| „**Klawiatura w Discordzie (niezalecana)**” | Tak jak „**Włączone**”, ale zadaniem jest kod do wpisania na [klawiaturze w Discordzie](#keypad), bez Activity. |
| „**Wyłączone**” | Koniec weryfikacji: nowi członkowie wchodzą na serwer bezpośrednio. Twoja konfiguracja zostaje zachowana. |
| „**Usuń**” | Kasuje konfigurację i rolę weryfikacji. RaidProtect prosi o potwierdzenie. |

:::tip
Aby captcha była dyskretna poza rajdami, zamiast ją wyłączać, ustaw jej [uruchamianie](#trigger) na **Automatyczne**.
:::

### Uruchamianie {#trigger}

Selektor „**Uruchamianie**” wybiera, kiedy nowi członkowie przechodzą captchę:

| Uruchamianie | Kiedy captcha obowiązuje |
|---|---|
| **Zawsze**, domyślnie | Przy każdym dołączeniu, bez warunków. |
| **Automatyczne** | Tylko podczas rajdu lub wysokiego poziomu DISCON. Pozostali nowi członkowie wchodzą bezpośrednio. |
| **Inteligentne** | Jak Automatyczne, plus konta, które wyglądają podejrzanie. |

Przy uruchamianiu **Automatyczne** captcha obowiązuje podczas rajdu tylko wtedy, gdy [Auto RaidMode](./raid-mode.md#action) jest ustawiony na „**Wyślij do captchy**” lub „**Captcha wstrzymana na czas rajdu**”, oraz podczas alertu [DISCON](./discon.md) od poziomu 3.

Uruchamianie **Inteligentne** ocenia profil każdego nowego członka. Członek zatwierdzony ręcznie przez Twój zespół nigdy nie jest uznawany za podejrzanego.

### Kanał i rola {#channel}

- **Kanał weryfikacji:** przycisk „**Edytuj**” zmienia kanał, na którym wysyłana jest wiadomość „**System weryfikacji**”. Gdy kanał ma problem, pojawia się przy nim ikona alertu, zobacz [alerty ekranu](#alerts). Ten sam ekran wybiera też kanał [logów captchy](#logs).
- **Rola członków w trakcie weryfikacji:** rola **@Niezweryfikowany**, tworzona przy włączeniu. Nie zmienia się jej z poziomu ekranu, ale możesz zmienić jej nazwę w ustawieniach serwera.

### Trudność {#difficulty}

Wiersz „**Trudność**” podsumowuje te ustawienia. Kliknij obok „**Edytuj**”, aby zmienić je w oknie.

<SettingsModal name="captchaDifficulty" />

| Ustawienie | Wartości | Domyślnie |
|---|---|---|
| „**Próby**” | od 1 do 10 prób | 3 próby |
| „**Wyczerpane próby**” | „**Po wyczerpaniu prób: wyrzucenie**”, „**Po wyczerpaniu prób: jail**” lub „**Po wyczerpaniu prób: blokada na 10 min**” | Wyrzucenie |
| „**Czas rozwiązania**” | Wyłączony, 15, 30 lub 45 sekund, 1, 2, 3 lub 5 minut: czas na rozwiązanie łamigłówki, liczony od pierwszego zadania | 30 sekund |
| „**Proponowane zadania**” | „**Łamigłówka**” (przeciągnięcie elementu na jego miejsce) i „**Połącz kropki**”, co najmniej jedno: każde nowe zadanie jest losowane spośród zaznaczonych. Tylko z Activity | Oba |

:::info
Wybór „**Po wyczerpaniu prób: jail**” umieszcza członka w [jailu](./sanctions.mdx#jail) zamiast go wyrzucać. Wymaga to skonfigurowanej roli jail w zakładce „**Moderacja**” > „**Kary**”. Wybór „**Po wyczerpaniu prób: blokada na 10 min**” zostawia członka na serwerze: czeka 10 minut, a potem zaczyna od nowa z nowymi próbami.
:::

:::note
Niezależnie od wybranej akcji drugi wyczerpany cykl prób w ciągu 24 h blokuje captchę na 24 h: zobacz [blokadę na 24 h](#lock).
:::

:::tip Przykładowe ustawienie
Na otwartym serwerze społeczności zostaw uruchamianie **Zawsze**, 3 próby i 30 sekund, z ustawieniem „**Po wyczerpaniu prób: blokada na 10 min**”: prawdziwy członek, który się pomyli, szybko spróbuje ponownie, a skrypt traci czas. Na bardziej zamkniętym serwerze, na który wchodzi się głównie z zaproszenia, wybierz uruchamianie **Automatyczne**: captcha obowiązuje wtedy tylko podczas rajdu lub wysokiego alertu DISCON, zależnie od [Auto RaidMode](./raid-mode.md#action).
:::

### Przypomnienie dla niezweryfikowanych <span className="badge-premium">Premium</span> {#reminder}

Członek, który nie rozwiązał captchy, często o niej zapomina. Z [Premium](/pl/premium) RaidProtect mu o niej przypomina: w wybrane dni wspomina rolę **@Niezweryfikowany** na kanale captchy, a po jednej lub dwóch sekundach usuwa swoją wiadomość. Każdy członek, który jej nie rozwiązał, dostaje powiadomienie prowadzące z powrotem do captchy, a kanał nie zachowuje żadnego śladu.

Kliknij „**Przypomnienie**” obok wiersza „**Przypomnienie dla niezweryfikowanych**”, aby ustawić je w oknie:

| Ustawienie | Wartości |
|---|---|
| „**Częstotliwość**” | „**Codziennie**” lub co 2 do 7 dni |
| „**Przedział, w strefie czasowej serwera**” | przedział trzygodzinny, od „**Między 0 h a 3 h**” do „**Między 21 h a 0 h**” |
| „**Z wyjątkiem tych dni**” | dni tygodnia, w które przypomnienie nie jest wysyłane, na przykład weekend |

Godzina wysyłki zmienia się codziennie w obrębie przedziału, zgodnie ze [strefą czasową serwera](./transparency.md#recap-schedule). Nic nie jest wysyłane, jeśli żaden członek nie ma roli **@Niezweryfikowany**. Jeśli RaidProtect nie może pisać na kanale captchy, wiersz „**Przypomnienie dla niezweryfikowanych**” wyświetla alert i wymienia brakujące uprawnienia.

### Blokada na 24 h po drugiej porażce {#lock}

Każdy wyczerpany cykl prób jest odnotowywany przy członku, nawet jeśli potem opuści serwer; członek, który wyjdzie po nieudanej próbie, też jest liczony. **Druga porażka w ciągu 24 h** blokuje captchę na 24 h: członek nie może już próbować ponownie, nawet jeśli wyjdzie z serwera i na niego wróci.

- Przy akcji „**Blokada**” blokada jest przedłużana do końca tej blokady, a log porażki o tym informuje.
- Udane przejście captchy usuwa blokadę.
- Nie trzeba nic ustawiać: blokada działa na każdym serwerze używającym captchy i dotyczy tylko tego serwera.

### Czas do wyrzucenia {#timeout}

Selektor „**Czas do wyrzucenia**” oferuje „**Wyłączone**” (domyślnie), 5, 15 lub 30 minut, 1 godzinę albo „**Wartość niestandardowa**” od 30 sekund do 1 godziny, a z [Premium](/pl/premium) do 24 godzin. Czas ten jest liczony od dołączenia członka: jeśli nie zostanie zweryfikowany w terminie, spotyka go Twoja akcja po porażce (wyrzucenie, jail lub blokada). Termin przetrwa restart bota.

:::warning
Przy wyłączonym czasie niezweryfikowane konta zostają na serwerze i mogą pisać prywatne wiadomości do Twoich członków. Ustaw czas albo zablokuj wiadomości prywatne za pomocą [Blokady wiadomości prywatnych](./dm-lock.mdx). Powyżej 15 minut ekran prosi też o włączenie Blokady wiadomości prywatnych: przez cały ten czas niezweryfikowane konta zostają na serwerze.
:::

:::tip Jaki czas wybrać?
Czas od 15 do 30 minut daje prawdziwemu członkowi czas, by wrócić na Discorda i przejść captchę, a jednocześnie usuwa konta, które nigdy nie wrócą.
:::

### Zgoda w Activity {#consent}

Przed łamigłówką Activity może wyświetlić krok, który informuje członka o odczytywanych danych i prosi go o zgodę. Selektor „**Zgoda w Activity**” wybiera, komu się on wyświetla:

| Wybór | Komu wyświetla się ten krok |
|---|---|
| „**Członkowie z EOG**”, domyślnie | Członkom z Europejskiego Obszaru Gospodarczego oraz tym, których kraj jest nieznany, traktowanym jak członkowie z EOG. |
| „**Wszyscy**” | Wszystkim członkom, niezależnie od kraju. |

Członek, który odmawia, spotyka się z Twoją akcją po porażce, jak po wyczerpaniu prób.

### Logi {#logs}

Jeśli Twój serwer jest popularny, logi związane z captchą mogą zaśmiecać główny kanał logów. Aby wysłać je na inny kanał, kliknij „**Edytuj**” obok kanału weryfikacji, a potem wybierz kanał w „**Logi captchy**”, pod tym kanałem. Bez wybranego kanału trafiają na kanał logów serwera. To ustawienie znajdziesz też w zakładce „**Narzędzia**” > „**Logi RaidProtect**”, w wierszu „**Captcha**”.

Na kanale captchy nie można odbierać logów, bo mają do niego dostęp niezweryfikowani członkowie: RaidProtect odmawia wybrania go jako kanału logów, a kanału, który odbiera logi, jako kanału captchy.

### Alerty ekranu Captcha {#alerts}

Ekran Captcha wyświetla ramki, gdy coś przeszkadza w prawidłowym działaniu weryfikacji:

<details>
<summary>Cztery możliwe alerty i sposób ich rozwiązania</summary>

- **Kanał niewidoczny przy dołączeniu:** kanał weryfikacji nie znajduje się wśród domyślnych kanałów Wprowadzenia Discorda. Kliknij „**Przenieś do** _kategoria_” lub „**Utwórz nową kategorię**”, abyśmy to naprawili, albo skorzystaj z [przewodnika po Wprowadzeniu](../guides/onboarding.md).
- **Wycieki roli @Niezweryfikowany:** role nadawane przez Wprowadzenie Discorda jednocześnie z **@Niezweryfikowany** omijają weryfikację, rola **@Niezweryfikowany** ma jakieś uprawnienia, **@everyone** ma uprawnienie `ADMINISTRATOR` albo jakieś kanały pozostają widoczne dla członków w trakcie weryfikacji (lub dla jaila). Przycisk „**Napraw**” zamyka odpowiednie kanały. Jeśli tak ma być, „**Oznacz jako OK**” wycisza alert, tak jak wyjątki w [audycie](./audit.md#ignore).
- **Poziom weryfikacji Wysoki:** ten poziom Discorda każe czekać 10 minut przed napisaniem pierwszej wiadomości. Captcha już filtruje wejście: zalecany z captchą poziom to **Średni**.
- **Brakujące uprawnienia:** RaidProtect potrzebuje `KICK_MEMBERS` i `MANAGE_ROLES`.

</details>

Gdy problem zostanie rozwiązany, kliknij „**Odśwież**”.

### Przetestuj captchę {#test-mode}

Nic nie trzeba włączać: członek Twojego zespołu, który jest już zweryfikowany (właściciel albo członek z uprawnieniem **Administrator** lub **Zarządzaj serwerem**), zawsze może kliknąć „**Zweryfikuj**”, aby przejść captchę ponownie. Próby i czas rozwiązania obowiązują tak jak dla nowego członka. Nic nie jest stosowane: log captchy („**Test zespołu**”) mówi, co zostałoby zrobione.

Przycisk „**Przetestuj captchę**” u góry ekranu Captcha również otwiera Activity w ten sam sposób (wymaga tego samego uprawnienia), także przed wybraniem kanału weryfikacji.

## ✨ Dodatkowe funkcje {#additional-features}

### Rola automatyczna {#autorole}

Rola automatyczna nie jest już ustawiana w captchy: dołączyła do [Ról automatycznych](./onboarding.md#autorole) w zakładce „**Dołączenia**”, które przyjmują kilka ról. Twoje dawne ustawienie zostało tam przeniesione automatycznie. Gdy captcha jest aktywna, te role są nadawane po jej zaliczeniu.

:::tip Nadawaj rolę członka po weryfikacji
Wpisz w role automatyczne tę, która otwiera Twoje kanały: jest nadawana dopiero po zaliczeniu captchy, więc konto, które nie zostało zweryfikowane, nie widzi Twoich kanałów, jeśli są zarezerwowane dla tej roli.
:::

### Odesłanie członka do captchy {#reverify}

Konto wydaje Ci się podejrzane po dołączeniu albo zostało zweryfikowane, zanim włączyłeś(-aś) captchę? Odeślij je do captchy:

- komendą ```/reverify (member) [reason]```;
- albo kliknięciem prawym przyciskiem myszy na członku: **Aplikacje** → **Wyślij do captchy**.

Członek traci swoje role, dostaje **@Niezweryfikowany** i przechodzi weryfikację jak nowy członek. Jeśli ją zaliczy, jego role zostają mu zwrócone. Jeśli mu się nie uda, obowiązuje Twoja reguła po porażce (wyrzucenie, jail lub blokada) oraz [czas do wyrzucenia](#timeout). Odesłanie jest zapisywane w jego kartotece jako kara „**Odesłanie do captchy**”.

Potrzebujesz uprawnienia **Moderuj członków**, a RaidProtect potrzebuje **Zarządzaj rolami** i **Wyrzucaj członków**. Odesłanie jest odrzucane dla właściciela serwera, dla członka, którego najwyższa rola jest na poziomie Twojej lub wyżej, dla członka już w trakcie weryfikacji oraz dla członka w jailu: najpierw zdejmij mu jaila, bo inaczej zaliczenie captchy przywróciłoby mu dostęp, który jail mu odbiera.

### Bypass captchy {#bypass}

Użyj komendy: ```/bypass captcha [user]```

Zamień `[user]` na odpowiedni [identyfikator](../guides/id.mdx). Ta osoba będzie miała 10 minut na dołączenie do serwera bez konieczności rozwiązywania captchy. Jeśli użytkownik jest już na serwerze, captcha zostanie zaliczona automatycznie. Możesz też użyć komendy bez podawania użytkownika, aby zobaczyć aktualną listę użytkowników z bypassem.

:::tip Dla kogo?
Dla zaufanej osoby, która ma wejść bez czekania: partnera, gościa, świeżo zatrudnionego moderatora. Uprzedź ją, żeby dołączyła w ciągu 10 minut od użycia komendy.
:::

## 🤝 Captcha i anti-raid, razem działają lepiej {#raid}

Captcha współpracuje z innymi zabezpieczeniami dołączeń:
- **[Auto RaidMode](./raid-mode.md#action):** z akcją „**Wyślij do captchy**” nowi członkowie z fali przechodzą captchę zamiast być wyrzucani. Z akcją „**Captcha wstrzymana na czas rajdu**” czekają za captchą i przechodzą ją po zakończeniu fali.
- **[Minimalny wiek konta](./onboarding.md#minage):** akcja „**Zatrzymaj przy wejściu**” blokuje zbyt młode konto na captchę, którą będzie mogło rozwiązać dopiero po osiągnięciu wymaganego wieku.
- **[DISCON](./discon.md#captcha):** od poziomu 4 captcha jest włączana, jeśli jest skonfigurowana, nawet jeśli ją wyłączono. Od poziomu 3 obowiązuje wszystkich nowych członków, niezależnie od jej uruchamiania.

## Najczęstsze pytania {#faq}

### Ile czasu ma się na rozwiązanie captchy?

Członek ma domyślnie 3 próby (od 1 do 10) i domyślnie 30 sekund na rozwiązanie łamigłówki (można to wyłączyć, maksymalnie do 5 minut), liczone od pierwszego zadania. Domyślnie nie obowiązuje żaden czas do wyrzucenia, ale możesz ustawić go do 1 godziny (24 godzin z [Premium](/pl/premium)).

### Co się dzieje, gdy członek nie zaliczy captchy?

Gdy wyczerpie próby, zostaje wyrzucony z serwera albo, jeśli tak wybrałeś(-aś), trafia do jaila lub jest blokowany na 10 minut, zanim będzie mógł spróbować ponownie. Każdy wyczerpany cykl jest odnotowywany przy członku, nawet jeśli opuści serwer, po nieudanej próbie tak samo jak po wyczerpaniu prób: jeśli nie zda po raz drugi w ciągu 24 h, captcha jest blokowana na 24 h i nie może próbować ponownie, nawet jeśli wyjdzie i wróci. Udane przejście usuwa blokadę. Zobacz [blokadę na 24 h](#lock).

### Czy niezweryfikowani członkowie są wyrzucani automatycznie?

Nie przy nowej captchy: czas do wyrzucenia jest domyślnie wyłączony. Niezweryfikowani członkowie zostają na serwerze bez dostępu do kanałów. Ustaw czas do wyrzucenia albo zablokuj wiadomości prywatne serwera, aby nie pisali prywatnie do Twoich członków. Z Premium [przypomnienie dla niezweryfikowanych](#reminder) przypomina im o weryfikacji.

### A jeśli członek nie może otworzyć Activity?

Dostaje link do tej samej weryfikacji w przeglądarce, w której loguje się przez Discord. Zobacz [Jeśli Activity się nie otwiera](#fallback).

### Moi członkowie nie chcą otwierać Activity, co robić?

Ustaw stan captchy na „**Klawiatura w Discordzie (niezalecana)**”: zadaniem staje się kod do wpisania na klawiaturze, bez wychodzenia z Discorda. Klawiatura jest mniej bezpieczna niż Activity i nie wykrywa podwójnych kont. Zobacz [Klawiatura w Discordzie](#keypad).

### Czy można włączyć captchę tylko na czas rajdu?

Tak. Ustaw jej uruchamianie na **Automatyczne**, a akcję Auto RaidMode na „**Wyślij do captchy**” lub „**Captcha wstrzymana na czas rajdu**”. W pozostałym czasie nowi członkowie wchodzą bezpośrednio.

### Czy trzeba włączyć społeczność Discorda, aby używać captchy?

Nie, captcha działa bez społeczności. Jeśli jest włączona, sprawdź, czy kanał weryfikacji należy do domyślnych kanałów [Wprowadzenia](../guides/onboarding.md).

### Czy można zwolnić członka z captchy?

Tak, komendą `/bypass captcha [user]`. Członek ma 10 minut na dołączenie bez rozwiązywania captchy, a jeśli jest już na serwerze, captcha zostaje zaliczona automatycznie.

### Czy można zmienić nazwę roli @Niezweryfikowany i kanału #weryfikacja?

Tak, możesz je dowolnie przemianować. Nie usuwaj ich, ponieważ RaidProtect potrzebuje ich do działania captchy i sam konfiguruje ich uprawnienia.
