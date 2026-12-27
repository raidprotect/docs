---
title: "Rola tagu na Discordzie: nagradzaj noszących tag"
heading: "Rola tagu: nagradzaj osoby noszące Twój tag"
sidebar_label: Rola Tagu
description: "Automatycznie nadawaj rolę członkom, którzy noszą tag Twojego serwera Discord, a kolejne role tym, którzy noszą go długo."
keywords: ["tag serwera", "odznaka serwera", "noszenie tagu", "nagroda"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

Członek, który wyświetla [tag Twojego serwera](https://support.discord.com/hc/pl/articles/31444248479639) na swoim profilu Discorda, reprezentuje Twoją społeczność. **Rola Tagu** RaidProtect automatycznie nadaje mu w zamian rolę. Dziękujesz w ten sposób najwierniejszym członkom i [zachęcasz innych, żeby robili to samo](https://dfr.gg/blog/2025/05/09/revolution-boosts-tags-serveur-publics#tags).

<TagRoleConceptMockup />

<InBrief>

- <BotIcon name="TagWhite" />**Do czego służy:** do nadawania roli członkom, którzy noszą tag serwera, i odbierania jej tym, którzy go zdejmą.
- <BotIcon name="Settings" />**Gdzie ustawić:** `/tagrole` lub <SettingsPath to={['Narzędzia', 'Rola Tagu']} />

</InBrief>

## <BotIcon name="TagWhite" />Jak działa Rola Tagu? {#working}

Gdy członek doda tag serwera do swojego profilu Discorda, RaidProtect nadaje mu wybraną przez Ciebie rolę. Jeśli zdejmie tag, rola zostanie mu odebrana.

Widzimy zmianę przy następnej aktualizacji profilu członka: pseudonimu, awatara, banera, ról, tagu… Członek, który nosił tag przed Twoją konfiguracją, dostanie więc rolę przy następnej zmianie profilu.

Rola Tagu nie działa, jeśli Twój serwer nie ma jeszcze funkcji Tag na Discordzie albo nie jest ona włączona.

## <BotIcon name="Settings" />Konfiguracja Roli Tagu {#config}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Narzędzia**”.
3. Kliknij „**Skonfiguruj**” obok „**Rola Tagu**”.
4. Wybierz istniejącą rolę w selektorze albo kliknij „**Utwórz dla mnie**”: utworzymy rolę `Tag` bez żadnych uprawnień.

Aby wyłączyć Rolę Tagu, kliknij „**Zresetuj**”. Każda zmiana konfiguracji trafia do logów serwera.

<Settings start="tagrole" />

### Komenda /tagrole {#command}

<Command name="/tagrole" />

Otwiera od razu ekran konfiguracji Roli Tagu, z pominięciem `/settings`.

### Odrzucane role {#refused-roles}

Rola Tagu jest nadawana automatycznie każdemu członkowi, dlatego odrzucamy role, które mogłyby sprawiać problemy.

- **Rola już używana przez RaidProtect**: rola jail, rola wyciszenia, rola weryfikacji captcha lub rola automatyczna.
- **Rola zarządzana** przez aplikację lub przez boost serwera: Discord zabrania nadawania jej ręcznie. Utwórz zamiast niej zwykłą rolę.
- **Rola umieszczona wyżej niż rola RaidProtect**: przeciągnij rolę RaidProtect wyżej w **Ustawienia serwera > Role**.
- **Rola umieszczona wyżej niż Twoja najwyższa rola** (poza właścicielem serwera).
- **Rola z [wrażliwymi uprawnieniami](/learn/discord-permissions)**: Administrator, Banowanie, Wyrzucanie, Zarządzanie serwerem, kanałami, wiadomościami, rolami, webhookami, wyrażeniami, wydarzeniami lub wątkami. Przycisk „**Usuń te uprawnienia**” pod błędem usuwa je za Ciebie.

### Ramki z alertami {#warnings}

Ekran konfiguracji ostrzega Cię, gdy Rola Tagu nie może działać:

- **Brak uprawnienia**: RaidProtect potrzebuje uprawnienia „**Zarządzaj rolami**”. Alert ⚠️ pojawia się też obok „**Rola Tagu**” w zakładce Narzędzia w `/settings`.
- **Tag serwera nie jest włączony**: Twój serwer nie włączył funkcji [Tag serwera](https://support.discord.com/hc/pl/articles/31444248479639), więc Rola Tagu na razie nie ma żadnego efektu.

Po poprawieniu kliknij „**Odśwież**”, aby sprawdzić ponownie.

### Kiedy Rola Tagu jest zawieszona {#suspended}

Jeśli RaidProtect nie może już nadawać roli tagu (odebrano uprawnienie „**Zarządzaj rolami**”, rola znalazła się nad jego rolą albo dostała uprawnienie moderacyjne), Rola Tagu zostaje zawieszona. Ustawienia są zachowane, ekran i logi podają przyczynę, a po jej usunięciu funkcja wznawia się sama. Jeśli rola została usunięta, wybierz inną.

## <BotIcon name="TrendingUp" />Progi {#tiers}

Progi nagradzają członków, którzy zachowują tag serwera: po wybranym przez Ciebie czasie noszenia dostają kolejne role.

Aby je ustawić, użyj `/tagrole` (albo otwórz Rolę Tagu w `/settings`), a następnie otwórz wiersz „**Progi**”.

- **Rola tagu**: pierwszy próg, nadawany, gdy tylko członek wyświetla tag.
- **Kolejne progi**: dodaj rolę w selektorze, a potem wybierz czas noszenia przyciskiem „**Zmień czasy noszenia**”. `0` nadaje rolę, gdy tylko członek wyświetla tag. W przeciwnym razie wpisz czas z jednostkami `m` (minuty), `h` (godziny), `d` (dni), `w` (tygodnie), `mo` (miesiące) lub `y` (rok), do 1 roku (przykłady: `1h`, `7d`, `1mo`). Usuń rolę z selektora, aby usunąć jej próg.
- **Progi kumulowane lub zastępowane**: członek zachowuje każdy osiągnięty próg albo tylko najwyższy. Rola tagu pozostaje w obu przypadkach.
- **Czas na powrót**: jeśli członek założy tag z powrotem przed upływem tego czasu, zachowuje role i staż. W przeciwnym razie traci wszystkie role progów i zaczyna od zera. Do wyboru: brak, 30 sekund, 1, 5, 15 lub 30 minut, 1 godzina.
- **Ogłaszanie progów** <PremiumTag />: wiadomość na wybranym kanale, która wspomina członka, gdy osiągnie próg. Wiadomość można dostosować zmiennymi takimi jak `{user.mention}`, `{role.mention}` czy `{duration}`.

| | Darmowa | <PremiumTag /> |
|---|---|---|
| Progi oprócz roli tagu | 1 | 4 |
| Czas na powrót | Do 1 minuty | Do 1 godziny |
| Ogłaszanie progów | Nie | Tak |

Progi ponad darmowy limit są zachowane, jeśli serwer straci Premium, ale nie działają do jego powrotu: ekran wskazuje, którego progu to dotyczy.

Usunięty próg zostaje u członków, którzy już go mają: w razie potrzeby odbierz rolę z poziomu Discorda.

Członek, który ma już rolę tagu w chwili włączenia progów, dostaje **30 dni pożyczonego stażu**: uznajemy, że nosi tag od 30 dni.

Ekran ostrzega też, gdy roli progu nie można nadać: rola **usunięta** na Discordzie (usuń ten próg), rola **zarządzana przez aplikację** lub przez boost serwera, rola **nad rolą RaidProtect** albo brak uprawnienia „**Zarządzaj rolami**”.

### Staż członka {#seniority}

Staż liczy się od chwili, gdy RaidProtect zobaczy członka z tagiem. Członek, który opuści serwer, go traci.

Przycisk „**Staż członka**” ustawia ten staż ręcznie: wybierz członka i od jak dawna wyświetla tag (`0` zaczyna odliczanie od teraz). Dostaje progi, które ten staż osiąga, i traci pozostałe. Członek musi wyświetlać tag serwera.

## Najczęstsze pytania {#faq}

### Jak nadać rolę członkom, którzy noszą tag mojego serwera Discord?

Użyj `/tagrole`, a potem wybierz istniejącą rolę albo kliknij „**Utwórz dla mnie**”. RaidProtect nadaje tę rolę każdemu członkowi, który wyświetla tag serwera, i odbiera ją tym, którzy go zdejmą.

### Co się dzieje, gdy członek zdejmie tag?

Traci rolę. Przy czasie na powrót zachowuje role i staż, jeśli założy tag z powrotem przed końcem tego czasu. W przeciwnym razie zaczyna od zera.

### Czy Rola Tagu jest darmowa?

Tak, z 1 progiem oprócz roli tagu i do 1 minuty czasu na powrót. [Premium](/premium) daje 4 progi i 1 godzinę oraz dodaje ogłaszanie progów na kanale.

### Dlaczego członek z tagiem nie ma jeszcze roli?

Tag wykrywamy przy następnej aktualizacji profilu członka. Dopóki nic nie zmieni (pseudonim, awatar, role, tag…), rola nie zostanie nadana. W razie potrzeby wsparcie może uruchomić pełną synchronizację.

### Dlaczego moja rola jest odrzucana?

Rola Tagu nie może być rolą już używaną przez RaidProtect, rolą zarządzaną przez aplikację, rolą umieszczoną nad RaidProtect lub nad Tobą ani rolą z wrażliwymi uprawnieniami. Pod błędem przycisk „**Usuń te uprawnienia**” usuwa je z roli za Ciebie: potrzebujesz uprawnienia **Zarządzaj rolami** i roli wyżej niż ta, a nie możesz odebrać uprawnienia, którego sam nie masz. RaidProtect też musi móc edytować tę rolę.

### Jak działają progi Roli Tagu?

Rola tagu jest pierwszym progiem. Każda kolejna rola jest nadawana po wybranym przez Ciebie czasie noszenia tagu, do 1 roku. Jeśli członek zdejmie tag i założy go z powrotem przed upływem czasu na powrót, zachowuje role i staż; w przeciwnym razie zaczyna od zera. Serwery bezpłatne mają 1 próg oprócz roli tagu i najwyżej 1 minutę na powrót, serwery Premium 4 progi i 1 godzinę. Zobacz [Progi](#tiers).

### Kto może skonfigurować Rolę Tagu?

Administratorzy w `/settings` oraz członkowie z uprawnieniem „Zarządzaj rolami” za pomocą komendy `/tagrole`.
