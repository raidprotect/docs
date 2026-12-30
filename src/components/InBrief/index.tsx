import React, {type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';

/** Résumé repliable en haut d'une page : une liste Markdown « <BotIcon />**Libellé :** valeur ». */
export default function InBrief({children}: {children: ReactNode}): ReactNode {
  return (
    <details open className={styles.card}>
      <summary>{translate({id: 'inBrief.title', message: 'En bref'})}</summary>
      <div className={styles.body}>{children}</div>
    </details>
  );
}
