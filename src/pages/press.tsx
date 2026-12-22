import React, {type ReactNode, useEffect, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Translate, {translate} from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {localizedRedirectUrl} from '@site/src/utils/links';
import styles from './press.module.css';

const ASSETS = '/img/press';
const CONTACT = 'contact@raidprotect.bot';

function useCopy(): [boolean, (text: string) => void] {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = (text: string) => {
    navigator.clipboard?.writeText(text).then(
      () => {
        setCopied(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), 1800);
      },
      () => {},
    );
  };
  return [copied, copy];
}

function useCopiedLabel(): string {
  return translate({id: 'press.copied', message: 'Copié', description: 'Press page: feedback after copying'});
}

function Swatch({name, hex, use, className}: {name: string; hex: string; use: string; className: string}): ReactNode {
  const [copied, copy] = useCopy();
  const copiedLabel = useCopiedLabel();
  const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ');
  return (
    <button type="button" className={`${styles.swatch} ${className}`} onClick={() => copy(hex)}>
      <span className={styles.swatchName}>{name}</span>
      <span className={styles.swatchUse}>{use}</span>
      <span className={styles.swatchCode} aria-live="polite">
        {copied ? copiedLabel : hex}
      </span>
      <span className={styles.swatchRgb}>RGB {rgb}</span>
    </button>
  );
}

