---
title: "Discord anti-raid bot: protect your server"
heading: "Anti-raid: block mass arrivals"
sidebar_label: Anti-raid
description: "RaidProtect's anti-raid detects waves of accounts joining your Discord server and blocks them automatically. Settings, commands and FAQ."
keywords: ["raid", "attack", "mass joins", "bot raid", "server under attack", "raid protection", "anti-raid"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

A [Discord raid](/learn/discord-raid) is a wave of accounts joining your server within seconds to spam it or harass your members. RaidProtect's **anti-raid** spots this wave and stops it on its own, even when no moderator is online. You choose what the bot does with newcomers: block invites, kick them or send them to the [captcha](./captcha.md).

<RaidModeMockup />

<InBrief>

- <BotIcon name="AntiraidWhite" />**What it's for:** stopping a mass arrival of accounts, then reopening the server once the wave has passed.
- <BotIcon name="Time" />**By default:** it triggers at 10 joins in 10 seconds and lasts 5 minutes.
- <BotIcon name="Settings" />**Where to set it:** <SettingsPath to={['Arrivals', 'Auto RaidMode']} />

</InBrief>

## <BotIcon name="AntiraidWhite" />How does the anti-raid work? {#raid-mode}

<Anchor id="working" />During a raid, accounts arrive faster than your moderators can ban them. RaidProtect therefore does not handle them one by one: it puts the server in **raid mode**, which acts on all joins at once.

1. **It detects the wave.** **Auto RaidMode** counts joins over 10 seconds. Above your threshold, it turns on raid mode.
2. **It blocks newcomers.** By default, Discord closes the invites. You can choose [another action](#action).
3. **It handles the wave.** Accounts that already got in are kicked, or sent back behind the captcha if you chose a captcha action.
4. **It reopens the server.** Raid mode turns off after the [chosen duration](#duration), 24 hours at most.

A message in your logs channel announces every activation and deactivation. The [welcome message](./onboarding.md#welcome-message) is paused during this time, so the welcome channel does not fill up.

## <BotIcon name="Settings" />Set up the automatic anti-raid {#config}

1. Run the [`/settings` command](../setup.md#settings).
2. Open the "**Arrivals**" tab.
3. Click "**Configure**" next to "**Auto RaidMode**".
4. Turn it on with the switch at the top right.

All the settings below are on this screen. RaidProtect needs the **Manage Server** permission.

<Settings start="antiraid" />

### Number of joins {#threshold}

<SettingsPath to={['Arrivals', 'Auto RaidMode', 'Number of members / 10 seconds']} />

Choose 10, 15, 20 or 30 members in 10 seconds, or a "**Custom value**". Between 10 and 20 suits most servers. If lots of members often arrive at the same time on your server, raise this number: otherwise, a simple announcement or a partnership can trigger raid mode without any raid (a false positive).

### Duration {#duration}

<SettingsPath to={['Arrivals', 'Auto RaidMode', 'Duration']} />

Choose 1, 2, 5 or 10 minutes, or a "**Custom value**" from 10 seconds to 24 hours (for example `5m 30s`). By default, raid mode lasts 5 minutes.

### Action during the raid {#action}

<SettingsPath to={['Arrivals', 'Auto RaidMode', 'Action during the raid']} />

| Action | What happens to new accounts | Availability |
|---|---|---|
| "**Lock invites**" (default) | Discord closes the server's invites, nobody gets in. | Free, community required |
| "**Kick everyone arriving**" | Each newcomer is kicked, with a direct message inviting them to come back after the raid. | <PremiumTag /> |
| "**Send to the captcha**" | Newcomers must pass the captcha to get in. | Free, active captcha required |
| "**Captcha frozen during the raid**" | Newcomers wait for the end of the wave before taking the captcha. | Free, active captcha required |

:::warning
"**Lock invites**" requires Discord's community features. [Check that community is enabled on your server.](../guides/community.md) The other actions work without it.

If you choose a captcha action while the captcha cannot be used, RaidProtect kicks the wave then locks the invites.
:::

:::tip
With a captcha action, set the [captcha trigger](./captcha.md#trigger) to **Automatic**: your new members then only take it during a raid.
:::

#### Kick everyone arriving <span className="badge-premium">Premium</span> {#kick-mode}

<PremiumCard only compact>

The "**Kick everyone arriving**" action works without Discord's community. It replaces the former "**Kick mode**" switch. If Premium expires, the action goes back to "**Lock invites**".

</PremiumCard>

### Close DMs during a raid {#close-dm}

<SettingsPath to={['Arrivals', 'Auto RaidMode', 'Close DMs']} />

Raiders often use their visit to send [scams](/learn/token-grabber) and phishing to your members in direct messages. With this option, DMs between server members close as soon as Auto RaidMode turns on, and go back to their previous setting at the end.

It only applies with the "**Lock invites**" action. To close DMs permanently, use [DM Lock](./dm-lock.mdx).

## <BotIcon name="Alert" />Turn raid mode on or off by hand {#enable}

You see a raid starting below the threshold, or you expect an attack? Do not wait for detection.

<Command name="/raidmode [status] [duration]" />

- **Without options**, the command shows raid mode's status, with a button to turn it on or off.
- <Anchor id="disable" />**`[status]`**: `True` to turn it on, `False` to turn it off.
- **`[duration]`**: for example `30m` or `2h`, 24 hours at most. Without a duration, Auto RaidMode's applies.

Manual raid mode applies the same [action](#action) as Auto RaidMode. The command can also be [used with a prefix](../guides/prefix.md).

To close the server to new members for more than 24 hours, use [Join Lock](./join-lock.mdx) with `/joinlock` instead.

## <BotIcon name="User" />Let a member in during a raid {#bypass-raid}

You expect someone you trust? Give them 10 minutes to join the server without being kicked.

<Command name="/bypass raid [user]" />

Replace `[user]` with their [ID](../guides/id.mdx). Without a user, the command shows the list of allowed members, 7 at most at the same time.

:::warning
This command only works with the "**Kick everyone arriving**" action. If invites are locked, Discord lets nobody in. With a captcha action, use the [captcha bypass](./captcha.md#bypass).
:::

## <BotIcon name="Calendar" />Refuse accounts that are too new {#minage}

Raids often use accounts created the same day. You can refuse them all year round, not only during a wave.

<FeatureCard icon="Calendar" title="Minimum account age" to="/docs/features/onboarding#minage">

Choose the required age and what happens to accounts that are too young: kick, quarantine until the required age, or waiting behind the captcha.

</FeatureCard>

### Allow a recent account {#bypass-minage}

<Command name="/bypass minage [user]" />

Everything is explained in the [minimum age bypass](./onboarding.md#bypass-minage).

## Frequently asked questions {#faq}

### My Discord server is being raided, what should I do?

Turn on raid mode right away with `/raidmode` to stop the joins. If the raiders who already got in are spamming, lock the targeted channels with [`/lock`](./channel-lock.md), or set [DISCON](./discon.md) to level 1 to remove `@everyone`'s right to write. Once things are calm again, ban the remaining accounts and repair the affected channels or roles with [backups](./backup.md).

### How do I protect my Discord server from raids?

Turn on Auto RaidMode, require a [minimum account age](./onboarding.md#minage) and add a [captcha](./captcha.md) at the entrance. The [anti-spam](./anti-spam.mdx) deals with the messages of those who get through anyway.

### Is RaidProtect's anti-raid free?

Yes. Automatic detection, the `/raidmode` command, invite locking and the two captcha actions are free. Only the "**Kick everyone arriving**" action is reserved for [Premium](/premium) servers.

### Raid mode turned on without a raid, how do I avoid it?

Lots of members arrived at the same time, for example after an announcement. Stop it with `/raidmode`, then increase the [number of joins](#threshold) in Auto RaidMode's settings.

### What is the difference between the anti-raid and the anti-spam?

The anti-raid watches **joins**: it stops a wave of accounts joining the server. The [anti-spam](./anti-spam.mdx) watches **messages**: it sanctions a member who sends too many.

### Does raid mode activate automatically?

Yes. By default, we turn on raid mode as soon as 10 users join your server in 10 seconds. This threshold can be set in Auto RaidMode's settings.

### What does raid mode do to newcomers?

It depends on the chosen action: block invites (default), kick newcomers ([Premium](/premium)), send them to the captcha, or make them wait behind a frozen captcha until the end of the wave.

### How do I activate raid mode manually?

A user with kick permission runs the `/raidmode` command. A message is then posted in the logs channel to signal the activation, and the chosen action applies to newcomers.

### Does raid mode turn off on its own?

Yes. It turns off after the duration chosen in `/raidmode`, or otherwise after Auto RaidMode's duration (5 minutes by default, 24 hours at most). You can stop it earlier with the same command.

### Does Discord Community need to be enabled?

Only for the "**Lock invites**" action, which uses Discord's invite closing. The "**Kick everyone arriving**", "**Send to the captcha**" and "**Captcha frozen during the raid**" actions work without it.

### Can I let a legitimate member join during a raid?

Yes, with the `/bypass raid [user]` command when the action is "**Kick everyone arriving**": the member then has 10 minutes to join without being kicked (7 bypassed users at most at the same time). With captcha actions, use `/bypass captcha [user]`.
