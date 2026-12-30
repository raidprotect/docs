import React, {Children, useEffect, useRef, type ReactNode} from 'react';
import {useLocation} from '@docusaurus/router';
import styles from './styles.module.css';

/** Question dépliable, posée par `plugins/remark-faq-schema`. La réponse reste dans le HTML, donc lisible par Google. */
export default function FaqItem({open, children}: {open?: boolean; children: ReactNode}): ReactNode {
  const [question, ...answer] = Children.toArray(children).filter((child) => child !== '\n');
  const ref = useRef<HTMLDetailsElement>(null);
  const {hash} = useLocation();

  useEffect(() => {
    const id = decodeURIComponent(hash.slice(1));
    if (id && ref.current?.querySelector('summary [id]')?.id === id) ref.current.open = true;
  }, [hash]);

  return (
    <details ref={ref} open={open} className={styles.item}>
      <summary>{question}</summary>
      <div>
        <div>{answer}</div>
      </div>
    </details>
  );
}
