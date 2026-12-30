---
title: "Discord anti-scam: block scam images automatically"
heading: "Block scam images with ScamLens"
sidebar_label: Scam images
description: "ScamLens, RaidProtect's anti-scam, deletes scam images from your Discord server and sanctions hacked accounts. On by default."
keywords: ["scam", "fake image", "fake giveaway", "MrBeast", "crypto scam", "casino", "phishing", "screenshot"]
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

A member of your Discord server suddenly posts a fake giveaway or a casino promotion: it is often a [hacked account](/learn/token-grabber) spreading a scam. **ScamLens**, RaidProtect's anti-scam, analyzes posted images, deletes known **scam images** and sanctions the account that sent them.

<AntiScamMockup />

<InBrief>

- <BotIcon name="ScamLens" />**What it's for:** removing [scam](/learn/discord-scams) images (crypto, fake giveaways, fake casino promotions) before a member gets tricked.
- <BotIcon name="Time" />**By default:** on as soon as RaidProtect joins your server, with nothing to set up.
- <BotIcon name="Settings" />**Where to set it:** <SettingsPath to={['Protection', 'Automod', 'Images']} />

</InBrief>

## <BotIcon name="ScamLens" />How does it work? {#working}

ScamLens compares every posted image to known scams. Images added to a message by editing it are analyzed like those of a new message.

What happens next depends on the result:

