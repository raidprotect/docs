/* Passe 2 du plugin social-preview : component embeds Discord (`discord:component-embed`) : quand un lien du site
 * est collé dans Discord, la carte Open Graph standard est remplacée par une
 * mise en page Components V2 aux couleurs du site. Display-only : les boutons
 * ouvrent une URL, rien n'envoie d'interaction, aucun bot n'est requis.
 * Les balises OG restent en place et servent de repli.
 *
 * Passe exécutée après la génération des images OG, sur le HTML déjà écrit :
 * l'image de la carte est donc celle que le HTML final déclare en og:image.
 * Spec : https://discord.com/developers/docs/link-previews/component-embeds */

const fs = require('fs');
const path = require('path');
const RECAP_TEXTS = require('../../src/components/AdventCalendar/recap/texts.json');
const RECAP_TEASERS = require('../../src/components/AdventCalendar/recap/teasers.json');

const ACCENT_COLOR = 0xd35f5f; // --ifm-color-primary
const BETA_URL = 'https://raidprotect.bot/beta';
const SUPPORT_URL = 'https://raidprotect.bot/discord';
const MAX_COMPONENTS = 40;
// Destination de raidprotect.bot/founder : un lien direct s'ouvre dans Discord, sans passer par le navigateur.
const STORE_URL = 'https://discord.com/discovery/applications/466578580449525760/store/1484304292553687111';
const FOUNDER_EMOJI = {id: '1584585612793487430', name: 'rpPremiumFounder', animated: true};

// Derniers articles listés sur la carte du hub Blog.
const LATEST_POSTS = 2;
// Articles mis en avant sur la carte du hub Learn.
const FEATURED_LEARN = ['discord-raid', 'discord-nuke', 'discord-sanctions'];
// Entrées mises en avant sur la carte de l'accueil de la documentation.
const DOCS_QUICK_LINKS = [
  'docs/setup.html',
  'docs/features.html',
  'docs/commands.html',
  'docs/guides/malfunctions.html',
];

