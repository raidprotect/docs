import React, {useEffect, useRef, useState, type ReactNode} from 'react';
import clsx from 'clsx';
import Translate, {translate} from '@docusaurus/Translate';
import {draw} from './draw';
import {COLS, ROWS, SnakeSim} from './sim';
import {playSound, unlockSound, type Sound} from './sound';
import styles from './styles.module.css';

/* Easter egg de la page 404 : un Serpent où le bouclier avale le spam. */

const BEST_KEY = 'rp-404-snake';
const MUTE_KEY = 'rp-404-muted';
const SWIPE_PX = 18;
const KEYS: Record<string, number> = {ArrowUp: 0, w: 0, z: 0, ArrowRight: 1, d: 1, ArrowDown: 2, s: 2, ArrowLeft: 3, a: 3, q: 3};

/** Écran de départ : le serpent en chemin vers un spam. */
function idleSim(): SnakeSim {
  const sim = new SnakeSim();
  sim.body = [[10, 2], [9, 2], [8, 2], [7, 2], [6, 2], [5, 2], [5, 3], [5, 4], [4, 4], [3, 4]].map(([x, y]) => ({x, y}));
  sim.food = {x: 13, y: 2};
  return sim;
}

function read(key: string): number {
  try {
    return Number(localStorage.getItem(key)) || 0;
  } catch {
    return 0;
  }
}

function save(key: string, value: number): void {
  try {
    localStorage.setItem(key, String(value));
  } catch {
    // Stockage bloqué : la valeur ne dure que le temps de la visite.
  }
}

