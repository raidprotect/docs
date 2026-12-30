---
title: "Discord HoneyPot: the trap channel against spammers"
heading: "HoneyPot: a trap channel against spammers"
sidebar_label: HoneyPot
description: "Create a trap channel on your Discord server: hacked accounts and spam bots that write in it are sanctioned, and their messages deleted."
keywords: ["trap channel", "bot trap", "bait channel", "honey pot", "catch spambots"]
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

A [hacked account](/learn/token-grabber) or a spam bot often posts the same message in every channel of a Discord server. RaidProtect's **HoneyPot** uses this to catch it: it is an anti-spam trap channel where **[nobody should write](/learn/honeypot-warming)**. Your real members avoid it, and those who post there anyway are sanctioned automatically.

<HoneypotMockup />

<InBrief>

- <BotIcon name="HoneyPotWhite" />**What it does:** catches [hacked accounts](/learn/hacked-account) and bots that spam links or text.
- <BotIcon name="Sanctions" />**By default:** once enabled, it applies an immediate softban.
- <BotIcon name="Settings" />**Where to set it:** <SettingsPath to={['Protection', 'HoneyPot']} />

</InBrief>

## <BotIcon name="HoneyPotWhite" />How does the trap channel work? {#working}

When you enable the HoneyPot, RaidProtect creates a text channel **at the very top of your server**, with a clear, randomly picked name. This channel has three characteristics:

