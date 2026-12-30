---
title: "Enable Community on a Discord server"
sidebar_label: Enable Community
description: "Enable Community on your Discord server in four steps, to unlock RaidProtect's DM Lock and invite locking."
keywords: ["community server", "enable community", "community mode", "community features"]
---

Community is a Discord mode that unlocks extra safety settings on your server. Some of RaidProtect's protections rely on it. This guide shows you how to enable it.

Community is needed for:
- the [DM Lock](../features/dm-lock.mdx);
- [raid mode](../features/raid-mode.md) and the [Join Lock](../features/join-lock.mdx), **only** with the "**Lock invites**" action during the raid (the default setting).

The [captcha](../features/captcha.md) and the other raid mode actions ("**Kick everyone arriving**", "**Send to the captcha**", "**Captcha frozen during the raid**") work without the community.

## <BotIcon name="ServerOwner" />Before you start {#requirement}

You must be an administrator of the Discord server.

## <BotIcon name="Succeed" />Enable Community {#steps}

1. **Open your server's settings.** Click the server name at the top left, then "**Server Settings**".

2. **Open the "Enable Community" tab** in the sidebar, then click "**Get Started**". If the tab is called "**Community Overview**", it is already enabled: there is nothing to do.

   ![Discord Community activation screenshot](../assets/rp-enable-community.webp)

3. **Follow Discord's wizard**:
   - enable email verification for all members;
   - enable the explicit content filter;
   - choose a rules channel and an announcements channel;
   - accept the Community server guidelines.

4. **Click "Finish Setup".** The "Community" badge then appears on your server.

## <BotIcon name="Settings" />Turn on RaidProtect's protections {#use}

Is Community on? Now set up the protections that needed it, with the [`/settings` command](../setup.md#settings):

- **[DM Lock](../features/dm-lock.mdx)**: <SettingsPath to={['Protection', 'DM Lock']} />, "**Edit**" button.
- **[Raid mode](../features/raid-mode.md#config)**: <SettingsPath to={['Arrivals', 'Auto RaidMode']} />, "**Configure**" button.

If a box asked you to enable the community, click "**Refresh**": it disappears once the community is enabled.

## Frequently asked questions {#faq}

### Does enabling Community make the Discord server public?

No. Discord states it on the activation page: Community does not make your server visible in Server Discovery searches.

### Can I use RaidProtect without enabling Community?

Yes. The [captcha](../features/captcha.md) works without it, and so does [raid mode](../features/raid-mode.md#action), if you choose an action other than "**Lock invites**". The [DM Lock](../features/dm-lock.mdx), however, always requires Community.
