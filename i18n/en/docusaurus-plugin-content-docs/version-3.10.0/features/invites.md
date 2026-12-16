---
title: Invites
description: "RaidProtect's /invites command shows your Discord server's invites against the 1,000 limit, with their statistics, creates advanced invites and keeps the server under the limit."
---

Discord allows no more than **1,000 invites** per server: once that number is reached, nobody can create any more, neither your members nor your partners. The `/invites` command shows you where your server stands, who creates the invites and which ones are really used, and creates invites with settings that Discord does not offer in its interface.

Use the command: ```/invites```

The response is ephemeral: only you see it, and nothing in it mentions anyone. The command requires the **Manage Server** permission by default, and RaidProtect needs it too to read the invites.

## 📊 Invite statistics {#stats}

The "**Server invites**" panel shows the server's number of invites out of 1,000. When the server is close to the limit, or has reached it, a notice says so and reminds you to delete unused invites in Server Settings > Invites.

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
Lots of invites with no expiration that were never used? They are the ones filling up the limit. Delete them in Server Settings > Invites, and create invites that expire instead. The [automatic limit](#auto-limit) takes care of it for you.
:::

## ➕ Create an invite {#create}

The "**Create an invite**" button, next to the panel's title, opens an editor. Set up the invite with its menus, then click "**Create**".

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
An invite never gives a role that carries a sensitive permission (administrator, management, moderation...), even if the owner creates it: the [security audit](./audit.md) would immediately flag such an invite. The editor refuses the role and names the permissions involved.
:::

:::info
To create an invite, you need the **Create Invite** permission in the chosen channel, and so does RaidProtect. The button is greyed out when the server has reached 1,000 invites.
:::

## 🔢 Automatic limit <span className="badge-premium">Premium</span> {#auto-limit}

Once 1,000 invites are reached, nobody can create any more: not the member who wants to bring a friend into their voice channel, not your team, not your partners. The automatic limit keeps the server under Discord's 1,000: anyone can still create an invite when they need one, without anyone having to clean up.

In the `/invites` panel, choose the limit in the selector of the "**Automatic limit**" section: "**Off**" *(default)*, 999, 990 or 950 invites at most.

Beyond the limit, each new invite deletes an old one, whether it was created with `/invites`, from Discord or by another bot:

- **the oldest and least used go first.** An invite that is 300 days old and was never used goes well before an invite of the same age used 50 times;
- **never deleted**: the vanity URL, an invite less than a day old, RaidProtect's invite for your server, and the one that was just created.

Each deletion is recorded in Discord's audit log. If you have a server [logs](./logs.md) channel, RaidProtect sums up each pass there: the invites deleted, and how many remain above the limit for lack of old enough invites.

:::tip
The server is already above the chosen limit? The panel says so: on the next creation, RaidProtect will delete the oldest and least used invites to get back under it.
:::

:::warning
Without the **Manage Server** permission, RaidProtect cannot delete any invite, and the panel says so.
:::

## 🛡️ Invite anti-spam {#antispam}

A member who creates too many invites in a short time is sanctioned, and the invites of the burst are deleted. The setting opens from `/invites` or from the anti-spam in `/settings`: see [Invite anti-spam](./anti-spam.mdx#invites).

## 🧹 Invite prune <span className="badge-experiment">Experiment</span> {#prune}

The prune is being tested on a few servers. The "**Prune**" button, below the panel, deletes at once the invites that meet **all** the chosen conditions:

| Condition | What it selects |
|---|---|
| "**Invite creator**" | "**Left the server**", "**Has no role**", or "**Has none of the roles in a list**": then choose the roles. By default, "**Any creator**". |
| "**Invite channel**" | Only invites to this channel. |
| "**Never used**" | Invites that have never been used. |
| "**No expiration**" | Invites that never expire. |
| "**Temporary**" | Invites with temporary membership. |
| "**Age and uses**" | Invites older than a number of days, or used more than a number of times. |

"**Preview**" counts the matching invites and shows a few of them, with their creator, their uses and their channel. Nothing is deleted before you click "**Delete N invites**". Deletion continues even if you close the message: the summary arrives in the message and in the server logs. The vanity URL is never deleted.

| | Free | <span className="badge-premium">Premium</span> |
|---|---|---|
| Frequency | One prune per week | One prune per day |
| Invites per prune | 100 at most: the least used, then the oldest | No limit |

## Frequently asked questions {#faq}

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
