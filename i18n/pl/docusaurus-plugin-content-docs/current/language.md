---
title: "Zmień język RaidProtect"
sidebar_label: Język
description: "Zmień język RaidProtect na swoim serwerze Discord: 30 języków, w tym polski, albo język serwera wybierany automatycznie."
keywords: ["tłumaczenie", "angielski", "polski", "zmienić język"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect mówi we wszystkich językach Discorda. Wybierasz język, który Twoi członkowie widzą w publicznych wiadomościach bota, albo pozwalasz mu stosować język Twojego serwera.

- **Wiadomości publiczne** (logi, captcha, zgłoszenia…): wyświetlają się w języku wybranym dla serwera.
- **Wiadomości prywatne lub tymczasowe**: wyświetlają się w języku osoby, która używa bota, i może go [wybrać sama](#me).

## <BotIcon name="Settings" />Zmień język bota {#change}

1. Użyj [komendy `/settings`](./setup.md#settings).
2. W zakładce „**Ogólne**” kliknij „**Edytuj**” obok „**Język**”.
3. Wybierz żądany język, a następnie zatwierdź. Języki z alfabetem łacińskim znajdują się na pierwszej liście, pozostałe na drugiej, „**Inne języki**”.

<SettingsModal name="lang" />

Zmiana jest natychmiastowa i pojawia się w logach serwera.

### Używanie języka serwera {#follow}

Pierwsza opcja, „**Używaj języka serwera**”, przejmuje główny język ustawiony w ustawieniach Społeczności Discorda. Jest to ustawienie domyślne.

## <BotIcon name="User" />Wybór języka odpowiedzi {#me}

<Command name="/me" />

Domyślnie RaidProtect odpowiada Ci w języku Twojej aplikacji Discord. Aby go zmienić, użyj `/me` i wybierz język z listy. Dotyczy to Twoich odpowiedzi na wszystkich serwerach i niczego nie zmienia dla pozostałych członków.

Aby wrócić do ustawienia początkowego, wybierz „**Używaj języka Discorda**”.

## <BotIcon name="Language" />Dostępne języki {#supported}

| Lista | Języki |
|---|---|
| **Alfabet łaciński** | Francuski, angielski, hiszpański, niemiecki, portugalski brazylijski, włoski, turecki, wietnamski, indonezyjski, czeski, duński, chorwacki, litewski, węgierski, niderlandzki, norweski, polski, rumuński, fiński, szwedzki |
| „**Inne języki**” | Japoński, chiński uproszczony, chiński tradycyjny, koreański, rosyjski, ukraiński, bułgarski, grecki, hindi, tajski |

Członek, który używa brytyjskiej wersji angielskiego albo hiszpańskiego z Ameryki Łacińskiej, dostaje angielski lub hiszpański.

Brakuje języka? [Zaproponuj go lub zagłosuj](https://suggestions.raidprotect.bot) na te już zaproponowane.

## Często zadawane pytania {#faq}

### Jak ustawić RaidProtect po polsku?

W `/settings`, zakładka „**Ogólne**”, kliknij „**Edytuj**” obok „**Język**”, a potem wybierz polski. Język możesz też wybrać podczas instalacji, komendą `/setup`.

### Dlaczego bot odpowiada mi w innym języku niż język serwera?

Odpowiedzi prywatne lub tymczasowe wyświetlają się w języku osoby, która używa bota, a nie w języku serwera. Tylko wiadomości publiczne stosują język wybrany w `/settings`. Aby wybrać swój, użyj [`/me`](#me).
