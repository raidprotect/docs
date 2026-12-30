import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import Translate from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {localizedRedirectUrl} from '@site/src/utils/links';
import CommunityTabs from '@site/src/components/communities/CommunityTabs';
import ProLinks from '@site/src/components/landing/ProLinks';
import {ENTRY_BY_ID} from '@site/src/components/communities/registry';
import shared from '../styles/shared.module.css';
import styles from './styles.module.css';

/* Hero de l'accueil : univers « sécurité » de base, surmonté de la barre
 * d'onglets des univers. Un clic sur un onglet mène directement à la page
 * communauté correspondante (crypto, gaming, créateurs) ; l'accueil reste
 * l'onglet « Sécurité ». */

type HeroCarouselProps = {
  /** Nombre brut de serveurs, arrondi à la dizaine de milliers inférieure
   *  (pallier 50 000) pour produire un chiffre stable façon checkpoint. */
  serverCount?: number;
};

const PRE_TITLE_FALLBACK = 400_000;
const PRE_TITLE_STEP = 50_000;

function roundedServerCount(raw: number | undefined): number {
  if (raw == null || !Number.isFinite(raw)) return PRE_TITLE_FALLBACK;
  return Math.floor(raw / PRE_TITLE_STEP) * PRE_TITLE_STEP;
}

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

const BASE = ENTRY_BY_ID.security;

export default function HeroCarousel({serverCount}: HeroCarouselProps): ReactNode {
  const {
    i18n: {currentLocale, defaultLocale},
    siteConfig: {url: siteUrl},
  } = useDocusaurusContext();
  const bcp47 = LOCALE_TO_BCP47[currentLocale] ?? currentLocale;
  const formatted = roundedServerCount(serverCount).toLocaleString(bcp47);
  const inviteUrl = localizedRedirectUrl(
    siteUrl,
    currentLocale,
    defaultLocale,
    '/invite',
  );

  return (
    <section className={clsx(shared.landing, styles.section)}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={shared.container}>
        <div className={styles.content}>
          <CommunityTabs activeId="security" />

          <div className={styles.preTitleWrap}>
            <div className={styles.preTitleText}>
              <Translate
                id="hero.preTitle"
                description="Hero pre-title displayed above the main title; {count} is a locale-formatted number of servers"
                values={{count: formatted}}>
                {'Utilisé par plus de {count} serveurs'}
              </Translate>
            </div>
          </div>

          <div className={styles.slide}>
            <h1 className={styles.title}>{BASE.title}</h1>
            <p className={styles.description}>{BASE.description}</p>
            <div className={styles.buttonList}>
              <a
                href={inviteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={shared.btnPrimary}>
                <Translate
                  id="hero.cta.primary"
                  description="Primary CTA: invite the bot to Discord">
                  Ajouter à Discord
                </Translate>
              </a>
              <a href="#features" className={shared.btnSecondary}>
                <Translate
                  id="hero.cta.secondary"
                  description="Secondary CTA: scroll to the features section">
                  Voir les fonctionnalités
                </Translate>
              </a>
            </div>
            <ProLinks />
          </div>
        </div>
      </div>
    </section>
  );
}
