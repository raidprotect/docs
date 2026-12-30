import React, {type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useBlogPost, useBlogPostStructuredData} from '@docusaurus/plugin-content-blog/client';
import BannerPreload from '@site/src/components/blog/BannerPreload';

type Person = {image?: string};

/** JSON-LD BlogPosting de Docusaurus, complété : langue, éditeur, date de mise à jour et image de repli. */
export default function BlogPostStructuredData(): ReactNode {
  const base = useBlogPostStructuredData();
  const {frontMatter, assets} = useBlogPost();
  const {
    siteConfig: {url: siteUrl},
    i18n: {currentLocale},
  } = useDocusaurusContext();

  const updated = frontMatter.last_update?.date;
  const absolute = (person: Person): Person =>
    person.image?.startsWith('/') ? {...person, image: siteUrl + person.image} : person;
  const authors = [base.author].flat() as Person[];

  const ld = JSON.stringify({
    ...base,
    inLanguage: currentLocale,
    dateModified: updated ? new Date(updated).toISOString() : base.datePublished,
    author: authors.map(absolute),
    publisher: {'@id': `${siteUrl}/#organization`},
    image: base.image ?? `${siteUrl}/img/og/default.png`,
  }).replace(/</g, '\\u003c');

  return (
    <>
      <Head>
        <script type="application/ld+json">{ld}</script>
      </Head>
      <BannerPreload image={assets.image} />
    </>
  );
}
