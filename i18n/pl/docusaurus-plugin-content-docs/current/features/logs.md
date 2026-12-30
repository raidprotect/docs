---
title: "Logi Discord: śledzenie wszystkiego na serwerze"
heading: "Logi: kto co zrobił na Twoim serwerze"
sidebar_label: Logi serwera
description: "Dowiedz się, kto usunął wiadomość, utworzył kanał albo zmienił rolę na Twoim serwerze Discord: logi RaidProtect zapisują każdą akcję i jej autora."
keywords: ["historia wiadomości", "usunięta wiadomość", "edytowana wiadomość", "dziennik", "kto usunął", "monitorowanie", "kanał głosowy"]
---

import LogsMockup from '@site/src/components/DiscordMessage/mockups/logs';

Wiadomość zniknęła, kanał zmienił nazwę, członek stracił rolę: kto to zrobił? **Logi serwera** RaidProtect zapisują, co dzieje się na Twoim serwerze Discord: kto utworzył kanał, zmienił rolę, usunął wiadomość albo rozłączył członka z kanału głosowego. Każdy log zaczyna się od autora („@moderator utworzył kanał #ogólny.”) i pokazuje stan przed zmianą i po niej.

<LogsMockup count={2} />

<InBrief>

- <BotIcon name="Logs" />**Do czego służą:** sprawdzanie, kto co zrobił i kiedy na Twoim serwerze.
- <BotIcon name="ChannelText" />**Jak są uporządkowane:** logi dzielą się na 5 rodzin, a Ty wybierasz kanał dla każdej.
- <BotIcon name="Settings" />**Gdzie to ustawić:** <SettingsPath to={['Moderacja', 'Logi serwera']} />

</InBrief>

## <BotIcon name="Settings" />Konfiguracja logów {#config}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Moderacja**”.
3. Kliknij „**Skonfiguruj**” obok „**Logi serwera**”.
4. Wybierz kanał dla każdej rodziny. [Format logów](#format) ustawisz u góry tego samego ekranu.

Każda rodzina zbiera kilka typów logów. Otwórz rodzinę, aby ustawić je po kolei, za pomocą dwóch list:

- **Wysyłane typy**: odznacz typ, aby nie był już nigdzie wysyłany.
- **Typy na innym kanale**: nadaj typowi osobny kanał. Typ bez osobnego kanału trafia na kanał swojej rodziny.

Możesz używać **3 różnych kanałów logów**, a z <PremiumTag /> aż **15**. Bez Premium tylko pierwsze 3 kanały dostają logi: pozostałe są wstrzymane, a ich ustawienia zostają zachowane.

Logi samego RaidProtect (kanały „**Ogólne**”, „**Moderacja**” i „**Captcha**”) ustawia się osobno, w <SettingsPath to={['Narzędzia', 'Logi RaidProtect']} />. Opisano je przy [logach moderacji](./moderation.mdx#logs).

## <BotIcon name="Filter" />Rodziny logów {#families}

| Rodzina | Co jest rejestrowane |
| --- | --- |
| **Techniczna (serwer, kanały i role)** | **Serwer:** jego zmiany.<br />**Kanały:** kategorie, kanały, kanały głosowe i wątki utworzone, zmienione lub usunięte, razem z uprawnieniami. Wątki, do których ktoś dołączył, które opuścił albo z których usunięto członka. Nowa kolejność kanałów, z przeniesionymi kanałami (maksymalnie 15).<br />**Role i webhooki:** ich zmiany oraz nowa kolejność ról.<br />**Boty i integracje:** dodane lub usunięte boty wraz z ich rolą, integracje.<br />**AutoMod Discorda:** jego reguły, z dodanymi lub usuniętymi słowami i wyrażeniami.<br />**Zaplanowane wydarzenia:** ich zmiany oraz zainteresowani członkowie <PremiumTag />. |
| **Członkowie** | Dołączenia (z wiekiem konta) i wyjścia (z datą dołączenia i rolami), utworzone lub usunięte zaproszenia, zaakceptowany regulamin, dodane lub usunięte role, pseudonimy, awatary, usunięci nieaktywni członkowie i boosty. |
| **Wiadomości** | Usunięte wiadomości, z informacją, kto je usunął, edytowane wiadomości, usunięcia zbiorcze, wiadomości przypięte lub odpięte. |
| **Głos** <PremiumTag /> | Dołączenia, wyjścia z czasem trwania sesji, zmiany kanału, mikrofonu, dźwięku, kamery i udostępniania ekranu. Akcje zespołu (wyciszenie, ogłuszenie, przeniesienie, rozłączenie) są osobno, z ich autorem. Rozpoczęte, zmienione lub zakończone wydarzenia na scenie oraz członkowie, którzy zabierają głos albo podnoszą rękę. |
| **Emoji i reakcje** | Emoji, naklejki i dźwięki soundboardu: utworzone, zmienione lub usunięte. Obraz emoji wyświetla się obok logu przy utworzeniu lub zmianie. Dodane lub usunięte reakcje <PremiumTag /> są domyślnie odznaczone. |

### Co pokazuje log {#content}

Edytowana wiadomość pokazuje stan przed zmianą i po niej. W długiej wiadomości wyświetlane są tylko zmienione linie.

Członkowie wspomniani w logu są wyświetlani z nazwą, nawet jeśli nie widzą kanału logów albo właśnie opuścili serwer. Nigdy nie dostają powiadomienia. Zaproszenia są wyświetlane jako kod, a nie jako klikalny link.

Jeśli autor akcji podał **powód** (widoczny w dzienniku zdarzeń Discorda), pojawia się on w logu.

### Wiadomości usunięte przez RaidProtect {#raidprotect-deletions}

Wiadomości usunięte przez samego RaidProtect (anti-spam, HoneyPot, anti-oszustwa, `/clear`) zostają w logach danego modułu, bez duplikatów. Gdy RaidProtect usuwa wiadomość bez kary, na przykład w czasie [opóźnienia przed karą w HoneyPot](./honeypot.md#grace), log usuniętej wiadomości kończy się przyczyną: `Honeypot (czas karencji przed sankcją)`.

## <BotIcon name="Custom" />Format logów {#format}

Wybierz format w „**Format logów**”, u góry ekranu logów serwera.

| Format | Wyświetlanie |
| --- | --- |
| **Domyślny** | Godzina, ikona, wzmianki z nazwami, potem szczegóły. |
| **Ramka** | Kolorowa ramka na każdy log, z tytułem i szczegółami. |
| **Kompaktowy** <PremiumTag /> | Jedna linia na log: godzina, ikona i wzmianki. |

<LogsMockup format="default" count={1} />

<LogsMockup format="compact" />

Serwer, który traci Premium, wraca do formatu Domyślny. Jego wybór zostaje zachowany na wypadek powrotu.

## <BotIcon name="Search" />Przyciski logów {#buttons}

W zależności od typu logu pod nim pojawiają się przyciski:

| Przycisk | Co robi |
| --- | --- |
| „**Zobacz kanał**”, „**Zobacz wiadomość**”, „**Zobacz wydarzenie**”, „**Zobacz emoji**” | Link do danego elementu. |
| „**Rola**” | Otwiera kartę roli [`/roleinfo`](./utilities.mdx#roleinfo). |
| „**Kanał**” | Otwiera kartę kanału lub wątku [`/channel info`](./utilities.mdx#channel-info). |
| „**Emoji**” | Otwiera kartę emoji [`/emojis info`](./utilities.mdx#emojis-info). |
| „**Informacje o członku**” | Otwiera w oknie kartę moderacji członka ([`/modview`](./moderation.mdx)). Trzeba mieć dostęp do komendy `/modview`. |

Okno „**Informacje o członku**” odtwarza teksty karty. Aby dostać całą kartę na czat, razem z przyciskami, zaznacz „**Wyślij mi pełną kartę wraz z akcjami**” na dole okna.

## <BotIcon name="Time" />Wiadomości w pamięci {#cache}

Aby odzyskać treść usuniętej wiadomości, RaidProtect trzyma ostatnie wiadomości w pamięci: **30 minut** w wersji darmowej, **24 godziny** z [Premium](/premium). W tym celu włącz [pamięć podręczną wiadomości](./utilities.mdx#message-cache) w zakładce „**Narzędzia**”. Jest już włączona, jeśli aktywny jest [anti-spam](./anti-spam.mdx) albo [zgłoszenia](./reports.md). Po tym czasie log informuje, że treść nie została zachowana. Ten sam czas dotyczy [`/snipe`](./moderation.mdx#snipe), części snipe w `/modview` i pola „**Wiadomości na serwerze**” w [zgłoszeniach](./reports.md).

Z <PremiumTag /> załączniki usuniętych wiadomości są też kopiowane do logu: 10 MB na plik, 100 MB na serwer. Najstarsze są zastępowane jako pierwsze.

## Najczęstsze pytania {#faq}

### Jak sprawdzić, kto usunął wiadomość na Discordzie?

W [logach serwera](#config) wybierz kanał dla rodziny „**Wiadomości**”. Każda usunięta wiadomość jest tam zapisana, razem z osobą, która ją usunęła. Jej treść jest widoczna, jeśli [pamięć podręczna wiadomości](#cache) jest aktywna, a wiadomość ma mniej niż 30 minut albo mniej niż 24 godziny z [Premium](/premium).

### Jak włączyć logi na serwerze Discord?

Wpisz `/settings`, otwórz zakładkę „**Moderacja**”, a potem kliknij „**Konfiguruj**” obok „**Logi serwera**”. Następnie wybierz kanał dla każdej rodziny logów.

### Dlaczego treść usuniętej wiadomości nie pojawia się w logach?

Albo [pamięć podręczna wiadomości](#cache) była wyłączona, albo wiadomość była zbyt stara: RaidProtect trzyma je 30 minut albo 24 godziny z [Premium](/premium). Log informuje wtedy, że jej treść nie została zachowana.

### Jak sprawdzić, kto rozłączył członka z kanału głosowego?

Rodzina „**Głos**”, zarezerwowana dla [Premium](/premium), zapisuje akcje zespołu wraz z ich autorem: wyciszenie, ogłuszenie, przeniesienie lub rozłączenie członka.

### Czy logi Discord w RaidProtect są darmowe?

Tak, z 3 różnymi kanałami logów i 30 minutami wiadomości w pamięci. [Premium](/premium) zwiększa to do 15 kanałów i 24 godzin oraz dodaje logi głosowe, reakcje, format Kompaktowy i kopiowanie usuniętych załączników.