export default function SpamSnake({className}: {className?: string}): ReactNode {
  const canvas = useRef<HTMLCanvasElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const last = useRef<SnakeSim>(undefined);
  const [state, setState] = useState<'idle' | 'playing' | 'over'>('idle');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  const [muted, setMuted] = useState(false);
  const record = useRef(0);
  const silent = useRef(false);

  useEffect(() => {
    record.current = read(BEST_KEY);
    silent.current = read(MUTE_KEY) === 1;
    setBest(record.current);
    setMuted(silent.current);
  }, []);

  // Toile nette à toutes les tailles, redessinée quand la partie ne tourne pas.
  useEffect(() => {
    const node = canvas.current;
    if (!node) return undefined;
    const fit = () => {
      const ratio = window.devicePixelRatio || 1;
      node.width = Math.round(node.clientWidth * ratio);
      node.height = Math.round(node.clientHeight * ratio);
      const g = node.getContext('2d');
      if (g && state !== 'playing') draw(g, node.width / COLS, last.current ?? idleSim(), 0);
    };
    const observer = new ResizeObserver(fit);
    observer.observe(node);
    return () => observer.disconnect();
  }, [state]);

  useEffect(() => {
    const node = canvas.current;
    const g = node?.getContext('2d');
    if (state !== 'playing' || !node || !g) return undefined;

    const sim = new SnakeSim();
    last.current = sim;
    const sound = (name: Sound) => {
      if (!silent.current) playSound(name);
    };
    // Deux virages rapides dans le même pas restent tous les deux pris.
    const queue: number[] = [];
    const steer = (next: number) => {
      const reference = queue[queue.length - 1] ?? sim.direction;
      if (queue.length < 2 && next !== reference && (next + 2) % 4 !== reference) {
        queue.push(next);
        sound('turn');
      }
    };

    let previous = performance.now();
    let elapsed = 0;
    let deadAt = 0;
    let frame = 0;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (deadAt) {
        draw(g, node.width / COLS, sim, now, now - deadAt);
        if (now - deadAt > 600) setState('over');
        return;
      }
      elapsed += now - previous;
      previous = now;
      // Retour d'un onglet en arrière-plan : on ne rattrape pas le temps perdu.
      if (elapsed > sim.interval * 4) elapsed = sim.interval;
      while (elapsed >= sim.interval && !sim.dead) {
        elapsed -= sim.interval;
        const eaten = sim.score;
        sim.step(queue.shift());
        if (sim.score > eaten) sound('eat');
      }
      setScore(sim.score);
      if (sim.dead) {
        deadAt = now;
        const beaten = sim.score > record.current;
        sound(beaten ? 'record' : 'over');
        if (beaten) {
          record.current = sim.score;
          save(BEST_KEY, sim.score);
          setBest(sim.score);
        }
      }
      draw(g, node.width / COLS, sim, now);
    };
    frame = requestAnimationFrame(tick);

    const onKey = (event: KeyboardEvent) => {
      const typing = event.target instanceof HTMLElement && event.target.closest('input, textarea, [contenteditable]');
      if (typing || event.ctrlKey || event.metaKey || event.altKey) return;
      const next = KEYS[event.key.length === 1 ? event.key.toLowerCase() : event.key];
      if (next === undefined) return;
      event.preventDefault();
      steer(next);
    };
    let from: {x: number; y: number} | null = null;
    const onDown = (event: PointerEvent) => {
      from = {x: event.clientX, y: event.clientY};
      node.setPointerCapture(event.pointerId);
    };
    // Le virage part pendant le glissé, et le doigt peut en enchaîner plusieurs.
    const onMove = (event: PointerEvent) => {
      if (!from) return;
      const dx = event.clientX - from.x;
      const dy = event.clientY - from.y;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE_PX) return;
      from = {x: event.clientX, y: event.clientY};
      if (Math.abs(dx) > Math.abs(dy)) steer(dx > 0 ? 1 : 3);
      else steer(dy > 0 ? 2 : 0);
    };
    const onUp = () => {
      from = null;
    };
    document.addEventListener('keydown', onKey);
    node.addEventListener('pointerdown', onDown);
    node.addEventListener('pointermove', onMove);
    node.addEventListener('pointerup', onUp);
    node.addEventListener('pointercancel', onUp);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', onKey);
      node.removeEventListener('pointerdown', onDown);
      node.removeEventListener('pointermove', onMove);
      node.removeEventListener('pointerup', onUp);
      node.removeEventListener('pointercancel', onUp);
    };
  }, [state]);

  useEffect(() => {
    if (state === 'over') button.current?.focus({preventScroll: true});
  }, [state]);

  const start = () => {
    unlockSound();
    setScore(0);
    setState('playing');
  };

  const toggleSound = () => {
    silent.current = !muted;
    setMuted(!muted);
    save(MUTE_KEY, muted ? 0 : 1);
    unlockSound();
  };

  return (
    <section className={clsx(styles.game, className)} aria-label={translate({id: 'notFound.snake.label', message: 'Mini-jeu : le serpent anti-spam'})}>
      <div className={styles.board}>
        <canvas ref={canvas} className={clsx(styles.canvas, state === 'playing' && styles.playing)} style={{aspectRatio: `${COLS} / ${ROWS}`}} />
        {state !== 'playing' && (
          <div className={clsx(styles.overlay, state === 'over' && styles.over)}>
            <p className={styles.title}>
              {state === 'over' ? (
                <Translate id="notFound.snake.score" values={{score}}>{'Spams avalés : {score}'}</Translate>
              ) : (
                <Translate id="notFound.snake.title">Pas de page ici, mais il reste du spam à avaler.</Translate>
              )}
            </p>
            <button ref={button} type="button" className={styles.button} onClick={start}>
              {state === 'over' ? <Translate id="notFound.snake.again">Rejouer</Translate> : <Translate id="notFound.snake.play">Jouer</Translate>}
            </button>
          </div>
        )}
      </div>
      <div className={styles.footer}>
        <span className={styles.keys}>
          <Translate id="notFound.snake.keys">Flèches du clavier pour tourner</Translate>
        </span>
        <span className={styles.swipe}>
          <Translate id="notFound.snake.swipe">Glissez le doigt pour tourner</Translate>
        </span>
        <span className={styles.scores}>
          {state === 'playing' && <b>{score}</b>}
          {best > 0 && <Translate id="notFound.snake.best" values={{best}}>{'Record : {best}'}</Translate>}
          <button type="button" className={styles.sound} onClick={toggleSound} aria-pressed={!muted} aria-label={translate({id: 'notFound.snake.sound', message: 'Son du jeu'})}>
            <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" />
              <path d={muted ? 'm16 9.5 5 5m0-5-5 5' : 'M15.5 9a4.2 4.2 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11'} />
            </svg>
          </button>
        </span>
      </div>
    </section>
  );
}
