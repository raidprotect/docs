---
title: "Wiadomość powitalna Discord i automatyczne role"
heading: "Dołączenia: powitaj i filtruj nowych członków"
sidebar_label: Dołączenia i powitania
description: "Powitaj nowych członków serwera Discord wiadomością i kartą, nadaj im automatyczną rolę i odfiltruj świeżo założone konta."
keywords: ["powitanie", "wiadomość powitalna", "pożegnanie", "autorola", "rola po wejściu", "wiek konta", "nowe konta", "zdjęcie profilowe"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Nowy członek serwera Discord powinien czuć się oczekiwany i dostać właściwą rolę, bez udziału kogokolwiek z zespołu. RaidProtect wysyła mu **wiadomość powitalną** z kartą z jego nazwą i nadaje **role automatyczne**. Kontroluje też dodawane **boty** i trzyma z daleka **konta założone na tę okazję**, często używane podczas [rajdów](/learn/discord-raid).

<InBrief>

- <BotIcon name="User" />**Do czego służy:** wita każdego nowego członka, nadaje mu role i odrzuca zbyt świeże konta.
- <BotIcon name="Time" />**Domyślnie:** brak wiadomości powitalnej, dopóki nie wybierzesz kanału.
- <BotIcon name="Settings" />**Gdzie to ustawić:** <SettingsPath to={['Dołączenia']} />, obok [captcha](./captcha.md) i [Auto RaidMode](./raid-mode.md).

</InBrief>

## <BotIcon name="User" />Co się dzieje, gdy ktoś dołącza do serwera? {#working}

RaidProtect najpierw sprawdza konto, a potem je wita. Odrzucone konto nie dostaje więc ani roli automatycznej, ani wiadomości powitalnej.

1. **Kontroluje dołączenie.** Działają [tryb rajdu](./raid-mode.md#action), [minimalny wiek konta](#minage), a potem [captcha](./captcha.md), jeśli są włączone.
2. **Wita członka.** Po przyjęciu członek dostaje [role automatyczne](#autorole) i [wiadomość powitalną](#welcome-message).

## <BotIcon name="ChannelText" />Wiadomość powitalna {#welcome-message}

Wiadomość powitalna jest wysyłana na wybrany kanał, gdy członek zostaje przyjęty na serwer. Zawiera Twój tekst, jeśli go napisałeś, oraz **kartę powitalną** generowaną dla każdego członka: jego awatar, „Witaj na” i nazwę serwera oraz numer członka, bez botów.

<Settings start="welcome" />

### Włączanie wiadomości powitalnej {#welcome-config}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Dołączenia**”.
3. Kliknij „**Konfiguruj**” obok „**Wiadomość powitalna**”.
4. W „**Kanał powitalny**” wybierz kanał tekstowy, na który zostanie wysłana wiadomość. Wybranie kanału włącza wiadomość.

Kanał powitalny nie może być kanałem captcha, jail, HoneyPot ani DISCON. Jeśli kanał zostanie usunięty, ustawienie jest czyszczone.

Przełącznik w prawym górnym rogu ekranu włącza lub wyłącza wiadomość powitalną. Podgląd wiadomości wyświetla się pod ekranem i aktualizuje po każdej zmianie.

Przycisk „**Usuń kanał**”, wyświetlany pod selektorem, gdy kanał jest wybrany, usuwa go: wiadomość nie jest wtedy już publikowana publicznie, aktywna zostaje tylko karta powitalna z [Activity captcha](./captcha.md#activity).

:::info
Aby rozpoznawać boty, RaidProtect potrzebuje uprawnienia **Zarządzaj serwerem**. Bez niego ekran wiadomości powitalnej ostrzega, a numer na karcie oraz `{server.human_count}` liczą też boty.
:::

### Tekst i zmienne {#welcome-text}

<SettingsPath to={['Dołączenia', 'Wiadomość powitalna', 'Treść wiadomości', 'Tekst']} />

Napisz wiadomość w „**Wiadomość 1**” (najwyżej 400 znaków na wiadomość), a potem zatwierdź. Zostaw wszystkie pola puste, aby wysłać samą kartę: wiadomość idzie wtedy bez tekstu, a karta i [przyciski](#welcome-buttons) wyświetlają się same, bez kolorowego paska.

<SettingsModal name="welcomeText" />

**Kilka losowo wybieranych wiadomości:** wypełnij też „**Wiadomość 2**”, aby urozmaicić powitanie. Każde dołączenie dostaje jedną z wypełnionych wiadomości, wylosowaną, a podgląd na ekranie pokazuje pierwszą. Masz 2 wiadomości w wersji bezpłatnej i 4 z [Premium](/premium) („**Wiadomość 3 (Premium)**” i „**Wiadomość 4 (Premium)**”).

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

<SettingsPath to={['Dołączenia', 'Wiadomość powitalna', 'Treść wiadomości', 'Wygląd']} />

Przycisk „**Wygląd**” otwiera okno z dwoma ustawieniami:

<SettingsModal name="welcomeLook" />

| Ustawienie | Wybór |
|---|---|
| „**Format wiadomości**” | „**Embed**” *(domyślnie)*: format klasyczny, tekst i karta w embedzie. „**Komponenty V2**”: tekst, karta i przyciski w jednym bloku, z nowym układem Discorda. |
| „**Tło karty**” | „**RaidProtect**” *(domyślnie)*: gradient RaidProtect. „**Jednolite jasne**” lub „**Jednolite ciemne**”: jednolite tło, bez gradientu. „**Kolor niestandardowy**” (<PremiumTag />): dowolny kolor, wybierany selektorem „**Kolor tła (premium)**”. |

Bez Premium kolor niestandardowy nie jest zapisywany, ale pozostałe Twoje wybory tak.

### Opcje {#welcome-mention}

<SettingsPath to={['Dołączenia', 'Wiadomość powitalna', 'Opcje']} />

Wiersz „**Opcje**” podsumowuje opcje wiadomości. Kliknij „**Ustaw**”, aby zmienić je w oknie:

<SettingsModal name="welcomeOptions" />

- „**Wzmiankuj członka**”, domyślnie zaznaczona: wzmianka powiadamia go, gdy jego wiadomość powitalna zostaje opublikowana. Wzmiankuje tylko nowo przybyłych, nigdy `@everyone` ani role.
- „**Usuń powitanie, jeśli członek szybko odejdzie**”, domyślnie odznaczona: jeśli członek opuści serwer w ciągu 30 minut (24 godzin z [Premium](/premium)), jego wiadomość powitalna zostaje usunięta. Grupowe odejścia, na przykład po rajdzie, są obsługiwane razem.

### Przyciski {#welcome-buttons}

<SettingsPath to={['Dołączenia', 'Wiadomość powitalna', 'Zarządzaj przyciskami']} />

Pod wiadomością możesz dodać przyciski prowadzące do kanału serwera, na przykład „Przeczytaj regulamin”. Wybierz „**Dodaj przycisk**”, nadaj mu nazwę i wskaż kanał, do którego ma prowadzić.

Możesz też nadać mu **emoji**: standardowe albo z tego serwera (`<:nazwa:id>`, `:nazwa:` lub jego identyfikator). Nieprawidłowe emoji nie blokuje zapisu: przycisk powstaje bez emoji.

Aby edytować lub usunąć przycisk, wybierz go na tej samej liście.

Jeśli Twój serwer ma przewodnik po serwerze (Server Guide) z akcjami, „**Zarządzaj przyciskami**” oferuje też „**Dodaj z przewodnika serwera**” („Przejmuje akcje z przewodnika serwera”). Okno „**Przyciski przewodnika serwera**” wyświetla akcje przewodnika: każda zaznaczona akcja staje się przyciskiem prowadzącym do jej kanału, z jej tytułem i emoji. Przycisk już istniejący dla tego samego kanału zostaje zastąpiony. Łączna liczba mieści się w limicie poniżej: po jego przekroczeniu nic nie jest zapisywane, a komunikat podaje maksimum.

**Limity:** 2 przyciski w wersji bezpłatnej, 4 przyciski w wersji [premium](/premium). Jeśli Premium wygaśnie, wyświetlane są tylko 2 pierwsze przyciski.

### Kolor <span className="badge-premium">Premium</span> {#welcome-color}

<PremiumCard only compact>

Nadaj wiadomości powitalnej swój kolor: pasek po lewej i karta przyjmą ten sam odcień.

W „**Treść wiadomości**” kliknij „**Kolor**”, a potem weź kolor z listy albo wybierz własny przez „**Kolor niestandardowy**”.

Bez wyboru wiadomość przyjmuje kolor Twojego [spersonalizowanego bota](/premium), a jeśli go nie ma, kolor domyślny.

</PremiumCard>

### Napływ i rajdy {#welcome-raid}

- **Grupowanie:** gdy wielu członków dołącza jednocześnie, dołączenia są grupowane, aby nie zalać kanału.
- **Pauza podczas rajdu:** dopóki aktywny jest [RaidMode](./raid-mode.md) RaidProtect lub [Join lock](./join-lock.mdx), żadna wiadomość powitalna nie jest wysyłana.

## <BotIcon name="Role" />Role automatyczne {#autorole}

Role automatyczne są nadawane każdemu nowemu członkowi zaraz po dołączeniu albo po pomyślnym przejściu [captcha](./captcha.md), jeśli jest aktywna. Zastępują dawną rolę automatyczną captcha, której ustawienie zostało przejęte automatycznie.

<SettingsPath to={['Dołączenia', 'Role automatyczne']} />

Wybierz jedną lub kilka ról. Aby usunąć wszystkie role automatyczne, kliknij „**Zresetuj**”.

<Settings start="autorole" />

**Limity:** 3 role w wersji bezpłatnej, 10 ról w wersji [premium](/premium).

**Wybieraj role bez uprawnień:** rola nadawana przy dołączeniu nie powinna dawać żadnej władzy. RaidProtect odrzuca:

- role zarządzane przez integrację;
- role umieszczone nad jego rolą lub Twoją;
- role z uprawnieniem moderacyjnym;
- niezweryfikowaną rolę captcha.

Ostrzega, jeśli wybrana rola później zyska uprawnienia. Gdy wybrana rola ma niedozwolone uprawnienia, ramka błędu proponuje przycisk „**Usuń te uprawnienia**” („**Napraw @rola**”, gdy ról jest kilka), który usuwa je za Ciebie. Warunki są takie same jak dla [Roli tagu](./tag-role.md): uprawnienie **Zarządzaj rolami**, rola umieszczona wyżej i brak uprawnień, których sam nie masz.

:::warning
Jeśli Twój serwer używa innego bota do roli automatycznej, może on nadać rolę przed captcha. Zastąp go rolami automatycznymi RaidProtect.
:::

## <BotIcon name="Bots" />Dołączanie botów {#bots}

**Antybot** RaidProtect kontroluje boty, które dołączają do Twojego serwera.

<SettingsPath to={['Dołączenia', 'Boty']} />

- **Role botów:** nadawane każdemu botowi zaraz po dołączeniu, **zamiast** [ról automatycznych](#autorole). Bez wybranej roli boty dostają role automatyczne. **Limity:** 1 rola w wersji bezpłatnej, 15 z [Premium](/premium).
- **Wyrzucaj nieautoryzowane boty:** każdy dodany bot jest wyrzucany, chyba że został wcześniej [autoryzowany](#bypass-bot). Domyślnie wyłączone.
- **Zarządzanie dołączaniem botów:** kto może włączać i wyłączać wyrzucanie oraz autoryzować bota przez `/bypass bot`.

| Zarządzanie dołączaniem botów | Kto może to zrobić |
|---|---|
| „**Tylko właściciel**” | Właściciel serwera. |
| „**Uwierzytelnieni administratorzy**” | Członkowie z uprawnieniem Administrator i otwartą na serwerze sesją [Authentication Managera](./authentication-manager.mdx). |
| „**Administratorzy**” | Członkowie z uprawnieniem Administrator, bez sesji. |

Domyślnie jest to sam właściciel na serwerach, które miały już RaidProtect, i uwierzytelnieni administratorzy na nowych. Właściciel serwera zawsze może to zrobić i tylko on zmienia to ustawienie.

Dla ról botów RaidProtect odrzuca role zarządzane przez integrację, umieszczone nad jego rolą lub Twoją oraz te z uprawnieniem **Administrator**. Rola z uprawnieniem moderacyjnym jest przyjmowana z ostrzeżeniem: zostaw ją zaufanym botom.

### Autoryzowanie bota {#bypass-bot}

<Command name="/bypass bot [bot]" />

Ta komenda podlega [zarządzaniu dołączaniem botów](#bots): domyślnie trzeba być właścicielem serwera albo uwierzytelnionym administratorem. Zastąp `[bot]` botem do autoryzowania: będzie mógł dołączyć do serwera **raz**, w ciągu następnych 10 minut, bez wyrzucenia. Bez bota komenda wyświetla listę aktualnie autoryzowanych botów. Każda autoryzacja jest zapisywana w logach.

:::info
RaidProtect potrzebuje uprawnienia „**Wyrzucaj członków**” i roli powyżej roli bota, aby go wyrzucić. W przeciwnym razie log to wskazuje, a bot zostaje.
:::

## <BotIcon name="Calendar" />Minimalny wiek konta {#minage}

Rajdy często używają kont założonych tuż wcześniej. Wymagaj minimalnego wieku kont Discord nowych członków: zbyt świeże konta są wyrzucane albo wstrzymywane. Filtr działa przy każdym dołączeniu, nie tylko podczas rajdu.

<SettingsPath to={['Dołączenia', 'Minimalny wiek konta']} />

1. W „**Minimalny wiek konta**” wybierz 2 godziny, 12 godzin, 1 dzień lub 2 dni albo „**Wartość niestandardowa**” (na przykład `0y 3d 1h`, najwyżej 10 lat).
2. W „**Akcja**” wybierz, co dzieje się ze zbyt świeżymi kontami.

Aby wyłączyć filtr, kliknij „**Zresetuj**”. RaidProtect potrzebuje uprawnienia `KICK_MEMBERS`.

<Settings start="minage" />

### Akcje {#minage-action}

| Akcja | Skutek dla zbyt świeżego konta |
|---|---|
| „**Wyrzuć**” (domyślnie) | Jest wyrzucane przy każdej próbie, dopóki jego konto jest zbyt młode. |
| „**Kwarantanna do wymaganego wieku**” | Wchodzi, nie widząc nic na serwerze (przez [rolę Jail](./sanctions.mdx#jail)), i wychodzi z kwarantanny, gdy osiągnie wymagany wiek, we wskazanym dniu. |
| „**Zatrzymaj przy wejściu**” | Utyka na [captcha](./captcha.md), którą może rozwiązać dopiero po osiągnięciu wieku. |

Konto dostaje wiadomość prywatną z datą, od której będzie miało dostęp do serwera. Wyrzucenia, kwarantanny i bany są zapisywane na kanale logów.

Dwie akcje wymagają dodatkowego ustawienia:

- „**Kwarantanna do wymaganego wieku**” wymaga roli Jail, skonfigurowanej w zakładce „**Moderacja**” > „**Kary**”. Bez niej RaidProtect proponuje jej skonfigurowanie albo wybranie zamiast tego „**Ban do wymaganego wieku**”: konto opuszcza serwer, a jego ban jest zdejmowany automatycznie we właściwym dniu.
- „**Zatrzymaj przy wejściu**” wymaga aktywnej [captcha](./captcha.md).

### Autoryzowanie zbyt świeżego konta {#bypass-minage}

<Command name="/bypass minage [user]" />

Zastąp `[user]` [identyfikatorem](../guides/id.mdx) członka: ma 10 minut, aby dołączyć do serwera bez blokady z powodu wymaganego wieku. Bez użytkownika komenda wyświetla listę aktualnie autoryzowanych użytkowników.

Komenda zdejmuje też kwarantannę ze zbyt świeżego konta. `/unjail` jej nie zdejmuje: wskazuje komendę, której trzeba użyć.

## Często zadawane pytania {#faq}

### Jak ustawić wiadomość powitalną na Discordzie?

Z RaidProtect wpisz `/settings`, otwórz zakładkę „**Dołączenia**” i kliknij „**Konfiguruj**” obok „**Wiadomość powitalna**”. Wybierz kanał: wiadomość jest włączona, z domyślnym tekstem i kartą z nazwą członka. Potem możesz zmienić [tekst](#welcome-text), [wygląd](#welcome-look) i [przyciski](#welcome-buttons).

### Jak automatycznie nadawać rolę nowym członkom na Discordzie?

W `/settings` otwórz zakładkę „**Dołączenia**”, kliknij „**Konfiguruj**” obok „**Role automatyczne**” i wybierz role. Każdy nowy członek dostaje je zaraz po dołączeniu albo po pomyślnym przejściu [captcha](./captcha.md), jeśli jest włączona.

### Dlaczego wiadomość powitalna się nie wysyła?

Sprawdź, czy przełącznik jest włączony i czy wybrano kanał: jeśli kanał został usunięty, ustawienie jest czyszczone. Przy captcha wiadomość idzie dopiero po jej przejściu. Jest też wstrzymywana podczas rajdu albo [Join locka](./join-lock.mdx).

### Jak zablokować dodawanie botów na serwerze Discord?

Włącz „**Wyrzucaj nieautoryzowane boty**” w ustawieniach [dołączania botów](#bots): każdy dodany bot jest wyrzucany, chyba że wcześniej autoryzowałeś go przez `/bypass bot [bot]`.

### Czy wiadomość powitalna jest darmowa?

Tak, z kartą, 2 losowo wybieranymi wiadomościami i 2 przyciskami. [Premium](/premium) daje 4 wiadomości i 4 przyciski oraz dodaje kolor wiadomości i własny kolor tła karty.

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
