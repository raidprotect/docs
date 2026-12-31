import React, {useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode} from 'react';
import clsx from 'clsx';
import {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';

type Look = {skin: string; shirt: string; pants: string; hair?: string; extra?: 'cap'};
const PLAYER: Look = {skin: '#ffcf9e', shirt: '#d35f5f', pants: '#2c3150', hair: '#5a3321'};
const BOT: Look = {skin: '#a3a7b8', shirt: '#5a5f73', pants: '#3a3e4e'};
const HACKED: Look = {skin: '#ffcf9e', shirt: '#6b2fb3', pants: '#1b1030', hair: '#17121f'};
const PLAYERS: Look[] = [
  {skin: '#8d5a3b', shirt: '#ffb01f', pants: '#2c3150', hair: '#201712'},
  {skin: '#ffd9b3', shirt: '#ff6fb5', pants: '#4a5cff', hair: '#f2c14b'},
  {skin: '#c98a5e', shirt: '#2fbf4c', pants: '#22252f', hair: '#3a2015', extra: 'cap'},
];
const LINE = '#0d1330';
/* Un robot se disloque en touchant la machine : chaque morceau part de son côté. */
const Part = ({x, y, r, children}: {x: number; y: number; r: number; children: ReactNode}) => (
  <g className={styles.part} style={{'--x': `${x}px`, '--y': `${y}px`, '--r': `${r}deg`} as CSSProperties}>{children}</g>
);

/* Personnage de face, pieds en (0, 0), environ 200 de haut. */
function Avatar({look: {skin, shirt, pants, hair, extra}, bot, angry}: {look: Look; bot?: boolean; angry?: boolean}) {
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
            <g fill={angry ? '#ff3b4e' : LINE}><ellipse cx="-10" cy="-161" rx="4" ry="6" /><ellipse cx="10" cy="-161" rx="4" ry="6" /></g>
            <path d={angry ? 'M-11-143q11-10 22 0' : 'M-11-149q11 10 22 0'} fill="none" stroke={LINE} strokeWidth="4" strokeLinecap="round" />
          </g>
        )}
        {hair && <path d="M-31-160c-6-26 8-42 32-42 26 0 36 18 30 42-6-6-8-12-9-17-12 5-30 5-42 0-3 7-5 12-11 17z" fill={hair} />}
        {extra === 'cap' && <path d="M-32-180c0-20 14-28 32-28s32 8 32 28zM-32-180h78c0-8-6-12-14-12" fill="#ff3b4e" />}
        </Part>
      </g>
    </g>
  );
}

/* Tapis roulant : longueur utile, hauteur des pieds, vitesse en unités par seconde. */
const [START, END, FEET, SPEED] = [86, 566, 336, 90];
type Kind = 'player' | 'bot' | 'hacked' | 'scam';
const ORDER: Kind[] = ['player', 'bot', 'player', 'hacked', 'player', 'player', 'scam'];
/* Chaque machine arrête une menace. */
const GATES: {stops: Kind; x: number; price: number; tone: string; icon: string}[] = [
  {stops: 'bot', x: 210, price: 5, tone: '#2f8f86', icon: 'iconCaptchaWhite'},
  {stops: 'hacked', x: 330, price: 10, tone: '#a561a3', icon: 'iconHoneyPotWhite'},
  {stops: 'scam', x: 450, price: 15, tone: '#335fff', icon: 'iconScamLens'},
];
const ALL = GATES.length;
const MAX_BOOST = 3;
const GAIN = 3;

type Item = {id: number; kind: Kind; look: number; x: number; fall: number; out: number};
type Pop = {id: number; x: number; y: number; text: string; bad?: boolean};
const place = ({x, fall}: Item) => `translate(${x.toFixed(1)} ${(FEET - 105 * fall * fall).toFixed(1)})`;
const firstItems = (): Item[] => [446, 311, 176].map((x, i) => ({id: i, kind: 'player', look: i, x, fall: 0, out: 0}));

const Coin = () => (
  <g stroke={LINE} strokeWidth="3"><circle r="17" fill="#ffc531" /><circle r="10" fill="#ffdf73" stroke="#e59a12" /></g>
);

