---
title: Prewencyjny slowmode
description: "Prewencyjny slowmode w RaidProtect automatycznie dostosowuje tryb powolny kanałów na Twoim serwerze Discord, aby tempo wiadomości pozostało czytelne."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

**Prewencyjny slowmode** w RaidProtect, dostępny tylko na serwerach [Premium](/pl/premium), automatycznie dostosowuje [tryb powolny](./moderation.mdx#slowmode) Twoich kanałów, aby utrzymać określone **tempo wiadomości** na minutę. Gdy kanał się rozpędza (ogłoszenie, transmisja na żywo, napływ nowych członków, początek [rajdu](/pl/learn/discord-raid)), zwiększamy tryb powolny, a gdy się uspokaja, go obniżamy. Twoi moderatorzy nie muszą już pilnować czatu, aby ustawiać go ręcznie.

<PremiumCard only />

## ❓ Jak to działa? {#working}

- **Tempo wiadomości**: dla każdego regulowanego kanału wybierasz, ile wiadomości na minutę może on przyjąć (domyślnie 30). Po przekroczeniu tej wartości tryb powolny sam rośnie.
- **Granice**: tryb powolny zawsze mieści się między **minimalnym slowmode** a **maksymalnym slowmode**, które ustawiono dla kanału.
- **Ciągłe dostosowywanie**: dostosowujemy tryb powolny do rzeczywistego tempa, a gdy kanał się rozpędza, rośnie on od razu.
- **Stopniowe obniżanie**: gdy kanał się uspokaja, tryb powolny stopniowo wraca do minimum.
- **Dziennik zdarzeń**: każda zmiana ma powód „Automatyczny slowmode”.

## 🛠️ Konfiguracja prewencyjnego slowmode {#config}

### Dodaj regulowany kanał {#add}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Ochrona**”.
3. Kliknij „**Skonfiguruj**” obok „**Prewencyjny slowmode**”.
4. Kliknij „**Dodaj**” obok wolnego miejsca.
5. Wybierz kanał (kanał tekstowy, ogłoszeń, głosowy lub sceny: tryb powolny kanału głosowego reguluje jego wbudowany kanał tekstowy).

<Settings start="slowmode" />

**Limity:** 6 regulowanych kanałów na serwer.

:::warning Wymagane uprawnienia
RaidProtect musi mieć uprawnienie `Zarządzaj kanałami` na każdym regulowanym kanale.
:::

### Ustaw kanał {#channel}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Ochrona**”.
3. Kliknij „**Skonfiguruj**” obok „**Prewencyjny slowmode**”.
4. Kliknij „**Edytuj**” obok kanału.
5. Wybierz „**Tempo wiadomości**”, „**Minimalny slowmode**” i „**Maksymalny slowmode**”.

<Settings start="slowmodeChannel" />

| Ustawienie | Proponowane wartości | Domyślnie |
|---|---|---|
| **Tempo wiadomości** | od 5 do 120 wiadomości na minutę | 30 wiadomości / min |
| **Minimalny slowmode** | od 0 do 10 sekund | 0 sekund (brak minimum) |
| **Maksymalny slowmode** | od 5 sekund do 10 minut | 2 minuty |

Aby ustawić wartość spoza listy, kliknij „**Dostosuj**” i wpisz własne wartości (na przykład `40` wiadomości na minutę, minimum `0s`, maksimum `2m 30s`). Tryb powolny nie może przekraczać 6 godzin, czyli limitu Discorda.

<SettingsModal name="slowmodeCustom" />

Na ekranie kanału możesz też:
- wyłączyć lub wznowić regulację przełącznikiem w prawym górnym rogu. Wyłączenie regulacji ustawia tryb powolny kanału na 0;
- kliknąć „**Zastosuj do wszystkich regulowanych kanałów**”, aby skopiować te ustawienia na wszystkie regulowane kanały;
- kliknąć „**Usuń**”, aby zwolnić miejsce.

## 🕒 Prewencyjny slowmode a komenda /slowmode {#manual}

Jeśli moderator użyje [komendy `/slowmode`](./moderation.mdx#slowmode) na regulowanym kanale, zostanie zastosowana jego ręczna wartość, a **automatyczna regulacja zostanie wyłączona** dla tego kanału. Informuje o tym wiadomość. Aby wznowić regulację, włącz ją ponownie na ekranie kanału w `/settings`.

## Najczęstsze pytania {#faq}

### Czym prewencyjny slowmode różni się od anti-spamu?

[Anti-spam](./anti-spam.mdx) karze członków, którzy spamują. Prewencyjny slowmode nikogo nie karze: spowalnia cały kanał, gdy ogólne tempo wiadomości staje się zbyt wysokie, aby rozmowa pozostała czytelna.

### Ile kanałów można regulować?

Do 6 kanałów na serwer, każdy z własnym tempem wiadomości i granicami.

### Czy prewencyjny slowmode jest darmowy?

Nie, jest dostępny tylko na serwerach Premium.

### Co się stanie, jeśli ustawię tryb powolny ręcznie?

Komenda /slowmode zastosuje Twoją wartość i wyłączy automatyczną regulację tego kanału. Możesz ją włączyć ponownie w /settings, zakładka Ochrona, Prewencyjny slowmode.
