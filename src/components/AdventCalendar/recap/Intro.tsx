import React, {useEffect, useRef} from 'react';
import {dayIcon, type AdventLocale} from '../days';
import styles from './styles.module.css';

const DAYS = Array.from({length: 25}, (_, i) => i + 1);

/* Le même plateau que le calendrier du site : 7 colonnes, et la case 25 qui en prend quatre. Il suit la souris, ou le doigt. */
export default function IntroCalendar({days, lazy}: {days: AdventLocale['days']; lazy?: boolean}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return undefined;
    /* Le plateau rattrape la souris en douceur, d'un seul bloc. La boucle s'arrête quand il l'a rejointe. */
    let [x, y, toX, toY, frame] = [0, 0, 0, 0, 0];
    const tick = () => {
      x += (toX - x) * 0.12;
      y += (toY - y) * 0.12;
      if (ref.current) {
        ref.current.style.transform = `perspective(1200px) rotateY(${-15 + x * 9}deg) rotateX(${9 - y * 7}deg) rotate(2deg)`;
      }
      frame = Math.abs(toX - x) + Math.abs(toY - y) > 0.002 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      toX = (e.clientX / window.innerWidth) * 2 - 1;
      toY = (e.clientY / window.innerHeight) * 2 - 1;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    /* Doigt levé, il revient à sa place. */
    const onUp = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return;
      [toX, toY] = [0, 0];
      if (!frame) frame = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={styles.calendar} aria-hidden>
      {DAYS.map((n) => (
        <span key={n} className={n === 25 ? styles.tile25 : styles.tile}>
          <span className={styles.tileNum}>{n}</span>
          <img src={dayIcon(days, n)} alt="" loading={lazy ? 'lazy' : undefined} draggable={false} />
        </span>
      ))}
    </div>
  );
}
