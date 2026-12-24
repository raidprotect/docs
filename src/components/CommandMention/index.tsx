import React, {useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode} from 'react';
import {createPortal} from 'react-dom';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';

export interface CommandInfo {
  name: string;
  args: string;
  to: string;
  category: string;
  description: string;
  permission?: string;
}

const MARGIN = 8;

function Card({info, id, anchor}: {info: CommandInfo; id: string; anchor: HTMLElement}): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<{left: number; top: number}>();

  useLayoutEffect(() => {
    const target = anchor.getClientRects()[0];
    const card = ref.current?.getBoundingClientRect();
    if (!target || !card) return;
    const above = target.top - card.height - MARGIN;
    const left = Math.min(target.left, document.documentElement.clientWidth - card.width - MARGIN);
    setPosition({left: Math.max(MARGIN, left), top: above >= 70 ? above : target.bottom + MARGIN});
  }, [anchor]);

  return createPortal(
    <div ref={ref} id={id} role="tooltip" className={styles.card} style={position ?? {visibility: 'hidden'}}>
      <p className={styles.head}>
        <strong>{info.name}</strong>
        <span>{info.category}</span>
      </p>
      <p>{info.description}</p>
      {info.permission && (
        <p className={styles.permission}>
          {translate({id: 'command.permission', message: 'Permission demandée :'})} <strong>{info.permission}</strong>
        </p>
      )}
      <p className={styles.action}>{translate({id: 'command.open', message: 'Cliquez pour voir le détail'})}</p>
    </div>,
    document.body,
  );
}

/** Commande citée dans un texte, posée par `plugins/remark-commands`. `inLink` : le lien autour existe déjà. */
export default function CommandMention({info: raw, inLink}: {info: string; inLink?: boolean}): ReactNode {
  const info = JSON.parse(raw) as CommandInfo;
  const id = useId();
  const timer = useRef<number>(undefined);
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);

  const show = (event: React.SyntheticEvent<HTMLElement>) => {
    const target = event.currentTarget;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAnchor(target), 150);
  };
  const hide = useCallback(() => {
    window.clearTimeout(timer.current);
    setAnchor(null);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (!anchor) return undefined;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && hide();
    window.addEventListener('scroll', hide, {passive: true, capture: true});
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', hide, {capture: true});
      window.removeEventListener('keydown', onKey);
    };
  }, [anchor, hide]);

  const props = {
    className: styles.mention,
    onPointerEnter: (event: React.PointerEvent<HTMLElement>) => event.pointerType === 'mouse' && show(event),
    onPointerLeave: hide,
    onFocus: show,
    onBlur: hide,
    onClick: hide,
    'aria-describedby': anchor ? id : undefined,
  };

  return (
    <>
      {inLink ? <span {...props}>{info.name}</span> : <Link to={info.to} {...props}>{info.name}</Link>}
      {info.args && <> <code>{info.args}</code></>}
      {anchor && <Card info={info} id={id} anchor={anchor} />}
    </>
  );
}
