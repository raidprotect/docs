import React, {useCallback, useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {EMOJI, emojiUrl, getLocale} from '../days';
import {useDialog} from '../useDialog';
import {Pace, usePace} from '@site/src/components/DiscordMessage/mockups/pace';
import DayPanel from './DayPanel';
import Stage, {STAGE_PACE} from './Stage';
import Finale from './Finale';
import {PremiumLinkCard} from '@site/src/components/PremiumPromo';
import IntroCalendar from './Intro';
import Note from './Note';
import {ARTICLE_URL, getTeaser} from './teaser';
import {RecapMusic, type Scene} from './music';
import {getTexts, type ChapterId} from './texts';
import styles from './styles.module.css';

/*
 * Chaque case du 1er au 24 est dans un chapitre, dans l'ordre où le sujet est apparu.
 * `seconds` : la durée en x1, une minute en tout. La première fois, le récap démarre en x2 : 28,8 secondes,
 * soit 12 mesures de musique, puis le dashboard. Des multiples de 1,2 : les chapitres changent sur un temps. Elle donne aussi la longueur du trait dans la barre de progression,
 * et laisse à la démo du chapitre le temps d'aller au bout (voir STAGE_PACE).
 * `demos` : les cases qui s'ouvrent toutes seules, à la seconde `at` et pendant `for` secondes.
 */
interface Chapter {
  id: ChapterId;
  days: number[];
  seconds: number;
  stat?: number;
  /* `wide` : pas sur téléphone, où le détail cacherait la démo du chapitre. */
  demos?: {day: number; at: number; for: number; wide?: boolean}[];
}
const CHAPTERS: Chapter[] = [
  {id: 'captcha', days: [2, 5, 11], seconds: 8.4, demos: [{day: 2, at: 1.7, for: 5.3, wide: true}]},
  {id: 'welcome', days: [4, 14], seconds: 4.8},
  {id: 'logs', days: [6, 12], seconds: 4.8, stat: 5},
  {id: 'invites', days: [7, 15], seconds: 4.8, stat: 1000},
  {id: 'sanctions', days: [8, 9, 10, 24], seconds: 9.6, demos: [{day: 24, at: 1.9, for: 6.6}]},
  {id: 'scams', days: [13, 22], seconds: 4.8},
  {id: 'languages', days: [16], seconds: 3.6, stat: 30},
  {id: 'automod', days: [1, 3, 17, 19, 20, 21], seconds: 9.6, stat: 100, demos: [{day: 21, at: 1.9, for: 6.6}]},
  {id: 'backup', days: [18, 23], seconds: 7.2, stat: 500},
];
const SPEEDS = [1, 1.5, 2, 4];
const TOTAL = CHAPTERS.reduce((sum, c) => sum + c.seconds, 0);
const LAUNCHED_KEY = 'rp-recap-launched';
const BETA_URL = 'https://raidprotect.bot/beta';
const LAST = CHAPTERS.length + 1;
const DAYS = Array.from({length: 25}, (_, i) => i + 1);
/* Case → étape où elle s'ouvre. */
const STEP_OF: Record<number, number> = {25: LAST};
CHAPTERS.forEach((c, i) => c.days.forEach((d) => (STEP_OF[d] = i + 1)));

/* Déjà lancé une fois : on peut prendre son temps, l'accueil laisse choisir la vitesse et part de x1. */
function launchedBefore(): boolean {
  try {
    return localStorage.getItem(LAUNCHED_KEY) === '1';
  } catch {
    return false;
  }
}

function CountUp({to}: {to: number}) {
  const {i18n} = useDocusaurusContext();
  const duration = useRef(900 / usePace());
  const [n, setN] = useState(() => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? to : 0));
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration.current, 1);
      setN(Math.round(to * (1 - (1 - p) ** 3)));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [to]);
  /* Le nombre final, invisible, garde la place : rien ne bouge pendant que ça compte. */
  return (
    <span className={styles.count}>
      <span className={styles.countSize}>{to.toLocaleString(i18n.currentLocale)}</span>
      <span aria-hidden>{n.toLocaleString(i18n.currentLocale)}</span>
    </span>
  );
}

