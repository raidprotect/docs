---
title: Audyt bezpieczeństwa
description: "Komenda /audit RaidProtect analizuje bezpieczeństwo Twojego serwera Discord, wykrywa luki w konfiguracji i proponuje ich naprawę jednym kliknięciem."
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

<AuditMockup />

Komenda `/audit` analizuje konfigurację Twojego serwera Discord i wskazuje luki w zabezpieczeniach: zbyt liberalne uprawnienia, zbyt niski poziom weryfikacji, [niezabezpieczone role administratorów](/pl/learn/least-privilege) i tym podobne. Następnie proponuje naprawę większości problemów jednym kliknięciem.

Użyj komendy: ```/audit```

:::info
Komenda jest zarezerwowana dla członków z uprawnieniem `Administrator`. Raport widzisz tylko Ty (odpowiedź widoczna tylko dla Ciebie).
:::

## ❓ Jak działa audyt {#working}

RaidProtect przyznaje Twojemu serwerowi **wynik ogólny w skali 100 punktów**, wraz z oceną literową (od **S** do **E**) i opisem: **Doskonały** (90 i więcej), **Dobry** (70 i więcej), **Do poprawy** (40 i więcej) lub **Krytyczny** (poniżej 40).

Raport jest podzielony na trzy kategorie, każda z własnym wynikiem:

- **Konfiguracja serwera**
- **Role**
- **Kanały**

Kliknij przycisk „**Szczegóły**” przy kategorii, żeby zobaczyć wynik każdej weryfikacji, a potem „**Wstecz**”, żeby wrócić do raportu. Przycisk „**Odśwież**” uruchamia analizę ponownie po wprowadzeniu zmian.

### Wykonywane weryfikacje {#checks}

| Kategoria | Weryfikacja |
|---|---|
| Konfiguracja serwera | **Poziom weryfikacji** |
| Konfiguracja serwera | **Filtr treści dla dorosłych** |
| Konfiguracja serwera | **Uwierzytelnianie dwuskładnikowe (2FA) dla moderacji** |
| Konfiguracja serwera | **Domyślne powiadomienia** |
| Konfiguracja serwera | **Alerty o rajdach** |
| Konfiguracja serwera | **DM Lock (serwer publiczny)** * |
| Konfiguracja serwera | **Liczba botów** * |
| Role | **Uprawnienia @everyone** |
| Role | **Role przypisywane samodzielnie** |
| Role | **Role nadawane przez zaproszenia** |
| Role | **Role administratorów** |
| Role | **Boty administratorzy** * |
| Kanały | **Uprawnienia kanałów dla @everyone** |
| Kanały | **Zbędne uprawnienia kanałów** |
| Kanały | **Zezwolenia na wypowiedzi dla ról zespołu** * |
| Kanały | **Stare webhooki** * |

Weryfikacje oznaczone `*` mają charakter **orientacyjny**: pojawiają się w raporcie, ale nie wpływają na wynik. **DM Lock (serwer publiczny)** pojawia się tylko na serwerach społecznościowych lub publicznych.

Kilka wyjaśnień do tych weryfikacji:

