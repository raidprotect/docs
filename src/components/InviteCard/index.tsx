import React, {type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {AppBadge} from '@site/src/components/learn/visuals/parts';
import {localizedRedirectUrl} from '@site/src/utils/links';
import styles from './styles.module.css';

/** Carte « Inviter le bot », façon profil Discord : `<InviteCard />` dans une page de doc. */
export default function InviteCard({title}: {title?: string}): ReactNode {
  const {
    siteConfig: {url},
    i18n: {currentLocale, defaultLocale},
  } = useDocusaurusContext();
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
      <a href={localizedRedirectUrl(url, currentLocale, defaultLocale, '/invite')} target="_blank" rel="noopener noreferrer" className={styles.cta}>
        {translate({id: 'inviteCard.cta', message: 'Ajouter le bot'})}
      </a>
    </aside>
  );
}
