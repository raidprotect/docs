import React, {useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode} from 'react';
import clsx from 'clsx';
import {translate} from '@docusaurus/Translate';
import {breakout, H, invaders, runner, SCALE, W, type Input} from './games';
import styles from './styles.module.css';

const GAMES = [breakout, invaders, runner];
/* Après les flèches, la souris ne reprend la main qu'au-delà de ce déplacement (en px). */
const TAKEOVER = 12;
const idle = (): Input => ({left: false, right: false, action: false, x: null});
const KEYS: Record<string, 'left' | 'right' | 'action'> = {
  ArrowLeft: 'left', KeyA: 'left',
  ArrowRight: 'right', KeyD: 'right',
  Space: 'action', ArrowUp: 'action', KeyW: 'action',
};
const ICONS = [
  <path key="b" d="M1 2h6v3H1zM9 2h6v3H9zM1 6h6v3H1zM11 9h2v2h-2zM5 13h8v2H5z" />,
  <path key="i" d="M4 1h2v2H4zM10 1h2v2h-2zM3 3h10v2h2v5h-2V8H3v2H1V5h2zM4 10h2v3H4zM10 10h2v3h-2zM5 5v2h2V5zM9 5v2h2V5z" fillRule="evenodd" />,
  <path key="r" d="M7 1h4v4H7zM5 6h6v2h2v2h-3v2h2v3h-2v-2H7v2H3v-2h2V9H3V7h2z" />,
];

const PADS = ['#ffab22', '#5fd38a', '#ffffff', '#ff5c60'];
type Mode = 'demo' | 'choose' | 'play' | 'over';

