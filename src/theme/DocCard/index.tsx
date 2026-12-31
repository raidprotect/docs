import React, {type ReactNode} from 'react';
import {useDocById, findFirstSidebarItemLink} from '@docusaurus/plugin-content-docs/client';
import type {PropSidebarItemCategory, PropSidebarItemLink} from '@docusaurus/plugin-content-docs';
import type {Props} from '@theme/DocCard';
import LinkCard from '@site/src/components/LinkCard';

// Icône de chaque page listée en carte, d'après la fin de son adresse.
const ICONS: Array<[RegExp, string]> = [
  [/\/setup$/, 'Succeed'],
  [/\/language$/, 'Language'],
  [/\/features$/, 'AntiraidWhite'],
  [/\/guides$/, 'Info'],
  [/\/useful-links$/, 'Discord'],
  [/\/guides\/prefix$/, 'SupportsCommand'],
  [/\/guides\/community$/, 'User'],
  [/\/guides\/onboarding$/, 'CaptchaWhite'],
  [/\/guides\/malfunctions$/, 'Warning'],
  [/\/guides\/id$/, 'ID'],
  [/reporting-abusive-behavior/, 'ReportWhite'],
  [/\/invite(\?|$)/, 'Invite'],
  [/\/discord$/, 'Support'],
  [/suggestions\./, 'TrendingUp'],
];

const iconOf = (href: string) => ICONS.find(([pattern]) => pattern.test(href))?.[1] ?? 'Info';

function CardLink({item}: {item: PropSidebarItemLink}): ReactNode {
  const doc = useDocById(item.docId ?? undefined);
  const site = /^https?:\/\//.test(item.href) ? item.href.replace(/^https?:\/\/|\?.*$/g, '').replace(/^(discord\.com)\/.*/, '$1') : undefined;
  return (
    <LinkCard to={item.href} icon={iconOf(item.href)} title={item.label}>
      {item.description ?? doc?.description ?? site}
    </LinkCard>
  );
}

function CardCategory({item}: {item: PropSidebarItemCategory}): ReactNode {
  const href = findFirstSidebarItemLink(item);
  return href ? <LinkCard to={href} icon={iconOf(href)} title={item.label}>{item.description}</LinkCard> : null;
}

export default function DocCard({item}: Props): ReactNode {
  if (item.type === 'link') return <CardLink item={item} />;
  return item.type === 'category' ? <CardCategory item={item} /> : null;
}
