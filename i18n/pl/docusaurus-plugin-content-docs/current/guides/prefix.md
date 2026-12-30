---
title: "Komendy z prefiksem na Discordzie"
sidebar_label: Komendy tekstowe
description: "Wpisz ?ban lub ?mute na kanale Discord: włącz komendy z prefiksem RaidProtect, wybierz prefiks i ustaw uprawnienia."
keywords: ["wykrzyknik", "bez slasha", "stare komendy", "prefiks"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Wolisz wpisać `?ban` na kanale, zamiast wypełniać komendę Slash? RaidProtect obsługuje też komendy z prefiksem na Discordzie, nazywane w ustawieniach **komendami tekstowymi**.

<Anchor id="disabled" />Domyślnie są wyłączone i działają tylko komendy Slash (`/`). Te pozostają dostępne także przy ustawionym prefiksie.

## <BotIcon name="Settings" />Wybór prefiksu {#config}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. W zakładce „**Ogólne**” kliknij „**Edytuj**” obok „**Komendy tekstowe**”.
3. Wybierz prefiks z listy (`?`, `!`, `>` lub `$`) albo wpisz własny w polu „**Własny prefiks**” (najwyżej trzy znaki, ma pierwszeństwo przed listą).
4. Zaznacz „**Usuwanie po użyciu**”, jeśli chcesz, aby RaidProtect usuwał wiadomość zawierającą komendę, gdy tylko ją odczyta.

Aby wyłączyć komendy tekstowe, wybierz „**Wyłączone**” na tej samej liście.

<SettingsModal name="prefix" />

:::tip
Unikaj prefiksu używanego już przez innego bota na Twoim serwerze: ich komendy by kolidowały.
:::

## <BotIcon name="SupportsCommand" />Komendy dostępne z prefiksem {#activated}

Tabela używa prefiksu `?`: zastąp go własnym. [Zasady zapisu](../commands.mdx#prefix) (kolejność opcji, czas, powód) znajdziesz na liście komend.

| Komenda | Inne nazwy |
|---|---|
| [`?raidmode`](../features/raid-mode.md) | |
| [`?joinlock`](../features/join-lock.mdx) | |
| [`?ban`](../features/moderation.mdx#ban) | |
| [`?tempban`](../features/moderation.mdx#tempban) | |
| [`?softban`](../features/moderation.mdx#softban) | |
| [`?unban`](../features/moderation.mdx#unban) | |
| [`?kick`](../features/moderation.mdx#kick) | |
| [`?mute`](../features/moderation.mdx#timeout) | `?timeout`, `?tempmute` |
| [`?unmute`](../features/moderation.mdx#untimeout) | `?untimeout`, `?untempmute` |
| [`?jail`](../features/moderation.mdx#jail) | |
| [`?tempjail`](../features/moderation.mdx#tempjail) | |
| [`?unjail`](../features/moderation.mdx#unjail) | |
| [`?warn`](../features/moderation.mdx#warn) | |
| [`?slowmode`](../features/moderation.mdx#slowmode) | `?slow` |
| [`?lock`](../features/channel-lock.md#lock) | |
| [`?unlock`](../features/channel-lock.md#unlock) | |
| [`?clear`](../features/moderation.mdx#clear) | `?clean` |
| [`?nick`](../features/moderation.mdx#nick) | `?nickname`, `?rename`, `?setnick` |
| [`?userinfo`](../features/utilities.mdx#userinfo) | `?ui` |
| [`?serverinfo`](../features/utilities.mdx#serverinfo) | `?ginfo` |
| [`?inviteinfo`](../features/utilities.mdx#inviteinfo) | `?ii` |

## <BotIcon name="Key" />Stosowanie uprawnień komend {#permissions}

W Discordzie **Ustawienia serwera → Integracje → RaidProtect** pozwala zezwolić na każdą komendę lub ją zabronić dla roli, członka albo kanału. Discord stosuje jednak te uprawnienia tylko do komend Slash.

Opcja RaidProtect rozszerza je na komendy tekstowe i kary z menu „**Ukarz**” (prawy przycisk myszy na członku):

<SettingsPath to={['Ogólne', 'Uprawnienia']} />

Kliknij „**Edytuj**”, a następnie zaznacz „**Stosuj uprawnienia integracji**”.

<SettingsModal name="permissions" />

Członek, który może używać `/ban`, będzie mógł wtedy banować z menu „**Ukarz**”, a członek, któremu `/ban` jest zabronione, nie będzie już mógł używać `?ban`. Ta opcja jest domyślnie wyłączona.

:::warning
Menu **Integracje** w Discordzie jest dostępne tylko w aplikacji na komputer i w wersji przeglądarkowej, nie na telefonie.
:::

## Najczęstsze pytania {#faq}

### Jak wpisać komendę z prefiksem na Discordzie?

Wpisz prefiks, nazwę komendy, a potem jej opcje w kolejności, bez ich nazw. Na przykład `?warn @członek znowu złamałeś zasadę 3 serwera`: wszystko po członku staje się powodem.

### Czym różni się komenda Slash od komendy z prefiksem?

Przy komendzie Slash Discord podpowiada każdą opcję w interfejsie: nic nie musisz pamiętać. Komendę z prefiksem pisze się w zwykłej wiadomości: trzeba znać składnię, ale na klawiaturze jest szybsza.

### Czy wszystkie komendy RaidProtect działają z prefiksem?

Nie, tylko te z [tabeli powyżej](#activated). Pozostałe, jak `/sanctions`, `/modview`, `/snipe` czy `/audit`, działają wyłącznie jako komendy Slash.