const T = {
  fr: {
    docs: 'Documentation',
    support: 'Support',
    invite: 'Ajouter RaidProtect',
    changelog: (v, url) =>
      `Découvrez la liste complète des nouveautés dans le [changelog ${v}](${url}).`,
    threats: (url) =>
      `ScamLens tourne par défaut sur tous les serveurs protégés : [comment ça marche](${url}).`,
    latestPosts: 'Derniers articles',
    featuredLearn: 'Articles à la une',
    startHere: 'Pour commencer',
  },
  en: {
    docs: 'Documentation',
    support: 'Support',
    invite: 'Add RaidProtect',
    changelog: (v, url) => `See the full list of changes in the [${v} changelog](${url}).`,
    threats: (url) =>
      `ScamLens runs by default on every protected server: [how it works](${url}).`,
    latestPosts: 'Latest posts',
    featuredLearn: 'Featured articles',
    startHere: 'Start here',
  },
  de: {
    docs: 'Dokumentation',
    support: 'Support',
    invite: 'RaidProtect hinzufügen',
    changelog: (v, url) =>
      `Die vollständige Liste der Neuerungen steht im [Changelog ${v}](${url}).`,
    threats: (url) =>
      `ScamLens läuft standardmäßig auf jedem geschützten Server: [so funktioniert es](${url}).`,
    latestPosts: 'Neueste Beiträge',
    featuredLearn: 'Ausgewählte Artikel',
    startHere: 'Zum Einstieg',
  },
  es: {
    docs: 'Documentación',
    support: 'Soporte',
    invite: 'Añadir RaidProtect',
    changelog: (v, url) =>
      `Consulta la lista completa de novedades en el [changelog ${v}](${url}).`,
    threats: (url) =>
      `ScamLens funciona por defecto en todos los servidores protegidos: [cómo funciona](${url}).`,
    latestPosts: 'Últimos artículos',
    featuredLearn: 'Artículos destacados',
    startHere: 'Para empezar',
  },
  pt: {
    docs: 'Documentação',
    support: 'Suporte',
    invite: 'Adicionar o RaidProtect',
    changelog: (v, url) => `Veja a lista completa das novidades no [changelog ${v}](${url}).`,
    threats: (url) =>
      `O ScamLens funciona por padrão em todos os servidores protegidos: [como funciona](${url}).`,
    latestPosts: 'Últimos artigos',
    featuredLearn: 'Artigos em destaque',
    startHere: 'Para começar',
  },
  it: {
    docs: 'Documentazione',
    support: 'Supporto',
    invite: 'Aggiungi RaidProtect',
    changelog: (v, url) => `Scopri l'elenco completo delle novità nel [changelog ${v}](${url}).`,
    threats: (url) => `ScamLens è attivo di default su tutti i server protetti: [come funziona](${url}).`,
    latestPosts: 'Ultimi articoli',
    featuredLearn: 'Articoli in evidenza',
    startHere: 'Per iniziare',
  },
  tr: {
    docs: 'Dokümantasyon',
    support: 'Destek',
    invite: 'RaidProtect\'i ekle',
    changelog: (v, url) => `Tüm yeniliklerin listesi [${v} sürüm notlarında](${url}).`,
    threats: (url) => `ScamLens korunan her sunucuda varsayılan olarak çalışır: [nasıl çalışır](${url}).`,
    latestPosts: 'Son yazılar',
    featuredLearn: 'Öne çıkan yazılar',
    startHere: 'Buradan başlayın',
  },
  vi: {
    docs: 'Tài liệu',
    support: 'Hỗ trợ',
    invite: 'Thêm RaidProtect',
    changelog: (v, url) => `Xem danh sách đầy đủ các thay đổi trong [nhật ký thay đổi ${v}](${url}).`,
    threats: (url) => `ScamLens chạy mặc định trên mọi máy chủ được bảo vệ: [cách hoạt động](${url}).`,
    latestPosts: 'Bài viết mới nhất',
    featuredLearn: 'Bài viết nổi bật',
    startHere: 'Bắt đầu từ đây',
  },
  ja: {
    docs: 'ドキュメント',
    support: 'サポート',
    invite: 'RaidProtect を追加',
    changelog: (v, url) => `変更点の一覧は [${v} の変更履歴](${url}) をご覧ください。`,
    threats: (url) => `ScamLens は保護されたすべてのサーバーで標準で動作します：[仕組みを見る](${url})。`,
    latestPosts: '最新の記事',
    featuredLearn: '注目の記事',
    startHere: 'はじめに',
  },
  'zh-CN': {
    docs: '文档',
    support: '支持',
    invite: '添加 RaidProtect',
    changelog: (v, url) => `完整的更新列表请查看 [${v} 更新日志](${url})。`,
    threats: (url) => `ScamLens 默认在所有受保护的服务器上运行：[了解原理](${url})。`,
    latestPosts: '最新文章',
    featuredLearn: '精选文章',
    startHere: '从这里开始',
  },
  'zh-TW': {
    docs: '文件',
    support: '支援',
    invite: '新增 RaidProtect',
    changelog: (v, url) => `完整的更新列表請參閱 [${v} 更新日誌](${url})。`,
    threats: (url) => `ScamLens 預設在所有受保護的伺服器上運作：[運作方式](${url})。`,
    latestPosts: '最新文章',
    featuredLearn: '精選文章',
    startHere: '從這裡開始',
  },
  id: {
    docs: 'Dokumentasi',
    support: 'Dukungan',
    invite: 'Tambahkan RaidProtect',
    changelog: (v, url) => `Lihat daftar lengkap perubahan di [changelog ${v}](${url}).`,
    threats: (url) => `ScamLens berjalan secara default di semua server yang dilindungi: [cara kerjanya](${url}).`,
    latestPosts: 'Artikel terbaru',
    featuredLearn: 'Artikel unggulan',
    startHere: 'Mulai dari sini',
  },
  cs: {
    docs: 'Dokumentace',
    support: 'Podpora',
    invite: 'Přidat RaidProtect',
    changelog: (v, url) => `Úplný seznam novinek najdete v [changelogu ${v}](${url}).`,
    threats: (url) => `ScamLens ve výchozím stavu běží na všech chráněných serverech: [jak to funguje](${url}).`,
    latestPosts: 'Nejnovější články',
    featuredLearn: 'Vybrané články',
    startHere: 'Začněte zde',
  },
  da: {
    docs: 'Dokumentation',
    support: 'Support',
    invite: 'Tilføj RaidProtect',
    changelog: (v, url) => `Se den fulde liste over nyheder i [changelog ${v}](${url}).`,
    threats: (url) => `ScamLens kører som standard på alle beskyttede servere: [sådan virker det](${url}).`,
    latestPosts: 'Seneste indlæg',
    featuredLearn: 'Udvalgte artikler',
    startHere: 'Kom i gang',
  },
  hr: {
    docs: 'Dokumentacija',
    support: 'Podrška',
    invite: 'Dodaj RaidProtect',
    changelog: (v, url) => `Potpuni popis novosti pogledajte u [changelogu ${v}](${url}).`,
    threats: (url) => `ScamLens zadano radi na svim zaštićenim poslužiteljima: [kako radi](${url}).`,
    latestPosts: 'Najnoviji članci',
    featuredLearn: 'Istaknuti članci',
    startHere: 'Za početak',
  },
  lt: {
    docs: 'Dokumentacija',
    support: 'Pagalba',
    invite: 'Pridėti RaidProtect',
    changelog: (v, url) => `Visą naujovių sąrašą rasite [${v} pakeitimų žurnale](${url}).`,
    threats: (url) => `ScamLens pagal numatytuosius nustatymus veikia visuose apsaugotuose serveriuose: [kaip tai veikia](${url}).`,
    latestPosts: 'Naujausi įrašai',
    featuredLearn: 'Rekomenduojami straipsniai',
    startHere: 'Pradėkite čia',
  },
  hu: {
    docs: 'Dokumentáció',
    support: 'Támogatás',
    invite: 'RaidProtect hozzáadása',
    changelog: (v, url) => `Az újdonságok teljes listája a [${v} változásnaplóban](${url}) található.`,
    threats: (url) => `A ScamLens alapértelmezetten minden védett szerveren fut: [így működik](${url}).`,
    latestPosts: 'Legújabb bejegyzések',
    featuredLearn: 'Kiemelt cikkek',
    startHere: 'Kezdd itt',
  },
  nl: {
    docs: 'Documentatie',
    support: 'Support',
    invite: 'RaidProtect toevoegen',
    changelog: (v, url) => `Bekijk de volledige lijst met wijzigingen in de [changelog ${v}](${url}).`,
    threats: (url) => `ScamLens draait standaard op elke beschermde server: [zo werkt het](${url}).`,
    latestPosts: 'Nieuwste berichten',
    featuredLearn: 'Uitgelichte artikelen',
    startHere: 'Begin hier',
  },
  no: {
    docs: 'Dokumentasjon',
    support: 'Support',
    invite: 'Legg til RaidProtect',
    changelog: (v, url) => `Se hele listen over nyheter i [endringsloggen for ${v}](${url}).`,
    threats: (url) => `ScamLens kjører som standard på alle beskyttede servere: [slik fungerer det](${url}).`,
    latestPosts: 'Siste innlegg',
    featuredLearn: 'Utvalgte artikler',
    startHere: 'Kom i gang',
  },
  pl: {
    docs: 'Dokumentacja',
    support: 'Wsparcie',
    invite: 'Dodaj RaidProtect',
    changelog: (v, url) => `Pełną listę nowości znajdziesz w [changelogu ${v}](${url}).`,
    threats: (url) => `ScamLens domyślnie działa na każdym chronionym serwerze: [jak to działa](${url}).`,
    latestPosts: 'Najnowsze wpisy',
    featuredLearn: 'Polecane artykuły',
    startHere: 'Na początek',
  },
  ro: {
    docs: 'Documentație',
    support: 'Suport',
    invite: 'Adaugă RaidProtect',
    changelog: (v, url) => `Vezi lista completă a noutăților în [changelogul ${v}](${url}).`,
    threats: (url) => `ScamLens rulează implicit pe toate serverele protejate: [cum funcționează](${url}).`,
    latestPosts: 'Cele mai noi articole',
    featuredLearn: 'Articole recomandate',
    startHere: 'Pentru început',
  },
  fi: {
    docs: 'Dokumentaatio',
    support: 'Tuki',
    invite: 'Lisää RaidProtect',
    changelog: (v, url) => `Katso kaikki uudistukset [version ${v} muutoslokista](${url}).`,
    threats: (url) => `ScamLens on oletuksena käytössä kaikilla suojatuilla palvelimilla: [näin se toimii](${url}).`,
    latestPosts: 'Uusimmat kirjoitukset',
    featuredLearn: 'Suositellut artikkelit',
    startHere: 'Aloita tästä',
  },
  sv: {
    docs: 'Dokumentation',
    support: 'Support',
    invite: 'Lägg till RaidProtect',
    changelog: (v, url) => `Se hela listan över nyheter i [ändringsloggen för ${v}](${url}).`,
    threats: (url) => `ScamLens körs som standard på alla skyddade servrar: [så fungerar det](${url}).`,
    latestPosts: 'Senaste inläggen',
    featuredLearn: 'Utvalda artiklar',
    startHere: 'Börja här',
  },
  ko: {
    docs: '문서',
    support: '지원',
    invite: 'RaidProtect 추가하기',
    changelog: (v, url) => `전체 변경 사항은 [${v} 변경 로그](${url})에서 확인하세요.`,
    threats: (url) => `ScamLens는 보호 중인 모든 서버에서 기본으로 작동해요: [작동 방식](${url}).`,
    latestPosts: '최신 글',
    featuredLearn: '추천 글',
    startHere: '여기서 시작하세요',
  },
  ru: {
    docs: 'Документация',
    support: 'Поддержка',
    invite: 'Добавить RaidProtect',
    changelog: (v, url) => `Полный список изменений смотрите в [журнале изменений ${v}](${url}).`,
    threats: (url) => `ScamLens по умолчанию работает на всех защищённых серверах: [как это работает](${url}).`,
    latestPosts: 'Последние статьи',
    featuredLearn: 'Избранные статьи',
    startHere: 'С чего начать',
  },
  uk: {
    docs: 'Документація',
    support: 'Підтримка',
    invite: 'Додати RaidProtect',
    changelog: (v, url) => `Повний список змін дивіться в [журналі змін ${v}](${url}).`,
    threats: (url) => `ScamLens за замовчуванням працює на всіх захищених серверах: [як це працює](${url}).`,
    latestPosts: 'Останні статті',
    featuredLearn: 'Вибрані статті',
    startHere: 'З чого почати',
  },
  bg: {
    docs: 'Документация',
    support: 'Поддръжка',
    invite: 'Добави RaidProtect',
    changelog: (v, url) => `Пълният списък с новостите е в [дневника на промените ${v}](${url}).`,
    threats: (url) => `ScamLens работи по подразбиране на всички защитени сървъри: [как работи](${url}).`,
    latestPosts: 'Последни статии',
    featuredLearn: 'Избрани статии',
    startHere: 'Започни оттук',
  },
  el: {
    docs: 'Τεκμηρίωση',
    support: 'Υποστήριξη',
    invite: 'Προσθήκη του RaidProtect',
    changelog: (v, url) => `Δείτε την πλήρη λίστα αλλαγών στο [αρχείο αλλαγών ${v}](${url}).`,
    threats: (url) => `Το ScamLens λειτουργεί από προεπιλογή σε κάθε προστατευμένο διακομιστή: [πώς λειτουργεί](${url}).`,
    latestPosts: 'Πρόσφατα άρθρα',
    featuredLearn: 'Επιλεγμένα άρθρα',
    startHere: 'Ξεκινήστε εδώ',
  },
  hi: {
    docs: 'दस्तावेज़ीकरण',
    support: 'सपोर्ट',
    invite: 'RaidProtect जोड़ें',
    changelog: (v, url) => `सभी बदलावों की पूरी सूची [${v} चेंजलॉग](${url}) में देखें।`,
    threats: (url) => `ScamLens हर सुरक्षित सर्वर पर डिफ़ॉल्ट रूप से चलता है: [यह कैसे काम करता है](${url})।`,
    latestPosts: 'नए लेख',
    featuredLearn: 'चुनिंदा लेख',
    startHere: 'यहाँ से शुरू करें',
  },
  th: {
    docs: 'เอกสาร',
    support: 'ซัพพอร์ต',
    invite: 'เพิ่ม RaidProtect',
    changelog: (v, url) => `ดูรายการอัปเดตทั้งหมดได้ใน [บันทึกการเปลี่ยนแปลง ${v}](${url})`,
    threats: (url) => `ScamLens ทำงานเป็นค่าเริ่มต้นบนทุกเซิร์ฟเวอร์ที่ได้รับการปกป้อง: [ทำงานอย่างไร](${url})`,
    latestPosts: 'บทความล่าสุด',
    featuredLearn: 'บทความแนะนำ',
    startHere: 'เริ่มต้นที่นี่',
  },
};

