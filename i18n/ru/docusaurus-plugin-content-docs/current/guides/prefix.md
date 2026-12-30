---
title: "Команды с префиксом в Discord"
sidebar_label: Команды в сообщениях
description: "Пишите ?ban или ?mute прямо в канале Discord: включите команды с префиксом RaidProtect, выберите префикс и настройте права."
keywords: ["восклицательный знак", "без слэша", "старые команды", "префикс"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Удобнее набрать `?ban` в канале, чем заполнять слеш-команду? RaidProtect понимает и команды с префиксом в Discord, которые в его настройках называются **командами в сообщениях**.

<Anchor id="disabled" />По умолчанию они выключены, и работают только слеш-команды (`/`). Слеш-команды остаются доступными и при включённом префиксе.

## <BotIcon name="Settings" />Выбор префикса {#config}

1. Выполните [команду `/settings`](../setup.md#settings).
2. На вкладке «**Общее**» нажмите «**Изменить**» рядом с «**Команды в сообщениях**».
3. Выберите префикс из списка (`?`, `!`, `>` или `$`) или введите свой в поле «**Свой префикс**» (не больше трёх символов, он важнее списка).
4. Поставьте отметку «**Удаление при вызове**», если хотите, чтобы RaidProtect удалял сообщение с командой сразу после того, как прочитает его.

Чтобы отключить команды в сообщениях, выберите в том же списке «**Выключено**».

<SettingsModal name="prefix" />

:::tip
Не берите префикс, который уже использует другой бот на вашем сервере: их команды будут конфликтовать.
:::

## <BotIcon name="SupportsCommand" />Команды, доступные с префиксом {#activated}

В таблице используется префикс `?`: замените его своим. [Правила записи](../commands.mdx#prefix) (порядок параметров, срок, причина) описаны в списке команд.

| Команда | Другие названия |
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

## <BotIcon name="Key" />Применение прав команд {#permissions}

В Discord раздел **Настройки сервера → Интеграции → RaidProtect** позволяет разрешать или запрещать каждую команду для роли, участника или канала. Но Discord применяет эти права только к слеш-командам.

Опция RaidProtect распространяет их на команды в сообщениях и на санкции из меню «**Наказать**» (правый клик по участнику):

<SettingsPath to={['Общие', 'Права']} />

Нажмите «**Изменить**», затем отметьте «**Применять права интеграций**».

<SettingsModal name="permissions" />

Тогда участник, которому разрешено использовать `/ban`, сможет банить через меню «**Наказать**», а участник, которому `/ban` запрещён, больше не сможет использовать `?ban`. По умолчанию опция выключена.

:::warning
Меню **Интеграции** в Discord доступно только в приложении для ПК и в браузере, но не на мобильных устройствах.
:::

## Частые вопросы {#faq}

### Как написать команду с префиксом в Discord?

Введите префикс, название команды, а затем её параметры по порядку, без названий. Например, `?warn @участник вы снова нарушили правило 3 сервера`: всё, что идёт после участника, становится причиной.

### Чем слеш-команда отличается от команды с префиксом?

В слеш-команде Discord сам подсказывает каждый параметр в интерфейсе, и ничего запоминать не нужно. Команда с префиксом пишется в обычном сообщении: нужно знать синтаксис, зато с клавиатуры это быстрее.

### Работают ли с префиксом все команды RaidProtect?

Нет, только команды из [таблицы выше](#activated). Остальные, например `/sanctions`, `/modview`, `/snipe` или `/audit`, работают только как слеш-команды.
