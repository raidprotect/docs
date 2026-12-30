---
title: "Discord welcome message and auto roles for new members"
heading: "Arrivals: welcome and screen new members"
sidebar_label: Arrivals and welcome
description: "Welcome new members of your Discord server with a message and a card, give them an auto role and filter out brand-new accounts."
keywords: ["welcome message", "join message", "leave message", "goodbye", "autorole", "auto role", "account age", "new accounts", "profile picture"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

A new member arriving on your Discord server should feel expected and get the right role, without anyone on the team having to deal with it. RaidProtect sends them a **welcome message** with a card in their name and gives them their **auto roles**. It also controls the **bots** that get added and keeps out **accounts created for the occasion**, often used in [raids](/learn/discord-raid).

<InBrief>

- <BotIcon name="User" />**What it's for:** welcoming each new member, giving them their roles and refusing accounts that are too new.
- <BotIcon name="Time" />**By default:** no welcome message until you choose a channel.
- <BotIcon name="Settings" />**Where to set it:** <SettingsPath to={['Arrivals']} />, next to the [captcha](./captcha.md) and [Auto RaidMode](./raid-mode.md).

</InBrief>

## <BotIcon name="User" />What happens when a member arrives? {#working}

RaidProtect checks the account first, then welcomes it. A refused account therefore gets neither an auto role nor a welcome message.

1. **It checks the arrival.** [Raid mode](./raid-mode.md#action), the [minimum account age](#minage) and then the [captcha](./captcha.md) apply, if they are on.
2. **It welcomes the member.** Once admitted, the member receives their [auto roles](#autorole) and their [welcome message](#welcome-message).

## <BotIcon name="ChannelText" />Welcome message {#welcome-message}

The welcome message is sent to the channel of your choice when a member is admitted to the server. It contains your text, if you wrote one, and a **welcome card** generated for each member: their avatar, "Welcome to" followed by the server's name, and their member number, bots not counted.

<Settings start="welcome" />

### Enable the welcome message {#welcome-config}

1. Run the [`/settings` command](../setup.md#settings).
2. Open the "**Arrivals**" tab.
3. Click "**Configure**" next to "**Welcome message**".
4. In "**Welcome channel**", choose the text channel where the message will be sent. Choosing a channel enables the message.

The welcome channel cannot be the captcha, jail, HoneyPot or DISCON channel. If the channel is deleted, the setting is cleared.

The switch at the top right of the screen enables or disables the welcome message. A preview of the message is shown below the screen and updates with every change.

The "**Remove the channel**" button, shown under the selector when a channel is chosen, removes it: the message is then no longer posted publicly, and only the welcome card of the [captcha Activity](./captcha.md#activity) stays active.

:::info
To spot bots, RaidProtect needs the **Manage Server** permission. Without it, the welcome message screen warns you, and the card's number and `{server.human_count}` count bots too.
:::

### Text and variables {#welcome-text}

<SettingsPath to={['Arrivals', 'Welcome message', 'Message content', 'Text']} />

Write your message in "**Message 1**" (400 characters at most per message), then confirm. Leave all fields empty to send only the card: the message then goes out without text, and the card and the [buttons](#welcome-buttons) appear alone, without the color bar.

<SettingsModal name="welcomeText" />

**Several messages picked at random:** also fill in "**Message 2**" to vary the welcome. Each newcomer receives one of the filled-in messages, picked at random, and the screen's preview shows the first one. You have 2 messages in the free version, 4 with [Premium](/premium) ("**Message 3 (Premium)**" and "**Message 4 (Premium)**").

Until you have set a text, the message uses the default one, "Welcome `{user.mention}` to **`{server.name}`**! 🎉", in the server's language. You can use these variables:

| Variable | Replaced by |
|---|---|
| `{user.mention}` | The member's mention |
| `{user.name}` | Their username |
| `{user.displayname}` | Their display name |
| `{user.id}` | Their [ID](../guides/id.mdx) |
| `{user.created}` | Their account's creation date, in relative form (for example "3 years ago") |
| `{server.name}` | The server's name |
| `{server.member_count}` | The server's member count |
| `{server.human_count}` | The server's member count, without bots |
| `{server.id}` | The server's ID |

:::tip
`{user.created}` helps your team spot at a glance an account created the same day, for example: "Welcome `{user.mention}`, account created `{user.created}`."
:::

### Appearance {#welcome-look}

<SettingsPath to={['Arrivals', 'Welcome message', 'Message content', 'Appearance']} />

The "**Appearance**" button opens a window with two settings:

<SettingsModal name="welcomeLook" />

| Setting | Choices |
|---|---|
| "**Message format**" | "**Embed**" *(default)*: the classic format, the text and the card in an embed. "**Components V2**": the text, the card and the buttons in a single block, with Discord's new layout. |
| "**Card background**" | "**RaidProtect**" *(default)*: the RaidProtect gradient. "**Plain light**" or "**Plain dark**": a solid background, no gradient. "**Custom color**" (<PremiumTag />): the color of your choice, with the "**Background color (premium)**" color picker. |

Without Premium, a custom color is not saved, but your other choices are.

### Options {#welcome-mention}

<SettingsPath to={['Arrivals', 'Welcome message', 'Options']} />

The "**Options**" row sums up the message's options. Click "**Configure**" to change them in a window:

<SettingsModal name="welcomeOptions" />

- "**Mention member**", checked by default: its mention notifies the newcomer when their welcome message is posted. It only mentions newcomers, never `@everyone` or roles.
- "**Remove the welcome if the member leaves quickly**", unchecked by default: if the member leaves the server within 30 minutes (24 hours with [Premium](/premium)), their welcome message is deleted. Mass departures, for example after a raid, are handled together.

### Buttons {#welcome-buttons}

<SettingsPath to={['Arrivals', 'Welcome message', 'Manage buttons']} />

You can add buttons under the message that lead to a channel of the server, for example "Read the rules". Choose "**Add a button**", give it a name and choose the channel to link.

You can also give it an **emoji**: a standard emoji, or an emoji from this server (`<:name:id>`, `:name:` or its ID). An invalid emoji doesn't prevent saving: the button is created without an emoji.

To edit or delete a button, select it in the same list.

If your server has a Server Guide with actions, "**Manage buttons**" also offers "**Add from the Server Guide**" ("Reuses the actions of your Server Guide"). A "**Server Guide buttons**" window lists the guide's actions: each checked action becomes a button to its channel, with its title and emoji. A button already present for the same channel is replaced. The total stays within the limit below: beyond it, nothing is saved and a message states the maximum.

**Limits:** 2 buttons in the free version, 4 buttons in the [premium](/premium) version. If Premium expires, only the first 2 buttons remain displayed.

### Color <span className="badge-premium">Premium</span> {#welcome-color}

<PremiumCard only compact>

Give the welcome message your own color: the bar on the left and the card take the same shade.

In "**Message content**", click "**Color**", then pick a color from the list or choose your own with "**Custom color**".

If you choose nothing, the message takes the color of your [customized bot](/premium), otherwise the default color.

</PremiumCard>

### Influxes and raids {#welcome-raid}

- **Grouping:** when many members arrive at the same time, arrivals are grouped so as not to flood the channel.
- **Paused during a raid:** as long as RaidProtect's [raid mode](./raid-mode.md) or the [Join Lock](./join-lock.mdx) is active, no welcome message is sent.

## <BotIcon name="Role" />Auto roles {#autorole}

Auto roles are given to each new member as soon as they arrive, or after passing the [captcha](./captcha.md) if it is active. They replace the former captcha auto role, whose setting was carried over automatically.

<SettingsPath to={['Arrivals', 'Auto roles']} />

Select one or more roles. To remove all auto roles, click "**Reset**".

<Settings start="autorole" />

**Limits:** 3 roles in the free version, 10 roles in the [premium](/premium) version.

**Choose roles without permissions:** a role given on arrival should grant no power. RaidProtect refuses:

- roles managed by an integration;
- roles placed above its own or yours;
- roles that grant a moderation permission;
- the captcha's unverified role.

It warns you if a chosen role later gains permissions. When a chosen role carries refused permissions, the error box offers a "**Remove these permissions**" button ("**Fix @role**" if there are several roles) that removes them for you. The conditions are the same as for the [Tag Role](./tag-role.md): **Manage Roles** permission, a role placed higher, and no permission you don't have yourself.

:::warning
If your server uses another bot for its auto role, it may give the role before the captcha. Replace it with RaidProtect's auto roles.
:::

## <BotIcon name="Bots" />Bots joining {#bots}

RaidProtect's **antibot** controls the bots that join your server.

<SettingsPath to={['Arrivals', 'Bots']} />

- **Bot roles:** given to each bot as soon as it arrives, **instead of** the [auto roles](#autorole). With no role chosen, bots receive the auto roles. **Limits:** 1 role in the free version, 15 with [Premium](/premium).
- **Kick unauthorized bots:** any added bot is kicked, unless it was [allowed](#bypass-bot) beforehand. Disabled by default.
- **Bot arrival management:** who can enable or disable the kick, and allow a bot with `/bypass bot`.

| Bot arrival management | Who can do it |
|---|---|
| "**Owner only**" | The server owner. |
| "**Authenticated administrators**" | Members with the Administrator permission and an open [Authentication Manager](./authentication-manager.mdx) session on the server. |
| "**Administrators**" | Members with the Administrator permission, no session needed. |

By default, it is the owner only on servers that already had RaidProtect, and authenticated administrators on new ones. The server owner always can, and only they change this setting.

For bot roles, RaidProtect refuses roles managed by an integration, those placed above its own or yours, and those that grant the **Administrator** permission. A role with a moderation permission is accepted, with a warning: reserve it for trusted bots.

### Allow a bot {#bypass-bot}

<Command name="/bypass bot [bot]" />

This command follows [bot arrival management](#bots): by default, you must be the server owner or an authenticated administrator. Replace `[bot]` with the bot to allow: it can join the server **once**, within the next 10 minutes, without being kicked. Without a bot, the command lists the bots currently allowed. Each authorization is recorded in your logs.

:::info
RaidProtect needs the "**Kick Members**" permission and a role above the bot's to kick it. Otherwise, the log says so and the bot stays.
:::

## <BotIcon name="Calendar" />Minimum account age {#minage}

Raids often use accounts created just beforehand. Require a minimum age for new members' Discord accounts: accounts that are too new are kicked or held back. The filter applies to every arrival, not only during a raid.

<SettingsPath to={['Arrivals', 'Minimum account age']} />

1. In "**Minimum account age**", choose 2 hours, 12 hours, 1 day or 2 days, or a "**Custom value**" (for example `0y 3d 1h`, 10 years maximum).
2. In "**Action**", choose what happens to accounts that are too new.

To disable the filter, click "**Reset**". RaidProtect needs the `KICK_MEMBERS` permission.

<Settings start="minage" />

### Actions {#minage-action}

| Action | Effect on an account that is too new |
|---|---|
| "**Kick**" (default) | It is kicked on every attempt as long as its account is too new. |
| "**Quarantine until the required age**" | It enters without seeing anything of the server (via the [Jail role](./sanctions.mdx#jail)), and leaves its quarantine as soon as it reaches the required age, on the date indicated. |
| "**Hold at the gate**" | It is blocked on a [captcha](./captcha.md) that it can only solve once the age is reached. |

The account receives a private message with the date on which it will have access to the server. Kicks, quarantines and bans are noted in the logs channel.

Two actions require another setting:

- "**Quarantine until the required age**" requires a Jail role, set in the "**Moderation**" > "**Sanctions**" tab. Without it, RaidProtect offers to set it up or to choose "**Ban until the required age**" instead: the account leaves the server and its ban is lifted automatically on the right date.
- "**Hold at the gate**" requires an active [captcha](./captcha.md).

### Allow an account that is too new {#bypass-minage}

<Command name="/bypass minage [user]" />

Replace `[user]` with the member's [ID](../guides/id.mdx): they have 10 minutes to join the server without being blocked by the required age. Without a user, the command shows the list of users currently allowed.

The command also lifts the quarantine of an account that is too new. `/unjail` doesn't lift it: it points to the command to use.

## Frequently asked questions {#faq}

### How do I set a welcome message on Discord?

With RaidProtect, run `/settings`, open the "**Arrivals**" tab and click "**Configure**" next to "**Welcome message**". Choose a channel: the message is enabled, with a default text and a card in the member's name. You can then change the [text](#welcome-text), the [appearance](#welcome-look) and the [buttons](#welcome-buttons).

### How do I give new members a role automatically on Discord?

In `/settings`, open the "**Arrivals**" tab, click "**Configure**" next to "**Auto roles**" and select the roles. Each new member receives them as soon as they arrive, or after passing the [captcha](./captcha.md) if it is on.

### Why isn't the welcome message sent?

Check that the switch is on and that a channel is chosen: if the channel was deleted, the setting is cleared. With a captcha, the message is only sent once the captcha is passed. It is also paused during a raid or a [Join Lock](./join-lock.mdx).

### How do I stop bots from being added to a Discord server?

Turn on "**Kick unauthorized bots**" in the [bot arrival](#bots) settings: any added bot is kicked, unless you allowed it beforehand with `/bypass bot [bot]`.

### Is the welcome message free?

Yes, with the card, 2 randomly picked messages and 2 buttons. [Premium](/premium) raises this to 4 messages and 4 buttons, and adds the message color and a custom color for the card background.

### When is the welcome message sent?

When the member is admitted: as soon as they arrive if the captcha does not apply, otherwise after they pass the captcha. It is not sent during a raid or a Join Lock.

### Can the welcome card be removed?

No, the welcome card is attached to every welcome message. You can however change its background in the [Appearance](#welcome-look): the RaidProtect gradient, a solid light or dark background, or a color of your choice with Premium.

### How many auto roles can be given?

3 roles in the free version and 10 with Premium. Roles that carry a moderation permission are refused.

### Are auto roles given before the captcha?

No. When the captcha applies to the member, their auto roles are given to them after they pass the captcha.

### What minimum age should I choose?

A value of a few hours to 1 day is enough to keep out most accounts created for a raid, without bothering real members. The [`/setup` command](../setup.md) sets 6 hours by default.

### Is an account that is too new banned?

No, not by default: it is kicked on every attempt. You can also put it in quarantine until the required age or hold it behind the captcha. The temporary ban is only a fallback when the Jail role is not configured.
