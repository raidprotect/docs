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
import idLocale from './locales/id';
import csLocale from './locales/cs';
import daLocale from './locales/da';
import hrLocale from './locales/hr';
import ltLocale from './locales/lt';
import huLocale from './locales/hu';
import nlLocale from './locales/nl';
import noLocale from './locales/no';
import plLocale from './locales/pl';
import roLocale from './locales/ro';
import fiLocale from './locales/fi';
import svLocale from './locales/sv';
import koLocale from './locales/ko';
import ruLocale from './locales/ru';
import ukLocale from './locales/uk';
import bgLocale from './locales/bg';
import elLocale from './locales/el';
import hiLocale from './locales/hi';
import thLocale from './locales/th';

export const ADVENT_YEAR = 2026;
export const CHANGELOG_URL = '/docs/changelog#4-0-0';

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
  id: idLocale,
  cs: csLocale,
  da: daLocale,
  hr: hrLocale,
  lt: ltLocale,
  hu: huLocale,
  nl: nlLocale,
  no: noLocale,
  pl: plLocale,
  ro: roLocale,
  fi: fiLocale,
  sv: svLocale,
  ko: koLocale,
  ru: ruLocale,
  uk: ukLocale,
  bg: bgLocale,
  el: elLocale,
  hi: hiLocale,
  th: thLocale,
};

export function getLocale(locale: string): AdventLocale {
  return LOCALES[locale] ?? en;
}

export const dayIcon = (days: AdventLocale['days'], n: number) => emojiUrl(n === 25 ? EMOJI.heart : days[n]?.emoji ?? EMOJI.calendar);
