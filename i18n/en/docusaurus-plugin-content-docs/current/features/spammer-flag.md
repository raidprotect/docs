---
title: Accounts flagged by Discord
description: "RaidProtect sanctions the accounts that Discord flags as spammers or with unusual DM activity: quarantine, kick or ban, as soon as the account arrives."
---

Discord flags some accounts as spammers, but it lets them join servers. RaidProtect's **Accounts flagged by Discord** feature, reserved for [Premium](/en/premium) servers, applies a sanction to these accounts: when they arrive, and as soon as a member already present is flagged.

<PremiumCard only />

## ❓ How it works {#working}

RaidProtect reads the flags that Discord makes visible, without any extra request. Two flags exist, each with its own sanction:

| Flag | What it is | Duration |
|---|---|---|
| "**Account flagged as a spammer**" | Discord hides the account's messages behind a warning. | The flag stays until Discord removes it. |
| "**Unusual DM activity**" | The account sends private messages in bulk. | Discord removes it by itself, often within a few hours. |

:::info Beta only
The "**Unusual DM activity**" flag is only available on the beta version of RaidProtect.
:::

## 🛠️ Configuration {#config}

1. Run the [`/settings` command](../setup.md#settings).
2. Open the "**Arrivals**" tab.
3. Click "**Configure**" next to "**Accounts flagged by Discord**".
4. Enable the feature, then choose the sanction for each flag.

Acting on flagged accounts is reserved for Premium servers: without Premium, the screen can be viewed, but no sanction is applied.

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

RaidProtect's role must be **above** the member's highest role, and RaidProtect must have the matching permission ("**Manage Roles**", "**Kick Members**" or "**Ban Members**"). Otherwise, the sanction is not applied.

## Frequently asked questions {#faq}

### Why isn't a flagged member sanctioned?

Check that the feature is enabled, that the server is Premium, that the sanction is not "**Do nothing**", and that the member is neither a bot nor part of the team. RaidProtect's role must also be above theirs.

### A member is in quarantine, how do I release them?

Not with `/unjail`: the quarantine is lifted when Discord removes the flag. If you think it is a mistake, disable the feature or set the flag's sanction to "**Do nothing**".

### What happens if my server loses Premium?

No more sanctions are applied, and ongoing quarantines are lifted at the member's next message or next update.
