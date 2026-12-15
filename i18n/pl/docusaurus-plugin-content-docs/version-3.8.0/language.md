---
title: Język
description: "Zmień język RaidProtect, aby dopasować go do swojej społeczności: bot mówi w 11 językach, od francuskiego po japoński, albo stosuje język Twojego serwera Discord."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect pozwala wybrać język używany przez bota, aby jak najlepiej pasował do Twojej społeczności Discord.

**Wiadomości publiczne:** skonfigurowany język dotyczy wiadomości publicznych wysyłanych przez RaidProtect na Twoim serwerze (logi, captcha, zgłoszenia itd.).

**Wiadomości widoczne tylko dla jednej osoby:** wiadomości prywatne lub tymczasowe nadal wyświetlają się w języku użytkownika, który korzysta z bota.

## 🌐 Lista obsługiwanych języków {#supported}

- **Francuski**
- **Angielski**
- **Hiszpański**
- **Niemiecki**
- **Portugalski brazylijski**
- **Włoski**
- **Turecki**
- **Wietnamski**
- **Japoński**
- **Chiński uproszczony**
- **Chiński tradycyjny**

Dostępne są tylko języki przetłumaczone w całości. Odpowiedzi widoczne tylko dla jednej osoby, kierowane do członka, który używa Discorda w innym języku, wyświetlają się po angielsku.

## ⚙️ Zmiana języka bota {#change}

1. Użyj [komendy `/settings`](./setup.md#settings).
2. W zakładce „**Ogólne**” kliknij „**Edytuj**” obok „**Język**”.
3. Wybierz z listy żądany język, a następnie zatwierdź.

<SettingsModal name="lang" />

Zmiana jest natychmiastowa i pojawia się w logach serwera.

### Używanie języka serwera {#follow}

Pierwsza opcja, „**Używaj języka serwera**”, przejmuje główny język ustawiony w ustawieniach Społeczności Discorda. Jest to ustawienie domyślne. Jeśli ten język nie należy do obsługiwanych, RaidProtect mówi po angielsku.

:::info
Obsługa językowa RaidProtect stale się rozwija! [Zasugeruj](https://suggestions.raidprotect.bot) języki, które chcesz zobaczyć w bocie, albo [zagłosuj](https://suggestions.raidprotect.bot) na proponowane języki, aby zostały dodane.
:::
