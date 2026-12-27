---
title: "Discord AutoMod: block links, words and scam images"
heading: "AutoMod: filter links, words and images"
sidebar_label: Automod
description: "Block links, banned words, invites and scam images on your Discord server with the AutoMod set up from RaidProtect."
keywords: ["swear words", "bad words", "banned words", "word filter", "block a word", "block links", "anti-link", "Discord invites", "insults"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

A [scam](/learn/discord-scams) link, an insult or an invite to another server can be posted at any hour, even when no moderator is around. RaidProtect's **Automod** removes this content on its own, with its own filters and those of **Discord's AutoMod**, gathered on a single screen. Each filter has its own sanction for the message's author.

<InBrief>

- <BotIcon name="Filter" />**What it's for:** blocking the links, files, words, invites and nicknames you don't want.
- <BotIcon name="ScamLens" />**By default:** the [Images](#images) filter is on. You turn on the others as needed.
- <BotIcon name="Settings" />**Where to set it:** <SettingsPath to={['Protection', 'Automod']} />

</InBrief>

## <BotIcon name="Filter" />How does the Automod work? {#working}

Two tools have almost the same name:

- **Discord's AutoMod** is built into Discord. It blocks the message **before it is sent**: nobody sees it. RaidProtect creates and sets its rules for you.
- **RaidProtect's Automod** is the screen that gathers all the filters. For those Discord doesn't offer, RaidProtect reads the message and deletes it **right after it is sent**.

Here are the filters, in the order the screen shows them:

| Filter | What it targets | Who enforces it |
| --- | --- | --- |
| [Images](#images) | Known scam images | RaidProtect |
| [Files](#files) | Refused extensions, such as `.exe` | RaidProtect |
| [Links](#links) | All links, or only dangerous ones | Discord for blocking, RaidProtect for scanning |
| [Messages](#rules) | Words, regexes and ready-made rules | Discord, and RaidProtect with <PremiumTag /> |
| [Other servers](#servers) | Invites, forwarded messages and server tags | RaidProtect, or Discord if all invites are refused |
| [Member profiles](#profile) | Problematic nicknames | Discord, and RaidProtect with <PremiumTag /> |
| [Discord filters](#discord) | Spam, mention spam and flagged words | Discord |

## <BotIcon name="Settings" />Set up the Automod {#config}

1. Run the [`/settings` command](../setup.md#settings).
2. Open the "**Protection**" tab.
3. Click "**Configure**" next to "**Automod**".
4. Click "**Configure**" next to the filter you want to set.

<Settings start="automod" />

As long as a filter is disabled, the bottom of its screen says so: "**This filter is disabled**: the rules above do not apply", with an "**Enable**" button. If you leave the screen of a filter you changed without enabling it, RaidProtect offers to enable it before you go ("**Leave disabled**" is preselected).

## <BotIcon name="ScamLens" />Scam images {#images}

The **Images** filter is **on by default**, with nothing to set up.

<FeatureCard icon="ScamLens" to="/docs/features/scam-images">

ScamLens deletes known scam images (crypto scams, fake giveaways, fake casino promotions) and sanctions their author. Find out how it works, how to choose the sanction and what the image catalog contains.

</FeatureCard>

## <BotIcon name="Rules" />File extensions {#files}

The **File extensions** filter deletes files whose extension is refused. You can block some extensions (blocklist) or only allow some (allowlist), server-wide or channel by channel.

- Your team (**Manage Server** or **Manage Messages** permissions) is never targeted.
- Files in a forwarded message count too.
- A thread follows the rules of its channel.

### Configuration {#files-config}

<SettingsPath to={['Protection', 'Automod', 'Files']} />

1. Turn the filter on with the switch at the top right.
2. Under "**Entire server**", choose a mode: "**Disabled**", "**Blocklist**" or "**Allowlist**".
3. Tick **groups**: Executables, Images, Videos, Audio, Archives, Documents.
4. If needed, enter other extensions separated by commas, for example `exe, msi`. The dot is optional.

A rule accepts 50 free extensions at most, on top of the groups.

<Settings start="files" />

:::warning
An allowlist with no extension accepts no file: any file sent is deleted.
:::

### Rules per channel and per category {#files-channels}

The "**Add, edit or remove a channel**" selector does it all:

- **Add a rule**: choose "**Add a channel**", then a channel, a thread or a category. A category rule applies to all its channels.
- **Edit a rule**: choose a channel that is already set.
- **Remove a rule**: choose the "**Delete**" mode.

Rules add up: an extension that no rule names goes through every rule. If several rules name the same extension, **the most specific one** decides: channel, then category, then server. For example, an `.exe` allowed in a channel goes through despite the server's blocklist.

| | Free | <PremiumTag /> |
|---|---|---|
| **Rules per channel** | 1 (the first channel set) | 20 channels or categories |
| **Category rule** | No | Yes |

Without Premium, the extra rules are kept but inactive.

### Corrupted files {#files-disguised}

A file renamed to pass for an image or a video (an `.exe` renamed to `.png`) is recognized: Discord can't read it as a real image.

An allowlist always refuses it. The "**Always refuse corrupted files**" option also deletes it in every channel, even without an allowlist.

### Sanction {#files-sanction}

Each refused file is deleted along with its message. In "**Sanction for deleted messages**", also choose a sanction for its author, or "**Message deleted only**". The sanction applies at most once per minute and per member.

Every deleted message is recorded in your [moderation logs](./moderation.mdx#logs), with the file, channel and extension involved. Sanctions appear in the [sanction history](./sanctions.mdx) with the reason "File with a refused extension".

### Exceptions {#files-ignored}

At the bottom of the screen, click "**Edit**" next to "**Exceptions**" to choose the roles and members whose files always go through, 25 at most for each selector. For a channel, give it [its own rule](#files-channels) instead.

## <BotIcon name="Search" />Links {#links}

The **Links** screen gathers everything about links posted in messages. Two ways to go about it:

- **[Block links](#links-block)**: every link is refused, except the ones you allow.
- **[Scan links](#links-scan)**: links go through, and RaidProtect only deletes the problematic ones.

You can turn on both: scanning then checks what blocking lets through (exempt roles and channels, allowed domains). A single list of [allowed domains](#links-domains) applies to both.

<SettingsPath to={['Protection', 'Automod', 'Links']} />

<Settings start="links" />

### Block links {#links-block}

Discord refuses any message that contains a link, before it is sent, except to your [allowed domains](#links-domains) and [GIF sites](#links-gifs).

This is the "**Links**" [ready-made rule](#rules-catalog) of Messages: it has the same settings (exceptions, message to the author, sanction) and goes to Discord when you click "**Save**".

#### GIFs {#links-gifs}

A GIF picked in Discord is actually a link. The rule therefore lets **Tenor**, **Klipy**, **Giphy** and **Imgur** through. To block one of these sites, uncheck it in "**Allowed GIF and image sites**", then save.

### Link scanning {#links-scan}

RaidProtect follows every posted link to its destination, even shortened or written without `https://`, and checks it against lists of malicious sites. Edited messages are checked too. Scanning is off by default.

<SettingsPath to={['Protection', 'Automod', 'Links', 'Link scanning']} />

1. Turn scanning on with the switch at the top right.
2. In "**Deleted links**", tick what RaidProtect deletes.
3. In "**Action**", choose what happens next.

<Settings start="linkScan" />

| Link type | What it covers | By default |
| --- | --- | --- |
| **Dangerous links** | Phishing, scams, viruses, or IP loggers, which record members' IP addresses. | Deleted |
| **Suspicious links** | Imitate a known site or redirect abnormally. Not proof: the site may be honest. | Reported |
| **Adult sites** | Pornography and erotic content. | Go through |
| **Shocking sites (gore)** | Real violence, injuries. | Go through |
| **Gambling** <PremiumTag /> | Online casinos and betting. | Go through |
| **Dating sites** <PremiumTag /> | Tinder, Badoo, Meetic and other dating sites. | Go through |
| **Piracy** <PremiumTag /> | Films, series, games and software shared illegally. | Go through |
| **Shortened links and redirects** <PremiumTag /> | bit.ly and others, or a link leading to another site. | Go through |

- A dangerous or suspicious link that you **untick** is still reported to your team.
- Adult and shocking sites remain allowed in **18+ channels**.
- A **shortened link** is always followed: if it leads to a dangerous site, it is treated as a dangerous link, without Premium.

### Action {#links-action}

The action applies to all ticked links:

- "**Delete the message only**": the message disappears, without a sanction.
- "**Delete and send an alert**": the message disappears, and your team chooses the sanction from the [alert](#links-alerts).
- **A sanction**: the message disappears and its author is sanctioned automatically, for the duration you choose. A member gets one sanction per minute at most.

The author of a deleted message is told so in the channel by a short message, removed after 8 seconds. You can turn it off under "**Alerts**".

### Alerts {#links-alerts}

Each alert is a [report](./reports.md): it shows the link, the address it leads to and the reason. Your team takes it in charge, then can:

- choose a sanction;
- delete the message with "**Delete message**" (**Manage Messages** permission);
- let the site through in the future with "**Allow this domain**" (**Manage Server** permission).

Alerts arrive in your [report channel](./reports.md#config-channel), or in your moderation logs if you don't have one. Click "**Edit**" next to "**Alerts**" to choose another channel, the role to mention, or to mention no one. A mention is sent every 5 minutes at most.

### Allowed domains {#links-domains}

The same list applies to blocking and to scanning, subdomains included. Write domains like `example.com`, one per line or separated by commas. Each change applies right away.

Scanning never deletes an allowed domain, but it stays alert:

- if it appears on a list of malicious sites, you get an alert;
- if it redirects to another site, the destination is checked.

**Limits:** 25 domains, 100 with <PremiumTag />.

### Invites {#links-invites}

Discord invites are set in [Other servers](#servers), and the Links screen reminds you what happens to them. When "**Block links**" is on:

- if Other servers sorts them with a list, blocking lets them through and your lists decide;
- otherwise, they are blocked like the other links.

The "**Also block invites**" option, in the Links rule, refuses them all, even those your lists accept.

### Test a link {#links-test}

At the bottom of the scanning screen, click "**Test a link**" and paste the address: RaidProtect follows it and tells you what it would do with it, without deleting anything.

### Exceptions {#links-ignored}

By default, scanning checks neither your team (**Manage Server** or **Manage Messages** permissions) nor bots. Under "**Exceptions**", you can:

- include them, except the server owner;
- choose channels, roles and members whose links always go through.

A bot is never sanctioned, only its message is deleted.

### Advanced settings <span className="badge-premium">Premium</span> {#links-advanced}

With <PremiumTag />, each type of link has its own action: report, delete, delete and alert, or delete and sanction. You also choose the themes allowed in 18+ channels.

## <BotIcon name="Custom" />Messages {#rules}

**Messages** rules block words, regexes (text patterns) or RaidProtect's [ready-made rules](#rules-catalog). Like the [Discord filters](#discord), they go through Discord's AutoMod: the message is blocked before it is sent.

Discord only accepts **6 word rules per server**. RaidProtect fits all your rules into them, up to **25 rules**. "**Place at Discord**" shows how many of the 6 are used, including those of other administrators or other bots. With <PremiumTag />, RaidProtect [enforces itself](#rules-raidprotect) the rules that don't fit.

<SettingsPath to={['Protection', 'Automod', 'Messages']} />

<Settings start="contentRules" />

### Add a rule {#rules-add}

Choose the type of rule in the "**Add a rule…**" menu:

| Type | What the rule blocks |
| --- | --- |
| **Word list** | Messages that contain one of the words or phrases, one per line. |
| **Regex** | Messages in which one of the regexes finds a match, one regex per line. For experienced users only: a badly written regex blocks ordinary messages. |
| **Mentions** | Member and role mentions written in a message: all except the chosen ones, or only the chosen ones. |
| **Ready-made rule** | See [Ready-made rules](#rules-catalog). |

- **Wildcards:** `word*` blocks what starts with "word", `*word*` anything that contains it.
- **Words and regexes together:** a word rule can also take regexes, and the other way around. Its screen has a "**Blocked words**" line and a "**Regex**" line, and it blocks the message as soon as either one finds something.
- **Mentions:** the ping of a reply always goes through, and `@everyone` and `@here` are not affected.
- **Examples:** a message to block is recommended, for the [checks](#rules-checks).

Beyond 25 message rules, delete one to add another.

<details>
<summary>Rule limits and regex syntax</summary>

| Item | Limit |
| --- | --- |
| **Blocked words** | 1,000 per rule, 60 characters at most each |
| **Regexes** | 10 per rule, 260 characters at most each |
| **Members and roles of a Mentions rule** | 25 members and 25 roles |
| **Allowed words** | 100 per rule, 60 characters at most each |
| **Exceptions** | 25 roles and 25 channels or categories |
| **Examples** | 10 messages to block and 10 to let through |

Regexes are written in Discord's dialect (Rust): no lookahead or lookbehind assertions and no backreferences. Try them first on [regex101](https://regex101.com/?flavor=rust). A regex that Discord would refuse is flagged before saving, with the passage at fault.

</details>

### Ready-made rules {#rules-catalog}

RaidProtect writes and maintains these rules for you:

| Rule | What it blocks |
| --- | --- |
| **Native emojis** | Unicode emojis (😀, 🎉…), flags included. Custom server emojis go through, as do the ones you add to "**Allowed emojis**". |
| **Allowed alphabets** | Messages written in an alphabet other than the chosen ones (Latin, Cyrillic, Greek, Hebrew, Arabic, Korean, Japanese, Chinese, Thai, Indian). Digits, punctuation and emojis always go through. |
| **Zalgo** | Text overloaded with stacked accents, which spills over neighboring messages. |
| **Invisible characters** | Invisible spaces used to get around filters or to send empty messages. |
| **Links** | Messages that contain a link, including masked links and links written without `https://` to the domain extensions most used by scams (`.top`, `.cfd`, `.sbs`, `.xin`…). |
| **Invites** | All Discord invites, except your server's custom address. |
| **Formatting** | The chosen formatting: large headings, small text, quotes, lists, code blocks, spoilers, masked links. |

Two of these rules can also be turned on elsewhere in the Automod:

- **Links**, from the [Links](#links-block) screen. It follows your [allowed domains](#links-domains) and lets [GIFs](#links-gifs) through, unless you untick their site.
- **Invites**, with the "**All refused**" mode of [Other servers](#servers-working).

When a rule has a new version, its "**Version**" line says so. Without Premium, click "**Update**". With <PremiumTag />, it moves to the latest version on its own.

### Rule settings {#rules-settings}

Click a rule in "**Edit a rule…**" to set:

| Setting | Effect |
| --- | --- |
| "**Allowed words & Exceptions**" | The words, roles and channels the rule lets through. |
| "**Name, message and reason**" | The rule's name, the message shown to the author of the blocked message instead of Discord's, and the reason attached to sanctions. |
| "**Sanction**" | The RaidProtect sanction applied when the rule blocks a message. A new rule starts with a 10-minute timeout. "**None, message blocked only**" applies no sanction. |
| "**Examples**" | Messages the rule must block, and close ones it must let through. When a message to let through is blocked, the screen quotes the word or regex at fault. |

- **Allowed words:** they never trigger the rule, even if they contain a blocked word. `*` wildcards are accepted. The Zalgo, Invisible characters and Formatting rules don't have any.
- **Exceptions:** choose roles and channels or categories, 25 of each at most. A category covers all its channels. A single member can't be exempted. Discord accepts 20 roles per rule: beyond that, the rule must be [enforced by RaidProtect](#rules-raidprotect).
- **A rule's own message:** it costs one of Discord's 6 rules, shared only with rules that have the same message.
- **Several rules on the same message:** the heaviest sanction applies.

### Knowing where a rule is enforced {#rules-placement}

Under the rule's description, a line tells you:

- "**Discord, rule "Messages"**": Discord enforces it.
- "**RaidProtect**": RaidProtect enforces it, with <PremiumTag />.
- "**Not enforced**", with the reason: Discord's 6 rules are full, too many exceptions, or a pattern Discord can't read.

When Discord's 6 rules are full, the slots go to the oldest rules. Without Premium, the list points it out: disable a rule that can wait, and its slot goes to the next one when you save.

### Rules run by RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

<PremiumCard only compact>

A rule that doesn't fit at Discord is enforced by RaidProtect, with the same words, the same exceptions and the same sanction. This is the case when:

- Discord's 6 word rules are full;
- the rule exempts more than 20 roles;
- Discord can't read its pattern;
- a [profile rule](#profile-raidprotect) has its own exceptions, or the server's profile rule belongs to an administrator or another bot.

Discord blocks a message before it is sent. RaidProtect deletes it right after, and also checks edited messages. Members who have the **Administrator** or **Manage Server** permission are never targeted, as with Discord.

"**Execution budget**", at the top of the list, shows the share already used by these rules. A rule that would make it overflow is refused: lighten it, or disable another one. If a rule becomes too heavy to check, RaidProtect switches it off and its screen says so: edit its pattern to restart it.

If the server loses Premium, these rules are kept but no longer applied.

</PremiumCard>

### Checks before saving {#rules-checks}

Before saving, RaidProtect tests each rule:

- **On your examples**, at every change: it must block the messages to block and let the others through.
- **On ordinary messages and nicknames**, in several languages. If it would block a notable share of them, RaidProtect warns you with examples, and refuses to save it beyond a limit.
- **Against the other rules**: a rule that would block every message, or that already exists as a duplicate, is refused.

A rule that needs fixing prevents saving: the screen says which one and why.

### Save {#rules-save}

Your changes stay pending until you click "**Save**": they are then sent to Discord all at once. "**Cancel changes**" goes back to the last saved version. The Automod screen reminds you of unsaved changes, with who made them.

:::warning
RaidProtect needs the **Manage Server** permission to create its AutoMod rules, and **Timeout Members** to apply timeouts.
:::

### Rules from other administrators {#rules-adopt}

RaidProtect doesn't edit word rules created by an administrator or another bot. They are listed in "**Rules from other administrators**".

Choose one in "**Adopt a rule…**" to manage it from RaidProtect: it becomes a single rule, with its words, regexes, exceptions and message, and the original is deleted once RaidProtect's rules are created.

If an adopted rule finds no slot at Discord, the screen warns that the original will be deleted without being replaced: make room for it, or remove it to keep the original.

## <BotIcon name="Invite" />Other servers {#servers}

The **Other servers** filter controls what points to other Discord servers: **invites**, **forwarded messages**, **channel links** and **event links**, as well as the **server tags** displayed by your members. It blocks wild advertising and competing or malicious servers, without affecting your partners.

### How does it work? {#servers-working}

Three behaviors are set separately:

| Behavior | What happens if it is refused |
|---|---|
| **Invite** | The message containing the invite is deleted. |
| **Forwarded message or channel link** | The message forwarded from that server, or containing a link to one of its channels or events, is deleted. |
| **Displayed server tag** | The member is put in **quarantine** with the [Jail role](./sanctions.mdx#jail). It is lifted as soon as they remove the tag. |

Each one follows one of these modes:

| Mode | Effect |
|---|---|
| "**Disabled**" | Nothing is filtered. |
| "**Blocklist**" | The servers on the list are refused, the others go through. |
| "**Allowlist**" | Only the servers on the list go through, all the others are refused. |
| "**All refused**", for invites only | Discord refuses any invite before it is sent, whatever your lists say. This is the "**Invites**" [ready-made rule](#rules-catalog). |

**What is read.** `ptb.` and `canary.` invite links count too. Invites hidden in an embed, a component or a forwarded message are read, as are messages edited afterwards.

**What always goes through.** Your own server, through any of its invites, and the invites and tags of RaidProtect's servers. Your team (**Manage Server** or **Manage Messages** permissions) is never targeted.

### Configuration {#servers-config}

<SettingsPath to={['Protection', 'Automod', 'Other servers']} />

Turn the filter on with the switch at the top right, then choose a mode for each behavior.

<Settings start="serverRefs" />

:::tip
To only allow your partners' invites, set "**Invite**" to "**Allowlist**" and add your partners to the allowlist. An empty allowlist refuses all invites to other servers.
:::

### Server lists {#servers-lists}

<SettingsPath to={['Protection', 'Automod', 'Other servers', 'Lists']} />

This screen gathers, from top to bottom, the blocklist and its two [switches](#servers-switches), the allowlist and its two switches, then the [friend and group invites](#servers-private). Each list has its selector, "**Blocklist**" and "**Allowlist**", with the number of servers it contains.

1. In the list's selector, choose "**Add servers**".
2. Paste one or more invites that are still valid (e.g. `discord.gg/example`), separated by commas, spaces or line breaks.

RaidProtect reads the name and ID of each server from them. An ID alone is not accepted. An invalid or expired invite is flagged without blocking the others. A server already in the other list changes lists.

To remove servers, select them in their list's selector.

**Limits:** 25 servers per list, 50 per list with <PremiumTag />. A second selector shows the rest of the list beyond 25 servers. Without Premium, it is greyed out and announces the 25 extra slots. A server that goes back to free keeps its entries.

#### List switches {#servers-switches}

Four switches complete the lists without taking up any slots. Each reads like an entry of its list: "**Include**" adds it, "**Remove**" takes it out.

| Switch | List | Effect on invites |
|---|---|---|
| "**18+ servers**" | Block | Refuses those to a server that Discord marks 18+. |
| "**Servers under 1,000 members**" | Block | Refuses those to small servers. |
| "**Verified servers**" | Allow | Accepts those to a server verified by Discord (brands, publishers, creators) and Discord's official servers, like Discord Town Hall and Discord Developers. |
| "**Servers over 10,000 members**" | Allow | Accepts those to large servers. |

The blocklist switches only matter if "**Invite**" is set to blocklist, and the allowlist ones only if it is set to allowlist. A switch with no effect says so under its name.

Forwarded messages, channel links and tags only carry the server's ID: member thresholds and 18+ don't apply to them. Verified servers, however, also apply to the other behaviors set to allowlist.

With <PremiumTag />, the two member thresholds can be customized: the "**Configure**" button replaces "**Include**" and opens a window where you tick the switch and enter the number of members (up to 1,000,000). Left empty, the threshold reverts to its default value, 1,000 for small servers and 10,000 for large ones.

#### Friend and group invites <span className="badge-premium">Premium</span> {#servers-private}

A friend or private group invite leads to no server. At the bottom of the lists screen, the "**Friend and group DM invites**" selector sets their fate separately, as soon as the "**Invite**" mode is not "**Disabled**":

- "**Follow the list**" *(default)*: they get through with a blocklist and are deleted with an allowlist.
- "**Always allowed**": accepted, whatever the list.
- "**Always removed**": deleted, whatever the list.

Without Premium, they always follow the list.

### Sanction {#servers-sanction}

Each refused message is deleted. In "**Sanction for deleted messages**", also choose a sanction for its author, or "**Message deleted only**". For a timeout, a jail or a ban, also choose its duration.

The sanction applies at most once per minute and per member: a member who pastes several invites in a row is only sanctioned once.

If [Discord's AutoMod](./anti-spam.mdx#automod) has already blocked the message, there is nothing to delete: we only apply our sanction if it is heavier than Discord's.

### Exceptions {#servers-ignored}

The "**Exceptions**" screen gathers what the filter always lets through, 25 at most for each selector. The messages concerned are neither deleted nor sanctioned:

- "**Ignored channels and categories**": all messages in these channels, their threads and the channels of these categories. For example, your partnerships channel. Announcement channels and forums can be chosen too.
- "**Ignored roles**": all messages from a member who has one of these roles.
- "**Ignored members**": all messages from these members. Handy for a team member who posts your partners' invites without having the Manage Messages permission.

The check of the displayed **server tag** stays active in ignored channels: it targets the member, not the channel they write in.

### Logs {#servers-logs}

Every sanction and every quarantine is recorded in your [moderation logs](./moderation.mdx#logs), with the server and channel concerned. A message deleted without a sanction ("**Message deleted only**") is recorded too.

Sanctions appear in the [sanction history](./sanctions.mdx), with one of these reasons:

- "Invite to a refused server";
- "Friend or group invite refused" <PremiumTag />;
- "Forwarded message or channel link from a refused server";
- "Tag of a refused server".

## <BotIcon name="User" />Member profiles {#profile}

**Member profiles** rules spot problematic names: symbols to climb to the top of the member list, stylized letters, other alphabets, or words and regexes of your choice.

The member is **put in quarantine by Discord**: as long as their name matches, they can no longer write, react or join a voice channel. The quarantine is lifted as soon as they change their name.

Discord only accepts **one profile rule per server**, with 10 regexes and 1,000 words at most. RaidProtect fits all your profile rules into it, up to **10 rules**: "**Discord profile rule**" shows the space used. With <PremiumTag />, RaidProtect [enforces itself](#profile-raidprotect) those that don't fit.

<SettingsPath to={['Protection', 'Automod', 'Member profiles']} />

<Settings start="profileRules" />

### Add a rule {#profile-add}

Choose the type of rule in the "**Add a rule…**" menu:

| Type | What the rule spots |
| --- | --- |
| **Word list** | Names that contain one of the words. Same limits and same wildcards as for [messages](#rules-add). |
| **Regex** | Names in which one of the regexes finds a match. 10 at most, in Discord's dialect. |
| **Hoisting** | Names that start with a symbol (`!`, `.`, `(`…) to climb to the top of the member list. |
| **Special characters in the name** | Names in stylized letters (𝓐, Ⓐ, Ａ, ᴀ), which escape search and filters. |
| **Allowed alphabets in the name** | Names written in an alphabet other than the chosen ones (Latin, Cyrillic, Greek, Hebrew, Arabic, Korean, Japanese, Chinese, Thai, Indian). Digits, punctuation and emojis always go through. |

The last three are ready-made rules, maintained by RaidProtect like those for [messages](#rules-catalog).

### Exempted roles and rename role {#profile-common}

Two settings apply to all your profile rules. You choose them at the top of the "**Member profiles**" screen:

| Setting | Effect |
| --- | --- |
| "**Exempt roles**" | Their members are never put in quarantine for their name. 20 roles at most. |
| "**Rename role**" | Given to members put in quarantine, removed as soon as their name is fixed. With the **Change Nickname** permission, they can fix their name themselves. "**Create one for me**" creates a role that only has this permission. |

:::warning
To give the rename role, RaidProtect needs the **Manage Roles** permission, and its role must be placed above the rename role. A role that has moderation permissions, or that is managed by an integration, is never given. The screen warns you if there is a problem.
:::

### Rule settings {#profile-settings}

Click a rule in "**Edit a rule…**" to set its name, reason, allowed words and, for a word or regex rule, its examples.

A word or regex rule can also add an "**Extra sanction**" on top of the quarantine, with the reason as its grounds. "**None, quarantine only**" applies no sanction. Ready-made rules put in quarantine, without a sanction.

Profile rules go through the same [checks](#rules-checks) and the same [save](#rules-save) as message rules.

### Automatic renaming <span className="badge-premium">Premium</span> {#profile-rename}

With <PremiumTag />, RaidProtect can fix the nickname of a member put in quarantine itself, which lifts the quarantine. The "**Automatic renaming**" switch is on the screen of each of the three ready-made rules:

| Rule | What RaidProtect does |
| --- | --- |
| **Hoisting** | Removes the symbols at the start of the nickname. |
| **Special characters in the name** | Replaces stylized letters with ordinary letters. |
| **Allowed alphabets in the name** | Removes the letters from other alphabets, or uses another of the member's names (their display name or username). |

A member is only renamed once the rule has put them in quarantine. If no suitable name can be found, they receive the [rename role](#profile-common) instead.

:::warning
RaidProtect needs the **Manage Nicknames** permission to rename a member. Without it, renaming is paused and the screen says so.
:::

### Profile rules run by RaidProtect <span className="badge-premium">Premium</span> {#profile-raidprotect}

With <PremiumTag />, a profile rule can have its own exempted roles, on top of those of all the rules: click "**Edit**" next to "**Allowed words & Exceptions**", on the rule's screen. Discord can't do this, so RaidProtect enforces this rule itself, like those that don't fit in Discord's profile rule.

Members' names are checked when they join and at every change. A refused name puts the member in quarantine with the [Jail role](./sanctions.mdx#jail), and it is lifted as soon as their name is no longer a problem. With no Jail role configured, these rules put no one in quarantine: the screen says so.

### An administrator's profile rule {#profile-adopt}

If an administrator or another bot has already created the server's profile rule, it takes the only slot: your rules don't fit in while it exists. With <PremiumTag />, [RaidProtect enforces them](#profile-raidprotect) anyway.

To take it over, choose it in "**Adopt the rule…**":

- its words and regexes become your rules;
- its exempted roles become those of all your profile rules;
- the original is deleted on save, just before RaidProtect's is created.

## <BotIcon name="Discord" />Discord filters {#discord}

The **Discord filters** are Discord's three AutoMod filters, set from RaidProtect. Discord enforces them itself: the message is blocked before it is sent, and nobody sees it.

- **Mention spam**: blocks a message that mentions too many members and roles at once.
- **Spam**: blocks messages that Discord recognizes as spam. Discord alone decides what counts as spam.
- **Flagged words**: blocks the words from the lists that Discord keeps up to date.

<SettingsPath to={['Protection', 'Automod', 'Discord filters']} />

Choose a filter, then turn it on with its switch. A filter that was never set starts disabled. RaidProtect needs the **Manage Server** permission to create and edit Discord's AutoMod rules.

### Mention spam {#discord-mentions}

- "**Mentions per message**": choose 5, 10, 15, 20, 30 or 50 mentions per message at most (20 by default), or click "**Custom**" for any number from 1 to 50. Each member and each role counts once.
- "**Mention raid detection**": Discord also detects mentions sent in a burst across several messages. It is enabled by default.

### Flagged words {#discord-words}

- "**Discord lists**": check the lists to block, "**Profanity**", "**Sexual content**" and "**Slurs**". The last two are checked by default.
- "**Allowed words**": words that are never blocked, even if they are in a list. One word per line or comma-separated, 60 characters at most per word and 1,000 words at most. Discord's `*` wildcards are accepted.
- "**Most blocked words**" <PremiumTag />: the 20 words from Discord's lists that blocked the most messages in the last 30 days. Choose them in "**Allow**" to add them to your allowed words. RaidProtect only keeps the word, never the message.

#### Words allowed by RaidProtect {#discord-allowed-words}

Discord's lists wrongly block some words in the server's language. The "**Words allowed by RaidProtect**" option lets them through: in French, a list allows "retard" and all its forms. Tick it in the allowed words window.

RaidProtect keeps these lists up to date: they follow the latest version with <PremiumTag />, or when you click "**Update rules**" without Premium.

### Common settings {#discord-common}

Each filter has its own settings:

| Setting | Effect |
|---|---|
| "**Exceptions**" | The roles (20 at most) and the channels or categories (25 at most) that the filter lets through. A category covers all its channels. Discord doesn't allow exempting a single member. |
| "**Message to the author**" | The message that Discord shows to the author of the blocked message. Leave it empty to show none. |
| "**Alert channel**" | The channel where Discord posts an alert with the blocked message. Without a channel, there is no alert. |
| "**Sanction**" | The RaidProtect sanction applied when Discord blocks a message: warning, timeout (10 minutes by default), jail, kick, softban or ban. "**None, message blocked only**" applies no sanction. |

Changes are sent to Discord when you save.

### Rules already created in Discord {#discord-existing}

Discord only accepts one filter of each type per server. If you have already set one in the server settings, RaidProtect takes it over with its settings and its name: it edits it, it never replaces it.

## Frequently asked questions {#faq}

### How do I block links on my Discord server?

In `/settings` > Protection > Automod > Links, enable "**Block links**", add your [allowed domains](#links-domains) and save. To let links through and only delete the dangerous ones, enable [link scanning](#links-scan) instead.

### How do I ban words on Discord?

In `/settings` > Protection > Automod > Messages, add a "**Word list**" rule, write one word per line and save. Discord then blocks the message before it is sent. For insults and sexual content, you can also turn on Discord's ready-made lists in [Flagged words](#discord-words).

### How do I block invites to other Discord servers?

Turn on the [Other servers](#servers) filter and set "**Invite**" to "**All refused**": Discord then refuses any invite before it is sent. To let some servers through, choose "**Allowlist**" and add them to the list.

### What is the difference between Discord's AutoMod and RaidProtect's Automod?

Discord's AutoMod is built into Discord and blocks a message before it is sent. RaidProtect's Automod sets these filters for you and adds its own: scam images, file extensions, link scanning and invite sorting. RaidProtect then deletes the message right after it is sent.

### Why doesn't the AutoMod block a message?

Discord never targets members who have the Administrator or Manage Server permission: test with an account without these permissions. Then check that you clicked "**Save**", that the role or channel is not in the exceptions, and that the rule is not marked "[**Not enforced**](#rules-placement)".

### Is RaidProtect's Automod free?

Yes, all the filters can be used for free. [Premium](/premium) mostly adds higher limits (domains, servers, rules per channel), other types of links to delete, automatic renaming and rules that don't fit at Discord.

### Can my partners still share their invite?

Yes. Add them to the Other servers filter's allowlist, or leave them off the blocklist. You can also [ignore the channel](#servers-ignored) where you post your partnerships.

### What happens when a member removes the refused tag?

Their quarantine is lifted automatically.

### Are moderators filtered?

No. Members who have the Manage Server or Manage Messages permission are never targeted by the Other servers filter.
