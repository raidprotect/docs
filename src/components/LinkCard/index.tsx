import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import BotIcon from '@site/src/components/BotIcon';
import FeatureBadges, {type FeatureBadge} from '@site/src/components/FeatureBadges';
import styles from './styles.module.css';

interface Props {
  to: string;
  icon: string;
  title: ReactNode;
  badge?: FeatureBadge;
  children?: ReactNode;
}

/** Carte entièrement cliquable vers une page : icône, titre et une phrase. */
export default function LinkCard({to, icon, title, badge, children}: Props): ReactNode {
  return (
    <Link to={to} className={clsx(styles.card, badge && styles[badge])}>
      <span className={styles.icon}><BotIcon name={icon} /></span>
      <span className={styles.body}>
        <span className={styles.title}>
          {title}
          {badge && <FeatureBadges badges={[badge]} />}
        </span>
        {children && <span className={styles.text}>{children}</span>}
      </span>
    </Link>
  );
}

export function LinkCards({children}: {children: ReactNode}): ReactNode {
  return <div className={styles.grid}>{children}</div>;
}