/** Borne d'arcade : elle joue toute seule. Le bouton rouge propose les jeux, puis donne la main. En petit, c'est un décor. */
export default function Arcade({small}: {small?: boolean}): ReactNode {
  const canvas = useRef<HTMLCanvasElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const input = useRef(idle());
  /* Où était la souris quand une flèche a pris la main ; `null` si la souris commande. */
  const parked = useRef<{x: number; y: number} | 'here' | null>(null);
  const [index, setIndex] = useState(small ? 1 : 0);
  const [mode, setMode] = useState<Mode>('demo');
  const [hud, setHud] = useState({score: 0, lives: 3});
  const [best, setBest] = useState<number[]>([0, 0, 0]);
  const rings = useRef<{x: number; y: number; age: number; color: string}[]>([]);
  const [pad, setPad] = useState<number | null>(null);
  const [held, setHeld] = useState<Partial<Input>>({});
  const names = [
    translate({id: 'communities.arcade.game.breakout', message: 'Casse-briques'}),
    translate({id: 'communities.arcade.game.invaders', message: 'Invasion'}),
    translate({id: 'communities.arcade.game.runner', message: 'Course'}),
  ];
  const help = [
    translate({id: 'communities.arcade.help.breakout', message: 'Flèches, souris ou doigt pour bouger'}),
    translate({id: 'communities.arcade.help.invaders', message: 'Flèches pour bouger, espace pour tirer'}),
    translate({id: 'communities.arcade.help.runner', message: 'Espace, clic ou doigt pour sauter'}),
  ];

  const press = useCallback((key: 'left' | 'right' | 'action', down: boolean) => {
    if (mode !== 'play' || input.current[key] === down) return;
    input.current[key] = down;
    if (down && key !== 'action') {
      input.current.x = null;
      parked.current = 'here';
    }
    setHeld((h) => ({...h, [key]: down}));
  }, [mode]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('rp-arcade') ?? 'null');
      if (Array.isArray(saved) && saved.length === 3) setBest(saved.map(Number));
    } catch {}
  }, []);

  const playing = mode === 'play';
  const over = mode === 'over';

  /* Le score reste un moment, puis la borne se remet à jouer seule, en changeant de jeu. */
  useEffect(() => {
    if (small || mode === 'play' || mode === 'choose') return;
    const timer = setTimeout(() => (mode === 'over' ? setMode('demo') : setIndex((i) => (i + 1) % GAMES.length)), mode === 'over' ? 9000 : 14000);
    return () => clearTimeout(timer);
  }, [mode, index, small]);

  /* La boucle de jeu, arrêtée hors de l'écran. */
  useEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx || over) return;
    const current = GAMES[index](!playing);
    const STEP = 1000 / current.rate;
    ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
    input.current = idle();
    parked.current = null;
    setHeld({});
    setHud({score: 0, lives: 3});
    let [raf, last, shown, steps] = [0, 0, '3-0', 0];

    const step = () => {
      rectBackground(ctx);
      current.step(ctx, input.current);
      drawRings(ctx, rings.current);
      rings.current = rings.current.filter((ring) => ring.age < 26);
    };
    for (let i = 0; i < (playing ? 1 : current.rate * 1.7); i++) step();
    if (!playing && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last > 100) last = now - STEP;
      for (; now - last >= STEP - 0.5; last += STEP) {
        step();
        if (!playing && steps++ % (current.rate / 7.5) === 0) {
          const {dx, action} = current.demo;
          setHeld((h) => {
            const next = {left: dx < -0.5, right: dx > 0.5, action};
            return h.left === next.left && h.right === next.right && h.action === action ? h : next;
          });
        }
        if (playing && current.lives <= 0) {
          cancelAnimationFrame(raf);
          setHud({score: current.score, lives: 0});
          setBest((b) => {
            const next = b.map((n, i) => (i === index ? Math.max(n, current.score) : n));
            try {
              localStorage.setItem('rp-arcade', JSON.stringify(next));
            } catch {}
            return next;
          });
          setHeld({});
          setMode('over');
          return;
        }
      }
      if (playing && shown !== (shown = `${current.lives}-${current.score}`)) setHud({score: current.score, lives: current.lives});
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) raf = requestAnimationFrame(loop);
    }, {threshold: 0.2});
    observer.observe(ctx.canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [index, playing, over]);

  const start = (i: number) => {
    setIndex(i);
    setMode('play');
  };

  /* Clavier : seulement pendant le choix et la partie, pour ne pas gêner la page. */
  useEffect(() => {
    if (mode === 'choose') screen.current?.querySelectorAll('button')[index]?.focus({preventScroll: true});
  }, [mode, index]);

  useEffect(() => {
    if (mode !== 'play' && mode !== 'choose') return;
    if (mode === 'play') screen.current?.focus({preventScroll: true});
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Escape' && e.type === 'keydown') return setMode('demo');
      const key = KEYS[e.code];
      if (!key || e.ctrlKey || e.metaKey || e.altKey) return;
      if (mode === 'choose') {
        if (key === 'action' || e.type === 'keyup') return;
        e.preventDefault();
        setIndex((n) => (n + (key === 'right' ? 1 : GAMES.length - 1)) % GAMES.length);
        return;
      }
      e.preventDefault();
      press(key, e.type === 'keydown');
    };
    const release = () => {
      input.current = idle();
      setHeld({});
    };
    const outside = (e: Event) => !screen.current?.closest(`.${styles.cabinet}`)?.contains(e.target as Node) && setMode('demo');
    window.addEventListener('keydown', onKey);
    window.addEventListener('keyup', onKey);
    window.addEventListener('blur', release);
    document.addEventListener('pointerdown', outside);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('keyup', onKey);
      window.removeEventListener('blur', release);
      document.removeEventListener('pointerdown', outside);
    };
  }, [mode, press]);

  const point = (e: PointerEvent) => {
    if (mode !== 'play' || !canvas.current) return;
    if (parked.current && !e.buttons) {
      if (parked.current === 'here') parked.current = {x: e.clientX, y: e.clientY};
      if (Math.hypot(e.clientX - parked.current.x, e.clientY - parked.current.y) < TAKEOVER || input.current.left || input.current.right) return;
    }
    parked.current = null;
    const box = canvas.current.getBoundingClientRect();
    const down = e.buttons > 0;
    /* À la souris, la raquette suit sans cliquer ; ailleurs il faut appuyer. */
    if (!down && index !== 0) input.current.x = null;
    else input.current.x = ((e.clientX - box.left) / box.width) * W;
  };
  const tilt = (e: PointerEvent<HTMLElement>) => {
    if (!e.buttons) return;
    const box = e.currentTarget.getBoundingClientRect();
    const right = e.clientX > box.left + box.width / 2;
    if (mode === 'choose' && e.type === 'pointerdown') setIndex((n) => (n + (right ? 1 : GAMES.length - 1)) % GAMES.length);
    press('left', !right);
    press('right', right);
  };
  const center = () => {
    press('left', false);
    press('right', false);
  };
  const lift = () => (input.current.x = null);
  /* Un bouton du pupitre : il agit dans la partie, valide le jeu choisi, et fait une onde de sa couleur à l'écran. */
  const push = (i: number) => {
    setPad(i);
    rings.current.push({x: 30 + Math.random() * (W - 60), y: 30 + Math.random() * (H - 60), age: 0, color: PADS[i]});
    if (mode === 'choose') start(index);
    else press('action', true);
  };
  const letGo = () => {
    setPad(null);
    press('action', false);
  };

  return (
    <div className={clsx(styles.cabinet, small && styles.small, playing && styles.playing)} inert={small} aria-hidden={small || undefined} data-search-ignore>
      <div className={styles.marquee}><img src="/img/icons/extend_logo.svg" alt="RaidProtect" width="290" height="37" /></div>
      <div className={styles.body}>
        <div className={styles.bezel}>
          <div
            ref={screen}
            className={styles.screen}
            tabIndex={-1}
            role="group"
            aria-label={translate({id: 'communities.arcade.label', message: 'Borne d’arcade'})}
            onPointerDown={point}
            onPointerMove={point}
            onPointerUp={lift}
            onPointerLeave={lift}
            onPointerCancel={lift}>
            <canvas ref={canvas} width={W * SCALE} height={H * SCALE} aria-hidden="true" />
            {playing && (
              <div className={styles.hud}>
                <b>{hud.score}</b>
                <span aria-hidden="true">{'♥'.repeat(Math.max(0, hud.lives))}</span>
              </div>
            )}
            {mode === 'choose' && (
              <div className={styles.menu}>
                <b>{translate({id: 'communities.arcade.choose', message: 'Choisissez un jeu'})}</b>
                <div>
                  {names.map((name, i) => (
                    <button key={name} type="button" className={clsx(i === index && styles.on)} onPointerEnter={(e) => e.pointerType === 'mouse' && setIndex(i)} onFocus={() => setIndex(i)} onClick={() => start(i)}>
                      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">{ICONS[i]}</svg>
                      {name}
                    </button>
                  ))}
                </div>
                <p>{help[index]}</p>
              </div>
            )}
            {over && (
              <div className={styles.menu}>
                <p role="status">
                  <b>{translate({id: 'communities.arcade.score', message: '{score} points'}, {score: hud.score})}</b>
                  {hud.score > 0 && hud.score >= best[index]
                    ? translate({id: 'communities.arcade.record', message: 'Nouveau record !'})
                    : translate({id: 'communities.arcade.best', message: 'Record : {score}'}, {score: best[index]})}
                </p>
                <button type="button" className={styles.other} onClick={() => setMode('choose')}>{translate({id: 'communities.arcade.other', message: 'Changer de jeu'})}</button>
              </div>
            )}
          </div>
        </div>
        <div className={styles.controls}>
          <span className={styles.lever} aria-hidden="true" onPointerDown={tilt} onPointerMove={tilt} onPointerUp={center} onPointerLeave={center} onPointerCancel={center}>
            <span className={clsx(styles.stick, held.left && styles.toLeft, held.right && styles.toRight)} />
          </span>
          <button type="button" className={styles.play} disabled={playing} onClick={() => (mode === 'demo' ? setMode('choose') : start(index))}>
            <span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 0h2v1h2v1h2v1h2v2h1v2h-1v2H8v1H6v1H4v1H2z" fill="currentColor" /></svg></span>
            {over
              ? translate({id: 'communities.arcade.again', message: 'Rejouer'})
              : translate({id: 'communities.arcade.play', message: 'Jouer'})}
          </button>
          <span aria-hidden="true" className={clsx(styles.pads, held.action && pad === null && styles.pushed)}>
            {PADS.map((color, i) => (
              <i
                key={color}
                className={clsx(pad === i && styles.down)}
                onPointerDown={() => push(i)}
                onPointerUp={letGo}
                onPointerLeave={() => pad === i && letGo()}
                onPointerCancel={letGo}
              />
            ))}
          </span>
        </div>
        {!small && <div className={styles.front} aria-hidden="true"><span><i /></span><span><i /></span></div>}
      </div>
    </div>
  );
}

function drawRings(ctx: CanvasRenderingContext2D, list: {x: number; y: number; age: number; color: string}[]) {
  for (const ring of list) {
    ring.age++;
    ctx.fillStyle = ring.color;
    for (let i = 0; i < 16; i++) ctx.fillRect(Math.round(ring.x + Math.cos(i * 0.393) * ring.age * 1.3), Math.round(ring.y + Math.sin(i * 0.393) * ring.age * 1.3), 2, 2);
  }
}

function rectBackground(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#0b0d2b';
  ctx.fillRect(0, 0, W, H);
}
