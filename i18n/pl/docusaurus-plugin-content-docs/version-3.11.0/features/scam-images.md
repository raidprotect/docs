---
title: Obrazy z oszustwami
description: "ScamLens, system antyoszukańczy RaidProtect, automatycznie wykrywa i usuwa obrazy z oszustwami na Twoim serwerze Discord. Włączony domyślnie, bez konfiguracji."
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect automatycznie chroni Twój serwer przed **obrazami z oszustwami** (oszustwa krypto, fałszywe giveaway'e, fałszywe promocje kasyn). Ta ochrona nazywa się **ScamLens**: analizuje publikowane obrazy, usuwa te, które są znanymi oszustwami, i karze konto, z którego pochodzi wiadomość (często [przejęte konto](/pl/learn/token-grabber)).

<AntiScamMockup />

:::tip Konfiguracja nie jest potrzebna
ScamLens jest **włączony domyślnie od chwili, gdy RaidProtect pojawia się na Twoim serwerze**. Jesteś chroniony od razu, bez żadnej konfiguracji.
:::

## ❓ Jak to działa? {#working}

ScamLens porównuje każdy opublikowany obraz ze znanymi oszustwami, także obrazy dodane do wiadomości przez jej edycję: są analizowane tak samo jak obrazy z nowej wiadomości. Tekst wiadomości nie służy do rozpoznawania oszustwa. Służy tylko do znajdowania kopii zmodyfikowanej wiadomości z oszustwem: ten sam tekst opublikowany przez tego samego autora na innych kanałach jest usuwany razem z nią.

W zależności od znalezionego dopasowania:

- **Pewne dopasowanie**: wiadomość zostaje natychmiast **usunięta**, a jej autor **ukarany**. Log kary podaje kanał, którego dotyczyła.
- **Niepewne dopasowanie**: wiadomość zostaje usunięta **zapobiegawczo**, bez kary. Tak usunięte wiadomości tego samego członka tworzą **incydent**, opisany w jednym logu moderacji: trafia on na kanał minutę po pierwszej wiadomości, chyba że członek został w międzyczasie ukarany, a potem uzupełnia się przy każdej nowej wiadomości (dotknięte kanały, obrazy ukryte jako spoiler). Jego przyciski „**Ukarz**” i „**Zignoruj**” pozwalają Twojemu zespołowi zdecydować, z uprawnieniem `Moderuj członków`. Jeśli ScamLens potwierdzi oszustwo w ciągu 15 minut od ostatniej wiadomości, kara jest nakładana automatycznie i odnotowana w logu.
- **Oszustwo potwierdzone później**: RaidProtect usuwa wiadomość, ale sam nie karze. Karta w Twoich logach moderacji wskazuje planowaną karę, z przyciskami „**Ukarz**” i „**Zignoruj**”. Do rozstrzygnięcia potrzebne jest uprawnienie `Moderuj członków`. Po upływie 24 godzin od wysłania karta nie jest wysyłana.

Powód kary to „Wykryto oszustwo (obrazy kryptowalutowe)”. Na serwerze [Premium](/pl/premium) ukarany członek dostaje też wiadomość prywatną.

ScamLens zajmuje się tylko **obrazami**. Inne rodzaje spamu obsługują [Anti-spam](./anti-spam.mdx) i [HoneyPot](./honeypot.md).

## 🔧 Konfiguracja ScamLens {#config}

ScamLens ustawia się w module **Automod** w zakładce „**Ochrona**”, na ekranie „**Filtr obrazów**”.

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Ochrona**”.
3. Kliknij „**Konfiguruj**” obok „**Automod**”.
4. Kliknij „**Konfiguruj**” obok „**Obrazy**”.

<Settings start="imageFilter" />

### Włączanie i wyłączanie ScamLens {#toggle}

Na ekranie „**Filtr obrazów**” kliknij „**Wyłącz**” (lub „**Włącz**”) w prawym górnym rogu. Każda zmiana jest zapisywana w Twoich logach.

### Wybór kary i jej czasu trwania {#sanction}

W selektorze „**Stosowana kara**” wybierz:
- „**Domyślna**”: kara z Twojego [HoneyPot](./honeypot.md#sanction), jeśli jest aktywny, w przeciwnym razie timeout;
- albo konkretną karę: Ban, Softban, Jail, Wyrzucenie, Wyciszenie, Timeout lub Ostrzeżenie.

W selektorze „**Czas trwania kary**” wybierz 5 minut, 1 godzinę, 1 dzień albo „**Wartość własna**” (na przykład `30m`, `2h`, `7d`). Opcja „**Domyślny**” podąża za czasem Twojego HoneyPot, jeśli jest aktywny, w przeciwnym razie to **1 dzień**. Czas wybrany tutaj należy tylko do ScamLens i jest niezależny od Anti-spam i HoneyPot. Dotyczy też kar nałożonych później.

:::info
- **Jail** lub **Wyciszenie** bez skonfigurowanej roli zamienia się w **Timeout**.
- Publiczna wiadomość ogłaszająca karę zależy od ustawienia „**Publiczna wiadomość o karze**” w [Anti-spam](./anti-spam.mdx#public-message), które w Premium można wyłączyć.
:::

## 🗂️ Katalog obrazów <span className="badge-premium">Premium</span> {#catalog}

Oprócz globalnego katalogu „Crypto Scam”, który prowadzimy sami i który obowiązuje na wszystkich serwerach, serwery [Premium](/pl/premium) mogą blokować **własne obrazy**, niezależnie od ich treści: zrzuty ekranu fałszywego Nitro, grafiki oszustwa wymierzonego w Twoją społeczność, obrazy zabronione na Twoim serwerze…

**Limity:** 2 listy na serwer, 10 obrazów na jedno wysłanie.

### Tworzenie listy {#lists}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Ochrona**”.
3. Kliknij „**Konfiguruj**” obok „**Automod**”.
4. Kliknij „**Konfiguruj**” obok „**Obrazy**”.
5. W „**Katalog obrazów**” kliknij „**Utwórz listę**” i nadaj jej nazwę.
6. Wybierz „**Kanał weryfikacji**” listy.
7. Kliknij „**Dodaj obrazy**” i wyślij do 10 obrazów. Wynik wskazuje dodane obrazy, przypisane warianty, pominięte duplikaty i odrzucone obrazy.

Obrazy z listy są usuwane, gdy tylko pojawią się ponownie na Twoim serwerze, a ich autor dostaje karę wybraną wyżej albo karę listy, jeśli jakąś jej nadałeś (patrz niżej). Powód kary podaje nazwę listy („Obraz z listy »_nazwa_«”). Bez kary usunięcie jest odnotowane w Twoich logach moderacji, z kanałem i listą.

### Kara listy {#list-sanction}

Każda lista ma własny ekran. Kliknij „**Ustaw**” obok listy, a potem wybierz „**Kara tej listy**” i, w razie potrzeby, jej czas trwania. „**Jak filtr**” (domyślnie) zachowuje karę filtra Obrazy.

### Usuwanie listy {#delete-list}

Na ekranie listy „**Usuń listę**” kasuje ją po potwierdzeniu: jej obrazy wzorcowe nie są już wykrywane, a jej własna kara znika. Kary już nałożone zostają. Tego nie można cofnąć. Listę utworzoną w Premium można usunąć nawet po zakończeniu subskrypcji.

### Kanał weryfikacji {#review}

Gdy obraz przypomina obraz z Twojej listy, ale bez pewnego dopasowania, zgłaszamy go na **kanale weryfikacji** listy („Wymagana weryfikacja: lista …”), z dwoma przyciskami:
- „**Potwierdź, to zabronione**”: obraz trafia do katalogu, wiadomość zostaje usunięta, a jej autor ukarany;
- „**Odrzuć, to w porządku**”: ten obraz nie będzie już wywoływał weryfikacji.

Aby rozstrzygnąć, potrzebne jest uprawnienie `Zarządzaj serwerem`. Bez kanału weryfikacji niepewne dopasowania pozostają bez powiadomienia.

## 📊 Przejrzystość {#reports}

Każde oszustwo zablokowane przez ScamLens:

- pojawia się w [podsumowaniach Przejrzystości](./transparency.md#recaps) Twojego serwera („X oszustw zablokowanych przez ScamLens”);
- jest wliczane do licznika oznaczonych kont w [HoneyPot](./honeypot.md);
- wzmacnia ochronę **wszystkich serwerów** korzystających z RaidProtect.

### Nasze raporty miesięczne {#recaps}

Co miesiąc publikujemy **[Prognozę zagrożeń](/blog/tags/threats)**, publiczne podsumowanie aktywności ScamLens. Dane skumulowane od [startu 14 lutego 2026](/blog/scamlens-early-activation), dla wszystkich serwerów chronionych przez RaidProtect:

| Raport | Usunięte obrazy z oszustwami | Zidentyfikowane przejęte konta |
|---|---|---|
| [Podsumowanie po 1 miesiącu](/blog/scamlens-1-month-recap) *(marzec 2026)* | 260 000 | 15 000 |
| [Kwiecień 2026](/blog/threat-weather-april-2026) | 1 400 000 | 40 000 |
| [Maj 2026](/blog/threat-weather-may-2026) | 2 300 000 | 80 000 |
| [Czerwiec 2026](/blog/threat-weather-june-2026) | 4 000 000 | 160 000 |

## Najczęstsze pytania {#faq}

### Czy trzeba konfigurować ScamLens?

Nie. ScamLens jest włączony domyślnie od chwili, gdy RaidProtect pojawia się na Twoim serwerze. Jesteś chroniony od razu, bez żadnej konfiguracji.

### Czy ScamLens blokuje coś poza obrazami?

Nie, ScamLens zajmuje się tylko obrazami. Domyślnie blokuje znane obrazy z oszustwami. Serwery Premium mogą też dodać do niego własne obrazy dzięki katalogowi obrazów. Inne rodzaje spamu obsługują [Anti-spam](./anti-spam.mdx) i [HoneyPot](./honeypot.md).

### Jaka kara jest nakładana za obraz z oszustwem?

Domyślnie ScamLens stosuje karę i czas trwania z Twojego [HoneyPot](./honeypot.md#sanction) albo jednodniowy timeout, jeśli HoneyPot nie jest włączony. Możesz wybrać inną karę i inny czas trwania w /settings, zakładka Ochrona, moduł Automod, ekran Filtr obrazów.

### Jak wyłączyć ScamLens?

W /settings, w zakładce Ochrona, kliknij „Konfiguruj” obok Automod, potem obok Obrazy i użyj przełącznika w prawym górnym rogu ekranu Filtr obrazów.