function LogoTile({
  file,
  preview = file,
  name,
  use,
  surface,
  wide,
}: {
  file: string;
  /** Fichier affiché dans la tuile, s'il diffère du fichier téléchargé. */
  preview?: string;
  name: string;
  use: string;
  surface: 'red' | 'night' | 'white';
  wide?: boolean;
}): ReactNode {
  return (
    <figure className={`${styles.logo} ${wide ? styles.logoWide : ''}`}>
      <div className={`${styles.logoStage} ${styles[surface]}`}>
        <img src={`${ASSETS}/${preview}.svg`} alt={name} loading="lazy" />
      </div>
      <figcaption>
        <div>
          <strong>{name}</strong>
          <span>{use}</span>
        </div>
        <div className={styles.formats}>
          {['svg', 'png'].map((ext) => (
            <a key={ext} href={`${ASSETS}/${file}.${ext}`} download aria-label={`${name}, ${ext.toUpperCase()}`}>
              {ext.toUpperCase()}
            </a>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}

export default function Press(): ReactNode {
  const {
    i18n: {currentLocale, defaultLocale},
    siteConfig: {url: siteUrl},
  } = useDocusaurusContext();
  const appointmentUrl = localizedRedirectUrl(siteUrl, currentLocale, defaultLocale, '/appointment');

  return (
    <Layout
      title={translate({id: 'press.meta.title', message: 'Presse', description: 'Press page page title'})}
      description={translate({
        id: 'press.meta.description',
        message:
          'Les logos et les couleurs de RaidProtect, à utiliser dans un article, une vidéo ou une présentation.',
        description: 'Press page meta description',
      })}>
      <main className={styles.page}>
        <section className={styles.hero}>
          <img className={styles.heroEmblem} src={`${ASSETS}/raidprotect-emblem-white.svg`} alt="" aria-hidden />
          <div className={styles.container}>
            <h1>
              <Translate id="press.hero.title" description="Press page hero title">
                Vous parlez de RaidProtect ?
              </Translate>
            </h1>
            <p>
              <Translate id="press.hero.subtitle" description="Press page hero subtitle">
                Voici nos logos et nos couleurs, pour un article, une vidéo ou une présentation.
              </Translate>
            </p>
            <a className={styles.heroCta} href={`${ASSETS}/raidprotect-press-kit.zip`} download>
              <Translate id="press.hero.cta" description="Press page: download every logo">
                Télécharger tous les logos (ZIP)
              </Translate>
            </a>
          </div>
        </section>

        <section className={`${styles.section} ${styles.container}`}>
          <h2>
            <Translate id="press.logos.title" description="Press page section title">Logos</Translate>
          </h2>
          <div className={styles.logos}>
            <LogoTile
              wide
              file="raidprotect-logo-full"
              surface="night"
              name={translate({id: 'press.logo.full', message: 'Logo complet', description: 'Press page logo name'})}
              use={translate({id: 'press.logo.full.use', message: 'Pour un fond sombre', description: 'Press page logo use'})}
            />
            <LogoTile
              file="raidprotect-logo-background"
              preview="raidprotect-logo-white"
              surface="red"
              name={translate({id: 'press.logo.background', message: 'Logo avec fond', description: 'Press page logo name'})}
              use={translate({id: 'press.logo.background.use', message: 'L’icône du bot', description: 'Press page logo use'})}
            />
            <LogoTile
              file="raidprotect-logo-color"
              surface="white"
              name={translate({id: 'press.logo.color', message: 'Logo en couleur', description: 'Press page logo name'})}
              use={translate({id: 'press.logo.color.use', message: 'Fond transparent', description: 'Press page logo use'})}
            />
            <LogoTile
              file="raidprotect-logo-white"
              surface="night"
              name={translate({id: 'press.logo.white', message: 'Logo blanc', description: 'Press page logo name'})}
              use={translate({id: 'press.logo.white.use', message: 'Fond transparent', description: 'Press page logo use'})}
            />
            <LogoTile
              file="raidprotect-logo-black"
              surface="white"
              name={translate({id: 'press.logo.black', message: 'Logo noir', description: 'Press page logo name'})}
              use={translate({id: 'press.logo.black.use', message: 'Fond transparent', description: 'Press page logo use'})}
            />
          </div>

          <p className={styles.usage}>
            <Translate id="press.usage" description="Press page: allowed use of the logos">
              Ces logos servent à parler de RaidProtect. Merci de ne pas les modifier ni les utiliser pour un autre bot.
            </Translate>
          </p>
        </section>

        <section className={styles.section}>
          <div className={styles.container}>
            <h2>
              <Translate id="press.colors.title" description="Press page section title">Couleurs</Translate>
            </h2>
            <p className={styles.lead}>
              <Translate id="press.colors.hint" description="Press page colors hint">
                Cliquez sur une couleur pour copier son code.
              </Translate>
            </p>
          </div>
          <div className={styles.palette}>
            <Swatch
              className={styles.swatchRed}
              hex="#D35F5F"
              name={translate({id: 'press.color.red', message: 'Rouge RaidProtect', description: 'Press page color name'})}
              use={translate({id: 'press.color.red.use', message: 'La couleur de la marque', description: 'Press page'})}
            />
            <Swatch
              className={styles.swatchNight}
              hex="#040114"
              name={translate({id: 'press.color.night', message: 'Bleu nuit', description: 'Press page color name'})}
              use={translate({id: 'press.color.night.use', message: 'Les fonds', description: 'Press page'})}
            />
            <Swatch
              className={styles.swatchPurple}
              hex="#A561A3"
              name={translate({id: 'press.color.purple', message: 'Violet', description: 'Press page color name'})}
              use={translate({id: 'press.color.purple.use', message: 'En dégradé avec le rouge', description: 'Press page'})}
            />
            <Swatch
              className={styles.swatchWhite}
              hex="#FFFFFF"
              name={translate({id: 'press.color.white', message: 'Blanc', description: 'Press page color name'})}
              use={translate({id: 'press.color.white.use', message: 'Les textes et l’emblème', description: 'Press page'})}
            />
          </div>
        </section>

        <section className={`${styles.container} ${styles.more}`}>
          <div>
            <h2>
              <Translate id="press.blog.title" description="Press page: blog block title">Nos derniers articles</Translate>
            </h2>
            <p className={styles.lead}>
              <Translate id="press.blog.text" description="Press page: blog block text">
                Les mises à jour du bot, nos bilans sur les arnaques et les menaces du moment sur Discord.
              </Translate>
            </p>
            <Link className={styles.button} to="/blog">
              <Translate id="press.blog.cta" description="Press page: button to the blog">Lire le blog</Translate>
            </Link>
          </div>
          <div>
            <h2>
              <Translate id="press.contact.title" description="Press page: contact block title">Plus d’informations ?</Translate>
            </h2>
            <p className={styles.lead}>
              <Translate
                id="press.contact.text"
                description="Press page: contact block text"
                values={{email: <a href={`mailto:${CONTACT}`}>{CONTACT}</a>}}>
                {'Pour un article, un podcast ou une vidéo, parlons-en ou écrivez-nous à {email}.'}
              </Translate>
            </p>
            <a className={styles.button} href={appointmentUrl} target="_blank" rel="noopener noreferrer">
              <Translate id="press.contact.cta" description="Press page: button to book a call">Demander un rendez-vous</Translate>
            </a>
          </div>
        </section>
      </main>
    </Layout>
  );
}
