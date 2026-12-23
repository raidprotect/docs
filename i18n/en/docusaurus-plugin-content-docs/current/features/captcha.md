---
title: Captcha (Verification)
description: "RaidProtect's captcha blocks selfbots and raids: every new member proves they're human before accessing your Discord server."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

<CaptchaMockup />

RaidProtect's **captcha** asks every new member to solve a small puzzle before accessing your Discord server, which blocks [selfbots](/en/learn/self-bot) and [raids](/en/learn/discord-raid) by filtering out accounts that are not human.

It is one of RaidProtect's most popular features, and it remains entirely optional. You choose when to enforce it: on every arrival, only during a raid, or also for suspicious accounts.

:::tip Why a captcha?
A raid almost always relies on throwaway accounts, created in bulk and all joining within a few seconds. A human solves a small puzzle effortlessly; a script cannot, or gets spotted. The captcha therefore stops these accounts **before** they can write a single message.
:::

## ❓ How the captcha works {#working}

The captcha relies on an **@Unverified** role and a channel named **#verification**. When a user joins your server:
- **Waiting:** we give them the **@Unverified** role, which limits their access to the **#verification** channel only. They are mentioned there, then the mention is deleted: this way they find the channel.
- **Challenge:** in the channel, they click the "**Verify**" button of the "**Verification System**" message and solve a puzzle in the [RaidProtect Activity](#activity), without leaving Discord. If you chose the [keypad in Discord](#keypad), they type a code shown in an image instead.
- **Success:** the **@Unverified** role is removed and the member gains access to the server. Their [auto roles](./onboarding.md#autorole) and the [welcome message](./onboarding.md#welcome-message) are sent at that moment.
- **Failure:** when they run out of attempts, they are kicked, put in jail or blocked for a few minutes before they can try again, depending on your setting. Each exhausted cycle of attempts is recorded on the member, even if they leave the server (including after a failed attempt): a [second failure within 24 hours](#lock) locks the captcha for 24 hours.
- **Logs:** each arrival is noted in the logs channel with the account creation date, as well as successes, failures and expired time limits. The log of a success shows the challenge passed ("**Activity puzzle**", "**Keypad in Discord**" or "**Typed code**") and the time taken.
- **Diagnosis:** RaidProtect automatically spots permission problems, the channel's visibility in Discord's [Onboarding Process](../guides/onboarding.md) and leaks of the **@Unverified** role, and offers to fix them.

The "**Verification System**" message stays in place for all newcomers: a single message, always the same, and nobody can write in **#verification**. Its "**Translate**" button translates it into the member's language. If the message is deleted, RaidProtect reposts it by itself at the next arrival, when the Captcha screen is opened or with `/display`.

:::info
**No kick by default.** A new captcha does not kick members who do not solve it: they stay on the server, with no access, until they are verified. You can set a [delay before kick](#timeout).
:::
:::warning
**Permission management:** The permissions of the **@Unverified** role are automatically configured by RaidProtect. You can rename the role and the channel, but do not delete them. RaidProtect needs the `KICK_MEMBERS` and `MANAGE_ROLES` permissions, and must be placed above the **@Unverified** role.
:::

### The puzzle in the Activity {#activity}

The "**Verify**" button opens the **RaidProtect Activity**: the member solves a small puzzle right in Discord, on desktop as on mobile, in your server's colors and with the channel links from your [Onboarding Process](../guides/onboarding.md). On a [Premium](/en/premium) server that has an icon, the server icon is shown in place of the RaidProtect logo. Once verified, they discover their [welcome card](./onboarding.md#welcome-message) there.

The Activity picks one of its two challenges at random, among those checked in the [Difficulty](#difficulty):

- **Slide the piece:** the member slides the logo (or your server's icon) to its spot.
- **Connect the dots:** the member draws a line that connects the dots in order (from 1 to 4, for example), without lifting their finger.

During a raid, or for a member who has just failed, the Activity can serve a more demanding challenge. Each challenge also checks the member's gesture: a path that is too perfect, replayed or produced by a script is spotted, even when the piece lands in the right place.

<details>
<summary>All cases: failed puzzle, bot, review by the team, consent refused</summary>

- **Failed puzzle:** each failure uses up an attempt, and the planned sanction applies when attempts run out. The Activity first announces the outcome to the member, then the sanction is applied.
- **Success:** the member is verified when they leave the success screen. If they click "**Verify**" in the meantime, their validation applies right away instead of relaunching the Activity.
- **Bot:** a captcha solved by an automated tool is sanctioned right away, as when attempts run out: kick, jail or block depending on your setting.
- **Review by your team:** when in doubt, the member stays blocked at the entrance, with no countdown running, and your team receives an automatic captcha report. It arrives in the [reports](./reports.md) channel, otherwise in the [captcha logs](#logs), otherwise in the server logs. Once the report is taken over, it offers "**Let in**", "**Link to another member**" (with the [Identity Update](#activity-alts)) and "**Refuse**", which applies your captcha failure action (kick, jail or block): the sanctions menu is not shown there.
- **Jail after attempts run out:** this jail has no duration and also opens a review report. "**Let in**" lifts the jail and verifies the member; otherwise, sanction them.
- **Consent refused:** if the [consent](#consent) step is shown and the member refuses to have their device checked, they get the failure action as after attempts run out (kick, jail or block).
- **Data erasure:** a member can request the erasure of their verification data at [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). They then take the captcha again, and their sanctions remain.

</details>

### If the Activity does not open {#fallback}

On some devices, the Activity does not launch. After a few seconds, the member then receives a "**Verify in browser**" button: the same verification opens in their browser, where they sign in with Discord. The link goes through Discord's proxy, so RaidProtect does not see their IP address there either. If the page does not open either, a new click on "**Verify**" sends the same link again.

### The keypad in Discord {#keypad}

Some members hesitate to open an Activity, which they mistake for a scam. You can offer them instead a captcha that stays entirely in Discord: in the "**State**" selector, choose "**Keypad in Discord (not recommended)**".

- The "**Verify**" button sends the member, as an ephemeral message, an image with a 5-character code (digits and letters from A to F) and a 16-key keypad, shuffled for each captcha. "**Erase**" restarts the input.
- The code is checked once complete. A wrong code costs an attempt, with the same [attempts and the same failure action](#difficulty) as the puzzle.
- On success, the member sees how long until they get access to the server (about fifteen seconds) and can click "**Receive sanction notifications**" to add RaidProtect to their account: they will be notified of a sanction even after leaving the server.
- The "**Verification System**" message stays the same, and the [team test](#test-mode) serves the keypad: only the result is shown, nothing is applied.

:::warning Why not recommended?
The keypad does not spot alt accounts, and a bot solves it more easily than the Activity. The Captcha screen reminds you of this under the state. Keep the Activity, unless your members really refuse it.
:::

Switching from the Activity to the keypad, or the other way around, keeps the captcha message in place. The [Activity consent](#consent) does not apply to the keypad: its selector disappears from the screen.

### Privacy: no IP address {#privacy}

RaidProtect does not retrieve the IP address of members who take the captcha, and the Activity tells the member so itself.

- **Device check:** to spot automated tools and alt accounts, the Activity checks the member's device. What we collect is used to recognize a device we have already seen, not to know who uses it. The step that informs the member and asks for their consent is set with the [consent](#consent).

<details>
<summary>What RaidProtect collects, and what it does not</summary>

- **In Discord, with no external website:** the Activity opens in Discord, and its traffic goes through Discord's proxy, which does not pass the member's IP address on to us. We never see it, so we can neither keep it nor compare it. This is also true of the [verification in the browser](#fallback). The bot itself does not receive it either: Discord does not give it to any bot.
- **Your team only sees the result:** success, failure, review or alt account link, never the device's characteristics.

</details>

A member can request the erasure of their verification data at [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). To understand the different ways to verify members, read our article on [captcha and verification on Discord](/en/learn/captcha-discord).

### Alt accounts spotted by the captcha <span className="badge-experiment">Experiment</span> {#activity-alts}

With the [Identity Update](./alt-accounts.md), the Activity also spots newcomers who are probably run by the same person as a member of your server:

<details>
<summary>Certain link, probable link, link not applied: what happens in each case</summary>

- **Certain link:** the accounts are linked automatically in [`/alt`](./alt-accounts.md#alt). The captcha logs flag it, with "**Unlink**" and "**Kept linked**" in the account's “...” menu. If the group is sanctioned, or if [One account per person](./alt-accounts.md#single-account) holds back its secondary accounts, the newcomer receives the group's sanction or goes into quarantine.
- **Probable link:** if [One account per person](./alt-accounts.md#single-account) is on, the member goes to review. "**Link to another member**" links them in `/alt` and lets them in; if no account was spotted, a window asks you to choose the member ("**Account already on the server**"). Otherwise, the member gets in, and your team receives a [duplicate account alert](./alt-accounts.md#alerts): each probable account has its own row there, with "**Link**" and "**Kept unlinked**" in its “...” menu. A choice settles the row and names who did it; the alert is handled when all its rows are.
- **Certain link not applied:** nothing is linked automatically if an account in the group is on the server team, if the newcomer is linked to several `/alt` groups, or if both accounts already have their own group (two groups are never merged automatically). The link is then suggested to you in the same way.

</details>

Only accounts from your server are shown to you: nothing is said about other servers. The confidence at which the team is alerted, and the one at which the captcha links on its own, are set in the [duplicate account alerts](./alt-accounts.md#alerts).

<ExperimentCard title="Identity Update">

Alt account detection is part of the **Identity Update**, in experimentation: it is not yet available on all servers.

</ExperimentCard>

## 🚪 How to configure the captcha? {#config}

Setting up the captcha is quick and easy.

1. Run the [`/settings` command](../setup.md#settings).
2. Open the "**Arrivals**" tab.
3. Click "**Configure**" next to "**Captcha**".
4. Choose the channel where captchas will be completed or use the "**Create one for me**" button.
5. Click "**Enable**". The **@Unverified** role is created and its permissions are set in all channels.

The captcha starts triggered **Always**, with 3 attempts, 30 seconds to solve the puzzle and no delay before kick. You then adjust each setting from the Captcha screen, whose order the following sections follow, from top to bottom.

<Settings start="captcha" />

### State {#display-mode}

The "**State**" selector turns the captcha on or off:

| Choice | Effect |
|---|---|
| "**Enabled**" | The "**Verification System**" message is posted in the channel, and newcomers take the captcha according to its [trigger](#trigger). |
| "**Keypad in Discord (not recommended)**" | Like "**Enabled**", but the challenge is a code to type on a [keypad in Discord](#keypad), without the Activity. |
| "**Disabled**" | No more verification: newcomers access the server directly. Your configuration is kept. |
| "**Delete**" | Erases the configuration and the verification role. RaidProtect asks you for confirmation. |

:::tip
To make the captcha discreet outside raids, set its [trigger](#trigger) to **Automatic** rather than disabling it.
:::

### Trigger {#trigger}

The "**Trigger**" selector chooses when newcomers take the captcha:

| Trigger | When the captcha applies |
|---|---|
| **Always**, default | On every arrival, unconditionally. |
| **Automatic** | Only during a raid or a high DISCON level. Other newcomers enter directly. |
| **Smart** | Like Automatic, plus accounts that look suspicious. |

With **Automatic**, the captcha applies during a raid only if [Auto RaidMode](./raid-mode.md#action) is set to "**Send to the captcha**" or "**Captcha frozen during the raid**", and during a [DISCON](./discon.md) alert from level 3.

The **Smart** trigger evaluates each newcomer's profile. A member approved by hand by your team is never considered suspicious.

### Channel and role {#channel}

- **Verification channel:** the "**Edit**" button changes the channel where the "**Verification System**" message is posted. An alert icon is shown there when the channel has a problem, see the [screen alerts](#alerts). The same screen also chooses the channel for the [captcha logs](#logs).
- **Role of members being verified:** the **@Unverified** role, created on activation. It cannot be changed from the screen, but you can rename it in the server settings.

### Difficulty {#difficulty}

The "**Difficulty**" row sums up these settings. Click "**Edit**" next to it to change them in a window.

<SettingsModal name="captchaDifficulty" />

| Setting | Values | Default |
|---|---|---|
| "**Attempts**" | 1 to 10 attempts | 3 attempts |
| "**Attempts exhausted**" | "**Attempts exhausted: Kick**", "**Attempts exhausted: Jail**" or "**Attempts exhausted: Block 10 min**" | Kick |
| "**Resolution Time**" | Disabled, 15, 30 or 45 seconds, 1, 2, 3 or 5 minutes: the time given to solve the puzzle, counted from the first challenge | 30 seconds |
| "**Challenges offered**" | "**Puzzle**" (drag the piece to its place) and "**Connect the dots**", at least one: each new challenge is drawn at random among the checked ones. Only with the Activity | Both |

:::info
The "**Attempts exhausted: Jail**" choice puts the member in [jail](./sanctions.mdx#jail) instead of kicking them. This requires a Jail Role configured in the "**Moderation**" tab > "**Sanctions**". The "**Attempts exhausted: Block 10 min**" choice keeps the member on the server: they wait 10 minutes, then start over with fresh attempts.
:::

:::note
Whichever action you choose, a second exhausted cycle of attempts within 24 hours locks the captcha for 24 hours: see the [24-hour lock](#lock).
:::

:::tip Example setup
For a community server open to everyone, keep the **Always** trigger, 3 attempts and 30 seconds, with "**Attempts exhausted: Block 10 min**": a real member who makes a mistake tries again quickly, while a script wastes its time. For a more closed server, mostly joined by invitation, prefer the **Automatic** trigger: the captcha only applies during a raid or a high DISCON alert, depending on [Auto RaidMode](./raid-mode.md#action).
:::

### Unverified reminder <span className="badge-premium">Premium</span> {#reminder}

A member who hasn't solved the captcha often forgets about it. With [Premium](/en/premium), RaidProtect reminds them: on the chosen days, it mentions the **@Unverified** role in the captcha channel, then deletes its message one to two seconds later. Every member who hasn't solved it gets a notification that brings them back to the captcha, and the channel keeps no trace.

Click "**Reminder**", next to the "**Unverified reminder**" row, to set it in a window:

| Setting | Values |
|---|---|
| "**Frequency**" | "**Every day**", or every 2 to 7 days |
| "**Slot, in the server's time zone**" | a 3-hour range, from "**Between 0:00 and 3:00**" to "**Between 21:00 and 0:00**" |
| "**Except these days**" | the days of the week when the reminder is not sent, for example the weekend |

The sending time changes each day within the slot, based on the [server's time zone](./transparency.md#recap-schedule). Nothing is sent if no member has the **@Unverified** role. If RaidProtect can't write in the captcha channel, the "**Unverified reminder**" row shows an alert and names the missing permissions.

### 24-hour lock on a second failure {#lock}

Each exhausted cycle of attempts is recorded on the member, even if they leave the server afterwards; a member who leaves after a failed attempt is counted too. A **second failure within 24 hours** locks the captcha for 24 hours: the member can no longer try again, even by leaving and rejoining the server.

- With the "**Block**" action, the block is extended until the end of the lock, and the failure log says so.
- Passing the captcha clears the lock.
- Nothing to configure: the lock applies to every server that uses the captcha, and only concerns that server.

### Delay before kick {#timeout}

The "**Time before kick**" selector offers "**Disabled**" (default), 5, 15 or 30 minutes, 1 hour, or a "**Custom value**" from 30 seconds to 1 hour, up to 24 hours with [Premium](/en/premium). This delay is counted from the member's arrival: if they are not verified in time, they get your failure action (kick, jail or block). The deadline survives a bot restart.

:::warning
With the delay disabled, unverified accounts stay on the server and can DM your members. Set a delay, or close DMs with the [DM Lock](./dm-lock.mdx). Beyond 15 minutes, the screen also asks you to enable the DM Lock: during this whole delay, unverified accounts stay on the server.
:::

:::tip Which delay to choose?
A delay of 15 to 30 minutes gives a real member time to come back to Discord and pass the captcha, while clearing out accounts that will never come back.
:::

### Activity consent {#consent}

Before the puzzle, the Activity can show a step that informs the member about the data collected and asks for their consent. The "**Activity consent**" selector chooses who it is shown to:

| Choice | Who the step is shown to |
|---|---|
| "**EEA members**", default | Members of the European Economic Area, and those whose country is unknown, treated as EEA members. |
| "**Everyone**" | All members, whatever their country. |

A member who refuses gets your failure action, as after attempts run out.

### Logs {#logs}

If your server is popular, captcha-related logs can clutter your main logs channel. To send them to another channel, click "**Edit**" next to the verification channel, then choose one in "**Captcha logs**", under that channel. With no channel chosen, they go to the server's logs channel. You can also find this setting in the "**Utilities**" tab > "**RaidProtect logs**", on the "**Captcha**" line.

### Captcha screen alerts {#alerts}

The Captcha screen displays boxes when something prevents verification from working properly:

<details>
<summary>The four possible alerts and how to fix them</summary>

- **Channel invisible on arrival:** the verification channel is not in any default channel of Discord's Onboarding Process. Click "**Move into** _category_" or "**Create a new category**" so that we fix it, or follow the [Onboarding Process guide](../guides/onboarding.md).
- **@Unverified role leaks:** roles given by Discord's Onboarding Process at the same time as **@Unverified** bypass verification, the **@Unverified** role carries permissions, **@everyone** has the `ADMINISTRATOR` permission, or channels remain visible to members being verified (or in jail). The "**Fix**" button closes the channels concerned. If this is intended, "**Mark as OK**" keeps the alert off, like the [audit](./audit.md#ignore) exceptions.
- **High verification level:** this Discord level makes members wait 10 minutes before they can write. The captcha already filters entry: the recommended level with the captcha is **Medium**.
- **Missing permissions:** RaidProtect needs `KICK_MEMBERS` and `MANAGE_ROLES`.

</details>

Once the problem is fixed, click "**Refresh**".

### Testing the captcha {#test-mode}

There is nothing to enable: an already verified team member (the owner, or a member with the **Administrator** or **Manage Server** permission) can always click "**Verify**" to redo the captcha. Attempts and solving time apply as for a newcomer. Nothing is applied: the captcha log ("**Team test**") says what would have been done.

The "**Test the captcha**" button, at the top of the Captcha screen, also opens the Activity the same way (same permission required), including before a verification channel has been chosen.

## ✨ Additional features {#additional-features}

### Automatic role {#autorole}

The automatic role is no longer set in the captcha: it has joined the [Auto roles](./onboarding.md#autorole) of the "**Arrivals**" tab, which accept several roles. Your previous setting was carried over there automatically. When the captcha is active, these roles are given after the captcha is passed.

:::tip Give the member role after verification
Put the role that opens your channels in the auto roles: it is only given once the captcha is passed, so an account that has not been verified does not see your channels, if they are reserved for this role.
:::

### Send a member back to the captcha {#reverify}

An account looks suspicious to you after it joined, or was verified before you turned the captcha on? Send it back to the captcha:

- with the command ```/reverify (member) [reason]```;
- or with a right-click on the member: **Apps** → **Send to captcha**.

The member loses their roles, gets **@Unverified** and goes through the verification like a newcomer. If they pass, their roles are given back. If they fail, your failure rule applies (kick, jail or block), as does the [delay before kick](#timeout). The referral is recorded in their record as a "**Sent back to captcha**" sanction.

It requires the **Timeout Members** permission, and RaidProtect needs **Manage Roles** and **Kick Members**. The referral is refused for the server owner, for a member whose highest role is at or above yours, for a member already being verified, and for a member in jail: lift their jail first, otherwise passing the captcha would give back the access the jail takes away.

### Captcha bypass {#bypass}

Use the command: ```/bypass captcha [user]```

Replace `[user]` with the desired [identifier](../guides/id.mdx); that user will have 10 minutes to join the server without needing to solve the captcha. If the user is already present, the captcha will be resolved automatically. You can also use the command without specifying a user to see the current list of bypassed users.

:::tip Who is it for?
For a trusted person who needs to get in without waiting: a partner, a guest, a moderator you have just recruited. Tell them to join within 10 minutes of the command.
:::

## 🤝 Captcha and anti-raid, better together {#raid}

The captcha works with the other arrival protections:
- **[Auto RaidMode](./raid-mode.md#action):** with the "**Send to the captcha**" action, a wave's newcomers pass the captcha instead of being kicked. With "**Captcha frozen during the raid**", they wait behind the captcha and pass it after the wave.
- **[Minimum account age](./onboarding.md#minage):** the "**Hold at the gate**" action blocks an account that is too new on a captcha it can only solve once the age is reached.
- **[DISCON](./discon.md#captcha):** from level 4, the captcha is enabled if it is configured, even if you had disabled it. From level 3, it applies to all newcomers, whatever its trigger.

## Frequently asked questions {#faq}

### How long do members have to solve the captcha?

The member has 3 attempts by default (1 to 10) and 30 seconds by default to solve the puzzle (can be disabled, up to 5 minutes), counted from the first challenge. No kick delay is applied by default, but you can set one of up to 1 hour (24 hours with [Premium](/en/premium)).

### What happens if a member fails the captcha?

When they use up their attempts, they are kicked from the server, or put in jail or blocked for 10 minutes before they can try again if you chose that. Each exhausted cycle is recorded on the member, even if they leave the server, after a failed attempt as well as when attempts run out: if they fail a second time within 24 hours, the captcha is locked for 24 hours and they can no longer try again, even by leaving and rejoining. Passing the captcha clears the lock. See the [24-hour lock](#lock).

### Are unverified members kicked automatically?

Not on a new captcha: the delay before kick is disabled by default. Unverified members stay on the server without access to channels. Set a delay before kick, or close the server's DMs, to prevent them from writing privately to your members. With Premium, the [unverified members reminder](#reminder) prompts them to verify.

### What if a member cannot open the Activity?

They receive a link to do the same verification in their browser, by signing in with Discord. See [If the Activity does not open](#fallback).

### My members refuse to open the Activity, what can I do?

Switch the captcha's state to "**Keypad in Discord (not recommended)**": the challenge becomes a code to type on a keypad, without leaving Discord. The keypad is less secure than the Activity and does not spot alt accounts. See [The keypad in Discord](#keypad).

### Can the captcha be enabled only during a raid?

Yes. Set its trigger to **Automatic** and the Auto RaidMode action to "**Send to the captcha**" or "**Captcha frozen during the raid**". The rest of the time, newcomers enter directly.

### Does Discord Community need to be enabled to use the captcha?

No, the captcha works without Community. If it is enabled, check that the verification channel is among the default channels of the [Onboarding Process](../guides/onboarding.md).

### Can I exempt a member from the captcha?

Yes, with the `/bypass captcha [user]` command. The member has 10 minutes to join without solving the captcha, and if they are already present, the captcha is resolved automatically.

### Can I rename the @Unverified role and the #verification channel?

Yes, you can rename them freely. Do not delete them, as RaidProtect needs them to run the captcha and configures their permissions automatically.
