---
title: Dołączenia i powitania
description: "Powitania RaidProtect witają nowych członków Twojego serwera Discord, nadają im role i filtrują zbyt świeże konta."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

**Powitania** RaidProtect zajmują się nowymi członkami Twojego serwera Discord od momentu dołączenia: **wiadomość powitalna** z kartą z ich imieniem, **role automatyczne** i **minimalny wiek konta**, który trzyma z daleka konta założone na tę okazję, często używane podczas [rajdów](/pl/learn/discord-raid). Te trzy ustawienia znajdują się w zakładce „**Dołączenia**” komendy `/settings`, obok [captcha](./captcha.md) i [Auto RaidMode](./raid-mode.md).

## ❓ Jak to działa? {#working}

Gdy użytkownik dołącza do Twojego serwera, przed przyjęciem obowiązują kolejno [RaidMode](./raid-mode.md#action), [minimalny wiek konta](#minage) i [captcha](./captcha.md). Po przyjęciu otrzymuje swoje [role automatyczne](#autorole) i [wiadomość powitalną](#welcome-message).

## 👋 Wiadomość powitalna {#welcome-message}

Wiadomość powitalna jest wysyłana na wybrany przez Ciebie kanał, gdy członek zostaje przyjęty na serwer. Zawiera **kartę powitalną** wygenerowaną dla każdego członka (jego awatar, „Witaj na” i nazwę serwera oraz jego numer członkowski, bez botów), poprzedzoną Twoim tekstem, jeśli został ustawiony. Aby rozpoznawać boty, RaidProtect potrzebuje uprawnienia **Zarządzaj serwerem**: bez niego ekran wiadomości powitalnej ostrzega Cię, a numer na karcie oraz `{server.human_count}` liczą też boty.

<Settings start="welcome" />

### Włączanie wiadomości powitalnej {#welcome-config}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Dołączenia**”.
3. Kliknij „**Konfiguruj**” obok „**Wiadomość powitalna**”.
4. W „**Kanał powitalny**” wybierz kanał tekstowy, na który zostanie wysłana wiadomość. Wybranie kanału włącza wiadomość.

Przycisk „**Usuń kanał**”, wyświetlany pod selektorem, gdy kanał jest wybrany, usuwa go: wiadomość nie jest wtedy już publikowana publicznie, aktywna zostaje tylko karta powitalna z [Activity captcha](./captcha.md#activity).

Przełącznik w prawym górnym rogu ekranu włącza lub wyłącza wiadomość powitalną. Podgląd wiadomości wyświetla się pod ekranem i aktualizuje po każdej zmianie.

:::info
Kanał powitalny nie może być kanałem captcha, jail, HoneyPot ani DISCON. Jeśli kanał zostanie usunięty, ustawienie jest czyszczone.
:::

### Tekst i zmienne {#welcome-text}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Dołączenia**”.
3. Kliknij „**Konfiguruj**” obok „**Wiadomość powitalna**”.
4. W „**Treść wiadomości**” kliknij „**Tekst**”.
5. Napisz swoją wiadomość w „**Wiadomość 1**” (maksymalnie 400 znaków na wiadomość), a potem zatwierdź. Zostaw wszystkie pola puste, aby wysyłać samą kartę: wiadomość wychodzi wtedy bez tekstu, a karta i [przyciski](#welcome-buttons) wyświetlają się same, bez kolorowego paska.

<SettingsModal name="welcomeText" />

**Kilka losowo wybieranych wiadomości:** wypełnij też „**Wiadomość 2**”, aby urozmaicić powitanie. Każde dołączenie dostaje jedną z wypełnionych wiadomości, wylosowaną, a podgląd na ekranie pokazuje pierwszą. Masz 2 wiadomości w wersji bezpłatnej i 4 z [Premium](/pl/premium) („**Wiadomość 3 (Premium)**” i „**Wiadomość 4 (Premium)**”).

Dopóki nie ustawisz żadnego tekstu, wiadomość używa domyślnego, „Witaj `{user.mention}` na **`{server.name}`**! 🎉”, w języku serwera. Możesz używać tych zmiennych:

| Zmienna | Zastępowana przez |
|---|---|
| `{user.mention}` | Wzmiankę o członku |
| `{user.name}` | Jego nazwę użytkownika |
| `{user.displayname}` | Jego wyświetlaną nazwę |
| `{user.id}` | Jego [identyfikator](../guides/id.mdx) |
| `{user.created}` | Datę utworzenia jego konta, w formie względnej (na przykład „3 lata temu”) |
| `{server.name}` | Nazwę serwera |
| `{server.member_count}` | Liczbę członków serwera |
| `{server.human_count}` | Liczbę członków serwera, bez botów |
| `{server.id}` | Identyfikator serwera |

:::tip
`{user.created}` pomaga Twojemu zespołowi od razu zauważyć konto założone tego samego dnia, na przykład: „Witaj `{user.mention}`, konto utworzone `{user.created}`.”
:::

### Wygląd {#welcome-look}

Przycisk „**Wygląd**” w „**Treść wiadomości**” otwiera okno z dwoma ustawieniami:

<SettingsModal name="welcomeLook" />

| Ustawienie | Wybór |
|---|---|
| „**Format wiadomości**” | „**Embed**” *(domyślnie)*: format klasyczny, tekst i karta w embedzie. „**Komponenty V2**”: tekst, karta i przyciski w jednym bloku, z nowym układem Discorda. |
| „**Tło karty**” | „**RaidProtect**” *(domyślnie)*: gradient RaidProtect. „**Jednolite jasne**” lub „**Jednolite ciemne**”: jednolite tło, bez gradientu. „**Kolor niestandardowy**” (**Premium**): dowolny kolor, z selektorem kolorów „**Kolor tła (premium)**”. |

Bez Premium kolor niestandardowy nie jest zapisywany, ale pozostałe Twoje wybory tak.

### Opcje {#welcome-mention}

Wiersz „**Opcje**” podsumowuje opcje wiadomości. Kliknij „**Ustaw**”, aby zmienić je w oknie:

<SettingsModal name="welcomeOptions" />

- „**Wzmiankuj członka**”, domyślnie zaznaczona: wzmianka powiadamia go, gdy jego wiadomość powitalna zostaje opublikowana. Wzmiankuje tylko nowo przybyłych, nigdy @everyone ani role.
- „**Usuń powitanie, jeśli członek szybko odejdzie**”, domyślnie odznaczona: jeśli członek opuści serwer w ciągu 30 minut (24 godzin z [Premium](/pl/premium)), jego wiadomość powitalna zostaje usunięta. Grupowe odejścia, na przykład po rajdzie, są obsługiwane razem.

### Przyciski {#welcome-buttons}

Pod wiadomością możesz dodać przyciski prowadzące do kanału serwera, na przykład „Przeczytaj regulamin”.

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Dołączenia**”.
3. Kliknij „**Konfiguruj**” obok „**Wiadomość powitalna**”.
4. W „**Zarządzaj przyciskami**” wybierz „**Dodaj przycisk**”.
5. Nadaj przyciskowi nazwę, wybierz kanał do powiązania i, jeśli chcesz, **emoji**: standardowe emoji albo emoji z tego serwera (`<:nazwa:id>`, `:nazwa:` lub jego identyfikator). Nieprawidłowe emoji nie blokuje zapisu: przycisk zostaje utworzony bez emoji.

Aby edytować lub usunąć przycisk, wybierz go na tej samej liście.

Jeśli Twój serwer ma przewodnik po serwerze (Server Guide) z akcjami, „**Zarządzaj przyciskami**” oferuje też „**Dodaj z przewodnika serwera**” („Przejmuje akcje z przewodnika serwera”). Okno „**Przyciski przewodnika serwera**” wyświetla akcje przewodnika: każda zaznaczona akcja staje się przyciskiem prowadzącym do jej kanału, z jej tytułem i emoji. Przycisk już istniejący dla tego samego kanału zostaje zastąpiony. Łączna liczba mieści się w limicie poniżej: po jego przekroczeniu nic nie jest zapisywane, a komunikat podaje maksimum.

**Limity:** 2 przyciski w wersji bezpłatnej, 4 przyciski w wersji [premium](/pl/premium). Jeśli Premium wygaśnie, wyświetlane są tylko 2 pierwsze przyciski.

### Kolor <span className="badge-premium">Premium</span> {#welcome-color}

Z [Premium](/pl/premium) kliknij „**Kolor**” w „**Treść wiadomości**”, aby wybrać kolor paska po lewej stronie wiadomości: kolor RaidProtect z listy albo dowolny kolor z selektorem kolorów „**Kolor niestandardowy**”. Jeśli go zmienisz, zastąpi kolor wybrany z listy. Bez wyboru wiadomość przyjmuje kolor pseudonimu bota, jeśli [został dostosowany](/pl/premium), a w przeciwnym razie kolor domyślny. Karta powitalna jest zabarwiona tym samym kolorem.

### Napływ i rajdy {#welcome-raid}

- **Grupowanie:** gdy wielu członków dołącza jednocześnie, dołączenia są grupowane, aby nie zalać kanału.
- **Pauza podczas rajdu:** dopóki aktywny jest [RaidMode](./raid-mode.md) RaidProtect lub [Join lock](./join-lock.mdx), żadna wiadomość powitalna nie jest wysyłana.

## 🏷️ Role automatyczne {#autorole}

Role automatyczne są nadawane każdemu nowemu członkowi zaraz po dołączeniu albo po pomyślnym przejściu [captcha](./captcha.md), jeśli jest aktywna. Zastępują dawną rolę automatyczną captcha, której ustawienie zostało przejęte automatycznie.

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Dołączenia**”.
3. Kliknij „**Konfiguruj**” obok „**Role automatyczne**”.
4. Wybierz jedną lub kilka ról.

Aby usunąć wszystkie role automatyczne, kliknij „**Zresetuj**”.

<Settings start="autorole" />

**Limity:** 3 role w wersji bezpłatnej, 10 ról w wersji [premium](/pl/premium).

:::warning
Wybieraj role bez uprawnień: rola nadawana przy dołączeniu nie powinna dawać żadnej władzy. RaidProtect odrzuca role zarządzane przez integrację, role umieszczone powyżej jego roli lub Twojej, role dające uprawnienie moderacyjne oraz rolę niezweryfikowanych z captcha. Ostrzega Cię, jeśli wybrana rola zyska uprawnienia później. Gdy wybrana rola ma odrzucone uprawnienia, komunikat o błędzie oferuje przycisk „**Usuń te uprawnienia**” („**Napraw @rola**”, jeśli ról jest kilka), który usuwa je za Ciebie, na tych samych warunkach co przy [Roli Tagu](./tag-role.md): uprawnienie **Zarządzaj rolami**, rola umieszczona wyżej i brak uprawnienia, którego sam nie masz.
:::
:::info
Jeśli Twój serwer używa innego bota do roli automatycznej, może on nadać rolę przed captcha. Zastąp go rolami automatycznymi RaidProtect.
:::

## 🤖 Dołączanie botów {#bots}

To **antybot** RaidProtect: kontroluje boty, które dołączają do Twojego serwera.

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Dołączenia**”.
3. Kliknij „**Konfiguruj**” obok „**Boty**”.

- **Role botów**: nadawane każdemu botowi zaraz po dołączeniu, **zamiast** [ról automatycznych](#autorole). Bez wybranej roli boty dostają role automatyczne. **Limity:** 1 rola w wersji bezpłatnej, 15 z [Premium](/pl/premium).
- **Wyrzucaj nieautoryzowane boty**: każdy dodany bot jest wyrzucany, chyba że został wcześniej [autoryzowany](#bypass-bot). Domyślnie wyłączone.
- **Zarządzanie dołączaniem botów**: kto może włączyć lub wyłączyć wyrzucanie i autoryzować bota przez `/bypass bot`: „**Tylko właściciel**”, „**Uwierzytelnieni administratorzy**” (uprawnienie Administrator i otwarta na serwerze sesja [Authentication Manager](./authentication-manager.mdx)) albo „**Administratorzy**” (wystarcza uprawnienie Administrator). Właściciel serwera może zawsze i tylko on zmienia to ustawienie. Domyślnie: tylko właściciel na serwerach, które już miały RaidProtect, uwierzytelnieni administratorzy na nowych.

RaidProtect odrzuca role zarządzane przez integrację, role umieszczone powyżej jego roli lub Twojej oraz role dające uprawnienie **Administrator**. Rola z uprawnieniem moderacyjnym jest akceptowana, z ostrzeżeniem: zarezerwuj ją dla zaufanych botów.

### Autoryzowanie bota {#bypass-bot}

Użyj komendy: ```/bypass bot [bot]```

Zastąp `[bot]` botem do autoryzowania: będzie mógł dołączyć do serwera **raz**, w ciągu następnych 10 minut, bez wyrzucenia. Bez bota komenda wyświetla listę aktualnie autoryzowanych botów. Każda autoryzacja jest zapisywana w Twoich logach.

:::info
RaidProtect potrzebuje uprawnienia „**Wyrzucaj członków**” i roli powyżej roli bota, aby go wyrzucić. W przeciwnym razie log to wskazuje, a bot zostaje.
:::

## 🎂 Minimalny wiek konta {#minage}

Aby wzmocnić bezpieczeństwo, możesz wymagać minimalnego wieku kont Discord nowych członków. Konta założone tuż przed rajdem nie przechodzą przez drzwi. Filtr działa przy każdym dołączeniu.

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Dołączenia**”.
3. Kliknij „**Konfiguruj**” obok „**Minimalny wiek konta**”.
4. W „**Minimalny wiek konta**” wybierz 2 godziny, 12 godzin, 1 dzień lub 2 dni, albo „**Wartość niestandardowa**” (na przykład `0y 3d 1h`, maksymalnie 10 lat).
5. W „**Akcja**” wybierz, co spotyka zbyt świeże konta.

Aby wyłączyć filtr, kliknij „**Zresetuj**”. RaidProtect potrzebuje uprawnienia `KICK_MEMBERS`.

<Settings start="minage" />

### Akcje {#minage-action}

| Akcja | Skutek dla zbyt świeżego konta |
|---|---|
| „**Wyrzuć**” (domyślnie) | Jest wyrzucane przy każdej próbie, dopóki jego konto jest zbyt młode. |
| „**Kwarantanna do wymaganego wieku**” | Wchodzi, nie widząc nic na serwerze (przez [rolę Jail](./sanctions.mdx#jail)), i wychodzi z kwarantanny, gdy osiągnie wymagany wiek, we wskazanym dniu. |
| „**Zatrzymaj przy wejściu**” | Utyka na [captcha](./captcha.md), którą może rozwiązać dopiero po osiągnięciu wieku. |

Konto dostaje wiadomość prywatną z datą, od której będzie miało dostęp do serwera. Wyrzucenia, kwarantanny i bany są zapisywane na kanale logów.

:::info
- „**Kwarantanna do wymaganego wieku**” wymaga Roli Jail, skonfigurowanej w zakładce „**Moderacja**” > „**Kary**”. Bez niej RaidProtect proponuje jej skonfigurowanie albo przejście na „**Ban do wymaganego wieku**”: konto opuszcza serwer, a jego ban jest automatycznie zdejmowany we właściwym dniu.
- „**Zatrzymaj przy wejściu**” wymaga aktywnej [captcha](./captcha.md).
:::

### 🎫 Bypass minimalnego wieku {#bypass-minage}

Użyj komendy: ```/bypass minage [user]```

Zastąp `[user]` wybranym [identyfikatorem](../guides/id.mdx), a ten użytkownik będzie miał 10 minut na dołączenie do serwera bez blokady przez wymagany wiek. Możesz też użyć komendy bez podawania użytkownika, aby poznać aktualną listę użytkowników z bypassem. Zdejmuje też kwarantannę ze zbyt świeżego konta. `/unjail` jej nie zdejmuje: wskazuje komendę, której należy użyć.

## Często zadawane pytania {#faq}

### Kiedy wysyłana jest wiadomość powitalna?

Gdy członek zostaje przyjęty: zaraz po dołączeniu, jeśli captcha go nie dotyczy, a w przeciwnym razie po pomyślnym przejściu captcha. Nie jest wysyłana podczas rajdu ani Join locka.

### Czy można usunąć kartę powitalną?

Nie, karta powitalna jest dołączana do każdej wiadomości powitalnej. Możesz za to zmienić jej tło w [Wyglądzie](#welcome-look): gradient RaidProtect, jednolite jasne lub ciemne tło albo dowolny kolor z Premium.

### Ile ról automatycznych można nadawać?

3 role w wersji bezpłatnej i 10 z Premium. Role z uprawnieniem moderacyjnym są odrzucane.

### Czy role automatyczne są nadawane przed captcha?

Nie. Gdy captcha dotyczy członka, jego role automatyczne są nadawane po pomyślnym przejściu captcha.

### Jaki minimalny wiek wybrać?

Wartość od kilku godzin do 1 dnia wystarcza, aby odsiać większość kont założonych na rajd, nie przeszkadzając prawdziwym członkom. [Komenda `/setup`](../setup.md) ustawia domyślnie 6 godzin.

### Czy zbyt świeże konto jest banowane?

Nie, nie domyślnie: jest wyrzucane przy każdej próbie. Możesz też objąć je kwarantanną do wymaganego wieku albo zatrzymać za captcha. Ban czasowy to tylko rozwiązanie awaryjne, gdy rola Jail nie jest skonfigurowana.
