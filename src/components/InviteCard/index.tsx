import React, {type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import {AppBadge} from '@site/src/components/learn/visuals/parts';
import {useInviteUrl} from '@site/src/utils/useInviteUrl';
import styles from './styles.module.css';

/** Carte « Inviter le bot », façon profil Discord : `<InviteCard />` dans une page de doc. */
export default function InviteCard({title}: {title?: string}): ReactNode {
  return (
    <aside className={styles.card} data-search-ignore>
      <img className={styles.watermark} src="/img/rp-mark.svg" alt="" aria-hidden="true" />
      <img className={styles.avatar} src="/img/press/raidprotect-logo-background.svg" alt="" width={64} height={64} />
      <div className={styles.content}>
        <p className={styles.title}>{title ?? translate({id: 'inviteCard.title', message: 'RaidProtect n’est pas encore sur votre serveur ?'})}</p>
        <p className={styles.name}>
          RaidProtect <AppBadge />
        </p>
        <p className={styles.text}>{translate({id: 'inviteCard.text', message: 'Gratuit, et déjà sur plus de 400\u00a0000 serveurs.'})}</p>
      </div>
      <a href={useInviteUrl()} target="_blank" rel="noopener noreferrer" className={styles.cta}>
        {translate({id: 'inviteCard.cta', message: 'Ajouter le bot'})}
      </a>
    </aside>
  );
}
