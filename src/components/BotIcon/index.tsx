import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

/* Icône du bot (static/img/icons/icon<Name>.svg), à la place d'un emoji dans un titre ou un texte. */
export default function BotIcon({name}: {name: string}) {
  return <img src={useBaseUrl(`/img/icons/icon${name}.svg`)} alt="" className={styles.botIcon} width={128} height={128} draggable={false} />;
}
