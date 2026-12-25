import React, {useLayoutEffect, useRef} from 'react';
import type {AdventDay} from '../days';
import Rich from '../Rich';
import styles from './styles.module.css';

interface Props {
  day: number;
  content?: AdventDay;
  date: string;
  back: string;
  closing: boolean;
  onHold: () => void;
  onHover: (on: boolean) => void;
  onBack: () => void;
}

/* Le détail d'un jour sort de sa case, et y retourne. */
export default function DayPanel({day, content, date, back, closing, onHold, onHover, onBack}: Props) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const panel = ref.current;
    const door = panel?.parentElement?.querySelector(`[data-day="${day}"]`)?.getBoundingClientRect();
    const parent = panel?.offsetParent?.getBoundingClientRect();
    if (!panel || !door || !parent) return;
    const x = door.left + door.width / 2 - parent.left - panel.offsetLeft;
    const y = door.top + door.height / 2 - parent.top - panel.offsetTop;
    panel.style.transformOrigin = `${x}px ${y}px`;
  }, [day]);

  return (
    <section
      ref={ref}
      data-hold
      className={closing ? styles.detailClosing : styles.detail}
      aria-live="polite"
      onClick={onHold}
      onPointerMove={(e) => e.pointerType === 'mouse' && (e.movementX !== 0 || e.movementY !== 0) && onHover(true)}
      onPointerLeave={() => onHover(false)}>
      <p className={styles.date}>{date}</p>
      <h3>{content?.title}</h3>
      <ul>
        {content?.items.map((item) => <li key={item}><Rich text={item} /></li>)}
      </ul>
      <button
        type="button"
        className={styles.detailClose}
        onClick={(e) => {
          e.stopPropagation();
          onBack();
        }}>
        {back}
      </button>
    </section>
  );
}
