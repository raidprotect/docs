---
title: "Discord server security audit: check your server"
heading: "Security audit: find the weak points of your server"
sidebar_label: Security audit
description: "Check your Discord server's security with /audit: a score out of 100, a list of weaknesses and a button to fix most of them."
keywords: ["is my server secure", "security check", "dangerous permissions", "vulnerabilities", "security scan", "diagnostic"]
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

One permission too many on `@everyone` or an [unprotected administrator role](/learn/least-privilege) is enough to put a Discord server at risk, and these weaknesses easily go unnoticed. RaidProtect's **security audit** analyzes your server's configuration, lists the weaknesses and offers to fix most of them in one click.

<AuditMockup />

<InBrief>

- <BotIcon name="Search" />**What it's for:** spotting your server's dangerous settings and fixing them.
- <BotIcon name="TrendingUp" />**Result:** a score out of 100 and a grade, from S to E.
- <BotIcon name="SupportsCommand" />**Command:** `/audit`

</InBrief>

## <BotIcon name="Search" />Run the security audit {#working}

<Command name="/audit" />

Only you can see the report (ephemeral reply). RaidProtect gives your server an **overall score out of 100**, with a grade (from **S** to **E**) and a rating:

| Score | Rating |
|---|---|
| 90 and above | **Excellent** |
| 70 and above | **Good** |
| 40 and above | **Needs improvement** |
| Below 40 | **Critical** |

The report is split into three categories, each with its own score: **Server configuration**, **Roles** and **Channels**.

- "**Details**" shows the result of each check in a category.
- "**Back**" returns to the report.
- "**Refresh**" re-runs the analysis after your changes.

### Checks performed {#checks}

**Informational** checks appear in the report but do not affect the score.

| Category | Count toward the score | Informational |
|---|---|---|
| **Server configuration** | Verification level, explicit content filter, two-factor authentication (2FA) for moderation, default notifications, raid alerts | DM Lock (public server), number of bots |
| **Roles** | `@everyone` permissions, self-assignable roles, roles granted by invites, administrator roles | Administrator bots |
| **Channels** | Channel permissions for `@everyone`, redundant channel permissions | Team roles' speaking allowances, old [webhooks](/learn/discord-webhook) |

A few details on these checks:

- **DM Lock (public server)**: only appears on Community or public servers.
- **Self-assignable roles**: roles a member gets without a moderator. The report shows their source: Discord onboarding, RaidProtect's [auto role](./onboarding.md#autorole), boost, subscription, integration or linked role.
- **Team roles' speaking allowances**: a role that has a moderation permission and, on some channels, speaking allowances (write, speak...) already covered elsewhere. We keep them, because they let the team speak during a [`/lock`](./channel-lock.md) or at DISCON level 1 ([DISCON](./discon.md)). Check that every listed role really is a team role: otherwise, it escapes lockdowns.

### When the audit can't see everything {#incomplete}

- **Missing permission:** if RaidProtect lacks permissions it needs to work properly, a warning appears next to the score. A check that requires a missing permission (for example Manage Webhooks) is flagged as not evaluated.
- **Invisible channel:** if RaidProtect can't see some channels, the report shows an "**Incomplete analysis**" box. These channels are not analyzed and the score only covers the rest.

## <BotIcon name="Custom" />Fix weaknesses in one click {#fix}

Checks that can be fixed automatically display a "**Fix**" button:

| Check | Fix applied |
|---|---|
| Verification level | Sets the server's verification level to **Medium** ("Medium" or higher passes, "Low" gives a warning, "None" a failure) |
| Explicit content filter | Enables the filter for **all members** |
| Default notifications | Sets default notifications to **@mentions only** |
| `@everyone` permissions | Removes sensitive permissions from the `@everyone` role |
| Redundant channel permissions | Opens the list of channels to clean up, then "**Fix all**" |

For **administrator roles**, there is no automatic fix: the audit offers to protect them with the "**Integrate**" or "**Integrate all**" buttons, which add them to the [Authentification Manager](./authentication-manager.mdx).

:::warning
To apply the fixes, RaidProtect must have the `Manage Server` and `Manage Roles` permissions.
:::

### Redundant channel permissions {#redundant}

A channel permission is **redundant** when it changes nothing: it is already granted at the server level, already granted by the channel's `@everyone` permission, or it is a denial with no effect. The day you want to change it, you have to edit it in several places for it to really apply, and it is easy to forget one.

The list details, channel by channel, each permission and the reason why it is redundant:

- A channel's "**Ignore**" button removes it from the list, from the score and from "**Fix all**". You can restore it from the "**Ignored items**".
- Fixing a category also fixes the channels synced to it.
- The permissions of an **Administrator** role are listed separately, under "**No effect on an Administrator role**": Discord ignores them, and we never remove them, because they will apply if that role loses Administrator.

The analysis takes into account lockdowns in progress, by [`/lock`](./channel-lock.md) or by [DISCON](./discon.md).

## <BotIcon name="Success" />Dismiss a deliberate alert {#ignore}

Some alerts reflect deliberate choices: a trusted administrator role, a permission knowingly left to `@everyone`, and so on.

1. Open the category's "**Details**".
2. Click "**Mark as OK**".
3. Choose the item, then "**Ignore**".

A dismissed alert disappears from the report and no longer counts against your score. The "**Ignored items**" button shows the list at any time: "**Restore**" puts one back in the analysis, "**Restore all**" puts them all back.

## Frequently asked questions {#faq}

### How do I know if my Discord server is secure?

Run RaidProtect's `/audit` command. It checks the server configuration, roles and channels, then gives a score out of 100: from 90 it is excellent, below 40 it is critical. You need the `Administrator` permission.

### How do I secure my Discord server?

Start with [the essential settings](/learn/secure-discord-server), which the audit partly checks: a verification level of "**Medium**" or higher, the explicit content filter on for all members, two-factor authentication required for moderation and no sensitive permission on `@everyone`. Then protect your administrator roles with the [Authentication Manager](./authentication-manager.mdx).

### Which permissions should I remove from `@everyone` on Discord?

All the ones used to manage or moderate, because every member of the server benefits from them: Administrator, Manage Server, Manage Roles, Manage Channels, Manage Webhooks, Manage Messages, Manage Threads, Manage Nicknames, Manage Expressions, Manage Events, Ban Members, Kick Members, Timeout Members, View Audit Log and Mention `@everyone`. This is the [least privilege](/learn/least-privilege) principle. The audit spots them in the "**`@everyone` permissions**" check, and the "**Fix**" button removes them. It also checks the permissions given to `@everyone` channel by channel.

### Why does the audit show "Incomplete analysis"?

RaidProtect can't see some channels of your server. They are not analyzed and the score only covers the rest. Give RaidProtect access to these channels, then click "**Refresh**".

### Why is the "Medium" verification level enough?

The "Medium" level already rules out accounts created less than 5 minutes ago, which blocks most throwaway accounts. It is therefore the level the "**Fix**" button applies.

### Why doesn't the audit remove channel permissions from my administrator roles?

Discord ignores the channel permissions of a role that has Administrator. We list them separately without removing them: they will take effect again if that role loses Administrator.

### Can I exclude a channel from the redundant permissions analysis?

Yes: click "**Ignore**" next to the channel in the list of redundant permissions. It no longer counts in the score and you can restore it from the ignored items.
