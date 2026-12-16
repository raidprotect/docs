---
title: Rola Tagu
description: "Rola Tagu w RaidProtect automatycznie nadaje rolę członkom, którzy noszą tag Twojego serwera Discord, i nagradza ich zaangażowanie."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

<TagRoleConceptMockup />

Rola Tagu pozwala automatycznie nadawać rolę członkom, którzy dodają [tag Twojego serwera](https://support.discord.com/hc/pl/articles/31444248479639) do swojego profilu Discord. Nadając rolę tym członkom, doceniasz ich zaangażowanie i zachęcasz ich do aktywnego reprezentowania Twojego serwera. To proste, a skuteczne narzędzie, które wzmacnia wspólną tożsamość i nagradza najwierniejszych ambasadorów Twojej społeczności.

## ❓ Jak działa Rola Tagu {#working}

Działa to prosto. Gdy tylko członek doda tag serwera do swojego profilu Discord, RaidProtect automatycznie nadaje mu określoną rolę.
Jeśli członek usunie tag, rola zostanie mu odebrana.

Zmianę wykrywamy przy następnej aktualizacji profilu członka (pseudonim, awatar, baner, role, tag…).

:::info
Jeśli Tag nie jest włączony albo Twój serwer nie ma jeszcze tej funkcji, Rola Tagu nie będzie miała żadnego efektu.
:::

## 🎖️ Konfiguracja Roli Tagu {#config}

Konfiguracja zajmuje kilka kliknięć:
1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Narzędzia**”.
3. Kliknij „**Skonfiguruj**” obok „**Rola Tagu**”.
4. Wybierz istniejącą rolę w selektorze albo kliknij „**Utwórz dla mnie**”: utworzymy rolę `Tag` bez żadnych uprawnień.
5. Rolę Tagu możesz w każdej chwili wyłączyć, klikając przycisk „**Zresetuj**”.

Każda zmiana konfiguracji Roli Tagu jest zapisywana w logach Twojego serwera.

<Settings start="tagrole" />

:::tip
Twoi członkowie dostaną rolę przy następnej zmianie profilu (pseudonim, awatar, baner, role, tag…).
:::

### Komenda /tagrole {#command}

Użyj komendy: ```/tagrole```

Otwiera od razu ekran konfiguracji Roli Tagu, bez przechodzenia przez `/settings`. Jest zarezerwowana dla członków z uprawnieniem „**Zarządzaj rolami**”.

### Odrzucane role {#refused-roles}

Rola Tagu jest nadawana automatycznie każdemu członkowi, dlatego odrzucamy role, które mogłyby sprawiać problemy.

- **Rola już używana przez RaidProtect**: rola jail, rola wyciszenia, rola weryfikacji captcha lub rola automatyczna.
- **Rola zarządzana** przez aplikację lub przez boost serwera: Discord zabrania nadawania jej ręcznie. Utwórz zamiast niej zwykłą rolę.
- **Rola umieszczona wyżej niż rola RaidProtect**: przeciągnij rolę RaidProtect wyżej w **Ustawienia serwera > Role**.
- **Rola umieszczona wyżej niż Twoja najwyższa rola** (poza właścicielem serwera).
- **Rola z wrażliwymi uprawnieniami**: Administrator, Banowanie, Wyrzucanie, Zarządzanie serwerem, kanałami, wiadomościami, rolami, webhookami, wyrażeniami, wydarzeniami lub wątkami.

### Ramki z alertami {#warnings}

Ekran konfiguracji ostrzega Cię, gdy Rola Tagu nie może działać:

- **Brak uprawnienia**: RaidProtect potrzebuje uprawnienia „**Zarządzaj rolami**”. Alert ⚠️ pojawia się też obok „**Rola Tagu**” w zakładce Narzędzia w `/settings`.
- **Tag serwera nie jest włączony**: Twój serwer nie włączył funkcji [Tag serwera](https://support.discord.com/hc/pl/articles/31444248479639), więc Rola Tagu na razie nie ma żadnego efektu.

Po poprawieniu kliknij „**Odśwież**”, aby sprawdzić ponownie.

## 🪜 Progi {#tiers}

Progi nagradzają członków, którzy zachowują tag serwera: po wybranym przez Ciebie czasie noszenia otrzymują kolejne role.

Aby je ustawić, użyj `/tagrole` (albo otwórz Rolę Tagu w `/settings`), a następnie otwórz wiersz „**Progi**”.

- **Rola tagu**: pierwszy próg, nadawany od razu, gdy członek wyświetla tag.
- **Kolejne progi**: dodaj rolę w selektorze, a potem wybierz czas jej noszenia przyciskiem „**Edytuj czasy noszenia**”. `0` nadaje rolę od razu, gdy członek wyświetla tag. W przeciwnym razie wpisz czas z jednostkami `m` (minuty), `h` (godziny), `d` (dni), `w` (tygodnie), `mo` (miesiące) lub `y` (rok), do 1 roku (przykłady: `1h`, `7d`, `1mo`). Usuń rolę z selektora, aby skasować jej próg.
- **Progi kumulowane albo zastępowane**: członek zachowuje każdy osiągnięty próg albo tylko najwyższy. Rola tagu pozostaje noszona w obu przypadkach.
- **Czas na powrót**: jeśli członek założy tag z powrotem przed upływem tego czasu, zachowuje role i staż. W przeciwnym razie traci wszystkie role progów i zaczyna od zera. Do wyboru: brak, 30 sekund, 1, 5, 15 lub 30 minut, 1 godzina.
- <span className="badge-premium">Premium</span> **Ogłoszenie progów**: wiadomość na wybranym przez Ciebie kanale, która oznacza członka, gdy osiągnie próg. Wiadomość personalizujesz zmiennymi takimi jak `{user.mention}`, `{role.mention}` czy `{duration}`.

| | Za darmo | Premium |
|---|---|---|
| Progi oprócz roli tagu | 1 | 4 |
| Czas na powrót | Do 1 minuty | Do 1 godziny |
| Ogłoszenie progów | ❌ | ✅ |

Progi ponad limit darmowy zostają zachowane, jeśli serwer straci Premium, ale nie działają do jego powrotu: ekran wskazuje, którego progu to dotyczy.

Członek, który już ma rolę tagu w chwili włączenia progów, dostaje **30 dni pożyczonego stażu**: jest traktowany tak, jakby nosił tag od 30 dni.

Ekran ostrzega też, gdy roli progu nie można nadać: rola **usunięta** z Discorda (usuń ten próg), rola **zarządzana przez aplikację** lub przez boost serwera, rola **powyżej roli RaidProtect** albo brak uprawnienia „**Zarządzaj rolami**”.

### Staż członka {#seniority}

Staż liczy się od chwili, gdy RaidProtect zobaczy członka z tagiem. Członek, który opuści serwer, go traci.

Przycisk „**Staż członka**” ustawia ten staż ręcznie: wybierz członka i od jak dawna wyświetla tag (`0` zaczyna odliczanie od teraz). Otrzymuje progi osiągnięte przy tym stażu i traci pozostałe. Członek musi wyświetlać tag serwera.

:::info
Jeśli RaidProtect nie może już nadawać roli tagu (odebrane uprawnienie „**Zarządzaj rolami**”, rola umieszczona wyżej niż jego rola albo taka, która dostała uprawnienie moderacyjne), Rola Tagu zostaje wstrzymana: jej ustawienia są zachowane, ekran i Twoje logi podają powód, a po naprawieniu problemu wznawia się sama. Jeśli rola została usunięta, wybierz inną. Usunięty próg pozostaje u członków, którzy już go mają: w razie potrzeby zabierz rolę z poziomu Discorda.
:::

## Najczęstsze pytania {#faq}

### Dlaczego członek z tagiem nie ma jeszcze roli?

Tag wykrywamy przy następnej aktualizacji profilu członka. Dopóki nic nie zmieni (pseudonim, awatar, role, tag…), rola nie zostanie nadana. W razie potrzeby wsparcie może uruchomić pełną synchronizację.

### Dlaczego moja rola jest odrzucana?

Rolą Tagu nie może być rola już używana przez RaidProtect, rola zarządzana przez aplikację, rola umieszczona wyżej niż RaidProtect albo Ty, ani rola z wrażliwymi uprawnieniami. Pod komunikatem o błędzie przycisk „**Usuń te uprawnienia**” zabiera je roli za Ciebie: potrzebujesz uprawnienia **Zarządzaj rolami** i roli wyższej niż ta rola, a nie możesz odebrać uprawnienia, którego sam nie masz. RaidProtect również musi móc edytować tę rolę.

### Jak działają progi Roli Tagu?

Rola tagu jest pierwszym progiem. Każda kolejna rola jest nadawana po wybranym przez Ciebie czasie noszenia tagu, do 1 roku. Jeśli członek zdejmie tag i założy go z powrotem przed upływem czasu na powrót, zachowuje role i staż; w przeciwnym razie zaczyna od zera. Serwery bezpłatne mają 1 próg oprócz roli tagu i najwyżej 1 minutę na powrót, serwery Premium 4 progi i 1 godzinę. Zobacz [Progi](#tiers).

### Kto może skonfigurować Rolę Tagu?

Administratorzy w `/settings` oraz członkowie z uprawnieniem „Zarządzaj rolami” za pomocą komendy `/tagrole`.
