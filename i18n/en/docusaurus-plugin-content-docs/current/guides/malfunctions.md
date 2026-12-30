---
title: "RaidProtect is not working: what should I do?"
sidebar_label: Troubleshooting
description: "Command error, anti-spam not reacting, captcha bypassed: solutions to the most common RaidProtect problems on Discord."
keywords: ["not responding", "not working", "stopped working", "bug", "offline", "problem", "missing permissions"]
---

RaidProtect shows an error, does not sanction a spammer or lets members in without a captcha? This page gathers the most common problems on a Discord server, and how to solve them.

First check two things, useful in most of the cases below:
- RaidProtect has the **Administrator** permission;
- its role is placed at the level of the administrators' role. The [**"Hierarchy"**](../setup.md#hierarchy) screen of `/settings` lists the roles placed above it.

If your problem is not on this page, or if the solution is not enough, [contact our support](https://raidprotect.bot/discord).

## The bot displays an error when I run a command {#commands}

The error message often says what is wrong, but it can also be more general. Try in this order:

1. **Follow what it says.** If the bot asks you to do something, do it.
2. **Check the command's parameters.** Look at the [list of commands](../commands.mdx) to see how to write it. The square brackets (`[]`) are not to be typed.
3. **Check the bot's permissions**: the **Administrator** permission, and a role at the level of the administrators' role.
4. **Try the command again.** The problem may be temporary.

The error persists? [Contact our support](https://raidprotect.bot/discord).

## The bot's logs channel was not created automatically {#logs}

RaidProtect tells you about its actions in a logs channel. It creates it when it joins your server for the first time. If the channel does not exist:

1. **Give the bot the Administrator permission.** Open your server's role settings and grant it to the RaidProtect role.
2. **Run the installation again** with the [`/setup` command](../setup.md#install): the logs channel is created with it.
3. **Choose a channel yourself** if nothing works: <SettingsPath to={['Utilities', 'RaidProtect logs']} />, "**Configure**" button.

On this screen, you choose a general channel and, if you wish, a channel for moderation and another for the captcha. Left empty, those two use the general channel.

## A user spammed, but the bot did not sanction them {#anti-spam}

Start with a simulation. In the "**Messages**" screen of the [anti-spam](../features/anti-spam.mdx), click "**Simulate**". For a given member, channel and spam type, RaidProtect tells you whether the anti-spam would trigger, and if not why (module off, channel or role ignored, member above the bot...). The [`/feedback` command](../features/utilities.mdx#feedback) also offers this diagnosis when you report an anti-spam bug.

Here are the possible causes:

- **The bot asks to stop the spam, but does not sanction.** It is probably missing a permission: it must be Administrator, with a role at the level of the administrators' role. The [**"Hierarchy"**](../setup.md#hierarchy) screen of `/settings` lists the roles placed above it.
- **The channel is ignored.** Check the ignored channels in the anti-spam setup. A channel whose name contains "spam" is also ignored, as long as the "**Ignore 'spam' channels**" switch is [on](../features/anti-spam.mdx#ignore).
- **The spammer is part of the staff.** Members who have Administrator, Manage Server or Manage Messages are ignored as long as you have not ignored any role or member yourself. If you test the anti-spam on your own server, it may therefore not detect you.
- **The spam is too short.** The anti-spam reacts to a volume of messages, not to a single message.
- **The sanction is disabled.** Check the one for the [trigger](../features/anti-spam.mdx#triggers) concerned.

If a spam is still not detected, [contact us on our support server](https://raidprotect.bot/discord) with a **screenshot of the problem**.

## Users have access to the server without passing the captcha {#captcha}

The cause is most often in **your server's setup**:

- **Is the captcha enabled?** It is an optional feature. Enable it in <SettingsPath to={['Arrivals', 'Captcha']} />, following the [captcha page](../features/captcha.md#config).
- **What is its trigger?** On "**Automatic**", the captcha only applies during a raid or a high [DISCON](../features/discon.md) level: the rest of the time, newcomers enter directly. Choose "**Always**" so that every newcomer takes the captcha.
- **Does another bot give a role on arrival?** That role may open your channels before the captcha. Replace it with [RaidProtect's automatic roles](../features/onboarding.md#autorole), given once the captcha is passed.
- **Does a role or channel bypass it?** The captcha screen flags the channels still visible to the verification role and the roles that give access to the server without passing it, with a button to fix it.

The verification channel does not show up for new members? Follow the [Discord Onboarding and captcha](./onboarding.md) guide.

## The /snipe command finds no message {#snipe}

The [`/snipe` command](../features/moderation.mdx#snipe) reads the messages RaidProtect keeps in memory, for 30 minutes (24 hours with [Premium](/premium)). Without an active anti-spam or reports, nothing is kept by default.

Enable "**Message caching**" in <SettingsPath to={['Utilities', 'Message caching']} />. Only messages deleted after it is enabled can be found.

## Users can still talk when I lock a channel {#lock}

The [`/lock` command](../features/channel-lock.md#lock) **only acts on the `@everyone` role**. If another role has the explicit permission to write in this channel, its members can still talk.

In the channel's permissions, set "**Send Messages**" back to the slash (/) for this role, instead of the green check:

![Channel lock configuration screenshot](../assets/lock-channel-messages-raidprotect.png)
