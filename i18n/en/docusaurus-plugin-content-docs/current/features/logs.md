---
title: "Discord logs: track everything happening on your server"
heading: "Logs: know who did what on your server"
sidebar_label: Server logs
description: "Find out who deleted a message, created a channel or changed a role on your Discord server: RaidProtect's logs record each action and who did it."
keywords: ["message history", "deleted message", "edited message", "audit log", "who deleted", "monitor", "voice channel logs"]
---

import LogsMockup from '@site/src/components/DiscordMessage/mockups/logs';

A message vanished, a channel was renamed, a member lost their role: who did that? RaidProtect's **server logs** keep a trace of what happens on your Discord server: who created a channel, changed a role, deleted a message or disconnected a member from a voice channel. Each log starts with its author ("@mod created the channel #general.") and shows the before and after of a change.

<LogsMockup count={2} />

<InBrief>

- <BotIcon name="Logs" />**What it's for:** knowing who did what, and when, on your server.
- <BotIcon name="ChannelText" />**How it's organized:** logs are sorted into 5 families, and you choose a channel for each.
- <BotIcon name="Settings" />**Where to set it:** <SettingsPath to={['Moderation', 'Server logs']} />

</InBrief>

## <BotIcon name="Settings" />Set up logs {#config}

1. Run the [`/settings` command](../setup.md#settings).
2. Open the "**Moderation**" tab.
3. Click "**Configure**" next to "**Server logs**".
4. Choose a channel for each family. The [log format](#format) is set at the top of the same screen.

Each family groups several log types. Open a family to set them one by one, with two lists:

- **Sent types**: uncheck a type to stop sending it anywhere.
- **Types in another channel**: give a type its own channel. A type without its own channel follows its family's channel.

You can use **3 different log channels**, or **15** with <PremiumTag />. Without Premium, only the first 3 channels receive logs: the others are paused and their settings are kept.

RaidProtect's own logs ("**General**", "**Moderation**" and "**Captcha**" channels) are set separately, in <SettingsPath to={['Utilities', 'RaidProtect logs']} />. They are explained with the [moderation logs](./moderation.mdx#logs).

## <BotIcon name="Filter" />Log families {#families}

| Family | What is recorded |
| --- | --- |
| **Technical (server, channels and roles)** | **Server:** its changes.<br />**Channels:** categories, channels, voice channels and threads created, edited or deleted, permissions included. Threads joined, left or from which a member is removed. New channel order, with the channels moved (15 at most).<br />**Roles and webhooks:** their changes, and the new role order.<br />**Bots and integrations:** bots added or removed with their role, integrations.<br />**Discord's AutoMod:** its rules, with the words and phrases added or removed.<br />**Scheduled events:** their changes, and interested members <PremiumTag />. |
| **Members** | Arrivals (with the account age) and departures (with the join date and roles), invites created or deleted, rules accepted, roles added or removed, nicknames, avatars, inactive members pruned and boosts. |
| **Messages** | Deleted messages, with who deleted them, edited messages, bulk deletions, pinned or unpinned messages. |
| **Voice** <PremiumTag /> | Arrivals, departures with the session duration, channel changes, microphone, sound, camera and screen sharing. Staff actions (mute, deafen, move, disconnect) are separate, with their author. Stages started, edited or ended, and members who become speakers or raise their hand. |
| **Emojis and reactions** | Emojis, stickers and soundboard sounds created, edited or deleted. The emoji's image is shown next to the log when it is created or edited. Reactions added or removed <PremiumTag /> are unchecked by default. |

### What a log shows {#content}

An edited message shows the before and after. For a long message, only the changed lines are displayed.

Members mentioned in a log are shown by name, even if they can't see the logs channel or have just left the server. They are never notified. Invites are shown as code, not as a clickable link.

When the author of an action gave a **reason** (visible in Discord's audit log), it appears in the log.

### Messages deleted by RaidProtect {#raidprotect-deletions}

Messages deleted by RaidProtect itself (anti-spam, HoneyPot, anti-scam, `/clear`) stay in the logs of the module concerned, with no duplicate. When RaidProtect deletes a message without a sanction, during the [HoneyPot's delay before sanction](./honeypot.md#grace) for example, the deleted message's log ends with the cause: `Honeypot (grace delay before the sanction)`.

## <BotIcon name="Custom" />Log format {#format}

Choose the format in "**Log format**", at the top of the server logs screen.

| Format | Display |
| --- | --- |
| **Default** | The time, the icon, the mentions with their name, then the details. |
| **Boxed** | A colored box per log, with its title and the details. |
| **Compact** <PremiumTag /> | One line per log: the time, the icon and the mentions. |

<LogsMockup format="default" count={1} />

<LogsMockup format="compact" />

A server that loses Premium goes back to the Default format. Its choice is kept for when it returns.

## <BotIcon name="Search" />Log buttons {#buttons}

Depending on the log type, buttons appear below it:

| Button | What it does |
| --- | --- |
| "**View channel**", "**View message**", "**View event**", "**View emoji**" | A link to the item concerned. |
| "**Role**" | Opens the role's [`/roleinfo`](./utilities.mdx#roleinfo) card. |
| "**Channel**" | Opens the [`/channel info`](./utilities.mdx#channel-info) card of the channel or thread. |
| "**Emoji**" | Opens the emoji's [`/emojis info`](./utilities.mdx#emojis-info) card. |
| "**Member info**" | Opens the member's moderation card ([`/modview`](./moderation.mdx)) in a window. You need access to the `/modview` command. |

The "**Member info**" window reuses the card's texts. To get the whole card in the chat, with its buttons, tick "**Send me the full sheet, with its actions**" at the bottom of the window.

## <BotIcon name="Time" />Messages in memory {#cache}

To recover the content of a deleted message, RaidProtect keeps recent messages in memory: **30 minutes** in the free version, **24 hours** with [Premium](/premium). To do so, turn on [message caching](./utilities.mdx#message-cache) in the "**Utilities**" tab. It already is if [anti-spam](./anti-spam.mdx) or [reports](./reports.md) are on. Beyond that, the log says the content wasn't kept. The same duration applies to [`/snipe`](./moderation.mdx#snipe), the snipe part of `/modview` and the "**Messages on the server**" box of [reports](./reports.md).

With <PremiumTag />, the attachments of deleted messages are also copied into the log: 10 MB per file, 100 MB per server. The oldest are replaced first.

## Frequently asked questions {#faq}

### How do I know who deleted a message on Discord?

In the [server logs](#config), choose a channel for the "**Messages**" family. Each deleted message is recorded there, with the person who deleted it. Its content is shown if [message caching](#cache) is on and the message is less than 30 minutes old, or less than 24 hours old with [Premium](/premium).

### How do I turn on logs on a Discord server?

Run `/settings`, open the "**Moderation**" tab, then click "**Configure**" next to "**Server logs**". Then choose a channel for each log family.

### Why doesn't the content of a deleted message appear in the logs?

Either [message caching](#cache) was off, or the message was too old: RaidProtect keeps them 30 minutes, or 24 hours with [Premium](/premium). The log then says its content wasn't kept.

### How do I know who disconnected a member from a voice channel?

The "**Voice**" family, reserved for [Premium](/premium), records staff actions with their author: muting, deafening, moving or disconnecting a member.

### Are RaidProtect's Discord logs free?

Yes, with 3 different log channels and 30 minutes of messages in memory. [Premium](/premium) raises this to 15 channels and 24 hours, and adds voice logs, reactions, the Compact format and the copy of deleted attachments.
