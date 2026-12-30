---
title: "Discord captcha bot: verify new members"
heading: "Captcha: verify new members"
sidebar_label: Captcha (Verification)
description: "Add a captcha at the door of your Discord server: each new member proves they are human, and raids and selfbots stay out."
keywords: ["verification", "verify members", "human or bot", "bots joining", "selfbots", "anti-bot"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

[Raids](/learn/discord-raid) and [selfbots](/learn/self-bot) bring automated accounts into your Discord server. RaidProtect's **captcha** stops them at the door: each new member must solve a small puzzle before reaching your channels. It is optional, and you choose when to require it: on every join, only during a raid, or also for suspicious accounts.

<CaptchaMockup />

<InBrief>

- <BotIcon name="CaptchaWhite" />**What it does:** lets humans in and blocks automated accounts before their first message.
- <BotIcon name="Time" />**By default:** once enabled, it applies to every join, with 3 attempts and 30 seconds to solve the puzzle.
- <BotIcon name="Settings" />**Where to set it:** <SettingsPath to={['Arrivals', 'Captcha']} />

</InBrief>

## <BotIcon name="CaptchaWhite" />How does the captcha work? {#working}

A raid almost always relies on throwaway accounts, created in series and all joining within seconds. A human solves a small puzzle without effort; a script cannot, or gets spotted. The captcha therefore stops these accounts **before** they can write a single message.

It relies on an **@Unverified** role and a **#verification** channel. When a user joins your server:

1. **They wait at the door.** We give them the **@Unverified** role, which limits their access to the **#verification** channel only. They are mentioned there, then the mention is deleted: this way they find the channel.
2. **They take the challenge.** They click the "**Verify**" button of the "**Verification System**" message and solve a puzzle in the [RaidProtect Activity](#activity), without leaving Discord. If you chose the [keypad in Discord](#keypad), they type a code shown in an image instead.
3. **If they succeed, they get in.** The **@Unverified** role is removed and the member gains access to the server. They then receive their [auto roles](./onboarding.md#autorole) and their [welcome message](./onboarding.md#welcome-message).
4. **If they run out of attempts, they are sanctioned.** According to [your setting](#difficulty), they are kicked, jailed or blocked for a few minutes before they can try again. A [second failure within 24 h](#lock) locks the captcha for 24 h.

**A member who does not try the captcha is not kicked by default.** They stay on the server, with no access, until they are verified. You can set a [delay before kick](#timeout).

**The "Verification System" message** is the same for all newcomers, and nobody can write in **#verification**. Its "**Translate**" button translates it into the member's language. If the message is deleted, RaidProtect reposts it on its own at the next join, when the Captcha screen is opened or with `/display`.

**In the logs**, each join is noted with the account creation date, as well as successes, failures and expired time limits. The log of a success shows the challenge passed ("**Activity puzzle**", "**Keypad in Discord**" or "**Typed code**") and the time taken.

:::warning
RaidProtect configures the permissions of the **@Unverified** role itself. You can rename the role and the channel, but do not delete them. RaidProtect needs the `KICK_MEMBERS` and `MANAGE_ROLES` permissions, and must be placed above the **@Unverified** role.
:::

### The puzzle in the Activity {#activity}

The "**Verify**" button opens the **RaidProtect Activity**: the member solves a small puzzle right in Discord, on desktop as on mobile, in your server's colors and with the channel links from your [Onboarding Process](../guides/onboarding.md). On a [Premium](/premium) server that has an icon, it is shown in place of the RaidProtect logo. Once verified, they discover their [welcome card](./onboarding.md#welcome-message) there.

The Activity picks one of its two challenges at random, among those checked in the [Difficulty](#difficulty):

- **Drag the piece:** the member drags the logo (or your server's icon) to its place.
- **Connect the dots:** the member draws a line that connects the dots in order (from 1 to 4, for example), without lifting their finger.

During a raid, or for a member who has just failed, the Activity can serve a more demanding challenge. Each challenge also checks the member's gesture: a path that is too perfect, replayed or produced by a script is spotted, even when the piece lands in the right place.

<details>
<summary>All cases: failed puzzle, robot, review by the team, refused consent</summary>

- **Failed puzzle:** each failure uses up an attempt, and the planned sanction applies when attempts run out. The Activity first announces the outcome to the member, then the sanction is applied.
- **Success:** the member is verified when they leave the success screen. If they click "**Verify**" in the meantime, their validation applies right away instead of relaunching the Activity.
- **Robot:** a captcha solved by an automaton is sanctioned right away, as when attempts run out: kick, jail or block according to your setting.
- **Review by your team:** when in doubt, the member stays blocked at the entrance, with no countdown running, and your team receives an automatic captcha report. It arrives in the [reports](./reports.md) channel, otherwise in the [captcha logs](#logs), otherwise in the server logs. Once the report is taken care of, it offers "**Let in**", "**Link to another member**" (with the [Identity Update](#activity-alts)) and "**Refuse**", which applies your captcha failure action (kick, jail or block): the sanctions menu is not shown there.
- **Jail after attempts run out:** this jail has no duration and also opens a review report. "**Let in**" lifts the jail and verifies the member; otherwise, sanction them.
- **Refused consent:** if the [consent](#consent) step is shown and the member refuses to have their device checked, they get the failure action as after attempts run out (kick, jail or block).

</details>

### If the Activity does not open {#fallback}

On some devices, the Activity does not launch. After a few seconds, the member then receives a "**Verify in the browser**" button: the same verification opens in their browser, where they log in with Discord. The link goes through Discord's proxy, so RaidProtect does not see their IP address there either. If the page does not open either, clicking "**Verify**" again sends the same link.

### The keypad in Discord {#keypad}

Some members hesitate to open an Activity, which they take for a scam. You can offer them a code to type on a keypad instead, in a Discord message: in the "**[State](#display-mode)**" selector, choose "**Keypad in Discord (not recommended)**".

- The "**Verify**" button sends the member, in an ephemeral message, an image with a 5-character code (digits and letters from A to F) and a 16-key keypad, shuffled at each captcha. "**Clear**" restarts the input.
- The code is judged once complete. A wrong code costs an attempt, with the same [attempts and failure action](#difficulty) as the puzzle.
- On success, the member sees how long until they access the server (about fifteen seconds) and can click "**Receive sanction notifications**" to add RaidProtect to their account: they will be told of a sanction even after leaving the server.
- The "**Verification System**" message stays the same, and the [team test](#test-mode) serves the keypad: only the result is shown, nothing is applied.

:::warning Why not recommended?
The keypad does not spot alt accounts, and a robot solves it more easily than the Activity. The Captcha screen reminds you of this under the state. Keep the Activity, unless your members really refuse it.
:::

Switching from the Activity to the keypad, or the other way round, keeps the captcha message in place. The [Activity consent](#consent) does not apply to the keypad: its selector disappears from the screen.

### Privacy: no IP address {#privacy}

RaidProtect does not retrieve the IP address of members who take the captcha, and the Activity itself shows this to the member.

To spot automated accounts and alt accounts, the Activity checks the member's device. What we collect is used to recognize a device already seen, not to know who uses it. The step that informs the member and asks for their consent is set with the [consent](#consent).

<details>
<summary>What RaidProtect collects, and what it does not</summary>

- **In Discord, no external site:** the Activity opens in Discord, and its exchanges go through Discord's proxy, which does not pass the member's IP address on to us. We never see it, so we can neither keep it nor compare it. This is also true of the [verification in the browser](#fallback). The bot itself does not receive it either: Discord gives it to no bot.
- **Your team only sees the result:** success, failure, review or alt account link, never the characteristics of the device.

</details>

A member can ask for their verification data to be erased at [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). They then take the captcha again, and their sanctions stay.

To understand the different ways to verify members, read our article on [the captcha and verification on Discord](/learn/captcha-discord).

### Alt accounts spotted by the captcha <span className="badge-experiment">Experiment</span> {#activity-alts}

With the [Identity Update](./alt-accounts.md), the Activity also spots newcomers who are probably the same person as a member of your server:

<details>
<summary>Certain link, probable link, link not applied: what happens in each case</summary>

- **Certain link:** the accounts are linked automatically in [`/alt`](./alt-accounts.md#alt). The captcha logs flag it, with "**Unlink**" and "**Kept linked**" in the account's "..." menu. If the group is sanctioned, or if [One account per person](./alt-accounts.md#single-account) holds back its secondary accounts, the newcomer receives the group's sanction or goes into quarantine.
- **Probable link:** if [One account per person](./alt-accounts.md#single-account) is on, the member goes to review. "**Link to another member**" links them in `/alt` and lets them in; if no account was spotted, a window asks you to choose the member ("**Account already on the server**"). Otherwise, the member gets in, and your team receives an [alt account alert](./alt-accounts.md#alerts): each probable account has its own row there, with "**Link**" and "**Kept unlinked**" in its "..." menu. A choice settles the row and names who made it; the alert is handled when all its rows are.
- **Certain link not applied:** nothing is linked automatically if an account of the group is part of the server team, if the newcomer is linked to several `/alt` groups, or if both accounts already have their own group (two groups are never merged automatically). The link is then offered to you in the same way.

</details>

Only accounts from your server are shown to you: nothing is said about other servers. The confidence from which the team is alerted, and the one from which the captcha links on its own, are set in the [alt account alerts](./alt-accounts.md#alerts).

<ExperimentCard title="Identity Update">

The **Identity Update** is an experiment reserved for <PremiumTag /> servers.

</ExperimentCard>

## <BotIcon name="Settings" />How do I set up the captcha? {#config}

1. Run the [`/settings` command](../setup.md#settings).
2. Open the "**Arrivals**" tab.
3. Click "**Configure**" next to "**Captcha**".
4. Choose the channel where captchas will be completed, or use the "**Create one for me**" button.
5. Click "**Enable**". The **@Unverified** role is created and its permissions are set in all channels.

The captcha starts with the trigger set to **Always**, with 3 attempts, 30 seconds to solve the puzzle and no delay before kick. You then change each setting on this same screen. The sections below follow it from top to bottom.

<Settings start="captcha" />

### State {#display-mode}

<SettingsPath to={['Arrivals', 'Captcha', 'State']} />

The "**State**" selector turns the captcha on or off:

| Choice | Effect |
|---|---|
| "**Enabled**" | The "**Verification System**" message is posted in the channel, and newcomers take the captcha according to its [trigger](#trigger). |
| "**Keypad in Discord (not recommended)**" | Like "**Enabled**", but the challenge is a code to type on a [keypad in Discord](#keypad), with no Activity. |
| "**Disabled**" | No more verification: newcomers access the server directly. Your configuration is kept. |
| "**Delete**" | Erases the configuration and the verification role. RaidProtect asks you to confirm. |

:::tip
To keep the captcha discreet outside raids, set its [trigger](#trigger) to **Automatic** rather than disabling it.
:::

### Trigger {#trigger}

<SettingsPath to={['Arrivals', 'Captcha', 'Trigger']} />

The "**Trigger**" selector chooses when newcomers take the captcha:

| Trigger | When the captcha applies |
|---|---|
| **Always**, default | On every join, with no condition. |
| **Automatic** | Only during a raid or at a high DISCON level. Other newcomers get in directly. |
| **Smart** | Like Automatic, plus accounts that look suspicious. |

With **Automatic**, the captcha applies during a raid only if [Auto RaidMode](./raid-mode.md#action) is set to "**Send to the captcha**" or "**Captcha frozen during the raid**", and during a [DISCON](./discon.md) alert from level 3.

The **Smart** trigger evaluates the profile of each newcomer. A member approved by hand by your team is never considered suspicious.

### Channel and role {#channel}

- **Verification channel:** the "**Edit**" button changes the channel where the "**Verification System**" message is posted. An alert icon is shown there when the channel has a problem, see the [screen alerts](#alerts). The same screen also chooses the channel for the [captcha logs](#logs).
- **Role for members in verification:** the **@Unverified** role, created on activation. It cannot be changed from the screen, but you can rename it in the server settings.

### Difficulty {#difficulty}

<SettingsPath to={['Arrivals', 'Captcha', 'Difficulty']} />

Click "**Edit**" next to the "**Difficulty**" row, which sums up these settings, to change them in a window.

<SettingsModal name="captchaDifficulty" />

| Setting | Values | Default |
|---|---|---|
| "**Attempts**" | 1 to 10 attempts | 3 attempts |
| "**Action when attempts run out**" | "**Attempts exhausted: Kick**", "**Attempts exhausted: Jail**" or "**Attempts exhausted: Block 10 min**" | Kick |
| "**Resolution Time**" | Disabled, 15, 30 or 45 seconds, 1, 2, 3 or 5 minutes: the time left to solve the puzzle, counted from the first challenge | 30 seconds |
| "**Challenges offered**" | "**Puzzle**" (drag the piece to its place) and "**Connect the dots**", at least one: each new challenge is drawn at random among those checked. Only with the Activity | Both |

When attempts run out:

- "**Attempts exhausted: Kick**" removes the member from the server.
- "**Attempts exhausted: Jail**" puts the member in [jail](./sanctions.mdx#jail). This requires a Jail role, set in the "**Moderation**" tab > "**Sanctions**".
- "**Attempts exhausted: Block 10 min**" keeps the member on the server: they wait 10 minutes, then start again with fresh attempts.

In all three cases, a second cycle of exhausted attempts within 24 h triggers the [24 h lock](#lock).

:::tip Example setting
For a community server open to everyone, keep the **Always** trigger, 3 attempts and 30 seconds, with "**Attempts exhausted: Block 10 min**": a real member who makes a mistake tries again quickly, while a script wastes its time. For a more closed server, where people mostly join by invitation, prefer the **Automatic** trigger: the captcha only applies during a raid or a high DISCON alert, according to [Auto RaidMode](./raid-mode.md#action).
:::

### Unverified reminder <span className="badge-premium">Premium</span> {#reminder}

<PremiumCard only compact>

A member who has not solved the captcha often forgets about it. RaidProtect reminds them: on the chosen days, it mentions the **@Unverified** role in the captcha channel, then deletes its message one to two seconds later. Every member who has not solved it gets a notification that brings them back to the captcha, and the channel keeps no trace.

In <SettingsPath to={['Arrivals', 'Captcha', 'Unverified reminder']} />, click "**Reminder**" to set it in a window:

| Setting | Values |
|---|---|
| "**Frequency**" | "**Every day**", or every 2 to 7 days |
| "**Slot, in the server's time zone**" | a 3-hour range, from "**Between 0:00 and 3:00**" to "**Between 21:00 and 0:00**" |
| "**Except these days**" | the days of the week when the reminder is not sent, for example the weekend |

The sending time changes each day within the slot, based on the [server's time zone](./transparency.md#recap-schedule). Nothing is sent if no member has the **@Unverified** role. If RaidProtect cannot write in the captcha channel, the "**Unverified reminder**" row shows an alert and names the missing permissions.

</PremiumCard>

### 24 h lock on the second failure {#lock}

Each cycle of exhausted attempts is noted on the member, even if they leave the server afterwards; a member who leaves after a failed attempt is counted too. A **second failure within 24 h** locks the captcha for 24 h: the member can no longer try again, even by leaving and coming back to the server.

- With the "**Block**" action, the block is extended until the end of the lock, and the failure log says so.
- A success at the captcha clears the lock.
- Nothing to set: the lock applies to every server that uses the captcha, and only concerns that server.

### Delay before kick {#timeout}

<SettingsPath to={['Arrivals', 'Captcha', 'Delay before kick']} />

This delay is counted from the member's join: if they are not verified in time, they get your failure action (kick, jail or block). The deadline is kept even if the bot restarts.

Choose "**Disabled**" (default), 5, 15 or 30 minutes, 1 hour, or a "**Custom value**" from 30 seconds to 1 hour, up to 24 hours with <PremiumTag />. A delay of 15 to 30 minutes gives a real member time to come back to Discord and take the captcha, and removes accounts that will never come back.

:::warning
With the delay disabled, unverified accounts stay on the server and can message your members privately. Set a delay, or close DMs with [DM Lock](./dm-lock.mdx). Beyond 15 minutes, the screen also asks you to enable DM Lock: during the whole delay, unverified accounts stay on the server.
:::

### Activity consent {#consent}

<SettingsPath to={['Arrivals', 'Captcha', 'Activity consent']} />

Before the puzzle, the Activity can show a step that informs the member about the data collected and asks for their consent. The "**Activity consent**" selector chooses who sees it:

| Choice | Who sees the step |
|---|---|
| "**EEA members**", default | Members of the European Economic Area, and those whose country is unknown, treated as EEA members. |
| "**Everyone**" | All members, whatever their country. |

A member who refuses gets your failure action, as after attempts run out.

### Logs {#logs}

If your server is popular, captcha logs can clutter your main logs channel. To send them to another channel, open <SettingsPath to={['Arrivals', 'Captcha', 'Verification channel']} />, click "**Edit**", then choose one in "**Captcha logs**", under the verification channel. With no channel chosen, they go to the server's logs channel. You also find this setting in the "**Utilities**" tab > "**RaidProtect logs**", on the "**Captcha**" row.

The captcha channel cannot receive logs, because unverified members have access to it: RaidProtect refuses to choose it as a logs channel, and refuses a channel that receives logs as the captcha channel.

### Captcha screen alerts {#alerts}

RaidProtect spots permission problems, a verification channel invisible in Discord's [Onboarding Process](../guides/onboarding.md) and leaks of the **@Unverified** role on its own. The Captcha screen shows them in boxes and offers to fix them:

<details>
<summary>The four possible alerts and how to fix them</summary>

- **Channel invisible on arrival:** the verification channel is not in any default channel of Discord's Onboarding Process. Click "**Move into** _category_" or "**Create a new category**" so that we fix it, or follow the [Onboarding Process guide](../guides/onboarding.md).
- **@Unverified role leaks:** roles given by Discord's Onboarding Process at the same time as **@Unverified** bypass verification, the **@Unverified** role carries permissions, `@everyone` has the `ADMINISTRATOR` permission, or channels remain visible to members being verified (or in jail). The "**Fix**" button closes the channels concerned. If this is intended, "**Mark as OK**" keeps the alert off, like the [audit](./audit.md#ignore) exceptions.
- **High verification level:** this Discord level makes members wait 10 minutes before they can write. The captcha already filters entry: the recommended level with the captcha is **Medium**.
- **Missing permissions:** RaidProtect needs `KICK_MEMBERS` and `MANAGE_ROLES`.

</details>

Once the problem is fixed, click "**Refresh**".

### Test the captcha {#test-mode}

There is nothing to enable: an already verified team member (the owner, or a member with the **Administrator** or **Manage Server** permission) can always click "**Verify**" to redo the captcha. Attempts and solving time apply as for a newcomer. Nothing is applied: the captcha log ("**Team test**") says what would have been done.

The "**Test the captcha**" button, at the top of the Captcha screen, also opens the Activity the same way (same permission required), including before a verification channel has been chosen.

## <BotIcon name="Role" />Give a role after the captcha {#autorole}

<Anchor id="additional-features" />When the captcha is active, [auto roles](./onboarding.md#autorole) are given after it is passed. They are set in <SettingsPath to={['Arrivals', 'Auto roles']} /> and no longer in the captcha. You can choose several, and your previous setting was carried over automatically.

Put the role that opens your channels there. If your channels are reserved for that role, an account that has not been verified does not see them.

## <BotIcon name="User" />Send a member back to the captcha {#reverify}

An account looks suspicious to you after it joined, or joined before you turned the captcha on? Send it back to the captcha:

<Command name="/reverify (member) [reason]" />

You can also right-click the member: **Apps** → **Send to captcha**.

The member loses their roles, gets **@Unverified** and goes through the verification like a newcomer. If they pass, their roles are given back. If they fail, your failure rule applies (kick, jail or block), as does the [delay before kick](#timeout). The referral is recorded in their record as a "**Sent back to captcha**" sanction.

RaidProtect needs the **Manage Roles** and **Kick Members** permissions. Sending back is refused for:

- the server owner;
- a member whose highest role is at or above yours;
- a member already in verification;
- a member in jail: lift their jail first, otherwise passing the captcha would give back the access that the jail removes.

## <BotIcon name="Key" />Let a member in without the captcha {#bypass}

A partner, a guest or a moderator you have just recruited must get in without waiting? Exempt them from the captcha:

<Command name="/bypass captcha [user]" />

Replace `[user]` with their [ID](../guides/id.mdx). They have 10 minutes to join the server without solving the captcha: tell them. If they are already on the server, the captcha is solved automatically. Without a user, the command shows the list of users currently exempted.

## <BotIcon name="AntiraidWhite" />Use the captcha with the anti-raid {#raid}

The captcha works with the other join protections:
- **[Auto RaidMode](./raid-mode.md#action):** with the "**Send to the captcha**" action, the newcomers of a wave take the captcha instead of being kicked. With "**Captcha frozen during the raid**", they wait behind the captcha and take it after the wave.
- **[Minimum account age](./onboarding.md#minage):** the "**Hold at the entrance**" action blocks an account that is too recent on a captcha it can only solve once the age is reached.
- **[DISCON](./discon.md#captcha):** from level 4, the captcha is turned on if it is configured, even if you had disabled it. From level 3, it applies to all newcomers, whatever its trigger.

## Frequently asked questions {#faq}

### How do I add a captcha to my Discord server?

Add RaidProtect to your server, then run `/settings`, open the "**Arrivals**" tab and click "**Configure**" next to "**Captcha**". Choose a verification channel, or let RaidProtect create one, then click "**Enable**". The **@Unverified** role and its permissions are created for you.

### Is RaidProtect's captcha free?

Yes. [Premium](/premium) adds options: the [unverified reminder](#reminder), a [delay before kick](#timeout) of up to 24 hours and your server's icon in the Activity.

### Why do new members not see the verification channel?

Check that the channel is one of the default channels of Discord's Onboarding Process. If not, the Captcha screen shows an [alert](#alerts) and offers to move it into a category or create one. You can also follow the [Onboarding Process guide](../guides/onboarding.md).

### Does the captcha collect members' IP addresses?

No. The Activity opens in Discord and goes through its proxy, which does not pass the IP address on to us. This is also true of the verification in the browser. See [Privacy](#privacy).

### How do I make an existing member take the captcha?

Use `/reverify (member)`, or right-click the member then **Apps** → **Send to captcha**. They lose their roles during the verification and get them back if they pass.

### How long do members have to solve the captcha?

The member has 3 attempts by default (1 to 10) and 30 seconds by default to solve the puzzle (can be disabled, up to 5 minutes), counted from the first challenge. No delay before kick is applied by default, but you can set one up to 1 hour (24 hours with [Premium](/premium)).

### What happens if a member fails the captcha?

When they run out of attempts, they are kicked from the server, or jailed or blocked for 10 minutes before they can try again if you chose that. If they fail a second time within 24 h, the captcha is locked for 24 h and they can no longer try again, even by leaving and coming back. A success clears the lock. See the [24 h lock](#lock).

### Are unverified members kicked automatically?

Not on a new captcha: the delay before kick is disabled by default. Unverified members stay on the server with no access to channels. Set a delay before kick, or close the server's DMs, to stop them from messaging your members privately. With Premium, the [unverified reminder](#reminder) reminds them to verify.

### What if a member cannot open the Activity?

They receive a link to do the same verification in their browser, by logging in with Discord. See [If the Activity does not open](#fallback).

### My members refuse to open the Activity, what can I do?

Switch the captcha state to "**Keypad in Discord (not recommended)**": the challenge becomes a code to type on a keypad, without leaving Discord. The keypad is less safe than the Activity and does not spot alt accounts. See [The keypad in Discord](#keypad).

### Can I enable the captcha only during a raid?

Yes. Set its trigger to **Automatic** and the Auto RaidMode action to "**Send to the captcha**" or "**Captcha frozen during the raid**". The rest of the time, newcomers get in directly.

### Do I need to enable Discord Community to use the captcha?

No, the captcha works without Community. If it is enabled, check that the verification channel is one of the default channels of the [Onboarding Process](../guides/onboarding.md).

### Can I exempt a member from the captcha?

Yes, with the `/bypass captcha [user]` command. The member has 10 minutes to join without solving the captcha, and if they are already on the server, the captcha is solved automatically.

### Can I rename the @Unverified role and the #verification channel?

Yes, you can rename them freely. Do not delete them, as RaidProtect needs them to run the captcha and configures their permissions automatically.
