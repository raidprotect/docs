---
title: "Wprowadzenie Discorda i captcha: jak je połączyć"
sidebar_label: Wprowadzenie i captcha
description: "Kanał weryfikacji jest niewidoczny dla nowych członków? Ustaw Wprowadzenie Discorda, żeby mogli przejść captchę."
keywords: ["wprowadzenie Discord", "pytania na wejściu", "kanały domyślne", "onboarding"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

**Wprowadzenie** Discorda wybiera kanały, które widzą nowi członkowie. Jeśli `#weryfikacja` nie jest wśród nich, nie znajdą [captchy](../features/captcha.md) i utkną przy wejściu. W większości przypadków RaidProtect naprawia problem za Ciebie: zacznij od kroku 1.

Wprowadzenie znajdziesz w **Ustawienia serwera** > **Wprowadzenie**. Informacje o wiadomości powitalnej i rolach automatycznych RaidProtect znajdziesz na stronie [Dołączenia i powitanie](../features/onboarding.md).

## <BotIcon name="Settings" />Krok 1: pozwól RaidProtect to naprawić {#auto-fix}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Dołączenia**”.
3. Kliknij „**Skonfiguruj**” obok „**Captcha**”.
4. Jeśli ramka informuje, że kanał weryfikacji **nie jest domyślnie widoczny**, kliknij:
   - „**Przenieś do** _kategoria_”, aby umieścić kanał w kategorii, którą nowi członkowie już widzą;
   - albo „**Utwórz nową kategorię**”, abyśmy utworzyli kategorię „Powitanie” dodaną do kanałów domyślnych.

Kanał zachowuje swoje uprawnienia po przeniesieniu.

<Settings start="captcha" />

Ten sam ekran wskazuje **luki** roli `@Niezweryfikowany`: rola nadawana przez Wprowadzenie, która omija weryfikację, albo kanał nadal widoczny dla członków w trakcie weryfikacji. Przycisk „**Napraw**” zamyka te kanały. Zobacz [alerty na ekranie Captcha](../features/captcha.md#alerts).

## <BotIcon name="Key" />Krok 2: sprawdź uprawnienia kanału {#permissions}

RaidProtect sam ustawia uprawnienia kanału `#weryfikacja` i roli `@Niezweryfikowany`. Jeśli je zmieniono, sprawdź je:

1. Kliknij prawym przyciskiem kanał `#weryfikacja`, a potem „**Edytuj kanał**”.
2. Otwórz zakładkę „**Uprawnienia**” i sprawdź, że:
   - `@everyone` **nie ma** uprawnienia do wyświetlania kanału;
   - `@Niezweryfikowany` **ma** uprawnienia **wyświetlania kanału** i **czytania historii wiadomości**;
   - `@Niezweryfikowany` **nie może** wysyłać wiadomości. To normalne: weryfikacja odbywa się przyciskiem „**Zweryfikuj**”.

## <BotIcon name="ChannelText" />Krok 3: sprawdź kanały domyślne {#default-category}

Jeśli wolisz naprawić ręcznie, bez kroku 1:

1. Otwórz **Ustawienia serwera** > **Wprowadzenie**.
2. W sekcji **Kanały domyślne** sprawdź, czy kategoria zawierająca `#weryfikacja` jest zaznaczona.
3. Jeśli nie jest, zaznacz ją albo przenieś `#weryfikacja` do zaznaczonej kategorii.
4. Zapisz zmiany.

![Zrzut ekranu sprawdzania kategorii powitalnej](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## <BotIcon name="Refresh" />Krok 4: ponownie uruchom sprawdzanie w RaidProtect {#refresh-config}

<SettingsPath to={['Dołączenia', 'Captcha']} />

Jeśli ramka nadal się wyświetla, kliknij „**Odśwież**”. Gdy ramka zniknie, captcha działa prawidłowo.

## <BotIcon name="User" />Krok 5: przetestuj na innym koncie {#test-account}

1. Dołącz do serwera z innego konta Discord.
2. Sprawdź, czy kanał `#weryfikacja` jest widoczny po dołączeniu.
3. Kliknij „**Zweryfikuj**”, a potem rozwiąż zagadkę.
4. Sprawdź, czy konto ma teraz dostęp do pozostałych kanałów.

## <BotIcon name="Warning" />Częste problemy i rozwiązania {#common-issues}

| Problem | Rozwiązanie |
|---------|----------|
| Kanał `#weryfikacja` pozostaje niewidoczny | Kliknij „**Przenieś do** _kategoria_” na ekranie Captcha albo umieść kanał w **zaznaczonej kategorii** Wprowadzenia. |
| Rola `@Niezweryfikowany` nie może pisać | To normalne: członek klika „**Zweryfikuj**”. |
| Niezweryfikowany członek widzi inne kanały | Kliknij „**Napraw**” w ramce o luce na ekranie Captcha i usuń role, które Wprowadzenie nadaje przy dołączeniu. |
| Captcha nie działa po zmianie | Kliknij „**Odśwież**” na ekranie Captcha. |

Inne problemy z captchą znajdziesz w części [Problemy z działaniem](./malfunctions.md#captcha).
