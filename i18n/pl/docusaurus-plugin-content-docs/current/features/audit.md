---
title: "Audyt bezpieczeństwa Discord: sprawdź swój serwer"
heading: "Audyt bezpieczeństwa: znajdź luki na swoim serwerze"
sidebar_label: Audyt bezpieczeństwa
description: "Sprawdź bezpieczeństwo serwera Discord komendą /audit: wynik na 100, lista luk i przycisk, który naprawia większość z nich."
keywords: ["czy serwer bezpieczny", "sprawdzić zabezpieczenia", "niebezpieczne uprawnienia", "luki", "diagnostyka"]
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

Jedno uprawnienie za dużo dla `@everyone` albo [niezabezpieczona rola administratora](/learn/least-privilege) wystarczy, by zagrozić serwerowi Discord, a takie luki łatwo przeoczyć. **Audyt bezpieczeństwa** RaidProtect analizuje konfigurację Twojego serwera, wymienia luki i proponuje naprawić większość jednym kliknięciem.

<AuditMockup />

<InBrief>

- <BotIcon name="Search" />**Do czego służy:** wykrywa niebezpieczne ustawienia serwera i pozwala je naprawić.
- <BotIcon name="TrendingUp" />**Wynik:** ocena na 100 i stopień, od S do E.
- <BotIcon name="SupportsCommand" />**Komenda:** `/audit`

</InBrief>

## <BotIcon name="Search" />Uruchom audyt bezpieczeństwa {#working}

<Command name="/audit" />

Raport widzisz tylko Ty (odpowiedź efemeryczna). RaidProtect przyznaje w nim serwerowi **wynik ogólny na 100**, ze stopniem (od **S** do **E**) i oceną słowną:

| Wynik | Ocena |
|---|---|
| 90 i więcej | **Doskonały** |
| 70 i więcej | **Dobry** |
| 40 i więcej | **Do poprawy** |
| Poniżej 40 | **Krytyczny** |

Raport dzieli się na trzy kategorie, każda z własnym wynikiem: **Konfiguracja serwera**, **Role** i **Kanały**.

- „**Szczegóły**” pokazuje wynik każdej weryfikacji w kategorii.
- „**Wstecz**” wraca do raportu.
- „**Odśwież**” ponownie uruchamia analizę po Twoich zmianach.

### Wykonywane weryfikacje {#checks}

Weryfikacje **informacyjne** pojawiają się w raporcie, ale nie wpływają na wynik.

| Kategoria | Liczą się do wyniku | Informacyjne |
|---|---|---|
| **Konfiguracja serwera** | Poziom weryfikacji, filtr treści dla dorosłych, uwierzytelnianie dwuskładnikowe (2FA) dla moderacji, domyślne powiadomienia, alerty o rajdach | DM Lock (serwer publiczny), liczba botów |
| **Role** | Uprawnienia `@everyone`, role nadawane samodzielnie, role nadawane przez zaproszenia, role administratorów | Boty administratorzy |
| **Kanały** | Uprawnienia kanałów dla `@everyone`, zbędne uprawnienia kanałów | Uprawnienia do wypowiedzi ról zespołu, stare [webhooki](/learn/discord-webhook) |

Kilka wyjaśnień do tych weryfikacji:

