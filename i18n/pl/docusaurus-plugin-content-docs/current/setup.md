---
title: Instalacja
description: "Zainstaluj i skonfiguruj RaidProtect na swoim serwerze Discord w kilka minut, za pomocą kreatora /setup, a potem panelu /settings."
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Konfiguracja RaidProtect na serwerze Discord","description":"Zainstaluj i skonfiguruj bota ochronnego RaidProtect za pomocą komend /setup i /settings.","step":[{"@type":"HowToStep","position":1,"name":"Uruchom /setup","text":"Wpisz /setup na kanale, na którym bot jest aktywny, aby otworzyć kreator instalacji."},{"@type":"HowToStep","position":2,"name":"Wybierz moduły","text":"Zaznacz funkcje do zainstalowania w menu „Wybierz moduły do zainstalowania”, a potem kliknij „Włącz”."},{"@type":"HowToStep","position":3,"name":"Zatwierdź podsumowanie","text":"Bot pokazuje podsumowanie tego, co utworzy i włączy. Kliknij „Włącz” ponownie, aby to zastosować."},{"@type":"HowToStep","position":4,"name":"Dostosuj w /settings","text":"Używaj /settings w dowolnej chwili: panel grupuje ustawienia w pięciu zakładkach: Ogólne, Dołączenia, Ochrona, Moderacja i Narzędzia."}]}).replace(/</g, '\\u003c')}</script>
</Head>

