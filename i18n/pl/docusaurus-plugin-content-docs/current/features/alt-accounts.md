---
title: "Podwójne konta Discord: wykrywanie i kary"
heading: "Podwójne konta: jak je wykrywać i karać"
sidebar_label: Podwójne konta
description: "Wykrywaj podwójne konta na serwerze Discord, powiąż je komendą /alt i nie pozwól zbanowanemu członkowi wrócić z drugim kontem."
keywords: ["multikonto", "drugie konto", "alt", "inne konto", "obejście bana", "zbanowany wraca", "unikanie bana"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Banujesz członka na swoim serwerze Discord, a on wraca następnego dnia z drugim kontem. **Podwójne konta** RaidProtect pozwalają Twojemu zespołowi zadeklarować, że kilka kont należy do tej samej osoby. [Kary](./sanctions.mdx) jednego z nich obejmują wtedy pozostałe.

<ExperimentCard title="Identity Update">

**Identity Update** to eksperyment dostępny tylko dla serwerów <PremiumTag />.

</ExperimentCard>

<InBrief>

- <BotIcon name="User" />**Do czego służy:** powiązanie kont tej samej osoby, żeby nie omijała swoich kar.
- <BotIcon name="Alert" />**Domyślnie:** przy captchy prawdopodobne podwójne konto alarmuje Twój zespół; bot sam łączy tylko konta o pewności „**Mocne**”.
- <BotIcon name="Settings" />**Gdzie to ustawić:** <SettingsPath to={['Moderacja', 'Podwójne konta']} />

</InBrief>

## <BotIcon name="User" />Jak działają podwójne konta? {#working}

**Grupa** zbiera konta, które Twój zespół uważa za jedną osobę. Grupy są właściwe dla Twojego serwera: nic nie jest udostępniane innym serwerom. Konto dołącza do grupy na dwa sposoby:

- **Przez Twój zespół**, [komendą `/alt`](#alt).
- **Przez captchę**: [Activity captchy](./captcha.md#activity-alts) może sama powiązać dwa konta, co do których ma pewność, że należą do tej samej osoby, albo [ostrzec Twój zespół](#alerts) o prawdopodobnym powiązaniu. Opiera się na urządzeniu, [nigdy na adresie IP](#ip).

Gdy konta są powiązane:

- **Wspólne kary** <PremiumTag />: ban, wyrzucenie, wyciszenie, jail i timeout obejmują pozostałe konta grupy, zgodnie z [trybem](#modes) wybranym dla każdej kary. Kara pozostaje na nazwisko wskazanego konta, pozostałe dostają jej status. Timeouty i wyciszenia nałożone przez AutoMod Discorda także są rozszerzane.
- **Wspólne zdjęcie kary**: zdjęcie kary z dowolnego konta zdejmuje ją ze wszystkich.
- **Wyszukiwanie grupowe**: [wyszukiwanie kar](./sanctions.mdx#search) konta pokazuje też kary pozostałych kont grupy.
- **Logi**: powiązania, usunięcia i zmiany konta głównego są zapisywane w [logach moderacji](./moderation.mdx#logs). Log kary wymienia konta powiązane z ich nazwą użytkownika i, w formacie embed, ma przycisk „**Powiązane konta**”, który otwiera panel `/alt` ukaranego członka.

Kara **nigdy** nie obejmuje kont, które moderują serwer (administracja, zarządzanie serwerem, banowanie, wyrzucanie lub wykluczanie członków), właściciela ani botów.

**Limity:** brak limitu liczby kont w grupie ani liczby grup. Kara obejmuje naraz **10 kont powiązanych**: kolejne są karane przy następnej wiadomości lub po dołączeniu, a przycisk pod karą karze je od razu.

## <BotIcon name="Invite" />Powiązywanie kont komendą /alt {#alt}

<Command name="/alt [user] [other]" />

<Settings start="alt:panel" />

- **Bez opcji** komenda wyświetla listę grup kont powiązanych na serwerze. Przycisk „**Powiąż konta**” łączy tam dwóch członków serwera albo dwa konta spoza serwera po identyfikatorach.
- **Z `[user]`** wyświetla grupę tego konta albo samo to konto, jeśli nie jest powiązane z żadnym innym. Każde konto ma swój stan (zbanowane na serwerze, na serwerze, poza serwerem, w kwarantannie), a konto główne jest na początku.
- **Z `[user]` i `[other]`** łączy bezpośrednio oba konta, uznane za tę samą osobę.

Zastąp `[user]` i `[other]` wzmianką lub [identyfikatorem](../guides/id.mdx) wybranych kont. Boty nie mogą być powiązane. Przyciski `/alt` wymagają tego samego uprawnienia co komenda.

Jeśli któreś konto z grupy jest już zbanowane, konta powiązane dzielą jeden ban <PremiumTag />. RaidProtect proponuje „**Zbanuj też**” pozostałe konta, „**Zdejmij ban**” ze zbanowanego konta dla wszystkich albo decyzję „**Później**”.

### Zarządzanie grupą {#manage-group}

W panelu grupy „**Powiąż członka**” dodaje konto: członka serwera albo identyfikator Discord konta spoza serwera. Każde konto ma też menu „...”:

- „**Konto główne**” robi z niego konto, które zostaje, gdy aktywne jest [Jedno konto na osobę](#single-account).
- „**Otwórz jego /alt**” wyświetla jego panel.
- „**Usuń z grupy**” zrywa powiązanie. Usunięte konto nie jest już traktowane jako ta sama osoba, ale jeśli zostało zbanowane razem z grupą, ban pozostaje.

Konta powiązane członka znajdziesz też w [widoku moderacji `/modview`](./moderation.mdx#modview), pod przyciskiem „**Zarządzaj**”.

## <BotIcon name="Settings" />Konfiguracja podwójnych kont {#config}

1. Uruchom [komendę `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Moderacja**”.
3. Kliknij „**Konfiguruj**” obok „**Podwójne konta**”.

<Settings start="alts" />

Ekran otwiera się na ustawieniu [Jedno konto na osobę](#single-account), a dalej są kary kont powiązanych.

### Kary kont powiązanych <span className="badge-premium">Premium</span> {#modes}

<SettingsPath to={['Moderacja', 'Podwójne konta', 'Kary kont powiązanych']} />

<PremiumCard only compact>

Dla każdej kary wybierz, jak obejmuje grupę: kliknij „**Edytuj**”, a potem wybierz tryb dla każdej z nich. Selektor „**Ustaw wszystko na…**” na ekranie stosuje ten sam tryb do wszystkich kar naraz.

</PremiumCard>

<SettingsModal name="altsModes" />

| Tryb | Efekt | Kary, których dotyczy |
|---|---|---|
| „**Od razu**” *(domyślnie)* | Ban: wszystkie konta powiązane są od razu banowane, obecne lub nie. Wyrzucenie: konta powiązane obecne na serwerze są także wyrzucane. Wyciszenie, jail i timeout: obecne konta są karane od razu, pozostałe po dołączeniu. | Wszystkie |
| „**Obecne od razu, pozostałe po dołączeniu**” | Obecne konta są od razu banowane, a nieobecne są banowane, jeśli dołączą do serwera w trakcie bana. | Ban |
| „**Pułapka**” | Karane jest tylko wskazane konto. Inne konto z grupy, które dołączy lub napisze w trakcie kary, jest uznane za obejście i dostaje [karę za obejście](#evasion). | Wszystkie oprócz wyrzucenia |
| „**Wyłączone**” | Kara dotyczy tylko wybranego konta. | Wszystkie |

### Kara grupowa {#group-sanction}

Gdy kara obejmuje kilka kont, historia ([`/sanctions`](./sanctions.mdx#search), `/modview`) pokazuje **jedną karę grupową**, na przykład „**Ban grupowy**”. Wymienia dotknięte konta („**Konta**”) wraz ze stanem każdego z nich.

- Anulowanie, usunięcie lub zmiana (powód, czas trwania) kary grupowej dotyczy wszystkich kont naraz.
- Każde konto zachowuje własny wiersz, oznaczony „Część kary grupowej”. Tylko ten wiersz widzi w `/my-sanctions`.

### Kara za obejście {#evasion}

<SettingsPath to={['Moderacja', 'Podwójne konta', 'Kara za obejście']} />

Dotyczy powiązanego konta w trybie „**Pułapka**”: wchodzi na serwer lub pisze na nim w trakcie kary swojej grupy. Kliknij „**Edytuj**”, a potem wybierz „**Kara**” i, jeśli trzeba, jej „**Czas trwania**”:

- „**Reszta kary**” *(domyślnie)*: konto dzieli karę grupy do jej końca, bez własnej kary.
- **Kara** (Ban, Wyrzucenie, Wyciszenie, Jail lub Timeout): jest nakładana bezpośrednio na to konto, z własnym czasem trwania, a potem obowiązuje całą grupę. Wyciszenie lub jail wracają, jeśli konto opuści serwer, a potem na niego wróci. Zostaw czas trwania pusty, aby kara była bezterminowa (np. `1h`, `3d`, `2w`).

<SettingsModal name="altsEvasion" />

:::info
Timeout zawsze wymaga czasu trwania, maksymalnie 28 dni. Wyciszenie i jail wymagają skonfigurowanej [roli](./sanctions.mdx#config).
:::

### Jedno konto na osobę {#single-account}

<SettingsPath to={['Moderacja', 'Podwójne konta', 'Jedno konto na osobę']} />

Kliknij „**Włącz**”, aby po serwerze poruszało się tylko **konto główne** każdej grupy. Pozostałe konta trafiają do **kwarantanny** z [rolą jail](./sanctions.mdx#jail) (kara „**Kwarantanna**” w historii). Wychodzą z niej same, jeśli zostaną kontem głównym albo usunięte z grupy.

:::info
To ustawienie wymaga [roli jail](./sanctions.mdx#jail). Jeśli jej nie ma, okno proponuje „**Włącz i skonfiguruj jail**”: ustawienie zostaje włączone, a konta dodatkowe trafiają do kwarantanny, gdy tylko rola istnieje.
:::

Aby zmienić konto główne grupy, użyj `/alt` z jednym z kont, a potem selektora „**Edytuj konto z grupy**”.

RaidProtect zapamiętuje, czy powiązanie pochodzi od Twojego zespołu, czy od bota ([captcha](./captcha.md#activity-alts)). Ręczne potwierdzenie powiązania nałożonego przez bota zmienia je w powiązanie Twojego zespołu, a powiązanie nałożone przez Twój zespół nigdy nie wraca do statusu powiązania bota.

### Alerty o podwójnych kontach {#alerts}

<SettingsPath to={['Moderacja', 'Podwójne konta', 'Alerty o podwójnych kontach']} />

Zespół dostaje alert w dwóch przypadkach:

- **Przy captchy**, gdy nowy członek jest prawdopodobnie powiązany z członkiem Twojego serwera. Zespół decyduje, czy powiązać. Powiązanie nałożone z urzędu nie wysyła alertu.
- **Przy karze**, gdy RaidProtect zna prawdopodobne podwójne konta ukaranego członka. Są zgłaszane w potwierdzeniu kary albo w alercie „**Prawdopodobne podwójne konto: … (ukarany członek)**”.

Kliknij „**Progi**” lub „**Kanał i rola**”, aby ustawić te alerty. Podsumowanie w wierszu opisuje każdy próg i podaje kanał oraz rolę.

**Progi:**

| Ustawienie | Wartości | Domyślnie |
|---|---|---|
| „**Próg alertu**” | „**Nigdy**” (wątpliwości zostają w logach captcha), „**Słabe**”, „**Prawdopodobne**” lub „**Mocne**”: pewność, od której zespół dostaje alert | Prawdopodobne |
| „**Próg automatycznego powiązania**” | „**Prawdopodobne**”, „**Mocne**” lub „**Nigdy z urzędu**”: pewność, od której captcha łączy samodzielnie. Zespół i już utworzone grupy nigdy nie są łączone z urzędu | Mocne |

Próg alertu pozostaje ściśle niższy niż próg automatycznego powiązania.

**Kanał i rola:**

- „**Kanał alertów**”: opcjonalny. Bez wybranego kanału alerty trafiają na kanał [zgłoszeń](./reports.md), a potem do logów captchy, bez wzmianki.
- „**Wzmianka**”: rola, `@everyone` lub `@here`. Rola jest powiadamiana przy pierwszym podejrzeniu, a potem co 5 alertów lub co godzinę.
- „**Utwórz kanał**” i „**Utwórz rolę**”: RaidProtect tworzy kanał #alerty-podwojnych-kont, zamknięty dla `@everyone`, i rolę „Alerty podwójnych kont”. Zaznaczone pole ma pierwszeństwo przed wybranym kanałem lub rolą.

**Obsługa alertu:** każde prawdopodobne konto ma swój wiersz i menu „...”. Wybierz „**Powiąż**” lub „**Zostaw niepowiązane**” przy wątpliwości, „**Rozłącz**” lub „**Zostaw powiązane**” przy powiązaniu nałożonym z urzędu. Wybór zastępuje menu wynikiem i nazwą osoby, która zdecydowała; alert jest obsłużony, gdy obsłużone są wszystkie jego wiersze.

## Często zadawane pytania {#faq}

### Jak sprawdzić, czy członek ma podwójne konto na Discordzie?

Dzięki [captchy](./captcha.md#activity-alts) RaidProtect zespół dostaje sygnał o nowym członku, którego prawdopodobnie obsługuje ta sama osoba co członka Twojego serwera. Aby zobaczyć konta już powiązane z członkiem, użyj `/alt` z jego wzmianką lub [identyfikatorem](../guides/id.mdx).

### Jak nie pozwolić zbanowanemu członkowi wrócić z innym kontem?

Powiąż jego konta komendą `/alt`. W trybie „**Od razu**” zbanowanie jednego banuje też wszystkie pozostałe, nawet te, których nie ma na serwerze. Rozszerzanie kar jest zarezerwowane dla serwerów [Premium](/premium).

### Jak zabronić podwójnych kont na serwerze Discord?

Włącz [Jedno konto na osobę](#single-account): tylko konto główne każdej grupy zachowuje dostęp do serwera, pozostałe trafiają do kwarantanny z rolą Jail. Ustawienie działa na konta powiązane przez Twój zespół lub przez captchę.

### Czy podwójne konta są współdzielone między serwerami?

Nie. Grupy są właściwe dla Twojego serwera i nic nie jest udostępniane innym serwerom.

### Czy RaidProtect używa adresu IP do wykrywania podwójnych kont? {#ip}

Nie. Nigdy nie pobieramy adresu IP: bot nie dostaje go od Discorda, a [Activity captcha](./captcha.md#privacy) przechodzi przez proxy Discorda, które go nie przekazuje. Podwójne konta są łączone przez Twój zespół komendą `/alt` albo wykrywane przez sprawdzenie urządzenia, wykonane za zgodą członka. Powiązanie oparte wyłącznie na urządzeniu nigdy nie jest stosowane z urzędu: jest proponowane Twojemu zespołowi. Aby dowiedzieć się więcej, przeczytaj nasz artykuł o [captcha i weryfikacji na Discordzie](/learn/captcha-discord#alts).

### Co się dzieje, gdy zdejmę ban z jednego z kont?

Zdjęcie kary z jednego z kont zdejmuje ją ze wszystkich kont grupy.

### Czy mogę powiązać konto, którego nie ma na moim serwerze?

Tak. W panelu `/alt` kliknij „**Powiąż członka**” i wpisz jego identyfikator Discord.

### Kto może używać /alt?

Członkowie z uprawnieniem **Banuj członków**.