/* Fausse promo : l'image d'arnaque que ScamLens reconnaît. */
const Scam = () => (
  <g className={styles.scam} stroke={LINE} strokeWidth="3" strokeLinejoin="round">
    <rect x="-34" y="-66" width="68" height="62" rx="4" fill="#fff" /><rect x="-27" y="-59" width="54" height="34" fill="#ff3b4e" />
    <g transform="translate(0 -42) scale(.75)"><Coin /></g>
    <path d="M-25-16h50" stroke="#a3a7b8" strokeWidth="6" />
  </g>
);

function useTycoon(small: boolean) {
  const [owned, setOwned] = useState(small ? ALL : 0);
  const [boost, setBoost] = useState(0);
  const [cash, setCash] = useState(0);
  const [players, setPlayers] = useState(12);
  const [items, setItems] = useState(firstItems);
  const [called, setCalled] = useState(false);
  const [pops, setPops] = useState<Pop[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const nodes = useRef(new Map<number, SVGGElement>());
  const game = useRef({items, next: 10, turn: 0, wait: 0, cash: 0, owned, boost: 0, calls: 0});

  const buy = useCallback(() => {
    const g = game.current;
    const price = g.owned < ALL ? GATES[g.owned].price : 40 * 2 ** g.boost;
    if (g.cash < price || g.boost >= MAX_BOOST) return;
    g.cash -= price;
    if (g.owned < ALL) setOwned(++g.owned);
    else setBoost(++g.boost);
    setCash(g.cash);
  }, []);

  const drop = useCallback(() => {
    const g = game.current;
    if (g.items.some((item) => item.x < START + 58)) return;
    const kind = g.calls ? 'player' : ORDER[g.turn++ % ORDER.length];
    g.calls = Math.max(0, g.calls - 1);
    g.items = [...g.items, {id: g.next++, kind, look: g.next % PLAYERS.length, x: START, fall: 1, out: 0}];
    g.wait = 0;
    setItems(g.items);
  }, []);

  /* Les clics rapides attendent leur tour sous le distributeur. */
  const call = useCallback(() => {
    const g = game.current;
    g.calls = Math.min(5, g.calls + 1);
    setCalled(true);
    drop();
  }, [drop]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOwned(ALL);
      return;
    }
    let raf = 0;
    let last = 0;
    const pop = (x: number, y: number, text: string, bad?: boolean) => {
      const id = game.current.next++;
      setPops((list) => [...list.slice(-4), {id, x, y, text, bad}]);
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const g = game.current;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const speed = SPEED * (1 + g.boost * 0.35);
      const gone = new Set<Item>();
      let changed = false;
      for (const item of g.items) {
        if (item.out) {
          item.out += dt;
          if (item.out > 0.9) gone.add(item);
          continue;
        }
        if (item.fall) item.fall = Math.max(0, item.fall - dt * 2.6);
        else {
          const before = item.x;
          item.x += speed * dt;
          const gate = GATES.findIndex(({stops, x}) => stops === item.kind && before < x && item.x >= x);
          if (gate >= 0 && gate < g.owned) {
            item.out = dt;
            changed = true;
            pop(item.x, 236, 'OOF', true);
          } else if (item.x >= END) {
            gone.add(item);
            const good = item.kind === 'player';
            const gain = good ? GAIN * 2 ** g.boost : -Math.min(1, g.cash);
            g.cash += gain;
            setCash(g.cash);
            setPlayers((n) => Math.max(1, n + (good ? 1 : -1)));
            pop(575, 190, good ? `+${gain}` : '-1', !good);
          }
        }
        nodes.current.get(item.id)?.setAttribute('transform', place(item));
      }
      if (gone.size || changed) {
        g.items = g.items.filter((item) => !gone.has(item));
        setItems([...g.items]);
      }
      g.wait += dt * (speed / SPEED);
      if (g.calls || g.wait > 1.45) drop();
    };
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (!entry.isIntersecting) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    });
    seen.observe(root.current!);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [drop]);

  return {root, nodes, owned, boost, cash, players, items, pops, called, buy, call};
}

