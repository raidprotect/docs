---
title: "Команди з префіксом у Discord: ?ban, ?mute"
sidebar_label: Команди повідомленнями
description: "Пишіть ?ban або ?mute в каналі Discord: увімкніть команди з префіксом RaidProtect, оберіть префікс і налаштуйте дозволи."
keywords: ["знак оклику", "без слеша", "старі команди", "префікс"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Вам зручніше писати `?ban` у каналі, ніж заповнювати слеш-команду? RaidProtect приймає й команди з префіксом у Discord, які в його налаштуваннях називаються **командами повідомленнями**.

<Anchor id="disabled" />За замовчуванням їх вимкнено, і працюють лише слеш-команди (`/`). Вони лишаються доступними навіть із префіксом.

## <BotIcon name="Settings" />Вибір префікса {#config}

1. Виконайте [команду `/settings`](../setup.md#settings).
2. На вкладці «**Загальне**» натисніть «**Змінити**» біля «**Команди повідомленнями**».
3. Оберіть префікс у списку (`?`, `!`, `>` або `$`) або введіть власний у «**Власний префікс**» (до трьох символів, має пріоритет над списком).
4. Поставте позначку «**Видалення при виклику**», якщо хочете, щоб RaidProtect видаляв повідомлення з командою, щойно її прочитає.

Щоб вимкнути команди повідомленнями, оберіть «**Вимкнено**» у тому самому списку.

<SettingsModal name="prefix" />

:::tip
Уникайте префікса, який уже використовує інший бот вашого сервера: їхні команди конфліктуватимуть.
:::

## <BotIcon name="SupportsCommand" />Команди, доступні з префіксом {#activated}

У таблиці використано префікс `?`: замініть його на свій. [Правила запису](../commands.mdx#prefix) (порядок опцій, тривалість, причина) наведено в списку команд.

| Команда | Інші назви |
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

## <BotIcon name="Key" />Застосування дозволів команд {#permissions}

У Discord **Налаштування сервера → Інтеграції → RaidProtect** дає змогу дозволити чи заборонити кожну команду для ролі, учасника або каналу. Але Discord застосовує ці дозволи лише до слеш-команд.

Опція RaidProtect поширює їх на команди повідомленнями та на санкції з меню «**Sanction User**» (клацання правою кнопкою миші по учаснику):

<SettingsPath to={['Загальне', 'Дозволи']} />

Натисніть «**Змінити**», потім позначте «**Застосовувати дозволи інтеграцій**».

<SettingsModal name="permissions" />

Учасник, якому дозволено `/ban`, зможе тоді банити з меню «**Sanction User**», а учасник, якому `/ban` заборонено, більше не зможе користуватися `?ban`. За замовчуванням цей параметр вимкнено.

:::warning
Меню **Інтеграції** в Discord доступне лише в застосунку для ПК і в веб-версії, але не на мобільному.
:::

## Поширені запитання {#faq}

### Як написати команду з префіксом у Discord?

Введіть префікс, назву команди, а потім її опції по порядку, без їхніх назв. Наприклад, `?warn @учасник ти знову порушив правило 3 сервера`: усе, що йде після учасника, стає причиною.

### Чим слеш-команда відрізняється від команди з префіксом?

Зі слеш-командою Discord показує кожну опцію в інтерфейсі: нічого запам’ятовувати не треба. Команда з префіксом пишеться у звичайному повідомленні: потрібно знати синтаксис, зате з клавіатури вона швидша.

### Чи всі команди RaidProtect працюють з префіксом?

Ні, лише ті, що в [таблиці вище](#activated). Решта, як-от `/sanctions`, `/modview`, `/snipe` чи `/audit`, використовуються лише як слеш-команди.
