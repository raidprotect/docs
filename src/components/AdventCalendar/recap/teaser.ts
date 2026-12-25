import teasers from './teasers.json';

/* Textes chargés sur toutes les pages : ceux du récap lui-même sont dans texts.json, chargé à l'ouverture. */
export const ARTICLE_URL = '/blog/4.0.0-dashboard-update';

export interface Teaser {
  /** Petite carte sur téléphone. */
  title: string;
  cta: string;
  later: string;
  /** Encart d'article. */
  embedText: string;
  calendar: string;
  /** Case 25 du calendrier. */
  dayTitle: string;
  dayItems: string[];
}

const TEASERS: Record<string, Teaser> = teasers;

export const getTeaser = (locale: string): Teaser => TEASERS[locale] ?? TEASERS.en;
