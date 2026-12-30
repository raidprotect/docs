import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: 'Advent calendar',
    day: 'Day {n}',
    newBadge: 'New door',
    title: 'The RaidProtect Advent calendar',
    subtitle: 'One new feature a day, from December 1st to 24th.',
    close: 'Close',
    pick: "Open today's door, or go back to one you already opened.",
    locked: 'Available on December {n}',
    soon: "This door can't be opened yet. Come back tonight or tomorrow.",
    christmas: 'Merry Christmas! Thanks for following along all month.',
    christmasLocked: 'A surprise awaits you on December 25th.',
    changelog: 'See the full changelog',
    notify: 'Get notified',
    embedTitle: 'Open the calendar doors',
    embedText: "Find each new feature day by day, and open today's.",
    embedCta: 'Open the calendar',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: 'Exceptions for the Other servers filter',
      items: [
        'The [Other servers](/docs/features/automod#servers) filter can now ignore **roles** and **members**, on top of channels.',
        'Set it all up on the new [Exceptions](/docs/features/automod#servers-ignored) screen.',
        'The [sanctions](/docs/features/sanctions#config) settings screen is more compact.',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: 'The captcha goes interactive',
      items: [
        'The code captcha makes way for the [interactive captcha](/blog/3.7.0-interactive-captcha) on every server.',
        "If the Activity doesn't open, the member [verifies in their browser](/docs/features/captcha#fallback).",
        'You choose who the Activity [asks for consent](/docs/features/captcha#consent).',
        'Kicks from the [delay before kick](/docs/features/captcha#timeout) now survive a bot restart.',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'Bigger server lists',
      items: [
        '[Server lists](/docs/features/automod#servers-lists) get their own screen and grow from 25 to 50 slots with **Premium**.',
        'New [switches](/docs/features/automod#servers-switches): verified servers, large servers, 18+ servers and small servers.',
        'Each [ScamLens](/docs/features/scam-images#list-sanction) list gets its own sanction (**Premium**).',
        'A **Test the captcha** button at the top of the Captcha screen.',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'A brand-new welcome message',
      items: [
        'An [Appearance](/docs/features/onboarding#welcome-look) window: embed or new layout, and the welcome card background.',
        '[Several welcome texts](/docs/features/onboarding#welcome-text), picked at random for each arrival.',
        'Server Guide actions become [one-click buttons](/docs/features/onboarding#welcome-buttons).',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: 'A captcha without the Activity',
      items: [
        'A [captcha inside Discord](/docs/features/captcha#keypad): the member types an image code on a shuffled keypad.',
        'A new challenge in the [Activity](/docs/features/captcha#activity): connect the dots in order.',
        'The captcha message reposts itself if it was deleted.',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: 'Everything about a role, channel or emoji',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) shows everything about a role, dangerous permissions included.',
        '[`/channel info`](/docs/features/utilities#channel-info) tells who sees a channel and flags risky @everyone permissions.',
        '[`/emojis info`](/docs/features/utilities#emojis-info) and [`/emojis roles`](/docs/features/utilities#emojis-roles) detail an emoji and its roles.',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: 'Your invites under control',
      items: [
        "[`/invites`](/docs/features/invites) shows where you stand against Discord's 1,000 invite limit.",
        'Your most used invites, their creators and a 15-day [chart](/docs/features/invites#chart).',
        '[Advanced invites](/docs/features/invites#create): duration, uses, roles on join, or a list of people.',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: 'Cleaning up after a sanction',
      items: [
        "The `delete-invites` option [deletes the sanctioned member's invites](/docs/features/sanctions#delete-invites), automatically with **Premium**.",
        'The [automatic invite limit](/docs/features/invites#auto-limit) (**Premium**) frees up room before the cap.',
        'A [Hierarchy](/docs/setup#hierarchy) screen lists the roles RaidProtect cannot manage.',
        'The [anti-spam](/docs/features/anti-spam#config) becomes a menu, one entry per spam type.',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'Team moderation',
      items: [
        '`/sanctions` and `/modview` replies can be [shared in the channel](/docs/features/sanctions#public) with the **Make public** button.',
        "[`/sanctions clear`](/docs/features/sanctions#clear) wipes a member's record, or the whole server's for the owner.",
        'A [🔒 padlock before the nickname](/docs/features/sanctions#jail-nickname) of jailed members.',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: "Sanctions by the numbers",
      items: [
        "[`/sanctions stats`](/docs/features/sanctions#stats): your server's sanctions over 7 days to 12 months, as a chart.",
        "The **Convert to jail** button [lifts a ban](/docs/features/sanctions#ban-to-jail) and jails the member when they come back.",
        "`/sanctions search` finds a sanction by its reason, and [`/sanctions clear`](/docs/features/sanctions#clear) takes filters.",
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: "Back to the captcha",
      items: [
        "[`/reverify`](/docs/features/captcha#reverify): send a member back to the captcha, they get their roles back once verified.",
        "**Premium**: the [unverified reminder](/docs/features/captcha#reminder) notifies members who haven't solved the captcha.",
        "The [welcome message](/docs/features/onboarding#welcome-mention) is removed if the member leaves quickly.",
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "All your server logs",
      items: [
        "The new [server logs](/docs/features/logs) arrive on every server: five families, each in its own channel.",
        "Every log says [who did it](/docs/features/logs#families) and shows the before and after of a change.",
        "**Premium**: voice logs, the Compact format and 24 hours of [cached messages](/docs/features/logs#cache).",
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: "A sharper ScamLens",
      items: [
        "A recognized scam image is [deleted and sanctioned](/docs/features/scam-images#sanction) on the spot.",
        "An image that looks like a known scam, without certainty, is deleted without a sanction and copied to the logs.",
        "A scam recognized more than 15 minutes after it was sent says who posted it, where and why nothing was applied, with the **Sanction** and **Ignore** buttons.",
        "[Logs](/docs/features/logs) from the same channel are grouped into a single message.",
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: "A tag role with tiers",
      items: [
        "The [Tag Role](/docs/features/tag-role#tiers) has **tiers**: the longer a member keeps the server tag, the more roles they receive.",
        "1 tier on the free version in addition to the tag role, 4 with **Premium**, and a seniority you can set by hand for each member.",
        "A grace time keeps the roles when the tag is removed: 1 minute, up to 1 hour with **Premium**.",
        "[ScamLens](/docs/features/scam-images): a single log per scam incident, updated with each deleted message.",
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: "An anti-spam for invites",
      items: [
        "[Anti-spam](/docs/features/anti-spam) for invites: a member who creates too many at once is sanctioned, and their invites are deleted.",
        "Bots (invite tracking, partnerships) are ignored by default.",
        "More settings changes are written in RaidProtect's logs, with the before and after.",
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: "RaidProtect speaks 30 languages",
      items: [
        "RaidProtect is available in every Discord [language](/docs/language): 19 more, 30 in total.",
        "[Anti-spam](/docs/features/anti-spam) for threads: a member who creates too many threads or forum posts at once is sanctioned, and their threads are deleted.",
        "[Logs](/docs/features/logs): several log types of a family move to another channel at once.",
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "Discord's AutoMod filters in RaidProtect",
      items: [
        "[Discord's filters](/docs/features/automod#discord) are set up from `/settings`: mention spam, spam and flagged words.",
        "For each filter: exceptions, message to the author, alert channel and a RaidProtect sanction.",
        "A filter already set up in Discord is taken over with its settings, never replaced.",
        "Discord's color picker for the [welcome message](/docs/features/onboarding#welcome-color), and \"...\" menus in `/display` and a sanction's details.",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "Server backups with /backup",
      items: [
        "[`/backup`](/docs/features/backup) saves the server's channels, roles, permissions, settings, emojis, stickers and sounds.",
        "1 backup without Premium, 5 with Premium, kept until they are deleted.",
        "[Restoring](/docs/features/backup#restore) recreates what is missing or replaces the server, after a preview.",
        "The owner chooses [who can restore](/docs/features/backup#access): only them, or administrators too.",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "Your own AutoMod rules for messages",
      items: [
        "Block [words, regexes or ready-made rules](/docs/features/automod#rules): alphabets, zalgo, links, emojis…",
        "Up to 100 rules, enforced by Discord before sending, each with its own exceptions, message and sanction.",
        "Each rule is [tested before saving](/docs/features/automod#rules-checks) on examples and ordinary messages.",
        "A [log](/docs/features/logs#families) when channels are reordered, and members mentioned in logs shown by name.",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "The AutoMod watches names too",
      items: [
        "[Profile rules](/docs/features/automod#profile) put in quarantine names at the top of the list, stylized or in another alphabet.",
        "A [rename role](/docs/features/automod#profile-common) lets quarantined members fix their nickname.",
        "The [most blocked words](/docs/features/automod#discord-words) of Discord's lists, to allow in one click (Premium).",
        "A message rule combines words and regexes, and the Links rule catches links without https://.",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "The AutoMod is complete",
      items: [
        "The [rename role](/docs/features/automod#profile-common) is chosen on the profiles screen, and RaidProtect can create it for you.",
        "The [words allowed by RaidProtect](/docs/features/automod#discord-words) let through those that Discord wrongly blocks.",
        "[Automatic renaming](/docs/features/automod#profile-rename) fixes the nickname of members put in quarantine for their name (Premium).",
        "When Discord's slots are full, RaidProtect [runs your rules itself](/docs/features/automod#rules-raidprotect) (Premium).",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "RaidProtect checks links",
      items: [
        "[Link scanning](/docs/features/automod#links-scan) follows every link to its destination and compares it with lists of malicious sites.",
        "Dangerous, suspicious, adult or shocking links: [delete them, alert your team or sanction](/docs/features/automod#links-action).",
        "Not sure about a link? Paste it into [Test a link](/docs/features/automod#links-test) to find out what RaidProtect would do with it.",
        "[Scam images](/docs/features/scam-images) are now caught in WebP too, even animated ones.",
        "A [`/display`](/docs/features/display#plain) panel can be shown without a container, to blend into your channel.",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "Roll back your server",
      items: [
        "An [automatic backup](/docs/features/backup#automatic) keeps the state of the server from 2 days ago (30 days with Premium). It starts with your first `/backup`.",
        "With [rolling back](/docs/features/backup#undo), undo only the changes you choose.",
        "A hacked account? Choose the member, and [everything they changed](/docs/features/backup#undo-member) is already checked.",
        "Also filter [by period or by type](/docs/features/backup#undo-filters), like “yesterday 6pm” or only roles.",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "Sanction escalation",
      items: [
        "[Sanction escalation](/docs/features/sanctions#escalation) applies the next one for you. Example: 3 warnings, one-hour timeout, then 5 warnings, one-day timeout.",
        "Set up [each step](/docs/features/sanctions#escalation-steps): the sanction to count, the number to reach and what happens next. 3 steps, or 10 with Premium.",
        "The log shows the step reached and the sanctions that led to it.",
        "The rule that blocks links [now lets GIFs through](/docs/features/automod#links-gifs) from Tenor, Klipy, Giphy and Imgur.",
      ],
    },
  },
};

export default locale;
