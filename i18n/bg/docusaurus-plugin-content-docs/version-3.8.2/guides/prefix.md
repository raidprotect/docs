---
title: Команди чрез съобщения
description: "Включи командите чрез съобщения на RaidProtect в допълнение към slash командите, избери префикса им и им приложи разрешенията на Discord."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

## Префиксът е изключен (по подразбиране) {#disabled}

По подразбиране RaidProtect използва само slash команди (`/`). Така употребата е интуитивна и съобразена със стандартите на Discord.

## Команди чрез съобщения (по избор) {#activated}

Ако предпочиташ да пишеш някои команди в съобщение, избери префикс, например `?`. Тогава тези команди стават използваеми с него:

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

## 💬 Избор на префикс {#config}

1. Изпълни [командата `/settings`](../setup.md#settings).
2. В раздела „**Общи**“ натисни „**Промени**“ до „**Команди чрез съобщения**“.
3. Избери префикс от списъка (`?`, `!`, `>` или `$`) или въведи свой в „**Собствен префикс**“ (най-много три знака, с приоритет пред списъка). Избери „**Изключен**“, за да изключиш командите чрез съобщения.
4. Сложи отметка на „**Изтриване при извикване**“, ако искаш RaidProtect да изтрива съобщението с командата веднага щом я прочете.

<SettingsModal name="prefix" />

:::note
Slash командите (`/`) остават налични и при зададен префикс.
Избягвай префикси, които вече използват други ботове, за да не се получават конфликти между команди.
:::

## 🔒 Прилагане на разрешенията на командите {#permissions}

Разрешенията на командите на RaidProtect се настройват в Discord: **Настройки на сървъра → Интеграции → RaidProtect**. Там можеш да разрешиш или забраниш всяка команда по роля, член или канал. Discord ги прилага само за slash командите.

За да важат и за командите чрез съобщения, и за санкциите, предлагани от менюто „**Санкционирай**“ (щракване с десния бутон върху член):

1. Изпълни [командата `/settings`](../setup.md#settings).
2. В раздела „**Общи**“ натисни „**Промени**“ до „**Разрешения**“.
3. Сложи отметка на „**Прилагай разрешенията на интеграциите**“.

<SettingsModal name="permissions" />

Член, на когото е разрешено да използва `/ban`, ще може да банва от менюто „**Санкционирай**“, а член, на когото `/ban` е забранена, вече няма да може да използва `?ban`. Опцията е изключена по подразбиране.

:::warning
Менюто **Интеграции** на Discord е налично само в приложението за компютър и в уеб версията, не и в мобилното.
:::
