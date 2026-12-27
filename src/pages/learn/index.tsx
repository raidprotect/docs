import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import {LEARN_ARTICLES, LEARN_GROUPS} from '@site/src/components/learn/registry';
import Thumb from '@site/src/components/learn/Thumb';
import shared from '@site/src/components/landing/styles/shared.module.css';
import styles from './learn.module.css';

/* Hub du glossaire « Learn » : point d'entrée listant les articles pédagogiques
 * sur la sécurité Discord. Relie les articles au reste du site (évite les pages
 * orphelines) et sert de page de catégorie pour le référencement. */

export default function LearnHub(): ReactNode {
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
            </div>
            <div className={styles.fan} aria-hidden="true">
              {['discord-raid', 'captcha-discord', 'discord-scams'].map((slug) => (
                <Thumb key={slug} slug={slug} className={styles.fanCard} />
              ))}
            </div>
          </header>

          {LEARN_GROUPS.map((group) => (
            <section key={group.id} className={styles.group}>
              <h2 className={styles.groupTitle}>{group.title}</h2>
              <p className={styles.groupText}>{group.text}</p>
              <ul className={styles.grid}>
                {LEARN_ARTICLES.filter((entry) => entry.group === group.id).map((entry) => (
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
            </section>
          ))}
        </div>
      </main>
    </Layout>
  );
}
