---
title: Anti-raid
description: "RaidMode RaidProtect natychmiast blokuje masowe dołączenia na Twoim serwerze Discord i włącza się automatycznie, gdy tylko wykryje podejrzaną falę."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

{/* <RaidModeMockup /> : przestarzałe od wersji 3.5.0 (pokazuje wyrzucanie jako jedyną akcję RaidMode) */}

## RaidMode {#raid-mode}

**RaidMode** RaidProtect to funkcja awaryjna, która obsługuje nowych użytkowników próbujących dołączyć do Twojego serwera podczas [podejrzanej fali dołączeń](/pl/learn/discord-raid), przez maksymalnie 24 godziny. Nasz bot ochronny włącza go sam, gdy tylko wykryje falę, a Ty możesz też uruchomić go ręcznie. Sam wybierasz, co robimy z nowo przybyłymi: blokujemy zaproszenia, wyrzucamy ich albo wysyłamy do [captchy](./captcha.md). Aby na stałe zamknąć serwer dla nowych członków, użyj [komendy `/joinlock`](./join-lock.mdx).

### ❓ Jak działa RaidMode? {#working}

- **Wykrywanie:** **Auto RaidMode** włącza RaidMode, gdy zbyt wielu użytkowników dołącza do Twojego serwera w tym samym czasie. Domyślnie uruchamia się przy 10 dołączeniach w 10 sekund.
- **Reakcja:** podczas RaidMode nowo przybyli są traktowani zgodnie z wybraną przez Ciebie [akcją w trakcie rajdu](#action). Konta z fali, która uruchomiła tryb, są traktowane tak samo: wyrzucane albo odsyłane za captchę przy akcjach captchy.
- **Koniec:** RaidMode wyłącza się sam po [skonfigurowanym czasie](#duration), domyślnie po 5 minutach.
- **Logi:** przy każdym włączeniu i wyłączeniu na kanale logów pojawia się wiadomość.
- **Powitanie:** [wiadomość powitalna](./onboarding.md#welcome-message) milknie na czas fali, żeby nie zalać kanału powitalnego.

:::warning
Przy akcji „**Zablokuj zaproszenia**” (domyślnej) funkcje społecznościowe Discorda są niezbędne dla RaidMode. [Skorzystaj z naszego poradnika, żeby sprawdzić, czy Społeczność jest włączona na Twoim serwerze.](../guides/community.md) Pozostałe akcje działają bez Społeczności.
:::

#### Włączanie {#enable}

Użytkownik z uprawnieniem do wyrzucania członków może włączyć RaidMode ręcznie.

Użyj komendy: ```/raidmode [status] [duration]```

- Bez opcji komenda wyświetla stan RaidMode z przyciskiem do jego włączenia lub wyłączenia.
- Zastąp `[status]` wartością **True**, żeby go włączyć, albo **False**, żeby go wyłączyć.
- Zastąp `[duration]` wybranym czasem (na przykład `30m` lub `2h`, maksymalnie 24 godziny). Bez podania czasu przyjmujemy czas z Auto RaidMode.

Na kanale logów automatycznie pojawia się wiadomość o włączeniu. Ręczny RaidMode stosuje tę samą [akcję](#action) co Auto RaidMode.

#### Wyłączanie {#disable}

RaidMode wyłącza się sam po upływie swojego czasu. Możesz też zatrzymać go wcześniej komendą `/raidmode`, gdy zagrożenie minie. 😇

:::info
Komendy `raidmode` można [używać z prefiksem](../guides/prefix.md).
:::

### 🚨 Konfiguracja automatycznego RaidMode {#config}

Jeśli na Twój serwer często dołącza naraz wielu nowych członków, warto zmienić próg, żeby uniknąć fałszywych alarmów. Wszystkie ustawienia znajdują się na jednym ekranie.

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Dołączenia**”.
3. Kliknij „**Konfiguruj**” obok „**Auto RaidMode**”.

Przełącznik w prawym górnym rogu ekranu włącza lub wyłącza Auto RaidMode. RaidProtect potrzebuje uprawnienia `MANAGE_GUILD`.

<Settings start="antiraid" />

#### Próg liczby członków {#threshold}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Dołączenia**”.
3. Kliknij „**Konfiguruj**” obok „**Auto RaidMode**”.
4. W polu „**Liczba członków / 10 sekund**” wybierz 10, 15, 20 lub 30 członków albo „**Wartość własna**”.

Próg liczy się w oknie 10 sekund. Wartość domyślna to 10 członków.

:::note
Dla dobrej skuteczności systemu zalecamy wartość od 10 do 20 członków w 10 sekund.
:::

#### Czas trwania RaidMode {#duration}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Dołączenia**”.
3. Kliknij „**Konfiguruj**” obok „**Auto RaidMode**”.
4. W polu „**Czas do wyłączenia**” wybierz 1, 2, 5 lub 10 minut albo „**Wartość własna**” od 10 sekund do 24 godzin (na przykład `5m 30s`).

Domyślny czas to 5 minut.

#### Akcja w trakcie rajdu {#action}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Dołączenia**”.
3. Kliknij „**Konfiguruj**” obok „**Auto RaidMode**”.
4. W polu „**Akcja w trakcie rajdu**” wybierz akcję stosowaną wobec nowo przybyłych.

| Akcja | Efekt dla nowo przybyłych | Dostępność |
|---|---|---|
| „**Zablokuj zaproszenia**” (domyślnie) | Discord zamyka zaproszenia na serwer, nikt nowy nie wchodzi. | Za darmo, wymaga Społeczności |
| „**Wyrzucaj dołączających**” | Każdy nowo przybyły zostaje wyrzucony i dostaje wiadomość prywatną z zaproszeniem do powrotu po wyłączeniu RaidMode. | [Premium](/pl/premium) |
| „**Wyślij do captchy**” | Nowo przybyli przechodzą captchę zamiast być wyrzucani. | Za darmo, wymaga aktywnej captchy |
| „**Captcha wstrzymana na czas rajdu**” | Nowo przybyli czekają za captchą i przechodzą ją po zakończeniu fali. | Za darmo, wymaga aktywnej captchy |

:::tip
Przy akcjach captchy ustaw [uruchamianie captchy](./captcha.md#trigger) na **Automatyczne**: captcha jest wtedy wymagana tylko podczas rajdów, a w pozostałym czasie nowi członkowie wchodzą bezpośrednio.
:::

#### Tryb wyrzucania <span className="badge-premium">Premium</span> {#kick-mode}

Dawny przełącznik „**Tryb wyrzucania**” stał się akcją „**Wyrzucaj dołączających**” w [akcji w trakcie rajdu](#action). Nadal jest zarezerwowana dla serwerów [**Premium**](/pl/premium) i działa bez Społeczności Discorda. Gdy Premium wygaśnie, akcja wraca do „**Zablokuj zaproszenia**”. Podobnie akcja captchy, której captcha nie da się użyć, wraca do trybu zwykłego (fala zostaje wyrzucona, potem zaproszenia są blokowane), a nigdy do wyrzucania.

#### Automatyczne zamykanie wiadomości prywatnych {#close-dm}

Możesz skonfigurować **Auto RaidMode** tak, żeby **automatycznie zamykał wiadomości prywatne serwera** w chwili włączenia. To dodatkowa warstwa ochrony podczas rajdu: nowe konta nie mogą już pisać prywatnie do Twoich członków, żeby ich [phishingować](/pl/learn/token-grabber) lub oszukiwać.

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Dołączenia**”.
3. Kliknij „**Konfiguruj**” obok „**Auto RaidMode**”.
4. Kliknij „**Włącz**” obok „**Zamknij wiadomości prywatne**”.

Gdy RaidMode się kończy, wiadomości prywatne wracają do poprzedniej konfiguracji.

:::info
Ta opcja działa tylko z akcją „**Zablokuj zaproszenia**”, która korzysta z alertów bezpieczeństwa Discorda. Uzupełnia [stałą blokadę wiadomości prywatnych](./dm-lock.mdx): bez stałej blokady wiadomości prywatne są zamknięte tylko podczas aktywnego rajdu.
:::

### 🎫 Bypass RaidMode {#bypass-raid}

Czekasz na prawowitego członka, a rajd właśnie trwa? Pozwól mu dołączyć mimo RaidMode:

Użyj komendy: ```/bypass raid [user]```

Zastąp `[user]` wybranym [identyfikatorem](../guides/id.mdx). Ta osoba będzie miała 10 minut na dołączenie do serwera bez wyrzucenia przez RaidMode. Możesz też użyć komendy bez podawania użytkownika, żeby zobaczyć aktualną listę użytkowników z bypassem (maksymalnie 7 użytkowników jednocześnie).

:::warning
Bypass RaidMode działa tylko z akcją „**Wyrzucaj dołączających**”: użytkownika zablokowanego na poziomie zaproszenia nie można zwolnić z bypassem. Przy akcjach captchy użyj raczej [bypassu captchy](./captcha.md#bypass).
:::

## Minimalny wiek {#minage}

Minimalny wiek konta ma własną sekcję na stronie [Dołączenia i powitanie](./onboarding.md#minage): ustawienie wieku konta, wybór akcji (wyrzucenie, jail do wymaganego wieku, wstrzymanie przy wejściu) i bypass.

### 🎂 Bypass minimalnego wieku konta {#bypass-minage}

Użyj komendy ```/bypass minage [user]```, opisanej w [bypassie minimalnego wieku](./onboarding.md#bypass-minage).

## Najczęstsze pytania {#faq}

### Czy RaidMode włącza się automatycznie?

Tak. Domyślnie włączamy RaidMode, gdy tylko 10 użytkowników dołączy do Twojego serwera w 10 sekund. Ten próg można zmienić w ustawieniach Auto RaidMode.

### Co RaidMode robi z nowo przybyłymi?

To zależy od wybranej akcji: blokowanie zaproszeń (domyślnie), wyrzucanie dołączających ([Premium](/pl/premium)), wysyłanie ich do captchy albo kazanie im czekać za wstrzymaną captchą do końca fali.

### Jak włączyć RaidMode ręcznie?

Użytkownik z uprawnieniem do wyrzucania członków wykonuje komendę `/raidmode`. Na kanale logów pojawia się wtedy wiadomość o włączeniu, a wybrana akcja jest stosowana wobec nowo przybyłych.

### Czy RaidMode wyłącza się sam?

Tak. Wyłącza się po czasie wybranym w `/raidmode`, a w razie jego braku po czasie z Auto RaidMode (domyślnie 5 minut, maksymalnie 24 godziny). Możesz zatrzymać go wcześniej tą samą komendą.

### Czy trzeba włączyć Społeczność Discorda?

Tylko dla akcji „**Zablokuj zaproszenia**”, która korzysta z zamykania zaproszeń przez Discord. Akcje „**Wyrzucaj dołączających**”, „**Wyślij do captchy**” i „**Captcha wstrzymana na czas rajdu**” działają bez niej.

### Czy można pozwolić prawowitemu członkowi dołączyć podczas rajdu?

Tak, komendą `/bypass raid [user]`, gdy akcją jest „**Wyrzucaj dołączających**”: członek ma wtedy 10 minut na dołączenie bez wyrzucenia (maksymalnie 7 użytkowników z bypassem jednocześnie). Przy akcjach captchy użyj `/bypass captcha [user]`.
