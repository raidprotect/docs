---
title: Команды в сообщениях
description: "Включите команды в сообщениях RaidProtect в дополнение к слеш-командам, выберите их префикс и примените к ним права Discord."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

## Префикс выключен (по умолчанию) {#disabled}

По умолчанию RaidProtect использует только слеш-команды (`/`). Это обеспечивает интуитивное использование, согласованное со стандартами Discord.

## Команды в сообщениях (по желанию) {#activated}

Если вы предпочитаете вводить некоторые команды прямо в сообщении, выберите префикс, например `?`. Тогда с ним можно будет использовать такие команды:

- [`?raidmode`](../features/raid-mode.md) и [`?joinlock`](../features/join-lock.mdx)
- [`?ban`](../features/moderation.mdx#ban), [`?tempban`](../features/moderation.mdx#tempban), [`?softban`](../features/moderation.mdx#softban) и [`?unban`](../features/moderation.mdx#unban)
- [`?kick`](../features/moderation.mdx#kick)
- [`?mute` | `?timeout` | `?tempmute`](../features/moderation.mdx#timeout) и [`?unmute` | `?untimeout` | `?untempmute`](../features/moderation.mdx#untimeout)
- [`?jail`](../features/moderation.mdx#jail), [`?tempjail`](../features/moderation.mdx#tempjail) и [`?unjail`](../features/moderation.mdx#unjail)
- [`?warn`](../features/moderation.mdx#warn)
- [`?slowmode` | `?slow`](../features/moderation.mdx#slowmode)
- [`?lock`](../features/channel-lock.md#lock) и [`?unlock`](../features/channel-lock.md#unlock)
- [`?clear` | `?clean`](../features/moderation.mdx#clear)
- [`?nick` | `?nickname` | `?rename` | `?setnick`](../features/moderation.mdx#nick)
- [`?userinfo` | `?ui`](../features/utilities.mdx#userinfo), [`?serverinfo` | `?ginfo`](../features/utilities.mdx#serverinfo) и [`?inviteinfo` | `?ii`](../features/utilities.mdx#inviteinfo)

## 💬 Выбор префикса {#config}

1. Выполните [команду `/settings`](../setup.md#settings).
2. На вкладке «**Общее**» нажмите «**Изменить**» рядом с «**Команды в сообщениях**».
3. Выберите префикс из списка (`?`, `!`, `>` или `$`) или введите свой в поле «**Свой префикс**» (не более трёх символов, имеет приоритет над списком). Выберите «**Выключен**», чтобы отключить команды в сообщениях.
4. Поставьте отметку «**Удаление при вызове**», если хотите, чтобы RaidProtect удалял сообщение с командой сразу после того, как прочитает его.

<SettingsModal name="prefix" />

:::note
Слеш-команды (`/`) остаются доступны даже при заданном префиксе.
Не используйте префиксы, которые уже заняты другими ботами, чтобы избежать конфликтов команд.
:::

## 🔒 Применение прав команд {#permissions}

Права команд RaidProtect настраиваются в Discord: **Настройки сервера → Интеграции → RaidProtect**. Там можно разрешить или запретить каждую команду для роли, участника или канала. Discord применяет их только к слеш-командам.

Чтобы они действовали и для команд в сообщениях, и для наказаний из меню «**Наказать**» (щелчок правой кнопкой мыши по участнику):

1. Выполните [команду `/settings`](../setup.md#settings).
2. На вкладке «**Общее**» нажмите «**Изменить**» рядом с «**Права**».
3. Поставьте отметку «**Применять права интеграций**».

<SettingsModal name="permissions" />

Тогда участник, которому разрешено использовать `/ban`, сможет банить через меню «**Наказать**», а участник, которому `/ban` запрещён, больше не сможет использовать `?ban`. По умолчанию опция выключена.

:::warning
Меню **Интеграции** в Discord доступно только в приложении для ПК и в браузере, но не на мобильных устройствах.
:::
