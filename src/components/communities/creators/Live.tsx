import React, {useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode} from 'react';
import clsx from 'clsx';
import {translate} from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './styles.module.css';

/* Un live qui s'emballe, et le Discord qui suit : `bot` est arrêté par le captcha. */
const ARRIVALS = [
  {name: 'Lina', tone: '#a04fa6'},
  {name: 'Théo', tone: '#3f7d78'},
  {name: 'user28471', bot: true},
  {name: 'Maëlys', tone: '#d9822b'},
  {name: 'Noah', tone: '#5f6fd3'},
  {name: 'free_nitro82', bot: true},
  {name: 'Sacha', tone: '#c23f2e'},
  {name: 'xX_gift_Xx', bot: true},
  {name: 'Inès', tone: '#2f86d6'},
  {name: 'Charlie', tone: '#3f8f5a'},
];
const VISIBLE = 4;
const BASE = 840;
const TONES = ['#ff5fa8', '#ffab22', '#5fd38a', '#5fb8ff', '#fff'];

type Prop = 'books' | 'plant' | 'camera' | 'lamp' | 'plaque';
/** Un live dont le décor se clique : chaque objet a sa surprise et amène des spectateurs. */
export default function Live({small}: {small?: boolean}): ReactNode {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const [tick, setTick] = useState(VISIBLE);
  const [viewers, setViewers] = useState(BASE);
  const [chat, setChat] = useState<{id: number; text: string}[]>([]);
  const [poked, setPoked] = useState<{prop: Prop; id: number; gain: number} | null>(null);
  const [night, setNight] = useState(false);
  const scene = useRef<HTMLDivElement>(null);
  const used = useRef<Prop[]>([]);

  const lines: Record<Prop, string[]> = {
    books: [translate({id: 'communities.live.chat.books1', message: 'MDR sa tête'}), translate({id: 'communities.live.chat.books2', message: 'il a sursauté'})],
    plant: [translate({id: 'communities.live.chat.plant1', message: 'elle a grandi non ?'}), translate({id: 'communities.live.chat.plant2', message: 'arrose-la'})],
    camera: [translate({id: 'communities.live.chat.camera1', message: 'clippez ça !!'}), translate({id: 'communities.live.chat.camera2', message: 'mes yeux'})],
    lamp: [translate({id: 'communities.live.chat.lamp1', message: 'l’ambiance'}), translate({id: 'communities.live.chat.lamp2', message: 'je veux la même'})],
    plaque: [translate({id: 'communities.live.chat.plaque1', message: 'la fêêête'}), translate({id: 'communities.live.chat.plaque2', message: 'GG le trophée'})],
  };

  useEffect(() => {
    if (small || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => {
      if (document.hidden) return;
      setTick((n) => n + 1);
      setViewers((n) => Math.round(n < 5000 ? n * 1.05 : n * (0.99 + Math.random() * 0.015)));
    }, 1500);
    return () => clearInterval(timer);
  }, [small]);

  useEffect(() => {
    if (!poked) return;
    const timer = setTimeout(() => setPoked(null), 1900);
    return () => clearTimeout(timer);
  }, [poked]);

  const poke = (prop: Prop) => {
    /* Varier les objets rapporte plus que répéter le même. */
    const repeats = used.current.filter((p) => p === prop).length;
    used.current = [prop, ...used.current].slice(0, 3);
    const gain = Math.round(Math.min(viewers, 400000) * [0.45, 0.2, 0.08, 0.03][repeats] * (0.8 + Math.random() * 0.4)) + 7;
    const id = Date.now();
    setViewers((n) => n + gain);
    setPoked({prop, id, gain});
    setTick((n) => n + 1);
    if (prop === 'lamp') setNight((n) => !n);
    setChat((c) => [...c, {id, text: lines[prop][id % 2]}].slice(-2));
  };
  const names: Record<Prop, string> = {
    books: translate({id: 'communities.live.prop.books', message: 'Livres'}),
    plant: translate({id: 'communities.live.prop.plant', message: 'Plante'}),
    camera: translate({id: 'communities.live.prop.camera', message: 'Appareil photo'}),
    lamp: translate({id: 'communities.live.prop.lamp', message: 'Lampe'}),
    plaque: translate({id: 'communities.live.prop.plaque', message: 'Trophée'}),
  };
  /* Un objet du décor, posé en relief et cliquable. */
  const prop = (type: Prop, x: number, y: number, body: ReactNode) => (
    <g transform={`translate(${x} ${y})`}>
      <g
        className={styles.prop}
        {...(!small && {
          role: 'button',
          tabIndex: 0,
          'aria-label': names[type],
          onClick: () => poke(type),
          onKeyDown: (e: React.KeyboardEvent) => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            e.preventDefault();
            poke(type);
          },
        })}>
        <g key={poked?.prop === type ? poked.id : 0} className={clsx(styles[type], poked?.prop === type && styles.poked)}>{body}</g>
      </g>
    </g>
  );

  /* La souris donne de la profondeur : le salon devant bouge plus que le décor. */
  const lean = (e: PointerEvent<HTMLDivElement>) => {
    if (small || e.pointerType !== 'mouse' || !scene.current) return;
    const box = scene.current.getBoundingClientRect();
    scene.current.style.setProperty('--px', String(((e.clientX - box.left) / box.width - 0.5) * 2));
    scene.current.style.setProperty('--py', String(((e.clientY - box.top) / box.height - 0.5) * 2));
  };
  const rest = () => {
    scene.current?.style.removeProperty('--px');
    scene.current?.style.removeProperty('--py');
  };

  const rows = Array.from({length: VISIBLE}, (_, i) => tick - i);

  return (
    <div ref={scene} className={clsx(styles.live, small && styles.small)} aria-hidden={small || undefined} onPointerMove={lean} onPointerLeave={rest} data-search-ignore>
      <div className={clsx(styles.player, poked?.prop === 'books' && styles.scare, night && styles.night)}>
        <svg viewBox="0 0 640 360" className={styles.studio} role="group" aria-label={translate({id: 'communities.live.scene.studio', message: 'Studio du live'})}>
          <rect width="640" height="360" fill="#2a1747" />
          <rect width="640" height="360" fill="#3a1f5e" />
          <path d="M0 0h640v18H0z" fill="#ff5fa8" className={styles.led} />
          <path d="M0 18h640v90H0z" fill="#ff5fa8" opacity=".12" className={styles.led} />
          <g className={styles.back}>
            <rect x="30" y="132" width="178" height="9" rx="2" fill="#6d4396" />
            <rect x="30" y="226" width="178" height="9" rx="2" fill="#6d4396" />
            {prop('books', 42, 132, <>
              <rect className={styles.book} x="0" y="-52" width="19" height="52" rx="2" fill="#ffab22" />
              <rect className={styles.book} x="22" y="-62" width="17" height="62" rx="2" fill="#5f6fd3" />
              <rect className={styles.book} x="42" y="-47" width="21" height="47" rx="2" fill="#d35f5f" />
              <path d="M4-42h11v5H4zM26-52h9v5h-9zM46-37h13v5H46z" fill="#fff" opacity=".45" />
            </>)}
            {prop('plant', 162, 132, <>
              <path className={styles.leaf} d="M0-17c-20-6-25-29-13-44 9 11 12 19 13 34 0-26 7-37 22-43 5 21-3 38-20 53z" fill="#4fae7b" />
              <path d="M-20-20h40l-5 20h-30z" fill="#fff" /><path d="M-20-20h40l-1.500 6h-37z" fill="#d8d2ea" />
            </>)}
            {prop('camera', 78, 226, <>
              <path d="M-14-50h28l5 9h-38z" fill="#7d47ad" />
              <rect x="-34" y="-43" width="68" height="43" rx="6" fill="#b072e0" />
              <circle cy="-21" r="15" fill="#fff" /><circle cy="-21" r="10" fill="#3a1f5e" /><circle cx="-3" cy="-24" r="3" fill="#fff" />
              <rect x="20" y="-37" width="9" height="6" rx="2" fill="#ffd24a" />
            </>)}
            {prop('lamp', 162, 226, <>
              <path d="M-4-22h8v18h-8zM-15-6h30v6h-30z" fill="#fff" />
              <path className={styles.shade} d="M-13-56h26l11 36h-48z" fill="#ffd9a0" />
            </>)}
            {prop('plaque', 526, 126, <>
              <rect x="-72" y="-52" width="144" height="104" rx="10" fill="#e9ecff" />
              <rect x="-62" y="-42" width="124" height="84" rx="6" fill="#a04fa6" />
              <path d="M-14-27v54L30 0z" fill="#fff" />
              <path className={styles.shine} d="M-60-42h18l-30 84h-18z" fill="#fff" opacity="0" />
            </>)}
          </g>
          {/* fauteuil */}
          <g className={styles.front}>
          <path d="M224 360V196c0-34 26-58 96-58s96 24 96 58v164z" fill="#1b0f33" />
          <path d="M244 360V204c0-22 20-38 76-38s76 16 76 38v156z" fill="#d35f5f" />
          <g key={poked?.prop === 'books' ? poked.id : 0} className={styles.host}>
            <path d="M204 360c4-62 40-88 116-88s112 26 116 88z" fill="#f2f0fa" />
            <path d="M296 240h48v36c0 14-48 14-48 0z" fill="#d79a72" />
            <rect x="268" y="142" width="104" height="116" rx="50" fill="#eab48b" />
            <path d="M262 200c-8-52 16-84 60-84 46 0 66 34 56 84-6-24-16-38-30-44-20 10-50 10-66 2-10 8-16 22-20 42z" fill="#3b2148" />
            <path d="M258 200c-6-66 20-98 62-98s68 32 62 98" fill="none" stroke="#1b0f33" strokeWidth="11" strokeLinecap="round" />
            <rect x="246" y="184" width="24" height="46" rx="11" fill="#5f6fd3" />
            <rect x="370" y="184" width="24" height="46" rx="11" fill="#5f6fd3" />
            <g className={styles.eyes} fill="#2a1747">
              <circle cx="299" cy="200" r="6" />
              <circle cx="341" cy="200" r="6" />
            </g>
            {poked?.prop === 'books'
              ? <ellipse cx="320" cy="232" rx="10" ry="14" fill="#8c2f3f" />
              : <path d="M302 224c10 14 26 14 36 0z" fill="#8c2f3f" />}
          </g>
          {/* micro */}
          <path d="M470 360 430 292" stroke="#120a24" strokeWidth="9" strokeLinecap="round" />
          <rect x="398" y="262" width="30" height="50" rx="15" fill="#120a24" transform="rotate(-38 413 287)" />
          </g>
          <path d="M0 338h640v22H0z" fill="#6d4396" />
        </svg>
        <span className={styles.onAir}>{translate({id: 'communities.live.scene.onAir', message: 'EN DIRECT'})}</span>
        <span className={styles.viewers} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 12a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9Zm0 2c-5 0-9 2.500-9 5.500V21h18v-1.500c0-3-4-5.500-9-5.500Z" /></svg>
          {viewers.toLocaleString(currentLocale)}
        </span>
        {poked && <b key={poked.id} className={styles.gain} aria-hidden="true">+{poked.gain.toLocaleString(currentLocale)}</b>}
        {poked?.prop === 'plaque' && (
          <span key={`c${poked.id}`} className={styles.pieces} aria-hidden="true">
            {Array.from({length: 36}, (_, i) => (
              <i key={i} style={{'--x': `${(i * 53) % 100}%`, '--d': `${(i % 9) * 60}ms`, '--r': `${(i * 97) % 360}deg`, background: TONES[i % TONES.length]} as CSSProperties} />
            ))}
          </span>
        )}
        <ul className={styles.chat} aria-hidden="true">
          {chat.map(({id, text}) => <li key={id}><b style={{color: TONES[id % 4]}}>{ARRIVALS[[0, 1, 3, 4, 6, 8][id % 6]].name}</b> {text}</li>)}
        </ul>
        {poked?.prop === 'camera' && <span key={`f${poked.id}`} className={styles.flash} />}
        <span className={styles.bar} />
      </div>

      <div className={styles.discord} aria-hidden="true">
        <b># {translate({id: 'communities.live.scene.channel', message: 'arrivées'})}</b>
        <ul>
          {rows.map((n) => {
            const {name, tone, bot} = ARRIVALS[n % ARRIVALS.length];
            return (
              <li key={n} className={clsx(bot && styles.bot)}>
                <i style={{background: tone ?? '#4e5058'}}>{bot ? '✕' : name[0]}</i>
                <span>
                  <strong>{name}</strong>{' '}
                  {bot
                    ? translate({id: 'communities.live.scene.blocked', message: 'n’a pas passé le captcha'})
                    : translate({id: 'communities.live.scene.joined', message: 'a rejoint le serveur'})}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