RaidProtect konfiguruje się dwiema komendami: [`/setup`](#install), kreatorem, który za jednym razem instaluje podstawowe zabezpieczenia, oraz [`/settings`](#settings), panelem, w którym w dowolnej chwili ustawisz całą resztę. Ten przewodnik wyjaśnia, jak z nich korzystać.

## Od czego zacząć {#etapes}

Dla serwera, który startuje od zera, zalecana kolejność jest taka:

1. **Uruchom [`/setup`](#install)** i wybierz moduły do zainstalowania. RaidProtect tworzy kanał logów oraz potrzebne kanały i role, a zmiany stosuje po podsumowaniu.
2. **Otwórz zakładkę „Dołączenia” w [`/settings`](#settings)**: ustaw [captcha](./features/captcha.md), [Auto RaidMode](./features/raid-mode.md) i [powitanie nowych członków](./features/onboarding.md).
3. **Otwórz zakładkę „Moderacja”**: sprawdź kanał logów i [kary](./features/sanctions.mdx) (role jail i mute).
4. **Ustaw [anti-spam](./features/anti-spam.mdx)** w zakładce „Ochrona”: na początek wystarczy gotowy zestaw ustawień.

:::info Społeczność Discord
[Tryb Społeczność](./guides/community.md) na Discordzie jest wymagany tylko przez kilka ustawień, takich jak blokowanie zaproszeń w Auto RaidMode i [blokada wiadomości prywatnych](./features/dm-lock.mdx). Captcha działa bez niego.
:::

## Instalacja z kreatorem {#install}

Komenda `/setup` jest zarezerwowana dla administratorów. Za jednym razem instaluje wybrane przez Ciebie moduły, ze sprawdzonymi wartościami domyślnymi, które potem dostosujesz w `/settings`.

### 🔧 Wybór modułów {#recommended}

1. Uruchom komendę `/setup`.
2. W menu „**Wybierz moduły do zainstalowania**” zaznacz potrzebne funkcje: Komendy tekstowe, Auto RaidMode, Captcha, Minimalny wiek konta, Anti-spam, Zgłoszenia, Rola Tagu, Blokada wiadomości prywatnych i HoneyPot. Moduły, które już działają, są zaznaczone z góry.
3. Kliknij „**Włącz**”.
4. Bot podsumowuje, co utworzy lub wykorzysta ponownie. Kliknij „**Włącz**” jeszcze raz, aby zastosować zmiany, albo „**Wstecz**”, aby zmienić wybór.

<Settings start="setup" />

Po zatwierdzeniu RaidProtect:

- tworzy kanał `#raidprotect-logs`, jeśli nie istnieje, widoczny dla administratorów i osoby, która dodała bota;
- odbiera `@everyone` niebezpieczne uprawnienia (Administrator, Banuj członków, Wyrzucaj członków, Zarządzaj serwerem, kanałami, rolami, wiadomościami, webhookami i wątkami, Wspominaj @everyone, @here i wszystkie role, Moderuj członków);
- włącza każdy wybrany moduł z jego wartościami domyślnymi: prefiks `?`, Auto RaidMode przy 10 członkach w 10 sekund, captcha z kanałem `#weryfikacja` i rolą `@Niezweryfikowany`, minimalny wiek konta 6 godzin, anti-spam i zgłoszenia włączone, rola `@Tag`, blokada wiadomości prywatnych, kanał-pułapka [HoneyPot](./features/honeypot.md).

:::tip Wyłączanie modułu
Odznaczenie modułu w `/setup` go nie wyłącza. Aby wyłączyć funkcję, przejdź do [`/settings`](#settings).
:::

[Role automatyczne i wiadomość powitalna](./features/onboarding.md) nie należą do kreatora: ustaw je w zakładce „**Dołączenia**” w `/settings`.

### 🧭 Nowy kreator instalacji {#wizard}

Nowy kreator `/setup` zastępuje listę modułów przewodnikiem krok po kroku:

- **Sekcja po sekcji**: Ogólne (z językiem serwera), Dołączenia, Ochrona i Moderacja, po jednym kroku naraz. **Widok skrócony** zbiera wszystko na jednym ekranie, jednym kliknięciem.
- **Propozycje dopasowane do serwera**: zależnie od wielkości serwera, tego, czy jest publiczny, społecznościowy albo ma tag, kreator zaznacza z góry zalecane zabezpieczenia i podaje powód.
- **Więcej modułów**: [wiadomość powitalna](./features/onboarding.md#welcome-message) (z jej kanałem), filtr [Inne serwery](./features/automod.md#servers), który usuwa zaproszenia na inne serwery, oraz [prewencyjny slowmode](./features/slowmode.md) ([Premium](/pl/premium)) na wybranym kanale. [DISCON](./features/discon.md) jest tam wyjaśniony: działa zawsze, bez niczego do instalowania.
- **Sprawdzenie przed startem**: kreator wskazuje uprawnienia, których brakuje RaidProtect, oraz role umieszczone wyżej niż jego rola, z przyciskiem „**Sprawdź ponownie**”.
- **Podsumowanie** tego, co zostanie utworzone, zmienione lub ustawione. Nic nie jest stosowane przed kliknięciem „**Zainstaluj**”.
- **Serwer, który jest już skonfigurowany, jest sprawdzany, nie robiony od nowa**: istniejący panel captcha i już włączona blokada wiadomości prywatnych zostają.
- **A potem**: podgląd [audytu bezpieczeństwa](./features/audit.md) kończy instalację, ze skrótami do przetestowania captcha, dostosowania wiadomości powitalnej i otwarcia wszystkich ustawień. Nieudany krok można ponowić, uruchamiając `/setup` jeszcze raz.

## Zmiana konfiguracji {#settings}

Komenda `/settings` otwiera panel RaidProtect. Jest zarezerwowana dla administratorów i wyświetla się jako tymczasowa wiadomość prywatna, widoczna tylko dla Ciebie.

### 🔍 Panel {#menu}

Ustawienia są ułożone w pięciu zakładkach:

- **Ogólne**: [język](./language.md), [komendy tekstowe](./guides/prefix.md), [uprawnienia](./guides/prefix.md#permissions), strefa czasowa serwera i [hierarchia ról](#hierarchy).
- **Dołączenia**: [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [minimalny wiek konta](./features/onboarding.md#minage), [role automatyczne](./features/onboarding.md#autorole) i [wiadomość powitalna](./features/onboarding.md#welcome-message).
- **Ochrona**: [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [Automod](./features/automod.md) ([filtr obrazów](./features/scam-images.md), [linki](./features/automod.md#links), [inne serwery](./features/automod.md#servers) i [rozszerzenia plików](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [prewencyjny slowmode](./features/slowmode.md), [Authentication Manager](./features/authentication-manager.mdx) i [blokada wiadomości prywatnych](./features/dm-lock.mdx).
- **Moderacja**: [kary](./features/sanctions.mdx), [podwójne konta](./features/alt-accounts.md)\*, logi, [zgłoszenia](./features/reports.md) i [przejrzystość](./features/transparency.md).
- **Narzędzia**: [rola tagu](./features/tag-role.md), [blokada kanału](./features/channel-lock.md), [rola na dyżurze](./features/moderation.mdx#onduty) i buforowanie wiadomości.

\* Należy do Identity Update, jest w fazie eksperymentu i już dostępne w becie.

Każdy wiersz pokazuje bieżącą wartość ustawienia i przycisk: „**Konfiguruj**” otwiera osobny ekran, „**Edytuj**” otwiera okno do wpisania wartości. Każda zmiana działa od razu.

`/settings` otwiera się nawet wtedy, gdy RaidProtect nie ma uprawnień **Zarządzaj kanałami** lub **Zarządzaj rolami**. Każda akcja, która ich potrzebuje („**Utwórz dla mnie**”, włączenie captcha lub wybór jej kanału, kanał HoneyPot, jail i zgłoszeń), odmawia wtedy, wskazując brakujące uprawnienia. Na ekranie captcha selektor kanału oraz przyciski „**Utwórz**” i „**Włącz**” są wyszarzone, dopóki RaidProtect nie ma uprawnień **Wyrzucaj członków** i **Zarządzaj rolami**.

Po aktualizacji plakietka **Nowość** przez dwa tygodnie oznacza ustawienia, które dopiero się pojawiły, a także ich zakładkę, dopóki jej nie otworzysz.

Poznaj panel poniżej, przyciski są klikalne:

<Settings start="home:arrivals" />

:::info Funkcje Premium
Ekrany zarezerwowane dla [Premium](/pl/premium) można nadal przeglądać.
:::

### 🕒 Strefa czasowa {#timezone}

Strefa czasowa służy do wszystkiego, co RaidProtect publikuje o stałej godzinie, jak [podsumowania przejrzystości](./features/transparency.md#recaps).

1. Uruchom komendę `/settings`.
2. W zakładce „**Ogólne**” kliknij „**Edytuj**” obok „**Strefa czasowa**”.
3. Wybierz przesunięcie UTC albo wpisz identyfikator strefy czasowej, na przykład `Europe/Paris`, aby czas letni był uwzględniany automatycznie.

Bez ustawienia serwer działa w UTC.

### 🪜 Hierarchia ról {#hierarchy}

Discord pozwala botowi zarządzać tylko rolami umieszczonymi poniżej jego najwyższej roli. Rolę powyżej RaidProtect bot nie może ani nadać, ani odebrać, ani ukarać członka, który ją ma. Ekran „**Hierarchia**” robi przegląd:

1. Uruchom komendę `/settings`.
2. W zakładce „**Ogólne**” kliknij „**Sprawdź**” obok „**Hierarchia**”.

<Settings start="hierarchy" />

Ekran podaje pozycję najwyższej roli RaidProtect, a potem:

- **Ustawienia, które nie mogą działać**: role powyżej RaidProtect, które mimo to musi nadawać lub odbierać, jak rola jail albo rola automatyczna, wraz z ustawieniem, które z nich korzysta.
- **Role powyżej RaidProtect**: każda z liczbą członków. RaidProtect nie może karać tych członków.
- **Role zarządzane przez integrację**: role bota, boostów albo subskrypcji. Nikt nie nadaje ich ręcznie; jeśli są powyżej RaidProtect, jedynie uniemożliwiają mu karanie członków, którzy je mają.

Aby to naprawić, otwórz Ustawienia serwera > Role, przeciągnij rolę RaidProtect nad role, którymi ma zarządzać, a potem kliknij „**Sprawdź ponownie**”. „**Jak podnieść RaidProtect**” przypomina te kroki.

:::info
Rolę możesz przenieść tylko poniżej swojej najwyższej roli, chyba że jesteś właścicielem serwera.
:::

### 🔄 Resetowanie ustawienia {#reset}

1. Przejdź do wybranego ustawienia.
2. Kliknij „**Zresetuj**”.

Reset działa od razu, bez potwierdzenia. Tylko czynności destrukcyjne, jak usunięcie captcha, wymagają potwierdzenia.

### 🎨 Personalizacja bota <span className="badge-premium">Premium</span> {#customize}

Przycisk „**Personalizuj**” na dole panelu zmienia wygląd RaidProtect na Twoim serwerze: pseudonim, awatar, baner, czcionkę, efekt i kolory pseudonimu.

<Settings start="customize" />

Akceptowane obrazy to PNG, JPEG, GIF lub WebP, do 10 MB. Gdy Premium się skończy, awatar, baner i styl pseudonimu wracają do tych z RaidProtect; pseudonim zostaje.

## Jaka konfiguracja dla Twojego serwera? {#quelle-config}

Kreator `/setup` obejmuje już najważniejsze. Jeśli zaczynasz od zera albo przygotowujesz instalację z pomocą AI, znajdź to, co pasuje do Twojego serwera: każda potrzeba wskazuje funkcję, która na nią odpowiada.

- **[Rajdy](/pl/learn/discord-raid), fale kont wpadających naraz**: [Auto RaidMode](./features/raid-mode.md) blokuje lub filtruje dołączenia na czas ataku, a [DISCON](./features/discon.md) pozwala zaostrzyć ochronę całego serwera jednym kliknięciem.
- **[Spam](/pl/learn/spam-discord), reklamy, linki do oszustw**: [anti-spam](./features/anti-spam.mdx) karze automatycznie, a [HoneyPot](./features/honeypot.md) łapie konta spamujące w pułapkę.
- **[Boty](/pl/learn/self-bot) dołączające masowo**: [captcha](./features/captcha.md) każe każdemu nowemu członkowi udowodnić, że jest człowiekiem, a [minimalny wiek konta](./features/onboarding.md#minage) odsiewa konta założone dzień wcześniej.
- **Oszustwa w formie obrazów** (fałszywe giveaway, phishing): [filtr obrazów](./features/scam-images.md) wykrywa je i usuwa.
- **Ryzyko [nuke](/pl/learn/discord-nuke) lub przejęte konta staffu**: zastosuj [zasadę najmniejszych uprawnień](/pl/learn/least-privilege) i [Authentication Manager](./features/authentication-manager.mdx).
- **Społeczność, która może pomóc w moderacji**: włącz [zgłoszenia](./features/reports.md).

Potem dostosuj [kary](./features/sanctions.mdx) (wyrzucenie, timeout, ban, jail) do swojego serwera.

:::info Problem z konfiguracją?
Jeśli napotkasz problem, zajrzyj do sekcji [Usterki](./guides/malfunctions.md) albo dołącz do naszego [serwera wsparcia](https://raidprotect.bot/discord), aby uzyskać pomoc.
:::
