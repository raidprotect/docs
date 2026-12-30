import React, {type ReactNode} from 'react';
import {useCurrentSidebarSiblings, filterDocCardListItems} from '@docusaurus/plugin-content-docs/client';
import type {PropSidebarItem} from '@docusaurus/plugin-content-docs';
import type {Props} from '@theme/DocCardList';
import DocCard from '@theme/DocCard';
import {LinkCards} from '@site/src/components/LinkCard';

function Cards({items}: {items: PropSidebarItem[]}): ReactNode {
  return <LinkCards>{filterDocCardListItems(items).map((item, i) => <DocCard key={i} item={item} />)}</LinkCards>;
}

function SiblingCards(): ReactNode {
  return <Cards items={useCurrentSidebarSiblings()} />;
}

export default function DocCardList({items}: Props): ReactNode {
  return items ? <Cards items={items} /> : <SiblingCards />;
}
