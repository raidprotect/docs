---
title: DISCON
description: "DISCON w RaidProtect ustawia poziom zagrożenia Twojego serwera Discord jednym kliknięciem: 5 poziomów, które zaostrzają ochronę podczas rajdu."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

**DISCON** to poziom zagrożenia Twojego serwera, wzorowany na DEFCON. Podczas [rajdu](/pl/learn/discord-raid) Twój zespół nie musi już otwierać `/settings`, aby po kolei zmieniać weryfikację Discorda, włączać captcha i blokować wiadomości prywatne: jedno kliknięcie w panelu DISCON i od razu stosujemy wszystkie zabezpieczenia wybranego poziomu. Drugie kliknięcie i cofamy to, co włączyliśmy.

## ❓ Jak to działa? {#working}

- **Pięć poziomów**: od poziomu 5 (spokój) do poziomu 1 (katastrofa). Im niższy poziom, tym ostrzejsza ochrona.
- **Panel dla zespołu**: wiadomość opublikowana na kanale zarezerwowanym dla staffu, z jednym przyciskiem na poziom. Wystarczy jedno kliknięcie, aby zmienić poziom.
- **Efekty obliczone dla Twojego serwera**: to, co robi dany poziom, zależy od Twojej konfiguracji (czy captcha jest skonfigurowana, tryb Społeczność, akcja Auto RaidMode). Skala wyświetlana w konfiguracji i na panelu dokładnie opisuje, co stanie się u Ciebie.
- **Czysty powrót**: przy obniżaniu poziomu wyłączamy tylko to, co DISCON sam włączył. Captcha, Blokada wiadomości prywatnych albo RaidMode włączone ręcznie zostają na miejscu.
- **Zmiana ręczna**: poziom nigdy nie zmienia się sam, decyduje o tym Twój zespół.

## 🚦 Pięć poziomów {#levels}

| Poziom | Nazwa | Co stosujemy |
|---|---|---|
| 🔵 **DISCON 5** | Wszystko w porządku | Średni poziom weryfikacji Discorda, nic więcej. To poziom domyślny. |
| 🟢 **DISCON 4** | Czujność | [Captcha](./captcha.md) włączona, jeśli jest skonfigurowana (kanał i rola). Bez captcha zamiast tego wysoki poziom weryfikacji Discorda. |
| 🟡 **DISCON 3** | Alarm | Najwyższy poziom weryfikacji Discorda, captcha włączona, jeśli jest skonfigurowana, [Blokada wiadomości prywatnych](./dm-lock.mdx). Captcha obowiązuje **wszystkich** nowych członków. |
| 🔴 **DISCON 2** | Krytyczny | Wszystko z poziomu 3, plus **zamrożona captcha**: nikt nie wchodzi. Bez captcha zamiast tego włączamy [RaidMode](./raid-mode.md). |
| ⚪ **DISCON 1** | Katastrofa | Wszystko z poziomu 2, plus **blokada**: @everyone nie może już pisać, reagować, mówić na czacie głosowym ani używać komend. |

### Weryfikacja Discorda {#verification}

Każdy poziom ustawia poziom weryfikacji Discorda na Twoim serwerze: średni na poziomach 5 i 4 (na poziomie 4 wysoki, jeśli captcha nie jest skonfigurowana), najwyższy od poziomu 3 do poziomu 1.

### Captcha przy wejściu i zamrożona captcha {#captcha}