const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'");

function walk(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(full));
    else if (e.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function meta(html) {
  const title = html.match(/<title[^>]*>([^<]*)<\/title>/i);
  const desc = html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i);
  const image = html.match(/<meta[^>]+property="og:image"[^>]+content="([^"]*)"/i);
  return {
    title: title ? decode(title[1]).replace(/\s*\|\s*RaidProtect\s*$/, '').trim() : null,
    description: desc ? decode(desc[1]).trim() : null,
    image: image ? decode(image[1]).trim() : null,
  };
}

// La carte Discord est étroite : on coupe sur une frontière de phrase.
function trim(text, max) {
  if (!text) return null;
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const stop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf(', '), cut.lastIndexOf(' '));
  return `${cut.slice(0, stop > max / 3 ? stop : max).trim()}…`;
}

const escapeMd = (s) => s.replace(/([[\]])/g, '\\$1');

/* Un titre court (« Blog », « HoneyPot ») ne dit pas de quel site il vient :
 * on lui remet le suffixe retiré du <title>, sauf s'il se nomme déjà. */
const withBrand = (title) =>
  title.length < 24 && !/raidprotect/i.test(title) ? `${title} | RaidProtect` : title;

/* Métadonnées des articles de blog, lues une fois dans les sources FR : le
 * slug et la date pilotent « derniers articles », les tags et le dossier de
 * version pilotent la ligne contextuelle de chaque article. */
