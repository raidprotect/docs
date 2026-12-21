import React, {type ReactNode, useEffect, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useLocation} from '@docusaurus/router';
import styles from './styles.module.css';

// Écrit dans la langue proposée : le visiteur doit comprendre la suggestion avant de changer.
const MESSAGES: Record<string, [view: string, close: string]> = {
  en: ['View this page in English', 'Close'],
  de: ['Diese Seite auf Deutsch ansehen', 'Schließen'],
  es: ['Ver esta página en español', 'Cerrar'],
  pt: ['Ver esta página em português', 'Fechar'],
  it: ['Visualizza questa pagina in italiano', 'Chiudi'],
  tr: ['Bu sayfayı Türkçe görüntüle', 'Kapat'],
  vi: ['Xem trang này bằng tiếng Việt', 'Đóng'],
  ja: ['このページを日本語で見る', '閉じる'],
  'zh-CN': ['以简体中文查看此页面', '关闭'],
  'zh-TW': ['以繁體中文檢視此頁面', '關閉'],
  id: ['Lihat halaman ini dalam bahasa Indonesia', 'Tutup'],
  cs: ['Zobrazit tuto stránku v češtině', 'Zavřít'],
  da: ['Se denne side på dansk', 'Luk'],
  hr: ['Prikaži ovu stranicu na hrvatskom', 'Zatvori'],
  lt: ['Žiūrėti šį puslapį lietuviškai', 'Uždaryti'],
  hu: ['Az oldal megtekintése magyarul', 'Bezárás'],
  nl: ['Deze pagina in het Nederlands bekijken', 'Sluiten'],
  no: ['Se denne siden på norsk', 'Lukk'],
  pl: ['Zobacz tę stronę po polsku', 'Zamknij'],
  ro: ['Vezi această pagină în română', 'Închide'],
  fi: ['Näytä tämä sivu suomeksi', 'Sulje'],
  sv: ['Visa den här sidan på svenska', 'Stäng'],
  ko: ['이 페이지를 한국어로 보기', '닫기'],
  ru: ['Открыть эту страницу на русском', 'Закрыть'],
  uk: ['Відкрити цю сторінку українською', 'Закрити'],
  bg: ['Вижте тази страница на български', 'Затвори'],
  el: ['Προβολή της σελίδας στα ελληνικά', 'Κλείσιμο'],
  hi: ['यह पेज हिंदी में देखें', 'बंद करें'],
  th: ['ดูหน้านี้เป็นภาษาไทย', 'ปิด'],
};

// Codes de navigateur qui ne correspondent pas tels quels à une langue du site.
const ALIASES: Record<string, string> = {nb: 'no', nn: 'no', zh: 'zh-CN', 'zh-hans': 'zh-CN', 'zh-hant': 'zh-TW', 'zh-hk': 'zh-TW', 'zh-mo': 'zh-TW', 'zh-sg': 'zh-CN'};

const STORAGE_KEY = 'rp-locale-suggestion';

function preferredLocale(locales: string[]): string | null {
  for (const raw of navigator.languages ?? [navigator.language]) {
    const lower = raw.toLowerCase();
    const base = lower.split('-')[0];
    const match =
      locales.find((l) => l.toLowerCase() === lower) ??
      ALIASES[lower] ??
      ALIASES[base] ??
      locales.find((l) => l.toLowerCase() === base);
    // La première langue du navigateur que le site connaît décide, même si c'est le français.
    if (match) return match;
  }
  return null;
}

/**
 * Sur la version française (sans préfixe), propose la langue du navigateur si le site l'a.
 * Jamais de redirection : le visiteur choisit, et le choix est retenu.
 */
export default function LocaleSuggestion(): ReactNode {
  const {
    i18n: {currentLocale, defaultLocale, locales},
  } = useDocusaurusContext();
  const {pathname, search, hash} = useLocation();
  const [target, setTarget] = useState<{locale: string; url: string} | null>(null);

  useEffect(() => {
    try {
      // Un visiteur passé par une autre langue a déjà choisi : on ne le relance plus.
      if (currentLocale !== defaultLocale) {
        localStorage.setItem(STORAGE_KEY, 'chosen');
        return undefined;
      }
      if (localStorage.getItem(STORAGE_KEY)) return undefined;
    } catch {
      return undefined;
    }
    const locale = preferredLocale(locales);
    if (!locale || locale === defaultLocale || !MESSAGES[locale]) return undefined;
    const url = `/${locale}${pathname === '/' ? '/' : pathname}${search}${hash}`;
    let cancelled = false;
    // Certaines pages (articles non traduits) n'existent pas dans toutes les langues.
    fetch(url.split('#')[0], {method: 'HEAD'})
      .then((res) => {
        if (!cancelled && res.ok) setTarget({locale, url});
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
    // Une seule proposition par visite : pas de nouvelle requête à chaque page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!target) return null;
  const [view, close] = MESSAGES[target.locale];
  const remember = (value: string) => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* stockage indisponible : la proposition reviendra à la prochaine visite */
    }
  };

  return (
    <div className={styles.toast} lang={target.locale} role="dialog" aria-label={view}>
      <a className={styles.switch} href={target.url} onClick={() => remember('chosen')}>
        <img src={`/img/lang/${target.locale}.svg`} alt="" width={22} height={22} />
        <span>{view}</span>
      </a>
      <button
        type="button"
        className={styles.close}
        aria-label={close}
        title={close}
        onClick={() => {
          remember('dismissed');
          setTarget(null);
        }}>
        ×
      </button>
    </div>
  );
}
