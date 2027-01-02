import {useMemo} from 'react';
import {useHistory} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

/** Le serveur redirige `/en/` vers `/en`, mais Docusaurus garde toujours le slash du baseUrl. */
export function stripHomeSlash(pathname: string): string {
  return pathname === '/' ? pathname : pathname.replace(/\/$/, '');
}

/** Chemin de la même page dans une autre langue, que l'accueil courant soit `/en` ou `/en/`. */
export function pathInLocale(pathname: string, currentBase: string, targetBase: string): string {
  const suffix = pathname.startsWith(currentBase) ? pathname.slice(currentBase.length) : '';
  return stripHomeSlash(targetBase + suffix);
}

/** Retire le slash de l'accueil dans tous les liens et navigations du routeur. */
export function useCleanHomeUrls(): void {
  const history = useHistory();
  const {siteConfig: {baseUrl}} = useDocusaurusContext();

  useMemo(() => {
    if (baseUrl === '/') return;
    const home = stripHomeSlash(baseUrl);
    const clean = (to: any) => {
      if (typeof to === 'string') {
        return to.replace(/^[^?#]*/, (path) => (path === baseUrl ? home : path));
      }
      return to.pathname === baseUrl ? {...to, pathname: home} : to;
    };
    const {push, replace, createHref} = history;
    const samePage = (to: any) => createHref(typeof to === 'string' ? {pathname: to} : to) === createHref(history.location);
    history.createHref = (to) => createHref(clean(to));
    history.replace = (to: any, state?: any) => replace(clean(to), state);
    history.push = (to: any, state?: any) => {
      const target = clean(to);
      (samePage(target) ? replace : push)(target, state);
    };
  }, [history, baseUrl]);
}
