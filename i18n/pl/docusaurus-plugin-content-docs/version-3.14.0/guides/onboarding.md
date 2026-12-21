---
title: Wprowadzenie i captcha
description: "Skonfiguruj Wprowadzenie na Discordzie, aby captcha RaidProtect działała: spraw, by kanał weryfikacji był widoczny dla nowych członków."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Jeśli kanał `#weryfikacja` nie jest domyślnie widoczny dla nowych członków, nie mogą oni przejść [captchy](../features/captcha.md) i utkną. Ten poradnik dotyczy **Wprowadzenia Discorda** (Ustawienia serwera > Wprowadzenie). Informacje o wiadomości powitalnej i rolach automatycznych RaidProtect znajdziesz na stronie [Dołączenia i powitanie](../features/onboarding.md).

W większości przypadków RaidProtect naprawia problem za Ciebie: zacznij od kroku 1.

## 1️⃣ Pozwól RaidProtect to naprawić {#auto-fix}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Dołączenia**”.
3. Kliknij „**Skonfiguruj**” obok „**Captcha**”.
4. Jeśli ramka informuje, że kanał weryfikacji **nie jest domyślnie widoczny**, kliknij:
   - „**Przenieś do** _kategoria_”, aby umieścić kanał w kategorii, która jest już widoczna dla nowych członków;
   - albo „**Utwórz nową kategorię**”, aby utworzyć kategorię „Powitanie” dodaną do kanałów domyślnych.

Uprawnienia kanału są zachowywane podczas przenoszenia.

<Settings start="captcha" />

:::tip
Ten sam ekran sygnalizuje **wycieki** roli `@Niezweryfikowany`: role nadawane przez Wprowadzenie Discorda, które omijają weryfikację, oraz kanały nadal widoczne dla członków w trakcie weryfikacji. Przycisk „**Napraw**” zamyka dane kanały. Zobacz [alerty ekranu Captcha](../features/captcha.md#alerts).
:::

## 2️⃣ Sprawdź uprawnienia kanału {#permissions}

RaidProtect sam ustawia uprawnienia kanału `#weryfikacja` i roli `@Niezweryfikowany`. Jeśli je zmieniono, sprawdź je:

1. Otwórz ustawienia kanału `#weryfikacja` (prawy przycisk myszy > **Edytuj kanał**).
2. W zakładce **Uprawnienia**:
   - Upewnij się, że `@everyone` **nie ma** uprawnienia do wyświetlania kanału.
   - Sprawdź, czy rola `@Niezweryfikowany` **ma** uprawnienie do **wyświetlania kanału** i **czytania historii wiadomości**.
   - `@Niezweryfikowany` **nie może** wysyłać wiadomości: weryfikacja odbywa się przyciskiem „**Zweryfikuj**”.

## 3️⃣ Sprawdź kategorię powitalną {#default-category}

Jeśli wolisz poprawić to ręcznie:

1. Przejdź do **Ustawienia serwera** > **Wprowadzenie**.
2. W sekcji **Kanały domyślne** sprawdź, czy kategoria zawierająca `#weryfikacja` jest zaznaczona jako widoczna dla nowych członków.
3. W razie potrzeby przenieś `#weryfikacja` do zaznaczonej kategorii.
4. Zapisz zmiany.

![Zrzut ekranu sprawdzania kategorii powitalnej](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## 4️⃣ Odśwież konfigurację w RaidProtect {#refresh-config}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Dołączenia**”.
3. Kliknij „**Skonfiguruj**” obok „**Captcha**”.
4. Jeśli ramka nadal się wyświetla, kliknij „**Odśwież**”, aby ponownie uruchomić sprawdzanie. Gdy ramka zniknie, captcha działa prawidłowo.

## 5️⃣ Przetestuj na koncie testowym {#test-account}

Aby upewnić się, że wszystko jest dobrze skonfigurowane:

1. Dołącz do serwera z innego konta Discord.
2. Sprawdź, czy kanał `#weryfikacja` jest widoczny po dołączeniu.
3. Kliknij „**Zweryfikuj**”, a potem rozwiąż puzzle.
4. Po weryfikacji konto powinno mieć dostęp do pozostałych kanałów.

## 🛠️ Częste problemy i rozwiązania {#common-issues}

| Problem | Rozwiązanie |
|---------|----------|
| 🔴 Kanał `#weryfikacja` pozostaje niewidoczny | Kliknij „**Przenieś do** _kategoria_” na ekranie Captcha albo umieść kanał w **zaznaczonej kategorii** Wprowadzenia Discorda. |
| 🚫 Rola `@Niezweryfikowany` nie może pisać | To normalne: członek klika „**Zweryfikuj**”. |
| 🔓 Niezweryfikowany członek widzi inne kanały | Kliknij „**Napraw**” w ramce wycieku na ekranie Captcha i usuń role, które Wprowadzenie Discorda nadaje po dołączeniu. |
| ❌ Captcha nie działa po zmianie | Kliknij „**Odśwież**” na ekranie Captcha (zakładka „**Dołączenia**” w `/settings`). |

---

✅ Po wykonaniu tych kroków Twój system weryfikacji będzie w pełni gotowy, by bezpiecznie witać członków i skutecznie blokować boty oraz rajdy.
