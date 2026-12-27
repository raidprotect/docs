/* Dessine les images de partage de /premium et /recap, une par langue, dans premium/ et recap/.
 * À relancer à la main quand un texte ou un visuel change :
 *   NODE_PATH=<dossier où playwright-core est installé>/node_modules node plugins/social-preview/cards/render.js [langues…]
 * Un navigateur est nécessaire : Satori ne sait pas composer le thaï, l'hindi ou le coréen avec les polices du site. */

const fs = require('fs');
const path = require('path');
const {chromium} = require('playwright-core');
const sharp = require('sharp');
const {premiumTexts} = require('../component-embed');
const RECAP = require('../../../src/components/AdventCalendar/recap/texts.json');
const LIMITS = require('./limits.json');

const siteDir = path.resolve(__dirname, '../../..');
const all = ['fr', ...fs.readdirSync(path.join(siteDir, 'i18n')).filter((l) => l !== 'fr' && fs.existsSync(path.join(siteDir, 'i18n', l, 'code.json')))];
const locales = process.argv.length > 2 ? process.argv.slice(2) : all;
const template = (card) => fs.readFileSync(path.join(__dirname, `${card}.html`), 'utf8');
const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Chinois et japonais s'écrivent sans espaces : le titre ne se coupe qu'entre deux mots.
// En vietnamien, un mot peut contenir une espace : on la rend insécable.
function breakable(title, locale) {
  if (locale === 'vi') return escape(title.replace(/bảo vệ|dấu ấn/g, (word) => word.replace(' ', '\u00a0')));
  if (!/^(ja|zh)/.test(locale)) return escape(title);
  return [...new Intl.Segmenter(locale, {granularity: 'word'}).segment(title)].map(({segment}) => escape(segment)).join('<wbr>');
}

const CHEVRON = '<svg viewBox="0 0 24 24" fill="none" stroke="#ffaa22" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
// Des serveurs connus dans la langue, le dernier devant les autres.
const SERVERS = {fr: ['cyrilmp4', 'whiteoutsurvival', 'ligue1'], pt: ['ligue1', 'whiteoutsurvival', 'loud']};
const DEFAULT_SERVERS = ['raidprotect', 'ligue1', 'whiteoutsurvival'];

function recap(locale) {
  const t = RECAP[locale];
  return template('recap')
    .replace('{{stats}}', [[24, t.statDays], ['+110', t.statFeatures], [24, t.statIdeas]].map(([n, label]) => `<div><strong>${n}</strong><span>${escape(label)}</span></div>`).join(''))
    .replace('{{lang}}', locale)
    .replaceAll('{{static}}', `file://${siteDir}/static`);
}

function premium(locale) {
  const t = premiumTexts(siteDir, locale);
  const texts = {
    title: t('hero.title.line1').replace(/[,،、，]\s*$/, ''),
    sanction: t('scene.sanction.n1'),
    addApp: t('mockup.addApp'),
    store: t('mockup.store'),
  };
  const perks = [t('feature.kickMode.title'), t('feature.captcha.title'), t('feature.sanctionNames.title'), LIMITS[locale], t('feature.beta.title')];
  return template('premium')
    .replace('{{perks}}', perks.map((perk) => `<li>${CHEVRON}${escape(perk)}</li>`).join(''))
    .replace('{{servers}}', (SERVERS[locale] || DEFAULT_SERVERS).join(','))
    .replace('{{lang}}', locale)
    .replace('{{t.title}}', breakable(texts.title, locale))
    .replaceAll('{{static}}', `file://${siteDir}/static`)
    .replace(/\{\{t\.(\w+)\}\}/g, (_, key) => escape(texts[key]));
}

(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM ? {executablePath: process.env.CHROMIUM} : {});
  const cards = {premium: {draw: premium, height: 630}, recap: {draw: recap, height: 480}};
  const queue = locales.flatMap((locale) => Object.keys(cards).map((card) => [card, locale]));
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'cards-'));
  await Promise.all(Array.from({length: 6}, async () => {
    const page = await browser.newPage();
    for (let job = queue.shift(); job; job = queue.shift()) {
      const [card, locale] = job;
      const file = path.join(tmp, `${card}-${locale}.html`);
      fs.writeFileSync(file, cards[card].draw(locale));
      await page.setViewportSize({width: 1200, height: cards[card].height});
      await page.goto(`file://${file}`, {waitUntil: 'load'});
      const problem = await page.evaluate(() => window.fit());
      if (problem) console.warn(`${card} ${locale} : ${problem}`);
      await sharp(await page.screenshot()).webp({quality: 88}).toFile(path.join(__dirname, card, `${locale}.webp`));
    }
  }));
  await browser.close();
  fs.rmSync(tmp, {recursive: true});
})();
