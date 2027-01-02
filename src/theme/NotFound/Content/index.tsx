import React, {useEffect, useRef, useState, type ReactNode} from 'react';
import clsx from 'clsx';
import Translate, {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import type {Props} from '@theme/NotFound/Content';
import Heading from '@theme/Heading';
import SearchHero from '@theme/SearchHero';
import SpamSnake from '@site/src/components/SpamSnake';
import {unlockSound} from '@site/src/components/SpamSnake/sound';
import {stripHomeSlash} from '@site/src/utils/homePath';
import styles from './styles.module.css';

export default function NotFoundContent({className}: Props): ReactNode {
  const homeUrl = stripHomeSlash(useBaseUrl('/'));
  const [playing, setPlaying] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (playing) dialog.current?.showModal();
  }, [playing]);
  // Jeu caché derrière le 404 ; le son ne peut être débloqué que dans le clic.
  const openGame = () => {
    unlockSound();
    setPlaying(true);
  };
  const closeGame = () => dialog.current?.close();
  return (
    <main className={clsx('container margin-vert--xl', className)}>
      <div className={styles.container404}>
        <Heading as="h1" className={styles.title404}>
          <Translate
            id="theme.NotFound.title"
            description="The title of the 404 page">
            Error 
          </Translate>
          <button type="button" className={styles.gradient} onClick={openGame}>404</button>
        </Heading>
        <p>
          <Translate
            id="theme.NotFound.p1"
            description="The first paragraph of the 404 page">
            The page you are looking for does not exist or has been moved.
          </Translate>
        </p>
        {/* La page cherchée n'existe pas : on propose de la chercher avant les boutons. */}
        <div className={styles.search}>
          <SearchHero />
        </div>
        <div className={styles.buttonList}>
          {/* "btn-primary button-row w-button" */}
          <a href={homeUrl} className={clsx(styles.primaryButton, styles.button)}>
            <Translate
              id="theme.NotFound.backToHome"
              description="Back to home button on 404 page">
              Back To Home
            </Translate>
          </a>
          <a id="btn-back" rel="noopener noreferrer" href="#" className={clsx(styles.secondaryButton, styles.button)} onClick={(e) => {
            e.preventDefault()
            window.history.back()
          }}>
            <Translate
              id="theme.NotFound.goBack"
              description="Back to previous page button on 404 page">
              Go back
            </Translate>
          </a>
        </div>
      </div>
      {playing && (
        // Un appui sur le fond vise la boîte elle-même ; Échap est géré par le navigateur.
        <dialog ref={dialog} className={styles.dialog} onClose={() => setPlaying(false)} onPointerDown={(e) => e.target === e.currentTarget && closeGame()}>
          <div className={styles.popup}>
            <SpamSnake />
            <button type="button" className={styles.close} onClick={closeGame} aria-label={translate({id: 'theme.AnnouncementBar.closeButtonAriaLabel', message: 'Close'})}>
              <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
        </dialog>
      )}
    </main>
  );
}
