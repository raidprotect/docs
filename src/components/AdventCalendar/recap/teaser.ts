import teasers from './teasers.json';

/* Textes chargés sur toutes les pages : ceux du récap lui-même sont dans texts.json, chargé à l'ouverture. */
export const ARTICLE_URL = '/blog/4.0.0-dashboard-update';

export interface Teaser {
  /** Encart d'article. */
  title: string;
  /** Petite carte sur téléphone, avec dayTitle. */
  dashboardCta: string;
  cta: string;
  later: string;
  embedText: string;
  /** Case 25 du calendrier. */
  dayTitle: string;
  dayItems: string[];
}

const TEASERS: Record<string, Teaser> = teasers;

export const getTeaser = (locale: string): Teaser => TEASERS[locale] ?? TEASERS.en;
