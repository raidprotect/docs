import React, {type MouseEvent, type ReactNode} from 'react';
import clsx from 'clsx';
import type {Props} from '@theme/AnnouncementBar/Content';
import styles from './styles.module.css';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useAdventCalendar} from '@site/src/components/AdventCalendar';

export default function AnnouncementBarContent(props: Props): ReactNode {
  const {
    siteConfig: { customFields: { texts } },
    i18n: { currentLocale }
  } = useDocusaurusContext();
  const advent = useAdventCalendar();

  // Les liens data-advent-open ouvrent le calendrier tant qu'il est actif, sinon l'article.
  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    const link = (e.target as HTMLElement).closest('a[data-advent-open]');
    if (!link || !advent || advent.today === null || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    advent.openModal();
  };

  return (
    <div
      {...props}
      className={clsx(styles.content, props.className)}
      onClick={onClick}
      // Developer provided the HTML, so assume it's safe.
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{__html: texts['announcementBar'][currentLocale]}}
    />
  );
}