- **DM Lock (serwer publiczny)**: pojawia się tylko na serwerach społeczności lub publicznych.
- **Role nadawane samodzielnie**: to role, które członek dostaje bez moderatora. Raport podaje ich źródło: powitanie Discorda, [rola automatyczna](./onboarding.md#autorole) RaidProtect, boost, subskrypcja, integracja lub rola powiązana.
- **Uprawnienia do wypowiedzi ról zespołu**: rola z uprawnieniem moderacyjnym, która na niektórych kanałach ma uprawnienia do wypowiedzi (pisanie, mówienie…) już zapewnione gdzie indziej. Zostawiamy je, bo pozwalają zespołowi mówić podczas [`/lock`](./channel-lock.md) lub na poziomie 1 [DISCON](./discon.md). Sprawdź, czy każda wymieniona rola to rzeczywiście rola zespołu: w przeciwnym razie omija blokady.

### Gdy audyt nie widzi wszystkiego {#incomplete}

- **Brakujące uprawnienie:** jeśli RaidProtect brakuje uprawnień do poprawnego działania, obok wyniku pojawia się ostrzeżenie. Weryfikacja wymagająca brakującego uprawnienia (na przykład Zarządzanie webhookami) jest oznaczana jako nieoceniona.
- **Niewidoczny kanał:** jeśli RaidProtect nie widzi niektórych kanałów, raport pokazuje ramkę „**Analiza niepełna**”. Te kanały nie są analizowane, a wynik dotyczy tylko reszty.

## <BotIcon name="Custom" />Napraw luki jednym kliknięciem {#fix}

Weryfikacje, które można naprawić automatycznie, wyświetlają przycisk „**Napraw**”:

| Weryfikacja | Zastosowana naprawa |
|---|---|
| Poziom weryfikacji | Ustawia poziom weryfikacji serwera na **Średni** („Średni” lub wyższy jest zaliczany, „Niski” daje ostrzeżenie, „Brak” błąd) |
| Filtr treści dla dorosłych | Włącza filtr dla **wszystkich członków** |
| Domyślne powiadomienia | Ustawia domyślne powiadomienia na **tylko @wzmianki** |
| Uprawnienia `@everyone` | Odbiera wrażliwe uprawnienia roli `@everyone` |
| Zbędne uprawnienia kanałów | Otwiera listę kanałów do uporządkowania, a potem „**Napraw wszystko**” |

Dla **ról administratorów** nie ma automatycznej naprawy: audyt proponuje ich ochronę przyciskami „**Dodaj**” lub „**Dodaj wszystkie**”, które dodają je do [Authentication Manager](./authentication-manager.mdx).

:::warning
Aby zastosować naprawy, RaidProtect musi mieć uprawnienia `Zarządzaj serwerem` i `Zarządzaj rolami`.
:::

### Zbędne uprawnienia kanałów {#redundant}

Uprawnienie kanału jest **zbędne**, gdy niczego nie zmienia: jest już przyznane na poziomie serwera, już przyznane przez uprawnienie `@everyone` kanału albo to odmowa bez skutku. Gdy chcesz je zmienić, trzeba je poprawić w kilku miejscach, żeby naprawdę zadziałało, i łatwo któreś pominąć.

Lista pokazuje, kanał po kanale, każde uprawnienie i powód, dla którego jest zbędne:

- Przycisk „**Ignoruj**” przy kanale usuwa go z listy, z wyniku i z „**Napraw wszystko**”. Możesz go przywrócić w „**Zignorowane elementy**”.
- Naprawa kategorii naprawia też kanały z nią zsynchronizowane.
- Uprawnienia roli **Administrator** są wymienione osobno, w „**Bez skutku dla roli Administrator**”: Discord je ignoruje, a my nigdy ich nie odbieramy, bo zaczną działać, jeśli ta rola straci uprawnienie Administrator.

Analiza uwzględnia trwające blokady, wywołane przez [`/lock`](./channel-lock.md) lub przez [DISCON](./discon.md).

## <BotIcon name="Success" />Pomiń świadomy alert {#ignore}

Niektóre alerty to świadome wybory: zaufana rola administratora, uprawnienie pozostawione `@everyone` z pełną świadomością itp.

1. Otwórz „**Szczegóły**” kategorii.
2. Kliknij „**Oznacz jako OK**”.
3. Wybierz element, a potem „**Zignoruj**”.

Zignorowany alert znika z raportu i nie obniża już wyniku. Przycisk „**Zignorowane elementy**” w każdej chwili pokazuje ich listę: „**Przywróć**” wraca jeden do analizy, „**Przywróć wszystko**” wszystkie.

## Najczęstsze pytania {#faq}

### Jak sprawdzić, czy mój serwer Discord jest bezpieczny?

Uruchom komendę `/audit` RaidProtect. Sprawdza konfigurację serwera, role i kanały, a potem daje wynik na 100: od 90 jest doskonały, poniżej 40 krytyczny. Potrzebne jest uprawnienie `Administrator`.

### Jak zabezpieczyć serwer Discord?

Zacznij od [punktów](/learn/secure-discord-server), które sprawdza audyt: poziom weryfikacji „**Średni**” lub wyższy, filtr treści dla dorosłych włączony dla wszystkich członków, uwierzytelnianie dwuskładnikowe wymagane do moderacji i brak wrażliwych uprawnień dla `@everyone`. Potem zabezpiecz role administratorów przez [Authentication Manager](./authentication-manager.mdx).

### Jakie uprawnienia odebrać `@everyone` na Discordzie?

Wszystkie, które służą do zarządzania lub moderacji, bo korzysta z nich każdy członek serwera: Administrator, Zarządzanie serwerem, Zarządzanie rolami, Zarządzanie kanałami, Zarządzanie webhookami, Zarządzanie wiadomościami, Zarządzanie wątkami, Zarządzanie pseudonimami, Zarządzanie emoji i naklejkami, Zarządzanie wydarzeniami, Banowanie członków, Wyrzucanie członków, Wyciszanie członków, Wyświetlanie dziennika audytu i Wspominanie `@everyone`. Tak działa [zasada najmniejszych uprawnień](/learn/least-privilege). Audyt wychwytuje je w weryfikacji „**Uprawnienia `@everyone`**”, a przycisk „**Napraw**” je odbiera. Sprawdza też uprawnienia nadane `@everyone` kanał po kanale.

### Dlaczego audyt pokazuje „Analiza niepełna”?

RaidProtect nie widzi niektórych kanałów Twojego serwera. Nie są analizowane, a wynik dotyczy tylko reszty. Daj RaidProtect dostęp do tych kanałów, a potem kliknij „**Odśwież**”.

### Dlaczego poziom weryfikacji „Średni” wystarcza?

Poziom „Średni” odsiewa już konta utworzone mniej niż 5 minut temu, co blokuje większość kont jednorazowych. Dlatego właśnie ten poziom stosuje przycisk „**Napraw**”.

### Dlaczego audyt nie odbiera uprawnień kanałów moim rolom administratorów?

Discord ignoruje uprawnienia kanałów roli, która ma uprawnienie Administrator. Wymieniamy je osobno, ale nie odbieramy: zaczną działać, jeśli ta rola straci uprawnienie Administrator.

### Czy mogę wykluczyć kanał z analizy zbędnych uprawnień?

Tak: kliknij „**Ignoruj**” obok kanału na liście zbędnych uprawnień. Nie liczy się już w wyniku, a możesz go przywrócić w zignorowanych elementach.
