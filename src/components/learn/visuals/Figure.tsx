import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

/** Illustration d'un article : la maquette, puis sa légende. `plain` : sans cadre, pour les maquettes de la doc. Les deux sont dans le HTML servi, donc lues par Google. */
export default function Figure({caption, plain, children}: {caption: ReactNode; plain?: boolean; children: ReactNode}): ReactNode {
  return (
    <figure className={styles.figure}>
      <div className={clsx(!plain && styles.stage)} data-search-ignore>
        {children}
      </div>
      <figcaption className={styles.caption}>{caption}</figcaption>
    </figure>
  );
}