function readBlogPosts(siteDir) {
  const dir = path.join(siteDir, 'blog');
  const posts = [];
  if (!fs.existsSync(dir)) return posts;
  for (const folder of fs.readdirSync(dir, {withFileTypes: true})) {
    if (!folder.isDirectory()) continue;
    for (const file of fs.readdirSync(path.join(dir, folder.name))) {
      if (!/\.mdx?$/.test(file)) continue;
      const head = fs.readFileSync(path.join(dir, folder.name, file), 'utf8').slice(0, 1200);
      const get = (k) => {
        const m = head.match(new RegExp(`^${k}:\\s*(.+)$`, 'm'));
        return m ? m[1].trim().replace(/^['"]|['"]$/g, '') : null;
      };
      const slug = get('slug');
      if (!slug) continue;
      const tags = (get('tags') || '').replace(/[[\]]/g, '').split(',').map((s) => s.trim());
      posts.push({
        slug,
        date: get('date') || '',
        tags,
        version: /^\d+\.\d+/.test(folder.name) ? folder.name : null,
      });
    }
  }
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

const textDisplay = (content) => ({type: 10, content});
const separator = () => ({type: 14, spacing: 1});
const gallery = (url, description) => ({type: 12, items: [{media: {url}, description}]});

const section = (content, thumbnailUrl) => ({
  type: 9,
  components: [textDisplay(content)],
  accessory: {type: 11, media: {url: thumbnailUrl}},
});

function footerRow(t, base, {onDocs} = {}) {
  return {
    type: 1,
    components: [
      // Inutile de renvoyer vers la documentation depuis la documentation.
      ...(onDocs ? [] : [{type: 2, style: 5, url: `${base}/docs`, label: t.docs}]),
      {type: 2, style: 5, url: SUPPORT_URL, label: t.support},
      {type: 2, style: 5, url: `${base}/invite`, label: t.invite},
    ],
  };
}

/* Carte de /recap : le calendrier, les chiffres du mois, puis le dashboard. */
function recapCard(locale, base, image) {
  const t = RECAP_TEXTS[locale] || RECAP_TEXTS.en;
  const teaser = RECAP_TEASERS[locale] || RECAP_TEASERS.en;
  const url = `${base}/recap`;
  const article = `${base}/blog/4.0.0-dashboard-update`;
  return [
    gallery(image, t.introTitle),
    textDisplay(
      `# [${escapeMd(t.introTitle)}](${url})\n${t.introText}\n` +
        [[24, t.statDays], ['+110', t.statFeatures], [24, t.statIdeas]].map(([n, label]) => `- **${n}** ${label}`).join('\n'),
    ),
    separator(),
    section(`### [${escapeMd(teaser.dayTitle)}](${article})\n${t.finalText}`, 'https://raidprotect.bot/img/advent/dashboard/overview.webp'),
    {
      type: 1,
      components: [
        {type: 2, style: 5, url, label: teaser.cta},
        {type: 2, style: 5, url: BETA_URL, label: t.finalJoin},
      ],
    },
  ];
}

/* Textes de la page Premium : ceux de code.json, sinon (français) ceux écrits dans la page. */
function premiumTexts(siteDir, locale) {
  const file = path.join(siteDir, 'i18n', locale, 'code.json');
  const json = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  const page = fs.readFileSync(path.join(siteDir, 'src/pages/premium.tsx'), 'utf8');
  return (key) => {
    const id = `premium.${key}`;
    if (json[id]) return json[id].message;
    const safe = id.replace(/\./g, '\\.');
    const call = page.match(new RegExp(`id: '${safe}',\\s*message: '((?:\\\\.|[^'\\\\])*)'`));
    if (call) return call[1].replace(/\\(.)/g, '$1');
    const tag = page.match(new RegExp(`<Translate id="${safe}"[^>]*>([^<{]+)</Translate>`));
    if (tag) return tag[1].replace(/\s+/g, ' ').trim();
    throw new Error(`[social-preview] texte Premium introuvable : ${id}`);
  };
}

/* Carte de /premium : ce que le Premium apporte, puis le tarif. */
function premiumCard(siteDir, locale, base, title, image) {
  const t = premiumTexts(siteDir, locale);
  const limits = [['autoroles', '3 → 10'], ['protectedRoles', '3 → 10'], ['authorizedUsers', '20 → 50']]
    .map(([row, change]) => `${t(`compare.row.${row}`)} ${change}`)
    .join(', ');
  const perks = [
    [t('flagship.title'), t('compare.row.botIdentity')],
    [t('feature.limits.title'), limits],
    [t('feature.kickMode.title'), t('feature.kickMode.desc')],
    [t('compare.row.preventiveSlowmode')],
    [t('feature.honeypot.title'), t('compare.row.kickTimeout')],
    [t('feature.captcha.title')],
    [t('feature.sanctionNames.title')],
    [t('feature.beta.title')],
  ];
  return [
    gallery(image, title),
    section(`# [${escapeMd(withBrand(title))}](${base}/premium)\n${t('compare.subtitle')}`, `${base}/img/og/premium-logo.webp`),
    separator(),
    textDisplay(perks.map(([name, detail]) => `- **${name}**${detail ? `\n-# ${detail}` : ''}`).join('\n')),
    separator(),
    textDisplay(`**${t('hero.badge')}**\n~~${t('tier.founder.priceStrike')}~~ **${t('tier.founder.price')}** ${t('tier.founder.priceUnit')}`),
    {
      type: 1,
      components: [
        {type: 2, style: 5, url: STORE_URL, label: t('tier.founder.cta'), emoji: FOUNDER_EMOJI},
        {type: 2, style: 5, url: SUPPORT_URL, label: (T[locale] || T.fr).support},
      ],
    },
  ];
}

const payloadOf = (components) => ({component: {type: 17, accent_color: ACCENT_COLOR, components}});

function countComponents(node) {
  let n = 1;
  for (const child of node.components || []) n += countComponents(child);
  for (const item of node.items || []) n += 1;
  if (node.accessory) n += 1;
  return n;
}

function scriptTag(components) {
  const json = JSON.stringify(payloadOf(components)).replace(/</g, '\\u003c');
  return `<script id="discord:component-embed" type="application/json">${json}</script>`;
}

module.exports = function injectComponentEmbeds({siteDir, outDir, base, locale, marketing}) {
  const t = T[locale] || T.fr;
  const posts = readBlogPosts(siteDir);
  const LOCALES = ['en', 'de', 'es', 'pt', 'it', 'tr', 'vi', 'ja', 'zh-CN', 'zh-TW', 'id', 'cs', 'da', 'hr', 'lt', 'hu', 'nl', 'no', 'pl', 'ro', 'fi', 'sv', 'ko', 'ru', 'uk', 'bg', 'el', 'hi', 'th'];

  const read = (rel) => {
    const file = path.join(outDir, rel);
    if (!fs.existsSync(file)) return null;
    return {file, html: fs.readFileSync(file, 'utf8')};
  };
  const metaOf = (rel) => {
    const r = read(rel);
    return r ? meta(r.html) : null;
  };
  const urlOf = (rel) =>
    rel === 'index.html' ? `${base}/` : `${base}/${rel.replace(/\.html$/, '')}`;

  // Pages à traiter, avec leur type.
  const pages = [];
  const addIfExists = (rel, kind) => {
    if (fs.existsSync(path.join(outDir, rel))) pages.push({rel, kind});
  };
  for (const file of walk(path.join(outDir, 'docs'))) {
    const rel = path.relative(outDir, file).split(path.sep).join('/');
    if (LOCALES.includes(rel.split('/')[0])) continue;
    if (/(^|\/)edit\.html$/.test(rel) || /\/tags\//.test(rel) || /(^|\/)404/.test(rel)) continue;
    if (rel.startsWith('docs/beta')) continue; // redirections de l'ancienne doc bêta
    pages.push({rel, kind: 'docs'});
  }
  for (const file of walk(path.join(outDir, 'learn'))) {
    const rel = path.relative(outDir, file).split(path.sep).join('/');
    if (LOCALES.includes(rel.split('/')[0]) || /\/tags\//.test(rel)) continue;
    pages.push({rel, kind: 'learn'});
  }
  for (const file of walk(path.join(outDir, 'blog'))) {
    const rel = path.relative(outDir, file).split(path.sep).join('/');
    if (LOCALES.includes(rel.split('/')[0])) continue;
    if (/\/(tags|page|archive)\b/.test(rel) || /^blog\/authors/.test(rel)) continue;
    pages.push({rel, kind: 'blog-post'});
  }
  addIfExists('docs.html', 'docs-index');
  addIfExists('learn.html', 'learn-index');
  addIfExists('blog.html', 'blog-index');
  addIfExists('index.html', 'home');
  addIfExists('recap.html', 'recap');
  for (const rel of marketing) addIfExists(rel, 'marketing');

  let count = 0;
  for (const p of pages) {
    const r = read(p.rel);
    if (!r) continue;
    const m = meta(r.html);
    if (!m.title) continue;

    const image = m.image;

    const pageUrl = urlOf(p.rel);
    const onDocs = p.rel === 'docs.html' || p.rel.startsWith('docs/');
    const head = `# [${escapeMd(withBrand(m.title))}](${pageUrl})`;
    const components = [];
    // Sur les hubs qui listent des entrées, les vignettes portent déjà les
    // illustrations : une grande image en tête rendrait la carte interminable.
    const listsEntries = p.kind === 'blog-index' || p.kind === 'learn-index';
    if (image && !listsEntries) components.push(gallery(image, m.title));
    components.push(textDisplay(`${head}\n${trim(m.description, 150) || ''}`.trim()));

    if (p.kind === 'blog-post') {
      const post = posts.find((x) => x.slug === p.rel.replace(/^blog\//, '').replace(/\.html$/, ''));
      if (post && post.tags.includes('release') && post.version) {
        const anchor = post.version.replace(/\./g, '-');
        components.push(
          textDisplay(t.changelog(post.version, `${base}/docs/changelog#${anchor}`)),
        );
      } else if (post && post.tags.includes('threats')) {
        components.push(textDisplay(t.threats(`${base}/docs/features/scam-images`)));
      }
    }

    if (p.kind === 'blog-index' || p.kind === 'learn-index') {
      const label = p.kind === 'blog-index' ? t.latestPosts : t.featuredLearn;
      const rels =
        p.kind === 'blog-index'
          ? posts.slice(0, LATEST_POSTS).map((x) => `blog/${x.slug}.html`)
          : FEATURED_LEARN.map((s) => `learn/${s}.html`);
      const entries = [];
      for (const rel of rels) {
        const em = metaOf(rel);
        if (!em || !em.title || !em.image) continue;
        entries.push(
          section(
            `**[${escapeMd(em.title)}](${urlOf(rel)})**\n${trim(em.description, 110) || ''}`.trim(),
            em.image,
          ),
        );
      }
      if (entries.length) {
        components.push(separator(), textDisplay(`**${label}**`), ...entries);
      }
    }

    if (p.kind === 'docs-index') {
      const links = DOCS_QUICK_LINKS.map((rel) => {
        const em = metaOf(rel);
        return em && em.title ? `- [${escapeMd(em.title)}](${urlOf(rel)})` : null;
      }).filter(Boolean);
      if (links.length) {
        components.push(textDisplay(`**${t.startHere}**\n${links.join('\n')}`));
      }
    }

    if (p.rel === 'premium.html') components.splice(0, components.length, ...premiumCard(siteDir, locale, base, m.title, image));
    else if (p.kind === 'recap') components.splice(0, components.length, ...recapCard(locale, base, image));
    else components.push(footerRow(t, base, {onDocs}));

    const tag = scriptTag(components);
    if (countComponents({components}) > MAX_COMPONENTS) {
      console.warn(`[social-preview] ${p.rel} : trop de composants, ignoré.`);
      continue;
    }
    const html = r.html
      .replace(/<script id="discord:component-embed"[^>]*>[\s\S]*?<\/script>/gi, '')
      .replace('</head>', `${tag}</head>`);
    fs.writeFileSync(r.file, html);
    count++;
  }
  return count;
};

module.exports.premiumTexts = premiumTexts;
