import React, {
  Suspense,
  createContext,
  lazy,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {createPortal} from 'react-dom';
import Link from '@docusaurus/Link';
import {useHistory, useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {SUPPORT_INVITE_URL} from '@site/src/components/docs/SupportCta/supportServer';
import {ADVENT_YEAR, CHANGELOG_URL, EMOJI, emojiUrl, getLocale, type UiKey} from './days';
import Rich from './Rich';
import {getTeaser} from './recap/teaser';
import {useDialog} from './useDialog';
import styles from './styles.module.css';

const Recap = lazy(() => import('./recap'));

const STORAGE_KEY = `rp-advent-${ADVENT_YEAR}`;
const RECAP_KEY = `rp-recap-${ADVENT_YEAR}`;
/* Pages où le récap ne s'ouvre jamais de lui-même. */
const QUIET_PAGES = /\/(thank-you|legal|premium|business)(\/|$)/;

/* Jour courant à l'heure de Paris : 0 avant décembre, 25+ après Noël,
 * null hors de la période d'affichage (jusqu'au 6 janvier). */
function currentAdventDay(): number | null {
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', {timeZone: 'Europe/Paris'})
    .format(new Date())
    .split('-')
    .map(Number);
  if (y === ADVENT_YEAR && m === 12) return d;
  if (y === ADVENT_YEAR + 1 && m === 1 && d <= 6) return 31;
  return null;
}

function recapSeen(): boolean {
  try {
    return localStorage.getItem(RECAP_KEY) !== null;
  } catch {
    // Sans stockage, on ne pourrait pas retenir la fermeture : on ne l'ouvre pas.
    return true;
  }
}

function rememberRecap() {
  try {
    localStorage.setItem(RECAP_KEY, 'seen');
  } catch {}
}

function useTeaser() {
  const {i18n} = useDocusaurusContext();
  return getTeaser(i18n.currentLocale);
}

function useUi() {
  const {i18n} = useDocusaurusContext();
  const locale = getLocale(i18n.currentLocale);
  const t = (key: UiKey, n?: number) => locale.ui[key].replace('{n}', String(n ?? ''));
  return {days: locale.days, t};
}

function Emoji({id, className}: {id: string; className?: string}) {
  return <img src={emojiUrl(id)} alt="" className={className ?? styles.emoji} loading="lazy" draggable={false} />;
}

interface AdventState {
  today: number | null;
  opened: number[];
  openModal: () => void;
  openRecap: () => void;
}

const AdventContext = createContext<AdventState | null>(null);

export function useAdventCalendar() {
  return useContext(AdventContext);
}

export function AdventProvider({children}: {children: ReactNode}) {
  const [today, setToday] = useState<number | null>(null);
  const [opened, setOpened] = useState<number[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [recap, setRecap] = useState<'closed' | 'teaser' | 'open'>('closed');
  const {pathname, search, hash} = useLocation();
  const history = useHistory();

  useEffect(() => {
    setToday(currentAdventDay());
    try {
      setOpened(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]'));
    } catch {
      setOpened([]);
    }
  }, []);

  const openDay = useCallback((n: number) => {
    setOpened((prev) => {
      if (prev.includes(n)) return prev;
      const next = [...prev, n];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const showLauncher = today !== null;
  useEffect(() => {
    document.body.classList.toggle('has-advent-launcher', showLauncher);
  }, [showLauncher]);

  const openRecap = useCallback(() => {
    rememberRecap();
    openDay(25);
    setModalOpen(false);
    setRecap('open');
  }, [openDay]);
  const closeRecap = useCallback(() => {
    rememberRecap();
    setRecap('closed');
    /* Sans ça, un nouveau lien vers #recap ne le rouvrirait pas. */
    if (hash === '#recap') history.replace(pathname + search);
  }, [history, pathname, search, hash]);
  /* Dès le 25, le récap remplace le calendrier partout. */
  const openModal = useCallback(() => {
    if (today !== null && today >= 25) openRecap();
    else setModalOpen(true);
  }, [today, openRecap]);
  const closeModal = useCallback(() => setModalOpen(false), []);

  // Une seule fois par visiteur, dès le 25. Sur téléphone, une petite carte à la place du plein écran.
  useEffect(() => {
    if (hash === '#recap') {
      openRecap();
      return undefined;
    }
    if (today === null || today < 25 || recapSeen() || QUIET_PAGES.test(pathname)) return undefined;
    const timer = window.setTimeout(() => {
      if (window.matchMedia('(max-width: 800px)').matches) setRecap('teaser');
      else openRecap();
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [today, pathname, hash, openRecap]);

  const value = useMemo(
    () => ({today, opened, openModal, openRecap}),
    [today, opened, openModal, openRecap],
  );

  return (
    <AdventContext.Provider value={value}>
      {children}
      {today !== null && (
        <>
          <Launcher today={today} opened={opened} onClick={openModal} hidden={modalOpen || recap === 'teaser'} />
          {modalOpen && (
            <CalendarModal today={today} opened={opened} onOpenDay={openDay} onRecap={openRecap} onClose={closeModal} />
          )}
        </>
      )}
      {recap === 'teaser' && <RecapTeaser onOpen={openRecap} onClose={closeRecap} />}
      {recap === 'open' && (
        <Suspense fallback={null}>
          <Recap onClose={closeRecap} />
        </Suspense>
      )}
    </AdventContext.Provider>
  );
}

function RecapTeaser({onOpen, onClose}: {onOpen: () => void; onClose: () => void}) {
  const teaser = useTeaser();
  return (
    <div className={styles.teaser} role="region" aria-label={teaser.title}>
      <p className={styles.teaserTitle}><Emoji id={EMOJI.calendar} className={styles.titleEmoji} />{teaser.title}</p>
      <div className={styles.teaserActions}>
        <button type="button" className={styles.primary} onClick={onOpen}>{teaser.cta}</button>
        <button type="button" className={styles.secondary} onClick={onClose}>{teaser.later}</button>
      </div>
    </div>
  );
}

function Launcher({today, opened, onClick, hidden}: {today: number; opened: number[]; onClick: () => void; hidden: boolean}) {
  const {t} = useUi();
  const day = Math.min(today, 25);
  const fresh = day >= 1 && !opened.includes(day);
  return (
    <button type="button" className={styles.launcher} onClick={onClick} hidden={hidden} aria-haspopup="dialog" aria-label={day >= 1 ? `${t('launcher')}, ${t('day', day)}` : t('launcher')}>
      <span className={styles.launcherIcon} aria-hidden><Emoji id={EMOJI.calendar} /></span>
      <span className={styles.launcherText}>
        <span className={styles.launcherLabel}>{t('launcher')}</span>
        {day >= 1 && <span className={styles.launcherDay}>{t('day', day)}</span>}
      </span>
      {fresh && <span className={styles.launcherDot} aria-label={t('newBadge')} />}
    </button>
  );
}

function CalendarModal({
  today,
  opened,
  onOpenDay,
  onRecap,
  onClose,
}: {
  today: number;
  opened: number[];
  onOpenDay: (n: number) => void;
  onRecap: () => void;
  onClose: () => void;
}) {
  const {days: dayContent, t} = useUi();
  const teaser = useTeaser();
  const dialogRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  // Case sans contenu (pas encore remplie) : elle tremble mais ne s'ouvre pas.
  const pending = (n: number) => n < 25 && !dayContent[n];
  const isOpened = (n: number) => opened.includes(n) && !pending(n);
  const [selected, setSelected] = useState<number | null>(
    isOpened(Math.min(today, 25)) ? Math.min(today, 25) : null,
  );
  const [justOpened, setJustOpened] = useState<number | null>(null);
  const [shaking, setShaking] = useState<number | null>(null);
  const shakeTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(shakeTimer.current), []);

  useDialog(dialogRef, onClose);

  const reveal = (n: number) => {
    setSelected(n);
    if (window.matchMedia('(max-width: 800px)').matches) {
      requestAnimationFrame(() => panelRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'}));
    }
  };

  // Case fermée : elle tremble, puis la porte s'ouvre et l'icône apparaît.
  const select = (n: number) => {
    if (shaking !== null) return;
    if (isOpened(n)) return reveal(n);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setShaking(n);
    shakeTimer.current = window.setTimeout(() => {
      setShaking(null);
      if (pending(n)) return reveal(n);
      onOpenDay(n);
      setJustOpened(n);
      reveal(n);
    }, reduced ? 0 : 600);
  };

  const days = Array.from({length: 25}, (_, i) => i + 1);
  const content = selected ? dayContent[selected] : undefined;

  return createPortal(
    <div className={styles.overlay} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="advent-title"
        tabIndex={-1}>
        <header className={styles.header}>
          <div>
            <h2 id="advent-title" className={styles.title}>{t('title')}</h2>
            <p className={styles.subtitle}>{t('subtitle')}</p>
          </div>
          <button type="button" className={styles.close} onClick={onClose} aria-label={t('close')}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>

        <div className={styles.body}>
          <div className={styles.grid}>
            {days.map((n) => {
              const locked = n > today;
              const isOpen = isOpened(n);
              const emoji = n === 25 ? EMOJI.heart : dayContent[n]?.emoji ?? EMOJI.calendar;
              return (
                <button
                  key={n}
                  type="button"
                  disabled={locked}
                  onClick={() => select(n)}
                  title={locked ? t('locked', n) : undefined}
                  aria-label={locked ? t('locked', n) : t('day', n)}
                  aria-pressed={selected === n}
                  className={[
                    styles.tile,
                    n === 25 && styles.tileBig,
                    locked && styles.tileLocked,
                    isOpen && styles.tileOpen,
                    n === today && !isOpen && styles.tileToday,
                    selected === n && styles.tileSelected,
                    justOpened === n && styles.tileJustOpened,
                    shaking === n && styles.tileShaking,
                  ]
                    .filter(Boolean)
                    .join(' ')}>
                  {!locked && (
                    <span className={styles.inside} aria-hidden>
                      {isOpen && <span className={styles.insideNum}>{n}</span>}
                      <Emoji id={emoji} />
                    </span>
                  )}
                  <span className={styles.door} aria-hidden>
                    <span className={styles.number}>{n}</span>
                    {locked && <Emoji id={EMOJI.lock} className={styles.lock} />}
                  </span>
                </button>
              );
            })}
          </div>

          <aside ref={panelRef} className={styles.panel} aria-live="polite">
            <div className={styles.panelScroll}>
            {selected === null && <p className={styles.hint}>{t('pick')}</p>}
            {selected === 25 && (
              <>
                <p className={styles.panelDay}>{t('day', 25)}</p>
                <h3 className={styles.panelTitle}><Emoji id={EMOJI.heart} className={styles.titleEmoji} />{teaser.dayTitle}</h3>
                <ul className={styles.list}>
                  {teaser.dayItems.map((item) => <li key={item}><Rich text={item} /></li>)}
                </ul>
              </>
            )}
            {selected !== null && selected !== 25 && (
              <>
                <p className={styles.panelDay}>{t('day', selected)}</p>
                {content ? (
                  <>
                    <h3 className={styles.panelTitle}>
                      <Emoji id={content.emoji} className={styles.titleEmoji} />
                      {content.title}
                    </h3>
                    <ul className={styles.list}>
                      {content.items.map((item) => (
                        <li key={item}><Rich text={item} /></li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p className={styles.hint}>{t('soon')}</p>
                )}
              </>
            )}
            </div>
            <div className={styles.actions}>
              {today >= 25 && <button type="button" className={styles.primary} onClick={onRecap}>{teaser.cta}</button>}
              <Link className={today >= 25 ? styles.secondary : styles.primary} to={CHANGELOG_URL} onClick={onClose}>{t('changelog')}</Link>
              {today < 25 && <a className={styles.secondary} href={SUPPORT_INVITE_URL} target="_blank" rel="noopener noreferrer">{t('notify')}</a>}
            </div>
            {today < 25 && <p className={styles.footnote}>{t('christmasLocked')}</p>}
          </aside>
        </div>
      </div>
    </div>,
    document.body,
  );
}

/* Fenêtre de cases qui avance avec les jours : toujours quelques cases fermées à droite, jusqu'au 25. */
const STRIP = 12;
const stripStart = (today: number) => Math.min(Math.max(today - 8, 1), 25 - STRIP + 1);

/* Encart à placer dans un article : aperçu des cases et bouton d'ouverture. */
export function AdventCalendarEmbed() {
  const {t} = useUi();
  const ctx = useAdventCalendar();
  const today = ctx?.today ?? 25;
  if (today >= 25) return <AdventRecapEmbed />;
  return (
    <div className={styles.embed}>
      <div className={styles.embedStrip} aria-hidden>
        {Array.from({length: STRIP}, (_, i) => stripStart(today) + i).map((n) => (
          <span key={n} className={[n <= today ? styles.embedTileOn : styles.embedTile, n === 25 && styles.embedTileLast].filter(Boolean).join(' ')}>{n}</span>
        ))}
      </div>
      <div className={styles.embedBody}>
        <p className={styles.embedTitle}><Emoji id={EMOJI.calendar} className={styles.titleEmoji} />{t('embedTitle')}</p>
        <p className={styles.embedText}>{t('embedText')}</p>
      </div>
      <button type="button" className={styles.primary} onClick={() => ctx?.openModal()} disabled={!ctx || ctx.today === null}>
        {t('embedCta')}
      </button>
    </div>
  );
}

/* Encart de l'article 4.0.0 : le récap s'ouvre même une fois le calendrier retiré du site. */
export function AdventRecapEmbed() {
  const teaser = useTeaser();
  const ctx = useAdventCalendar();
  return (
    <div className={styles.embed}>
      <div className={styles.embedStrip} aria-hidden>
        {Array.from({length: STRIP}, (_, i) => 25 - STRIP + 1 + i).map((n) => (
          <span key={n} className={[styles.embedTileOn, n === 25 && styles.embedTileLast].filter(Boolean).join(' ')}>{n}</span>
        ))}
      </div>
      <div className={styles.embedBody}>
        <p className={styles.embedTitle}><Emoji id={EMOJI.calendar} className={styles.titleEmoji} />{teaser.title}</p>
        <p className={styles.embedText}>{teaser.embedText}</p>
      </div>
      <button type="button" className={styles.primary} onClick={() => ctx?.openRecap()}>{teaser.cta}</button>
    </div>
  );
}
