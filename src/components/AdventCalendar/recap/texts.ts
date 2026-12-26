import texts from './texts.json';

export type ChapterId =
  | 'captcha' | 'welcome' | 'invites' | 'sanctions' | 'logs' | 'languages' | 'automod' | 'scams' | 'backup';

interface ChapterText {
  title: string;
  text: string;
  /** Légende du chiffre, quand le chapitre en a un. */
  stat?: string;
}

export interface RecapTexts {
  label: string;
  introTitle: string;
  introText: string;
  introAgain: string;
  statDays: string;
  statFeatures: string;
  statIdeas: string;
  start: string;
  skip: string;
  close: string;
  previous: string;
  next: string;
  pause: string;
  play: string;
  speed: string;
  musicOn: string;
  musicOff: string;
  day: string;
  progress: string;
  sanctionsAlt: string;
  overviewAlt: string;
  statsAlt: string;
  finalTitle: string;
  finalText: string;
  finalJoin: string;
  finalRead: string;
  support: string;
  supportText: string;
  replay: string;
  chapters: Record<ChapterId, ChapterText>;
}

const TEXTS: Record<string, RecapTexts> = texts;

export const getTexts = (locale: string): RecapTexts => TEXTS[locale] ?? TEXTS.en;
