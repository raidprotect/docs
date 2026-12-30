---
title: "DISCON: poziom alarmu serwera Discord"
heading: "DISCON: poziom alarmu Twojego serwera"
sidebar_label: DISCON
description: "Ustaw poziom zagrożenia serwera Discord jednym kliknięciem: DISCON ma 5 poziomów, które zaostrzają ochronę podczas rajdu, a potem ją wycofują."
keywords: ["poziom alarmu", "stan zagrożenia", "atak na serwer", "tryb paniki", "niebezpieczeństwo"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Podczas [rajdu](/learn/discord-raid) Twój zespół nie ma czasu otwierać `/settings`, by zmieniać weryfikację Discorda, włączać captchę i zamykać wiadomości prywatne po kolei. **DISCON** to poziom zagrożenia Twojego serwera Discord, wzorowany na DEFCON: jedno kliknięcie w jego panel, a RaidProtect od razu stosuje wszystkie zabezpieczenia wybranego poziomu. Drugie kliknięcie, by zejść niżej, i cofa to, co włączył.

<InBrief>

- <BotIcon name="Alert" />**Do czego służy:** zaostrzenie wszystkich zabezpieczeń serwera jednym kliknięciem, a potem powrót do normy.
- <BotIcon name="Time" />**Domyślnie:** serwer jest na poziomie 5, „Wszystko w porządku”.
- <BotIcon name="Settings" />**Gdzie to ustawić:** <SettingsPath to={['Ochrona', 'DISCON']} />

</InBrief>

## <BotIcon name="Activity" />Jak to działa? {#working}

- **Pięć poziomów**: od poziomu 5 (spokój) do poziomu 1 (katastrofa). Im niższy poziom, tym ostrzejsza ochrona.
- **Panel dla zespołu**: wiadomość na kanale zarezerwowanym dla zespołu, z jednym przyciskiem na poziom. Jedno kliknięcie zmienia poziom.
- **Efekty obliczone dla Twojego serwera**: to, co robi dany poziom, zależy od Twojej konfiguracji (czy captcha jest skonfigurowana, tryb Społeczność, akcja Auto RaidMode). Skala wyświetlana w konfiguracji i na panelu dokładnie opisuje, co stanie się u Ciebie.
- **Powrót do poprzedniego stanu**: przy obniżaniu poziomu wyłączamy tylko to, co DISCON sam włączył. Captcha, blokada wiadomości prywatnych albo tryb rajdu włączone przez Ciebie ręcznie zostają na miejscu.
- **Zmiana zawsze ręczna**: poziom nigdy nie zmienia się sam, decyduje Twój zespół.

## <BotIcon name="Alert" />Pięć poziomów {#levels}

| Poziom | Nazwa | Co stosujemy |
|---|---|---|
| 🔵 **DISCON 5** | Wszystko w porządku | Średni poziom weryfikacji Discorda, nic więcej. To poziom domyślny. |
| 🟢 **DISCON 4** | Czujność | [Captcha](./captcha.md) włączona, jeśli jest skonfigurowana (kanał i rola). Bez captcha zamiast tego wysoki poziom weryfikacji Discorda. |
| 🟡 **DISCON 3** | Alarm | Najwyższy poziom weryfikacji Discorda, captcha włączona, jeśli jest skonfigurowana, [Blokada wiadomości prywatnych](./dm-lock.mdx). Captcha obowiązuje **wszystkich** nowych członków. |
| 🔴 **DISCON 2** | Krytyczny | Wszystko z poziomu 3, plus **zamrożona captcha**: nikt nie wchodzi. Bez captcha zamiast tego włączamy [RaidMode](./raid-mode.md). |
| ⚪ **DISCON 1** | Katastrofa | Wszystko z poziomu 2, plus **blokada**: `@everyone` nie może już pisać, reagować, mówić na czacie głosowym ani używać komend. |

### Weryfikacja Discorda {#verification}

Każdy poziom ustawia poziom weryfikacji Discorda na Twoim serwerze: średni na poziomach 5 i 4 (na poziomie 4 wysoki, jeśli captcha nie jest skonfigurowana), najwyższy od poziomu 3 do poziomu 1.

### Captcha przy wejściu i zamrożona captcha {#captcha}

- **Poziom 4**: włączamy captcha, jeśli jest skonfigurowana, nawet jeśli była wyłączona, nie ruszając jej kanału ani roli. Wtedy działa zgodnie z Twoim ustawieniem [uruchamiania](./captcha.md#trigger): w trybie **Automatyczne** nadal nikogo nie obejmuje poza rajdem.
- **Poziom 3**: captcha obowiązuje wszystkich nowych członków, niezależnie od sposobu uruchamiania (zobacz [pierwszeństwo przed wyzwalaczami](#priority)).
- **Poziomy 2 i 1**: włączamy captchę i **zamrażamy ją**. Dołączający dostają rolę weryfikacji i czekają: nie mogą rozwiązać zadania, dopóki serwer jest na poziomie 2 lub 1. Po odwołaniu alarmu przechodzą captchę normalnie, bez ponownego dołączania. Przy obniżaniu poziomu przywracamy captchy stan, jaki miała wcześniej.

### Blokada wiadomości prywatnych {#dm-lock}

Od poziomu 3 włączamy [Blokadę wiadomości prywatnych](./dm-lock.mdx): to przez wiadomości prywatne przechodzą oszustwa, gdy serwer się zamyka. Wymaga [trybu Społeczność](../guides/community.md) i uprawnienia „**Zarządzaj serwerem**” dla RaidProtect. Bez tych warunków poziom i tak zostaje zastosowany, a ostrzeżenie informuje, że blokady wiadomości prywatnych nie udało się włączyć.

### Blokada na poziomie 1 {#lockdown}

Na poziomie 1 odbieramy roli `@everyone` uprawnienia do wypowiadania się: wysyłanie wiadomości (także w wątkach), dodawanie reakcji, tworzenie wątków, wysyłanie wiadomości głosowych, załączanie plików, mówienie na czacie głosowym i używanie komend aplikacji. Po obniżeniu poziomu są przywracane w identycznym stanie.

## <BotIcon name="Captcha" />Wymagania poziomów 2 i 1 {#requirements}

Aby poziomy 2 i 1 naprawdę zatrzymywały nowych członków przy wejściu, musi być spełniony jeden z dwóch warunków:

- **Skonfigurowana captcha** (kanał i rola weryfikacji): to rozwiązanie zalecane. Zamrożona captcha zatrzymuje wszystkich, a potem wpuszcza prawowitych członków, gdy sytuacja się uspokoi. [Skonfiguruj captcha](./captcha.md#config).
- **W przeciwnym razie akcja Auto RaidMode ustawiona na „Wyrzucaj dołączających”** <PremiumTag />: bez captchy włączamy tryb rajdu i to jego akcja decyduje o losie dołączających. Przy akcji „**Zablokuj zaproszenia**” (ustawienie domyślne) tryb rajdu otwarty przez DISCON nikogo nie wyrzuca. Ustaw ją w [konfiguracji Auto RaidMode](./raid-mode.md#config).

Blokada na poziomie 1 wymaga też, aby RaidProtect mógł zmieniać rolę `@everyone` (uprawnienie „**Zarządzaj rolami**”). Jeśli mu się nie uda, ostrzeżenie Cię o tym poinformuje.

## <BotIcon name="Locking" />Czego poziom 1 nie blokuje {#lockdown-leaks}

Blokada dotyczy tylko roli `@everyone`. Członek zachowuje więc głos, jeśli daje mu go inne źródło:

- **Rola uzyskana bez moderatora**, która sama ma te uprawnienia: role z pytań Wprowadzenia na Discordzie, [role automatyczne](./onboarding.md#autorole) RaidProtect.
- **Uprawnienie kanału** nadane jednej z tych ról.
- **Uprawnienie `@everyone` nadane na kanale** (na przykład „Wysyłaj wiadomości” dozwolone na `#ogólny`).

Konfiguracja DISCON wymienia te dostępy w pomarańczowej ramce. Aby je zneutralizować, odbierz te uprawnienia odpowiednim rolom i zostaw je `@everyone` na poziomie serwera: wystarczy uprawnienie serwera, a uprawnienie na kanale staje się zbędne.

:::tip
Role Twojego zespołu mogą zachować własne uprawnienia kanałów: dzięki temu mogą dalej moderować w czasie blokady.
:::

## <BotIcon name="Filter" />Pierwszeństwo przed automatycznymi wyzwalaczami {#priority}

[Captcha](./captcha.md#trigger) ma ustawienie uruchamiania (Automatyczne, Inteligentne, Zawsze). Od **poziomu 3** DISCON ma pierwszeństwo przed tym ustawieniem: captcha obejmuje **wszystkich** dołączających, bez oceny w każdym przypadku osobno. DISCON to decyzja Twojego zespołu: wygrywa z automatycznym wyzwalaczem.

W tym celu captcha musi być [skonfigurowana](./captcha.md#config), z kanałem i rolą. Jeśli jest tylko wyłączona, włączamy ją na czas alarmu. Jeśli nigdy nie była skonfigurowana, DISCON nie może jej narzucić: weryfikacja Discorda zostaje zaostrzona, a na poziomach 2 i 1 przejmuje [tryb rajdu](./raid-mode.md).

## <BotIcon name="Settings" />Konfiguracja DISCON {#config}

1. Uruchom [komendę `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Ochrona**”.
3. Kliknij „**Konfiguruj**” obok „**DISCON**”.
4. Wybierz kanał panelu (tekstowy lub głosowy) w selektorze albo kliknij „**Utwórz kanał panelu**”.
5. Opcjonalnie ([Premium](/premium)) wybierz głosowy kanał statusu albo kliknij „**Utwórz kanał statusu**”.

Pod konfiguracją znajdziesz obecny poziom, pięć przycisków poziomów i **skalę poziomów**, która opisuje, co każdy poziom zrobi na Twoim serwerze.

<Settings start="discon" />

### Kanał panelu {#panel-channel}

Przyciski panelu nie wymagają żadnych uprawnień: **rolę kontroli pełni dostęp do kanału**. Wybierz więc kanał zarezerwowany dla Twojego zespołu.

- Kanał widoczny dla całego serwera jest odrzucany: każdy członek mógłby na nim zmienić poziom.
- Kanał głosowy też się nadaje: panel jest wtedy publikowany w jego wbudowanym kanale tekstowym.
- „**Utwórz kanał panelu**” tworzy kanał `#discon` niewidoczny dla `@everyone`. Potem otwórz go dla ról swojego zespołu.

### Głosowy kanał statusu <span className="badge-premium">Premium</span> {#voice}

<PremiumCard only compact>

Kanał głosowy, którego nazwa pokazuje bieżący poziom, widoczny na pierwszy rzut oka na liście kanałów: `🔵 DISCON 5`, `🟢 DISCON 4`, `🟡 DISCON 3`, `🔴 DISCON 2`, `⚪ DISCON 1`. Nikt nie może się do niego połączyć. „**Utwórz kanał statusu**” tworzy go obok kanału panelu, z tymi samymi uprawnieniami.

Discord ogranicza zmianę nazwy kanału do mniej więcej 2 razy na 10 minut. Jeśli zmieniasz poziom szybciej, nazwa kanału głosowego może się spóźniać: zaufaj wtedy panelowi.

</PremiumCard>

## <BotIcon name="Display" />Panel DISCON {#panel}

Panel to wiadomość opublikowana na wybranym kanale. Pokazuje bieżący poziom, legendę pięciu poziomów z ich skutkami na Twoim serwerze i pięć przycisków poziomów. Jego kolor odpowiada bieżącemu poziomowi.

Aby zmienić poziom, kliknij odpowiedni przycisk. Jeśli poziom można zastosować tylko częściowo (captcha nieskonfigurowana, brak trybu Społeczność, brakujące uprawnienie), ostrzeżenie widoczne tylko dla Ciebie o tym informuje.

Panel DISCON jest też [zarezerwowanym miejscem `/display staff`](./display.mdx#staff): możesz tam dodawać bloki z `/display staff`, ale jego kanał ustawia się wyłącznie w konfiguracji DISCON.

## <BotIcon name="Logs" />Logi DISCON {#logs}

Każda zmiana poziomu jest zapisywana w Twoich [logach serwera](./moderation.mdx#logs), razem z członkiem, który jej dokonał:

- „**Poziom zagrożenia** został podniesiony z 5 na 3 przez @Moderator.”
- „**Poziom zagrożenia** został obniżony z 3 na 5 przez @Moderator.”

## Często zadawane pytania {#faq}

### Jak zablokować cały serwer Discord podczas rajdu?

Przełącz DISCON na poziom 1 z jego panelu albo z `/settings`. `@everyone` nie może już pisać, reagować, mówić na czacie głosowym ani używać komend, a uprawnienia wracają do identycznego stanu po obniżeniu poziomu. Aby zamknąć tylko niektóre kanały, użyj [`/lock`](./channel-lock.md).

### Jaki poziom DISCON wybrać?

Zostań na poziomie 5, gdy wszystko w porządku, a na poziom 4 przejdź dla ostrożności. Na poziomie 3 wszyscy dołączający przechodzą captchę, a wiadomości prywatne są zamknięte. Na poziomie 2 nikt już nie wchodzi, jeśli captcha jest skonfigurowana. Poziom 1 dodatkowo zabrania `@everyone` pisania.

### Czy DISCON jest darmowy?

Tak, panel i pięć poziomów są darmowe. Głosowy kanał statusu jest zarezerwowany dla [Premium](/premium), tak jak akcja „**Wyrzucaj dołączających**” w Auto RaidMode, przydatna na poziomach 2 i 1, jeśli nie masz captchy.

### Kto może zmienić poziom DISCON?

Każdy, kto widzi kanał panelu. Przyciski nie sprawdzają żadnych uprawnień: filtrem jest kanał zarezerwowany dla zespołu. Administratorzy mogą też zmienić poziom z `/settings`.

### Czy poziom DISCON zmienia się automatycznie podczas rajdu?

Nie. DISCON jest zawsze sterowany przez Twój zespół. [Auto RaidMode](./raid-mode.md) pozostaje automatyczną ochroną przed falami nowych członków.

### Co się dzieje po powrocie na poziom 5?

Przywracamy średni poziom weryfikacji i cofamy to, co DISCON włączył: captcha, tryb captcha, Blokadę wiadomości prywatnych, RaidMode i blokadę. To, co zostało włączone ręcznie przed podniesieniem poziomu, zostaje na miejscu.

### Czy poziom 2 działa bez captcha?

Tak, ale włącza wtedy RaidMode, który wyrzuca nowych członków tylko wtedy, gdy akcja Auto RaidMode to „Wyrzucaj dołączających”. Aby poziom 2 zatrzymywał wszystkich, skonfiguruj captcha.

### Dlaczego niektórzy członkowie nadal mogą pisać na poziomie 1?

Blokada odbiera głos tylko roli `@everyone`. Rola nadawana przy dołączeniu albo uprawnienie kanału, które daje prawo pisania, i tak je przywraca. Konfiguracja DISCON wymienia te dostępy, aby można je było usunąć.

### Czy głosowy kanał statusu jest obowiązkowy?

Nie, jest opcjonalny i zarezerwowany dla Premium. Panel wystarcza do sterowania poziomem i jego wyświetlania.