- **Poziom 4**: włączamy captcha, jeśli jest skonfigurowana, nawet jeśli była wyłączona, nie ruszając jej kanału ani roli. Wtedy działa zgodnie z Twoim ustawieniem [uruchamiania](./captcha.md#trigger): w trybie **Automatyczne** nadal nikogo nie obejmuje poza rajdem.
- **Poziom 3**: captcha obowiązuje wszystkich nowych członków, niezależnie od sposobu uruchamiania (zobacz [pierwszeństwo przed wyzwalaczami](#priority)).
- **Poziomy 2 i 1**: włączamy captcha i **zamrażamy** ją. Nowi członkowie dostają rolę weryfikacji i czekają za drzwiami: nie mogą rozwiązać zadania, dopóki poziom obowiązuje. Po obniżeniu poziomu przechodzą captcha normalnie, bez ponownego dołączania. Przy obniżaniu poziomu przywracamy captcha do stanu sprzed zmiany.

### Blokada wiadomości prywatnych {#dm-lock}

Od poziomu 3 włączamy [Blokadę wiadomości prywatnych](./dm-lock.mdx): to przez wiadomości prywatne przechodzą oszustwa, gdy serwer się zamyka. Wymaga [trybu Społeczność](../guides/community.md) i uprawnienia „**Zarządzaj serwerem**” dla RaidProtect. Bez tych warunków poziom i tak zostaje zastosowany, a ostrzeżenie informuje, że blokady wiadomości prywatnych nie udało się włączyć.

### Blokada na poziomie 1 {#lockdown}

Na poziomie 1 odbieramy roli **@everyone** uprawnienia do wypowiadania się: wysyłanie wiadomości (także w wątkach), dodawanie reakcji, tworzenie wątków, wysyłanie wiadomości głosowych, załączanie plików, mówienie na czacie głosowym i używanie komend aplikacji. Po obniżeniu poziomu są przywracane w identycznym stanie.

## 🧩 Wymagania poziomów 2 i 1 {#requirements}

Aby poziomy 2 i 1 naprawdę zatrzymywały nowych członków przy wejściu, musi być spełniony jeden z dwóch warunków:

- **Skonfigurowana captcha** (kanał i rola weryfikacji): to rozwiązanie zalecane. Zamrożona captcha zatrzymuje wszystkich, a potem wpuszcza prawowitych członków, gdy sytuacja się uspokoi. [Skonfiguruj captcha](./captcha.md#config).
- **W przeciwnym razie akcja Auto RaidMode ustawiona na „Wyrzucaj dołączających”**: bez captcha włączamy RaidMode, a to jego akcja decyduje o losie nowych członków. Z akcją „**Zablokuj zaproszenia**” (ustawienie domyślne) RaidMode uruchomiony przez DISCON nikogo nie wyrzuca. Ustaw ją w [konfiguracji Auto RaidMode](./raid-mode.md#config).

Blokada na poziomie 1 wymaga też, aby RaidProtect mógł zmieniać rolę @everyone (uprawnienie „**Zarządzaj rolami**”). Jeśli mu się nie uda, ostrzeżenie Cię o tym poinformuje.

## 🔓 Czego poziom 1 nie blokuje {#lockdown-leaks}

Blokada dotyczy tylko roli **@everyone**. Członek zachowuje więc głos, jeśli daje mu go inne źródło:

- **Rola uzyskana bez moderatora**, która sama ma te uprawnienia: role z pytań Wprowadzenia na Discordzie, [role automatyczne](./onboarding.md#autorole) RaidProtect.
- **Uprawnienie kanału** nadane jednej z tych ról.
- **Uprawnienie @everyone nadane na kanale** (na przykład „Wysyłaj wiadomości” dozwolone na `#ogólny`).

Konfiguracja DISCON wymienia te dostępy w pomarańczowej ramce. Aby je zneutralizować, odbierz te uprawnienia odpowiednim rolom i zostaw je @everyone na poziomie serwera: wystarczy uprawnienie serwera, a uprawnienie na kanale staje się zbędne.

:::tip
Role Twojego zespołu mogą zachować własne uprawnienia kanałów: dzięki temu mogą dalej moderować w czasie blokady.
:::

## ⚖️ Pierwszeństwo przed automatycznymi wyzwalaczami {#priority}

[Captcha](./captcha.md#trigger) ma ustawienie uruchamiania (Automatyczne, Inteligentne, Zawsze). Od **poziomu 3** DISCON ma pierwszeństwo przed tym ustawieniem: captcha obowiązuje **wszystkich** nowych członków, bez oceny w każdym przypadku osobno. DISCON to decyzja Twojego zespołu i automatyczny wyzwalacz jej nie kwestionuje.

Aby tak było, captcha musi być [skonfigurowana](./captcha.md#config), z kanałem i rolą. Jeśli jest po prostu wyłączona, włączamy ją na czas alertu. Jeśli nigdy nie była skonfigurowana, DISCON nie może jej narzucić: weryfikacja Discorda zostaje zaostrzona, a na poziomach 2 i 1 przejmuje [RaidMode](./raid-mode.md).

## 🛠️ Konfiguracja DISCON {#config}

1. Uruchom [komendę `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Ochrona**”.
3. Kliknij „**Konfiguruj**” obok „**DISCON**”.
4. Wybierz kanał panelu (tekstowy lub głosowy) w selektorze albo kliknij „**Utwórz kanał panelu**”.
5. Opcjonalnie ([Premium](/pl/premium)) wybierz głosowy kanał statusu albo kliknij „**Utwórz kanał statusu**”.

Pod konfiguracją znajdziesz obecny poziom, pięć przycisków poziomów i **skalę poziomów**, która opisuje, co każdy poziom zrobi na Twoim serwerze.

<Settings start="discon" />

### Kanał panelu {#panel-channel}

Przyciski panelu nie wymagają żadnych uprawnień: **rolę kontroli pełni dostęp do kanału**. Wybierz więc kanał zarezerwowany dla Twojego zespołu.

- Kanał widoczny dla całego serwera jest odrzucany: każdy członek mógłby na nim zmienić poziom.
- Kanał głosowy też się nadaje: panel jest wtedy publikowany w jego wbudowanym kanale tekstowym.
- „**Utwórz kanał panelu**” tworzy kanał `#discon` niewidoczny dla @everyone. Potem otwórz go dla ról swojego zespołu.

### Głosowy kanał statusu <span className="badge-premium">Premium</span> {#voice}

Kanał głosowy, którego nazwa pokazuje bieżący poziom, widoczny na pierwszy rzut oka na liście kanałów: `🔵 DISCON 5`, `🟢 DISCON 4`, `🟡 DISCON 3`, `🔴 DISCON 2`, `⚪ DISCON 1`. Nikt nie może się do niego połączyć. „**Utwórz kanał statusu**” tworzy go obok kanału panelu, z tymi samymi uprawnieniami.

:::info
Discord ogranicza zmianę nazwy kanału do mniej więcej 2 razy na 10 minut. Jeśli zmieniasz poziom szybciej, nazwa kanału głosowego może się spóźniać: punktem odniesienia pozostaje panel.
:::

## 📟 Panel DISCON {#panel}

Panel to wiadomość opublikowana na wybranym kanale. Pokazuje bieżący poziom, legendę pięciu poziomów z ich skutkami na Twoim serwerze i pięć przycisków poziomów. Jego kolor odpowiada bieżącemu poziomowi.

Aby zmienić poziom, po prostu kliknij odpowiedni przycisk. Jeśli poziom można zastosować tylko częściowo (captcha nieskonfigurowana, brak trybu Społeczność, brak uprawnienia), widoczne tylko dla Ciebie ostrzeżenie Cię o tym informuje.

Panel DISCON jest też [zarezerwowanym miejscem `/display staff`](./display.mdx#staff): możesz tam dodawać bloki z `/display staff`, ale jego kanał ustawia się wyłącznie w konfiguracji DISCON.

## 📑 Logi DISCON {#logs}

Każda zmiana poziomu jest zapisywana w Twoich [logach serwera](./moderation.mdx#logs), razem z członkiem, który jej dokonał:

- „**Poziom zagrożenia** został podniesiony z 5 na 3 przez @Moderator.”
- „**Poziom zagrożenia** został obniżony z 3 na 5 przez @Moderator.”

## Często zadawane pytania {#faq}

### Kto może zmienić poziom DISCON?

Każdy, kto widzi kanał panelu. Przyciski nie sprawdzają żadnych uprawnień: filtrem jest kanał zarezerwowany dla zespołu. Administratorzy mogą też zmienić poziom z `/settings`.

### Czy poziom DISCON zmienia się automatycznie podczas rajdu?

Nie. DISCON jest zawsze sterowany przez Twój zespół. [Auto RaidMode](./raid-mode.md) pozostaje automatyczną ochroną przed falami nowych członków.

### Co się dzieje po powrocie na poziom 5?

Przywracamy średni poziom weryfikacji i cofamy to, co DISCON włączył: captcha, tryb captcha, Blokadę wiadomości prywatnych, RaidMode i blokadę. To, co zostało włączone ręcznie przed podniesieniem poziomu, zostaje na miejscu.

### Czy poziom 2 działa bez captcha?

Tak, ale włącza wtedy RaidMode, który wyrzuca nowych członków tylko wtedy, gdy akcja Auto RaidMode to „Wyrzucaj dołączających”. Aby poziom 2 zatrzymywał wszystkich, skonfiguruj captcha.

### Dlaczego niektórzy członkowie nadal mogą pisać na poziomie 1?

Blokada odbiera głos tylko roli @everyone. Rola nadawana przy dołączeniu albo uprawnienie kanału, które daje prawo pisania, i tak je przywraca. Konfiguracja DISCON wymienia te dostępy, aby można je było usunąć.

### Czy głosowy kanał statusu jest obowiązkowy?

Nie, jest opcjonalny i zarezerwowany dla Premium. Panel wystarcza do sterowania poziomem i jego wyświetlania.
