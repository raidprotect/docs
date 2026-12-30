import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

export const defaultAvatar = (n: number) => `https://cdn.discordapp.com/embed/avatars/${n}.png`;

export function AppBadge(): ReactNode {
  return (
    <span className={styles.app}>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M7.4,11.17,4,8.62,5,7.26l2,1.53L10.64,4l1.36,1Z" fill="currentColor" />
      </svg>
      APP
    </span>
  );
}

type MessageProps = {
  name: string;
  avatar: string;
  time?: string;
  app?: boolean;
  /** Masqué en gardant sa place : la page ne bouge jamais. */
  hidden?: boolean;
  removed?: boolean;
  pinged?: boolean;
  children: ReactNode;
};

export function Message({name, avatar, time, app, hidden, removed, pinged, children}: MessageProps): ReactNode {
  return (
    <div className={clsx(styles.message, styles.reveal, hidden && styles.hidden, removed && styles.removed, pinged && styles.pinged)}>
      <img className={styles.avatar} src={avatar} alt="" width={40} height={40} loading="lazy" />
      <div className={styles.messageBody}>
        <div className={styles.messageHead}>
          <span className={styles.name}>{name}</span>
          {app && <AppBadge />}
          {time && <span className={styles.time}>{time}</span>}
        </div>
        <div className={styles.text}>{children}</div>
      </div>
    </div>
  );
}

export function Mark({ok}: {ok: boolean}): ReactNode {
  return (
    <svg className={clsx(styles.mark, ok ? styles.good : styles.danger)} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" role="img" aria-label={ok ? '✓' : '✗'}>
      <path d={ok ? 'M3.5 9.5l3.5 3.5 7.5-8' : 'M4.5 4.5l9 9m0-9l-9 9'} />
    </svg>
  );
}

export function Toggle({on}: {on: boolean}): ReactNode {
  return <span className={clsx(styles.toggle, on && styles.toggleOn)} aria-hidden="true" />;
}

/** Plusieurs états superposés dans la même case : tous dans le HTML, un seul visible. */
export function Stack({active, children}: {active: number; children: ReactNode[]}): ReactNode {
  return (
    <div className={styles.stack}>
      {children.map((child, i) => (
        <div key={i} className={clsx(styles.stackItem, i !== active && styles.stackHidden)}>
          {child}
        </div>
      ))}
    </div>
  );
}
