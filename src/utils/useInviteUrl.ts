import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {inviteSource, localizedRedirectUrl} from './links';

/** Lien d'ajout du bot dans la langue courante, avec la source : `docs` dans la documentation, `site` ailleurs. */
export function useInviteUrl(): string {
  const {pathname} = useLocation();
  const {
    siteConfig: {url, baseUrl},
    i18n: {currentLocale, defaultLocale},
  } = useDocusaurusContext();
  return localizedRedirectUrl(url, currentLocale, defaultLocale, `/invite?from=${inviteSource(pathname, baseUrl)}`);
}
