import React, {useState, type ReactNode} from 'react';
import {useHistory} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import {LEARN_ARTICLES, LEARN_GROUPS, type LearnEntry} from '@site/src/components/learn/registry';
import Thumb from '@site/src/components/learn/Thumb';
import shared from '@site/src/components/landing/styles/shared.module.css';
import styles from './learn.module.css';

/* Hub du glossaire « Learn » : point d'entrée listant les articles pédagogiques
 * sur la sécurité Discord. Relie les articles au reste du site (évite les pages
 * orphelines) et sert de page de catégorie pour le référencement. */

const normalize = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

function Cards({entries, featured}: {entries: LearnEntry[]; featured?: boolean}): ReactNode {
  return (
    <ul className={clsx(styles.grid, featured && styles.featured)}>
      {entries.map((entry) => (
        <li key={entry.slug}>
          <Link to={`/learn/${entry.slug}`} className={styles.card}>
            <Thumb slug={entry.slug} className={styles.thumb} />
            <span className={styles.cardBody}>
              <span className={styles.cardTerm}>{entry.term}</span>
              <span className={styles.cardTeaser}>{entry.teaser}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function LearnHub(): ReactNode {
  const [query, setQuery] = useState('');
  const history = useHistory();
  const searchPage = useBaseUrl('/search');
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const results = LEARN_ARTICLES.filter((entry) => {
    const text = normalize(`${entry.term} ${entry.teaser} ${entry.slug}`);
    return words.every((word) => text.includes(word));
  });
  const siteSearch = `/search?q=${encodeURIComponent(query.trim())}`;
  const searchLabel = translate({id: 'learn.hub.search', message: 'Rechercher un article'});

  return (
    <Layout
      title={translate({
        id: 'learn.hub.metaTitle',
        message: 'Learn : le glossaire de la sécurité Discord',
        description: 'Learn hub meta title',
      })}
      description={translate({
        id: 'learn.hub.metaDescription',
        message:
          "Comprendre les menaces Discord (raid, nuke, self-bot, phishing…) et comment protéger votre serveur. Le glossaire clair et sans jargon de RaidProtect.",
        description: 'Learn hub meta description',
      })}>
      <main className={clsx(shared.landing, styles.page)}>
        <div className={shared.container}>
          <header className={styles.header}>
            <div>
            <h1 className={styles.title}>
              <Translate id="learn.hub.title" description="Learn hub title">
                Comprendre la sécurité de votre serveur Discord
              </Translate>
            </h1>
            <p className={styles.intro}>
              <Translate id="learn.hub.intro" description="Learn hub intro">
                Raid, nuke, self-bot, phishing… Ces mots reviennent souvent et
                sont facilement confondus. On les explique simplement, avec les
                bons réflexes pour protéger votre communauté.
              </Translate>
            </p>
              <form
                className={styles.search}
                role="search"
                action={searchPage}
                onSubmit={(event) => {
                  event.preventDefault();
                  if (words.length && !results.length) history.push(`${searchPage}?q=${encodeURIComponent(query.trim())}`);
                }}>
                <img src="/img/icons/iconSearch.svg" alt="" width={20} height={20} />
                <input
                  type="search"
                  name="q"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={searchLabel}
                  aria-label={searchLabel}
                  autoComplete="off"
                />
              </form>
            </div>
            <div className={styles.fan} aria-hidden="true">
              {['discord-raid', 'captcha-discord', 'discord-scams'].map((slug) => (
                <Thumb key={slug} slug={slug} className={styles.fanCard} />
              ))}
            </div>
          </header>

          {words.length > 0 && (
            <section className={styles.results}>
              <p className={styles.groupText} role="status">
                {results.length === 0 && (
                  <>
                    <Translate id="learn.hub.search.none">Aucun article ne correspond.</Translate>{' '}
                  </>
                )}
                <Link to={siteSearch} className={styles.siteSearch}>
                  <Translate id="learn.hub.search.site" values={{query: query.trim()}}>
                    {'Chercher « {query} » sur tout le site'}
                  </Translate>
                </Link>
              </p>
              <Cards entries={results} />
            </section>
          )}
          {words.length === 0 && LEARN_GROUPS.map((group) => (
            <section key={group.id} className={styles.group}>
              <h2 className={styles.groupTitle}>{group.title}</h2>
              <p className={styles.groupText}>{group.text}</p>
              <Cards featured entries={LEARN_ARTICLES.filter((entry) => entry.group === group.id)} />
            </section>
          ))}
        </div>
      </main>
    </Layout>
  );
}
