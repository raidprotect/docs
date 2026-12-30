---
title: "Alt accounts on Discord: spot and sanction them"
heading: "Alt accounts: spot and sanction them"
sidebar_label: Alt Accounts
description: "Spot alt accounts on your Discord server, link them with /alt and stop a banned member from coming back with a second account."
keywords: ["alt account", "second account", "multiple accounts", "ban evasion", "bypass a ban", "banned user came back", "alts"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

You ban a member from your Discord server, and they come back the next day with a second account. RaidProtect's **alt accounts** let your team declare that several accounts belong to the same person. The [sanctions](./sanctions.mdx) of one then extend to the others.

<ExperimentCard title="Identity Update">

The **Identity Update** is an experiment reserved for <PremiumTag /> servers.

</ExperimentCard>

<InBrief>

- <BotIcon name="User" />**What it does:** links the accounts of the same person, so they cannot get around their sanctions.
- <BotIcon name="Alert" />**By default:** at the captcha, a probable alt account alerts your team; the bot only links on its own the accounts with "**Strong**" confidence.
- <BotIcon name="Settings" />**Where to set it:** <SettingsPath to={['Moderation', 'Duplicate accounts']} />

</InBrief>

## <BotIcon name="User" />How do alt accounts work? {#working}

A **group** gathers the accounts your team considers to be the same person. Groups are specific to your server: nothing is shared with other servers. An account joins a group in two ways:

- **By your team**, with the [`/alt` command](#alt).
- **By the captcha**: the [captcha Activity](./captcha.md#activity-alts) can link on its own two accounts it is sure are the same person, or [alert your team](#alerts) to a probable link. It relies on the device, [never on the IP address](#ip).

Once the accounts are linked:

- **Shared sanctions** <PremiumTag />: ban, kick, mute, jail and timeout extend to the other accounts of the group, according to the [mode](#modes) you choose for each sanction. The sanction stays in the name of the targeted account, the others receive its status. Timeouts and mutes applied by Discord's AutoMod extend too.
- **Shared removal**: removing the sanction of any one of the accounts removes it for all of them.
- **Grouped search**: [searching the sanctions](./sanctions.mdx#search) of an account also shows those of the other accounts in the group.
- **Logs**: links, removals and changes of main account are recorded in the [moderation logs](./moderation.mdx#logs). A sanction's log mentions the linked accounts with their username and, in embed format, carries a "**Linked accounts**" button that opens the sanctioned member's `/alt` panel.

A sanction **never** extends to accounts that moderate the server (Administrator, Manage Server, Ban Members, Kick Members or Timeout Members), to the owner or to bots.

**Limits:** none on the number of accounts per group or on the number of groups. A sanction extends to **10 linked accounts** at once: the next ones are sanctioned on their next message or when they arrive, and the button below the sanction sanctions them right away.

## <BotIcon name="Invite" />Link accounts with /alt {#alt}

<Command name="/alt [user] [other]" />

<Settings start="alt:panel" />

- **Without options**, the command displays the list of linked account groups on the server. The "**Link accounts**" button links two server members, or two accounts that are not on the server by their IDs.
- **With `[user]`**, it displays the group of this account, or this account alone if it is not linked to any other. Each account appears there with its status (banned from the server, on the server, not on the server, quarantined), the main account first.
- **With `[user]` and `[other]`**, it directly links the two accounts, declared as the same person.

Replace `[user]` and `[other]` with the mention or [ID](../guides/id.mdx) of the desired accounts. Bots cannot be linked. The buttons of `/alt` require the same permission as the command.

If one of the group's accounts is already banned, the linked accounts share a single ban <PremiumTag />. RaidProtect offers you "**Ban them too**" for the other accounts, "**Lift the ban**" of the banned account for all of them, or "**Later**" to decide afterwards.

### Manage a group {#manage-group}

From a group's panel, "**Link a member**" adds an account: a server member, or the Discord ID of an account that is not on the server. Each account also has its "..." menu:

- "**Main account**" makes it the account that stays when [One account per person](#single-account) is on.
- "**Open its /alt**" shows its panel.
- "**Remove from group**" breaks the link. A removed account is no longer treated as the same person, but if it was banned along with the group, it stays banned.

You can also find a member's linked accounts in the [`/modview` moderation view](./moderation.mdx#modview), with the "**Manage**" button.

## <BotIcon name="Settings" />Alt accounts configuration {#config}

1. Run the [`/settings` command](../setup.md#settings).
2. Open the "**Moderation**" tab.
3. Click "**Configure**" next to "**Duplicate accounts**".

<Settings start="alts" />

The screen opens on the [One account per person](#single-account) setting, followed by the linked account sanctions.

### Linked account sanctions <span className="badge-premium">Premium</span> {#modes}

<SettingsPath to={['Moderation', 'Duplicate accounts', 'Linked account sanctions']} />

<PremiumCard only compact>

For each sanction, choose how it extends to the group: click "**Edit**", then choose a mode for each one. The "**Set everything to…**" selector on the screen applies the same mode to all sanctions at once.

</PremiumCard>

<SettingsModal name="altsModes" />

| Mode | Effect | Sanctions concerned |
|---|---|---|
| "**Immediately**" *(default)* | Ban: all linked accounts are banned right away, present or not. Kick: linked accounts present on the server are kicked too. Mute, jail and timeout: present accounts are sanctioned right away, the others when they arrive. | All |
| "**Present now, the others on arrival**" | Present accounts are banned right away, absent accounts are banned if they join the server during the ban. | Ban |
| "**Trap**" | Only the targeted account is sanctioned. Another account of the group that arrives or writes during the sanction is taken for evasion and receives the [evasion sanction](#evasion). | All except kick |
| "**Disabled**" | The sanction only targets the chosen account. | All |

### Group sanction {#group-sanction}

When a sanction extends to several accounts, the history ([`/sanctions`](./sanctions.mdx#search), `/modview`) shows **a single group sanction**, for example "**Group ban**". It lists the accounts concerned ("**Accounts**") with the status of each.

- Canceling, deleting or editing (reason, duration) the group sanction acts on all the accounts at once.
- Each account keeps its own line, marked "Part of group sanction". It is the only one the member sees in `/my-sanctions`.

### Evasion sanction {#evasion}

<SettingsPath to={['Moderation', 'Duplicate accounts', 'Evasion sanction']} />

It applies to a linked account caught in "**Trap**" mode: it arrives on the server or writes there during its group's sanction. Click "**Edit**", then choose the "**Sanction**" and, if needed, its "**Duration**":

- "**Rest of the sanction**" *(default)*: the account shares the group's sanction until it ends, with no sanction in its own name.
- **A sanction** (Ban, Kick, Mute, Jail or Timeout): it is applied in its name, with its own duration, and then applies to the whole group. A mute or jail comes back if the account leaves the server and rejoins it. Leave the duration empty for a permanent sanction (e.g., `1h`, `3d`, `2w`).

<SettingsModal name="altsEvasion" />

:::info
A timeout always requires a duration, of 28 days at most. Mute and jail require their [role](./sanctions.mdx#config) to be configured.
:::

### One account per person {#single-account}

<SettingsPath to={['Moderation', 'Duplicate accounts', 'One account per person']} />

Click "**Enable**" so that only the **main account** of each group moves around the server. The other accounts are put in **quarantine** with the [jail role](./sanctions.mdx#jail) ("**Quarantine**" sanction in the history). They leave it on their own if they become the main account or if they are removed from the group.

:::info
This setting requires a [Jail role](./sanctions.mdx#jail). If there is none, a window offers you "**Turn on and set up the jail**": the setting is enabled, and secondary accounts are put in quarantine as soon as the role exists.
:::

To change a group's main account, use `/alt` with one of the accounts, then the "**Edit an account in the group**" selector.

RaidProtect remembers whether a link comes from your team or from the bot (the [captcha](./captcha.md#activity-alts)). Manually confirming a link set by the bot makes it a link of your team, and a link set by your team never goes back to being a bot link.

### Duplicate account alerts {#alerts}

<SettingsPath to={['Moderation', 'Duplicate accounts', 'Duplicate account alerts']} />

Your team is alerted in two cases:

- **At the captcha**, when a newcomer is probably linked to a member of your server. Your team chooses whether to link or not. A link set automatically does not alert.
- **At a sanction**, when RaidProtect knows probable alt accounts of the sanctioned member. They are reported to you in the sanction confirmation or through a "**Probable alt account: … (sanctioned member)**" alert.

Click "**Thresholds**" or "**Channel and role**" to set these alerts. The row's summary describes each threshold and names the channel and the role.

**Thresholds:**

| Setting | Values | Default |
|---|---|---|
| "**Alert threshold**" | "**Never**" (doubts stay in the captcha logs), "**Low**", "**Probable**" or "**Strong**": the confidence at which the team is alerted | Probable |
| "**Automatic link threshold**" | "**Probable**", "**Strong**" or "**Never automatically**": the confidence at which the captcha links on its own. The team and groups already formed are never linked automatically | Strong |

The alert threshold always stays strictly below the automatic link threshold.

**Channel and role:**

- "**Alert channel**": optional. With no channel chosen, alerts go to the [reports](./reports.md) channel, then to the captcha logs, with no mention.
- "**Mention**": a role, `@everyone` or `@here`. The role is notified at the first suspect, then every 5 alerts or every hour.
- "**Create the channel**" and "**Create the role**": RaidProtect creates an #alt-account-alerts channel, closed to `@everyone`, and an "Alt account alerts" role. A checked box takes precedence over the selected channel or role.

**Handle an alert:** each probable account has its own row and its "..." menu. Choose "**Link**" or "**Kept unlinked**" for a doubt, "**Unlink**" or "**Kept linked**" for a link set automatically. A choice replaces the menu with the outcome and the name of who decided; the alert is handled when all its rows are.

## Frequently asked questions {#faq}

### How do I know if a member has an alt account on Discord?

With RaidProtect's [captcha](./captcha.md#activity-alts), a newcomer who is probably the same person as a member of your server is reported to your team. To see the accounts already linked to a member, use `/alt` with their mention or [ID](../guides/id.mdx).

### How do I stop a banned member from coming back with another account?

Link their accounts with `/alt`. In "**Immediately**" mode, banning one also bans all the others, even those that are not on the server. Extending sanctions is reserved for [Premium](/premium) servers.

### How do I ban alt accounts on a Discord server?

Turn on [One account per person](#single-account): only the main account of each group keeps access to the server, the others are put in quarantine with the Jail role. The setting acts on accounts linked by your team or by the captcha.

### Are alt accounts shared between servers?

No. Groups are specific to your server and nothing is shared with other servers.

### Does RaidProtect use the IP address to spot alt accounts? {#ip}

No. We never retrieve the IP address: the bot does not receive it from Discord, and the [captcha Activity](./captcha.md#privacy) goes through Discord's proxy, which does not pass it on. Alt accounts are linked by your team with `/alt`, or spotted by the device check, done with the member's consent. A link that relies only on the device is never applied automatically: it is suggested to your team. To learn more, read our article on [captcha and verification on Discord](/learn/captcha-discord#alts).

### What happens when I unban one of the accounts?

Removing the sanction of one of the accounts removes it for all accounts in the group.

### Can I link an account that is not on my server?

Yes. In the `/alt` panel, click "**Link a member**" and enter its Discord ID.

### Who can use /alt?

Members who have the **Ban Members** permission.
