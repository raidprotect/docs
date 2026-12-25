---
title: "Discord Onboarding and captcha: make them work together"
sidebar_label: Onboarding and Captcha
description: "Is the verification channel invisible to your new members? Set up Discord's Onboarding so they can pass the captcha."
keywords: ["Discord onboarding", "onboarding questions", "default channels", "rules screening"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Discord's **Onboarding** chooses which channels your new members see. If `#verification` is not one of them, they cannot find the [captcha](../features/captcha.md) and stay stuck at the entrance. In most cases, RaidProtect fixes the problem for you: start with step 1.

Onboarding is in **Server Settings** > **Onboarding**. For RaidProtect's welcome message and automatic roles, see the [Arrivals and welcome](../features/onboarding.md) page instead.

## <BotIcon name="Settings" />Step 1: let RaidProtect fix it {#auto-fix}

1. Run the [`/settings` command](../setup.md#settings).
2. Open the "**Arrivals**" tab.
3. Click "**Configure**" next to "**Captcha**".
4. If a box says the verification channel **is not visible by default**, click:
   - "**Move into** _category_" to put the channel in a category already visible to new members;
   - or "**Create a new category**" so that we create a "Welcome" category added to the default channels.

The channel keeps its permissions when it is moved.

<Settings start="captcha" />

The same screen flags **leaks** of the `@Unverified` role: a role given by Onboarding that bypasses verification, or a channel still visible to members being verified. The "**Fix**" button closes the channels concerned. See the [Captcha screen alerts](../features/captcha.md#alerts).

## <BotIcon name="Key" />Step 2: check the channel's permissions {#permissions}

RaidProtect sets the permissions of the `#verification` channel and of the `@Unverified` role itself. If you changed them, check them:

1. Right-click the `#verification` channel, then click "**Edit Channel**".
2. Open the "**Permissions**" tab and check that:
   - `@everyone` **does not** have the permission to view the channel;
   - `@Unverified` **has** the **View Channel** and **Read Message History** permissions;
   - `@Unverified` **cannot** send messages. This is normal: verification is done with the "**Verify**" button.

## <BotIcon name="ChannelText" />Step 3: check the default channels {#default-category}

If you prefer to fix it by hand, without step 1:

1. Open **Server Settings** > **Onboarding**.
2. In the **Default Channels** section, check that the category containing `#verification` is checked.
3. If it is not, check it or move `#verification` into a checked category.
4. Save the changes.

![Onboarding category verification screenshot](../assets/rp-welcome-category.webp)

## <BotIcon name="Refresh" />Step 4: refresh the check in RaidProtect {#refresh-config}

<SettingsPath to={['Arrivals', 'Captcha']} />

If a box is still shown, click "**Refresh**". When the box disappears, the captcha is working properly.

## <BotIcon name="User" />Step 5: test with another account {#test-account}

1. Join the server with another Discord account.
2. Check that the `#verification` channel is visible on arrival.
3. Click "**Verify**", then solve the puzzle.
4. Check that the account now has access to the other channels.

## <BotIcon name="Warning" />Common problems and solutions {#common-issues}

| Issue | Solution |
|---------|----------|
| The `#verification` channel stays invisible | Click "**Move into** _category_" on the Captcha screen, or put the channel in a **checked category** of Discord's Onboarding. |
| The `@Unverified` role cannot write | This is normal: the member clicks "**Verify**". |
| An unverified member sees other channels | Click "**Fix**" in the leak box of the Captcha screen, and remove the roles that Discord's Onboarding gives on arrival. |
| The captcha does not work after a change | Click "**Refresh**" on the Captcha screen. |

For other captcha problems, see the [troubleshooting](./malfunctions.md#captcha) page.
