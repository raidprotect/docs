import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import BotIcon from '@site/src/components/BotIcon';
import TierBadge from '@site/src/components/TierBadge';
import styles from './styles.module.css';

interface Props {
  /** Page de la fonctionnalité, sans préfixe de langue : `/docs/features/slowmode`. */
  to: string;
  /** À omettre quand le titre de la section dit déjà la même chose. */
  title?: string;
  icon: string;
  premium?: boolean;
  experiment?: boolean;
  children: ReactNode;
}

/** Présente une autre fonctionnalité en quelques mots, avec un bouton vers sa page. */
export default function FeatureCard({to, title, icon, premium, experiment, children}: Props): ReactNode {
  const tone = premium ? styles.premium : experiment ? styles.experiment : '';
  return (
    <aside className={`${styles.card} ${tone}`} data-tier-hover={premium || undefined}>
      <span className={styles.icon}><BotIcon name={icon} /></span>
      <div className={styles.content}>
        {title && <p className={styles.title}>{title}</p>}
        {premium && (
          <p className={styles.label}>
            <TierBadge tier="founder" className={styles.badge} />
            {translate({id: 'premiumPromo.only', message: 'Réservé aux serveurs Premium'})}
          </p>
        )}
        {experiment && (
          <p className={styles.label}>
            <span className={styles.flask} aria-hidden />
            {translate({id: 'featureCard.experiment', message: 'Expérimentation'})}
          </p>
        )}
        <div className={styles.body}>{children}</div>
      </div>
      <Link to={to} className={styles.cta}>
        {translate({id: 'featureCard.cta', message: 'Voir la fonctionnalité'})}
      </Link>
    </aside>
  );
}
