import React, {type ReactNode, useEffect} from 'react';
import {translate} from '@docusaurus/Translate';
import {PageMetadata} from '@docusaurus/theme-common';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import NotFoundContent from '@theme/NotFound/Content';

/**
 * L'hébergeur sert la page 404 française pour toute adresse inconnue, même sous /en/ :
 * on rejoint alors la page 404 de la langue de l'adresse.
 */
function useLocalizedNotFound(): void {
  const {
    i18n: {currentLocale, defaultLocale, locales},
  } = useDocusaurusContext();
  useEffect(() => {
    if (currentLocale !== defaultLocale) return;
    const [, locale, ...rest] = window.location.pathname.split('/');
    if (locale === defaultLocale || !locales.includes(locale)) return;
    // Déjà sur la page 404 de la langue : elle n'a pas été trouvée, on ne boucle pas.
    if (/^404(\.html)?$/.test(rest.join('/'))) return;
    window.location.replace(`/${locale}/404`);
  }, [currentLocale, defaultLocale, locales]);
}

export default function Index(): ReactNode {
  useLocalizedNotFound();
  const title = translate({
    id: 'theme.NotFound.title',
    message: 'Page Not Found',
  });
  return (
    <>
      <PageMetadata title={title} />
      <Layout>
        <NotFoundContent />
      </Layout>
    </>
  );
}
