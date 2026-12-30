import React, {type ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';

const file = (name: string) => `/img/icons/${name}.${name.startsWith('bot/') ? 'png' : 'svg'}`;

function Icon({name}: {name: string}): ReactNode {
  return <img src={useBaseUrl(file(name))} alt="" width={28} height={28} loading="lazy" />;
}

function Group({color, title, icons}: {color: string; title: string; icons: string[]}): ReactNode {
  return (
    <li className={styles.group} style={{'--tone': color} as React.CSSProperties}>
      <span className={styles.icons} aria-hidden="true">
        {icons.map((name) => <Icon key={name} name={name} />)}
      </span>
      <span className={styles.title}>{title}</span>
    </li>
  );
}

/** Schéma : ce que la couleur d'une icône de sanction veut dire. */
export default function SanctionColors(): ReactNode {
  return (
    <ul className={styles.board}>
      <Group color="#cc3d3d" title={translate({id: 'sanctionColors.permanent', message: 'Permanente'})} icons={['SanctionsBAN', 'SanctionsJAIL']} />
      <Group color="#e68422" title={translate({id: 'sanctionColors.temporary', message: 'Temporaire'})} icons={['SanctionsBANTemp', 'SanctionsTIMEOUT']} />
      <Group color="#e5b422" title={translate({id: 'sanctionColors.oneOff', message: 'Ponctuelle'})} icons={['SanctionsWARN', 'SanctionsKICK', 'SanctionsSOFTBAN']} />
      <Group color="#36b34a" title={translate({id: 'sanctionColors.lifted', message: 'Sanction levée'})} icons={['SanctionsUNBAN', 'SanctionsUNTIMEOUT']} />
      <Group color="#8f45b5" title={translate({id: 'sanctionColors.mass', message: 'Action de masse'})} icons={['bot/iconSanctionsMASSBAN']} />
    </ul>
  );
}
