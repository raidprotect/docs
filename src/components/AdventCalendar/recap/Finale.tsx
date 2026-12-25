import React, {useEffect, useState} from 'react';
import type {RecapTexts} from './texts';
import styles from './styles.module.css';

const banner: string = require('@site/blog/4.0.0/assets/rp-dashboard-update.webp').default;

/* Les durées suivent la musique (DROP dans music.ts). La bannière monte, se retourne sur le tableau de bord qu'on survole de biais, puis il prend sa place dans la fresque. */
const TIMELINE = {rise: ['flip', 2400], flip: ['tour', 1800], tour: ['bento', 3000]} as const;
type Phase = keyof typeof TIMELINE | 'bento';

interface Props {
  t: RecapTexts;
  actions: React.ReactNode;
  onSettled: () => void;
}

export default function Finale({t, actions, onSettled}: Props) {
  const [phase, setPhase] = useState<Phase>(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'bento' : 'rise',
  );

  useEffect(() => {
    if (phase === 'bento') {
      onSettled();
      return undefined;
    }
    const [next, delay] = TIMELINE[phase];
    const timer = window.setTimeout(() => setPhase(next), delay);
    return () => window.clearTimeout(timer);
  }, [phase, onSettled]);

  return (
    <div className={[styles.finale, styles[phase]].join(' ')} onClick={() => setPhase('bento')}>
      <div className={styles.flipCard}>
        <div className={styles.tilt}>
          <div className={styles.flipInner}>
            <img src={banner} alt="Dashboard Update (4.0.0)" className={styles.front} />
            <img src="/img/advent/dashboard/overview.webp" alt={t.overviewAlt} className={styles.back} />
          </div>
        </div>
      </div>
      <div className={styles.pitch}>
        <h2 className={styles.title}>{t.finalTitle}</h2>
        <p>{t.finalText}</p>
        <div className={styles.pitchActions}>{actions}</div>
      </div>
      <img src="/img/advent/dashboard/stats.webp" alt={t.statsAlt} className={styles.tileStats} />
      <img src="/img/advent/dashboard/sanctions.webp" alt={t.sanctionsAlt} className={styles.tileSanctions} />
    </div>
  );
}