- **Role przypisywane samodzielnie**: dotyczy ról, które członek dostaje bez udziału moderatora, wraz z ich źródłem: powitanie Discorda, [rola automatyczna](./onboarding.md#autorole) RaidProtect, boost, subskrypcja, integracja lub rola powiązana.
- **Zezwolenia na wypowiedzi dla ról zespołu**: rola z uprawnieniem moderacyjnym, która na niektórych kanałach ma zezwolenia na wypowiedzi (pisanie, mówienie…) już objęte gdzie indziej. Zostawiamy je, ponieważ pozwalają zespołowi się wypowiadać podczas [`/lock`](./channel-lock.md) lub na poziomie 1 [DISCON](./discon.md). Sprawdź tylko, czy każda wymieniona rola naprawdę jest rolą zespołu: w przeciwnym razie omija blokady.

Jeśli RaidProtect brakuje uprawnień do poprawnego działania, oprócz wyniku wyświetla się osobne ostrzeżenie. Weryfikacja, która wymaga brakującego uprawnienia (na przykład Zarządzaj webhookami), jest oznaczana jako nieoceniona.

:::info
Jeśli RaidProtect nie widzi niektórych kanałów Twojego serwera, raport wyświetla ramkę „**Analiza niepełna**”: te kanały nie są analizowane, a wynik dotyczy tylko reszty.
:::

## 🔧 Naprawa luk jednym kliknięciem {#fix}

Weryfikacje, które można naprawić automatycznie, wyświetlają przycisk „**Napraw**”:

| Weryfikacja | Zastosowana naprawa |
|---|---|
| Poziom weryfikacji | Ustawia poziom weryfikacji serwera na **Średni** („Średni” lub wyższy jest zaliczany, „Niski” daje ostrzeżenie, „Brak” błąd) |
| Filtr treści dla dorosłych | Włącza filtr dla **wszystkich członków** |
| Domyślne powiadomienia | Ustawia domyślne powiadomienia na **tylko @wzmianki** |
| Uprawnienia @everyone | Odbiera wrażliwe uprawnienia roli @everyone |
| Zbędne uprawnienia kanałów | Otwiera listę kanałów do uporządkowania, a potem „**Napraw wszystko**” |

Dla **ról administratorów** nie ma automatycznej naprawy: audyt proponuje ich ochronę przyciskami „**Dodaj**” lub „**Dodaj wszystkie**”, które dodają je do [Authentication Manager](./authentication-manager.mdx).

:::warning
Aby zastosować naprawy, RaidProtect musi mieć uprawnienia `Zarządzaj serwerem` i `Zarządzaj rolami`.
:::

### Zbędne uprawnienia kanałów {#redundant}

Uprawnienie kanału jest **zbędne**, gdy niczego nie zmienia: jest już przyznane na poziomie serwera, już przyznane przez uprawnienie @everyone kanału albo jest zakazem bez skutku. Trzeba je wtedy zmienić w kilku miejscach, żeby naprawdę zadziałało, co tworzy martwe punkty.

Lista pokazuje, kanał po kanale, każde uprawnienie i powód, dla którego jest zbędne:

- Przycisk „**Ignoruj**” przy kanale usuwa go z listy, z wyniku i z „**Napraw wszystko**”. Możesz go przywrócić w „**Zignorowane elementy**”.
- Naprawa kategorii naprawia też kanały z nią zsynchronizowane.
- Uprawnienia roli **Administrator** są wymienione osobno, w „**Bez skutku dla roli Administrator**”: Discord je ignoruje, a my nigdy ich nie odbieramy, bo zaczną działać, jeśli ta rola straci uprawnienie Administrator.

Analiza uwzględnia trwające blokady, wywołane przez [`/lock`](./channel-lock.md) lub przez [DISCON](./discon.md).

## ✅ Odrzucenie świadomego alertu {#ignore}

Niektóre alerty odpowiadają świadomym decyzjom: zaufana rola administratora, uprawnienie celowo pozostawione dla `@everyone` i tym podobne. Przycisk „**Oznacz jako OK**”, dostępny w szczegółach kategorii, pozwala wybrać element, a potem go „**Ignoruj**”.

Zignorowany alert znika z raportu i nie wpływa już na Twój wynik. W każdej chwili możesz zobaczyć listę zignorowanych elementów (przycisk „**Zignorowane elementy**”) i przywrócić dowolny z nich przyciskiem „**Przywróć**” lub „**Przywróć wszystko**”.

## Najczęstsze pytania {#faq}

### Dlaczego poziom weryfikacji „Średni” wystarcza?

Poziom „Średni” odsiewa już konta utworzone mniej niż 5 minut temu, co blokuje większość kont jednorazowych. Dlatego właśnie ten poziom stosuje przycisk „**Napraw**”.

### Dlaczego audyt nie odbiera uprawnień kanałów moim rolom administratorów?

Discord ignoruje uprawnienia kanałów roli, która ma uprawnienie Administrator. Wymieniamy je osobno, ale nie odbieramy: zaczną działać, jeśli ta rola straci uprawnienie Administrator.

### Czy mogę wykluczyć kanał z analizy zbędnych uprawnień?

Tak: kliknij „**Ignoruj**” obok kanału na liście zbędnych uprawnień. Nie liczy się już w wyniku, a możesz go przywrócić w zignorowanych elementach.
