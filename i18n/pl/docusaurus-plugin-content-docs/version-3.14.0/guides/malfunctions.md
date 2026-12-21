---
title: Problemy z działaniem
description: "Masz problem z RaidProtect? Znajdziesz tu rozwiązania najczęstszych problemów z działaniem, dzięki którym szybko przywrócisz bota do formy."
---

Masz problem z RaidProtect? Rozwiązanie jest pewnie tutaj.

Czasami zdarza się, że nie wszystko działa tak, jak powinno. Oto **najczęstsze problemy**, na które możesz trafić, i sposoby ich rozwiązania. 🤗

Jeśli ta strona nie odpowiada na problem, który napotykasz, [**skontaktuj się z naszym supportem**](https://raidprotect.bot/discord), który chętnie Ci pomoże!

## Bot wyświetla błąd, gdy używam komendy {#commands}

Jeśli komenda nie wykona się poprawnie, **RaidProtect może wyświetlić błąd** zamiast oczekiwanego wyniku. W większości przypadków wiadomość zawiera wskazówkę, ale może też być bardziej ogólna. Oto jak w większości przypadków rozwiązać ten problem. 🧐

- **Zrób to, co jest wskazane.** Niektóre błędy jasno wyjaśniają problem. Jeśli bot prosi Cię o coś, zrób to.

- **Sprawdź parametry komendy.** Możliwe, że komenda jest po prostu źle wpisana, sprawdź w pomocy, jak jej używać. Pamiętaj, że nawiasów kwadratowych ([]) nie wpisuje się.

- **Sprawdź uprawnienia bota.** Musi mieć uprawnienie **Administrator** i znajdować się na poziomie administratorów w kolejności ról.

- **Spróbuj komendy jeszcze raz.** Czasami problem znika sam, nie wiadomo dlaczego.

Jeśli mimo zastosowania tych rad nadal widzisz błąd, [skontaktuj się z naszym supportem](https://raidprotect.bot/discord), żebyśmy mogli Ci pomóc. 🤝

## Kanał logów bota nie utworzył się sam {#logs}

Aby informować Cię o podejmowanych działaniach, RaidProtect potrzebuje kanału logów. Ten kanał jest tworzony automatycznie, gdy bot dołącza po raz pierwszy, ale czasami żaden kanał nie powstaje. Oto jak temu zaradzić. ⚙️

- **Upewnij się, że bot ma uprawnienie Administrator.** Do prawidłowego działania bot musi mieć uprawnienie Administrator. Jeśli go nie ma, przejdź do ustawień ról i nadaj to uprawnienie roli RaidProtect. Zostaje już tylko ręcznie zainicjować bota, żeby wszystko działało (patrz niżej)!

- **Sprawdź, czy bot jest poprawnie zainicjowany.** Zwykle dzieje się to automatycznie, ale możesz wymusić inicjalizację [komendą `/setup`](../setup.md#install). Kanał logów powinien utworzyć się automatycznie.

- **Ustaw kanał ręcznie.** Jeśli nic nie działa, bez paniki: możesz sam wybrać kanał logów! Użyj [komendy `/settings`](../setup.md#settings), otwórz zakładkę „**Narzędzia**”, a potem kliknij „**Konfiguruj**” obok „**Logi RaidProtect**”. Możesz tam wybrać kanał ogólny oraz, jeśli chcesz, kanał przeznaczony dla moderacji i drugi dla captchy: jeśli zostaną puste, te dwa wracają do kanału ogólnego.

## Użytkownik spamował, ale bot go nie ukarał {#anti-spam}

[Anti-spam](../features/anti-spam.mdx) to jedna z głównych funkcji RaidProtect i może być uciążliwe, gdy nie działa. Spokojnie, najczęściej nie jest to nic poważnego. 😇

- **Jeśli anti-spam prosi o zaprzestanie spamu**, ale nie karze, to prawdopodobnie brakuje uprawnień. Pamiętaj, że bot musi mieć uprawnienie Administrator i znajdować się na poziomie administratorów w kolejności ról. Ekran [„**Hierarchia**”](../setup.md#hierarchy) w `/settings` wyświetla role ustawione nad nim.

- **Sprawdź konfigurację anti-spamu.** To banalne, ale niektórzy zapominają, że pominęli jakiś kanał. Kanał, w którego nazwie jest „spam”, jest też zawsze pomijany.

- **Uruchom symulację.** Na ekranie „**Wiadomości**” anti-spamu przycisk „**Symuluj**” mówi, dla danego członka, kanału i rodzaju spamu, czy anti-spam by zadziałał, a jeśli nie, to dlaczego (moduł wyłączony, kanał lub rola pomijane, członek wyżej niż bot…). [Komenda `/feedback`](../features/utilities.mdx#feedback) proponuje tę diagnostykę także wtedy, gdy zgłaszasz błąd anti-spamu.

- **Sprawdź uprawnienia spamera.** Członkowie staffu (Administrator, Zarządzaj serwerem, Zarządzaj wiadomościami) są pomijani, dopóki sam nie pominąłeś żadnej roli ani członka. Jeśli testujesz anti-spam na własnym serwerze, może więc Cię nie wykryć.

- **Czy spam jest wystarczająco długi?** Anti-spam reaguje na liczbę wiadomości, a nie na pojedynczą wiadomość. Nie spiesz się i sprawdź, czy kara dla odpowiedniego [wyzwalacza](../features/anti-spam.mdx#triggers) nie jest wyłączona.

Jeśli mimo to spam nadal nie jest wykrywany, [skontaktuj się z nami na naszym serwerze supportu](https://raidprotect.bot/discord), dołączając **zrzut ekranu problemu**.

## Użytkownicy wchodzą na serwer bez przejścia captchy {#captcha}

Ten problem jest dość częsty, ale zależy od **konfiguracji Twojego serwera**. Zobaczmy, jak mu zaradzić. 🏥

- **Czy masz rolę automatyczną?** Jeśli skonfigurowano innego bota (nie RaidProtect), który nadaje rolę nowym członkom serwera, może to zakłócać captchę. Zastąp go [rolami automatycznymi RaidProtect](../features/onboarding.md#autorole), nadawanymi po pomyślnym przejściu captchy.

- **Czy włączyłeś captchę?** To funkcja opcjonalna: włącz ją w zakładce „**Dołączenia**” w [`/settings`](../setup.md#settings). Więcej informacji znajdziesz na [stronie poświęconej captchy](../features/captcha.md#config).

- **Jakie jest jej uruchamianie?** Przy „**Automatyczne**” captcha obowiązuje tylko podczas rajdu lub przy wysokim poziomie [DISCON](../features/discon.md): w pozostałym czasie nowi członkowie wchodzą bezpośrednio. Wybierz „**Zawsze**”, żeby każdy nowy członek przechodził captchę.

- **Czy jakaś rola lub kanał ją omija?** Ekran captchy wskazuje kanały nadal widoczne dla roli weryfikacyjnej oraz role, które dają dostęp do serwera bez jej przejścia, z przyciskiem do poprawy.

## Komenda /snipe nie znajduje żadnej wiadomości {#snipe}

[Komenda `/snipe`](../features/moderation.mdx#snipe) odczytuje wiadomości, które RaidProtect przechowuje w pamięci przez 30 minut (24 godziny w [Premium](/pl/premium)). Bez aktywnego anti-spamu ani zgłoszeń to buforowanie jest domyślnie wyłączone: włącz „**Pamięć podręczna wiadomości**” w zakładce „**Narzędzia**” w [`/settings`](../setup.md#settings). Można odnaleźć tylko wiadomości usunięte po jej włączeniu.

## Użytkownicy nadal mogą pisać, gdy zablokuję kanał {#lock}

Komenda blokowania wydaje się magiczna, ale też ma swoje słabości. Jak [zaznaczono w tej dokumentacji](../features/channel-lock.md#lock), komenda **działa tylko na rolę @everyone**. Oznacza to, że jeśli w kanale, który chcesz zablokować, jakaś rola ma wyraźnie nadane uprawnienie do pisania, nadal będzie mogła pisać. Obraz wart jest tysiąca słów, więc oto jak wygląda to w praktyce. 🔍

![Zrzut ekranu konfiguracji blokady kanału](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
