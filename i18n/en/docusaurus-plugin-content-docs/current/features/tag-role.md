---
title: "Discord server tag role: reward members who wear your tag"
heading: "Tag role: reward those who wear your tag"
sidebar_label: Tag Role
description: "Automatically give a role to members who wear your Discord server's tag, then more roles to those who keep it for a long time."
keywords: ["server tag", "clan tag", "tag role", "wear the tag", "reward"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

A member who shows [your server's tag](https://support.discord.com/hc/en-us/articles/31444248479639-Server-Tags) on their Discord profile represents your community. RaidProtect's **Tag Role** automatically gives them a role in return. You thank your most loyal members this way, and [encourage others to do the same](https://dfr.gg/blog/2025/05/09/revolution-boosts-tags-serveur-publics#tags).

<TagRoleConceptMockup />

<InBrief>

- <BotIcon name="TagWhite" />**What it's for:** giving a role to members who wear the server's tag, and removing it from those who take it off.
- <BotIcon name="Settings" />**Where to set it:** `/tagrole`, or <SettingsPath to={['Utilities', 'Tag Role']} />

</InBrief>

## <BotIcon name="TagWhite" />How does the Tag Role work? {#working}

When a member adds the server's tag to their Discord profile, RaidProtect gives them the role you chose. If they remove the tag, the role is removed.

We see the change at the member's next profile update: nickname, avatar, banner, roles, tag... A member who already wore the tag before your setup therefore gets the role at their next profile change.

The Tag Role has no effect if your server doesn't have Discord's Tag feature yet, or if it isn't enabled.

## <BotIcon name="Settings" />Set up the Tag Role {#config}

1. Run the [`/settings` command](../setup.md#settings).
2. Open the "**Utilities**" tab.
3. Click "**Configure**" next to "**Tag Role**".
4. Select an existing role via the selector or click "**Create one for me**": we create a `Tag` role with no permissions at all.

To disable the Tag Role, click "**Reset**". Every configuration change is recorded in your server logs.

<Settings start="tagrole" />

### /tagrole command {#command}

<Command name="/tagrole" />

It opens the Tag Role configuration screen directly, without going through `/settings`.

### Refused roles {#refused-roles}

The Tag Role is given automatically to any member: we therefore refuse roles that could cause problems.

- **A role already used by RaidProtect**: jail role, mute role, captcha verification role or auto role.
- **A role managed** by an application or by server boosts: Discord forbids assigning it manually. Create a normal role instead.
- **A role placed above RaidProtect's role**: drag RaidProtect's role above it in **Server Settings > Roles**.
- **A role placed above your highest role** (except for the server owner).
- **A role with [sensitive permissions](/learn/discord-permissions)**: Administrator, Ban, Kick, Manage Server, Channels, Messages, Roles, Webhooks, Expressions, Events or Threads. The "**Remove these permissions**" button, under the error, removes them for you.

### Warning boxes {#warnings}

The configuration screen warns you when the Tag Role cannot work:

- **Missing permission**: RaidProtect needs the "**Manage Roles**" permission. A ⚠️ alert also appears next to "**Tag Role**" in the Utilities tab of `/settings`.
- **Server tag not enabled**: your server has not enabled the [Server Tags](https://support.discord.com/hc/en-us/articles/31444248479639-Server-Tags) feature, so the Tag Role has no effect for now.

After fixing it, click "**Refresh**" to check again.

### When the Tag Role is suspended {#suspended}

If RaidProtect can no longer give the tag's role ("**Manage Roles**" permission removed, role placed above its own or that received a moderation permission), the Tag Role is suspended. Its setting is kept, the screen and your logs say why, and it resumes on its own once the problem is fixed. If the role was deleted, choose another one.

## <BotIcon name="TrendingUp" />Tiers {#tiers}

Tiers reward members who keep the server tag: after a display time of your choice, they receive more roles.

To set them up, run `/tagrole` (or open the Tag Role in `/settings`), then open the "**Tiers**" row.

- **Tag role**: the first tier, given as soon as the member shows the tag.
- **Next tiers**: add a role in the selector, then choose its display time with "**Edit wear times**". `0` gives the role as soon as the member shows the tag. Otherwise, write a duration with the units `m` (minutes), `h` (hours), `d` (days), `w` (weeks), `mo` (months) or `y` (year), up to 1 year (examples: `1h`, `7d`, `1mo`). Remove a role from the selector to delete its tier.
- **Stacked or replaced tiers**: the member keeps every tier reached, or only the highest one. The tag role stays in both cases.
- **Grace time**: if the member puts the tag back before this delay ends, they keep their roles and seniority. Otherwise, they lose all tier roles and start from zero. Choices: none, 30 seconds, 1, 5, 15 or 30 minutes, 1 hour.
- **Tier announcement** <PremiumTag />: a message in the channel of your choice, mentioning the member when they reach a tier. The message can be customized with variables like `{user.mention}`, `{role.mention}` or `{duration}`.

| | Free | <PremiumTag /> |
|---|---|---|
| Tiers, in addition to the tag role | 1 | 4 |
| Grace time | Up to 1 minute | Up to 1 hour |
| Tier announcement | No | Yes |

Tiers beyond the free limit are kept if the server loses Premium, but they no longer apply until it returns: the screen flags the tier concerned.

A deleted tier stays on the members who already have it: remove the role from Discord if needed.

A member who already has the tag's role when you enable tiers gets **30 days of lent seniority**: they are treated as wearing the tag for 30 days.

The screen also warns you when a tier role can't be given: role **deleted** on Discord (delete this tier), role **managed by an application** or by the server boost, role **above RaidProtect's role**, or missing "**Manage Roles**" permission.

### Member seniority {#seniority}

Seniority counts from the moment RaidProtect sees the member with the tag. A member who leaves the server loses it.

The "**Member seniority**" button sets this seniority by hand: choose the member and how long they have been wearing the tag (`0` restarts it from now). They receive the tiers that this seniority reaches and lose the others. The member must be wearing the server's tag.

## Frequently asked questions {#faq}

### How do I give a role to members who wear my Discord server's tag?

Run `/tagrole`, then choose an existing role or click "**Create one for me**". RaidProtect then gives this role to every member who shows the server's tag, and removes it from those who take it off.

### What happens if a member removes the tag?

They lose the role. With a grace time, they keep their roles and seniority if they put the tag back before the delay ends. Otherwise, they start from zero.

### Is the Tag Role free?

Yes, with 1 tier on top of the tag's role and up to 1 minute of grace time. [Premium](/premium) raises this to 4 tiers and 1 hour, and adds the tier announcement in a channel.

### Why doesn't a member with the tag have the role yet?

We detect the tag at the member's next profile update. As long as they change nothing (nickname, avatar, roles, tag...), the role is not assigned. Support can run a full sync if needed.

### Why is my role refused?

The Tag Role can't be a role already used by RaidProtect, a role managed by an application, a role placed above RaidProtect or above you, or a role with sensitive permissions. Under the error, the "**Remove these permissions**" button removes them from the role for you: you need the **Manage Roles** permission and a role higher than this one, and you can't remove a permission you don't have yourself. RaidProtect must also be able to edit this role.

### How do Tag Role tiers work?

The tag's role is the first tier. Each following role is given after a tag wear time that you choose, up to 1 year. If a member removes the tag then puts it back before the grace period ends, they keep their roles and seniority; otherwise they start from zero. Free servers get 1 tier on top of the tag role and 1 minute of grace at most, Premium servers 4 tiers and 1 hour. See [Tiers](#tiers).

### Who can configure the Tag Role?

Administrators from `/settings`, and members who have the "Manage Roles" permission with the `/tagrole` command.
