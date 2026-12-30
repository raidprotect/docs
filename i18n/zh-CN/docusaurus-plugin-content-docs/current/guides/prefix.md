---
title: "Discord 前缀命令：用 ?ban 等命令管理服务器"
sidebar_label: 消息命令
description: "在 Discord 频道输入 ?ban 或 ?mute：开启 RaidProtect 前缀命令，选择前缀并设置权限。"
keywords: ["感叹号", "不用斜杠", "旧指令", "前缀"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

比起填写斜杠命令，您更习惯在频道里直接输入 `?ban`？RaidProtect 也支持 Discord 前缀命令，在设置中称为**消息命令**。

<Anchor id="disabled" />默认情况下它们处于关闭状态，只有斜杠命令（`/`）可用。即使设置了前缀，斜杠命令也依然可用。

## <BotIcon name="Settings" />选择前缀 {#config}

1. 使用 [`/settings` 命令](../setup.md#settings)。
2. 在“**常规**”选项卡中，点击“**消息命令**”旁边的“**编辑**”。
3. 从列表中选择一个前缀（`?`、`!`、`>` 或 `$`），或者在“**自定义前缀**”中输入您自己的前缀（最多三个字符，优先于列表中的选择）。
4. 如果希望 RaidProtect 在读取到包含命令的消息后立即将其删除，请勾选“**删除命令消息**”。

要关闭消息命令，请在同一个列表中选择“**已停用**”。

<SettingsModal name="prefix" />

:::tip
请避免使用服务器中其他机器人已在用的前缀，否则它们的命令会互相冲突。
:::

## <BotIcon name="SupportsCommand" />支持前缀的命令 {#activated}

表格使用前缀 `?`，请替换为您自己的前缀。[书写规则](../commands.mdx#prefix)（参数顺序、时长、原因）见命令列表。

| 命令 | 其他名称 |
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

## <BotIcon name="Key" />应用命令权限 {#permissions}

在 Discord 中，**服务器设置 → 整合 → RaidProtect** 可以按角色、成员或频道允许或禁止每个命令。但 Discord 只会把这些权限应用于斜杠命令。

RaidProtect 提供了一个选项，可把它们扩展到消息命令，以及“**处罚用户**”菜单（右键点击成员）中的处罚：

<SettingsPath to={['常规', '权限']} />

点击“**编辑**”，然后勾选“**应用整合中的权限设置**”。

<SettingsModal name="permissions" />

这样，被允许使用 `/ban` 的成员就可以通过“**处罚用户**”菜单执行封禁，而被禁止使用 `/ban` 的成员也将无法再使用 `?ban`。此选项默认关闭。

:::warning
Discord 的**整合**菜单仅在电脑端和网页端应用中提供，手机端没有。
:::

## 常见问题 {#faq}

### 如何在 Discord 中输入前缀命令？

依次输入前缀、命令名称，然后按顺序输入各个参数（不需要写参数名）。例如 `?warn @成员 你又违反了服务器规则 3`：成员之后的所有内容都会成为原因。

### 斜杠命令和前缀命令有什么区别？

使用斜杠命令时，Discord 会在界面中提示每个参数，您不需要记任何东西。前缀命令则写在普通消息里：需要记住语法，但用键盘输入更快。

### RaidProtect 的所有命令都支持前缀吗？

不是，只有[上表](#activated)中的命令支持。其他命令，例如 `/sanctions`、`/modview`、`/snipe` 或 `/audit`，只能用斜杠方式。
