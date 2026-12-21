---
title: Server logs
description: "RaidProtect logs track everything that happens on your Discord server: channels, roles, members, messages, voice, emojis and reactions, with the author of each action."
---

**Server logs** keep track of what happens on your server: who created a channel, changed a role, deleted a message or disconnected a member from a voice channel. Each log starts with its author ("@mod created the channel #general.") and shows the before and after of a change.

## ⚙️ Configure the logs {#config}

1. Run the [`/settings` command](../setup.md#settings).
2. Open the "**Moderation**" tab.
3. Click "**Configure**" next to "**Server logs**".
4. Choose a channel for each family. The [log format](#format) is set at the top of the same screen.

Open a family to set its types, with two lists:

- **Sent types**: uncheck a type to stop sending it anywhere.
- **Types in another channel**: give a type its own channel. A type without its own channel follows its family's channel.

**Limits:** 3 different logs channels in the free version, 15 with [Premium](/en/premium). Without Premium, only the first 3 channels receive logs: the others are paused and their settings are kept.

RaidProtect's own logs ("**General**", "**Moderation**" and "**Captcha**" channels) are set separately, in the "**Utilities**" tab > "**RaidProtect logs**": see the [moderation logs](./moderation.mdx#logs).

## 📚 Log families {#families}

| Family | What is recorded |
| --- | --- |
| **Technical (server, channels and roles)** | Server changes. Categories, channels, voice channels and threads created, edited, deleted, joined, left or from which a member is removed, permissions included, and the new channel order (with the channels moved, 15 at most). Roles (and their new order) and webhooks. Bots added or removed with their role, integrations, Discord AutoMod rules (with the words and phrases added or removed) and scheduled events. Members interested in an event are reserved for [Premium](/en/premium). |
| **Members** | Arrivals (with the account age) and departures (with the join date and roles), invites created or deleted, rules accepted, roles added or removed, nicknames, avatars, inactive members pruned and boosts. |
| **Messages** | Deleted messages, with who deleted them, edited messages, bulk deletions, pinned or unpinned messages. |
| **Voice** <span className="badge-premium">Premium</span> | Arrivals, departures with the session duration, channel changes, microphone, sound, camera and screen sharing. Staff actions (mute, deafen, move, disconnect) are separate, with their author. Stages started, edited or ended, and members who become speakers or raise their hand. |
| **Emojis and reactions** | Emojis, stickers and soundboard sounds created, edited or deleted. The emoji's image is shown next to the log when it is created or edited. Reactions added or removed are reserved for [Premium](/en/premium) and unchecked by default. |

An edited message shows the before and after. For a long message, only the changed lines are displayed.

Members mentioned in a log are shown by name, even if they can't see the logs channel or have just left the server. They are never notified. Invites are shown as code, not as a clickable link.

When the author of an action gave a **reason** (visible in Discord's audit log), it appears in the log. Role-related logs have a "**Role**" button that opens its [`/roleinfo`](./utilities.mdx#roleinfo) card, those related to a channel or a thread have a "**Channel**" button to [`/channel info`](./utilities.mdx#channel-info), and those related to an emoji have an "**Emoji**" button to [`/emojis info`](./utilities.mdx#emojis-info).

Messages deleted by RaidProtect itself (anti-spam, HoneyPot, anti-scam, `/clear`) stay in the logs of the module concerned, without duplicates. When RaidProtect deletes a message without a sanction, during the [HoneyPot's delay before sanction](./honeypot.md#grace) for example, the deleted message log ends with the cause: `Honeypot (grace delay before the sanction)`.

## 🎨 Log format {#format}

Choose the format in "**Log format**", at the top of the server logs screen.

| Format | Display |
| --- | --- |
| **Default** | The time, the icon, the mentions with their name, then the details. |
| **Boxed** | A colored box per log, with its title and the details. |
| **Compact** <span className="badge-premium">Premium</span> | One line per log: the time, the icon and the mentions. |

A server that loses Premium goes back to the Default format. Its choice is kept for when it returns.

## 🔘 Log buttons {#buttons}

Depending on the log type, buttons are attached: "**View channel**", "**View message**", "**View event**", "**View emoji**" (links), and "**Member info**". "**Member info**" opens the member's moderation sheet ([`/modview`](./moderation.mdx)) in a window that reuses its texts; the "**Send me the full sheet, with its actions**" checkbox, at the bottom of the window, sends the whole sheet back in the chat, with its buttons. You need access to the `/modview` command.

## 💾 Messages in memory {#cache}

To recover the content of a deleted message, RaidProtect keeps recent messages in memory: **30 minutes** in the free version, **24 hours** with [Premium](/en/premium). Beyond that, the log indicates that the content was not kept. The same window applies to [`/snipe`](./moderation.mdx#snipe), the snipe part of `/modview` and the "**Messages on the server**" checkbox of [reports](./reports.md).

With Premium, attachments of deleted messages are also copied into the log (10 MB per file, 100 MB per server, the oldest are replaced first).