- **Anyone can write in it**, including members who have not yet passed the captcha and those who have the [Jail role](./sanctions.mdx#jail). This is intentional: a hacked account or a bot must not be able to avoid the trap.
- **A warning message** ("DO NOT SEND A MESSAGE HERE") is posted when the channel is created, with a "**Translate**" button so everyone can read it in their own language.
- **A flagged accounts counter** appears as a button next to "**Translate**" as soon as the first account is caught.

As soon as a member posts in this channel:

1. RaidProtect applies the **sanction you chose** (ban, softban, kick, timeout or jail), without sending them a private message.
2. The **messages sent by this member in the last 10 minutes** are deleted across the whole server, to stop the spam if it has already spread to other channels.
3. The action is added to the automatic moderation logs (reason: *Spam via compromised user account*).

If you chose a [delay before sanction](#grace), the member first gets a chance to say it was a mistake.

## <BotIcon name="Settings" />Set up the HoneyPot {#config}

1. Run the [`/settings` command](../setup.md#settings).
2. Open the "**Protection**" tab.
3. Click "**Configure**" next to "**HoneyPot**".
4. Click "**Enable**" at the top right: RaidProtect creates the channel, sets up the permissions and posts the warning message.

<Settings start="honeypot" />

Once the channel is created, you can:

- **Regenerate channel** (button next to "**HoneyPot channel**"): deletes the old channel and creates a new one, with a new name. Useful if you suspect a member has shared the trap channel's name to help other accounts avoid it.
- **Disable** (switch at the top right): deletes the channel and turns off the feature.

:::warning Required permissions
RaidProtect needs the `Manage Channels` and `Ban Members` permissions. Without them, an error box is displayed and the buttons stay grayed out.
:::

### Open the screen with /honeypot {#command}

The `/honeypot` command opens this screen directly, without going through `/settings`.

<Command name="/honeypot" />

### Choose the sanction {#sanction}

<SettingsPath to={['Protection', 'HoneyPot', 'Applied sanction']} />

By default, the HoneyPot applies a **Softban**. It is a good compromise: it cleans up the messages and removes the hacked account, but its legitimate owner can come back once the account is secured. Other [sanctions](/learn/discord-sanctions) are available:

| Sanction | Effect | Durations offered | Availability |
|---|---|---|---|
| **Ban** | Removes the member from the server and deletes their recent messages. Temporary (1 day by default). | Permanent, 1 day, 7 days, 30 days | Free |
| **Softban** | Bans then unbans: deletes the messages, but the member can come back | None | Free |
| **Kick** | Removes the member, who can freely come back | None | <PremiumTag /> |
| **Timeout** | Stops the member from speaking for a chosen time (28 days at most without a Mute role) | 5 minutes, 1 hour, 1 day, 28 days | <PremiumTag /> |
| **Jail** | Gives the [Jail role](./sanctions.mdx#jail) configured on your server | Permanent, 1 hour, 1 day, 7 days | <PremiumTag /> |

For sanctions with a duration, choose it in the "**Duration**" selector (1 day by default), or "**Custom value**" to enter your own (for example `5m`, `1h`, `2d`; minimum 1 minute). The selector is grayed out for Softban and Kick.

A **permanent** Ban or Jail does not lift on its own. If you change sanction, the chosen duration is kept when it remains possible (a permanent one does not carry over to a Timeout).

Only **Ban** and **Softban** let Discord natively delete the hacked account's messages **everywhere on the server** in one go.

<PremiumCard only>

For the other sanctions (Kick, Timeout, Jail), RaidProtect deletes the messages itself.

</PremiumCard>

:::info When the sanction changes
- A **Jail** without a configured role becomes a **Timeout**. The selector indicates it below the sanction.
- If your server has a [Mute role](./sanctions.mdx#mute), a timeout longer than your [mute threshold](./sanctions.mdx#mute-threshold) goes through this role.
- If your server loses Premium, a Premium sanction automatically goes back to **Softban** on the next trigger.
:::

### Delay before sanction {#grace}

<SettingsPath to={['Protection', 'HoneyPot', 'Delay before sanction']} />

A member acting in good faith can write in the HoneyPot by mistake. The **delay before sanction** gives them time to report it before being sanctioned. Choose "**Immediate sanction**" (default) or "**Ask first, sanction after**" 30 seconds, 1 minute, 2 minutes or 5 minutes.

With a delay:

- the message is **removed** and the member is **mentioned** in the trap channel, with the "**It was a mistake**" button;
- only this member can click the button. If they click in time, no sanction is applied;
- without a click before the end of the delay, the sanction applies.

:::info
A spam bot generally posts the same text everywhere. An account that posts the **same message** elsewhere is sanctioned **right away**, without waiting.
:::

### Ignored members {#ignore}

<SettingsPath to={['Protection', 'HoneyPot', 'Ignored members']} />

Choose **who is not sanctioned** when a message is posted in the HoneyPot:

- "**Nobody (except non-moderable members)**" *(default)*: everyone gets sanctioned, even staff. Only members the bot cannot moderate (role higher than RaidProtect's) are automatically spared.
- "**Staff (Admin / Manage Server / Manage Channels)**": members with the `Administrator`, `Manage Server` or `Manage Channels` permission are not sanctioned.
- "**Members ignored by Antispam**": RaidProtect reuses the ignored roles and members of the [Anti-spam](./anti-spam.mdx#ignore). If this list is empty, members with the `Administrator`, `Manage Server` or `Manage Messages` permission are ignored.

In all cases, RaidProtect **never sanctions itself or other bots**: bots do not trigger the HoneyPot.

## <BotIcon name="ScamLens" />HoneyPot and ScamLens: who does what? {#scamlens-combo}

**[ScamLens](./scam-images.md)** is RaidProtect's anti-scam. It is active by default on your server, with no configuration: it analyzes images, deletes those that are known scams (crypto, fake giveaways, fake casino promos) and sanctions the compromised account, with very high reliability.

For image scams, ScamLens is therefore more than enough. The HoneyPot complements it if you want maximum security and to block **other types of spam**. When both are active:

- **ScamLens goes first.** If the image posted in the HoneyPot is already known, ScamLens deletes the message and sanctions the compromised account; the HoneyPot sanction does not apply on top. If ScamLens deletes the message without sanctioning, the HoneyPot sanctions right away, with no [delay](#grace).
- **The HoneyPot takes over** for everything else: new images not yet known, link spam, mass mentions, text raids, bots.
- **Every new image caught by a HoneyPot enriches ScamLens**, which can then block it across all protected servers.
- **ScamLens follows your HoneyPot**: as long as you give it no setting of its own, it applies your HoneyPot's [sanction and duration](./scam-images.md#config).

## Frequently asked questions {#faq}

### How do I block spam bots on Discord?

Enable the HoneyPot in `/settings`, Protection tab: a bot that posts in every channel also writes in the trap channel, and it is sanctioned automatically. The [anti-spam](./anti-spam.mdx) handles members who send too many messages in the other channels, and [ScamLens](./scam-images.md) handles scam images.

### How do I create a HoneyPot channel on Discord?

You do not have to create the channel yourself. Run the `/honeypot` command, then click "**Enable**": RaidProtect creates the trap channel at the top of the server, sets its permissions and posts the warning message there.

### Is the HoneyPot free?

Yes. The trap channel is free, with Softban or Ban as the sanction. Kick, Timeout and Jail are reserved for [Premium](/premium) servers.

### Is the HoneyPot useful if I already have ScamLens?

For image scams, ScamLens is more than enough: it is active by default and detects, deletes and sanctions them on its own. The HoneyPot is mainly useful for blocking the other types of spam, such as link spam, text raids and bots.

### Which sanction does the HoneyPot apply?

A Softban by default. You can choose another sanction: Ban and Softban are free, while Kick, Timeout and Jail are reserved for Premium servers. The HoneyPot's Ban lasts 1 day by default, a duration you can change.

### A member wrote in the HoneyPot by mistake, what should I do?

Enable the delay before sanction: the message is removed, the member is mentioned and has 30 seconds to 5 minutes to click "**It was a mistake**". If they click in time, they are not sanctioned. An account that posted the same message elsewhere is, however, sanctioned right away.

### Are staff members sanctioned if they write in the HoneyPot?

It depends on the "**Ignored members**" option. By default, everyone is sanctioned, even staff. RaidProtect never sanctions itself, and bots never trigger the trap.

### What happens to the messages of an account caught by the HoneyPot?

On top of the sanction, the messages sent by that member in the past 10 minutes are deleted across the whole server, to stop the spam if it has already spread to other channels.
