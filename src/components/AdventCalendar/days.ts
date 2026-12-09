import fr from './locales/fr';
import en from './locales/en';
import de from './locales/de';
import es from './locales/es';
import pt from './locales/pt';
import it from './locales/it';
import tr from './locales/tr';
import vi from './locales/vi';
import ja from './locales/ja';
import zhCN from './locales/zh-CN';
import zhTW from './locales/zh-TW';

export const ADVENT_YEAR = 2026;
export const CHANGELOG_URL = '/docs/changelog#3-7-0';

/* Emojis custom du bot, servis par le CDN de Discord. */
export const EMOJI = {
  calendar: '1398382537965043838',
  lock: '1398382621918236828',
  heart: '1398382606420148350',
};

export const emojiUrl = (id: string) => `https://cdn.discordapp.com/emojis/${id}.webp?size=96`;

export interface AdventDay {
  /** Identifiant d'un emoji custom du bot. */
  emoji: string;
  title: string;
  /** Mini-markdown : [lien](/url), **gras**, `code`. */
  items: string[];
}

export type UiKey =
  | 'launcher' | 'day' | 'newBadge' | 'title' | 'subtitle' | 'close' | 'pick' | 'locked'
  | 'soon' | 'christmas' | 'christmasLocked' | 'changelog' | 'embedTitle' | 'embedText' | 'embedCta' | 'notify';

export interface AdventLocale {
  ui: Record<UiKey, string>;
  /** Jours déjà sortis. Un jour absent affiche le texte `soon`. */
  days: Record<number, AdventDay>;
}

export const LOCALES: Record<string, AdventLocale> = {
  fr,
  en,
  de,
  es,
  pt,
  it,
  tr,
  vi,
  ja,
  'zh-CN': zhCN,
  'zh-TW': zhTW,
};

export function getLocale(locale: string): AdventLocale {
  return LOCALES[locale] ?? en;
}
