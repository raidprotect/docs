---
title: "Discord server backup: create and restore"
heading: "Backups: restore your server after a problem"
sidebar_label: Backups
description: "Back up your Discord server with RaidProtect (channels, roles, permissions, settings, emojis), restore it after a raid and undo a member's changes in a few clicks."
keywords: ["backup", "restore server", "recover deleted channel", "deleted channels", "nuke", "server nuked", "rogue mod", "copy a server", "undo"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import BackupMockup from '@site/src/components/DiscordMessage/mockups/backup';

A raid, a [hacked staff account](/learn/hacked-account) or a wrong click? With RaidProtect's backup, you put your Discord server back as it was, without rebuilding everything by hand.

<BackupMockup />

<InBrief>

- <BotIcon name="Backup" />**What it does:** gets back your channels, roles and their permissions after a raid or a mistake.
- <BotIcon name="Time" />**By default:** an automatic backup lets you go back 2 days. It starts at your first `/backup`.
- <BotIcon name="Settings" />**Where to find it:** `/backup`, or <SettingsPath to={['Utilities', 'Backups']} />

</InBrief>

| Your situation | What to do |
| --- | --- |
| A member [broke everything](/learn/discord-nuke), or a channel was deleted by mistake | [Roll back](#undo): only the changes you choose are undone. |
| The whole server is affected | [Restore a backup](#restore): the server goes back to the state of a given day. |
| You are preparing a big change | [Create a backup](#create) before you start. |

## <BotIcon name="Info" />How does it work? {#working}

RaidProtect keeps two things for you:

- **The server state** from 2 days ago: this is the [automatic backup](#automatic). It starts at your first `/backup`.
- **Every change made since**, with its author and date: this is what lets you [roll back](#undo). Nothing to enable.

You can add your own backups to it. RaidProtect never restores anything by itself: a **preview** shows what is going to change, and nothing moves until you confirm.

<Command name="/backup" />

Everything happens in this command. Click the buttons to try it:

<Settings start="backup" />

## <BotIcon name="Backup" />Create a backup {#create}

1. In `/backup`, click "**Create**".
2. Give it a name, then submit.

It is kept until you delete it. You can have **1 backup**, or **5** with <PremiumTag />.

| Backed up | Not backed up |
| --- | --- |
| Categories, channels and their permissions | Messages |
| Roles, their permissions and their order | Members and their roles |
| Server settings | |
| Emojis, stickers and sounds | |

### The details of a backup {#card}

Click "**Open**" to see what a backup contains, and what has changed on the server since. The "**…**" menu lets you rename or delete it.

## <BotIcon name="Time" />The automatic backup {#automatic}

There is one per server. It moves forward every day, so you always have a recent state at hand, even if you never created a backup.

**Open `/backup` once right now**: this is what starts it.

| | Without Premium | <PremiumTag /> |
| --- | --- | --- |
| You can go back | 2 days | 30 days |

- It does not count toward your backup limit.
- If RaidProtect is kicked during a raid, you find it again when you reinvite the bot. This only works if `/backup` had already been opened once.
- Opened for the first time after a raid, it still shows the server from before the changes of the last 2 days (30 with Premium).

<details>
<summary>Why does the menu show "Being prepared"?</summary>

RaidProtect is reading your server, right after `/backup` was opened for the first time. Wait a few moments, then open the menu again.

</details>

## <BotIcon name="Rollback" />Roll back {#undo}

Rolling back undoes **only the changes you choose**. The rest of the server does not move.

1. In `/backup`, open the "**Automatic backup**".
2. If needed, filter by member, by period or by type, then click "**View the changes**".
3. Check the changes to undo. With a filter, they are already checked.
4. Click "**See the preview**" to check what is going to change.
5. Click "**Roll back**".

<Settings start="backupAuto" />

### After a hacked account {#undo-member}

1. **Remove the member's permissions, or ban them.** Otherwise, they can start again while RaidProtect repairs.
2. In "**Filter by member**", choose their account.
3. In "**Filter by period**", say when it all started.

Everything they changed since is already checked: all that is left is to check the preview.

### The filters {#undo-filters}

The three filters can be combined. For a specific period, click “**Choose dates…**” and write for example `12/14 18:00`, `yesterday 6pm` or `3 hours ago`.

A rollback undoes **500 changes at most**. Beyond that, run a second one, or [restore a backup](#restore).

### What can be undone {#undo-kinds}

| Can be undone | Cannot be undone |
| --- | --- |
| Channels, categories and roles created, deleted or edited | Deleted messages |
| Server settings | Members kicked or banned |
| Emojis, stickers, sounds, webhooks and events | Bots and integrations removed |
| Roles given to or removed from a member, nicknames | Invites, threads and AutoMod rules deleted |
| Bots, invites, threads and AutoMod rules added | |

:::warning
A recreated channel comes back **without its messages**. A recreated [webhook](/learn/discord-webhook) changes its address: replace the old one everywhere you used it.
:::

<details>
<summary>A checked change is not in the preview?</summary>

The preview says how many changes are left out, and why:

- the server is already as it was;
- the edited channel or role no longer exists: also check its deletion to get it back;
- the role is above RaidProtect's: move RaidProtect's role up, then click “**Refresh**”;
- some information needed to undo it is missing.

</details>

<details>
<summary>The list of changes is empty?</summary>

RaidProtect reads the changes in Discord's audit log: it needs the “**View Audit Log**” permission. You do not need to enable the [logs](./logs.md).

</details>

## <BotIcon name="Refresh" />Restore a backup {#restore}

1. In `/backup`, click "**Open**" next to a backup, then "**Restore**".
2. Choose a [mode](#modes).
3. Read the preview, then confirm.

<Settings start="backupRestore" />

### Which mode should I choose? {#modes}

| Mode | Recreates what is missing | Puts back what has changed | Deletes what is new |
| --- | :---: | :---: | :---: |
| **Recreate what is missing** | Yes | No | No |
| **Recreate and restore** | Yes | Yes | No |
| **Replace the server** | Yes | Yes | Yes |

When in doubt, keep “**Recreate and restore**”: nothing is deleted.

:::danger
"**Replace the server**" cannot be undone. A deleted channel loses its messages, and a deleted role is removed from its members. RaidProtect therefore asks you to retype the server name before it starts.
:::

### Restore only a part {#partial}

In the preview, the "**Items**" menu lets you pick only some roles, channels or categories. The server's emojis, stickers, sounds and images only come back with a full restore.

<details>
<summary>The preview says an item cannot be restored?</summary>

| What blocks it | What to do |
| --- | --- |
| The role is above RaidProtect's role | Move RaidProtect's role up, then click "**Refresh**". |
| The role is above yours | Ask the owner, or a member placed higher. |
| RaidProtect lacks the permission it has to give back | Give it to RaidProtect's role. |
| A channel sets “**Manage Permissions**” | Give the “**Administrator**” permission to RaidProtect: Discord requires it. |
| It is the role of a bot or of boosts | Nothing: only Discord can recreate it. |

RaidProtect never deletes its own roles, nor the rules channel and the updates channel of a community server.

</details>

<details>
<summary>The preview mentions dangerous permissions?</summary>

A role is going to receive sensitive permissions, sometimes even **all the members of the server** (`@everyone`). Only continue if you know where they come from.

</details>

<details>
<summary>An emoji or an image did not come back?</summary>

RaidProtect does not copy images. They come back as long as Discord keeps the original file. Otherwise, the result tells you.

</details>

## <BotIcon name="Activity" />During the operation {#progress}

RaidProtect makes the changes one by one. You can close the message: everything continues, and the summary arrives in the [RaidProtect logs](./moderation.mdx#logs). You can also cancel, but what is already done stays done.

<details>
<summary>Why does it not start right away?</summary>

Only one operation runs at a time per server, and a queue is shared between all servers. A server that has already made many changes in an hour also waits a little: the screen gives the start time, and everything starts without you. [Premium](/premium) servers go first and are faster.

</details>

<details>
<summary>There are failures in the result?</summary>

The result gives the reason for each failure. Fix what blocks, then run the preview again: it only shows what is left to do.

</details>

### Your RaidProtect settings follow {#rewire}

A logs channel or a jail role deleted, then recreated? RaidProtect uses the new one, with nothing to set. Only exception: if the [captcha](./captcha.md) channel had disappeared, turn the captcha on again in `/settings`.

## <BotIcon name="Key" />Who can restore? {#access}

By default, **only the server owner** can restore, roll back or delete a backup. They can allow all administrators in `/backup` > "**Who can restore**".

Administrators can always create a backup and see the list of changes.

:::warning
A hacked administrator account could replace the whole server. Only open restoring if you trust every administrator.
:::

## <BotIcon name="AuditLogs" />History {#history}

The “**History**” button of `/backup` shows the last 10 restores and rollbacks: who, when, and the result. The [server logs](./logs.md) also note each backup created or deleted.

## Frequently asked questions {#faq}

### How do I recover a deleted Discord channel?

Run `/backup` and open the “**Automatic backup**”. Click “**View the changes**”, check the channel's deletion, look at the preview, then click “**Roll back**”. The channel is recreated with its permissions, but without its messages. You can go back 2 days, 30 with [Premium](/premium). By default, [only the server owner](#access) can do it.

### Can I recover the messages of a deleted Discord channel?

No. A backup contains the channels, roles, permissions and settings of the server, never the messages. A recreated channel comes back empty.

### How do I back up my Discord server?

Run `/backup`, click “**Create**”, give the backup a name, then submit. It is kept until you delete it. On top of that, RaidProtect updates an automatic backup every day, as soon as you have opened `/backup` once.

### What should I do if a staff account was hacked?

First remove the member's permissions, or ban them. Then, in `/backup`, open the “**Automatic backup**” and filter the changes on that member: you can [undo everything they changed](#undo-member) without touching the rest of the server.

### Is the server backup free?

Yes. You get 1 backup created by you, on top of the automatic backup that goes back 2 days. With [Premium](/premium), you go up to 5 backups and 30 days, and your operations go first in the queue.
