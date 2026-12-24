import React, {type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useDoc} from '@docusaurus/plugin-content-docs/client';

/** JSON-LD TechArticle d'une page de doc, tiré de ses métadonnées : titre, description, langue et date. */
export default function DocSchema(): ReactNode {
  const {metadata} = useDoc();
  const {siteConfig, i18n} = useDocusaurusContext();
  const url = siteConfig.url + metadata.permalink;
  const organization = {'@id': `${siteConfig.url}/#organization`};
  const ld = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `${url}#article`,
    headline: metadata.title,
    description: metadata.description,
    inLanguage: i18n.currentLocale,
    mainEntityOfPage: url,
    author: organization,
    publisher: organization,
    ...(metadata.lastUpdatedAt ? {dateModified: new Date(metadata.lastUpdatedAt).toISOString()} : {}),
  }).replace(/</g, '\\u003c');

  return (
    <Head>
      <script type="application/ld+json">{ld}</script>
    </Head>
  );
}
