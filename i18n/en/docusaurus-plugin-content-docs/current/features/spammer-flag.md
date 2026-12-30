---
title: "Discord spammer accounts: block them when they join"
heading: "Block the accounts flagged by Discord"
sidebar_label: Accounts flagged by Discord
description: "Quarantine, kick or ban the accounts Discord flags as spammers as soon as they join your Discord server."
keywords: ["suspicious account", "spammer", "likely spammer", "flagged account", "spam flag"]
---

Discord flags some accounts as spammers, but it still lets them join servers. With the **Accounts flagged by Discord** feature, RaidProtect sanctions these accounts: when they arrive, and as soon as a member already there gets flagged.

<PremiumCard only />

<InBrief>

- <BotIcon name="Warning" />**What it's for:** keeping out spammer accounts Discord already knows before they bother your members.
- <BotIcon name="Sanctions" />**By default:** once the feature is on, a flagged account is put in quarantine.
- <BotIcon name="Settings" />**Where to set it:** <SettingsPath to={['Arrivals', 'Accounts flagged by Discord']} />

</InBrief>

## <BotIcon name="Warning" />How does RaidProtect spot flagged accounts? {#working}

Discord itself places a flag on these accounts. RaidProtect reads the flags Discord makes visible, with no extra request. There are two, and you choose a sanction for each:

| Flag | What it is | Duration |
|---|---|---|
| "**Account flagged as a spammer**" | Discord hides the account's messages behind a warning. | The flag stays until Discord removes it. |
| "**Unusual DM activity**" | The account sends private messages in bulk. | Discord removes it by itself, often within a few hours. |

<ExperimentCard title="Unusual DM activity">

This flag is an experiment, only available on the RaidProtect beta version.

</ExperimentCard>

## <BotIcon name="Settings" />Set up sanctions {#config}

1. Run the [`/settings` command](../setup.md#settings).
2. Open the "**Arrivals**" tab.
3. Click "**Configure**" next to "**Accounts flagged by Discord**".
4. Enable the feature, then choose the sanction for each flag.

Without Premium, the screen can still be viewed, but no sanction is applied.

### Sanctions {#actions}

| Sanction | Effect |
|---|---|
| "**Do nothing**" | The flag is ignored. |
| "**Quarantine**", default | The member receives the [Jail role](./sanctions.mdx#jail). The quarantine is lifted when Discord removes the flag. |
| "**Kick**" | The member is kicked, and again when they return if they are still flagged. |
| "**Ban**" | Permanent for the spammer account flag; for DM activity, until the flag ends. |

- **Quarantine requires a Jail role** configured in the "**Moderation**" tab > "**Sanctions**". Without it, RaidProtect refuses to enable it and tells you so.
- **`/unjail` does not lift the quarantine**: it ends when Discord removes the flag, or when you disable the feature.
- **Two flags at once**: the heavier of the two sanctions applies.

The sanctions appear in [`/sanctions`](./sanctions.mdx#search) with the moderator "**Discord flag**".

### Who is never targeted {#exempt}

- **bots**;
- the **team**: members who have the "**Manage Server**" or "**Manage Messages**" permission (administrators are covered too).

### Required permissions {#permissions}

RaidProtect's role must be **above** the member's highest role, and RaidProtect must have the permission that matches the sanction. Otherwise, the sanction is not applied.

| Sanction | RaidProtect permission |
|---|---|
| Quarantine | "**Manage Roles**" |
| Kick | "**Kick Members**" |
| Ban | "**Ban Members**" |

## Frequently asked questions {#faq}

### How do I block spammer accounts on Discord?

With a [Premium](/premium) server, turn on "**Accounts flagged by Discord**" in the "**Arrivals**" tab of `/settings`, then choose quarantine, kick or ban. The sanction applies as soon as the account arrives. For members who spam without being flagged by Discord, use [anti-spam](./anti-spam.mdx).

### Why does Discord flag an account as a spammer?

Discord decides, not RaidProtect. An account flagged as a spammer has its messages hidden behind a warning. The "**Unusual DM activity**" flag targets accounts that send private messages in bulk.

### Can RaidProtect remove a spam flag?

No, only Discord can remove it. RaidProtect lifts the quarantine when the flag disappears.

### Why isn't a flagged member sanctioned?

Check that the feature is enabled, that the server is Premium, that the sanction is not "**Do nothing**", and that the member is neither a bot nor part of the team. RaidProtect's role must also be above theirs.

### A member is in quarantine, how do I release them?

Not with `/unjail`: the quarantine is lifted when Discord removes the flag. If you think it is a mistake, disable the feature or set the flag's sanction to "**Do nothing**".

### What happens if my server loses Premium?

No more sanctions are applied, and ongoing quarantines are lifted at the member's next message or next update.
