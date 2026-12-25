---
title: "RaidProtect nie działa: co zrobić?"
sidebar_label: Problemy z działaniem
description: "Błąd komendy, anti-spam, który nie reaguje, ominięta captcha: rozwiązania najczęstszych problemów z RaidProtect na Discordzie."
keywords: ["nie odpowiada", "nie działa", "przestał działać", "bug", "offline", "problem", "brak uprawnień"]
---

RaidProtect wyświetla błąd, nie karze spamera albo wpuszcza członków bez captchy? Ta strona zbiera najczęstsze problemy na serwerze Discord i podpowiada, jak je rozwiązać.

Najpierw sprawdź dwie rzeczy, które przydadzą się w większości poniższych przypadków:
- RaidProtect ma uprawnienie **Administrator**;
- jego rola jest na poziomie ról administratorów. Ekran [„**Hierarchia**”](../setup.md#hierarchy) w `/settings` wyświetla role ustawione nad nim.

Jeśli Twojego problemu nie ma na tej stronie albo rozwiązanie nie wystarcza, [skontaktuj się z naszym wsparciem](https://raidprotect.bot/discord).

## Bot wyświetla błąd, gdy używam komendy {#commands}

Komunikat o błędzie często mówi, co jest nie tak, ale bywa też ogólny. Spróbuj w tej kolejności:

1. **Zastosuj się do komunikatu.** Jeśli bot prosi o coś, zrób to.
2. **Sprawdź parametry komendy.** Zobacz na [liście komend](../commands.mdx), jak ją wpisać. Nawiasów kwadratowych (`[]`) nie wpisuje się.
3. **Sprawdź uprawnienia bota**: uprawnienie **Administrator** i rolę na poziomie ról administratorów.
4. **Spróbuj komendy ponownie.** Problem może być chwilowy.

Błąd się powtarza? [Skontaktuj się z naszym wsparciem](https://raidprotect.bot/discord).

## Kanał logów bota nie utworzył się sam {#logs}

RaidProtect informuje o swoich działaniach na kanale logów. Tworzy go, gdy po raz pierwszy dołącza do serwera. Jeśli kanału nie ma:

1. **Nadaj botowi uprawnienie Administrator.** Otwórz ustawienia ról serwera i przyznaj je roli RaidProtect.
2. **Uruchom instalację ponownie** [komendą `/setup`](../setup.md#install): kanał logów powstaje razem z nią.
3. **Wybierz kanał samodzielnie**, jeśli nic nie pomaga: <SettingsPath to={['Narzędzia', 'Logi RaidProtect']} />, przycisk „**Konfiguruj**”.

Na tym ekranie wybierasz kanał ogólny oraz, jeśli chcesz, kanał dla moderacji i kanał dla captchy. Jeśli zostaną puste, te dwa używają kanału ogólnego.

## Użytkownik spamował, ale bot go nie ukarał {#anti-spam}

Zacznij od symulacji. Na ekranie „**Wiadomości**” [anti-spamu](../features/anti-spam.mdx) kliknij „**Symuluj**”. Dla wybranego członka, kanału i rodzaju spamu RaidProtect powie, czy anti-spam by zadziałał, a jeśli nie, to dlaczego (moduł wyłączony, kanał lub rola pominięte, członek wyżej niż bot…). [Komenda `/feedback`](../features/utilities.mdx#feedback) też proponuje tę diagnozę, gdy zgłaszasz błąd anti-spamu.

Możliwe przyczyny:

- **Bot prosi o zaprzestanie spamu, ale nie karze.** Prawdopodobnie brakuje mu uprawnienia: musi mieć Administratora i rolę na poziomie ról administratorów. Ekran [„**Hierarchia**”](../setup.md#hierarchy) w `/settings` wyświetla role ustawione nad nim.
- **Kanał jest pomijany.** Sprawdź pomijane kanały w konfiguracji anti-spamu. Kanał, którego nazwa zawiera „spam”, też jest pomijany, dopóki przełącznik „**Ignoruj kanały „spam”**” jest [włączony](../features/anti-spam.mdx#ignore).
- **Spamer należy do staffu.** Członkowie z uprawnieniem Administrator, Zarządzanie serwerem lub Zarządzanie wiadomościami są pomijani, dopóki sam nie pominąłeś żadnej roli ani członka. Jeśli testujesz anti-spam na własnym serwerze, może więc Cię nie wykryć.
- **Spam jest za krótki.** Anti-spam reaguje na liczbę wiadomości, nie na pojedynczą wiadomość.
- **Kara jest wyłączona.** Sprawdź karę przypisaną do danego [wyzwalacza](../features/anti-spam.mdx#triggers).

Jeśli spam nadal nie jest wykrywany, [napisz do nas na serwerze wsparcia](https://raidprotect.bot/discord) i dołącz **zrzut ekranu problemu**.

## Użytkownicy wchodzą na serwer bez przejścia captchy {#captcha}

Przyczyna najczęściej leży w **konfiguracji Twojego serwera**:

- **Czy captcha jest włączona?** To funkcja opcjonalna. Włącz ją w <SettingsPath to={['Dołączenia', 'Captcha']} />, według [strony o captchy](../features/captcha.md#config).
- **Jaki jest jej wyzwalacz?** Przy „**Automatyczne**” captcha działa tylko podczas rajdu lub przy wysokim poziomie [DISCON](../features/discon.md): w pozostałym czasie nowi członkowie wchodzą od razu. Wybierz „**Zawsze**”, aby każdy nowy członek przechodził captchę.
- **Czy inny bot nadaje rolę przy dołączeniu?** Ta rola może otwierać Twoje kanały przed captchą. Zastąp ją [rolami automatycznymi RaidProtect](../features/onboarding.md#autorole), nadawanymi po zaliczeniu captchy.
- **Czy jakaś rola lub kanał ją omija?** Ekran captchy wskazuje kanały nadal widoczne dla roli weryfikacji oraz role dające dostęp do serwera bez przechodzenia captchy, z przyciskiem do naprawy.

Kanał weryfikacji nie pojawia się u nowych członków? Skorzystaj z poradnika [Powitanie na Discordzie i captcha](./onboarding.md).

## Komenda /snipe nie znajduje żadnej wiadomości {#snipe}

[Komenda `/snipe`](../features/moderation.mdx#snipe) odczytuje wiadomości, które RaidProtect trzyma w pamięci przez 30 minut (24 godziny w [Premium](/premium)). Bez aktywnego anti-spamu ani zgłoszeń domyślnie nic nie jest zapisywane.

Włącz „**Pamięć podręczna wiadomości**” w <SettingsPath to={['Narzędzia', 'Pamięć podręczna wiadomości']} />. Można odzyskać tylko wiadomości usunięte po jej włączeniu.

## Użytkownicy nadal mogą pisać, gdy zablokuję kanał {#lock}

[Komenda `/lock`](../features/channel-lock.md#lock) **działa wyłącznie na rolę `@everyone`**. Jeśli inna rola ma wyraźne uprawnienie do pisania na tym kanale, jej członkowie nadal mogą pisać.

W uprawnieniach kanału ustaw dla tej roli „**Wysyłaj wiadomości**” na ukośnik (/) zamiast zielonego ptaszka:

![Zrzut ekranu konfiguracji blokady kanału](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
