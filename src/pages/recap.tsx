import React, {useEffect, type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import {useHistory, useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import {getTexts} from '@site/src/components/AdventCalendar/recap/texts';

/* Lien court à partager : raidprotect.bot/recap ouvre le récap sur l'accueil.
 * Sa carte Discord est dans plugins/social-preview/component-embed.js. */
export default function RecapLink(): ReactNode {
  const {i18n} = useDocusaurusContext();
  const t = getTexts(i18n.currentLocale);
  const history = useHistory();
  const {search} = useLocation();
  const home = useBaseUrl('/');
  const image = useBaseUrl('/img/advent/recap.webp', {absolute: true});

  useEffect(() => history.replace(`${home}${search}#recap`), [history, home, search]);

  return (
    <Layout title={t.introTitle} description={t.introText}>
      <Head>
        <meta name="robots" content="noindex" />
        <meta property="og:image" content={image} />
        <meta name="twitter:image" content={image} />
      </Head>
      <main style={{minHeight: '100vh'}} />
    </Layout>
  );
}