function Arrow({back}: {back?: boolean}) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={back ? 'M15 5l-7 7 7 7' : 'M5 12h14M13 6l6 6-6 6'} />
    </svg>
  );
}

function rememberLaunch() {
  try {
    localStorage.setItem(LAUNCHED_KEY, '1');
  } catch {
    /* Sans stockage, le récap repart comme la première fois. */
  }
}

/* `dashboard` : la fenêtre s'ouvre sur le dashboard, et une case y propose le récap. `sound` : ouverte par un geste, elle peut jouer la musique. */
export type RecapStart = 'intro' | 'dashboard';

export default function Recap({start, sound, onClose}: {start: RecapStart; sound: boolean; onClose: () => void}) {
  const {i18n} = useDocusaurusContext();
  const t = getTexts(i18n.currentLocale);
  const teaser = getTeaser(i18n.currentLocale);
  const {days} = getLocale(i18n.currentLocale);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(start === 'dashboard' ? LAST : 0);
  /* Le dashboard tant qu'on n'a pas lancé le récap. */
  const [preview, setPreview] = useState(start === 'dashboard');
  const [paused, setPaused] = useState(false);
  const [again, setAgain] = useState(launchedBefore);
  const [speed, setSpeed] = useState(again ? 1 : 2);
  const seconds = Math.round(TOTAL / speed / 5) * 5;
  const duration = (seconds < 60 ? seconds : seconds / 60).toLocaleString(i18n.currentLocale, {
    style: 'unit',
    unit: seconds < 60 ? 'second' : 'minute',
    unitDisplay: 'short',
  });
  /* L'avance attend tant qu'on survole l'écran, qu'on y clique ou qu'on lit le détail d'un jour. */
  const [hovered, setHovered] = useState(false);
  const [busy, setBusy] = useState(false);
  const [detail, setDetail] = useState<number | null>(null);
  /* Case ouverte par le récap lui-même. Une fois que la personne a pris la main, il n'en ouvre plus dans ce chapitre. */
  const [auto, setAuto] = useState<number | null>(null);
  const tookOver = useRef(false);
  const [panel, setPanel] = useState<{day: number; closing: boolean; turned?: boolean} | null>(null);
  /* Carte à ouvrir en arrivant dans le chapitre suivant. */
  const nextCard = useRef<number | null>(null);
  const cameByCard = useRef(false);
  /* L'instant exact où le chapitre devait finir. */
  const chapterEnd = useRef<number | null>(null);
  const [backwards, setBackwards] = useState(false);
  const musicRef = useRef<RecapMusic | null>(null);
  const settled = useRef(false);
  const [muted, setMuted] = useState(false);
  const [playing, setPlaying] = useState(false);
  /* L'accueil est silencieux : la musique part avec le récap, ou avec son bouton. */
  const [started, setStarted] = useState(start === 'dashboard' && sound);
  const audible = playing && started;
  useDialog(dialogRef, onClose);

  const go = useCallback((to: number) => setStep(Math.max(0, Math.min(LAST, to))), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setStep((s) => Math.min(LAST, s + 1));
      if (e.key === 'ArrowLeft') setStep((s) => Math.max(0, s - 1));
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    setHovered(false);
    setBusy(false);
    cameByCard.current = nextCard.current !== null;
    setDetail(nextCard.current);
    setAuto(null);
    setPanel(null);
    tookOver.current = nextCard.current !== null;
    nextCard.current = null;
    if (!(preview && sound)) settled.current = false;
    // Seul le changement de chapitre compte.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  /* Changer la durée en CSS ferait sauter la barre : on change la vitesse de l'animation en cours. */
  useEffect(() => {
    const fills = [...(dialogRef.current?.querySelectorAll('[data-fill]') ?? [])].flatMap((el) => el.getAnimations());
    fills.forEach((a) => a.updatePlaybackRate(speed));
    /* On rattrape le temps passé à changer de chapitre, sinon le récap prend du retard sur la musique. */
    if (chapterEnd.current !== null) {
      const late = Math.min(performance.now() - chapterEnd.current, 200);
      fills.forEach((a) => (a.currentTime = late * speed));
      chapterEnd.current = null;
    }
  }, [step, speed]);

  const chapter = CHAPTERS[step - 1];

  /* Tout ce qui bouge dans le chapitre suit la vitesse choisie. */
  const chapterRef = useRef<HTMLDivElement>(null);
  /* Les drapeaux sont prêts avant leur chapitre, pour s'afficher sans à-coup. Pas au lancement, où ils retarderaient le reste. */
  const nearFlags = step >= 3;
  useEffect(() => {
    if (nearFlags) i18n.locales.forEach((l) => (new Image().src = `/img/lang/${l}.svg`));
  }, [nearFlags, i18n.locales]);
  useEffect(() => {
    const root = chapterRef.current;
    if (!root || !chapter) return undefined;
    const pace = (a: Animation) => {
      const el = (a.effect as KeyframeEffect | null)?.target;
      if (!el || el === root) return;
      const rate = speed * (el.closest('[data-stage]') ? STAGE_PACE[chapter.id] ?? 1 : 1);
      /* La refixer en cours de route ferait sauter l'animation. */
      if (a.playbackRate !== rate) a.updatePlaybackRate(rate);
    };
    const onStart = (e: Event) => (e.target as Element).getAnimations({subtree: true}).forEach(pace);
    root.getAnimations({subtree: true}).forEach(pace);
    root.addEventListener('animationstart', onStart);
    root.addEventListener('transitionrun', onStart);
    return () => {
      root.removeEventListener('animationstart', onStart);
      root.removeEventListener('transitionrun', onStart);
    };
  }, [chapter, speed]);

  /* On lit l'avancement de la barre : la pause et la vitesse sont déjà prises en compte. */
  useEffect(() => {
    if (!chapter?.demos || speed > 2) {
      setAuto(null);
      return undefined;
    }
    const narrow = window.matchMedia('(max-width: 800px)').matches;
    const timer = window.setInterval(() => {
      const fill = dialogRef.current?.querySelector('[data-fill]')?.getAnimations()[0];
      if (!fill || tookOver.current) return;
      const at = (fill.effect?.getComputedTiming().progress ?? 0) * chapter.seconds;
      setAuto(chapter.demos?.find((d) => !(d.wide && narrow) && at >= d.at && at < d.at + d.for)?.day ?? null);
    }, 100);
    return () => window.clearInterval(timer);
  }, [chapter, speed]);

  const open = detail ?? auto;
  useEffect(() => {
    if (open !== null) {
      const byCard = cameByCard.current;
      cameByCard.current = false;
      setPanel((p) => ({day: open, closing: false, turned: byCard || (p !== null && !p.closing && p.day !== open)}));
      return undefined;
    }
    setPanel((p) => p && {...p, closing: true});
    const timer = window.setTimeout(() => setPanel(null), 320);
    return () => window.clearTimeout(timer);
  }, [open]);

  const scene: Scene = step === 0 ? 'intro' : step === LAST ? 'finale' : CHAPTERS[step - 1].id;
  const sceneRef = useRef(scene);
  sceneRef.current = scene;
  const startedRef = useRef(started);
  startedRef.current = started;

  useEffect(() => {
    if (step !== LAST) setPreview(false);
    if (step > 0 && !preview) setStarted(true);
  }, [step, preview]);

  useEffect(() => {
    if (muted) return undefined;
    const music = new RecapMusic(setPlaying);
    musicRef.current = music;
    if (startedRef.current) music.play(sceneRef.current);
    if (settled.current) music.skipToOutro();
    const onVisibility = () => (document.hidden ? music.suspend() : music.resume());
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      musicRef.current = null;
      music.close();
      setPlaying(false);
    };
  }, [muted]);

  useEffect(() => {
    if (!started && (scene === 'intro' || preview)) return;
    musicRef.current?.play(scene);
    if (scene === 'finale' && (settled.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches)) musicRef.current?.skipToOutro();
  }, [scene, started, preview]);
  useEffect(() => musicRef.current?.muffle(paused || detail !== null), [paused, detail, muted]);

  const onSettled = useCallback(() => {
    settled.current = true;
    musicRef.current?.skipToOutro();
  }, []);

  const toggleMusic = () => {
    setStarted(true);
    if (!audible && !muted) {
      musicRef.current?.resume();
      return;
    }
    setMuted(!muted);
  };
  /* D'une carte à l'autre, en passant d'un chapitre au suivant. Après la dernière, on arrive sur le dashboard. */
  const turnCard = (day: number, by: 1 | -1) => {
    if (!chapter) return;
    setBackwards(by < 0);
    const card = chapter.days[chapter.days.indexOf(day) + by];
    if (card) {
      tookOver.current = true;
      setHovered(false);
      setDetail(card);
      return;
    }
    nextCard.current = CHAPTERS[step - 1 + by]?.days.at(by < 0 ? -1 : 0) ?? null;
    go(step + by);
  };
  const wakeMusic = (e: React.SyntheticEvent) => {
    if (!(e.target as HTMLElement).closest('[data-music]')) musicRef.current?.resume();
  };
  const launch = () => {
    rememberLaunch();
    setMuted(false);
    go(1);
  };
  const replay = () => {
    setPaused(false);
    setAgain(true);
    setSpeed(1);
    go(0);
  };
  const closePanel = () => {
    tookOver.current = true;
    setHovered(false);
    setDetail(null);
    setAuto(null);
  };
  const showRecap = () => {
    setPreview(false);
    go(0);
  };
  const text = chapter && t.chapters[chapter.id];
  const playState = paused || hovered || busy || detail !== null ? 'paused' : 'running';
  const progress = (
    <div
      className={styles.progress}
      role="group"
      aria-label={t.progress}>
      {CHAPTERS.map((c, i) => {
        const label = t.chapters[c.id].title;
        return (
          <button
            key={c.id}
            type="button"
            className={i + 1 < step ? styles.segmentDone : styles.segment}
            style={{flexGrow: c.seconds}}
            aria-label={label}
            aria-current={i + 1 === step ? 'step' : undefined}
            title={label}
            onClick={() => {
              setPaused(false);
              go(i + 1);
            }}>
            <span className={styles.track}>
              {i + 1 === step && <span data-fill className={styles.segmentFill} style={{animationPlayState: playState}} />}
            </span>
          </button>
        );
      })}
    </div>
  );
  const finalActions = (
    <>
      <a className={styles.join} href={BETA_URL} target="_blank" rel="noopener noreferrer" onClick={() => musicRef.current?.leave('join')}>{t.finalJoin}</a>
      <Link
        className={styles.read}
        to={ARTICLE_URL}
        onClick={() => {
          musicRef.current?.leave('read');
          onClose();
        }}>
        {t.finalRead}
      </Link>
    </>
  );
  const premium = (
    <PremiumLinkCard
      title={t.support}
      className={styles.tilePremium}
      onClick={() => {
        musicRef.current?.leave('read');
        onClose();
      }}>
      {t.supportText}
    </PremiumLinkCard>
  );
  const release = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('[data-hold]')) return;
    setBusy(false);
    if (detail !== null || !(e.target as HTMLElement).closest('button, a')) closePanel();
  };
  const dayLabel = (n: number) => t.day.replace('{n}', String(n));

  return createPortal(
    <div data-recap className={styles.overlay} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={dialogRef} className={styles.dialog} role="dialog" aria-modal="true" aria-label={t.label} tabIndex={-1} onClick={release} onPointerDownCapture={wakeMusic} onKeyDownCapture={wakeMusic}>
        <header className={styles.top}>
          <div className={styles.doors} hidden={step === 0 || preview}>
            {DAYS.map((n) => {
              const at = STEP_OF[n];
              const emoji = n === 25 ? EMOJI.heart : days[n]?.emoji;
              return (
                <button
                  key={n}
                  type="button"
                  className={[styles.door, at <= step && styles.doorOpen, at === step && styles.doorNow].filter(Boolean).join(' ')}
                  onClick={() => go(at)}
                  aria-label={dayLabel(n)}
                  aria-current={at === step ? 'step' : undefined}
                  title={n < 25 ? days[n]?.title : undefined}>
                  <span className={styles.doorIn} aria-hidden>
                    {emoji && <img src={emojiUrl(emoji)} alt="" draggable={false} />}
                  </span>
                  <span className={styles.doorLeaf} aria-hidden>{n}</span>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            data-music
            className={audible ? styles.musicOn : styles.music}
            onClick={toggleMusic}
            aria-label={audible ? t.musicOff : t.musicOn}
            title={audible ? t.musicOff : t.musicOn}>
            <span className={styles.bars} aria-hidden><i /><i /><i /><i /></span>
          </button>
          <button type="button" className={styles.close} onClick={onClose} aria-label={t.close}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>

        <div key={step} className={styles.slide}>
          {step === 0 && (
            <div className={styles.intro}>
              <div className={styles.introCopy}>
                <h2 className={styles.hero}>{t.introTitle}</h2>
                <p className={styles.lead}>{again ? t.introAgain : t.introText}</p>
                <dl className={styles.stats}>
                  <div><dd><CountUp to={24} /></dd><dt>{t.statDays}</dt></div>
                  <div><dd>+<CountUp to={110} /></dd><dt>{t.statFeatures}</dt></div>
                  <div><dd><CountUp to={24} /></dd><dt>{t.statIdeas}</dt></div>
                </dl>
                {again && (
                  <div className={styles.speeds} role="radiogroup" aria-label={t.speed}>
                    <span aria-hidden>{t.speed}</span>
                    {SPEEDS.map((v) => (
                      <button key={v} type="button" role="radio" aria-checked={v === speed} onClick={() => setSpeed(v)}>
                        x{v.toLocaleString(i18n.currentLocale)}
                      </button>
                    ))}
                  </div>
                )}
                <div className={styles.introActions}>
                  <button type="button" className={styles.start} onClick={launch}>{t.start}<span className={styles.time}>{duration}</span><Arrow />
                    <Note />
                  </button>
                  <button type="button" className={styles.quiet} onClick={() => go(LAST)}>{t.skip}</button>
                </div>
              </div>
              <IntroCalendar days={days} />
            </div>
          )}

          {chapter && text && (
            <Pace.Provider value={speed}>
            <div
              key={step}
              ref={chapterRef}
              className={styles.chapter}
              {...(step === LAST - 1 && {
                'data-fill': true,
                'data-last': true,
                style: {'--seconds': `${chapter.seconds}s`, animationPlayState: playState} as React.CSSProperties,
              })}>
              <div className={styles.copyWrap}>
              <div className={styles.copy} inert={panel !== null && !panel.closing}>
                <h2 className={styles.title}>{text.title}</h2>
                <p className={styles.lead}>{text.text}</p>
                {chapter.stat && text.stat && (
                  <p className={styles.stat}><strong><CountUp to={chapter.stat} /></strong><span>{text.stat}</span></p>
                )}
                <ul className={styles.dayList}>
                  {chapter.days.map((n) => (
                    <li key={n}>
                      <button
                        type="button"
                        data-hold
                        className={styles.dayButton}
                        data-day={n}
                        aria-expanded={open === n}
                        aria-label={`${dayLabel(n)} : ${days[n]?.title}`}
                        onClick={() => {
                          tookOver.current = true;
                          setDetail(n);
                        }}>
                        <span className={styles.dayDoor} aria-hidden>
                          <img src={emojiUrl(days[n]?.emoji ?? EMOJI.calendar)} alt="" draggable={false} />
                          <span className={styles.dayLeaf}>{n}</span>
                        </span>
                        <span className={styles.dayTitle}>{days[n]?.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
                {panel && (
                  <DayPanel
                    key={panel.day}
                    day={panel.day}
                    content={days[panel.day]}
                    date={dayLabel(panel.day)}
                    previous={t.previous}
                    close={t.close}
                    next={t.next}
                    closing={panel.closing}
                    turned={panel.turned ? (backwards ? 'back' : 'forward') : undefined}
                    onHold={() => !panel.closing && setDetail(panel.day)}
                    onHover={setHovered}
                    onClose={closePanel}
                    onPrevious={panel.day === CHAPTERS[0].days[0] ? undefined : () => turnCard(panel.day, -1)}
                    onNext={() => turnCard(panel.day, 1)}
                  />
                )}
              </div>
              <div className={styles.stageWrap}>
                <div
                  data-stage
                  className={styles.stage}
                  data-hold={detail === null || undefined}
                  onPointerMove={(e) => e.pointerType === 'mouse' && (e.movementX !== 0 || e.movementY !== 0) && setHovered(true)}
                  onPointerLeave={() => setHovered(false)}
                  onClick={() => setBusy(true)}>
                  <Stage id={chapter.id} speed={speed} />
                </div>
              </div>
            </div>
            </Pace.Provider>
          )}

          {step === LAST && <Finale t={t} actions={finalActions} premium={premium} onSettled={onSettled} still={preview && sound} onRecap={preview ? showRecap : undefined} />}
        </div>

        <footer
          className={styles.nav}
          hidden={step === 0}
          style={{'--seconds': `${chapter?.seconds ?? 7}s`} as React.CSSProperties}>
          {chapter && (
            <>
              <button type="button" className={styles.quiet} onClick={() => go(LAST)}>{t.skip}</button>
              {progress}
              <button type="button" className={styles.round} data-speed={speed} aria-label={`${t.speed} x${speed.toLocaleString(i18n.currentLocale)}`} onClick={() => setSpeed(SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length])}>x{speed.toLocaleString(i18n.currentLocale)}</button>
              <button type="button" className={styles.round} onClick={() => setPaused(!paused)} aria-label={paused ? t.play : t.pause}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
                  {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h4v14H7zM13 5h4v14h-4z" />}
                </svg>
              </button>
              <button type="button" className={styles.round} onClick={() => go(step - 1)} aria-label={t.previous}>
                <Arrow back />
              </button>
              <button type="button" className={styles.next} onClick={() => go(step + 1)}>
                <span
                  key={step}
                  data-fill
                  className={styles.fill}
                  style={{animationPlayState: playState}}
                  onAnimationEnd={(e) => {
                    const a = e.currentTarget.getAnimations()[0];
                    const end = Number(a?.startTime) + Number(a?.effect?.getComputedTiming().endTime) / speed;
                    chapterEnd.current = Number.isFinite(end) ? end : null;
                    go(step + 1);
                  }}
                  aria-hidden
                />
                <span className={styles.nextLabel}>{t.next}<Arrow /></span>
              </button>
            </>
          )}
          {step === LAST && preview && (
            <>
              <button type="button" className={`${styles.quiet} ${styles.toRecap}`} onClick={showRecap}>{teaser.cta}</button>
              <div className={`${styles.navActions} ${styles.preview}`}>{finalActions}</div>
              <button type="button" className={`${styles.quiet} ${styles.leave}`} onClick={onClose}>{t.skip}</button>
            </>
          )}
          {step === LAST && !preview && (
            <>
              <button type="button" className={styles.quiet} aria-label={t.replay} onClick={replay}>
                <span className={styles.replayText}>{t.replay}</span>
                <svg className={styles.replayIcon} viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M4 4v6h6M4.6 15a8 8 0 1 0 .9-7.5L4 10" />
                </svg>
              </button>
              {progress}
              <div className={styles.navActions}>{finalActions}</div>
            </>
          )}
        </footer>
      </div>
    </div>,
    document.body,
  );
}
