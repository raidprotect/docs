---
title: Automod
description: "RaidProtect's Automod sets Discord's AutoMod (mention spam, spam, flagged words, your own words, regexes, ready-made rules, member names), scans links and automatically removes scam images, files with refused extensions and references to other Discord servers: invites, forwarded messages, channel or event links and server tags."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect's **Automod** brings together the filters that automatically remove unwanted content as soon as it is posted. Each filter has its own sanction for the message's author.

The filters are displayed in the order Images, Files, Links, Messages, Other servers, Member profiles, then Discord filters.

To open it:

1. Run the [`/settings` command](../setup.md#settings).
2. Open the "**Protection**" tab.
3. Click "**Configure**" next to "**Automod**".

<Settings start="automod" />

:::tip
While a filter is disabled, the bottom of its screen says so: "**This filter is disabled**: the rules above do not apply", with an "**Enable**" button.
:::

## 🖼️ Scam images {#images}

The **Images** filter deletes known scam images (crypto scams, fake giveaways, fake casino promotions) and sanctions their author. It is **enabled by default**, with nothing to configure.

All the details, the sanction and the image catalog are on the [Scam images](./scam-images.md) page.

## 📎 File extensions {#files}

The **File extensions** filter deletes files whose extension is refused. You can block certain extensions (blocklist) or only allow certain ones (allowlist), server-wide or channel by channel. Your team (**Manage Server** or **Manage Messages** permissions) is never targeted.

Files in a forwarded message count too, and a thread follows its channel's rules.

### Configuration {#files-config}

1. In Automod, click "**Configure**" next to "**Files**" (the File extensions filter).
2. Enable the filter with the switch at the top right.
3. Under "**Whole server**", choose a mode: "**Disabled**", "**Blocklist**" or "**Allowlist**".
4. Check **groups** (Executables, Images, Videos, Audio, Archives, Documents) and/or enter other extensions separated by commas, for example `exe, msi`. The dot is optional. A rule accepts 50 free-form extensions at most, in addition to the groups.

<Settings start="files" />

:::warning
An allowlist with no extension accepts no file: any file sent is deleted.
:::

### Rules per channel and per category {#files-channels}

In the "**Add, edit or remove a channel**" selector, choose "**Add a channel**" to give a rule to a channel, a thread or a category, or an already set channel to change its rule. To remove a rule, choose the "**Delete**" mode. A category rule applies to all its channels.

Rules add up, except for an extension named by several rules: the **most specific** rule decides (channel, then category, then server). For example, an `.exe` allowed in a channel gets through despite the server's blocklist. An extension that no rule names gets through all the rules.

| | Free | <span className="badge-premium">Premium</span> |
|---|---|---|
| **Rules per channel** | 1 (the first channel set) | 20 channels or categories |
| **Category rule** | No | Yes |

Without Premium, the extra rules are kept but inactive.

### Corrupted files {#files-disguised}

A file renamed to pass itself off as an image or a video (an `.exe` renamed to `.png`) is recognized: Discord cannot read it as a real image. An allowlist always refuses it. The "**Always refuse corrupted files**" option also deletes it in all channels, even without an allowlist.

### Sanction {#files-sanction}

Each refused file is deleted along with its message. In "**Sanction for deleted messages**", also choose a sanction for its author, or "**Message deleted only**". The sanction applies at most once per minute and per member.

Each deleted message is noted in your [moderation logs](./moderation.mdx#logs), with the file, the channel and the extension at fault. Sanctions appear in the [sanctions history](./sanctions.mdx) with the reason "File with a refused extension".

### Exceptions {#files-ignored}

At the bottom of the screen, click "**Edit**" next to "**Exceptions**" to choose the roles and members whose files always go through, 25 at most for each selector. For a channel, give it [its own rule](#files-channels) instead.

## 🌐 Links {#links}

The **Links** screen brings together everything about the links posted in messages: blocking them, scanning them, sorting invites, and a single list of allowed domains.

There are two ways to go about it:

- **[Block links](#links-block)**: all links are refused, except the ones you allow.
- **[Scan links](#links-scan)**: links go through, and RaidProtect only deletes the ones that cause a problem.

You can enable both: scanning then checks what blocking lets through (exempted roles and channels, allowed domains).

To open it, click "**Configure**" next to "**Links**" in Automod.

<Settings start="links" />

### Block links {#links-block}

Discord refuses any message that contains a link, before it is sent, except links to your [allowed domains](#links-domains). This is the "**Links**" [ready-made rule](#rules-catalog) from Messages: it has the same settings (exceptions, message to the author, sanction) and is sent to Discord when you click "**Save**".

A GIF from Discord's picker counts as a link. Add `tenor.com` to the allowed domains to let GIFs through.

### Link scanning {#links-scan}

RaidProtect follows every posted link to its destination, even when it is shortened or written without `https://`, and compares it with lists of malicious sites. Edited messages are checked too. Scanning is disabled by default:

1. On the Links screen, click "**Configure**" next to "**Link scanning**".
2. Enable it with the switch at the top right.
3. Under "**Deleted links**", check what RaidProtect deletes.
4. Under "**Action**", choose what happens next.

<Settings start="linkScan" />

| Link type | What it covers | By default |
| --- | --- | --- |
| **Dangerous links** | Phishing, scams, viruses, or IP loggers, which record members' IP addresses. | Deleted |
| **Suspicious links** | Imitate a well-known site or redirect in an unusual way. There is no proof: the site may be honest. | Reported |
| **Adult sites** | Pornography and erotic content. | Go through |
| **Shocking sites (gore)** | Real violence, injuries. | Go through |
| **Gambling** <span className="badge-premium">Premium</span> | Online casinos and betting. | Go through |
| **Dating sites** <span className="badge-premium">Premium</span> | Tinder, Badoo, Meetic and other dating sites. | Go through |
| **Piracy** <span className="badge-premium">Premium</span> | Films, series, games and software shared illegally. | Go through |
| **Shortened links and redirects** <span className="badge-premium">Premium</span> | bit.ly and others, or a link that leads to another site. | Go through |

A dangerous or suspicious link that you uncheck is still reported to your team. Adult sites and shocking sites remain allowed in 18+ channels. A shortened link is always followed: if it leads to a dangerous site, it is handled as a dangerous link, without Premium.

### Action {#links-action}

The action applies to all the checked links:

- "**Delete the message only**": the message disappears, without a sanction.
- "**Delete and send an alert**": the message disappears, and your team chooses the sanction from the [alert](#links-alerts).
- **A sanction**: the message disappears and its author is sanctioned automatically, for the duration of your choice. A member receives one sanction per minute at most.

The author of a deleted message is told so in the channel by a short message, removed after 8 seconds. You can turn it off under "**Alerts**".

### Alerts {#links-alerts}

Each alert is a [report](./reports.md): it shows the link, the address it leads to and the reason. Your team takes charge of it, chooses a sanction, deletes the message with "**Delete message**", or lets the site through in the future with "**Allow this domain**".

Deleting the message requires the **Manage Messages** permission, allowing a domain requires **Manage Server**.

Alerts arrive in your [report channel](./reports.md#config-channel), or in your moderation logs if you don't have one. Click "**Edit**" next to "**Alerts**" to choose another channel, the role to mention, or to mention no one. A mention is sent every 5 minutes at most.

### Allowed domains {#links-domains}

A single list applies to both blocking and scanning, subdomains included. Write domains like `example.com`, one per line or separated by commas. Each change applies right away.

An allowed domain is never deleted by scanning. If it appears in a list of malicious sites, you receive an alert. If it redirects to another site, the destination is what gets checked.

**Limits:** 25 domains, 100 with [Premium](/en/premium).

### Invites {#links-invites}

Discord invites are set in [Other servers](#servers), and the Links screen reminds you what happens to them. When "**Block links**" is enabled:

- if Other servers sorts them with a list, blocking lets them through and your lists decide;
- otherwise, they are blocked like the other links.

The "**Also block invites**" option, in the Links rule, refuses them all, even those your lists accept.

### Test a link {#links-test}

At the bottom of the scanning screen, click "**Test a link**" and paste the address: RaidProtect follows it and tells you what it would do with it, without deleting anything.

### Exceptions {#links-ignored}

By default, scanning checks neither your team (**Manage Server** or **Manage Messages** permissions) nor bots. Under "**Exceptions**", you can include them, except the server owner, and choose channels, roles and members whose links always go through. A bot is never sanctioned, only its message is deleted.

### Advanced settings <span className="badge-premium">Premium</span> {#links-advanced}

With [Premium](/en/premium), each link type has its own action: report, delete, delete and alert, or delete and sanction. You also choose the themes allowed in 18+ channels.

## ✉️ Messages {#rules}

The **Messages** rules block words, regexes or RaidProtect's [ready-made rules](#rules-catalog) in messages. Like the [Discord filters](#discord), they go through Discord's AutoMod: the message is blocked before it is sent.

Discord only accepts 6 word rules per server. RaidProtect fits all your rules into them, up to **25 rules**: "**Discord slots**" shows how many of the 6 are used, including those of other administrators or other bots. With [Premium](/en/premium), RaidProtect itself [runs the rules](#rules-raidprotect) that don't fit.

To open them, click "**Configure**" next to "**Messages**" in the Automod.

<Settings start="contentRules" />

### Add a rule {#rules-add}

Choose the rule type in the "**Add a rule…**" menu:

| Type | What the rule blocks |
| --- | --- |
| **Word list** | Messages that contain one of the words. One word or phrase per line, 60 characters at most each and 1,000 words at most. Discord's wildcards are accepted: `word*` blocks anything that starts with "word", `*word*` anything that contains it. |
| **Regex** | Messages in which one of the regexes finds a match. One regex per line, 10 at most, 260 characters at most each, in Discord's dialect (Rust): without lookahead or lookbehind assertions or backreferences. A regex that Discord would refuse is flagged before saving, with the part at fault. Meant for experienced users: a badly written regex blocks ordinary messages. Try it first on [regex101](https://regex101.com/?flavor=rust). |
| **Mentions** | Member and role mentions written in a message: all except the chosen ones, or only the chosen ones (25 members and 25 roles at most). The ping of a reply always goes through, and `@everyone` and `@here` are not affected. |
| **Ready-made rule** | See [Ready-made rules](#rules-catalog). |

A word rule can also receive regexes, and the other way round: its screen has a "**Blocked words**" line and a "**Regex**" line, and it blocks the message as soon as either finds something. An **example** of a message to block is recommended: see [Checks](#rules-checks).

A server has 25 message rules at most. To add one beyond that, delete another.

### Ready-made rules {#rules-catalog}

RaidProtect writes and maintains these rules for you:

| Rule | What it blocks |
| --- | --- |
| **Native emojis** | Unicode emojis (😀, 🎉…), flags included. Custom server emojis go through, as do the ones you add to "**Allowed emojis**". |
| **Allowed alphabets** | Messages written in an alphabet other than the chosen ones (Latin, Cyrillic, Greek, Hebrew, Arabic, Korean, Japanese, Chinese, Thai, Indian). Digits, punctuation and emojis always go through. |
| **Zalgo** | Text overloaded with stacked accents, which spills over neighboring messages. |
| **Invisible characters** | Invisible spaces used to get around filters or to send empty messages. |
| **Links** | Messages that contain a link, masked links and links written without `https://` to the domain extensions most used by scams (`.top`, `.cfd`, `.sbs`, `.xin`…) included. It can also be enabled from the [Links](#links-block) screen and follows your [allowed domains](#links-domains). |
| **Invites** | All Discord invites, except your server's custom address. It can also be enabled with the "**All refused**" mode of [Other servers](#servers-working). |
| **Formatting** | The chosen formatting: large headings, small text, quotes, lists, code blocks, spoilers, masked links. |

When a rule has a new version, its "**Version**" line says so. Without Premium, click "**Update**". With [Premium](/en/premium), it moves to the latest version on its own.

### Rule settings {#rules-settings}

Click a rule in "**Edit a rule…**" to set:

| Setting | Effect |
| --- | --- |
| "**Allowed words & Exceptions**" | Allowed words never trigger the rule, even if they contain a blocked word: 100 at most, 60 characters at most each, `*` wildcards accepted. The Zalgo, Invisible characters and Formatting rules have none. Exceptions are the roles and the channels or categories (25 at most of each) whose messages go through. A category covers all its channels. Discord accepts 20 roles per rule: beyond that, the rule must be [run by RaidProtect](#rules-raidprotect). A single member can't be exempted. |
| "**Name, message and reason**" | The rule's name, the message shown to the author of the blocked message instead of Discord's, and the reason attached to sanctions. A message specific to the rule costs it one of Discord's 6 rules, shared only with the rules that have the same message. |
| "**Sanction**" | The RaidProtect sanction applied when the rule blocks a message. A new rule starts with a 10-minute timeout. "**None, message blocked only**" applies no sanction. If several rules block the same message, the heaviest sanction applies. |
| "**Examples**" | Messages the rule must block, and other, similar ones it must let through. 10 at most in each list. When a message to let through is blocked, the screen quotes the word or regex at fault. |

Under the rule's description, a line says where it runs: "**Discord, rule "Messages"**", "**RaidProtect**" with Premium, or "**Not applied**" with the reason (Discord's 6 rules are full, too many exceptions, a pattern Discord can't read).

When Discord's 6 rules are full, the slots go to the oldest rules. Without Premium, the list flags it: disable a rule that can wait, and its slot goes to the next one when you save. If an adopted rule finds no slot, the screen warns that the original will be deleted from Discord without being replaced: make room for it, or remove it to keep the original.

### Rules run by RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

With [Premium](/en/premium), a rule that doesn't fit in Discord is run by RaidProtect, with the same words, the same exceptions and the same sanction. This happens when:

- Discord's 6 word rules are full;
- the rule exempts more than 20 roles;
- Discord can't read its pattern;
- a [profile rule](#profile-raidprotect) has its own exceptions, or the server's profile rule belongs to an administrator or another bot.

Discord blocks a message before it is sent. RaidProtect deletes it right after, and also checks edited messages. Members who have the **Administrator** or **Manage Server** permission are never targeted, as with Discord.

"**Execution budget**", at the top of the list, shows the share already used by these rules. A rule that would push it over is refused: make it lighter, or disable another one. If a rule becomes too heavy to check, RaidProtect cuts it off and its screen says so: edit its pattern to restart it.

If the server loses Premium, these rules are kept but no longer applied.

### Checks before saving {#rules-checks}

Before saving, RaidProtect tests each rule:

- its examples are replayed on every change: it must block the messages to block and let the others through;
- it is tried on ordinary messages and usernames, in several languages. If it would block a notable share of them, RaidProtect warns you with examples, and refuses to save it beyond a limit;
- a rule that would block every message, or that already exists as a duplicate, is refused.

A rule that needs fixing prevents saving: the screen says which one and why.

### Save {#rules-save}

Your changes stay pending until you click "**Save**": they are then sent to Discord all at once. "**Discard changes**" goes back to the last saved version. The Automod screen reminds you of unsaved changes, with who made them.

:::warning
RaidProtect needs the **Manage Server** permission to create its AutoMod rules, and **Timeout Members** to apply timeouts.
:::

### Rules from other administrators {#rules-adopt}

RaidProtect doesn't edit word rules created by an administrator or another bot. They are listed in "**Rules from other administrators**".

Choose one in "**Adopt a rule…**" to manage it from RaidProtect: it becomes a single rule, with its words, regexes, exceptions and message, and the original is deleted once RaidProtect's rules are created.

## 🔗 Other servers {#servers}

The **Other servers** filter controls what points to other Discord servers: **invites**, **forwarded messages**, **channel links** and **event links**, as well as the **server tags** displayed by your members. It blocks wild advertising and competing or malicious servers, without affecting your partners.

### How does it work? {#servers-working}

Three behaviors are set separately, each on one of these modes:

- "**Disabled**": nothing is filtered.
- "**Blocklist**": the servers on the list are refused, the others get through.
- "**Allowlist**": only the servers on the list get through, all the others are refused.
- "**All refused**", for invites only: Discord refuses any invite before it is sent, regardless of your lists. This is the "**Invites**" [ready-made rule](#rules-catalog).

| Behavior | What happens if it is refused |
|---|---|
| **Invite** | The message containing the invite is deleted. `ptb.` and `canary.` links count too, and invites hidden in an embed, a component or a forwarded message are read, as are messages edited afterward. |
| **Forwarded message or channel link** | The message forwarded from that server, or containing a link to one of its channels or events, is deleted. |
| **Displayed server tag** | The member is put in **quarantine** with the [Jail role](./sanctions.mdx#jail). It is lifted as soon as they remove the tag. |

Your own server always gets through, by any of its invites, and your team (**Manage Server** or **Manage Messages** permissions) is never targeted. The invites and tags of RaidProtect's servers also always get through.

### Configuration {#servers-config}

1. In Automod, click "**Configure**" next to "**Other servers**".
2. Enable the filter with the switch at the top right, then choose a mode for each behavior.

<Settings start="serverRefs" />

#### Friend and group invites <span className="badge-premium">Premium</span> {#servers-private}

A friend or private group invite leads to no server. At the bottom of the [lists](#servers-lists) screen, the "**Friend and group invites**" selector sets their fate separately, as soon as the "**Invite**" mode is not on "**Disabled**":

- "**Follow the list**" *(default)*: they get through with a blocklist and are deleted with an allowlist.
- "**Always allowed**": accepted, whatever the list.
- "**Always removed**": deleted, whatever the list.

Without Premium, they always follow the list.

:::tip
If you leave the screen of a filter you modified without enabling it, RaidProtect offers to enable it before you go ("**Leave disabled**" is preselected).
:::

### Sanction {#servers-sanction}

Each refused message is deleted. In "**Sanction for deleted messages**", also choose a sanction for its author, or "**Message deleted only**". For a timeout, a mute, a jail or a ban, also choose its duration.

The sanction applies at most once per minute and per member: a member who pastes several invites in a row is only sanctioned once.

If [Discord's AutoMod](./anti-spam.mdx#automod) has already blocked the message, there is nothing to delete: we only apply our sanction if it is heavier than Discord's.

### Exceptions {#servers-ignored}

The "**Exceptions**" screen gathers what the filter always lets through, 25 at most for each selector:

- "**Ignored channels and categories**": for example your partnerships channel. No message from these channels, their threads or the channels of these categories is deleted or sanctioned. Announcement channels and forums can also be chosen.
- "**Ignored roles**": no message from a member who has one of these roles is deleted or sanctioned.
- "**Ignored members**": no message from these members is deleted or sanctioned. Handy for a team member who posts your partners' invites without having the Manage Messages permission.

The check of the displayed **server tag** stays active in ignored channels: it targets the member, not the channel they write in.

### Server lists {#servers-lists}

The lists have their own screen: in the filter's screen, click "**Configure**" next to "**Lists**". From top to bottom, it gathers the blocklist and its two switches, the allowlist and its two switches, then the [friend and group invites](#servers-private).

Each list has its own selector, "**Blocklist**" and "**Allowlist**", showing the number of servers it holds. A second selector shows the rest of the list beyond 25 servers.

1. In the list's selector, choose "**Add servers**".
2. Paste one or more still-valid invites (e.g., `discord.gg/example`), separated by commas, spaces or line breaks: the name and ID of each server are read from them. An ID alone is not accepted. An invalid or expired invite is reported without blocking the others.

A server that is already present simply changes list. To remove servers, select them in the selector of their list.

**Limits:** 25 servers per list, 50 per list with [Premium](/en/premium). Without Premium, the second selector is greyed out and announces the 25 extra slots; a server that goes back to free keeps its entries.

#### List switches {#servers-switches}

Four switches complete the lists without taking up any place in them. Each one reads like an entry of its list: "**Include**" adds it, "**Remove**" takes it out. Under the blocklist:

- "**18+ servers**": refuses invites to a server that Discord marks as 18+.
- "**Servers under 1,000 members**": refuses invites to small servers.

Under the allowlist:

- "**Verified servers**": accepts invites to a server verified by Discord (brands, publishers, creators) and Discord's official servers, such as Discord Town Hall and Discord Developers.
- "**Servers over 10,000 members**": accepts invites to large servers.

The blocklist switches only matter if "**Invite**" is on blocklist, and the allowlist switches only if it is on allowlist (verified servers also apply to the other behaviors set to allowlist). A switch with no effect says so under its name. Forwarded messages, channel links and tags only carry the server ID: the member thresholds and 18+ do not concern them. Your server and RaidProtect's servers always pass.

With [Premium](/en/premium), the two member thresholds can be customized: the "**Configure**" button replaces "**Include**" and opens a window where you check the switch and enter the number of members (up to 1,000,000). Left empty, the threshold goes back to its default value, 1,000 for small servers and 10,000 for large ones.

:::tip
To only allow your partners' invites, set "**Invite**" to "**Allowlist**" and add your partners to the allowlist. An empty allowlist refuses all invites to other servers.
:::

### Logs {#servers-logs}

Each sanction and each quarantine is noted in your [moderation logs](./moderation.mdx#logs), with the server and channel concerned. A message deleted without a sanction ("**Message deleted only**") is also noted. Sanctions appear in the [sanctions history](./sanctions.mdx), with the reasons "Invite to a refused server", "Friend or group invite refused" (Premium), "Forwarded message or channel link from a refused server" or "Tag of a refused server".

## 👤 Member profiles {#profile}

The **Member profiles** rules spot problem names: symbols to climb to the top of the member list, stylized letters, other alphabets, or words and regexes of your choice. The member is **put in quarantine by Discord**: as long as their name matches, they can no longer write, react or join a voice channel. The quarantine is lifted as soon as they change their name.

Discord only accepts **one profile rule per server**, with 10 regexes and 1,000 words at most. RaidProtect fits all your profile rules into it, up to **10 rules**: "**Discord profile rule**" shows the space used. With [Premium](/en/premium), RaidProtect itself [runs those](#profile-raidprotect) that don't fit.

To open them, click "**Configure**" next to "**Member profiles**" in the Automod.

<Settings start="profileRules" />

### Add a rule {#profile-add}

Choose the rule type in the "**Add a rule…**" menu:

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

Click a rule in "**Edit a rule…**" to set its name, its reason, its allowed words and, for a word or regex rule, its examples. A word or regex rule can also apply an "**Additional sanction**" on top of the quarantine, with the reason as its motive. "**None, quarantine only**" applies no sanction. Ready-made rules put in quarantine, without a sanction.

Profile rules go through the same [checks](#rules-checks) and the same [save](#rules-save) as message rules.

### Automatic renaming <span className="badge-premium">Premium</span> {#profile-rename}

With [Premium](/en/premium), RaidProtect itself can fix the nickname of a member put in quarantine, which lifts the quarantine. The "**Automatic renaming**" switch is on the screen of each of the three ready-made rules:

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

With [Premium](/en/premium), a profile rule can have its own exempted roles, in addition to those of all the rules: click "**Edit**" next to "**Allowed words & Exceptions**", on the rule's screen. Discord can't do this, so RaidProtect runs that rule itself, like those that don't fit in Discord's profile rule.

Members' names are checked when they join and on every change. A refused name puts the member in quarantine with the [Jail role](./sanctions.mdx#jail), and it is lifted as soon as their name is no longer a problem. Without a configured Jail role, these rules put nobody in quarantine: the screen flags it.

### An administrator's profile rule {#profile-adopt}

If an administrator or another bot has already created the server's profile rule, it takes the only slot: your rules can't fit in as long as it exists (with Premium, [RaidProtect runs them](#profile-raidprotect)). Choose it in "**Adopt the rule…**": its words and regexes become your rules, its exempted roles become those of all your profile rules, and the original is deleted on save, just before RaidProtect's is created.

## 🛡️ Discord filters {#discord}

The **Discord filters** are Discord's three AutoMod filters, set from RaidProtect. Discord enforces them itself: the message is blocked before it is sent, and nobody sees it.

- **Mention spam**: blocks a message that mentions too many members and roles at once.
- **Spam**: blocks messages that Discord recognizes as spam. Discord alone decides what counts as spam.
- **Flagged words**: blocks the words from the lists that Discord keeps up to date.

To open them, click "**Configure**" next to "**Discord filters**" in the Automod, then choose a filter. Each filter is enabled with its switch. A filter that was never set starts disabled.

:::warning
RaidProtect needs the **Manage Server** permission to create and edit Discord's AutoMod rules.
:::

### Mention spam {#discord-mentions}

- "**Mentions per message**": choose 5, 10, 15, 20, 30 or 50 mentions per message at most (20 by default), or click "**Custom**" for any number from 1 to 50. Each member and each role counts once.
- "**Mention raid detection**": Discord also detects mentions sent in a burst across several messages. It is enabled by default.

### Flagged words {#discord-words}

- "**Discord lists**": check the lists to block, "**Profanity**", "**Sexual content**" and "**Slurs**". The last two are checked by default.
- "**Allowed words**": words that are never blocked, even if they are in a list. One word per line or comma-separated, 60 characters at most per word and 1,000 words at most. Discord's `*` wildcards are accepted.
- "**Words allowed by RaidProtect**": words that Discord's lists wrongly block in the server's language. For French, a list allows "retard" (French for "delay") and all its forms. Check it in the allowed words window. RaidProtect keeps these lists up to date: they follow the latest version with [Premium](/en/premium), or when you click "**Update rules**" without Premium.
- "**Most blocked words**" <span className="badge-premium">Premium</span>: the 20 words from Discord's lists that blocked the most messages over the last 30 days. Choose them in "**Allow**" to add them to your allowed words. RaidProtect only keeps the word, never the message.

### Common settings {#discord-common}

Each filter has its own settings:

| Setting | Effect |
|---|---|
| "**Exceptions**" | The roles (20 at most) and the channels or categories (25 at most) that the filter lets through. A category covers all its channels. Discord doesn't allow exempting a single member. |
| "**Message to the author**" | The message that Discord shows to the author of the blocked message. Leave it empty to show none. |
| "**Alert channel**" | The channel where Discord posts an alert with the blocked message. Without a channel, there is no alert. |
| "**Sanction**" | The RaidProtect sanction applied when Discord blocks a message: warning, timeout (10 minutes by default), mute, jail, kick, softban or ban. "**None, message blocked only**" applies no sanction. |

Changes are sent to Discord when you save.

### Rules already created in Discord {#discord-existing}

Discord only accepts one filter of each type per server. If you have already set one in the server settings, RaidProtect takes it over with its settings and its name: it edits it, it never replaces it.

## Frequently asked questions {#faq}

### How do I block links on my Discord server?

In `/settings` > Protection > Automod > Links, enable "**Block links**", add your [allowed domains](#links-domains) and save. To let links through and only delete the dangerous ones, enable [link scanning](#links-scan) instead.

### Can my partners still share their invite?

Yes. Add them to the Other servers filter's allowlist, or leave them off the blocklist. You can also [ignore the channel](#servers-ignored) where you post your partnerships.

### What happens when a member removes the refused tag?

Their quarantine is lifted automatically.

### Are moderators filtered?

No. Members who have the Manage Server or Manage Messages permission are never targeted by the Other servers filter.
