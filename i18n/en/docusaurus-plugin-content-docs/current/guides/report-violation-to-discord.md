---
title: "How to report a message or account to Discord"
heading: "Report a message, account or server to Discord"
sidebar_label: Report a violation to Discord
description: "Report a message, profile or server to Discord, step by step: where to click, what evidence to keep, and what happens next."
keywords: ["report to Discord", "contact Discord", "Trust and Safety", "harassment", "threats"]
---

import Figure from '@site/src/components/learn/visuals/Figure';
import {ReportScene} from '@site/src/components/learn/visuals/defence';

A user harasses your members, shares illegal content or posts private information? Banning them protects your server, but their account stays active elsewhere. Report them to Discord's **Trust & Safety** team: if the violation is confirmed, they risk a warning, and up to the deletion of their account.

## <BotIcon name="Warning" />Which violations should you report? {#types-of-violations}

- **Report to Discord:** behavior that is **harmful to the community** (spam, promotion of illegal content…) and **serious harm to a person** (doxxing, harassment).
- **Handle without Discord:** for less serious behavior, **ban** the user from your server, or [block them](https://support.discordapp.com/hc/en-us/articles/217916488-Blocage-et-param%C3%A8tres-de-confidentialit%C3%A9) across all of Discord.
- **If you aren't a moderator of the server:** also tell its moderation team, who must act.

Discord's rules are described in its [Community Guidelines](https://discord.com/guidelines). Its [Terms of Service](https://discord.com/terms) are more legal and harder to read.

## <BotIcon name="Report" />Report from Discord {#report-to-tns}

This is the fastest method: Discord receives the message directly, with its author and date.

<Figure caption="You report from the message's menu.">
  <ReportScene />
</Figure>

### A message {#report-message}

1. **Right-click** the message, or **long press** it on mobile.
2. Choose "**Report Message**".
3. Choose the violation, add details on the next screen, then send.

:::warning
**Report before you delete.** Once a message is erased, you can no longer report it. Banning its author while deleting their recent messages has the same effect.
:::

### A profile {#report-profile}

Does the username, avatar or bio break the rules? Open the profile, click the **three dots**, then "**Report Profile**". Check what's wrong.

### A server {#report-server}

On mobile, tap the **server name**, then scroll down to "**Report Server**". If you can't find the option, report several messages from the server: they are what shows the violation.

## <BotIcon name="Search" />Keep evidence {#evidence}

<Anchor id="recover-evidences" />Keep the **link** to each message, especially for repeated incidents or a complaint: right-click the message, then "**Copy Message Link**". Also note the account's [ID](./id.mdx), which stays the same when the username changes.

A screenshot alone doesn't prove much to Discord, because it's easy to fake. It's still useful for your team.

:::danger
In case of immediate danger, contact your country's emergency services first. Discord can't step in on their behalf.
:::

## <BotIcon name="Info" />Report illegal content in the European Union {#dsa}

If you live in the European Union, you can also report illegal content with the **[discord.com/report](https://discord.com/report)** form. It asks for the message link.

## <BotIcon name="Time" />What happens next? {#discord-response}

- **Your report is anonymous.** Discord doesn't tell the person who reported them.
- **The timing depends on severity.** For the European form, Discord aims for 24 to 48 hours for serious cases, and about a week for the others.
- **You don't always get a reply.** Discord may remove the content, or warn or suspend the account, without giving you the details.
- **Don't send the same report ten times:** duplicates slow down processing.

In the meantime, protect your server: [ban](../features/moderation.mdx#ban) the account, and keep a record with the [logs](../features/logs.md).
