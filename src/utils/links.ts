/**
 * Construit une URL vers un endpoint de redirection du domaine (ex: `/invite`,
 * `/appointment`) en préservant la locale courante.
 *
 * Ces chemins ne sont pas des pages du site Docusaurus : ce sont des règles de
 * redirection gérées côté domaine, qui existent pour chaque langue. On préfixe
 * donc par la locale courante, sauf pour la langue par défaut (fr) qui n'a pas
 * de préfixe — exactement comme les liens internes localisés du site.
 *
 * @param siteUrl URL absolue du site (siteConfig.url), sans slash final.
 * @param currentLocale Locale active (siteConfig i18n.currentLocale).
 * @param defaultLocale Locale par défaut (i18n.defaultLocale).
 * @param path Chemin commençant par un slash, ex: `/invite`.
 */
export function localizedRedirectUrl(
  siteUrl: string,
  currentLocale: string,
  defaultLocale: string,
  path: string,
): string {
  const prefix = currentLocale === defaultLocale ? '' : `/${currentLocale}`;
  return `${siteUrl}${prefix}${path}`;
}

/** Langues qui ont leur propre règle `/<langue>/appointment` côté domaine. */
const APPOINTMENT_LOCALES = ['fr', 'en', 'de', 'es', 'pt', 'it', 'tr', 'vi', 'ja', 'zh-CN', 'zh-TW'];

/** Prise de rendez-vous : une langue sans règle propre mène au rendez-vous anglais. */
export function localizedAppointmentUrl(
  siteUrl: string,
  currentLocale: string,
  defaultLocale: string,
): string {
  const locale = APPOINTMENT_LOCALES.includes(currentLocale) ? currentLocale : 'en';
  return localizedRedirectUrl(siteUrl, locale, defaultLocale, '/appointment');
}

/** Vrai dans la documentation, page des commandes comprise. */
export function isDocsPath(pathname: string, baseUrl: string): boolean {
  return /^(docs|commands)(\/|$)/.test(pathname.slice(baseUrl.length));
}

/**
 * Source transmise au lien d'invitation (`/invite?from=…`) : `docs`, `site`, ou la page
 * et la langue pour les pages de communauté (`gaming-en`, `minecraft-fr`, `creators-de`).
 */
export function inviteSource(pathname: string, baseUrl: string, locale: string): string {
  const community = /^communities\/([\w-]+)/.exec(pathname.slice(baseUrl.length))?.[1];
  if (community) return `${community === 'games' ? 'gaming' : community}-${locale}`;
  return isDocsPath(pathname, baseUrl) ? 'docs' : 'site';
}

type UrlsMap = Record<string, Record<string, string>>;

/**
 * Localise un item de navbar dont le `to` est une clé de `customFields.urls`
 * (ex: `main`, `invite`) : remplace la clé par l'URL de la locale courante.
 *
 * Renvoie une copie (pas de mutation de l'objet de config, partagé entre les
 * rendus desktop et mobile). Pour un chemin interne, on cadre l'état « actif »
 * sur l'URL exacte (sinon un `to="/"` matcherait toutes les routes) ; pour une
 * URL absolue (lien externe, ex: redirection de domaine), pas d'état actif.
 * `invite` reçoit en plus la source de la page (voir `inviteSource`).
 */
export function localizeNavbarItemUrl<T>(
  item: T,
  urls: UrlsMap,
  currentLocale: string,
  source: string,
): T {
  const key = (item as {to?: string}).to;
  if (!key || !urls[key]) {
    return item;
  }
  const url = urls[key][currentLocale] ?? key;
  const resolved = key === 'invite' ? `${url}?from=${source}` : url;
  const next = {...item, to: resolved} as T & {activeBaseRegex?: string};
  if (resolved.startsWith('/')) {
    const escaped = resolved
      .replace(/\/$/, '')
      .replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    next.activeBaseRegex = `^${escaped || ''}/?$`;
  }
  return next;
}
