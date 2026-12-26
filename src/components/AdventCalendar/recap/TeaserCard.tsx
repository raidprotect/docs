import React, {useRef, type RefObject} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {getLocale} from '../days';
import {useDialog} from '../useDialog';
import IntroCalendar from './Intro';
import Note from './Note';
import {getTeaser} from './teaser';
import styles from './styles.module.css';

function Lock({dialog, onClose}: {dialog: RefObject<HTMLDivElement | null>; onClose: () => void}) {
  useDialog(dialog, onClose);
  return null;
}

/*
 * Sur téléphone, le récap s'annonce avec le calendrier. Toucher à côté le ferme.
 * La carte est dans le HTML de chaque page, cachée : plugins/advent-teaser l'affiche en même temps que la page.
 * Les attributs data-teaser lui servent pour les touches faites avant que React ait démarré.
 */
export default function TeaserCard({active, onOpen, onClose}: {active: boolean; onOpen: () => void; onClose: () => void}) {
  const {i18n} = useDocusaurusContext();
  const teaser = getTeaser(i18n.currentLocale);
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div data-teaser="close" className={styles.teaserOverlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} data-teaser="card" className={styles.teaser} role="dialog" aria-modal="true" aria-label={teaser.title} tabIndex={-1}>
        <div className={styles.teaserSway}>
          <IntroCalendar days={getLocale(i18n.currentLocale).days} lazy />
        </div>
        <p className={styles.teaserTitle}>{teaser.title}</p>
        <div className={styles.teaserActions}>
          <button type="button" data-teaser="open" className={styles.start} onClick={onOpen}>{teaser.cta}<Note /></button>
          <button type="button" data-teaser="close" className={styles.quiet} onClick={onClose}>{teaser.later}</button>
        </div>
      </div>
      {active && <Lock dialog={ref} onClose={onClose} />}
    </div>
  );
}
