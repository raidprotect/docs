import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import CommandMention from '@site/src/components/CommandMention';
import mention from '@site/src/components/CommandMention/styles.module.css';
import styles from './styles.module.css';

interface Props {
  to: string[];
  /** Fiche de `/settings`, posée par `plugins/remark-commands`. */
  info?: string;
}

/** Chemin d'un réglage : `<SettingsPath to={['Arrivées', 'Auto RaidMode']} />`. Le « › » est du vrai texte, lu par Google. */
export default function SettingsPath({to, info}: Props): ReactNode {
  return (
    <span className={styles.path}>
      {info ? <CommandMention info={info} /> : <Link to="/docs/setup#settings" className={mention.mention}>/settings</Link>}
      {to.map((step, i) => (
        <span key={step} className={styles.step}>
          <span className={styles.separator}> › </span>
          {i === to.length - 1 ? <strong>{step}</strong> : step}
        </span>
      ))}
    </span>
  );
}
