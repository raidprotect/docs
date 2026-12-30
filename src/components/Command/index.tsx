import React, {useState, type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import CommandMention, {type CommandInfo} from '@site/src/components/CommandMention';
import BotIcon from '@site/src/components/BotIcon';
import styles from './styles.module.css';

interface Props {
  /** La commande telle qu'on la tape : `/raidmode [status] [duration]`. */
  name: string;
  /** Fiche de la commande, posée par `plugins/remark-commands`. */
  info?: string;
}

/** Commande avec son bouton copier et la permission demandée. */
export default function Command({name, info}: Props): ReactNode {
  const [copied, setCopied] = useState(false);
  const permission = info && (JSON.parse(info) as CommandInfo).permission;
  const label = translate({id: 'commands.copy.label', message: 'Copier la commande'});

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(name.replace(/\s*\[.*$/, ''));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      // Presse-papiers indisponible.
    }
  };

  return (
    <div className={styles.command}>
      <div className={styles.bar}>
        <span className={styles.name}>{info ? <CommandMention info={info} /> : <code>{name}</code>}</span>
        <button type="button" className={styles.copy} onClick={copy} aria-label={`${label} : ${name}`} title={label}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {copied ? <path d="M20 6 9 17l-5-5" /> : <><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></>}
          </svg>
        </button>
      </div>
      {permission && (
        <p className={styles.permission}>
          <BotIcon name="Key" />
          {translate({id: 'command.permission', message: 'Permission demandée :'})} <strong>{permission}</strong>
        </p>
      )}
    </div>
  );
}
