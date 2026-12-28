import React, {type CSSProperties, type ReactNode} from 'react';
import clsx from 'clsx';
import {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';

type Look = {skin: string; shirt: string; pants: string; hair?: string; extra?: 'cap'};
const PLAYER: Look = {skin: '#ffcf9e', shirt: '#d35f5f', pants: '#2c3150', hair: '#5a3321'};
const BOT: Look = {skin: '#a3a7b8', shirt: '#5a5f73', pants: '#3a3e4e'};
/* Les joueurs passent l'arche, les robots se font éjecter. */
const ARRIVALS: (Look | null)[] = [
  {skin: '#8d5a3b', shirt: '#ffb01f', pants: '#2c3150', hair: '#201712'},
  null,
  {skin: '#ffd9b3', shirt: '#ff6fb5', pants: '#4a5cff', hair: '#f2c14b'},
  {skin: '#c98a5e', shirt: '#2fbf4c', pants: '#22252f', hair: '#3a2015', extra: 'cap'},
  null,
];
const LINE = '#14161f';
const OBBY: [number, number, number, string][] = [[250, 226, 40, '#ffb01f'], [274, 180, 40, '#ff6fb5'], [306, 136, 60, '#4a8cff']];

/* Un robot se disloque en touchant l'arche : chaque morceau part de son côté. */
const Part = ({x, y, r, children}: {x: number; y: number; r: number; children: ReactNode}) => (
  <g className={styles.part} style={{'--x': `${x}px`, '--y': `${y}px`, '--r': `${r}deg`} as CSSProperties}>{children}</g>
);

/* Personnage de face, pieds en (0, 0), environ 200 de haut. */
function Avatar({look: {skin, shirt, pants, hair, extra}, bot}: {look: Look; bot?: boolean}) {
  return (
    <g stroke={LINE} strokeWidth="4" strokeLinejoin="round">
      <Part x={-70} y={34} r={-140}><g className={styles.legL}><rect x="-31" y="-62" width="30" height="62" rx="6" fill={pants} /></g></Part>
      <Part x={26} y={30} r={120}><g className={styles.legR}><rect x="1" y="-62" width="30" height="62" rx="6" fill={pants} /></g></Part>
      <g className={styles.top}>
        <Part x={-120} y={60} r={-220}><g className={styles.armL}>
          <rect x="-61" y="-128" width="29" height="68" rx="7" fill={skin} />
          <path d="M-54-128h15a7 7 0 0 1 7 7v24h-29v-24a7 7 0 0 1 7-7z" fill={shirt} />
        </g></Part>
        <Part x={74} y={84} r={200}><g className={styles.armR}>
          <rect x="32" y="-128" width="29" height="68" rx="7" fill={skin} />
          <path d="M39-128h15a7 7 0 0 1 7 7v24H32v-24a7 7 0 0 1 7-7z" fill={shirt} />
        </g></Part>
        <Part x={-34} y={88} r={-80}>
        <rect x="-32" y="-128" width="64" height="70" rx="7" fill={shirt} />
        <path d="M18-124h8a4 4 0 0 1 4 4v58H18z" fill="#000"  opacity=".14" stroke="none" />
        </Part>
        <Part x={-96} y={150} r={-330}>
        <rect x="-26" y="-184" width="52" height="54" rx="15" fill={skin} />
        {bot ? (
          <g stroke="none"><path d="M-15-168h11v8h-11zM4-168h11v8H4z" fill="#ff3b4e" /><path d="M-12-149h24v5h-24z" fill={LINE} /></g>
        ) : (
          <g fill={LINE} stroke="none">
            <ellipse cx="-10" cy="-161" rx="4" ry="6" /><ellipse cx="10" cy="-161" rx="4" ry="6" />
            <path d="M-11-149q11 10 22 0" fill="none" stroke={LINE} strokeWidth="4" strokeLinecap="round" />
          </g>
        )}
        {hair && <path d="M-31-160c-6-26 8-42 32-42 26 0 36 18 30 42-6-6-8-12-9-17-12 5-30 5-42 0-3 7-5 12-11 17z" fill={hair} />}
        {extra === 'cap' && <path d="M-32-180c0-20 14-28 32-28s32 8 32 28zM-32-180h78c0-8-6-12-14-12" fill="#ff3b4e" />}
        </Part>
      </g>
    </g>
  );
}

const Tree = ({x, y, s}: {x: number; y: number; s: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-9" y="-50" width="18" height="50" rx="4" fill="#9a5f35" />
    <circle cy="-78" r="40" fill="#2fa84f" /><circle cx="-24" cy="-58" r="26" fill="#2fa84f" /><circle cx="25" cy="-60" r="28" fill="#279445" />
    <circle cx="-10" cy="-90" r="18" fill="#4fc96c" />
  </g>
);

/** Une partie vue de l'écran : l'arche laisse passer les joueurs et éjecte les robots. */
export default function Experience({small}: {small?: boolean}): ReactNode {
  const players = translate({id: 'communities.roblox.scene.players', message: 'Joueurs'});

  return (
    <div className={clsx(styles.game, small && styles.small)} aria-hidden={small || undefined} data-search-ignore>
      <div className={styles.view} aria-hidden="true">
        <svg viewBox="0 0 640 470">
          <defs>
            <linearGradient id="rx-sky" x2="0" y2="1"><stop stopColor="#3aa4ff" /><stop offset="1" stopColor="#c5efff" /></linearGradient>
            <linearGradient id="rx-field" x2="0" y2="1"><stop stopColor="#ff8d8d" stopOpacity=".85" /><stop offset="1" stopColor="#d35f5f" stopOpacity=".55" /></linearGradient>
          </defs>
          <rect width="640" height="470" fill="url(#rx-sky)" />
          <circle cx="96" cy="74" r="36" fill="#ffe27a" />
          <g fill="#fff" className={styles.clouds}>
            <path d="M190 96a20 20 0 0 1 32-20 28 28 0 0 1 52 6 18 18 0 0 1 4 36h-78a14 14 0 0 1-10-22z" />
            <path d="M388 58a15 15 0 0 1 24-14 20 20 0 0 1 38 4 14 14 0 0 1 2 28h-56a11 11 0 0 1-8-18z" opacity=".9" />
          </g>
          <path d="M0 290c60-60 130-70 200-30 60-60 160-70 230-10 70-40 150-30 210 20v90H0z" fill="#7ed88a" />
          <path d="M0 306c120-34 220-20 320-8s220-22 320 2v170H0z" fill="#52c765" />
          {/* parcours : plateformes et drapeau d'étape */}
          <g stroke={LINE} strokeWidth="3" strokeLinejoin="round" className={styles.obby}>
            {OBBY.map(([x, y, w, color]) => (
              <g key={x}>
                {Array.from({length: w / 20}, (_, i) => <rect key={i} x={x + 5 + i * 20} y={y - 5} width="10" height="7" fill={color} />)}
                <rect x={x} y={y} width={w} height="16" rx="2" fill={color} />
              </g>
            ))}
            <path d="M330 136v-44h28l-7 9 7 9h-28" fill="#2fbf4c" />
          </g>
          <Tree x={56} y={318} s={0.95} />
          <Tree x={352} y={302} s={0.6} />
          <Tree x={596} y={312} s={0.9} />
          <path d="M0 338h640v52H0z" fill="#f0d49a" /><path d="M0 338h640v6H0z" fill="#fff" opacity=".35" />

          {/* arche, montant du fond */}
          <g stroke={LINE} strokeWidth="4" strokeLinejoin="round">
            <rect x="378" y="190" width="30" height="156" rx="5" fill="#565c78" />
            <rect x="372" y="334" width="42" height="14" rx="4" fill="#454a63" />
          </g>
          {ARRIVALS.map((look, i) => (
            <g key={i} className={clsx(styles.walker, !look && styles.bot)} style={{'--i': i} as CSSProperties}>
              <g transform="translate(0 374) scale(.5)" className={styles.walking}><Avatar look={look ?? BOT} bot={!look} /></g>
            </g>
          ))}
          <path d="M408 204 456 216v176l-48-46z" fill="url(#rx-field)" className={styles.field} />
          <g stroke={LINE} strokeWidth="4" strokeLinejoin="round">
            <rect x="452" y="206" width="38" height="190" rx="6" fill="#7b82a6" />
            <rect x="444" y="386" width="54" height="18" rx="5" fill="#5f668a" />
            <path d="M366 166h30l108 26v32h-30L366 194z" fill="#2747c9" />
            <path d="M366 166h30l108 26h-30z" fill="#5b7dff" />
            <rect x="386" y="96" width="94" height="78" rx="18" fill="#fff" />
          </g>
          <image href="/img/rp-mark.svg" x="406" y="108" width="54" height="54" />
          {ARRIVALS.map((look, i) => (
            <text key={i} x="432" y="290" textAnchor="middle" className={clsx(styles.pop, !look && styles.out)} style={{'--i': i} as CSSProperties}>{look ? '+1' : 'OOF'}</text>
          ))}

          <path d="M0 412c160-26 420-20 640 4v54H0z" fill="#45b558" />
          {/* point d'apparition */}
          <g stroke={LINE} strokeWidth="4" strokeLinejoin="round">
            <path d="M104 428h172l22 22H82z" fill="#d7dbe8" /><path d="M82 450h216v12H82z" fill="#a5abc0" />
          </g>
          <ellipse cx="190" cy="439" rx="62" ry="8" fill="#000" opacity=".22" />
          <g transform="translate(190 436) scale(1.18)">
            <g className={styles.hero}><Avatar look={PLAYER} /></g>
          </g>
        </svg>
        <div className={styles.badge}>
          <img src="/img/rp-mark.svg" alt="" />
          <span><b>{translate({id: 'communities.roblox.scene.badge', message: 'Badge obtenu !'})}</b>{translate({id: 'communities.roblox.scene.badgeName', message: 'Serveur bien gardé'})}</span>
        </div>
        <div className={styles.board}>
          <b>{players}</b>
          {['Lina', 'Noah', 'Maëlys'].map((name) => <span key={name}>{name}</span>)}
        </div>
      </div>
    </div>
  );
}
