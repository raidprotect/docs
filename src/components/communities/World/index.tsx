import React, {useEffect, useRef, type ComponentType, type CSSProperties, type ReactNode} from 'react';
import clsx from 'clsx';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import {translate} from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useInviteUrl} from '@site/src/utils/useInviteUrl';
import {forLocale, type Server} from '@site/src/data/servers';
import Rich from '@site/src/components/AdventCalendar/Rich';
import CommunityTabs from '@site/src/components/communities/CommunityTabs';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import styles from './styles.module.css';

export type World = {
  /** Fin de l'adresse de la page. */
  id: string;
  /** Onglet allumé, pour une page qui n'a pas le sien. */
  tab?: string;
  /** Habillage : forme des boutons, des cartes et des panneaux. */
  look: 'video' | 'pixel' | 'toy' | 'block';
  Scene: ComponentType<{small?: boolean}>;
  metaTitle: string;
  metaDescription: string;
  title: string;
  text: string;
  serversTitle: string;
  servers: Parameters<typeof forLocale>[0];
  storyTitle: string;
  storyText: string;
  story: {feature: string; /** Fichier de `static/img/icons`. */ icon: string; tone: string; title: string; text: string; Mockup: ComponentType}[];
  faqTitle: string;
  faq: [question: string, answer: string][];
  finalTitle: string;
  finalText: string;
  /** Pages plus précises, présentées avant les questions. */
  games?: {title: string; list: {to: string; look: 'toy' | 'block'; Scene: World['Scene']; name: string; text: string}[]};
  /** Mention légale, sous le dernier bloc. */
  note?: string;
};

