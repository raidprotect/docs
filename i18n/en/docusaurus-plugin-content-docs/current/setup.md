---
title: "Install the RaidProtect Discord bot on your server"
sidebar_label: Installation
description: "Install RaidProtect on your Discord server in minutes: the /setup wizard turns on the recommended protections, /settings adjusts the rest."
keywords: ["setup", "install", "invite the bot", "add the bot", "configure", "get started", "first time"]
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Install RaidProtect on a Discord server","description":"Install and configure the RaidProtect protection bot with the /setup and /settings commands.","step":[{"@type":"HowToStep","position":1,"name":"Run /setup","text":"Type /setup in a channel where the bot is active to open the installation wizard."},{"@type":"HowToStep","position":2,"name":"Choose the protections","text":"Go through the General, Arrivals, Protection and Moderation sections. The protections recommended for your server are already checked: adjust them."},{"@type":"HowToStep","position":3,"name":"Confirm the summary","text":"The bot shows a summary of what it will create, change and set. Click \"Install\" to apply it."},{"@type":"HowToStep","position":4,"name":"Adjust with /settings","text":"Use /settings at any time: the dashboard groups the settings into five tabs, General, Arrivals, Protection, Moderation and Utilities."}]}).replace(/</g, '\\u003c')}</script>
</Head>

