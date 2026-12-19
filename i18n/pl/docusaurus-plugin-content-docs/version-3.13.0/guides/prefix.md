---
title: Komendy tekstowe
description: "Włącz komendy tekstowe RaidProtect jako uzupełnienie komend Slash, wybierz ich prefiks i zastosuj do nich uprawnienia Discorda."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

## Prefiks wyłączony (domyślnie) {#disabled}

Domyślnie RaidProtect używa wyłącznie komend Slash (`/`). Dzięki temu korzystanie z bota jest intuicyjne i zgodne ze standardami Discorda.

## Komendy tekstowe (opcjonalnie) {#activated}

Jeśli wolisz wpisywać niektóre komendy w wiadomości, wybierz prefiks, na przykład `?`. Te komendy będą wtedy dostępne z jego użyciem:

- [`?raidmode`](../features/raid-mode.md) i [`?joinlock`](../features/join-lock.mdx)
- [`?ban`](../features/moderation.mdx#ban), [`?tempban`](../features/moderation.mdx#tempban), [`?softban`](../features/moderation.mdx#softban) i [`?unban`](../features/moderation.mdx#unban)
- [`?kick`](../features/moderation.mdx#kick)
- [`?mute` | `?timeout` | `?tempmute`](../features/moderation.mdx#timeout) i [`?unmute` | `?untimeout` | `?untempmute`](../features/moderation.mdx#untimeout)
- [`?jail`](../features/moderation.mdx#jail), [`?tempjail`](../features/moderation.mdx#tempjail) i [`?unjail`](../features/moderation.mdx#unjail)
- [`?warn`](../features/moderation.mdx#warn)
- [`?slowmode` | `?slow`](../features/moderation.mdx#slowmode)
- [`?lock`](../features/channel-lock.md#lock) i [`?unlock`](../features/channel-lock.md#unlock)
- [`?clear` | `?clean`](../features/moderation.mdx#clear)
- [`?nick` | `?nickname` | `?rename` | `?setnick`](../features/moderation.mdx#nick)
- [`?userinfo` | `?ui`](../features/utilities.mdx#userinfo), [`?serverinfo` | `?ginfo`](../features/utilities.mdx#serverinfo) i [`?inviteinfo` | `?ii`](../features/utilities.mdx#inviteinfo)

## 💬 Wybór prefiksu {#config}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. W zakładce „**Ogólne**” kliknij „**Edytuj**” obok „**Komendy tekstowe**”.
3. Wybierz prefiks z listy (`?`, `!`, `>` lub `$`) albo wpisz własny w polu „**Własny prefiks**” (najwyżej trzy znaki, ma pierwszeństwo przed listą). Wybierz „**Wyłączony**”, aby wyłączyć komendy tekstowe.
4. Zaznacz „**Usuwanie po użyciu**”, jeśli chcesz, aby RaidProtect usuwał wiadomość zawierającą komendę, gdy tylko ją odczyta.

<SettingsModal name="prefix" />

:::note
Komendy Slash (`/`) pozostają dostępne nawet z prefiksem.
Unikaj prefiksów już używanych przez inne boty, aby uniknąć konfliktów komend.
:::

## 🔒 Stosowanie uprawnień komend {#permissions}

Uprawnienia komend RaidProtect ustawia się w Discordzie: **Ustawienia serwera → Integracje → RaidProtect**. Możesz tam zezwolić na każdą komendę lub ją zabronić dla roli, członka albo kanału. Discord stosuje je tylko do komend Slash.

Aby stosowały się także do komend tekstowych i kar proponowanych w menu „**Ukarz**” (prawy przycisk myszy na członku):

1. Użyj [komendy `/settings`](../setup.md#settings).
2. W zakładce „**Ogólne**” kliknij „**Edytuj**” obok „**Uprawnienia**”.
3. Zaznacz „**Stosuj uprawnienia integracji**”.

<SettingsModal name="permissions" />

Członek, który może używać `/ban`, będzie mógł wtedy banować z menu „**Ukarz**”, a członek, któremu `/ban` jest zabronione, nie będzie już mógł używać `?ban`. Ta opcja jest domyślnie wyłączona.

:::warning
Menu **Integracje** w Discordzie jest dostępne tylko w aplikacji na komputer i w wersji przeglądarkowej, nie na telefonie.
:::
