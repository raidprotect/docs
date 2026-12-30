import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import TierBadge from '@site/src/components/TierBadge';
import styles from './styles.module.css';

/** Mention Premium à glisser dans une phrase : `30 jours <PremiumTag />`. */
export function PremiumTag({children}: {children?: ReactNode}): ReactNode {
  return (
    <Link to="/premium" className={styles.tag} data-tier-hover>
      <TierBadge tier="founder" className={styles.tagBadge} />
      {children ?? 'Premium'}
    </Link>
  );
}

function FounderPrice(): ReactNode {
  return (
    <span className={styles.price}>
      <s>{translate({id: 'premium.tier.founder.priceStrike', message: '5,99 $'})}</s>
      <strong>{translate({id: 'premium.tier.founder.price', message: '2,99 $'})}</strong>
      {translate({id: 'premium.tier.founder.priceUnit', message: '/ mois HT'})}
    </span>
  );
}

/** Carte Premium entièrement cliquable, sans bouton. */
export function PremiumLinkCard({title, className, onClick, children}: {title: string; className?: string; onClick?: () => void; children: ReactNode}): ReactNode {
  return (
    <Link to="/premium" className={[styles.card, styles.linkCard, className].filter(Boolean).join(' ')} data-tier-hover onClick={onClick}>
      <TierBadge tier="founder" className={styles.watermark} />
      <strong className={styles.title}>{title}</strong>
      <span>{children}</span>
      <FounderPrice />
    </Link>
  );
}

/** Encart Premium pleine largeur. Le contenu (une liste d'avantages) s'écrit en Markdown entre les balises. `only` : réservé au Premium. `compact` : version discrète, pour une section au milieu d'une page. */
export function PremiumCard({title, only, compact, children}: {title?: string; only?: boolean; compact?: boolean; children?: ReactNode}): ReactNode {
  const defaultTitle = only
    ? translate({id: 'premiumPromo.only', message: 'Réservé aux serveurs Premium'})
    : translate({id: 'premiumPromo.title', message: 'Allez plus loin avec le Premium'});

  return (
    <aside className={compact ? `${styles.card} ${styles.compact}` : styles.card} data-tier-hover>
      <TierBadge tier="founder" className={styles.watermark} />
      <p className={styles.title}>
        <TierBadge tier="founder" className={styles.titleBadge} />
        {title ?? defaultTitle}
      </p>
      {children && <div className={styles.body}>{children}</div>}
      <div className={styles.foot}>
        <Link to="/premium" className={styles.cta}>
          {translate({id: 'premiumPromo.cta', message: 'Découvrir les avantages'})}
        </Link>
        <FounderPrice />
      </div>
    </aside>
  );
}
