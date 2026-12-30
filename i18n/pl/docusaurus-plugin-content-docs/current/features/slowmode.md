---
title: "Automatyczny slowmode na Discordzie: spowolnij kanał"
heading: "Prewencyjny slowmode: spowolnij rozpędzony kanał"
sidebar_label: Prewencyjny slowmode
description: "Prewencyjny slowmode sam ustawia tryb powolny kanałów Discorda: rośnie, gdy wiadomości lecą zbyt szybko, i maleje, gdy robi się spokojniej."
keywords: ["tryb powolny", "slowmode", "spowolnić czat", "za dużo wiadomości", "za szybki czat"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Ogłoszenie, stream, napływ nowych członków albo początek [rajdu](/learn/discord-raid), a kanał przewija się tak szybko, że nie da się go czytać. **Prewencyjny slowmode** RaidProtect automatycznie dostosowuje wtedy [tryb powolny](./moderation.mdx#slowmode) Twoich kanałów: zwiększa go, gdy kanał szaleje, i zmniejsza, gdy się uspokaja. Moderatorzy nie muszą już ustawiać go ręcznie.

<PremiumCard only />

<InBrief>

- <BotIcon name="Time" />**Do czego służy:** do utrzymania czytelności kanału przy dużym ruchu, bez karania kogokolwiek.
- <BotIcon name="Filter" />**Domyślnie:** 30 wiadomości na minutę, z trybem powolnym od 0 sekund do 2 minut.
- <BotIcon name="Settings" />**Gdzie ustawić:** <SettingsPath to={['Ochrona', 'Prewencyjny slowmode']} />

</InBrief>

## <BotIcon name="Time" />Jak działa prewencyjny slowmode? {#working}

Stały tryb powolny przeszkadza wszystkim, gdy kanał jest spokojny, a gdy szaleje, może nie wystarczyć. RaidProtect dopasowuje go więc do liczby faktycznie wysyłanych wiadomości.

1. **Ustawiasz tempo.** Dla każdego regulowanego kanału wybierasz, ile wiadomości na minutę może przyjąć (domyślnie 30).
2. **Tryb powolny rośnie.** Gdy kanał przekroczy to tempo, od razu wydłużamy odstęp między dwiema wiadomościami tego samego członka.
3. **Potem maleje.** Gdy kanał się uspokaja, tryb powolny stopniowo wraca do minimum.

Tryb powolny zawsze mieści się między **minimalnym** a **maksymalnym slowmode**, które ustawiłeś dla kanału. W dzienniku audytu Discorda każda zmiana ma powód „Automatyczny slowmode”.

## <BotIcon name="Settings" />Konfiguracja prewencyjnego slowmode {#config}

### Dodaj regulowany kanał {#add}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Ochrona**”.
3. Kliknij „**Skonfiguruj**” obok „**Prewencyjny slowmode**”.
4. Kliknij „**Dodaj**” obok wolnego miejsca.
5. Wybierz kanał: tekstowy, ogłoszeń, głosowy lub konferencji.

<Settings start="slowmode" />

Możesz regulować **6 kanałów** na serwer. W przypadku kanału głosowego tryb powolny dotyczy jego wbudowanego kanału tekstowego.

:::warning Wymagane uprawnienie
RaidProtect musi mieć uprawnienie `Zarządzaj kanałami` na każdym regulowanym kanale.
:::

### Ustaw kanał {#channel}

<SettingsPath to={['Ochrona', 'Prewencyjny slowmode']} />

Kliknij „**Edytuj**” obok kanału, a potem wybierz „**Tempo wiadomości**”, „**Minimalny slowmode**” i „**Maksymalny slowmode**”.

<Settings start="slowmodeChannel" />

| Ustawienie | Proponowane wartości | Domyślnie |
|---|---|---|
| **Tempo wiadomości** | od 5 do 120 wiadomości na minutę | 30 wiadomości / min |
| **Minimalny slowmode** | od 0 do 10 sekund | 0 sekund (brak minimum) |
| **Maksymalny slowmode** | od 5 sekund do 10 minut | 2 minuty |

Aby ustawić wartość spoza listy, kliknij „**Dostosuj**” i wpisz własne wartości (na przykład `40` wiadomości na minutę, minimum `0s`, maksimum `2m 30s`). Tryb powolny nie może przekraczać 6 godzin, czyli limitu Discorda.

<SettingsModal name="slowmodeCustom" />

Na ekranie kanału możesz też:

- **wyłączyć lub wznowić regulację** przełącznikiem w prawym górnym rogu. Wyłączenie ustawia tryb powolny kanału na 0;
- **skopiować te ustawienia** na wszystkie regulowane kanały przyciskiem „**Zastosuj do wszystkich regulowanych kanałów**”;
- **zwolnić miejsce** przyciskiem „**Usuń**”.

## <BotIcon name="ChannelText" />Ręczne ustawianie trybu powolnego komendą /slowmode {#manual}

Jeśli moderator użyje [komendy `/slowmode`](./moderation.mdx#slowmode) na regulowanym kanale, zostanie zastosowana jego wartość, a **automatyczna regulacja zostanie wyłączona** dla tego kanału. Zobaczysz o tym wiadomość. Aby ją wznowić, włącz ją ponownie na ekranie kanału w `/settings`.

## Najczęstsze pytania {#faq}

### Jak ustawić automatyczny slowmode na Discordzie?

Na serwerze [Premium](/premium) otwórz `/settings`, zakładkę „**Ochrona**”, potem „**Prewencyjny slowmode**” i [dodaj kanał](#add). RaidProtect dostosuje tryb powolny do liczby wiadomości na minutę.

### Czy prewencyjny slowmode jest darmowy?

Nie, jest zarezerwowany dla serwerów [Premium](/premium). Nie dotyczy to [komendy `/slowmode`](./moderation.mdx#slowmode), która ustawia tryb powolny kanału ręcznie.

### Jaki jest maksymalny czas slowmode na Discordzie?

6 godzin między wiadomościami: to limit Discorda. W prewencyjnym slowmode maksimum wybierasz dla każdego kanału, domyślnie 2 minuty.

### Czym różni się prewencyjny slowmode od anty-spamu?

[Anti-spam](./anti-spam.mdx) karze członków, którzy spamują. Prewencyjny slowmode nikogo nie karze: spowalnia cały kanał, gdy ogólne tempo wiadomości staje się zbyt wysokie, aby rozmowa pozostała czytelna.

### Ile kanałów można regulować?

Do 6 kanałów na serwer, każdy z własnym tempem wiadomości, minimum i maksimum.

### Co się stanie, jeśli ustawię tryb powolny ręcznie?

Komenda `/slowmode` stosuje Twoją wartość i wyłącza automatyczną regulację tego kanału. Możesz ją włączyć ponownie w `/settings`, w zakładce „**Ochrona**”, „**Prewencyjny slowmode**”.
