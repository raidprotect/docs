---
title: "Команди с префикс в Discord"
sidebar_label: Команди чрез съобщения
description: "Напиши ?ban или ?mute в канал на Discord: включи командите с префикс на RaidProtect, избери префикса и настрой разрешенията."
keywords: ["удивителен знак", "без наклонена черта", "стари команди", "префикс"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Предпочиташ да напишеш `?ban` в канала, вместо да попълваш slash команда? RaidProtect приема и команди с префикс в Discord, наречени **команди чрез съобщения** в настройките му.

<Anchor id="disabled" />По подразбиране са изключени и работят само slash командите (`/`). Те остават налични и при зададен префикс.

## <BotIcon name="Settings" />Избор на префикс {#config}

1. Изпълни [командата `/settings`](../setup.md#settings).
2. В раздела „**Общи**“ натисни „**Промени**“ до „**Команди чрез съобщения**“.
3. Избери префикс от списъка (`?`, `!`, `>` или `$`) или въведи свой в „**Собствен префикс**“ (най-много три знака, има приоритет пред списъка).
4. Сложи отметка на „**Изтриване при извикване**“, ако искаш RaidProtect да изтрива съобщението с командата веднага щом я прочете.

За да изключиш командите чрез съобщения, избери „**Изключено**“ от същия списък.

<SettingsModal name="prefix" />

:::tip
Избягвай префикс, който вече ползва друг бот на сървъра ти: командите им ще си пречат.
:::

## <BotIcon name="SupportsCommand" />Команди с префикс {#activated}

Таблицата използва префикса `?`: замени го със своя. [Правилата за писане](../commands.mdx#prefix) (ред на опциите, срок, причина) са в списъка с команди.

| Команда | Други имена |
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

## <BotIcon name="Key" />Прилагане на разрешенията на командите {#permissions}

В Discord, **Настройки на сървъра → Интеграции → RaidProtect** ти позволява да разрешиш или забраниш всяка команда по роля, член или канал. Но Discord прилага тези разрешения само за slash командите.

Една опция на RaidProtect ги разпростира върху командите чрез съобщения и върху санкциите от менюто „**Санкционирай**“ (десен бутон върху член):

<SettingsPath to={['Общи', 'Разрешения']} />

Натисни „**Промени**“, после сложи отметка на „**Прилагай разрешенията на интеграциите**“.

<SettingsModal name="permissions" />

Член, на когото е разрешено да използва `/ban`, ще може да банва от менюто „**Санкционирай**“, а член, на когото `/ban` е забранена, вече няма да може да използва `?ban`. Опцията е изключена по подразбиране.

:::warning
Менюто **Интеграции** на Discord е налично само в приложението за компютър и в уеб версията, не и в мобилното.
:::

## Често задавани въпроси {#faq}

### Как да напиша команда с префикс в Discord?

Напиши префикса, името на командата, после опциите ѝ по ред, без имената им. Например `?warn @член пак наруши правило 3 на сървъра`: всичко след члена става причина.

### Каква е разликата между slash команда и команда с префикс?

При slash команда Discord ти предлага всяка опция в интерфейс: не е нужно да помниш нищо. Командата с префикс се пише в обикновено съобщение: трябва да знаеш синтаксиса, но е по-бърза от клавиатурата.

### Работят ли всички команди на RaidProtect с префикс?

Не, само тези от [таблицата по-горе](#activated). Останалите, като `/sanctions`, `/modview`, `/snipe` или `/audit`, се ползват само като slash.
