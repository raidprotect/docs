---
title: Backups
description: "RaidProtect backups save the structure of your Discord server (channels, roles, permissions, settings, emojis) and restore it in a few clicks after a raid or a mistake."
---

A **backup** saves the structure of your server at a given moment: categories, channels, roles, channel permissions, server settings, emojis, stickers and sounds. After a raid, a hacked staff account or a wrong move, you restore it from Discord: RaidProtect recreates what is missing, or puts the whole server back as it was.

## ⚙️ Open the backups {#open}

1. Run the `/backup` command, or the [`/settings` command](../setup.md#settings) and then the "**Utilities**" tab.
2. In `/settings`, click "**Configure**" next to "**Backups**".

The menu lists the server's backups, each with its name, date, number of channels and roles, its ID (like `b_4J3`) and the person who created it. An icon follows a backup's name when the server has changed since. The menu also shows [who can restore](#access) and the [restore history](#history).

Creating and renaming a backup requires the "**Administrator**" permission. Deleting it is reserved for those who can [restore](#access) it.

## 💾 Create a backup {#create}

1. In `/backup`, click "**Create**".
2. Give it a name, or leave the field empty to call it "Backup": its date is always shown next to it.

A backup is kept until you delete it.

**Limits:** 1 backup without Premium, 5 with [Premium](/en/premium). Once the limit is reached, delete a backup to create another one.

| Kept in a backup | Not kept |
| --- | --- |
| Categories and channels, with their permissions (overrides) | Messages |
| Roles, with their permissions and their order | Members and their roles |
| Server settings (name, notifications, system channels...) | Server ownership |
| Emojis, stickers and sounds | Files that Discord no longer keeps |

RaidProtect does not copy images: an emoji, a sticker, a sound or the server icon comes back as long as Discord keeps its original file. Otherwise, the restore result says so.

## 🔎 The details of a backup {#card}

Click "**Open**" next to a backup to see its date, the person who created it and its content (categories, channels, roles).

The "**Since this backup**" part counts what has changed on the server since: channels and roles created, deleted or edited, server settings edited, channel or role order changed, emojis, stickers and sounds edited.

Three buttons:

- "**Restore**" opens the [restore preview](#restore), in "**Recreate and restore**" mode. A member who can't restore sees why above the backup, and the button is grayed out.
- "**Rename**" changes its name.
- "**Delete**" removes it, after confirmation. A deleted backup cannot be recovered. Only those who can restore have this button.

## ♻️ Restore a backup {#restore}

A restore always starts with a **preview**: RaidProtect compares the server to the backup and lists what it will do, without changing anything.

### Three modes {#modes}

Choose the mode in the "**Mode**" menu of the preview:

| Mode | What RaidProtect does |
| --- | --- |
| **Recreate what is missing** | Recreates the deleted categories, channels, roles, emojis, stickers and sounds. Nothing is deleted or renamed: what was created since the backup is kept. |
| **Recreate and restore** | Recreates what is missing and puts what exists back as in the backup: names, permissions, order of channels and roles, server settings. Nothing is deleted. |
| **Replace the server** | Aligns the server with the backup: recreates what is missing, puts back what was modified, deletes what was created since and restores the order of channels and roles. The server icon, banner and images come back too. |

To replace the server, type its name, then click "**Confirm**", or "**Keep the server as it is**" to give up.

:::danger
A replacement cannot be undone. A deleted channel loses its messages, and a deleted role is removed from its members.
:::

### Restore only a part {#partial}

In the preview, the "**Items**" menu limits the restore to the roles, channels and categories you choose. A channel brings its category with it. The rest of the server is not touched.

Emojis, stickers, sounds and server images only come back with a full restore.

### What the preview flags {#blocked}

Before launching anything, the preview says what cannot be done:

- a role placed above RaidProtect's role can be neither recreated, nor edited, nor deleted. Move RaidProtect's role up, then click "**Refresh**";
- a role placed above your highest role can be neither recreated, nor edited, nor deleted by you. The server owner, or a member placed higher, can do it;
- RaidProtect's roles keep their current permissions and are never deleted;
- the role of a bot, an integration or boosts is not recreated: only Discord creates it;
- a community server always keeps its rules channel and its updates channel;
- RaidProtect does not give a permission it does not have itself, and does not remove a permission it does not have;
- if channels set "**Manage Permissions**" in their overrides, RaidProtect needs the "**Administrator**" permission: Discord only lets an administrator do this. Give it to RaidProtect's role in Server Settings > Roles, then run the preview again.

The preview also warns when a recreated or edited role is going to receive dangerous permissions, especially when it is **all the server's members** (@everyone) who receive them. Only continue if you know where these permissions come from.

It also says when a recreated channel will be empty, and which RaidProtect settings will follow what is recreated.

### RaidProtect settings follow {#rewire}

When a channel or a role used by RaidProtect is recreated, the setting that pointed to it moves to the recreated version: jail role or mute role of [sanctions](./sanctions.mdx), channels of the [logs](./logs.md), channel and role of the [captcha](./captcha.md), roles and channels ignored by [anti-spam](./anti-spam.mdx) and [automod](./automod.md), and the others. The result says how many settings followed.

If the captcha channel was gone, the captcha was turned off: turn it back on in `/settings`.

### During the restore {#progress}

RaidProtect makes about one change per second, step by step: roles, categories and channels, channel permissions, order, server settings, then emojis, stickers and sounds. The restore continues if you close the message. The summary arrives in the message (14 minutes at most) and in the [RaidProtect logs](./moderation.mdx#logs) channel, with the details of what was done: roles and channels recreated, put back as before or deleted, order restored…

- "**Cancel the restore**" stops it. What is already done stays.
- Only one restore at a time per server.
- Restores go through a shared queue, where Premium servers go first.
- Without Premium, one restore every 10 minutes. With [Premium](/en/premium), no wait.

If Discord refuses several changes in a row (a permission removed from RaidProtect, for example), the restore stops. The result lists the failures and their reason: fix what blocks, then run the preview again to find what remains.

## 🔐 Who can restore {#access}

A restore recreates, edits or deletes channels and roles. By default, **only the server owner** can start one.

The owner can open it to administrators from "**Who can restore**", in `/backup`:

| Choice | Who restores |
| --- | --- |
| **The owner only** | No one but the owner. This is the default setting. |
| **Administrators** | The owner and all the server's administrators. |

:::warning
A hacked administrator account could replace the server with a backup. Only open restores to administrators you trust.
:::

Those who can restore a backup are also the only ones who can delete it.

## 📜 Restore history {#history}

The "**History**" button of `/backup` shows the server's last 10 restores, from the most recent to the oldest: the backup and mode used, the number of changes made and failures, the person who started it and when.

Each restore has an ID (like `r_8KQ2ZD`), included in the reason of the changes in Discord's audit log.

The [server logs](./logs.md) record each backup created or deleted. Restores go to the [RaidProtect logs](./moderation.mdx#logs) channel.
