import React, {useLayoutEffect, useRef} from 'react';
import type {AdventDay} from '../days';
import Rich from '../Rich';
import styles from './styles.module.css';

interface Props {
  day: number;
  content?: AdventDay;
  date: string;
  previous: string;
  close: string;
  next: string;
  closing: boolean;
  /* Arrivée depuis la carte d'à côté : le sens dans lequel on tourne. */
  turned?: 'forward' | 'back';
  onHold: () => void;
  onHover: (on: boolean) => void;
  onClose: () => void;
  /* Absent sur la toute première carte. */
  onPrevious?: () => void;
  onNext: () => void;
}

/* Le détail d'un jour sort de sa case, et y retourne. */
export default function DayPanel({day, content, date, previous, close, next, closing, turned, onHold, onHover, onClose, onPrevious, onNext}: Props) {
  const ref = useRef<HTMLElement>(null);
  const previousRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const panel = ref.current;
    const door = panel?.parentElement?.querySelector(`[data-day="${day}"]`)?.getBoundingClientRect();
    const parent = panel?.offsetParent?.getBoundingClientRect();
    if (!panel || !door || !parent) return;
    const x = door.left + door.width / 2 - parent.left - panel.offsetLeft;
    const y = door.top + door.height / 2 - parent.top - panel.offsetTop;
    panel.style.transformOrigin = `${x}px ${y}px`;
    if (turned) (turned === 'back' && previousRef.current ? previousRef : nextRef).current?.focus({preventScroll: true});
  }, [day, turned]);

  const act = (run: () => void) => (e: React.MouseEvent) => {
    e.stopPropagation();
    run();
  };

  return (
    <section
      ref={ref}
      data-hold
      data-turned={turned}
      className={closing ? styles.detailClosing : styles.detail}
      aria-live="polite"
      onClick={onHold}
      onPointerMove={(e) => e.pointerType === 'mouse' && (e.movementX !== 0 || e.movementY !== 0) && onHover(true)}
      onPointerLeave={() => onHover(false)}>
      <div className={styles.detailHead}>
        <p className={styles.date}>{date}</p>
        <button type="button" className={styles.detailClose} onClick={act(onClose)} aria-label={close} title={close}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" aria-hidden>
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
      <h3>{content?.title}</h3>
      <ul>
        {content?.items.map((item) => <li key={item}><Rich text={item} /></li>)}
      </ul>
      <div className={styles.detailActions}>
        {onPrevious && (
          <button ref={previousRef} type="button" className={styles.detailPrevious} onClick={act(onPrevious)}>{previous}</button>
        )}
        <button ref={nextRef} type="button" className={styles.detailNext} onClick={act(onNext)}>{next}</button>
      </div>
    </section>
  );
}
