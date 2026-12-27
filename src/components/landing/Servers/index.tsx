import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import Translate from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {forLocale, MAIN_SERVERS, type Badge, type Server} from '@site/src/data/servers';
import shared from '../styles/shared.module.css';
import styles from './styles.module.css';

const LOCALE_TO_BCP47: Record<string, string> = {
  fr: 'fr-FR',
  en: 'en-US',
  de: 'de-DE',
  es: 'es-ES',
  pt: 'pt-PT',
  it: 'it-IT',
  tr: 'tr-TR',
  vi: 'vi-VN',
  ja: 'ja-JP',
  'zh-CN': 'zh-CN',
  'zh-TW': 'zh-TW',
  id: 'id-ID',
  cs: 'cs-CZ',
  da: 'da-DK',
  hr: 'hr-HR',
  lt: 'lt-LT',
  hu: 'hu-HU',
  nl: 'nl-NL',
  no: 'nb-NO',
  pl: 'pl-PL',
  ro: 'ro-RO',
  fi: 'fi-FI',
  sv: 'sv-SE',
  ko: 'ko-KR',
  ru: 'ru-RU',
  uk: 'uk-UA',
  bg: 'bg-BG',
  el: 'el-GR',
  hi: 'hi-IN',
  th: 'th-TH',
};

function BadgeImg({badge}: {badge: Badge}) {
  if (!badge) return null;
  const src =
    badge === 'verified'
      ? '/img/icons/serverBadgeVerified.svg'
      : '/img/icons/serverBadgePartner.svg';
  const alt =
    badge === 'verified'
      ? 'Discord server badge verified'
      : 'Discord server badge partner';
  return (
    <img
      src={src}
      width={20}
      height={20}
      alt={alt}
      loading="lazy"
      className={styles.badge}
    />
  );
}

function ServerCard({
  server,
  locale,
  decorative = false,
}: {
  server: Server;
  locale: string;
  /** Carte du groupe dupliqué (aria-hidden) : on la sort de l'ordre de
   *  tabulation pour éviter la violation axe « aria-hidden-focus ». */
  decorative?: boolean;
}) {
  const formatted = server.members.toLocaleString(
    LOCALE_TO_BCP47[locale] ?? locale,
  );
  const inner = (
    <div className={styles.avatarInfo}>
      <img
        src={server.icon}
        alt={server.alt}
        loading="lazy"
        className={styles.avatar}
      />
      <div className={styles.infos}>
        <div className={styles.nameRow}>
          <div className={styles.name}>{server.name}</div>
          <BadgeImg badge={server.badge} />
        </div>
        <div className={styles.memberCount}>
          <Translate
            id="servers.memberCount"
            description="Server card: number of members (e.g. '40 000 members'); {count} is locale-formatted"
            values={{count: formatted}}>
            {'{count} membres'}
          </Translate>
        </div>
      </div>
    </div>
  );
  // Sans invitation connue, la carte reste une simple vignette (pas de lien).
  return server.href ? (
    <a
      href={server.href}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.server}
      tabIndex={decorative ? -1 : undefined}>
      {inner}
    </a>
  ) : (
    <div className={styles.server}>{inner}</div>
  );
}

type ServersProps = {
  /** Titre affiché au-dessus du marquee. Par défaut « Nous protégeons les plus
   *  grands » (landing) ; surchargeable pour réutiliser le défilement ailleurs
   *  (ex: « Ils nous font confiance » sur la page Premium). */
  title?: ReactNode;
  /** Rend le fond de section transparent au lieu du noir de marque, pour que le
   *  marquee s'intègre sur une page au fond différent (ex: Premium). */
  transparent?: boolean;
  /** Liste de serveurs personnalisée (ex: marquee ciblé par verticale). Par
   *  défaut, la sélection dépend de la locale. */
  servers?: Server[];
};

export default function Servers({
  title,
  transparent,
  servers: serversProp,
}: ServersProps = {}): ReactNode {
  const {
    i18n: {currentLocale},
  } = useDocusaurusContext();
  const servers = serversProp ?? forLocale(MAIN_SERVERS, currentLocale);
  return (
    <section
      className={clsx(shared.landing, styles.section)}
      style={transparent ? {backgroundColor: 'transparent'} : undefined}>
      <div className={shared.container}>
        <p className={styles.title}>
          {title ?? (
            <Translate
              id="servers.title"
              description="Servers marquee title: 'We protect the biggest'">
              Nous protégeons les plus grands
            </Translate>
          )}
        </p>
        <div className={styles.marqueeWrap} aria-hidden={false}>
          <div className={styles.track}>
            <div className={styles.group}>
              {servers.map((server) => (
                <ServerCard
                  key={`a-${server.name}`}
                  server={server}
                  locale={currentLocale}
                />
              ))}
            </div>
            <div className={styles.group} aria-hidden="true">
              {servers.map((server) => (
                <ServerCard
                  key={`b-${server.name}`}
                  server={server}
                  locale={currentLocale}
                  decorative
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
