import React, {type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';

/** Encart « expérimentation » d'un article : une phrase courte et un bouton pour donner son avis. */
export default function ExperimentCard({title, children}: {title?: string; children: ReactNode}): ReactNode {
  return (
    <aside className={styles.card}>
      <span className={styles.flask} aria-hidden />
      <div className={styles.content}>
        <p className={styles.title}>{title ?? translate({id: 'experimentCard.title', message: 'Vos retours comptent'})}</p>
        <div className={styles.body}>{children}</div>
      </div>
      <a href="https://raidprotect.bot/discord" target="_blank" rel="noopener noreferrer" className={styles.cta}>
        {translate({id: 'experimentCard.cta', message: 'Donner mon avis'})}
      </a>
    </aside>
  );
}
