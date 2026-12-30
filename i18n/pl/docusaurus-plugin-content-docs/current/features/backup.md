---
title: "Kopia zapasowa serwera Discord: tworzenie i przywracanie"
heading: "Kopie zapasowe: przywróć serwer po problemie"
sidebar_label: Kopie zapasowe
description: "Zapisz swój serwer Discord z RaidProtect (kanały, role, uprawnienia, ustawienia, emoji), przywróć go po raidzie i cofnij zmiany jednego członka kilkoma kliknięciami."
keywords: ["backup", "przywrócić serwer", "odzyskać usunięty kanał", "usunięte kanały", "nuke", "zniszczony serwer", "zły moderator", "kopia serwera", "cofnąć zmiany"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import BackupMockup from '@site/src/components/DiscordMessage/mockups/backup';

Rajd, [przejęte konto zespołu](/learn/hacked-account) albo pomyłka? Dzięki kopii zapasowej RaidProtect przywrócisz swój serwer Discord do poprzedniego stanu, bez odtwarzania wszystkiego ręcznie.

<BackupMockup />

<InBrief>

- <BotIcon name="Backup" />**Do czego służy:** odzyskanie kanałów, ról i ich uprawnień po rajdzie lub pomyłce.
- <BotIcon name="Time" />**Domyślnie:** automatyczna kopia pozwala cofnąć się o 2 dni. Zaczyna działać przy Twoim pierwszym `/backup`.
- <BotIcon name="Settings" />**Gdzie ją znaleźć:** `/backup` albo <SettingsPath to={['Narzędzia', 'Kopie zapasowe']} />

</InBrief>

| Twoja sytuacja | Co zrobić |
| --- | --- |
| Członek [wszystko zepsuł](/learn/discord-nuke) albo kanał został usunięty przez pomyłkę | [Cofnij zmiany](#undo): cofane są tylko wybrane zmiany. |
| Dotknięty jest cały serwer | [Przywróć kopię zapasową](#restore): serwer wraca do stanu z wybranego dnia. |
| Szykujesz dużą zmianę | [Utwórz kopię zapasową](#create) przed rozpoczęciem. |

## <BotIcon name="Info" />Jak to działa? {#working}

RaidProtect trzyma dla Ciebie dwie rzeczy:

- **Stan serwera** sprzed 2 dni: to [automatyczna kopia zapasowa](#automatic). Zaczyna działać przy Twoim pierwszym `/backup`.
- **Każdą zmianę wykonaną od tamtej pory**, z jej autorem i datą: to pozwala [cofnąć zmiany](#undo). Nic nie trzeba włączać.

Możesz dodać własne kopie zapasowe. RaidProtect nigdy niczego nie przywraca sam: **podgląd** pokazuje, co się zmieni, i nic się nie rusza, dopóki nie potwierdzisz.

<Command name="/backup" />

Wszystko dzieje się w tej komendzie. Klikaj przyciski, aby spróbować:

<Settings start="backup" />

## <BotIcon name="Backup" />Tworzenie kopii zapasowej {#create}

1. W `/backup` kliknij „**Utwórz**”.
2. Nadaj jej nazwę i wyślij.

Jest przechowywana, dopóki jej nie usuniesz. Masz prawo do **1 kopii zapasowej**, a z <PremiumTag /> do **5**.

| Zapisane | Niezapisane |
| --- | --- |
| Kategorie, kanały i ich uprawnienia | Wiadomości |
| Role, ich uprawnienia i kolejność | Członkowie i ich role |
| Ustawienia serwera | |
| Emoji, naklejki i dźwięki | |

### Szczegóły kopii zapasowej {#card}

Kliknij „**Otwórz**”, aby zobaczyć, co zawiera kopia zapasowa i co zmieniło się na serwerze od tego czasu. Menu „**…**” pozwala zmienić jej nazwę albo ją usunąć.

## <BotIcon name="Time" />Automatyczna kopia zapasowa {#automatic}

Jest jedna na serwer. Przesuwa się codziennie, aby świeży stan był zawsze pod ręką, nawet jeśli nigdy nie utworzono kopii zapasowej.

**Otwórz `/backup` raz już teraz**: to ją uruchamia.

| | Bez Premium | <PremiumTag /> |
| --- | --- | --- |
| Możesz cofnąć się do | 2 dni | 30 dni |

- Nie wlicza się do limitu kopii zapasowych.
- Jeśli RaidProtect zostanie wyrzucony podczas raidu, odnajdziesz ją po ponownym zaproszeniu bota. Działa to tylko wtedy, gdy `/backup` było już wcześniej otwarte.
- Otwarta po raz pierwszy po raidzie, nadal pokazuje serwer sprzed zmian z ostatnich 2 dni (30 z Premium).

<details>
<summary>Dlaczego menu pokazuje „W przygotowaniu”?</summary>

RaidProtect odczytuje Twój serwer, zaraz po pierwszym otwarciu `/backup`. Poczekaj chwilę, a potem otwórz menu ponownie.

</details>

## <BotIcon name="Rollback" />Cofanie zmian {#undo}

Cofanie zmian cofa **tylko te zmiany, które wybierzesz**. Reszta serwera pozostaje nietknięta.

1. W `/backup` otwórz „**Automatyczna kopia zapasowa**”.
2. W razie potrzeby przefiltruj według członka, okresu lub typu, a potem kliknij „**Zobacz zmiany**”.
3. Zaznacz zmiany do cofnięcia. Przy filtrze są już zaznaczone.
4. Kliknij „**Zobacz podgląd**”, aby sprawdzić, co się zmieni.
5. Kliknij „**Cofnij zmiany**”.

<Settings start="backupAuto" />

### Po przejęciu konta {#undo-member}

1. **Odbierz członkowi uprawnienia albo go zbanuj.** W przeciwnym razie może zacząć od nowa, gdy RaidProtect naprawia.
2. W „**Filtruj według członka**” wybierz jego konto.
3. W „**Filtruj według okresu**” wskaż, kiedy wszystko się zaczęło.

Wszystko, co zmienił od tamtej pory, jest już zaznaczone: zostaje tylko sprawdzić podgląd.

### Filtry {#undo-filters}

Trzy filtry można łączyć. Aby wybrać dokładny okres, kliknij „**Wybierz daty…**” i wpisz na przykład `14/12 18:00` albo `2026-12-14 18:00`.

Jedno cofnięcie zmian obejmuje **najwyżej 500 zmian**. Jeśli jest ich więcej, uruchom drugie albo [przywróć kopię zapasową](#restore).

### Co można cofnąć {#undo-kinds}

| Można cofnąć | Nie można cofnąć |
| --- | --- |
| Kanały, kategorie i role utworzone, usunięte lub zmienione | Usunięte wiadomości |
| Ustawienia serwera | Członkowie wyrzuceni lub zbanowani |
| Emoji, naklejki, dźwięki, webhooki i wydarzenia | Usunięte boty i integracje |
| Role nadane lub odebrane członkowi, pseudonimy | Usunięte zaproszenia, wątki i reguły AutoMod |
| Dodane boty, zaproszenia, wątki i reguły AutoMod | |

:::warning
Odtworzony kanał wraca **bez swoich wiadomości**. Odtworzony [webhook](/learn/discord-webhook) zmienia adres: zastąp stary wszędzie, gdzie był używany.
:::

<details>
<summary>Zaznaczonej zmiany nie ma w podglądzie?</summary>

Podgląd mówi, ile zmian zostaje pominiętych i dlaczego:

- serwer jest już taki jak wcześniej;
- zmieniony kanał lub rola już nie istnieje: zaznacz też jego usunięcie, aby go odzyskać;
- rola jest nad rolą RaidProtect: podnieś rolę RaidProtect, a potem kliknij „**Odśwież**”;
- brakuje informacji, aby ją cofnąć.

</details>

<details>
<summary>Lista zmian jest pusta?</summary>

RaidProtect odczytuje zmiany z dziennika zdarzeń Discorda: potrzebuje uprawnienia „**Wyświetlaj dziennik zdarzeń**”. Nie musisz włączać [logów](./logs.md).

</details>

## <BotIcon name="Refresh" />Przywracanie kopii zapasowej {#restore}

1. W `/backup` kliknij „**Otwórz**” obok kopii zapasowej, a potem „**Przywróć**”.
2. Wybierz [tryb](#modes).
3. Przeczytaj podgląd i potwierdź.

<Settings start="backupRestore" />

### Jaki tryb wybrać? {#modes}

| Tryb | Odtwarza brakujące | Przywraca zmienione | Usuwa nowe |
| --- | :---: | :---: | :---: |
| **Odtwórz brakujące** | Tak | Nie | Nie |
| **Odtwórz i przywróć** | Tak | Tak | Nie |
| **Zastąp serwer** | Tak | Tak | Tak |

W razie wątpliwości zostań przy „**Odtwórz i przywróć**”: nic nie jest usuwane.

:::danger
„**Zastąp serwer**” jest nieodwracalne. Usunięty kanał traci wiadomości, a usunięta rola jest odbierana jej członkom. Dlatego RaidProtect prosi Cię o przepisanie nazwy serwera, zanim zaczniesz.
:::

### Przywróć tylko część {#partial}

W podglądzie menu „**Elementy**” pozwala wybrać tylko niektóre role, kanały lub kategorie. Emoji, naklejki, dźwięki i obrazy serwera wracają tylko przy pełnym przywracaniu.

<details>
<summary>Podgląd mówi, że elementu nie da się przywrócić?</summary>

| Co blokuje | Co zrobić |
| --- | --- |
| Rola jest nad rolą RaidProtect | Podnieś rolę RaidProtect, a potem kliknij „**Odśwież**”. |
| Rola jest nad Twoją | Poproś właściciela albo członka z wyższą rolą. |
| RaidProtect nie ma uprawnienia do ponownego nadania | Daj je roli RaidProtect. |
| Kanał ustawia „**Zarządzaj uprawnieniami**” | Daj RaidProtect uprawnienie „**Administrator**”: Discord tego wymaga. |
| To rola bota lub boostów | Nic: tylko Discord może ją odtworzyć. |

RaidProtect nigdy nie usuwa własnych ról ani kanału z zasadami i kanału z aktualizacjami serwera społeczności.

</details>

<details>
<summary>Podgląd mówi o niebezpiecznych uprawnieniach?</summary>

Rola otrzyma wrażliwe uprawnienia, czasem nawet **wszyscy członkowie serwera** (`@everyone`). Kontynuuj tylko wtedy, gdy wiesz, skąd się biorą.

</details>

<details>
<summary>Emoji albo obraz nie wrócił?</summary>

RaidProtect nie kopiuje obrazów. Wracają, dopóki Discord przechowuje oryginalny plik. W przeciwnym razie wynik o tym informuje.

</details>

## <BotIcon name="Activity" />W trakcie operacji {#progress}

RaidProtect wykonuje zmiany jedna po drugiej. Możesz zamknąć wiadomość: wszystko trwa dalej, a podsumowanie trafi do [logów RaidProtect](./moderation.mdx#logs). Możesz też anulować, ale to, co już zrobiono, zostaje.

<details>
<summary>Dlaczego nie zaczyna się od razu?</summary>

Na serwer działa naraz tylko jedna operacja, a kolejka jest wspólna dla wszystkich serwerów. Serwer, który w ciągu godziny wykonał już wiele zmian, też chwilę czeka: ekran podaje godzinę startu, a wszystko rusza bez Ciebie. Serwery [Premium](/premium) wchodzą poza kolejnością i działają szybciej.

</details>

<details>
<summary>W wyniku są niepowodzenia?</summary>

Wynik podaje powód każdego niepowodzenia. Napraw to, co blokuje, a potem uruchom podgląd ponownie: pokaże tylko to, co zostało do zrobienia.

</details>

### Twoje ustawienia RaidProtect podążają za zmianami {#rewire}

Usunięty kanał logów albo rola jail, a potem odtworzone? RaidProtect używa nowej wersji, bez żadnych ustawień. Jedyny wyjątek: jeśli kanał [captchy](./captcha.md) zniknął, włącz captchę ponownie w `/settings`.

## <BotIcon name="Key" />Kto może przywracać? {#access}

Domyślnie **tylko właściciel serwera** może przywracać, cofać zmiany i usuwać kopię zapasową. Może to udostępnić wszystkim administratorom w `/backup` > „**Kto może przywracać**”.

Administratorzy zawsze mogą utworzyć kopię zapasową i zobaczyć listę zmian.

:::warning
Przejęte konto administratora mogłoby zastąpić cały serwer. Otwieraj przywracanie tylko wtedy, gdy ufasz każdemu administratorowi.
:::

## <BotIcon name="AuditLogs" />Historia {#history}

Przycisk „**Historia**” w `/backup` pokazuje 10 ostatnich przywróceń i cofnięć zmian: kto, kiedy i wynik. [Logi serwera](./logs.md) zapisują też każdą utworzoną lub usuniętą kopię zapasową.

## Najczęstsze pytania {#faq}

### Jak odzyskać usunięty kanał Discord?

Wpisz `/backup` i otwórz „**Automatyczna kopia zapasowa**”. Kliknij „**Zobacz zmiany**”, zaznacz usunięcie kanału, sprawdź podgląd, a potem kliknij „**Cofnij zmiany**”. Kanał zostanie odtworzony z uprawnieniami, ale bez wiadomości. Możesz cofnąć się o 2 dni, a z [Premium](/premium) o 30. Domyślnie [tylko właściciel serwera](#access) może to zrobić.

### Czy można odzyskać wiadomości usuniętego kanału Discord?

Nie. Kopia zapasowa zawiera kanały, role, uprawnienia i ustawienia serwera, nigdy wiadomości. Odtworzony kanał wraca pusty.

### Jak zrobić kopię zapasową serwera Discord?

Wpisz `/backup`, kliknij „**Utwórz**”, nadaj kopii nazwę i wyślij. Jest przechowywana, dopóki jej nie usuniesz. Dodatkowo RaidProtect codziennie aktualizuje automatyczną kopię, gdy tylko raz otworzysz `/backup`.

### Co zrobić, gdy konto zespołu zostało przejęte?

Najpierw odbierz członkowi uprawnienia albo go zbanuj. Potem w `/backup` otwórz „**Automatyczna kopia zapasowa**” i przefiltruj zmiany po tym członku: możesz [cofnąć wszystko, co zmienił](#undo-member), nie ruszając reszty serwera.

### Czy kopia zapasowa serwera jest darmowa?

Tak. Masz prawo do 1 kopii utworzonej przez siebie, oprócz automatycznej, która sięga 2 dni wstecz. Z [Premium](/premium) masz 5 kopii i 30 dni, a Twoje operacje wchodzą poza kolejnością.
