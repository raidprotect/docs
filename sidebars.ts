import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
    sidebar: [
        {
            type: 'doc',
            id: 'readme',
        },
        {
            type: 'doc',
            id: 'setup',
        },
        {
            type: 'link',
            href: '/commands',
            label: 'commands',
        },
        {
            type: 'doc',
            id: 'changelog',
        },
        {
            type: 'doc',
            id: 'language',
        },
        {
            type: 'category',
            label: 'features',
            link: {
                type: 'doc',
                id: 'features/index'
            },
            items: [
                {
                    type: 'doc',
                    id: 'features/captcha',
                },
                {
                    type: 'doc',
                    id: 'features/raid-mode',
                },
                {
                    type: 'doc',
                    id: 'features/onboarding',
                },
                {
                    type: 'doc',
                    id: 'features/spammer-flag',
                    customProps: {badges: ['premium']},
                },
                {
                    type: 'doc',
                    id: 'features/discon',
                },
                {
                    type: 'doc',
                    id: 'features/anti-spam',
                },
                {
                    type: 'doc',
                    id: 'features/slowmode',
                    customProps: {badges: ['premium']},
                },
                {
                    type: 'doc',
                    id: 'features/automod',
                },
                {
                    type: 'doc',
                    id: 'features/scam-images',
                },
                {
                    type: 'doc',
                    id: 'features/honeypot',
                },
                {
                    type: 'doc',
                    id: 'features/authentication-manager',
                },
                {
                    type: 'doc',
                    id: 'features/backup',
                },
                {
                    type: 'doc',
                    id: 'features/sanctions',
                },
                {
                    type: 'doc',
                    id: 'features/alt-accounts',
                    customProps: {badges: ['experiment']},
                },
                {
                    type: 'doc',
                    id: 'features/moderation',
                },
                {
                    type: 'doc',
                    id: 'features/logs',
                },
                {
                    type: 'doc',
                    id: 'features/reports',
                },
                {
                    type: 'doc',
                    id: 'features/transparency',
                },
                {
                    type: 'doc',
                    id: 'features/dm-lock',
                },
                {
                    type: 'doc',
                    id: 'features/join-lock',
                },
                {
                    type: 'doc',
                    id: 'features/channel-lock',
                },
                {
                    type: 'doc',
                    id: 'features/invites',
                },
                {
                    type: 'doc',
                    id: 'features/tag-role',
                },
                {
                    type: 'doc',
                    id: 'features/display',
                },
                {
                    type: 'doc',
                    id: 'features/utilities',
                },
                {
                    type: 'doc',
                    id: 'features/audit',
                },
            ],
        },
        {
            type: 'category',
            label: 'guides',
            link: {
                type: 'doc',
                id: 'guides/index'
            },
            items: [
                {
                    type: 'doc',
                    id: 'guides/prefix',
                },
                {
                    type: 'doc',
                    id: 'guides/community',
                },
                {
                    type: 'doc',
                    id: 'guides/onboarding',
                },
                {
                    type: 'doc',
                    id: 'guides/malfunctions',
                },
                {
                    type: 'doc',
                    id: 'guides/id',
                },
                {
                    type: 'link',
                    href: 'https://discord.com/safety/360044103651-reporting-abusive-behavior-to-discord',
                    label: 'report',
                },
            ],
        },
        {
            type: 'category',
            label: 'useful-links',
            link: {
                type: 'doc',
                id: 'useful-links/index'
            },
            items: [
                { 
                    type: 'link',
                    href: 'https://raidprotect.bot/invite?from=docs',
                    label: 'invite'
                },
                {
                    type: 'link',
                    href: 'https://raidprotect.bot/discord',
                    label: 'discord',
                },
                {
                    type: 'link',
                    href: 'https://suggestions.raidprotect.bot',
                    label: 'suggest',
                },
            ],
        },
    ]
};

export default sidebars;
