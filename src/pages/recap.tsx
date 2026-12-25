import React, {useEffect, type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import {useHistory, useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import {getTeaser} from '@site/src/components/AdventCalendar/recap/teaser';

const banner: string = require('@site/blog/4.0.0/assets/rp-dashboard-update.webp').default;

/* Lien court à partager : raidprotect.bot/recap ouvre le récap sur l'accueil. */
export default function RecapLink(): ReactNode {
  const {i18n} = useDocusaurusContext();
  const teaser = getTeaser(i18n.currentLocale);
  const history = useHistory();
  const {search} = useLocation();
  const home = useBaseUrl('/');
  const image = useBaseUrl(banner, {absolute: true});

  useEffect(() => history.replace(`${home}${search}#recap`), [history, home, search]);

  return (
    <Layout title={teaser.title} description={teaser.embedText}>
      <Head>
        <meta name="robots" content="noindex" />
        <meta property="og:image" content={image} />
        <meta name="twitter:image" content={image} />
      </Head>
      <main style={{minHeight: '100vh'}} />
    </Layout>
  );
}
