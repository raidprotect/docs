---
title: "Moderation transparency on Discord: show your members"
heading: "Transparency: show your moderation to your members"
sidebar_label: Transparency
description: "Show your members how your Discord server is moderated: regular recaps, sanctions posted in a channel and the /transparency command."
keywords: ["public sanctions", "announce bans", "show punishments", "public mod log", "transparency"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

On a Discord server, your members can't see what your moderation team does. RaidProtect's **Transparency** shows them, without you having to write any report.

<TransparencyMockup />

<InBrief>

- <BotIcon name="Search" />**What it's for:** showing your members how many sanctions are issued, which ones, and by whom if you wish.
- <BotIcon name="Settings" />**Where to set it:** <SettingsPath to={['Moderation', 'Transparency']} />

</InBrief>

## <BotIcon name="Info" />How does Transparency work? {#working}

It has three parts, which you can combine:

| Part | What your members see |
|---|---|
| [Periodic recaps](#recaps) | A numbered summary of moderation, posted at regular intervals in a channel. |
| [Public modlog](#modlog) | Every moderation action, one by one, in a channel. |
| [`/transparency` command](#command) | The latest report, shown on demand. |

## <BotIcon name="Settings" />Set up Transparency {#config}

1. Run the [`/settings` command](../setup.md#settings).
2. Open the "**Moderation**" tab.
3. Click "**Configure**" next to "**Transparency**".

The screen gives you access to the "**Periodic recaps**", the "**Public modlog**" and the "**/transparency command**" toggle.

<Settings start="transparency" />

## <BotIcon name="Calendar" />Periodic recaps {#recaps}

A recap is a numbered summary of moderation actions, posted automatically in a channel at the frequency you choose. It contains:

- the **total number of moderation actions** over the period;
- the breakdown by sanction type (bans, softbans, kicks, timeouts, mutes, jails, warnings and other actions);
- the number of **scams blocked by [ScamLens](./scam-images.md)**;
- the split between **automatic** actions and **team** actions.

### Create a recap {#create-recap}

<SettingsPath to={['Moderation', 'Transparency', 'Periodic recaps']} />

1. Click "**Add**" next to a free slot.
2. The new recap's screen opens: set its **frequency**, its publication **channel**, optionally a role to **mention**, then click "**Enable**" to the right of the title.

To come back to a recap later, click "**Edit**" next to it in the list.

<Settings start="recaps" />

A new recap is created disabled. By default, it is weekly and published around 08:00 in the public modlog's channel.

The available frequencies are: **Weekly**, **Every two weeks**, **Monthly**, **Quarterly** and **Yearly**. Two recaps with the same frequency can't be published in the same channel.

From a recap's screen, you can also:

- "**Rename**" the recap (leave the field empty to go back to the frequency's name);
- set its publication "**Schedule**" (see below);
- click "**Feed /transparency**" to make it the source of the [`/transparency` command](#command);
- "**Delete**" it.

You get **1 recap**, or **5** with <PremiumTag /> (for example a weekly recap for the team and a public monthly recap).

### Publication schedule {#recap-schedule}

1. On a recap's screen, click "**Schedule**".
2. In the window, choose the "**Publication time**" (local time, from `00:00` to `23:00`).

<SettingsModal name="recapSchedule" />

| Version | Publication time |
|---|---|
| Free | Within a 12-hour window starting from the chosen time |
| <PremiumTag /> | Around the chosen time, within 1 hour |

The chosen time follows the **server's time zone**, shown under the "**Schedule**" line. It is set only once for the whole server:

<SettingsPath to={['General', 'Timezone']} />

Click "**Edit**", then choose your offset in "**Timezone (UTC)**", or enter a "**Custom timezone (optional)**" like `Europe/Paris`, which takes priority and handles daylight saving time automatically.

<SettingsModal name="timezone" />

## <BotIcon name="Logs" />Public modlog {#modlog}

The public modlog publishes **every moderation action** in a channel visible to your members, with only the information you choose to display.

<SettingsPath to={['Moderation', 'Transparency', 'Public modlog']} />

1. Select a channel, or click "**Create one for me**" (RaidProtect creates the `public-modlog` channel, read-only for `@everyone`).
2. In "**Displayed information**", choose: "**Reason**", "**Moderator**", "**Duration**", "**Sanctioned member**" (default: Reason and Duration).
3. In "**Published sanctions**", choose: "**Manual (team)**" and/or "**Automated (RaidProtect)**" (default: both).
4. Click "**Enable**" to the right of the screen's title.

<Settings start="modlog" />

When the action is automatic and moderator display is on, the modlog shows "RaidProtect" instead of the moderator's name.

Modlog messages ping no one: neither the sanctioned member nor the moderator gets a mention.

## <BotIcon name="Search" />The `/transparency` command {#command}

<Command name="/transparency" />

Any member can use it to view the **latest transparency report**, the one for the last completed period. Only they see the reply.

- The command must be enabled with the "**/transparency command**" toggle on the Transparency screen.
- If you have several recaps, the "**Feed /transparency**" button on a recap designates it as the source used by the command. This recap is marked with a ⭐ in the list.

## Frequently asked questions {#faq}

### How do I show sanctions to my members on Discord?

Enable the [public modlog](#modlog): RaidProtect posts every moderation action in the channel of your choice, with the information you tick. To show only numbers, schedule a [periodic recap](#recaps) instead.

### Is Transparency free?

Yes. The free version includes 1 recap, published within a 12-hour window. [Premium](/premium) lets you schedule 5, published within an hour of the chosen time.

### Does the sanctioned member get a notification from the public modlog?

No. Modlog messages mention neither the sanctioned member nor the moderator.

### How many recaps can I schedule?

Just one in the free version, up to five with [Premium](/premium).

### At what time is the recap published?

At the time you choose, in the server's time zone set in the "**General**" tab of `/settings`. In the free version, publication happens within a 12-hour window starting from that time; with Premium, within one hour.

### Do my members see who sanctioned them?

Only if you check "**Moderator**" in the public modlog's displayed information. For an automatic action, the modlog then shows RaidProtect.