/** Assez de copies pour couvrir un très grand écran pendant la boucle. */
const COPIES = 3;
/** En dessous, les cartes restent en place : la boucle montrerait plusieurs fois la même. */
const LOOP_FROM = 6;
const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*`]/g, '');

/** Garde « : », « ? » et les guillemets collés au mot voisin. */
const glue = (text: string) => text.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');

/** Chaque carte recule et s'assombrit à mesure que la suivante la recouvre. */
function useStack() {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const cards = [...(ref.current?.children ?? [])] as HTMLElement[];
      const tops = cards.map((card) => card.getBoundingClientRect().top);
      cards.forEach((card, i) => {
        let cover = 1 - (tops[i + 1] - tops[i]) / card.offsetHeight;
        /* Rien ne passe devant la dernière : elle recule quand la pile s'en va. */
        if (i === cards.length - 1) {
          const {position, top} = getComputedStyle(card);
          cover = position === 'sticky' ? (parseFloat(top) - tops[i]) / (card.offsetHeight * 0.6) : 0;
        }
        card.style.setProperty('--cover', Math.max(0, Math.min(1, cover)).toFixed(3));
      });
    };
    const onScroll = () => (raf ||= requestAnimationFrame(update));
    window.addEventListener('scroll', onScroll, {passive: true});
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return ref;
}

/** Page d'une communauté : même plan partout, seuls le décor et l'histoire changent. */
export default function CommunityWorld({world}: {world: World}): ReactNode {
  const {siteConfig: {url}, i18n: {currentLocale, defaultLocale}} = useDocusaurusContext();
  const {Scene} = world;
  const stack = useStack();
  const invite = useInviteUrl();
  const add = translate({id: 'communities.world.add', message: 'Ajouter RaidProtect'});
  const servers = forLocale(world.servers, currentLocale);
  const loop = servers.length >= LOOP_FROM;
  const kinds: Record<NonNullable<Server['kind']>, string> = {
    game: translate({id: 'communities.world.kind.game', message: 'Jeu officiel'}),
    gameServer: translate({id: 'communities.world.kind.gameServer', message: 'Serveur de jeu'}),
    minecraft: translate({id: 'communities.world.kind.minecraft', message: 'Serveur Minecraft'}),
    creator: translate({id: 'communities.world.kind.creator', message: 'Créateur'}),
    esport: translate({id: 'communities.world.kind.esport', message: 'Équipe e-sport'}),
    community: translate({id: 'communities.world.kind.community', message: 'Communauté de joueurs'}),
    tool: translate({id: 'communities.world.kind.tool', message: 'Outil pour créer des jeux'}),
  };
  const badges = {
    verified: translate({id: 'communities.world.badge.verified', message: 'Vérifié par Discord'}),
    partner: translate({id: 'communities.world.badge.partner', message: 'Partenaire Discord'}),
  };
  /* Inutile de répéter la même mention sur toutes les cartes. */
  const showKind = new Set(servers.map((s) => s.kind)).size > 1;
  const home = `${url}${currentLocale === defaultLocale ? '' : `/${currentLocale}`}`;
  const page = `${home}/communities/${world.id}`;
  const common = {inLanguage: currentLocale, about: {'@id': `${url}/#software`}};
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {'@type': 'WebPage', '@id': page, url: page, name: world.metaTitle, description: world.metaDescription, isPartOf: {'@id': `${url}/#website`}, ...common},
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'RaidProtect', item: home === url ? `${url}/` : home},
          {'@type': 'ListItem', position: 2, name: world.metaTitle, item: page},
        ],
      },
      {'@type': 'FAQPage', '@id': `${page}#faq`, ...common, mainEntity: world.faq.map(([q, a]) => ({'@type': 'Question', name: q, acceptedAnswer: {'@type': 'Answer', text: plain(a)}}))},
    ],
  };

  return (
    <Layout title={world.metaTitle} description={world.metaDescription}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
      </Head>
      <main className={clsx(styles.page, styles[world.look])}>
        <section className={clsx(styles.container, styles.hero)}>
          <div>
            <CommunityTabs activeId={world.tab ?? world.id} className={styles.tabs} />
            <h1>{glue(world.title)}</h1>
            <p>{world.text}</p>
            <div className={styles.actions}>
              <a href={invite} target="_blank" rel="noopener noreferrer" className={styles.button}>{add}</a>
              <a href="#story" className={clsx(styles.button, styles.dark)}>{translate({id: 'communities.world.more', message: 'Voir la protection'})}</a>
            </div>
          </div>
          <Scene />
        </section>

        <section className={styles.servers} aria-labelledby="servers">
          <div className={styles.container}>
            <h2 id="servers" className={styles.small}>{glue(world.serversTitle)}</h2>
          </div>
          <div className={clsx(styles.track, !loop && styles.still)} style={{'--time': `${servers.length * 5}s`, '--shift': `${-100 / COPIES}%`} as CSSProperties}>
            {Array.from({length: loop ? COPIES : 1}, (_, copy) => (
              <ul key={copy} aria-hidden={copy > 0 || undefined} data-search-ignore={copy > 0 || undefined}>
                {servers.map((server, i) => {
                  const body = (
                    <>
                      <span className={styles.thumb}>
                        <img src={server.banner ?? server.icon} alt="" className={clsx(!server.banner && styles.blur)} width={560} height={315} loading="lazy" />
                      </span>
                      <span className={clsx(styles.icon, world.look === 'video' && server.platforms && styles[server.platforms])}><img src={server.icon} alt="" width={64} height={64} loading="lazy" /></span>
                      <span className={styles.name}>
                        <b>{server.name}</b>
                        {server.badge && (
                          <img
                            src={server.badge === 'verified' ? '/img/icons/serverBadgeVerified.svg' : '/img/icons/serverBadgePartner.svg'}
                            alt={badges[server.badge]}
                            title={badges[server.badge]}
                            width={20}
                            height={20}
                          />
                        )}
                      </span>
                      {showKind && server.kind && <span>{kinds[server.kind]}</span>}
                      <span>{translate({id: 'servers.memberCount', message: '{count} membres'}, {count: server.members.toLocaleString(currentLocale)})}</span>
                    </>
                  );
                  return (
                    <li key={server.name} style={{'--tone': server.tone, '--tilt': `${108 + ((i * 37) % 50)}deg`, '--cut': `${54 + ((i * 7) % 10)}%`} as CSSProperties}>
                      {server.href
                        ? <a href={server.href} target="_blank" rel="noopener noreferrer" tabIndex={copy > 0 ? -1 : undefined}>{body}</a>
                        : <div>{body}</div>}
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>
        </section>

        <section id="story" className={styles.container}>
          <div className={styles.head}>
            <h2>{glue(world.storyTitle)}</h2>
            <p>{world.storyText}</p>
          </div>
          <ol ref={stack} className={styles.story}>
            {world.story.map(({feature, icon, tone, title, text, Mockup}, i) => (
              <li key={feature} style={{'--tone': tone, '--i': i, '--icon': `url(/img/icons/${icon}.svg)`} as CSSProperties}>
                <div>
                  <i className={styles.token} aria-hidden="true" />
                  <h3>{feature}{' '}<span>{glue(title)}</span></h3>
                  <p><Rich text={text} /></p>
                  {world.look === 'toy' && <strong className={styles.price}>{translate({id: 'premium.tier.free.price', message: 'Gratuit'})}</strong>}
                </div>
                <div className={clsx(styles.stage, styles.window)} data-search-ignore><div><Mockup /></div></div>
              </li>
            ))}
          </ol>
        </section>

        <section className={clsx(styles.container, styles.setup)}>
          <div>
            <h2>{translate({id: 'communities.world.setup.title', message: 'Essayez l’installation ici'})}</h2>
            <p><Rich text={translate({id: 'communities.world.setup.text', message: 'C’est le vrai assistant [`/setup`](/docs/setup) : cliquez dedans. Il coche les protections conseillées pour votre serveur et ne crée rien avant votre accord.'})} /></p>
            <a href={invite} target="_blank" rel="noopener noreferrer" className={styles.button}>{translate({id: 'communities.world.setup.cta', message: 'Le faire sur mon serveur'})}</a>
          </div>
          <div className={styles.stage} data-search-ignore><Settings start="setup:0" /></div>
        </section>

        {world.games && (
          <section className={styles.container}>
            <h2>{glue(world.games.title)}</h2>
            <div className={styles.games}>
              {world.games.list.map(({to, look, Scene: Preview, name, text}) => (
                <div key={to}>
                  <Link to={to} className={clsx(styles.game, styles[look])}>
                    <div><Preview small /></div>
                    <h3>{name}</h3>
                    <p>{text}</p>
                  </Link>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className={clsx(styles.container, styles.faq)} aria-labelledby="faq">
          <h2 id="faq">{glue(world.faqTitle)}</h2>
          <div>
            {world.faq.map(([q, a]) => (
              <details key={q}>
                <summary>{glue(q)}</summary>
                <p><Rich text={a} /></p>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.container}>
          <div className={styles.final}>
            <div>
              <h2>{glue(world.finalTitle)}</h2>
              <p>{world.finalText}</p>
              <div className={styles.actions}>
                <a href={invite} target="_blank" rel="noopener noreferrer" className={clsx(styles.button, styles.light)}>{add}</a>
                <Link to="/premium" className={clsx(styles.button, styles.gold)}>{translate({id: 'communities.world.premium', message: 'Voir le Premium'})}</Link>
              </div>
            </div>
            <Scene small />
          </div>
          {world.note && <p className={styles.note}>{world.note}</p>}
        </section>
      </main>
    </Layout>
  );
}
