import React, {Children, useEffect, useRef, useState, type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';

/** Section FAQ, posée par `plugins/remark-faq-schema` : le titre, un interrupteur « Tout déplier » et les questions. */
export default function FaqSection({children}: {children: ReactNode}): ReactNode {
  const [heading, ...items] = Children.toArray(children).filter((child) => child !== '\n');
  const list = useRef<HTMLDivElement>(null);
  const [allOpen, setAllOpen] = useState(false);

  const questions = () => Array.from(list.current?.querySelectorAll<HTMLDetailsElement>(':scope > details') ?? []);
  const toggleAll = () => {
    for (const question of questions()) question.open = !allOpen;
    setAllOpen(!allOpen);
  };

  // L'interrupteur suit aussi les questions ouvertes ou fermées une par une (`toggle` ne remonte pas, d'où la capture).
  useEffect(() => {
    const element = list.current;
    const sync = () => setAllOpen(questions().every((question) => question.open));
    element?.addEventListener('toggle', sync, true);
    return () => element?.removeEventListener('toggle', sync, true);
  }, []);

  return (
    <>
      <div className={styles.head}>
        {heading}
        <button type="button" role="switch" aria-checked={allOpen} className={styles.toggle} onClick={toggleAll}>
          {translate({id: 'faq.expandAll', message: 'Tout déplier'})}
          <span className={styles.track} aria-hidden="true" />
        </button>
      </div>
      <div ref={list}>{items}</div>
    </>
  );
}
