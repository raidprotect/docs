---
title: "Lock a Discord channel: /lock and /unlock commands"
heading: "Lock a channel or a category"
sidebar_label: Channel lock
description: "Lock a Discord channel or a whole category with /lock: nobody can write in it for the time you choose or until /unlock."
keywords: ["stop people typing", "lock channel", "close a channel", "lockdown", "unlock", "read-only channel"]
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : hidden for now */}

A fight getting out of hand, spam, an announcement to keep visible? With `/lock`, you lock a Discord channel: members can still read it, but can no longer write in it. It reopens with `/unlock`, or on its own after the time you choose.

<InBrief>

- <BotIcon name="Locking" />**What it's for:** stopping members from writing in a channel or category while you calm things down.
- <BotIcon name="Time" />**By default:** the channel stays locked until `/unlock`, unless you give a duration.
- <BotIcon name="SupportsCommand" />**The commands:** `/lock` and `/unlock`

</InBrief>

## <BotIcon name="Locking" />Lock a channel {#lock}

<Command name="/lock [#channel] [duration] [reason] [--silent]" />

RaidProtect removes the `@everyone` role's permission to send messages in the channel and its threads.

- **`[#channel]`**: the channel's mention or [ID](../guides/id.mdx). Without a channel, we lock the one where you run the command.
- **`[duration]`**: the channel [unlocks itself](#lock-duration) after this delay.
- **`[reason]`**: why the channel is locked (*chat cleanup*, *important announcement*...).
- **`--silent`**: nothing is announced in the channel, only you receive the confirmation.

The command accepts text, announcement, voice, forum, media and stage channels and categories, but not threads. A channel can only be locked once every 10 minutes.

:::warning
`/lock` only acts on `@everyone`. If a role that everyone has holds an explicit permission to write in this channel, its members will still be able to talk: remove that permission from it.

For your team's roles, on the other hand, this permission is useful: staff keeps the floor during a `/lock`. The [audit](./audit.md) no longer flags it as redundant.
:::

### Temporary lock {#lock-duration}

Add a `[duration]`, for example `15m`, `1h` or `2d`, and RaidProtect **unlocks the channel automatically**. You don't have to think about it. The duration can't exceed a sanction's maximum duration.

### Lock a category {#lock-category}

Give a category instead of a channel: all its visible channels (threads excluded) are locked at once, and `/unlock` on the category unlocks them together.

A channel already closed to writing (rules, announcements) is left as it is, both when locking and unlocking. When a temporary category lock expires, a single log line names the category and the number of channels unlocked.

## <BotIcon name="Key" />Unlock a channel {#unlock}

<Command name="/unlock [#channel] [reason] [--silent]" />

RaidProtect gives `@everyone` its permissions to send messages back as they were before the lock. You can give a `[reason]` (*discussion reopened*, *announcement over*...). With `--silent`, nothing is announced in the channel.

`/lock` and `/unlock` can also be [used with a prefix](../guides/prefix.md). To edit the channel's permissions, RaidProtect needs "**Manage Channels**" and "**Manage Roles**".

## <BotIcon name="Settings" />Show a padlock in the channel name {#config}

With this option, `/lock` renames the channel to `🔒-channel-name` and `/unlock` removes the padlock. Your members see the channel's state right in the list. It is **disabled by default**.

1. Run the [`/settings` command](../setup.md#settings).
2. Open the "**Utilities**" tab.
3. Click "**Enable**" (or "**Disable**") next to "**Channel lock**".

<Settings start="home:utilities" />

Renaming requires the "**Manage Channels**" permission.

## Frequently asked questions {#faq}

### How do I lock a channel on Discord?

Type `/lock` in the channel to close, or `/lock #channel` from another channel. Members can no longer write in it until you run `/unlock`. You need the "**Manage Messages**" permission.

### How do I lock a Discord channel temporarily?

Add a duration to the command, for example `/lock #general 1h`. RaidProtect unlocks the channel on its own at the end.

### Can I lock a channel other than the one I'm in?

Yes, give the channel as the first argument: `/lock #general 30m Raid in progress`.

### How do I lock several channels at once?

Put them in a category and lock the category with `/lock`: all its visible channels are locked at once. To cut off speech across the whole server during an attack, raise [DISCON](./discon.md) to level 1 instead.

### Why can some members still write in a locked channel?

The lock only removes speaking from the `@everyone` role. A role that has an explicit permission to write in that channel keeps it.

### How do I add a padlock to the name of locked channels?

In `/settings`, Utilities tab, enable "Channel lock". The option is disabled by default.
