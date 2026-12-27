---
title: "Discord invites: tracking, limit and cleanup"
heading: "Invites: track them, create them and clean them up"
sidebar_label: Invites
description: "See who invites people to your Discord server, create custom invites and stay under the 1,000 limit with the /invites command."
keywords: ["who invited who", "invite links", "invite tracker", "invite creator", "invite count", "delete invites"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

A Discord server cannot have more than **1,000 invites**: once it is reached, nobody can create any more, neither your members nor your partners. RaidProtect's `/invites` command shows you where your server stands, who creates invites and which ones are really used. It also creates invites with settings that Discord does not offer in its interface.

<InBrief>

- <BotIcon name="Invite" />**What it's for:** tracking the server's invites, creating custom ones and deleting those that are no longer used.
- <BotIcon name="Settings" />**The command:** `/invites`

</InBrief>

<Command name="/invites" />

Only you see the response, and nobody is mentioned in it. RaidProtect also needs the **Manage Server** permission to read the invites.

## <BotIcon name="Activity" />Invite statistics {#stats}

The "**Server invites**" panel shows the server's number of invites out of 1,000. When the server is close to the limit, or has reached it, a notice says so and reminds you to delete unused invites in Server Settings > Invites.

<Settings start="invites" />

Below, the "**Statistics**" section details:

| Statistic | What it shows |
|---|---|
| "**Expiration**" | The share of invites with no expiration, as a gauge, the number of invites with and without expiration, and how many expire within 24 hours. |
| "**Uses**" | The share of invites already used, as a gauge, the total number of uses and the number of invites never used. |
| "**Most used**" | The 3 most used invites, with their number of uses and their creator. The vanity URL appears there once it has been used at least once. |
| "**Top creators**" | The 3 members who brought in the most people. Each line gives both figures: in bold the one used for the ranking, in parentheses the other one. The button next to the title ranks either "**By people invited**" *(default, the sum of the uses of their invites)*, or "**By invites**" created. |

### 15-day chart {#chart}

A chart shows the invites created each day over the last 15 days, with the total, the period and the peak day. It is read from Discord's audit log, so invites deleted since then also count. Without the **View Audit Log** permission, RaidProtect only sees invites that are still active, and the chart says so.

:::tip
Lots of invites with no expiration that were never used? They are what fills the limit. Delete them in Server Settings > Invites, and create invites that expire instead. The [automatic limit](#auto-limit) <PremiumTag /> takes care of it for you.
:::

## <BotIcon name="Invite" />Create an invite {#create}

The "**Create an invite**" button, next to the panel title, opens an editor. Set up the invite with its menus, then click "**Create**". The button is greyed out when the server has reached 1,000 invites.

You need the **Create Invite** permission in the chosen channel, and RaidProtect needs it too.

| Setting | Choices |
|---|---|
| "**Channel**" | The channel where guests arrive: text, announcement, voice, stage, forum or media. |
| "**Expiration**" | 30 minutes, 1 hour, 6 hours, 12 hours, 1 day, 7 days *(default)* or Never, or "**Custom**": a duration from 1 minute to 7 days, for example `2h30m` or `3d`. |
| "**Max uses**" | No limit *(default)*, 1, 5, 10, 25, 50 or 100 uses, or "**Custom**": a number from 1 to 100. |
| "**Roles given on arrival**" | The roles a member receives when joining through this invite. |
| "**Temporary membership**" | When enabled, a member who joined through this invite is kicked when they disconnect, unless they have received a role in the meantime. |
| "**User list**" | Optional: only these users will be able to use the invite. It is filled in when you click "**Create**". |

**User list:** in the window that opens on creation, paste [IDs](../guides/id.mdx) separated by commas, or attach a `.csv` or `.txt` file with one ID per line, even for users who are not on the server. Leave it empty so that everyone can use it. Discord applies the list in the background: it may take a moment to take effect.

Once the invite is created, RaidProtect sums up its settings: channel, expiration, uses, roles and user list.

:::warning Refused roles
An invite never gives a role that carries a [sensitive permission](/learn/discord-permissions) (administrator, management, moderation...), even if the owner creates it: the [security audit](./audit.md) would immediately flag such an invite. The editor refuses the role and names the permissions involved.
:::

## <BotIcon name="Filter" />Automatic limit <span className="badge-premium">Premium</span> {#auto-limit}

<PremiumCard only compact>

The automatic limit keeps the server under Discord's 1,000 invites. A member who wants to bring a friend into their voice channel, your team or your partners can always create an invite, and nobody has to do the cleaning.

In the `/invites` panel, choose the limit in the selector of the "**Automatic limit**" section: "**Off**" *(default)*, 999, 990 or 950 invites at most.

Beyond the limit, each new invite deletes an old one, whether it was created with `/invites`, from Discord or by another bot:

- **The oldest and least used go first.** An invite that is 300 days old and never used goes well before an invite of the same age used 50 times.
- **Never deleted:** the vanity URL, an invite less than a day old, RaidProtect's invite for your server, and the one that was just created.

Each deletion is recorded in Discord's audit log. If you have a server [logs](./logs.md) channel, RaidProtect sums up each pass there: the invites deleted, and how many remain above the limit for lack of old enough invites.

Is the server already above the chosen limit? The panel says so: at the next creation, RaidProtect will delete the oldest and least used invites to get back under it. Without the **Manage Server** permission, it cannot delete any invite, and the panel points it out.

</PremiumCard>

## <BotIcon name="AntispamWhite" />Invite anti-spam {#antispam}

A member creates lots of invites in a short time? The anti-spam can handle it. The setting opens from `/invites` or from the anti-spam in `/settings`.

<FeatureCard icon="AntispamWhite" to="/docs/features/anti-spam#invites">

A member who creates too many invites in a short time is sanctioned, and the invites they just created in a row are deleted.

</FeatureCard>

## <BotIcon name="Trash" />Invite prune <span className="badge-experiment">Experiment</span> {#prune}

The prune is a big invite cleanup. It is being tested on a few servers. The "**Prune**" button, below the panel, deletes in one go the invites that meet **all** the chosen conditions:

| Condition | What it selects |
|---|---|
| "**Invite creator**" | "**Left the server**", "**Has no role**", or "**Has none of the roles in a list**": then choose the roles. By default, "**Any creator**". |
| "**Invite channel**" | Only invites to this channel. |
| "**Never used**" | Invites that have never been used. |
| "**No expiration**" | Invites that never expire. |
| "**Temporary**" | Invites with temporary membership. |
| "**Age and uses**" | Invites older than a number of days, or used more than a number of times. |

"**Preview**" counts the matching invites and shows a few of them, with their creator, their uses and their channel. Nothing is deleted before you click "**Delete N invites**". Deletion continues even if you close the message: the summary arrives in the message and in the server logs. The vanity URL is never deleted.

| | Free | <PremiumTag /> |
|---|---|---|
| Frequency | One prune per week | One prune per day |
| Invites per prune | 100 at most: the least used, then the oldest | No limit |

## Frequently asked questions {#faq}

### How many invites can a Discord server have?

1,000 at most. Run `/invites` to see how many your server already has, and how many were never used.

### How do I see who invites the most people to a Discord server?

Run `/invites` and look at "**Top creators**": the section shows the 3 members who brought in the most people. You can also rank them by number of invites created.

### How do I create a Discord invite that gives a role?

In `/invites`, click "**Create an invite**", choose the roles in "**Roles given on arrival**", then click "**Create**". Roles that carry a sensitive permission are refused.

### How do I delete unused Discord invites?

By hand, in Server Settings > Invites. With [Premium](/premium), the [automatic limit](#auto-limit) deletes the oldest and least used invites when the server goes over the chosen number.

### What happens when a server reaches 1,000 invites?

Discord refuses any new invite: neither your members, nor your team, nor your partners can create any more until you have deleted some. `/invites` warns you as the limit approaches. Delete unused invites in Server Settings > Invites, or enable the [automatic limit](#auto-limit) so you never reach it again.

### Why does the chart not show deleted invites?

RaidProtect reads them from Discord's audit log, which requires the **View Audit Log** permission. Without it, only invites that are still active are counted.

### Can an invite be reserved for certain people?

Yes: on creation, fill in the user list with their IDs, or attach a file. Only these users will be able to join with this invite.

### Do a banned member's invites stay active?

Yes, as long as nobody deletes them: they keep bringing people in. RaidProtect can [delete a sanctioned member's invites](./sanctions.mdx#delete-invites), on request or, with Premium, after each sanction of your choice.

### How do I check an invite from another server?

Use [`/inviteinfo`](./utilities.mdx#inviteinfo): the command analyzes an invite before you click on it.
