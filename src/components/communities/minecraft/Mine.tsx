import React, {useEffect, useRef, useState, type PointerEvent, type ReactNode} from 'react';
import clsx from 'clsx';
import {translate} from '@docusaurus/Translate';
import {H, icon, ITEMS, MineWorld, W, type Item, type Signal} from './world';
import styles from './styles.module.css';

const SCALE = 4;
type Toast = {id: number; icon: Item | 'dog' | 'boom' | 'chest'; text: string};

/** Un monde en blocs qui vit tout seul : on peut le miner, et caresser le chien de garde. */
export default function Mine({small}: {small?: boolean}): ReactNode {
  const canvas = useRef<HTMLCanvasElement>(null);
  const world = useRef<MineWorld>(null);
  const [bag, setBag] = useState<Partial<Record<Item, number>>>({});
  const [held, setHeld] = useState<Item>('d');
  const [toast, setToast] = useState<Toast | null>(null);
  const [splash, setSplash] = useState(0);
  const [view, setView] = useState({up: false, down: false});
  const seen = useRef(new Set<string>());

  const splashes = [
    translate({id: 'communities.minecraft.splash.1', message: 'Zéro creeper à l’entrée !'}),
    translate({id: 'communities.minecraft.splash.2', message: '100 % gratuit !'}),
    translate({id: 'communities.minecraft.splash.3', message: 'Ne creusez jamais sous vos pieds !'}),
    translate({id: 'communities.minecraft.splash.4', message: 'Marche aussi dans le Nether !'}),
  ];
  const goals: Record<string, string> = {
    d: translate({id: 'communities.minecraft.goal.dirt', message: 'Premier bloc'}),
    T: translate({id: 'communities.minecraft.goal.wood', message: 'Couper du bois'}),
    s: translate({id: 'communities.minecraft.goal.stone', message: 'L’âge de pierre'}),
    D: translate({id: 'communities.minecraft.goal.diamond', message: 'Des diamants !'}),
    dog: translate({id: 'communities.minecraft.goal.dog', message: 'Meilleurs amis'}),
    chest: translate({id: 'communities.minecraft.goal.chest', message: 'Le trésor du fond'}),
    boom: translate({id: 'communities.minecraft.goal.boom', message: 'Pas de raid aujourd’hui'}),
  };
  const texts = useRef(goals);
  texts.current = goals;

  useEffect(() => {
    const node = canvas.current;
    const ctx = node?.getContext('2d');
    if (!node || !ctx) return undefined;
    const reach = (key: Toast['icon']) => {
      if (small || seen.current.has(key) || !texts.current[key]) return;
      seen.current.add(key);
      setToast({id: Date.now(), icon: key, text: texts.current[key]});
    };
    let ready = false;
    const on = (s: Signal) => {
      if (!ready) return;
      if (s.type === 'loot') {
        setBag((b) => ({...b, [s.item]: Math.min(64, (b[s.item] ?? 0) + 1)}));
        setHeld(s.item);
        reach(s.item);
      } else if (s.type === 'view') setView({up: s.up, down: s.down});
      else if (s.type !== 'joined') reach(s.type);
    };
    const w = new MineWorld(on);
    world.current = w;
    ready = true;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let last = 0;
    let visible = false;
    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!calm || w.busy) w.step(dt);
      w.draw(ctx, SCALE);
      if (visible) raf = requestAnimationFrame(frame);
    };
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    watch.observe(node);
    return () => {
      visible = false;
      watch.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [small]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(timer);
  }, [toast]);

  const at = (e: PointerEvent<HTMLCanvasElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    return [((e.clientX - box.left) / box.width) * W, ((e.clientY - box.top) / box.height) * H];
  };
  const move = (e: PointerEvent<HTMLCanvasElement>) => {
    const [x, y] = at(e);
    const w = world.current;
    if (!w) return;
    w.hover = e.pointerType === 'mouse' ? {x, y} : null;
    if (w.press) w.press = {x, y};
  };

  const release = () => {
    if (world.current) world.current.press = null;
  };

  return (
    <div className={clsx(styles.mine, small && styles.small)} aria-hidden={small || undefined} data-search-ignore>
      <div className={styles.frame}>
        <canvas
          ref={canvas}
          width={W * SCALE}
          height={H * SCALE}
          role="img"
          aria-label={translate({id: 'communities.minecraft.scene.label', message: 'Une base en blocs : les joueurs entrent, les creepers explosent devant la porte'})}
          onPointerDown={(e) => {
            const [x, y] = at(e);
            const w = world.current;
            if (!w) return;
            w.hit(x, y);
            /* Bouton maintenu : on creuse le bloc suivant dès que le précédent a cédé. */
            w.press = {x, y};
          }}
          onPointerUp={release}
          onPointerCancel={release}
          onPointerMove={move}
          onPointerLeave={() => {
            release();
            if (world.current) world.current.hover = null;
          }}
        />
        {(view.up || view.down) && (
          <div className={styles.lift}>
            <button type="button" disabled={!view.up} aria-label={translate({id: 'communities.minecraft.scene.up', message: 'Remonter'})} onClick={() => world.current?.look(-6)} />
            <button type="button" disabled={!view.down} aria-label={translate({id: 'communities.minecraft.scene.down', message: 'Descendre'})} onClick={() => world.current?.look(6)} />
          </div>
        )}
        {toast && (
          <div key={toast.id} className={styles.toast} role="status">
            {toast.icon === 'dog' ? <i className={styles.heart} /> : toast.icon === 'boom' ? <img src="/img/rp-mark.svg" alt="" /> : <img src={icon(toast.icon === 'chest' ? 'D' : toast.icon)} alt="" />}
            <span>
              <b>{translate({id: 'communities.minecraft.goal', message: 'Progrès obtenu !'})}</b>
              {toast.text}
            </span>
          </div>
        )}
      </div>
      {!small && (
        <>
          <button type="button" className={styles.splash} onClick={() => setSplash((n) => (n + 1) % splashes.length)}>
            <span key={splash}>{splashes[splash]}</span>
          </button>
          <ol className={styles.hotbar} aria-hidden="true">
            {ITEMS.map((item) => (
              <li key={item} className={clsx(held === item && styles.held)}>
                <img src={icon(item)} alt="" className={clsx(!bag[item] && styles.none)} />
                {bag[item] ? <b key={bag[item]}>{bag[item]}</b> : null}
              </li>
            ))}
          </ol>
          <p className={styles.hint}>{translate({id: 'communities.minecraft.scene.hint', message: 'Creusez depuis la surface : la vue descend avec vous'})}</p>
        </>
      )}
    </div>
  );
}
