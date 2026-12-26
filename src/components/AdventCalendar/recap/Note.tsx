import React from 'react';
import styles from './styles.module.css';

/* Annonce la musique que le bouton va lancer. */
export default function Note() {
  return (
    <span className={styles.note} aria-hidden>
      <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
        <path d="M9 4.6v9.9a3.6 3.6 0 1 0 2 3.2V9.3l7-1.6v4.8a3.6 3.6 0 1 0 2 3.2V2.1z" />
      </svg>
    </span>
  );
}
