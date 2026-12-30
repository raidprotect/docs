---
title: "Automatic Discord slowmode: slow down a busy channel"
heading: "Preventive slowmode: slow down a runaway channel"
sidebar_label: Preventive slowmode
description: "Preventive slowmode sets your Discord channels' slowmode for you: it goes up when messages come too fast and back down when things calm."
keywords: ["slow mode", "slow down chat", "too many messages", "chat too fast", "cooldown"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

An announcement, a livestream, a rush of new members or the start of a [raid](/learn/discord-raid), and the channel scrolls too fast to read. RaidProtect's **preventive slowmode** then automatically adjusts the [slowmode](./moderation.mdx#slowmode) of your Discord channels: it goes up when a channel runs away and back down when it calms. Your moderators no longer have to set it by hand.

<PremiumCard only />

<InBrief>

- <BotIcon name="Time" />**What it's for:** keeping a channel readable when many messages arrive, without sanctioning anyone.
- <BotIcon name="Filter" />**By default:** 30 messages per minute, with a slowmode between 0 seconds and 2 minutes.
- <BotIcon name="Settings" />**Where to set it:** <SettingsPath to={['Protection', 'Preventive slowmode']} />

</InBrief>

## <BotIcon name="Time" />How does preventive slowmode work? {#working}

A fixed slowmode bothers everyone when the channel is calm, and may not be enough when it runs away. RaidProtect therefore adapts it to the number of messages actually sent.

1. **You set a rate.** For each regulated channel, you choose how many messages per minute it can receive (30 by default).
2. **Slowmode goes up.** As soon as the channel exceeds this rate, we immediately increase the delay between two messages from the same member.
3. **It comes back down.** When the channel calms, the slowmode gradually returns to the minimum.

The slowmode always stays between the **minimum slowmode** and the **maximum slowmode** you set for the channel. In Discord's audit log, each change carries the reason "Automatic slowmode".

## <BotIcon name="Settings" />Set up preventive slowmode {#config}

### Add a regulated channel {#add}

1. Run the [`/settings` command](../setup.md#settings).
2. Open the "**Protection**" tab.
3. Click "**Configure**" next to "**Preventive slowmode**".
4. Click "**Add**" next to a free slot.
5. Choose the channel: text, announcement, voice or stage.

<Settings start="slowmode" />

You can regulate **6 channels** per server. For a voice channel, the slowmode applies to its built-in text channel.

:::warning Required permission
RaidProtect must have the `Manage Channels` permission in each regulated channel.
:::

### Adjust a channel {#channel}

<SettingsPath to={['Protection', 'Preventive slowmode']} />

Click "**Edit**" next to the channel, then choose the "**Message rate**", the "**Minimum slowmode**" and the "**Maximum slowmode**".

<Settings start="slowmodeChannel" />

| Setting | Proposed values | Default |
|---|---|---|
| **Message rate** | from 5 to 120 messages per minute | 30 messages / min |
| **Minimum slowmode** | from 0 to 10 seconds | 0 seconds (no minimum) |
| **Maximum slowmode** | from 5 seconds to 10 minutes | 2 minutes |

For a value that is not in the list, click "**Customize**" and enter your own values (for example `40` messages per minute, a minimum of `0s`, a maximum of `2m 30s`). The slowmode cannot exceed 6 hours, Discord's limit.

<SettingsModal name="slowmodeCustom" />

From a channel's screen, you can also:

- **turn regulation off or back on** with the switch at the top right. Turning it off sets the channel's slowmode back to 0;
- **copy these settings** to all your regulated channels with "**Apply to all regulated channels**";
- **free the slot** with "**Delete**".

## <BotIcon name="ChannelText" />Set the slowmode by hand with /slowmode {#manual}

If a moderator uses the [`/slowmode` command](./moderation.mdx#slowmode) on a regulated channel, their value is applied and **automatic regulation is turned off** for that channel. A message says so. To restart it, turn it back on from the channel's screen in `/settings`.

## Frequently asked questions {#faq}

### How do I set an automatic slowmode on Discord?

With a [Premium](/premium) server, open `/settings`, the "**Protection**" tab, then "**Preventive slowmode**", and [add a channel](#add). RaidProtect then adjusts the slowmode according to the number of messages per minute.

### Is preventive slowmode free?

No, it is reserved for [Premium](/premium) servers. The [`/slowmode` command](./moderation.mdx#slowmode), which sets a channel's slowmode by hand, is not affected.

### What is the maximum slowmode duration on Discord?

6 hours between two messages: that is Discord's limit. With preventive slowmode, you choose each channel's maximum, 2 minutes by default.

### What is the difference between preventive slowmode and anti-spam?

[Anti-spam](./anti-spam.mdx) sanctions members who spam. Preventive slowmode sanctions no one: it slows down a whole channel when the overall rate becomes too high, to keep a discussion readable.

### How many channels can I regulate?

Up to 6 channels per server, each with its own message rate, minimum and maximum.

### What happens if I set the slowmode by hand?

The `/slowmode` command applies your value and turns off automatic regulation for that channel. You can turn it back on in `/settings`, "**Protection**" tab, "**Preventive slowmode**".
