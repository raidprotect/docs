import React, {useEffect, useId, useRef, type CSSProperties, type ReactNode} from 'react';
import clsx from 'clsx';
import {POLAR, SPARKLE} from './paths';
import styles from './styles.module.css';

export type Tier = 'plus' | 'pro' | 'max' | 'business' | 'founder';

// Couleurs validées (planche « Badge d’abonnement · final »).
const COLORS: Record<Tier, string> = {
  plus: '#2FD98B',
  pro: '#3B82F6',
  max: '#D946EF',
  business: '#E8ECF4',
  founder: '#FFAA22',
};

type Spark = {x: number; y: number; r: number; small?: boolean};

// Étincelles de chaque badge, dans un carré de 128.
const SPARKS: Record<Exclude<Tier, 'business'>, Spark[]> = {
  plus: [{x: 64, y: 64, r: 51}],
  pro: [{x: 50, y: 78, r: 50}, {x: 105, y: 23, r: 23, small: true}],
  max: [{x: 47.5, y: 80.5, r: 47.5}, {x: 106.5, y: 21.5, r: 21.5, small: true}, {x: 113, y: 69, r: 15, small: true}],
  founder: [{x: 64, y: 64, r: 64}],
};

// Durée de l'animation la plus longue, retards compris.
const PLAY_MS = 2300;

const vars = (d: string) => ({'--d': d}) as CSSProperties;

// Bandes du reflet (une fine, une large, penchées de 30°), en unités du badge.
function Stripes({opacity}: {opacity: number}) {
  return (
    <g transform="skewX(-30)" fill="#fff" fillOpacity={opacity}>
      <rect x={-8} y={-140} width={7} height={280} />
      <rect x={6} y={-140} width={24} height={280} />
    </g>
  );
}

/**
 * Badge d'abonnement en SVG. Immobile ; au survol de l'élément parent marqué
 * `data-tier-hover` (ou du badge lui-même), il joue une fois son animation :
 * rebond souple, petites étincelles qui scintillent, reflet aller-retour.
 */
export default function TierBadge({tier, className, title}: {tier: Tier; className?: string; title?: string}): ReactNode {
  const ref = useRef<SVGSVGElement>(null);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return undefined;
    const zone = svg.closest('[data-tier-hover]') ?? svg;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const play = () => {
      if (timer) return;
      svg.classList.add(styles.play);
      timer = setTimeout(() => {
        svg.classList.remove(styles.play);
        timer = undefined;
      }, PLAY_MS);
    };
    zone.addEventListener('mouseenter', play);
    zone.addEventListener('focusin', play);
    return () => {
      zone.removeEventListener('mouseenter', play);
      zone.removeEventListener('focusin', play);
      if (timer) clearTimeout(timer);
    };
  }, []);

  const common = {
    ref,
    className: clsx(styles.badge, className),
    viewBox: '0 0 128 128',
    role: title ? 'img' : undefined,
    'aria-hidden': title ? undefined : true,
    'aria-label': title,
    focusable: false,
  } as const;

  if (tier === 'business') {
    return (
      <svg {...common}>
        <defs>
          <clipPath id={`${uid}c`}>
            <rect x={3} y={3} width={122} height={122} rx={30.5} />
          </clipPath>
        </defs>
        <rect x={1.5} y={1.5} width={125} height={125} rx={32} fill="#1B1E2E" stroke="#636773" strokeWidth={3} />
        <g clipPath={`url(#${uid}c)`}>
          <g transform="translate(64 64)">
            <g className={styles.shine} style={vars('0.1s')}>
              <Stripes opacity={0.09} />
            </g>
          </g>
        </g>
        <g transform="translate(64 64)">
          <path className={styles.wobble} style={vars('0.1s')} fill={COLORS.business} d={POLAR} />
        </g>
      </svg>
    );
  }

  let small = 0;
  return (
    <svg {...common}>
      <defs>
        <path id={`${uid}p`} d={SPARKLE} />
      </defs>
      {SPARKS[tier].map((s, i) => {
        const k = s.r / 50;
        const motion = s.small ? styles.twinkle : styles.wobble;
        const delay = s.small ? `${0.42 + 0.2 * small++}s` : '0.1s';
        return (
          <g key={i} transform={`translate(${s.x} ${s.y})`}>
            <clipPath id={`${uid}c${i}`}>
              <use href={`#${uid}p`} transform={`scale(${k})`} />
            </clipPath>
            <g className={motion} style={vars(delay)}>
              <use href={`#${uid}p`} transform={`scale(${k})`} fill={COLORS[tier]} />
              <g clipPath={`url(#${uid}c${i})`}>
                {/* reflet placé depuis le centre du badge : une seule bande balaie toutes les étincelles */}
                <g transform={`translate(${64 - s.x} 0)`}>
                  <g className={styles.shine} style={vars('0.15s')}>
                    <Stripes opacity={0.42} />
                  </g>
                </g>
              </g>
            </g>
          </g>
        );
      })}
    </svg>
  );
}
