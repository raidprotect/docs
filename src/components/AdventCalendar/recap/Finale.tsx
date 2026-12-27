import React, {useCallback, useEffect, useRef, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {dayIcon, getLocale} from '../days';
import {getTeaser} from './teaser';
import type {RecapTexts} from './texts';
import styles from './styles.module.css';

const banner: string = require('@site/blog/4.0.0/assets/rp-dashboard-update.webp').default;

/* Les durées suivent la musique (DROP dans music.ts). La bannière monte, se retourne sur le tableau de bord qu'on survole de biais, puis il prend sa place dans la fresque. */
const TIMELINE = {rise: ['flip', 2400], flip: ['tour', 1800], tour: ['bento', 3000]} as const;
type Phase = keyof typeof TIMELINE | 'bento';

interface Shot {
  src: string;
  alt: string;
}

/* La capture en grand, au-dessus du récap. Un clic n'importe où ou Échap la referme. */
function Zoom({shot, close, onClose}: {shot: Shot; close: string; onClose: () => void}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    /* Les touches restent ici : sans ça, Échap fermerait aussi le récap. */
    const keep = (e: KeyboardEvent) => {
      e.stopPropagation();
      if (e.key !== 'Escape') return;
      e.preventDefault();
      onClose();
    };
    window.addEventListener('keydown', keep, true);
    return () => {
      window.removeEventListener('keydown', keep, true);
      dialog?.close();
    };
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      className={styles.zoom}
      aria-label={shot.alt}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}>
      <div className={styles.zoomScroll}>
        <img src={shot.src} alt={shot.alt} />
      </div>
      <button type="button" className={styles.zoomClose} aria-label={close} title={close}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" aria-hidden>
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </dialog>
  );
}

/* Les cases visibles dans la carte du récap, la 25 en grand au milieu. */
const RECAP_DAYS = [5, 14, 12, 16, 21, 23, 7, 13, 18, 22, 24];

/* À la place de la capture des sanctions quand la fenêtre s'ouvre sur le dashboard : toute la carte mène au récap. */
function RecapTile({t, onOpen}: {t: RecapTexts; onOpen: () => void}) {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const {days} = getLocale(currentLocale);
  return (
    <button type="button" className={styles.tileRecap} onClick={onOpen}>
      <span className={styles.recapDays} aria-hidden>
        {[25, ...RECAP_DAYS].map((n) => (
          <span key={n}>
            <i>{n}</i>
            <img src={dayIcon(days, n)} alt="" draggable={false} />
          </span>
        ))}
      </span>
      <strong className={styles.recapTitle}>{t.introTitle}</strong>
      <span className={styles.recapStat}><strong>+110</strong> {t.statFeatures}</span>
      <span className={styles.recapCta}>
        {getTeaser(currentLocale).cta}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M9 5l7 7-7 7" /></svg>
      </span>
    </button>
  );
}

interface Props {
  t: RecapTexts;
  actions: React.ReactNode;
  premium: React.ReactNode;
  onSettled: () => void;
  /** L'animation a déjà été vue, dans la carte du téléphone. */
  still: boolean;
  /** Fenêtre ouverte sur le dashboard : une case propose le récap. */
  onRecap?: () => void;
}

export default function Finale({t, actions, premium, onSettled, still, onRecap}: Props) {
  const [phase, setPhase] = useState<Phase>(() =>
    still || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'bento' : 'rise',
  );

  const ref = useRef<HTMLDivElement>(null);
  const [zoomed, setZoomed] = useState<Shot | null>(null);
  const closeZoom = useCallback(() => setZoomed(null), []);
  const shots = {
    overview: {src: '/img/advent/dashboard/overview.webp', alt: t.overviewAlt},
    stats: {src: '/img/advent/dashboard/stats.webp', alt: t.statsAlt},
    sanctions: {src: '/img/advent/dashboard/sanctions.webp', alt: t.sanctionsAlt},
  };

  useEffect(() => {
    if (phase === 'bento') {
      onSettled();
      return undefined;
    }
    const [next, delay] = TIMELINE[phase];
    const timer = window.setTimeout(() => setPhase(next), delay);
    return () => window.clearTimeout(timer);
  }, [phase, onSettled]);

  /* Le logo Premium s'anime une fois quand sa carte arrive, comme au survol. */
  useEffect(() => {
    if (phase !== 'bento') return undefined;
    const timer = window.setTimeout(
      () => ref.current?.querySelector('[data-tier-hover]')?.dispatchEvent(new MouseEvent('mouseenter')),
      1400,
    );
    return () => window.clearTimeout(timer);
  }, [phase]);

  return (
    <div ref={ref} className={[styles.finale, styles[phase]].join(' ')} onClick={() => setPhase('bento')}>
      <div className={styles.flipCard}>
        <div className={styles.tilt}>
          <div className={styles.flipInner}>
            <img src={banner} alt="Dashboard Update (4.0.0)" className={styles.front} />
            <img {...shots.overview} className={styles.back} />
          </div>
        </div>
        {phase === 'bento' && (
          <button type="button" className={styles.zoomOverview} aria-label={t.overviewAlt} onClick={() => setZoomed(shots.overview)} />
        )}
      </div>
      <div className={styles.pitch}>
        <h2 className={styles.title}>{t.finalTitle}</h2>
        <p>{t.finalText}</p>
        <div className={styles.pitchActions}>{actions}</div>
      </div>
      {premium}
      <button type="button" className={styles.tileStats} onClick={() => setZoomed(shots.stats)}>
        <img {...shots.stats} />
      </button>
      {onRecap ? <RecapTile t={t} onOpen={onRecap} /> : (
        <button type="button" className={styles.tileSanctions} onClick={() => setZoomed(shots.sanctions)}>
          <img {...shots.sanctions} />
        </button>
      )}
      {zoomed && <Zoom shot={zoomed} close={t.close} onClose={closeZoom} />}
    </div>
  );
}
