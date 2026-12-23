---
title: Podwójne konta
description: "Podwójne konta w RaidProtect łączą konta tej samej osoby na Twoim serwerze Discord: zbanowanie jednego banuje pozostałe, bez możliwości obejścia."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

**Podwójne konta** pozwalają Twojemu zespołowi zadeklarować, że kilka kont Discord należy do tej samej osoby. [Kary](./sanctions.mdx) nałożone na jedno z nich rozszerzają się wtedy na pozostałe: zbanowany członek nie wraca już z drugim kontem, żeby obejść swoją karę.

<ExperimentCard title="Identity Update">

Podwójne konta należą do **Identity Update**, są w fazie eksperymentu i już dostępne w becie.

</ExperimentCard>

## ❓ Jak to działa? {#working}

- **Jedna grupa na osobę**: grupa zbiera konta, które Twój zespół uznaje za tę samą osobę. Grupy są właściwe dla Twojego serwera: nic nie jest udostępniane innym serwerom.
- **Wspólne kary** ([Premium](/pl/premium)): ban, wyrzucenie, wyciszenie (mute), jail i timeout rozszerzają się na pozostałe konta grupy, zgodnie z [trybem](#modes), który wybierzesz dla każdej kary. Kara pozostaje przypisana do konta, którego dotyczy, a pozostałe przejmują jej status. Nigdy nie obejmuje kont, które moderują serwer (uprawnienia Administrator, Zarządzaj serwerem, Banuj członków, Wyrzucaj członków lub Moderuj członków), właściciela ani botów. Bez Premium konta można łączyć i przeglądać, ale żadna kara się nie rozszerza: log kary wymienia wtedy pozostałe konta członka.
- **Wspólne zdjęcie kary**: zdjęcie kary z któregokolwiek z kont zdejmuje ją ze wszystkich, z Premium lub bez.
- **Wyszukiwanie grupowe**: [wyszukiwanie kar](./sanctions.mdx#search) konta pokazuje też kary pozostałych kont grupy.
- **AutoMod Discorda**: timeouty i wyciszenia nałożone przez AutoMod Discorda rozszerzają się również na konta powiązane.
- **Wykrywane przez captcha**: [Activity captcha](./captcha.md#activity-alts) potrafi samo połączyć dwa konta, co do których jest pewne, że należą do tej samej osoby, albo [powiadomić Twój zespół](#alerts) o prawdopodobnym powiązaniu. Opiera się na urządzeniu, [nigdy na adresie IP](#ip).
- **Logi**: powiązania, usunięcia i zmiany konta głównego są zapisywane w [logach moderacji](./moderation.mdx#logs). Log kary wymienia konta powiązane z ich nazwą użytkownika i, w formacie embed, ma przycisk „**Powiązane konta**”, który otwiera panel `/alt` ukaranego członka.

**Limity:** brak limitu liczby kont w grupie ani liczby grup. Kara rozszerza się na **10 kont powiązanych** naraz: kolejne są karane przy swojej następnej wiadomości lub po dołączeniu, a przycisk pod karą karze je od razu.

## 🔗 Łączenie kont komendą /alt {#alt}

Użyj komendy: ```/alt [user] [other]```

- Bez opcji: wyświetla listę grup kont powiązanych na serwerze. Przycisk „**Powiąż konta**” łączy tam dwóch członków serwera albo dwa konta spoza serwera, podając ich identyfikatory.
- Z `[user]`: wyświetla grupę tego konta albo samo to konto, jeśli nie jest powiązane z żadnym innym. Każde konto pojawia się tam ze swoim stanem (zbanowane na serwerze, na serwerze, nie ma na serwerze, w kwarantannie), konto główne na początku.
- Z `[user]` i `[other]`: od razu łączy oba konta, uznane za tę samą osobę.

Jeśli któreś z kont grupy jest już zbanowane ([Premium](/pl/premium)), konta powiązane mają wspólny ban: RaidProtect proponuje „**Zbanuj też**” pozostałe konta, „**Zdejmij ban**” ze zbanowanego konta dla wszystkich albo zdecydować „**Później**”.

Zastąp `[user]` i `[other]` wzmianką lub [identyfikatorem](../guides/id.mdx) wybranych kont. Botów nie można łączyć.

W panelu grupy:

- „**Powiąż członka**” dodaje konto do grupy: członka serwera albo identyfikator Discord konta, którego nie ma na serwerze.
- Każde konto ma własne menu „...”: „**Konto główne**” robi z niego konto, które zostaje, gdy aktywne jest [Jedno konto na osobę](#single-account), „**Otwórz jego /alt**” pokazuje jego panel, a „**Usuń z grupy**” zrywa powiązanie. Usunięte konto nie jest już traktowane jako ta sama osoba, ale jeśli zostało zbanowane razem z grupą, ban zostaje.

Konta powiązane członka znajdziesz też w [widoku moderacji `/modview`](./moderation.mdx#modview), pod przyciskiem „**Zarządzaj**”.

:::info
Komenda `/alt` i jej przyciski wymagają uprawnienia **Banuj członków**.
:::

## 🛠️ Konfiguracja podwójnych kont {#config}

1. Uruchom [komendę `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Moderacja**”.
3. Kliknij „**Konfiguruj**” obok „**Podwójne konta**”.

<Settings start="alts" />

Ekran otwiera się ustawieniem darmowym [Jedno konto na osobę](#single-account), a dalej są kary kont powiązanych, oznaczone Premium tam, gdzie go wymagają.

### Kary kont powiązanych <span className="badge-premium">Premium</span> {#modes}

Dla każdej kary wybierz, jak rozszerza się na grupę:

1. Na ekranie Podwójne konta kliknij „**Edytuj**” obok „**Kary kont powiązanych**”.
2. W oknie wybierz tryb dla każdej kary.

Selektor „**Ustaw wszystko na…**” na ekranie stosuje ten sam tryb do wszystkich kar naraz.

<SettingsModal name="altsModes" />

| Tryb | Efekt | Kary, których dotyczy |
|---|---|---|
| „**Od razu**” *(domyślnie)* | Ban: wszystkie konta powiązane są od razu banowane, obecne lub nie. Wyrzucenie: konta powiązane obecne na serwerze są także wyrzucane. Wyciszenie, jail i timeout: obecne konta są karane od razu, pozostałe po dołączeniu. | Wszystkie |
| „**Obecne od razu, pozostałe po dołączeniu**” | Obecne konta są od razu banowane, a nieobecne są banowane, jeśli dołączą do serwera w trakcie bana. | Ban |
| „**Pułapka**” | Karane jest tylko wskazane konto. Inne konto z grupy, które dołączy lub napisze w trakcie kary, jest uznane za obejście i dostaje [karę za obejście](#evasion). | Wszystkie oprócz wyrzucenia |
| „**Wyłączone**” | Kara dotyczy tylko wybranego konta. | Wszystkie |

### Kara grupowa {#group-sanction}

Gdy kara rozszerza się na kilka kont, pojawia się w historii ([`/sanctions`](./sanctions.mdx#search), `/modview`) jako **jedna kara grupowa** (na przykład „**Ban grupowy**”), która wymienia konta, których dotyczy („**Konta**”), ze stanem każdego z nich. Każde konto zachowuje własny wiersz, oznaczony „Część kary grupowej”. Anulowanie, usunięcie lub edycja (powód, czas trwania) kary grupowej działa na wszystkie konta naraz. Konto widzi w `/my-sanctions` tylko własny wiersz.

### Kara za obejście {#evasion}

Kara za obejście dotyczy konta powiązanego złapanego w trybie „**Pułapka**”: dołącza do serwera lub pisze na nim w trakcie kary swojej grupy.

1. Na ekranie Podwójne konta kliknij „**Edytuj**” obok „**Kara za obejście**”.
2. W oknie wybierz „**Kara**” i, w razie potrzeby, jej „**Czas trwania**”.

<SettingsModal name="altsEvasion" />

- „**Reszta kary**” *(domyślnie)*: konto dzieli karę grupy do jej końca, bez własnej kary.
- **Kara** (Ban, Wyrzucenie, Wyciszenie, Jail lub Timeout): jest nakładana bezpośrednio na to konto, z własnym czasem trwania, a potem obowiązuje całą grupę. Wyciszenie lub jail wracają, jeśli konto opuści serwer, a potem na niego wróci. Zostaw czas trwania pusty, aby kara była bezterminowa (np. `1h`, `3d`, `2w`).

:::info
Timeout zawsze wymaga czasu trwania, maksymalnie 28 dni. Wyciszenie i jail wymagają skonfigurowanej [roli](./sanctions.mdx#config).
:::

### Jedno konto na osobę {#single-account}

Przy tym ustawieniu, darmowym tak jak wykrywanie przez captcha, po serwerze porusza się tylko **konto główne** każdej grupy. Pozostałe konta trafiają do **kwarantanny** z [rolą jail](./sanctions.mdx#jail) (kara „**Kwarantanna**” w historii). Wychodzą z niej same, jeśli zostaną kontem głównym albo zostaną usunięte z grupy.

1. Uruchom [komendę `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Moderacja**”.
3. Kliknij „**Konfiguruj**” obok „**Podwójne konta**”.
4. Kliknij „**Włącz**” obok „**Jedno konto na osobę**”.

:::info
To ustawienie wymaga [roli jail](./sanctions.mdx#jail). Jeśli jej nie ma, okno proponuje „**Włącz i skonfiguruj jail**”: ustawienie zostaje włączone, a konta dodatkowe trafiają do kwarantanny, gdy tylko rola istnieje.
:::

Aby zmienić konto główne grupy, użyj `/alt` z jednym z kont, a potem selektora „**Edytuj konto z grupy**”.

RaidProtect zapamiętuje, czy powiązanie pochodzi od Twojego zespołu, czy od bota ([captcha](./captcha.md#activity-alts)). Ręczne potwierdzenie powiązania nałożonego przez bota zmienia je w powiązanie Twojego zespołu, a powiązanie nałożone przez Twój zespół nigdy nie wraca do statusu powiązania bota.

### Alerty o podwójnych kontach {#alerts}

Przy captcha nowy członek prawdopodobnie powiązany z członkiem Twojego serwera alarmuje Twój zespół, który łączy konta lub nie. Powiązanie nałożone z urzędu nie wywołuje alertu. Członek, którego karzesz i którego prawdopodobne podwójne konta RaidProtect zna, jest Ci również zgłaszany, w potwierdzeniu kary albo alertem „**Prawdopodobne podwójne konto: … (ukarany członek)**”.

1. Uruchom [komendę `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Moderacja**”.
3. Kliknij „**Konfiguruj**” obok „**Podwójne konta**”.
4. W wierszu „**Alerty o podwójnych kontach**” kliknij „**Progi**” lub „**Kanał i rola**”. Podsumowanie wiersza opisuje każdy próg i podaje kanał oraz rolę.

**Progi:**

| Ustawienie | Wartości | Domyślnie |
|---|---|---|
| „**Próg alertu**” | „**Nigdy**” (wątpliwości zostają w logach captcha), „**Słabe**”, „**Prawdopodobne**” lub „**Mocne**”: pewność, od której zespół dostaje alert | Prawdopodobne |
| „**Próg automatycznego powiązania**” | „**Prawdopodobne**”, „**Mocne**” lub „**Nigdy z urzędu**”: pewność, od której captcha łączy samodzielnie. Zespół i już utworzone grupy nigdy nie są łączone z urzędu | Mocne |

Próg alertu pozostaje ściśle niższy niż próg automatycznego powiązania.

**Kanał i rola:** wybierz „**Kanał alertów**” (opcjonalnie: w przeciwnym razie kanał [zgłoszeń](./reports.md), potem logi captcha, bez wzmianki) i „**Wzmianka**”: rolę, @everyone lub @here. Pola „**Utwórz kanał**” i „**Utwórz rolę**” pozwalają RaidProtect utworzyć kanał #alerty-podwojnych-kont, zamknięty dla @everyone, oraz rolę „Alerty podwójnych kont”; zaznaczone pole ma pierwszeństwo przed wybranym kanałem lub rolą. Rola dostaje powiadomienie przy pierwszym podejrzanym, potem co 5 alertów lub co godzinę.

W alercie każde prawdopodobne konto ma swój wiersz i menu „...”: „**Powiąż**” lub „**Zostaw niepowiązane**” przy wątpliwości, „**Rozłącz**” lub „**Zostaw powiązane**” przy powiązaniu nałożonym z urzędu. Jeden wybór zastępuje menu wynikiem i nazwą osoby, która zdecydowała; alert jest rozstrzygnięty, gdy rozstrzygnięte są wszystkie jego wiersze.

## Często zadawane pytania {#faq}

### Czy podwójne konta są współdzielone między serwerami?

Nie. Grupy są właściwe dla Twojego serwera i nic nie jest udostępniane innym serwerom.

### Czy RaidProtect używa adresu IP do wykrywania podwójnych kont? {#ip}

Nie. Nigdy nie pobieramy adresu IP: bot nie dostaje go od Discorda, a [Activity captcha](./captcha.md#privacy) przechodzi przez proxy Discorda, które go nie przekazuje. Podwójne konta są łączone przez Twój zespół komendą `/alt` albo wykrywane przez sprawdzenie urządzenia, wykonane za zgodą członka. Powiązanie oparte wyłącznie na urządzeniu nigdy nie jest stosowane z urzędu: jest proponowane Twojemu zespołowi. Aby dowiedzieć się więcej, przeczytaj nasz artykuł o [captcha i weryfikacji na Discordzie](/pl/learn/captcha-discord#alts).

### Co się dzieje, gdy odbanuję jedno z kont?

Zdjęcie kary z jednego z kont zdejmuje ją ze wszystkich kont grupy.

### Czy mogę powiązać konto, którego nie ma na moim serwerze?

Tak. W panelu `/alt` kliknij „**Powiąż członka**” i wpisz jego identyfikator Discord.

### Kto może używać /alt?

Członkowie z uprawnieniem **Banuj członków**.
