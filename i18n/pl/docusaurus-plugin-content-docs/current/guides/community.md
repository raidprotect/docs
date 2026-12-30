---
title: "Włączanie Społeczności na serwerze Discord"
sidebar_label: Włączanie Społeczności
description: "Włącz Społeczność na swoim serwerze Discord w czterech krokach, aby odblokować blokadę wiadomości prywatnych i blokowanie zaproszeń w RaidProtect."
keywords: ["serwer społeczności", "włączyć społeczność", "community", "serwer community"]
---

Społeczność to tryb Discorda, który odblokowuje dodatkowe ustawienia bezpieczeństwa na Twoim serwerze. Niektóre zabezpieczenia RaidProtect na nim bazują. Ten przewodnik pokazuje, jak ją włączyć.

Społeczność jest potrzebna do:
- [blokady wiadomości prywatnych](../features/dm-lock.mdx);
- [RaidMode](../features/raid-mode.md) i [Join Lock](../features/join-lock.mdx), **tylko** z akcją w trakcie rajdu „**Zablokuj zaproszenia**” (ustawienie domyślne).

[Captcha](../features/captcha.md) i pozostałe akcje RaidMode („**Wyrzucaj dołączających**”, „**Wyślij do captchy**”, „**Captcha wstrzymana na czas rajdu**”) działają bez Społeczności.

## <BotIcon name="ServerOwner" />Zanim zaczniesz {#requirement}

Musisz być administratorem serwera Discord.

## <BotIcon name="Succeed" />Włączanie Społeczności {#steps}

1. **Otwórz ustawienia serwera.** Kliknij nazwę serwera w lewym górnym rogu, a potem „**Ustawienia serwera**”.

2. **Otwórz zakładkę „Włącz Społeczność”** na pasku bocznym, a potem kliknij „**Zaczynamy**”. Jeśli zakładka nazywa się „**Przegląd Społeczności**”, Społeczność jest już włączona: nie musisz nic robić.

   ![Zrzut ekranu włączania Społeczności Discorda](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

3. **Przejdź przez kreator Discorda**:
   - włącz weryfikację e-mailem dla wszystkich członków;
   - włącz filtr treści jawnych;
   - wybierz kanał z regułami i kanał z ogłoszeniami;
   - zaakceptuj wytyczne dla serwerów społecznościowych.

4. **Kliknij „Zakończ konfigurację”.** Na serwerze pojawi się odznaka „Społeczność”.

## <BotIcon name="Settings" />Włączanie zabezpieczeń RaidProtect {#use}

Społeczność jest aktywna? Ustaw teraz zabezpieczenia, które jej potrzebowały, za pomocą [komendy `/settings`](../setup.md#settings):

- **[Blokada wiadomości prywatnych](../features/dm-lock.mdx)**: <SettingsPath to={['Ochrona', 'Blokada wiadomości prywatnych']} />, przycisk „**Edytuj**”.
- **[Tryb rajdu](../features/raid-mode.md#config)**: <SettingsPath to={['Dołączenia', 'Auto RaidMode']} />, przycisk „**Konfiguruj**”.

Jeśli ramka prosiła o włączenie Społeczności, kliknij „**Odśwież**”: zniknie po włączeniu Społeczności.

## Najczęstsze pytania {#faq}

### Czy włączenie Społeczności czyni serwer Discord publicznym?

Nie. Discord wyjaśnia to na stronie włączania: Społeczność nie sprawia, że serwer jest widoczny w wyszukiwarce Odkrywania serwerów.

### Czy można używać RaidProtect bez włączania Społeczności?

Tak. [Captcha](../features/captcha.md) działa bez niej, a [tryb rajdu](../features/raid-mode.md#action) też, jeśli wybierzesz inną akcję niż „**Zablokuj zaproszenia**”. [Blokada wiadomości prywatnych](../features/dm-lock.mdx) zawsze jednak wymaga Społeczności.
