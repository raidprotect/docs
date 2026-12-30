import React, {useRef, type RefObject} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useDialog} from '../useDialog';
import Note from './Note';
import {getTeaser} from './teaser';
import styles from './styles.module.css';

const banner: string = require('@site/blog/4.0.0/assets/rp-dashboard-update.webp').default;

function Lock({dialog, onClose}: {dialog: RefObject<HTMLDivElement | null>; onClose: () => void}) {
  useDialog(dialog, onClose);
  return null;
}

/*
 * Sur téléphone, le dashboard s'annonce dans une carte. Toucher à côté le ferme.
 * La carte est dans le HTML de chaque page, cachée : plugins/advent-teaser l'affiche en même temps que la page.
 * Les attributs data-teaser lui servent pour les touches faites avant que React ait démarré.
 */
export default function TeaserCard({active, onOpen, onClose}: {active: boolean; onOpen: () => void; onClose: () => void}) {
  const {i18n} = useDocusaurusContext();
  const teaser = getTeaser(i18n.currentLocale);
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div data-teaser="close" className={styles.teaserOverlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} data-teaser="card" className={styles.teaser} role="dialog" aria-modal="true" aria-label={teaser.dayTitle} tabIndex={-1}>
        <div className={styles.teaserStage}>
          <div className={styles.teaserFlip}>
            <img src={banner} alt="" loading="lazy" draggable={false} />
            <img src="/img/advent/dashboard/overview-small.webp" alt="" loading="lazy" draggable={false} />
          </div>
        </div>
        <p className={styles.teaserTitle}>{teaser.dayTitle}</p>
        <div className={styles.teaserActions}>
          <button type="button" data-teaser="open" className={styles.start} onClick={onOpen}>{teaser.dashboardCta}<Note /></button>
          <button type="button" data-teaser="close" className={styles.quiet} onClick={onClose}>{teaser.later}</button>
        </div>
      </div>
      {active && <Lock dialog={ref} onClose={onClose} />}
    </div>
  );
}