Did you just add RaidProtect to your Discord server? Two commands are enough to set it up: [`/setup`](#install) installs the recommended protections in one go, and [`/settings`](#settings) lets you adjust everything afterwards, whenever you want. The bot isn't on your server yet? [Invite it](https://raidprotect.bot/invite) first.

## <BotIcon name="Info" />Where to start {#etapes}

For a server starting from scratch, follow this order:

1. **Check the bot's position.** RaidProtect needs the **Administrator** permission and a role at the level of your administrators': it can't sanction members [placed above it](#hierarchy).
2. **Run [`/setup`](#install)** and choose the protections to install. RaidProtect creates the logs channel and the channels and roles it needs, after showing you a summary.
3. **Set up arrivals** in the "**Arrivals**" tab of [`/settings`](#settings): the [captcha](./features/captcha.md), [Auto RaidMode](./features/raid-mode.md) and the [welcome of new members](./features/onboarding.md).
4. **Set up sanctions** in the "**Moderation**" tab: the [Jail and Mute roles](./features/sanctions.mdx). RaidProtect's [logs channel](./features/moderation.mdx#logs) is checked in the "**Utilities**" tab.
5. **Set up the [anti-spam](./features/anti-spam.mdx)** in the "**Protection**" tab: a preset is enough to get started.

:::info Discord Community
Only a few settings require Discord's [Community mode](./guides/community.md), such as Auto RaidMode's invite blocking and the [DM lock](./features/dm-lock.mdx). The captcha works without it.
:::

## <BotIcon name="Succeed" />Install the protections with /setup {#install}

<Command name="/setup" />

The wizard guides you section by section. Nothing is created or changed before the final summary, except the language, which applies as soon as you choose it.

### Follow the wizard {#recommended}

<Settings start="setup:0" />

1. <Anchor id="wizard" />Run the `/setup` command. If RaidProtect is missing permissions, or if roles are placed above its own, the wizard tells you. When a "**Check again**" button appears, fix the issue then click it.
2. Go through the **General**, **Arrivals**, **Protection** and **Moderation** sections with "**Next**". In each one, check the protections you want. To see everything on a single screen, click "**Condensed view**".
3. Click "**Continue**" to display the summary of what will be created, changed or set.
4. Click "**Install**" to apply it.

The wizard already checks the protections recommended for your server, based on its size, whether it is public, a community or has a tag, and tells you why. Here is what each section offers, and with which starting setting:

| Section | Protection | Starting setting |
|---|---|---|
| **General** | Server [language](./language.md) | Your Discord server's language |
| | [Prefix commands](./guides/prefix.md) | Prefix `?` |
| **Arrivals** | [Auto RaidMode](./features/raid-mode.md) | 10 members in 10 seconds |
| | [Captcha](./features/captcha.md) | `#verification` channel and `@Unverified` role |
| | [Minimum account age](./features/onboarding.md#minage) | 6 hours |
| | [Welcome message](./features/onboarding.md#welcome-message) | In the channel of your choice |
| **Protection** | [Anti-spam](./features/anti-spam.mdx) | Enabled |
| | [Other servers](./features/automod.md#servers) | Deletes invites to other servers |
| | [HoneyPot](./features/honeypot.md) | One trap channel |
| | [Preventive slowmode](./features/slowmode.md) <PremiumTag /> | On the channel of your choice |
| | [DM lock](./features/dm-lock.mdx) | Enabled |
| **Moderation** | [Reports](./features/reports.md) | Enabled |
| | [Tag Role](./features/tag-role.md) | `@Tag` role |

The [DISCON](./features/discon.md) is also explained in the wizard: it is always active, there is nothing to install. The [automatic roles](./features/onboarding.md#autorole), however, aren't in it: set them in the "**Arrivals**" tab of `/settings`.

### What RaidProtect changes on your server {#changes}

On top of the protections you chose, the installation:

- **creates the `#raidprotect-logs` channel** if it doesn't exist, visible to administrators and to the person who added the bot;
- **removes dangerous permissions from `@everyone`**: Administrator, Ban, Kick, Manage Server, Channels, Roles, Messages, Webhooks and Threads, Mention `@everyone`, Timeout.

At the end, a preview of the [security audit](./features/audit.md) shows you what can still be improved. Shortcuts let you test the captcha, customize the welcome message or open all the settings.

### Run /setup again later {#rerun}

You can run `/setup` again on a server that is already configured, or to resume a failed step. Active protections are already checked and aren't redone: the captcha panel in place and the DM lock already active are kept.

:::warning Turning off a protection
Unchecking a protection in `/setup` doesn't turn it off. To turn it off, go through [`/settings`](#settings).
:::

## <BotIcon name="Settings" />Change the configuration with /settings {#settings}

<Command name="/settings" />

This command opens RaidProtect's dashboard, in a temporary message visible only to you.

### The dashboard {#menu}

Explore it below, the buttons are clickable:

<Settings start="home:arrivals" />

Each row shows the setting's current value and a button: "**Configure**" opens a dedicated screen, "**Edit**" opens an input window. Every change applies immediately.

| Tab | What you set there |
|---|---|
| **General** | [Language](./language.md), [prefix commands](./guides/prefix.md), [permissions](./guides/prefix.md#permissions), server [time zone](#timezone) and [role hierarchy](#hierarchy) |
| **Arrivals** | [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [minimum account age](./features/onboarding.md#minage), [automatic roles](./features/onboarding.md#autorole) and [welcome message](./features/onboarding.md#welcome-message) |
| **Protection** | [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [Automod](./features/automod.md) ([image filter](./features/scam-images.md), [links](./features/automod.md#links), [other servers](./features/automod.md#servers) and [file extensions](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [preventive slowmode](./features/slowmode.md), [Authentication Manager](./features/authentication-manager.mdx) and [DM lock](./features/dm-lock.mdx) |
| **Moderation** | [Sanctions](./features/sanctions.mdx), [moderation policies](./features/sanctions.mdx#escalation), [linked accounts](./features/alt-accounts.md) (Identity Update, an experiment reserved for Premium servers), [server logs](./features/logs.md), [reports](./features/reports.md) and [transparency](./features/transparency.md) |
| **Utilities** | [Backups](./features/backup.md), [Tag Role](./features/tag-role.md), [channel lock](./features/channel-lock.md), [on-duty role](./features/moderation.mdx#onduty), [RaidProtect logs](./features/moderation.mdx#logs) and message caching |

Screens reserved for [Premium](/premium) can still be viewed. After an update, a **New** badge flags the settings that just arrived for two weeks, along with their tab until you open it.

<details>
<summary>A button is grayed out or an action is refused</summary>

`/settings` opens even if RaidProtect doesn't have the **Manage Channels** or **Manage Roles** permissions. Each action that needs them ("**Create one for me**", enabling the captcha or choosing its channel, the HoneyPot, jail or reports channel) then refuses and names the missing permissions.

On the captcha screen, the channel selector and the "**Create**" and "**Enable**" buttons are grayed out until RaidProtect has **Kick Members** and **Manage Roles**.

</details>

### Role hierarchy {#hierarchy}

Discord only lets a bot manage roles placed below its highest role. If a role is above RaidProtect, the bot can neither give it, remove it, nor sanction a member who has it. The "**Hierarchy**" screen shows you the roles concerned:

<SettingsPath to={['General', 'Hierarchy']} />

Click "**Check**".

<Settings start="hierarchy" />

The screen gives the position of RaidProtect's highest role, then:

- **Settings that cannot work**: the roles above RaidProtect that it still has to give or remove, such as the jail role or an automatic role, with the setting that uses them.
- **Roles above RaidProtect**: each with its member count. RaidProtect cannot sanction these members.
- **Roles managed by an integration**: those of a bot, boosts or a subscription. Nobody gives them by hand; above RaidProtect, they only prevent it from sanctioning the members who have them.

**To fix it**, open Server Settings > Roles and drag RaidProtect's role above the roles it must manage. Then click "**Check again**". "**How to move RaidProtect up**" recalls these steps.

:::info
You can only move a role below your own highest role, unless you are the server owner.
:::

### Time zone {#timezone}

<SettingsPath to={['General', 'Timezone']} />

It is used for everything RaidProtect posts at a fixed time, such as [transparency recaps](./features/transparency.md#recaps). Click "**Edit**", then choose your UTC offset, or enter a time zone identifier like `Europe/Paris` so daylight saving time is handled automatically. With no setting, the server is in UTC.

### Reset a setting {#reset}

Open the setting in `/settings`, then click "**Reset**". It is reset right away, with no confirmation. Only destructive actions, like deleting the captcha, ask you to confirm.

### Customize the bot <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

The "**Customize**" button, at the bottom of the dashboard, changes RaidProtect's appearance on your server: nickname, avatar, banner, font, effect and nickname colors.

Accepted images are PNG, JPEG, GIF or WebP, up to 10 MB. If Premium ends, the avatar, the banner and the nickname style go back to RaidProtect's; the nickname is kept.

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />Which config for your server? {#quelle-config}

The `/setup` wizard already covers the essentials. To go further, or to prepare your installation with an AI, start from what worries you:

| Your problem | What to set |
|---|---|
| [Raids](/learn/discord-raid): waves of accounts joining all at once | [Auto RaidMode](./features/raid-mode.md) blocks or filters arrivals for the duration of the attack. The [DISCON](./features/discon.md) lets you harden the whole server in one click. |
| [Spam](/learn/spam-discord), ads, scam links | The [anti-spam](./features/anti-spam.mdx) sanctions automatically. The [HoneyPot](./features/honeypot.md) traps spam accounts. |
| [Bots](/learn/self-bot) joining in bulk | The [captcha](./features/captcha.md) makes every newcomer prove they are human. The [minimum account age](./features/onboarding.md#minage) keeps out accounts created the day before. |
| Image scams (fake giveaways, phishing) | The [image filter](./features/scam-images.md) detects and deletes them. |
| A risk of a [nuke](/learn/discord-nuke) or hijacked staff accounts | Apply [least privilege](/learn/least-privilege) and use the [Authentication Manager](./features/authentication-manager.mdx). |
| A community that can help you moderate | Enable [reports](./features/reports.md). |

Then adjust the [sanctions](./features/sanctions.mdx) (kick, timeout, ban, jail) to fit your server.

A configuration problem? Check the [malfunctions](./guides/malfunctions.md) or join our [support server](https://raidprotect.bot/discord).

## Frequently asked questions {#faq}

### How do I add RaidProtect to a Discord server?

[Invite RaidProtect](https://raidprotect.bot/invite) from our official website, give it the Administrator permission, then run `/setup`. Copies of the bot circulate under the same name: don't use any other link.

### Who can use /setup and /settings?

Both commands are reserved for the server's administrators.

### Why does RaidProtect need the Administrator permission?

It lets it moderate all your channels automatically. Also place its role at the level of your administrators': Discord doesn't let it sanction a member whose role is above its own.

### How do I turn off a RaidProtect feature?

Open `/settings`, go to the feature's tab and turn it off. Running `/setup` again and unchecking the protection isn't enough.