| Result | Message | Author |
|---|---|---|
| **Certain match** | Deleted immediately | Sanctioned. The sanction log names the channel concerned. |
| **Uncertain match** | Deleted as a precaution | No immediate sanction: [your team decides](#incident). |
| **Scam confirmed later** | Deleted at that point | No automatic sanction: [your team decides](#confirmed-later). |

The sanction reason is "Scam (Crypto Images) detected". On a <PremiumTag /> server, the sanctioned member also receives a private message.

The text of messages is not used to recognize a scam. It is only used to find copies of an edited scam message: the same text posted by the same author in other channels is deleted along with it.

ScamLens only handles **images**. Other types of spam are handled by the [Anti-spam](./anti-spam.mdx) and the [HoneyPot](./honeypot.md).

### Uncertain match {#incident}

Messages deleted as a precaution from the same member form an **incident**, described in a single moderation log. It is sent one minute after the first message, unless the member was sanctioned in the meantime. It is then updated with every new message: channels affected, images hidden as spoilers.

The "**Sanction**" and "**Ignore**" buttons of the log let your team decide, with the `Timeout Members` permission. If ScamLens confirms the scam within 15 minutes after the last message, the sanction is applied on its own and noted in the log.

### Scam confirmed later {#confirmed-later}

RaidProtect deletes the message but does not sanction on its own. A card in your moderation logs shows the planned sanction, with "**Sanction**" and "**Ignore**" buttons. You need the `Timeout Members` permission to decide. More than 24 hours after the message was sent, no card is sent.

## <BotIcon name="Settings" />Set up ScamLens {#config}

ScamLens is one of the [Automod](./automod.md) filters. It is set on the "**Image filter**" screen.

1. Run the [`/settings` command](../setup.md#settings).
2. Open the "**Protection**" tab.
3. Click "**Configure**" next to "**Automod**".
4. Click "**Configure**" next to "**Images**".

<Settings start="imageFilter" />

### Enable or disable ScamLens {#toggle}

On the "**Image filter**" screen, click "**Disable**" (or "**Enable**") at the top right. Each change is recorded in your logs.

### Choose the sanction and its duration {#sanction}

| Selector | Choices | "**Default**" |
|---|---|---|
| "**Sanction applied**" | Ban, Softban, Jail, Kick, Timeout or Warning | Your [HoneyPot](./honeypot.md#sanction)'s sanction if it is on, otherwise a Timeout |
| "**Sanction duration**" | 5 minutes, 1 hour, 1 day or "**Custom value**" (for example `30m`, `2h`, `7d`) | Your HoneyPot's duration if it is on, otherwise **1 day** |

A duration chosen here is specific to ScamLens, independent of Anti-spam and HoneyPot. It also applies to sanctions that arrive later.

- A **Jail** without a configured role becomes a **Timeout**.
- If your server has a [Mute role](./sanctions.mdx#mute), a timeout longer than your [mute threshold](./sanctions.mdx#mute-threshold) goes through this role.
- The public message announcing the sanction follows the "**Public sanction message**" setting of the [Anti-spam](./anti-spam.mdx#public-message), which can be turned off with <PremiumTag />.

## <BotIcon name="Custom" />Image catalog <span className="badge-premium">Premium</span> {#catalog}

The global "Crypto Scam" catalog, managed by us, applies on all servers.

<PremiumCard only compact>

On top of this catalog, you can block **your own images**, whatever their content: fake Nitro screenshots, visuals of a scam targeting your community, images banned on your server...

**Limits:** 2 lists per server, 10 images per upload.

</PremiumCard>

### Create a list {#lists}

<SettingsPath to={['Protection', 'Automod', 'Images', 'Image catalog']} />

1. Click "**Create a list**" and give it a name.
2. Choose the list's "**Verification channel**".
3. Click "**Add images**" and send up to 10 images. The result shows the images added, the variants attached, the duplicates ignored and the images refused.

The images of a list are deleted as soon as they reappear on your server, and their author receives the [filter's sanction](#sanction), or [the list's own](#list-sanction) if you gave it one. The sanction's reason names the list ("Image from the "_name_" list"). Without a sanction, the deletion is noted in your moderation logs, with the channel and the list.

### List sanction {#list-sanction}

Each list has its own screen. Click "**Adjust**" next to the list, then choose "**Sanction of this list**" and, if needed, its duration. "**Same as the filter**" (default) keeps the sanction of the Images filter.

### Delete a list {#delete-list}

On the list's screen, "**Delete the list**" erases it after confirmation. This is permanent: its reference images are no longer detected and its own sanction disappears. Sanctions already applied remain. A list created with Premium can be deleted even after the subscription ends.

### Verification channel {#review}

When an image looks like an image in your list without a certain match, we flag it in the list's **verification channel** ("Verification required: list ..."), with two buttons:

- "**Confirm, it's forbidden**": the image joins the catalog, the message is deleted and its author sanctioned.
- "**Dismiss, it's clean**": this image will no longer trigger a verification.

You need the `Manage Server` permission to decide. Without a verification channel, you aren't told about uncertain matches.

## <BotIcon name="Activity" />Transparency {#reports}

Every scam blocked by ScamLens:

- shows up in your server's [Transparency recaps](./transparency.md#recaps) ("X scams blocked by ScamLens");
- is counted in the [HoneyPot](./honeypot.md)'s flagged accounts counter;
- strengthens the protection of **all servers** that use RaidProtect.

### Our monthly reports {#recaps}

Every month, we publish the **[Threat Weather](/blog/tags/threats)**, a public review of ScamLens's activity. Figures are cumulative since the [launch on February 14, 2026](/blog/scamlens-early-activation), across all servers protected by RaidProtect:

| Report | Scam images deleted | Compromised accounts identified |
|---|---|---|
| [1-month review](/blog/scamlens-1-month-recap) *(Mar 2026)* | 260,000 | 15,000 |
| [April 2026](/blog/threat-weather-april-2026) | 1,400,000 | 40,000 |
| [May 2026](/blog/threat-weather-may-2026) | 2,300,000 | 80,000 |
| [June 2026](/blog/threat-weather-june-2026) | 4,000,000 | 160,000 |

## Frequently asked questions {#faq}

### How do I block scam images on Discord?

Add RaidProtect to your server: ScamLens is on from the moment it joins. It deletes known scam images and sanctions the account that posts them, with nothing to set up.

### Why is a member of my server posting casino or crypto images?

Their account is often [hacked](/learn/token-grabber): someone else is using it to spread the scam. ScamLens deletes these images and [sanctions the account](#sanction).

### Is ScamLens free?

Yes. Detection of known scam images, deletion and sanction are free and on by default. Only the [image catalog](#catalog), for blocking your own images, is reserved for [Premium](/premium) servers.

### How do I block a specific image on my Discord server?

With [Premium](/premium), create an [image list](#lists) and add the image to it. It is deleted as soon as it reappears on your server, and its author receives the sanction of your choice.

### Do I need to set up ScamLens?

No. ScamLens is enabled by default the moment RaidProtect joins your server. You are protected right away, with nothing to configure.

### Does ScamLens block anything other than images?

No, ScamLens only handles images. By default, it blocks known scam images. Premium servers can also add their own images to it with the image catalog. Other types of spam are handled by the [Anti-spam](./anti-spam.mdx) and the [HoneyPot](./honeypot.md).

### What sanction is applied to a scam image?

By default, ScamLens applies your [HoneyPot](./honeypot.md#sanction)'s sanction and duration, or a one-day Timeout if the HoneyPot is not on. You can choose another sanction and another duration in `/settings`, Protection tab, Automod module, Image filter screen.

### How do I turn off ScamLens?

In `/settings`, Protection tab, click "**Configure**" next to Automod, then next to Images, and use the switch at the top right of the Image filter screen.
