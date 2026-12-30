---
title: "Anti-scam Discord: blokowanie obrazów z oszustwami"
heading: "Blokuj obrazy z oszustwami dzięki ScamLens"
sidebar_label: Obrazy z oszustwami
description: "ScamLens, anti-scam RaidProtect, usuwa obrazy z oszustwami z Twojego serwera Discord i karze przejęte konta. Włączony domyślnie."
keywords: ["oszustwo", "scam", "fałszywy obrazek", "fałszywy giveaway", "MrBeast", "krypto", "kasyno", "phishing", "zdjęcie"]
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Członek Twojego serwera Discord nagle wrzuca fałszywy giveaway albo promocję kasyna: to często [przejęte konto](/learn/token-grabber), które rozsyła oszustwo. **ScamLens**, anti-scam RaidProtect, analizuje wysyłane obrazy, usuwa znane **obrazy z oszustwami** i karze konto, które je wysłało.

<AntiScamMockup />

<InBrief>

- <BotIcon name="ScamLens" />**Do czego służy:** usuwa obrazy z [oszustwami](/learn/discord-scams) (krypto, fałszywe giveaway'e, fałszywe promocje kasyn), zanim ktoś da się nabrać.
- <BotIcon name="Time" />**Domyślnie:** włączony od chwili, gdy RaidProtect pojawia się na serwerze, bez żadnej konfiguracji.
- <BotIcon name="Settings" />**Gdzie to ustawić:** <SettingsPath to={['Ochrona', 'Automod', 'Obrazy']} />

</InBrief>

## <BotIcon name="ScamLens" />Jak to działa? {#working}

ScamLens porównuje każdy wysłany obraz ze znanymi oszustwami. Obrazy dodane do wiadomości przez jej edycję są analizowane tak jak te z nowej wiadomości.

Dalsze kroki zależą od wyniku:

| Wynik | Wiadomość | Autor |
|---|---|---|
| **Pewne dopasowanie** | Usuwana natychmiast | Ukarany. Log kary podaje kanał, którego dotyczy. |
| **Niepewne dopasowanie** | Usuwana na wszelki wypadek | Brak natychmiastowej kary: [decyduje Twój zespół](#incident). |
| **Oszustwo potwierdzone później** | Usuwana w tej chwili | Brak automatycznej kary: [decyduje Twój zespół](#confirmed-later). |

Powód kary to „Wykryto oszustwo (obrazy krypto)”. Na serwerze <PremiumTag /> ukarany członek dostaje też wiadomość prywatną.

Tekst wiadomości nie służy do rozpoznawania oszustwa. Służy tylko do znajdowania kopii zmienionej wiadomości z oszustwem: ten sam tekst wysłany przez tego samego autora na innych kanałach jest usuwany razem z nią.

ScamLens zajmuje się tylko **obrazami**. Inne rodzaje spamu obsługują [Anti-spam](./anti-spam.mdx) i [HoneyPot](./honeypot.md).

### Niepewne dopasowanie {#incident}

Wiadomości tego samego członka usunięte na wszelki wypadek tworzą **incydent**, opisany w jednym logu moderacji. Wychodzi minutę po pierwszej wiadomości, chyba że członek został w międzyczasie ukarany. Potem jest uzupełniany przy każdej nowej wiadomości: kanały, których dotyczy, i obrazy ukryte jako spoiler.

Przyciski „**Ukarz**” i „**Zignoruj**” w logu pozwalają Twojemu zespołowi zdecydować, z uprawnieniem `Wyciszaj członków`. Jeśli ScamLens potwierdzi oszustwo w ciągu 15 minut od ostatniej wiadomości, kara jest nakładana sama i zapisywana w logu.

### Oszustwo potwierdzone później {#confirmed-later}

RaidProtect usuwa wiadomość, ale sam nie karze. Karta w logach moderacji pokazuje przewidzianą karę, z przyciskami „**Ukarz**” i „**Zignoruj**”. Aby zdecydować, trzeba uprawnienia `Wyciszaj członków`. Po 24 godzinach od wysłania karta nie jest już wysyłana.

## <BotIcon name="Settings" />Konfiguracja ScamLens {#config}

ScamLens to jeden z filtrów [Automoda](./automod.md). Ustawia się go na ekranie „**Filtr obrazów**”.

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Ochrona**”.
3. Kliknij „**Konfiguruj**” obok „**Automod**”.
4. Kliknij „**Konfiguruj**” obok „**Obrazy**”.

<Settings start="imageFilter" />

### Włączanie i wyłączanie ScamLens {#toggle}

Na ekranie „**Filtr obrazów**” kliknij „**Wyłącz**” (lub „**Włącz**”) w prawym górnym rogu. Każda zmiana jest zapisywana w Twoich logach.

### Wybór kary i jej czasu trwania {#sanction}

| Selektor | Możliwe wybory | „**Domyślna**” |
|---|---|---|
| „**Stosowana kara**” | Ban, Softban, Jail, Wyrzucenie, Timeout lub Ostrzeżenie | Kara Twojego [HoneyPot](./honeypot.md#sanction), jeśli jest włączony, w przeciwnym razie timeout |
| „**Czas trwania kary**” | 5 minut, 1 godzina, 1 dzień lub „**Wartość niestandardowa**” (na przykład `30m`, `2h`, `7d`) | Czas Twojego HoneyPot, jeśli jest włączony, w przeciwnym razie **1 dzień** |

Czas wybrany tutaj należy tylko do ScamLens, niezależnie od Anti-spamu i HoneyPot. Dotyczy też kar nakładanych później.

- **Jail** bez skonfigurowanej roli zamienia się w **Timeout**.
- Jeśli Twój serwer ma [rolę Mute](./sanctions.mdx#mute), timeout dłuższy niż Twój [próg mute](./sanctions.mdx#mute-threshold) przechodzi przez tę rolę.
- Publiczna wiadomość ogłaszająca karę podlega ustawieniu „**Publiczna wiadomość o karze**” w [Anti-spamie](./anti-spam.mdx#public-message), które można wyłączyć z <PremiumTag />.

## <BotIcon name="Custom" />Katalog obrazów <span className="badge-premium">Premium</span> {#catalog}

Globalny katalog „Crypto Scam”, prowadzony przez nas, obowiązuje na wszystkich serwerach.

<PremiumCard only compact>

Poza tym katalogiem możesz blokować **własne obrazy**, niezależnie od ich treści: zrzuty fałszywego Nitro, grafiki oszustwa wymierzonego w Twoją społeczność, obrazy zakazane na Twoim serwerze…

**Limity:** 2 listy na serwer, 10 obrazów na jedno wysłanie.

</PremiumCard>

### Tworzenie listy {#lists}

<SettingsPath to={['Ochrona', 'Automod', 'Obrazy', 'Katalog obrazów']} />

1. Kliknij „**Utwórz listę**” i nadaj jej nazwę.
2. Wybierz „**Kanał weryfikacji**” listy.
3. Kliknij „**Dodaj obrazy**” i wyślij do 10 obrazów. Wynik podaje dodane obrazy, powiązane warianty, pominięte duplikaty i odrzucone obrazy.

Obrazy z listy są usuwane, gdy tylko pojawią się znów na Twoim serwerze, a ich autor dostaje [karę filtra](#sanction) albo [karę listy](#list-sanction), jeśli ją jej nadałeś. Powód kary podaje nazwę listy („Obraz z listy „_nazwa_””). Bez kary usunięcie jest zapisywane w logach moderacji, z kanałem i listą.

### Kara listy {#list-sanction}

Każda lista ma własny ekran. Kliknij „**Ustaw**” obok listy, a potem wybierz „**Kara tej listy**” i, w razie potrzeby, jej czas trwania. „**Jak filtr**” (domyślnie) zachowuje karę filtra Obrazy.

### Usuwanie listy {#delete-list}

Na ekranie listy „**Usuń listę**” kasuje ją po potwierdzeniu. To nieodwracalne: jej obrazy wzorcowe nie są już wykrywane, a jej własna kara znika. Kary już nałożone zostają. Listę utworzoną w Premium można usunąć nawet po zakończeniu subskrypcji.

### Kanał weryfikacji {#review}

Gdy obraz przypomina obraz z Twojej listy, ale bez pewnego dopasowania, zgłaszamy go na **kanale weryfikacji** listy („Wymagana weryfikacja: lista …”), z dwoma przyciskami:

- „**Potwierdź, to zabronione**”: obraz trafia do katalogu, wiadomość jest usuwana, a jej autor karany.
- „**Odrzuć, to w porządku**”: ten obraz nie będzie już wywoływał weryfikacji.

Aby zdecydować, trzeba uprawnienia `Zarządzaj serwerem`. Bez kanału weryfikacji nie dostajesz powiadomień o niepewnych dopasowaniach.

## <BotIcon name="Activity" />Przejrzystość {#reports}

Każde oszustwo zablokowane przez ScamLens:

- pojawia się w [podsumowaniach Przejrzystości](./transparency.md#recaps) Twojego serwera („X oszustw zablokowanych przez ScamLens”);
- jest wliczane do licznika zgłoszonych kont w [HoneyPot](./honeypot.md);
- wzmacnia ochronę **wszystkich serwerów**, które używają RaidProtect.

### Nasze raporty miesięczne {#recaps}

Co miesiąc publikujemy **[Pogodę zagrożeń](/blog/tags/threats)**, publiczne podsumowanie działania ScamLens. Liczby łączne od [startu 14 lutego 2026](/blog/scamlens-early-activation), na wszystkich serwerach chronionych przez RaidProtect:

| Raport | Usunięte obrazy z oszustwami | Zidentyfikowane przejęte konta |
|---|---|---|
| [Podsumowanie po 1 miesiącu](/blog/scamlens-1-month-recap) *(marzec 2026)* | 260 000 | 15 000 |
| [Kwiecień 2026](/blog/threat-weather-april-2026) | 1 400 000 | 40 000 |
| [Maj 2026](/blog/threat-weather-may-2026) | 2 300 000 | 80 000 |
| [Czerwiec 2026](/blog/threat-weather-june-2026) | 4 000 000 | 160 000 |

## Najczęstsze pytania {#faq}

### Jak zablokować obrazy z oszustwami na Discordzie?

Dodaj RaidProtect do swojego serwera: ScamLens jest włączony od chwili jego przybycia. Usuwa znane obrazy z oszustwami i karze konto, które je wrzuca, bez żadnej konfiguracji.

### Dlaczego członek mojego serwera wrzuca obrazy kasyn lub krypto?

Jego konto jest często [przejęte](/learn/token-grabber): ktoś inny używa go do rozsyłania oszustwa. ScamLens usuwa te obrazy i [karze konto](#sanction).

### Czy ScamLens jest darmowy?

Tak. Wykrywanie znanych obrazów z oszustwami, usuwanie i karanie są darmowe i domyślnie włączone. Tylko [katalog obrazów](#catalog), do blokowania własnych obrazów, jest zarezerwowany dla serwerów [Premium](/premium).

### Jak zablokować konkretny obraz na moim serwerze Discord?

Z [Premium](/premium) utwórz [listę obrazów](#lists) i dodaj do niej obraz. Jest usuwany, gdy tylko pojawi się znów na Twoim serwerze, a jego autor dostaje wybraną przez Ciebie karę.

### Czy trzeba konfigurować ScamLens?

Nie. ScamLens jest włączony domyślnie od chwili, gdy RaidProtect pojawia się na Twoim serwerze. Jesteś chroniony od razu, bez żadnej konfiguracji.

### Czy ScamLens blokuje coś poza obrazami?

Nie, ScamLens zajmuje się tylko obrazami. Domyślnie blokuje znane obrazy z oszustwami. Serwery Premium mogą też dodać do niego własne obrazy dzięki katalogowi obrazów. Inne rodzaje spamu obsługują [Anti-spam](./anti-spam.mdx) i [HoneyPot](./honeypot.md).

### Jaka kara jest nakładana za obraz z oszustwem?

Domyślnie ScamLens stosuje karę i czas Twojego [HoneyPot](./honeypot.md#sanction) albo jednodniowy timeout, jeśli HoneyPot nie jest włączony. Możesz wybrać inną karę i inny czas w `/settings`, zakładka Ochrona, moduł Automod, ekran Filtr obrazów.

### Jak wyłączyć ScamLens?

W `/settings`, zakładka Ochrona, kliknij „**Konfiguruj**” obok Automoda, a potem obok Obrazów i użyj przełącznika w prawym górnym rogu ekranu Filtr obrazów.