/** Tycoon : les joueurs arrivent sur le tapis et paient les machines qui arrêtent les menaces. */
export default function Experience({small = false}: {small?: boolean}): ReactNode {
  const {root, nodes, owned, boost, cash, players, items, pops, called, buy, call} = useTycoon(small);
  const names = [
    translate({id: 'communities.world.feature.captcha', message: 'Captcha'}),
    translate({id: 'communities.world.feature.honeypot', message: 'HoneyPot'}),
    translate({id: 'communities.world.feature.scamlens', message: 'ScamLens'}),
  ];
  const pads = [
    ...GATES.map(({x, price, tone}, i) => ({x, price, tone, name: names[i], step: i})),
    {x: 572, price: 40 * 2 ** boost, tone: '#a86400', name: '×2', step: ALL},
  ].filter(({step}) => (step === ALL ? owned === ALL && boost < MAX_BOOST : step >= owned));
  const hero = small || !owned ? 84 : GATES[owned - 1].x;

  return (
    <div ref={root} className={clsx(styles.game, small && styles.small)} aria-hidden={small || undefined} data-search-ignore>
      <div className={styles.view}>
        <svg viewBox="0 50 640 420" aria-hidden="true">
          <defs>
            <linearGradient id="rx-sky" x2="0" y2="1"><stop stopColor="#5cc0e6" /><stop offset="1" stopColor="#c9ebf6" /></linearGradient>
            <pattern id="rx-studs" width="40" height="22" patternUnits="userSpaceOnUse"><path d="M10 6h20l3 9H7z" fill="#fff" opacity=".16" /><path d="M7 15h26v3H7z" fill="#000" opacity=".22" /></pattern>
            <clipPath id="rx-belt"><path d="M30 320h540v26H30z" /></clipPath>
          </defs>
          <rect width="640" height="470" fill="url(#rx-sky)" />
          <image href="/img/communities/roblox/clouds.svg" x="-60" y="176" width="760" />
          <image href="/img/communities/roblox/wall.svg" x="-90" y="252" width="400" height="55" />
          <image href="/img/communities/roblox/wall.svg" x="310" y="252" width="400" height="55" />
          <path d="M0 306h640v164H0z" fill="#3f86f5" /><path d="M0 306h640v164H0z" fill="url(#rx-studs)" />

          {/* tapis roulant */}
          <path d="M24 378h560v10H24z" opacity=".2" />
          <g stroke={LINE} strokeWidth="4" strokeLinejoin="round">
            <path d="M70 366h16v18H70zM260 366h16v18h-16zM384 366h16v18h-16z" fill="#363e60" />
            <path d="M28 318h544v28H28z" fill="#4b5478" /><path d="M28 346h544v22H28z" fill="#ffb01f" />
          </g>
          <g clipPath="url(#rx-belt)"><path d={Array.from({length: 15}, (_, i) => `M${i * 40 - 10} 322l12 10-12 10`).join('')} className={styles.belt} style={{'--turn': `${40 / (SPEED * (1 + boost * 0.35))}s`} as CSSProperties} fill="none" stroke="#8b95c4" strokeWidth="5" /></g>
          <path d="M34 360h532" stroke="#c77d0a" strokeWidth="6" />

          {GATES.map(({x, tone}, i) => (
            <g key={x} className={clsx(styles.gate, i >= owned && styles.ghost)} stroke={LINE} strokeWidth="4" strokeLinejoin="round">
              <path d={`M${x - 22} 212h14v110h-14z`} fill={`color-mix(in srgb, ${tone} 55%, #0d1330)`} />
            </g>
          ))}
          {items.map((item) => (
            <g
              key={item.id}
              ref={(node) => { if (node) nodes.current.set(item.id, node); else nodes.current.delete(item.id); }}
              transform={place(item)}
              className={clsx(item.out > 0 && styles.thrown)}
            >
              <g transform="scale(.5)">
                {item.kind === 'scam' ? <g transform="scale(1.5)"><Scam /></g> : (
                  <Avatar look={item.kind === 'bot' ? BOT : item.kind === 'hacked' ? HACKED : PLAYERS[item.look]} bot={item.kind === 'bot'} angry={item.kind === 'hacked'} />
                )}
              </g>
            </g>
          ))}
          {GATES.map(({x, tone, icon}, i) => (
            <g key={x} className={clsx(styles.gate, i >= owned && styles.ghost)} stroke={LINE} strokeWidth="4" strokeLinejoin="round">
              {i < owned && <path d={`M${x - 8} 216 ${x + 8} 226v146l-16-50z`} fill={tone} stroke="none" className={styles.field} />}
              <path d={`M${x + 6} 222h18v154h-18z`} fill={tone} />
              <path d={`M${x - 30} 194h46l18 32h-46z`} fill={`color-mix(in srgb, ${tone} 60%, #fff)`} />
              <rect x={x - 27} y="138" width="54" height="54" rx="4" fill={tone} />
              <image href={`/img/icons/${icon}.svg`} x={x - 18} y="147" width="36" height="36" className={styles.white} />
            </g>
          ))}

          {/* distributeur, d'où tombent les joueurs */}
          <g stroke={LINE} strokeWidth="4" strokeLinejoin="round">
            <path d="M30 228h14v150H30z" fill="#4b5478" />
            <path d="M34 120h104v92H34z" fill="#7682b5" /><path d="M34 120l12-14h104l-12 14z" fill="#aab4e0" /><path d="M138 120l12-14v92l-12 14z" fill="#4b5478" />
            <path d="M44 212h84l-10 24H54z" fill="#363e60" />
          </g>
          {small && <image href="/img/rp-mark.svg" x="64" y="144" width="44" height="44" className={styles.white} />}

          {/* votre Discord, au bout du tapis */}
          <g stroke={LINE} strokeWidth="4" strokeLinejoin="round">
            <path d="M526 226h98v152h-98z" fill="#5865f2" /><path d="M516 204h114v22H516z" fill="#8b95ff" />
            <path d="M553 306h44v72h-44z" fill="#2a2f7a" />
            <path d="M540 202v-62h56v34h-56" fill="#fff" />
            <path d="M540 244h26v26h-26zM584 244h26v26h-26z" fill="#ffdf73" />
          </g>
          <image href="/img/rp-mark.svg" x="555" y="144" width="26" height="26" />

          {pops.map(({id, x, y, text, bad}) => (
            <g key={id} transform={`translate(${x} ${y})`}><text textAnchor="middle" className={clsx(styles.pop, bad && styles.bad)}>{text}</text></g>
          ))}

          <g className={styles.hero} style={{transform: `translate(${hero}px, 456px) scale(.62)`}}>
            <ellipse rx="54" ry="8" opacity=".25" /><Avatar look={PLAYER} />
          </g>
        </svg>
        {!small && (
          <>
            <button type="button" className={clsx(styles.dropper, !called && styles.point)} onClick={call}>+1</button>
            {pads.map(({x, price, tone, name, step}) => (
              <button
                key={step}
                type="button"
                className={clsx(styles.pad, step === owned && styles.next, step === owned && cash >= price && styles.point)}
                style={{left: `${x / 6.4}%`, '--tone': tone} as CSSProperties}
                aria-disabled={step !== owned || cash < price}
                aria-label={`${name}, ${price}`}
                onClick={() => step === owned && buy()}
              >
                <b>{name}</b><span>{price}</span>
              </button>
            ))}
            <div className={styles.hud}>
              <span className={styles.cash}>{cash}</span>
              <span>{translate({id: 'communities.roblox.scene.players', message: 'Joueurs'})} <b>{players}</b></span>
            </div>
            {owned === ALL && (
              <div className={styles.badge} aria-hidden="true">
                <img src="/img/rp-mark.svg" alt="" />
                <span><b>{translate({id: 'communities.roblox.scene.badge', message: 'Badge obtenu !'})}</b>{translate({id: 'communities.roblox.scene.badgeName', message: 'Serveur bien gardé'})}</span>
              </div>
            )}
          </>
        )}
      </div>
      {!small && <p className={styles.hint}>{translate({id: 'communities.roblox.scene.hint', message: 'Cliquez sur le bouton rouge pour faire venir des joueurs, puis achetez les machines'})}</p>}
    </div>
  );
}
