---
title: Tag Role
description: "RaidProtect's Tag Role automatically grants a role to members who display your Discord server's tag, rewarding their engagement."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

<TagRoleConceptMockup />

The Tag Role automatically assigns a role to members who add [your server's tag](https://support.discord.com/hc/en-us/articles/31444248479639-Server-Tags) to their Discord profile. By assigning a role to these members, you acknowledge their commitment and encourage them to actively represent your server. It's a simple yet effective way to strengthen collective identity while rewarding your community's most loyal ambassadors.

## ❓ How the Tag Role works {#working}

It's simple. As soon as a member adds the server tag to their Discord profile, RaidProtect automatically assigns them a specific role.
If the member removes the tag, the role is removed.

We detect the change at the member's next profile update (nickname, avatar, banner, roles, tag...).

:::info
If the Tag is not enabled or your server doesn't yet have the feature, the Tag Role will have no effect.
:::

## 🎖️ Configuring the Tag Role {#config}

Configuration takes just a few clicks:
1. Run the [`/settings` command](../setup.md#settings).
2. Open the "**Utilities**" tab.
3. Click "**Configure**" next to "**Tag Role**".
4. Select an existing role via the selector or click "**Create one for me**": we create a `Tag` role with no permissions at all.
5. You can disable the Tag Role at any time by clicking the "**Reset**" button.

Each change to the Tag Role configuration is recorded in your server logs.

<Settings start="tagrole" />

:::tip
Members will receive the role the next time they update their profile (Username, Avatar, Banner, Roles, Tag...).
:::

### /tagrole command {#command}

Use the command: ```/tagrole```

It directly opens the Tag Role configuration screen, without going through `/settings`. It is reserved for members who have the "**Manage Roles**" permission.

### Refused roles {#refused-roles}

The Tag Role is given automatically to any member: we therefore refuse roles that could cause problems.

- **A role already used by RaidProtect**: jail role, mute role, captcha verification role or auto role.
- **A role managed** by an application or by server boosts: Discord forbids assigning it manually. Create a normal role instead.
- **A role placed above RaidProtect's role**: drag RaidProtect's role above it in **Server Settings > Roles**.
- **A role placed above your highest role** (except for the server owner).
- **A role with sensitive permissions**: Administrator, Ban, Kick, Manage Server, Channels, Messages, Roles, Webhooks, Expressions, Events or Threads.

### Warning boxes {#warnings}

The configuration screen warns you when the Tag Role cannot work:

- **Missing permission**: RaidProtect needs the "**Manage Roles**" permission. A ⚠️ alert also appears next to "**Tag Role**" in the Utilities tab of `/settings`.
- **Server tag not enabled**: your server has not enabled the [Server Tags](https://support.discord.com/hc/en-us/articles/31444248479639-Server-Tags) feature, so the Tag Role has no effect for now.

After fixing it, click "**Refresh**" to check again.

## 🪜 Tiers {#tiers}

Tiers reward members who keep the server tag: after a display time of your choice, they receive more roles.

To set them up, run `/tagrole` (or open the Tag Role in `/settings`), then open the "**Tiers**" row.

- **Tag role**: the first tier, given as soon as the member displays the tag.
- **Next tiers**: add a role in the select, then choose its display time with "**Edit wear times**". `0` gives the role as soon as the member displays the tag. Otherwise, write a duration with the units `m` (minutes), `h` (hours), `d` (days), `w` (weeks), `mo` (months) or `y` (year), up to 1 year (examples: `1h`, `7d`, `1mo`). Remove a role from the select to delete its tier.
- **Stacked or replaced tiers**: the member keeps every tier reached, or only the highest one. The tag role is kept in both cases.
- **Grace time**: if the member sets the tag again before this delay ends, they keep their roles and seniority. Otherwise, they lose all tier roles and start over. Available choices: None, 30 seconds, 1, 5, 15 or 30 minutes, 1 hour.
- <span className="badge-premium">Premium</span> **Tier announcement**: a message in the channel of your choice, mentioning the member when they reach a tier. The message can be customized with variables such as `{user.mention}`, `{role.mention}` or `{duration}`.

| | Free | Premium |
|---|---|---|
| Tiers, in addition to the tag role | 1 | 4 |
| Grace time | Up to 1 minute | Up to 1 hour |
| Tier announcement | ❌ | ✅ |

Tiers beyond the free limit are kept if the server loses Premium, but they no longer apply until it returns: the screen flags the tier concerned.

A member who already has the tag role when you enable tiers receives **30 days of lent seniority**: they are considered to have worn the tag for 30 days.

The screen also warns you when a tier role cannot be given: role **deleted** on Discord (delete that tier), role **managed by an application** or by the server boost, role **above RaidProtect's role**, or missing "**Manage Roles**" permission.

### Member seniority {#seniority}

Seniority counts from the moment RaidProtect sees the member with the tag. A member who leaves the server loses it.

The "**Member seniority**" button sets this seniority by hand: choose the member and how long they have been displaying the tag (`0` restarts it from now). They receive the tiers that this seniority reaches and lose the others. The member must display the server's tag.

:::info
If RaidProtect can no longer give the tag role ("**Manage Roles**" permission removed, role placed above its own or given a moderation permission), the Tag Role is suspended: your setting is kept, the screen and your logs say why, and it resumes on its own once the problem is fixed. If the role was deleted, choose another one. A deleted tier stays on the members who already have it: remove the role from Discord if needed.
:::

## Frequently asked questions {#faq}

### Why doesn't a member with the tag have the role yet?

We detect the tag at the member's next profile update. As long as they change nothing (nickname, avatar, roles, tag...), the role is not assigned. Support can run a full sync if needed.

### Why is my role refused?

The Tag Role cannot be a role already used by RaidProtect, a role managed by an application, a role placed above RaidProtect or above you, or a role with sensitive permissions. Under the error, the "**Remove these permissions**" button removes them from the role for you: it requires the **Manage Roles** permission and a role above this one, and you cannot remove a permission that you do not have yourself. RaidProtect must also be able to edit this role.

### How do Tag Role tiers work?

The tag's role is the first tier. Each following role is given after a tag wear time that you choose, up to 1 year. If a member removes the tag then puts it back before the grace period ends, they keep their roles and seniority; otherwise they start from zero. Free servers get 1 tier on top of the tag role and 1 minute of grace at most, Premium servers 4 tiers and 1 hour. See [Tiers](#tiers).

### Who can configure the Tag Role?

Administrators from `/settings`, and members who have the "Manage Roles" permission with the `/tagrole` command.
