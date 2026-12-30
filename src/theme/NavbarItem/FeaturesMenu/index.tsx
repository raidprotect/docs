import React, {useEffect, useId, useRef, useState, type ReactNode} from 'react';
import clsx from 'clsx';
import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import BotIcon from '@site/src/components/BotIcon';
import FeatureBadges from '@site/src/components/FeatureBadges';
import {featureUrl, useFeatureCategories} from '@site/src/components/FeatureList/catalog';
import styles from './styles.module.css';

interface Props {
  label: string;
  mobile?: boolean;
  onClick?: () => void;
}

function useIsDocs() {
  const {pathname} = useLocation();
  const {siteConfig: {baseUrl}} = useDocusaurusContext();
  return /^(docs|commands)(\/|$)/.test(pathname.slice(baseUrl.length));
}

function MobileMenu({label, onClick}: Props): ReactNode {
  const isDocs = useIsDocs();
  const [open, setOpen] = useState(false);
  const categories = useFeatureCategories();
  return (
    <li className={clsx('menu__list-item', !open && 'menu__list-item--collapsed')}>
      <button
        type="button"
        className={clsx('menu__link menu__link--sublist menu__link--sublist-caret', styles.mobileToggle, isDocs && 'menu__link--active')}
        aria-expanded={open}
        onClick={() => setOpen(!open)}>
        {label}
      </button>
      {open && (
        <ul className="menu__list">
          <li className="menu__list-item">
            <Link className="menu__link" to="/docs" onClick={onClick}><strong><Translate id="nav.docs">Voir la documentation complète</Translate></strong></Link>
          </li>
          {/* Premium et « Ajouter le bot » sont déjà dans le menu, juste en dessous. */}
          <li className="menu__list-item">
            <Link className="menu__link" to="/commands" onClick={onClick}><Translate id="nav.commands">Toutes les commandes</Translate></Link>
          </li>
          {categories.map((category) => (
            <li key={category.id} className="menu__list-item">
              <Link className="menu__link" to={`/docs/features#${category.id}`} onClick={onClick}>{category.title}</Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

function DesktopMenu({label}: Props): ReactNode {
  const isDocs = useIsDocs();
  const {pathname, hash} = useLocation();
  const {siteConfig: {customFields}, i18n: {currentLocale}} = useDocusaurusContext();
  const invite = (customFields?.urls as Record<string, Record<string, string>>).invite[currentLocale];
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const id = useId();
  const categories = useFeatureCategories();

  useEffect(() => setOpen(false), [pathname, hash]);

  useEffect(() => {
    if (!open) return undefined;
    const isInside = (target: EventTarget | null) => target instanceof Node && (panel.current?.contains(target) || button.current?.contains(target));
    const onOutside = (event: Event) => !isInside(event.target) && setOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <button
        ref={button}
        type="button"
        className={clsx('navbar__item navbar__link', styles.toggle, isDocs && 'navbar__link--active')}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}>
        {label}
        <svg className={styles.chevron} viewBox="0 0 12 8" width="11" height="8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m1.5 1.5 4.5 4.5 4.5-4.5" /></svg>
      </button>
      {/* Toujours dans la page, même fermé : les liens restent lisibles par les moteurs de recherche. */}
      <div ref={panel} id={id} className={styles.panel} hidden={!open} onClick={(event) => (event.target as HTMLElement).closest('a') && setOpen(false)}>
        <div className={styles.categories}>
          {categories.map((category) => (
            <div key={category.id} className={styles.category}>
              <Link to={`/docs/features#${category.id}`} className={styles.categoryTitle}>{category.title}</Link>
              <ul>
                {category.features.map((feature) => (
                  <li key={feature.id}>
                    <Link to={featureUrl(feature.id)} className={styles.feature}>
                      <BotIcon name={feature.icon} mono />
                      <FeatureLabel {...feature} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={styles.footer}>
          <Link to="/docs" className={styles.docs}><Translate id="nav.docs">Voir la documentation complète</Translate></Link>
          <Link to="/commands" className={styles.link}><BotIcon name="SupportsCommand" mono /><Translate id="nav.commands">Toutes les commandes</Translate></Link>
          <Link to="/premium" className={styles.link}><BotIcon name="Premium" />Premium</Link>
          <Link to={invite} target="_blank" className={clsx(styles.docs, styles.invite)}><Translate id="frame.cta.primary">Ajouter le bot</Translate></Link>
        </div>
      </div>
    </>
  );
}

/* Le badge reste collé au dernier mot quand le nom passe à la ligne. */
function FeatureLabel({label, badge}: {label: string; badge?: React.ComponentProps<typeof FeatureBadges>['badges'][number]}): ReactNode {
  if (!badge) return <span>{label}</span>;
  const cut = label.lastIndexOf(' ') + 1;
  return (
    <span>
      {label.slice(0, cut)}
      <span className={styles.lastWord}>{label.slice(cut)}{'\u00A0'}<FeatureBadges badges={[badge]} /></span>
    </span>
  );
}

/** « Documentation » dans la barre du haut : ouvre la liste des fonctionnalités par catégorie. */
export default function FeaturesMenu(props: Props): ReactNode {
  return props.mobile ? <MobileMenu {...props} /> : <DesktopMenu {...props} />;
}
