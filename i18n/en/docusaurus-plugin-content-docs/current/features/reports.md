---
title: "Discord report system: let your members raise alerts"
heading: "Reports: let your members alert you"
sidebar_label: Reports
description: "Let your members report a message or a profile on your Discord server. Your moderators get an alert and handle it from a single channel."
keywords: ["complaint", "report a member", "report a message", "ping mods", "report command", "alert moderators"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

Your moderators can't read every channel of your Discord server around the clock, but your members see problems go by. With RaidProtect's **reports**, they alert your team to a suspicious message or member with a right click, a button or the `/report` command. Each alert arrives in a channel where your moderators can handle it and sanction.

<ReportsMockup />

<InBrief>

- <BotIcon name="Report" />**What it's for:** receiving in one place everything your members find suspicious.
- <BotIcon name="ChannelText" />**By default:** alerts arrive in your general logs channel and mention `@here`.
- <BotIcon name="Settings" />**Where to set it:** <SettingsPath to={['Moderation', 'Reports']} />

</InBrief>

## <BotIcon name="Report" />How do you report a message or a member? {#working}

Once reports are [enabled](#config), your members have 4 ways to report. After a right click or the command, a window opens to give the reason.

1. **Right click on a message:** choose "**Apps**", then "**Report Message**".
2. **Right click on a profile:** choose "**Apps**", then "**Report User**".
3. **Button on an information panel:** if the "Report" feature is on for a [`/display public` panel](./display.mdx), a "**Report a member**" button appears right below the panel.
4. **`/report` command:** it can be used in any channel of the server.

<Command name="/report (member)" />

Replace `(member)` with the user in question.

### What a member can report {#content}

For a member, reported with a right click on their profile or with `/report`, the window also asks what the problem is: profile picture, username, bio, voice activity or DM activity.

It also offers "**Messages on the server**". The report's thread then includes the latest messages of the channel, **deleted messages included**: they are marked as deleted, and the reported member is shown in bold. RaidProtect goes back as far as the [messages in memory](./logs.md#cache): 30 minutes, or 24 hours on a <PremiumTag /> server.

:::info
Enabling reports also enables [message caching](./moderation.mdx#snipe): it is what lets the reported content be attached to the alert.
:::

## <BotIcon name="Settings" />Set up reports {#config}

1. Run the [`/settings` command](../setup.md#settings).
2. Open the "**Moderation**" tab.
3. Click "**Configure**" next to "**Reports**".
4. Click "**Enable**" to the right of the screen's title to turn on the reporting system.

All the settings below are on this screen.

<Settings start="reports" />

### Setting up the channel {#config-channel}

<SettingsPath to={['Moderation', 'Reports', 'Receiving reports']} />

Click "**Edit**", then select the channel you want (_e.g. #reports_). You can also check "**Create a channel for me**" so that RaidProtect creates a private `reports` channel.

If you select no channel, or the logs channel, reports follow your general logs channel.

<SettingsModal name="reportChannel" />

:::warning
The channel should be restricted to moderators and administrators to ensure proper handling of reports.
:::

### Configuring the notification role {#config-role}

<SettingsPath to={['Moderation', 'Reports', 'Notification role']} />

Click "**Edit**", then select the role to mention (_e.g. @Moderator or @Report Ping_), or check an "**Other mention**": `@everyone`, `@here` or "**Create a role for me**" (RaidProtect creates the `New report` role).

Without a configured role, `@here` is mentioned.

<SettingsModal name="reportRole" />

### Report grouping {#group}

<SettingsPath to={['Moderation', 'Reports', 'Grouping']} />

When several reports target the same member, you can receive them together or separately. Click "**Enable**" or "**Disable**":

- **Enabled** *(default)*: they are grouped in a single alert. Later reports are added to it, for example "**3 messages & 1 profile reported by 2 users**".
- **Disabled**: each report creates its own alert.

<a id="config-notify"></a>

### Reporter notification {#notify}

<SettingsPath to={['Moderation', 'Reports', 'Reporter notification']} />

Click "**Edit**" to choose what the member who made the report receives by DM once their report is handled:

| Level | Effect |
|---|---|
| **Disabled** | Reporters do not receive any notification. |
| **Handled only** *(default)* | The reporter is told that their report has been handled. |
| **With outcome** | The reporter is told whether the report was accepted or rejected. |
| **With moderator** | The reporter is also told which moderator handled the report. |

The reporter only receives one message per report, even if it was grouped with others.

<SettingsModal name="reportNotify" />

<a id="config-trusted-role"></a>

### Trusted role <span className="badge-premium">Premium</span> {#trusted-role}

<SettingsPath to={['Moderation', 'Reports', 'Trusted role']} />

<PremiumCard only compact>

The "**Trusted role**" lets your most reliable members act immediately in an emergency. When a member with this role makes a report, they can check "**Preventive action**": the reported user receives a **preventive 24-hour timeout**, until a moderator handles the report.

Click "**Edit**", then select the role, or check "**Create a role for me**" (RaidProtect creates the `Trusted reporter` role). Leave the field empty to disable the trusted role.

How the preventive timeout works:

- It is **silent**: the reported user receives no DM until a moderator confirms the sanction.
- Its reason is "**Preventive sanction:**" followed by the report's reason.
- If the report targets a message, that message is deleted.
- The alert is marked as urgent: the mention is preceded by "**🛑 Urgent report**".
- The sanction is tied to the report: the moderator who handles it can confirm or cancel it.

</PremiumCard>

### Reporter reputation {#bad-reporters}

<SettingsPath to={['Moderation', 'Reports', 'False reporters']} />

Some members report wrongly, again and again. Click "**Edit**" to open the "**Reporter reputation**" window and decide what to do when too many of their reports are rejected:

| Setting | Role | Values | Default |
|---|---|---|---|
| **Threshold** | Number of rejected reports before action | 3, 5, 6, 10 or 15 | "**Disabled**" |
| **Window** | Calculation period | 7, 14, 30, 60 or 90 days | 30 days |
| **Action** | What happens once the threshold is reached | See below | "**Notify moderators**" |
| **Sanction** | The sanction applied to the false reporter | Warning, Timeout, Kick or Ban | Warning |

The possible actions:

- "**Notify moderators**": an alert is sent with the "**Block reports**" button and a sanction button (e.g. "**Warn the reporter**").
- "**Auto-block**": the member can no longer send reports.
- "**Auto-sanction**": the configured sanction is applied.
- "**Block and sanction**": combines the two previous actions.

<SettingsModal name="reportBad" />

You can also block a member from reports yourself at any time with the [`/block` command](./utilities.mdx#block).

:::info
If your server has a [Mute role](./sanctions.mdx#mute), a timeout longer than your [mute threshold](./sanctions.mdx#mute-threshold) goes through this role.
:::

## <BotIcon name="Sanctions" />Handle reports {#manage}

Each report arrives in the configured channel as an alert with several actions:

- "**Take charge**" tells the other moderators you are handling this report. The button then becomes "**Taken charge of**".
- "**Sanction this member…**" is a menu, available once the report is taken in charge. It applies a sanction directly to the reported user, without leaving the reports channel.
- "**Resolved**" marks the report as accepted, without sanctioning the reported user. Use it if the report is valid but the situation is already settled: a verbal warning, a message deleted by its author...
- "**Reject**" dismisses a report that isn't legitimate. Rejections count toward [reporter reputation](#bad-reporters).

:::note
Make sure your moderators know how to use these actions, and encourage your active members to report responsibly.
:::

## Frequently asked questions {#faq}

### How do I report a member or a message?

A member can right click on a message or a profile, choose "**Apps**" then "**Report Message**" or "**Report User**". They can also use the button on an information panel, or the `/report (member)` command in any channel: the reason is then entered in a window.

### How do I add a report button on a Discord server?

Create an [information panel](./display.mdx) with `/display public` and enable the "Report" feature. A "**Report a member**" button appears below the panel, in the channel of your choice.

### Where do reports arrive?

They are sent to the report channel you configure, or failing that to your general logs channel. This channel should be restricted to moderators and administrators to ensure reports are handled properly.

### Which role is mentioned on each report?

The notification role you configure, or `@everyone`. Without a setting, RaidProtect mentions `@here`.

### Is the reporting member told what happens next?

Yes, by default: they receive a private message when their report has been handled. You can also tell them the outcome and the moderator's name, or send nothing, with the [Reporter notification](#notify) setting.

### Can I see the deleted messages of a reported member?

Yes, if the report covers "**Messages on the server**": the thread includes the latest messages of the channel, including deleted ones, within 30 minutes (24 hours on a [Premium](/premium) server).

### How do I limit false reports?

The "**False reporters**" setting acts on members whose reports are regularly rejected. You set a threshold and a calculation window, then an action: notify moderators, block reports, sanction, or both. You can also block a member manually with the [`/block` command](./utilities.mdx#block).

### Are RaidProtect's reports free?

Yes. Only the [trusted role](#trusted-role) and message memory extended to 24 hours are reserved for [Premium](/premium) servers.
