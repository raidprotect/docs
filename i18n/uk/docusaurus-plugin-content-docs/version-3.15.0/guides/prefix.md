---
title: Команди повідомленнями
description: "Увімкніть команди повідомленнями RaidProtect на додачу до слеш-команд, оберіть їхній префікс і застосуйте до них дозволи Discord."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

## Префікс вимкнено (за замовчуванням) {#disabled}

За замовчуванням RaidProtect використовує лише слеш-команди (`/`). Це гарантує інтуїтивне використання, узгоджене зі стандартами Discord.

## Команди повідомленнями (необов’язково) {#activated}

Якщо вам зручніше вводити деякі команди в повідомленні, оберіть префікс, наприклад `?`. Тоді з ним можна користуватися такими командами:

- [`?raidmode`](../features/raid-mode.md) і [`?joinlock`](../features/join-lock.mdx)
- [`?ban`](../features/moderation.mdx#ban), [`?tempban`](../features/moderation.mdx#tempban), [`?softban`](../features/moderation.mdx#softban) і [`?unban`](../features/moderation.mdx#unban)
- [`?kick`](../features/moderation.mdx#kick)
- [`?mute` | `?timeout` | `?tempmute`](../features/moderation.mdx#timeout) і [`?unmute` | `?untimeout` | `?untempmute`](../features/moderation.mdx#untimeout)
- [`?jail`](../features/moderation.mdx#jail), [`?tempjail`](../features/moderation.mdx#tempjail) і [`?unjail`](../features/moderation.mdx#unjail)
- [`?warn`](../features/moderation.mdx#warn)
- [`?slowmode` | `?slow`](../features/moderation.mdx#slowmode)
- [`?lock`](../features/channel-lock.md#lock) і [`?unlock`](../features/channel-lock.md#unlock)
- [`?clear` | `?clean`](../features/moderation.mdx#clear)
- [`?nick` | `?nickname` | `?rename` | `?setnick`](../features/moderation.mdx#nick)
- [`?userinfo` | `?ui`](../features/utilities.mdx#userinfo), [`?serverinfo` | `?ginfo`](../features/utilities.mdx#serverinfo) і [`?inviteinfo` | `?ii`](../features/utilities.mdx#inviteinfo)

## 💬 Вибір префікса {#config}

1. Виконайте [команду `/settings`](../setup.md#settings).
2. На вкладці «**Загальне**» натисніть «**Змінити**» біля «**Команди повідомленнями**».
3. Оберіть префікс зі списку (`?`, `!`, `>` або `$`) або введіть власний у полі «**Власний префікс**» (не більше трьох символів, має пріоритет над списком). Оберіть «**Вимкнено**», щоб вимкнути команди повідомленнями.
4. Поставте позначку «**Видалення при виклику**», якщо хочете, щоб RaidProtect видаляв повідомлення з командою, щойно її прочитає.

<SettingsModal name="prefix" />

:::note
Слеш-команди (`/`) залишаються доступними навіть із префіксом.
Уникайте префіксів, які вже використовують інші боти, щоб не було конфліктів команд.
:::

## 🔒 Застосування дозволів команд {#permissions}

Дозволи команд RaidProtect налаштовуються в Discord: **Налаштування сервера → Інтеграції → RaidProtect**. Там можна дозволити або заборонити кожну команду для ролі, учасника чи каналу. Discord застосовує їх лише до слеш-команд.

Щоб вони діяли також для команд повідомленнями та для санкцій, які пропонує меню «**Sanction User**» (клацання правою кнопкою миші на учаснику):

1. Виконайте [команду `/settings`](../setup.md#settings).
2. На вкладці «**Загальне**» натисніть «**Змінити**» біля «**Дозволи**».
3. Поставте позначку «**Застосовувати дозволи інтеграцій**».

<SettingsModal name="permissions" />

Учасник, якому дозволено `/ban`, зможе тоді банити з меню «**Sanction User**», а учасник, якому `/ban` заборонено, більше не зможе користуватися `?ban`. За замовчуванням цей параметр вимкнено.

:::warning
Меню **Інтеграції** в Discord доступне лише в застосунку для ПК і в веб-версії, але не на мобільному.
:::
