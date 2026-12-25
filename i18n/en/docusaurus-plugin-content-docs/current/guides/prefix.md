---
title: "Prefix commands on Discord"
sidebar_label: Message commands
description: "Type ?ban or ?mute in a Discord channel: enable RaidProtect's prefix commands, choose the prefix and set the permissions."
keywords: ["exclamation mark", "without slash", "old commands", "prefix", "text commands"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Would you rather type `?ban` in a channel than fill in a slash command? RaidProtect also accepts prefix commands on Discord, called **message commands** in its settings.

<Anchor id="disabled" />By default, they are off and only slash commands (`/`) work. Those stay available even with a prefix.

## <BotIcon name="Settings" />Choose the prefix {#config}

1. Run the [`/settings` command](../setup.md#settings).
2. In the "**General**" tab, click "**Edit**" next to "**Message commands**".
3. Choose a prefix from the list (`?`, `!`, `>` or `$`), or enter your own in "**Custom prefix**" (three characters at most, takes priority over the list).
4. Check "**Delinvoke**" if you want RaidProtect to delete the message containing the command as soon as it has read it.

To turn off message commands, choose "**Disabled**" in the same list.

<SettingsModal name="prefix" />

:::tip
Avoid a prefix already used by another bot on your server: their commands would conflict.
:::

## <BotIcon name="SupportsCommand" />Commands available with a prefix {#activated}

The table uses the `?` prefix: replace it with yours. The [writing rules](../commands.mdx#prefix) (order of options, duration, reason) are in the list of commands.

| Command | Other names |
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

## <BotIcon name="Key" />Apply command permissions {#permissions}

In Discord, **Server Settings → Integrations → RaidProtect** lets you allow or forbid each command by role, member or channel. But Discord only applies these permissions to slash commands.

A RaidProtect option extends them to message commands and to the sanctions of the "**Sanction User**" menu (right-click on a member):

<SettingsPath to={['General', 'Permissions']} />

Click "**Edit**", then check "**Apply integration permissions**".

<SettingsModal name="permissions" />

A member allowed to use `/ban` will then be able to ban from the "**Sanction User**" menu, and a member who is forbidden `/ban` will no longer be able to use `?ban`. The option is off by default.

:::warning
Discord's **Integrations** menu is only available on the PC and Web app, not on mobile.
:::

## Frequently asked questions {#faq}

### How do I write a command with a prefix on Discord?

Type the prefix, the command name, then its options in order, without their name. For example, `?warn @member you broke rule 3 of the server again`: everything after the member becomes the reason.

### What is the difference between a slash command and a prefix command?

With a slash command, Discord offers you each option in an interface: you have nothing to memorize. A prefix command is written in a regular message: you need to know the syntax, but it is faster on a keyboard.

### Do all of RaidProtect's commands work with a prefix?

No, only those in the [table above](#activated). The others, like `/sanctions`, `/modview`, `/snipe` or `/audit`, can only be used as slash commands.
