import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import remarkCommands, {commandsPlugin} from './plugins/remark-commands/index.js';
import remarkFaqSchema from './plugins/remark-faq-schema/index.js';
import remarkInviteSource from './plugins/remark-invite-source/index.js';
import remarkTocIcons from './plugins/remark-toc-icons/index.js';
import type {PluginOptions as SearchOptions} from 'docusaurus-plugin-enhanced-local-search';

const defaultLocale = 'fr'
const locales = ['fr', 'en', 'de', 'es', 'pt', 'it', 'tr', 'vi', 'ja', 'zh-CN', 'zh-TW', 'id', 'cs', 'da', 'hr', 'lt', 'hu', 'nl', 'no', 'pl', 'ro', 'fi', 'sv', 'ko', 'ru', 'uk', 'bg', 'el', 'hi', 'th']
const localePrefixes = locales.filter((locale) => locale !== defaultLocale).join('|')

const quickLinks = {fr: 'Liens rapides', en: 'Quick links', de: 'Schnellzugriff', es: 'Accesos rápidos', pt: 'Acesso rápido', it: 'Link rapidi', tr: 'Hızlı bağlantılar', vi: 'Liên kết nhanh', ja: 'クイックリンク', 'zh-CN': '快速链接', 'zh-TW': '快速連結', id: 'Tautan cepat', cs: 'Rychlé odkazy', da: 'Hurtige links', hr: 'Brze poveznice', lt: 'Greitos nuorodos', hu: 'Gyorshivatkozások', nl: 'Snelle links', no: 'Hurtiglenker', pl: 'Szybkie linki', ro: 'Linkuri rapide', fi: 'Pikalinkit', sv: 'Snabblänkar', ko: '빠른 링크', ru: 'Быстрые ссылки', uk: 'Швидкі посилання', bg: 'Бързи връзки', el: 'Γρήγοροι σύνδεσμοι', hi: 'क्विक लिंक', th: 'ลิงก์ด่วน'}

const urlPriorities = {
    'features/captcha': 0.8,
    'features/anti-spam': 0.7,
    'features/raid-mode': 0.7,
    'features/others': 0.7,
    'category/guides': 0.6,
    'malfunctions': 0.4,
    'guides/report-violation-to-discord': 0.4
}

export default async function createConfigAsync() {
    // Docusaurus charge la config une fois par langue : la recherche du JSON-LD
    // pointe vers la page /search de la langue en cours.
    const currentLocale = process.env.DOCUSAURUS_CURRENT_LOCALE ?? defaultLocale
    const searchPrefix = currentLocale === defaultLocale ? '' : `/${currentLocale}`

    return {
        title: 'RaidProtect',
        tagline: 'Sécurisez votre serveur Discord',
        favicon: 'img/favicon.ico',
        url: 'https://raidprotect.bot',
        baseUrl: '/',
        organizationName: 'rapidprotect',
        projectName: 'raidprotect',
        onBrokenLinks: 'warn',
        future: {
            v4: {removeLegacyPostBuildHeadAttribute: true},
            faster: {
                swcJsLoader: true,
                swcJsMinimizer: true,
                swcHtmlMinimizer: false,
                lightningCssMinimizer: true,
                rspackBundler: true,
                rspackPersistentCache: true,
                ssgWorkerThreads: true,
                mdxCrossCompilerCache: true,
            },
        },
        markdown: {
            hooks: {
                onBrokenMarkdownLinks: 'warn'
            }
        },
        i18n: {
            defaultLocale: defaultLocale,
            locales,
            localeConfigs: {
                    fr: {
                        label: 'Français',
                        path: 'fr'
                    },
                    en: {
                        label: 'English',
                        path: 'en'
                    },
                    de: {
                        label: 'Deutsch',
                        path: 'de'
                    },
                    es: {
                        label: 'Español',
                        path: 'es'
                    },
                    pt: {
                        label: 'Português',
                        path: 'pt'
                    },
                    it: {
                        label: 'Italiano',
                        path: 'it'
                    },
                    tr: {
                        label: 'Türkçe',
                        path: 'tr'
                    },
                    vi: {
                        label: 'Tiếng Việt',
                        path: 'vi'
                    },
                    ja: {
                        label: '日本語',
                        path: 'ja'
                    },
                    'zh-CN': {
                        label: '简体中文',
                        path: 'zh-CN'
                    },
                    'zh-TW': {
                        label: '繁體中文',
                        path: 'zh-TW'
                    },
                    id: {
                        label: 'Bahasa Indonesia',
                        path: 'id'
                    },
                    cs: {
                        label: 'Čeština',
                        path: 'cs'
                    },
                    da: {
                        label: 'Dansk',
                        path: 'da'
                    },
                    hr: {
                        label: 'Hrvatski',
                        path: 'hr'
                    },
                    lt: {
                        label: 'Lietuvių',
                        path: 'lt'
                    },
                    hu: {
                        label: 'Magyar',
                        path: 'hu'
                    },
                    nl: {
                        label: 'Nederlands',
                        path: 'nl'
                    },
                    no: {
                        label: 'Norsk',
                        path: 'no',
                        htmlLang: 'nb'
                    },
                    pl: {
                        label: 'Polski',
                        path: 'pl'
                    },
                    ro: {
                        label: 'Română',
                        path: 'ro'
                    },
                    fi: {
                        label: 'Suomi',
                        path: 'fi'
                    },
                    sv: {
                        label: 'Svenska',
                        path: 'sv'
                    },
                    ko: {
                        label: '한국어',
                        path: 'ko'
                    },
                    ru: {
                        label: 'Русский',
                        path: 'ru'
                    },
                    uk: {
                        label: 'Українська',
                        path: 'uk'
                    },
                    bg: {
                        label: 'Български',
                        path: 'bg'
                    },
                    el: {
                        label: 'Ελληνικά',
                        path: 'el'
                    },
                    hi: {
                        label: 'हिन्दी',
                        path: 'hi'
                    },
                    th: {
                        label: 'ไทย',
                        path: 'th'
                    }
            }
        },
        trailingSlash: false,
        customFields: {
            // Lue par la page /status. STATUS_API_URL permet de viser une autre adresse en local.
            statusApiUrl: (process.env.STATUS_API_URL?.trim() || 'https://dash.raidprotect.bot').replace(/\/+$/, ''),
            urls: {
                main: {
                    fr: '/',
                    en: '/en/',
                    de: '/de/',
                    es: '/es/',
                    pt: '/pt/',
                    it: '/it/',
                    tr: '/tr/',
                    vi: '/vi/',
                    ja: '/ja/',
                    'zh-CN': '/zh-CN/',
                    'zh-TW': '/zh-TW/',
                    id: '/id/',
                    cs: '/cs/',
                    da: '/da/',
                    hr: '/hr/',
                    lt: '/lt/',
                    hu: '/hu/',
                    nl: '/nl/',
                    no: '/no/',
                    pl: '/pl/',
                    ro: '/ro/',
                    fi: '/fi/',
                    sv: '/sv/',
                    ko: '/ko/',
                    ru: '/ru/',
                    uk: '/uk/',
                    bg: '/bg/',
                    el: '/el/',
                    hi: '/hi/',
                    th: '/th/'
                },
                invite: {
                    // URLs absolues (redirections du domaine) : localisées par
                    // langue et non vérifiées par le broken-links checker.
                    fr: 'https://raidprotect.bot/invite',
                    en: 'https://raidprotect.bot/en/invite',
                    de: 'https://raidprotect.bot/de/invite',
                    es: 'https://raidprotect.bot/es/invite',
                    pt: 'https://raidprotect.bot/pt/invite',
                    it: 'https://raidprotect.bot/it/invite',
                    tr: 'https://raidprotect.bot/tr/invite',
                    vi: 'https://raidprotect.bot/vi/invite',
                    ja: 'https://raidprotect.bot/ja/invite',
                    'zh-CN': 'https://raidprotect.bot/zh-CN/invite',
                    'zh-TW': 'https://raidprotect.bot/zh-TW/invite',
                    id: 'https://raidprotect.bot/id/invite',
                    cs: 'https://raidprotect.bot/cs/invite',
                    da: 'https://raidprotect.bot/da/invite',
                    hr: 'https://raidprotect.bot/hr/invite',
                    lt: 'https://raidprotect.bot/lt/invite',
                    hu: 'https://raidprotect.bot/hu/invite',
                    nl: 'https://raidprotect.bot/nl/invite',
                    no: 'https://raidprotect.bot/no/invite',
                    pl: 'https://raidprotect.bot/pl/invite',
                    ro: 'https://raidprotect.bot/ro/invite',
                    fi: 'https://raidprotect.bot/fi/invite',
                    sv: 'https://raidprotect.bot/sv/invite',
                    ko: 'https://raidprotect.bot/ko/invite',
                    ru: 'https://raidprotect.bot/ru/invite',
                    uk: 'https://raidprotect.bot/uk/invite',
                    bg: 'https://raidprotect.bot/bg/invite',
                    el: 'https://raidprotect.bot/el/invite',
                    hi: 'https://raidprotect.bot/hi/invite',
                    th: 'https://raidprotect.bot/th/invite'
                },
                geranium: {
                    fr: 'https://i.dfr.gg/geranium.webm',
                    en: 'https://i.dfr.gg/en-geranium.webm',
                    de: 'https://i.dfr.gg/en-geranium.webm',
                    es: 'https://i.dfr.gg/en-geranium.webm',
                    pt: 'https://i.dfr.gg/en-geranium.webm',
                    it: 'https://i.dfr.gg/en-geranium.webm',
                    tr: 'https://i.dfr.gg/en-geranium.webm',
                    vi: 'https://i.dfr.gg/en-geranium.webm',
                    ja: 'https://i.dfr.gg/en-geranium.webm',
                    'zh-CN': 'https://i.dfr.gg/en-geranium.webm',
                    'zh-TW': 'https://i.dfr.gg/en-geranium.webm',
                    id: 'https://i.dfr.gg/en-geranium.webm',
                    cs: 'https://i.dfr.gg/en-geranium.webm',
                    da: 'https://i.dfr.gg/en-geranium.webm',
                    hr: 'https://i.dfr.gg/en-geranium.webm',
                    lt: 'https://i.dfr.gg/en-geranium.webm',
                    hu: 'https://i.dfr.gg/en-geranium.webm',
                    nl: 'https://i.dfr.gg/en-geranium.webm',
                    no: 'https://i.dfr.gg/en-geranium.webm',
                    pl: 'https://i.dfr.gg/en-geranium.webm',
                    ro: 'https://i.dfr.gg/en-geranium.webm',
                    fi: 'https://i.dfr.gg/en-geranium.webm',
                    sv: 'https://i.dfr.gg/en-geranium.webm',
                    ko: 'https://i.dfr.gg/en-geranium.webm',
                    ru: 'https://i.dfr.gg/en-geranium.webm',
                    uk: 'https://i.dfr.gg/en-geranium.webm',
                    bg: 'https://i.dfr.gg/en-geranium.webm',
                    el: 'https://i.dfr.gg/en-geranium.webm',
                    hi: 'https://i.dfr.gg/en-geranium.webm',
                    th: 'https://i.dfr.gg/en-geranium.webm'
                }
            },
            texts: {
                footer: {
                    fr: 'RaidProtect est un bot Discord qui protège votre serveur des utilisateurs malintentionnés grâce à son anti-spam et son captcha. <strong>Et juste là, un petit géranium.&nbsp;</strong>',
                    en: 'RaidProtect is a Discord bot that protects your server from malicious users with its anti-spam and captcha features. <strong>And right there, a little geranium.&nbsp;</strong>',
                    de: 'RaidProtect ist ein Discord-Bot, der Ihren Server vor böswilligen Nutzern schützt – dank integriertem Anti-Spam und Captcha-System. <strong>Und genau dort, ein kleines Geranium.&nbsp;</strong>',
                    es: 'RaidProtect es un bot de Discord que protege tu servidor de usuarios malintencionados gracias a su anti-spam y captcha. <strong>Y justo allí, un pequeño geranio.&nbsp;</strong>',
                    pt: 'RaidProtect é um bot do Discord que protege seu servidor de usuários maliciosos graças ao seu anti-spam e captcha. <strong>E justo lá, um pequeno gerânio.&nbsp;</strong>',
                    it: 'RaidProtect è un bot Discord che protegge il tuo server dagli utenti malintenzionati grazie ad anti-spam e captcha. <strong>E proprio lì, un piccolo geranio.&nbsp;</strong>',
                    tr: 'RaidProtect, anti-spam ve captcha özellikleriyle sunucunuzu kötü niyetli kullanıcılardan koruyan bir Discord botudur. <strong>Ve tam orada, küçük bir sardunya.&nbsp;</strong>',
                    vi: 'RaidProtect là bot Discord bảo vệ máy chủ của bạn khỏi những người dùng xấu nhờ chống spam và captcha. <strong>Và ngay đó, một chậu phong lữ nhỏ.&nbsp;</strong>',
                    ja: 'RaidProtect は、スパム対策とキャプチャでサーバーを悪意のあるユーザーから守る Discord ボットです。<strong>そして、ほらそこに、小さなゼラニウムが。&nbsp;</strong>',
                    'zh-CN': 'RaidProtect 是一款 Discord 机器人，通过反垃圾信息和验证码功能保护您的服务器免受恶意用户侵害。<strong>就在那儿，还有一盆小天竺葵。&nbsp;</strong>',
                    'zh-TW': 'RaidProtect 是一款 Discord 機器人，透過防垃圾訊息與驗證碼功能保護您的伺服器免受惡意使用者侵害。<strong>就在那裡，還有一盆小天竺葵。&nbsp;</strong>',
                    id: 'RaidProtect adalah bot Discord yang melindungi server kamu dari pengguna berniat jahat lewat anti-spam dan captcha-nya. <strong>Dan di situ, ada geranium kecil.&nbsp;</strong>',
                    cs: 'RaidProtect je discordový bot, který díky anti-spamu a captche chrání váš server před uživateli se zlými úmysly. <strong>A hned tady malá pelargonie.&nbsp;</strong>',
                    da: 'RaidProtect er en Discord-bot, der beskytter din server mod ondsindede brugere med sit antispam og sin captcha. <strong>Og lige der, en lille pelargonie.&nbsp;</strong>',
                    hr: 'RaidProtect je Discord bot koji štiti vaš poslužitelj od zlonamjernih korisnika pomoću anti-spama i captche. <strong>A odmah tu je i mala pelargonija.&nbsp;</strong>',
                    lt: 'RaidProtect yra Discord botas, kuris apsaugo Jūsų serverį nuo piktavalių naudotojų naudodamas anti-spam ir captcha. <strong>O štai čia, maža pelargonija.&nbsp;</strong>',
                    hu: 'A RaidProtect egy Discord-bot, amely az anti-spamjával és a captchájával megvédi a szerveredet a rosszindulatú felhasználóktól. <strong>És ott egy kis muskátli.&nbsp;</strong>',
                    nl: 'RaidProtect is een Discord-bot die je server beschermt tegen kwaadwillende gebruikers dankzij de antispam en de captcha. <strong>En daar zie je ook een klein geraniumpje.&nbsp;</strong>',
                    no: 'RaidProtect er en Discord-bot som beskytter serveren din mot ondsinnede brukere med antispam og captcha. <strong>Og akkurat der, en liten geranium.&nbsp;</strong>',
                    pl: 'RaidProtect to bot Discord, który chroni Twój serwer przed złośliwymi użytkownikami dzięki anti-spamowi i captcha. <strong>A tuż obok mała pelargonia.&nbsp;</strong>',
                    ro: 'RaidProtect este un bot Discord care îți protejează serverul de utilizatorii rău intenționați datorită anti-spamului și captcha-ului său. <strong>Și chiar acolo, o mică mușcată.&nbsp;</strong>',
                    fi: 'RaidProtect on Discord-botti, joka suojaa palvelintasi haitallisilta käyttäjiltä anti-spamin ja captchan avulla. <strong>Ja aivan tuossa, pieni pelargonia.&nbsp;</strong>',
                    sv: 'RaidProtect är en Discord-bot som skyddar din server mot illasinnade användare med sitt antispam och sin captcha. <strong>Och just där, en liten pelargon.&nbsp;</strong>',
                    ko: 'RaidProtect는 스팸 방지와 캡차 기능으로 악의적인 사용자로부터 서버를 지켜 주는 Discord 봇이에요. <strong>그리고 바로 저기, 작은 제라늄 한 송이.&nbsp;</strong>',
                    ru: 'RaidProtect: бот для Discord, который защищает ваш сервер от злоумышленников с помощью антиспама и капчи. <strong>И вон там, рядом, маленькая герань.&nbsp;</strong>',
                    uk: 'RaidProtect: бот Discord, який захищає ваш сервер від зловмисників за допомогою антиспаму та капчі. <strong>А ось тут маленька герань.&nbsp;</strong>',
                    bg: 'RaidProtect е Discord бот, който защитава сървъра ти от злонамерени потребители с анти-спама и captcha си. <strong>А точно там има едно малко мушкато.&nbsp;</strong>',
                    el: 'Το RaidProtect είναι ένα bot Discord που προστατεύει τον διακομιστή σας από κακόβουλους χρήστες χάρη στο anti-spam και το captcha του. <strong>Και ακριβώς εκεί, ένα μικρό γεράνι.&nbsp;</strong>',
                    hi: 'RaidProtect एक Discord बॉट है, जो अपने एंटी-स्पैम और कैप्चा से आपके सर्वर को बुरी नीयत वाले यूज़र से बचाता है। <strong>और ठीक वहाँ, एक छोटा-सा गेरेनियम।&nbsp;</strong>',
                    th: 'RaidProtect เป็นบอท Discord ที่ปกป้องเซิร์ฟเวอร์ของคุณจากผู้ใช้ที่ประสงค์ร้ายด้วยระบบป้องกันสแปมและ Captcha <strong>และตรงนั้น มีเจอเรเนียมต้นน้อยๆ ด้วย&nbsp;</strong>'
                },
                announcementBar: {
                    fr: '<strong>🎄 Dernière case du calendrier : <a href="https://raidprotect.bot/blog/4.0.0-dashboard-update">le dashboard arrive en bêta publique</a> !</strong>',
                    en: '<strong>🎄 The calendar’s last door: <a href="https://raidprotect.bot/en/blog/4.0.0-dashboard-update">the dashboard is now in public beta</a>!</strong>',
                    de: '<strong>🎄 Letztes Türchen des Kalenders: <a href="https://raidprotect.bot/de/blog/4.0.0-dashboard-update">Das Dashboard startet als öffentliche Beta</a>!</strong>',
                    es: '<strong>🎄 Última casilla del calendario: <a href="https://raidprotect.bot/es/blog/4.0.0-dashboard-update">el dashboard llega en beta pública</a>.</strong>',
                    pt: '<strong>🎄 Última casa do calendário: <a href="https://raidprotect.bot/pt/blog/4.0.0-dashboard-update">o dashboard chega em beta pública</a>!</strong>',
                    it: '<strong>🎄 Ultima casella del calendario: <a href="https://raidprotect.bot/it/blog/4.0.0-dashboard-update">la dashboard arriva in beta pubblica</a>!</strong>',
                    tr: '<strong>🎄 Takvimin son kutusu: <a href="https://raidprotect.bot/tr/blog/4.0.0-dashboard-update">dashboard herkese açık betada</a>!</strong>',
                    vi: '<strong>🎄 Ô cuối của lịch: <a href="https://raidprotect.bot/vi/blog/4.0.0-dashboard-update">dashboard ra mắt bản beta công khai</a>!</strong>',
                    ja: '<strong>🎄 カレンダー最後の扉：<a href="https://raidprotect.bot/ja/blog/4.0.0-dashboard-update">ダッシュボードが公開ベータで登場</a>！</strong>',
                    'zh-CN': '<strong>🎄 日历的最后一格：<a href="https://raidprotect.bot/zh-CN/blog/4.0.0-dashboard-update">控制面板开启公开测试</a>！</strong>',
                    'zh-TW': '<strong>🎄 月曆的最後一格：<a href="https://raidprotect.bot/zh-TW/blog/4.0.0-dashboard-update">控制面板開啟公開測試</a>！</strong>',
                    id: '<strong>🎄 Kotak terakhir kalender: <a href="https://raidprotect.bot/id/blog/4.0.0-dashboard-update">dashboard hadir dalam beta publik</a>!</strong>',
                    cs: '<strong>🎄 Poslední okénko kalendáře: <a href="https://raidprotect.bot/cs/blog/4.0.0-dashboard-update">dashboard přichází do veřejné bety</a>!</strong>',
                    da: '<strong>🎄 Kalenderens sidste låge: <a href="https://raidprotect.bot/da/blog/4.0.0-dashboard-update">dashboardet kommer i offentlig beta</a>!</strong>',
                    hr: '<strong>🎄 Posljednji prozorčić kalendara: <a href="https://raidprotect.bot/hr/blog/4.0.0-dashboard-update">dashboard stiže u javnu betu</a>!</strong>',
                    lt: '<strong>🎄 Paskutinis kalendoriaus langelis: <a href="https://raidprotect.bot/lt/blog/4.0.0-dashboard-update">valdymo skydelis pasirodo viešoje beta versijoje</a>!</strong>',
                    hu: '<strong>🎄 A naptár utolsó ablaka: <a href="https://raidprotect.bot/hu/blog/4.0.0-dashboard-update">a dashboard nyilvános bétába érkezik</a>!</strong>',
                    nl: '<strong>🎄 Laatste vakje van de kalender: <a href="https://raidprotect.bot/nl/blog/4.0.0-dashboard-update">het dashboard komt in publieke bèta</a>!</strong>',
                    no: '<strong>🎄 Kalenderens siste luke: <a href="https://raidprotect.bot/no/blog/4.0.0-dashboard-update">dashbordet kommer i åpen beta</a>!</strong>',
                    pl: '<strong>🎄 Ostatnie okienko kalendarza: <a href="https://raidprotect.bot/pl/blog/4.0.0-dashboard-update">dashboard trafia do publicznej bety</a>!</strong>',
                    ro: '<strong>🎄 Ultima căsuță a calendarului: <a href="https://raidprotect.bot/ro/blog/4.0.0-dashboard-update">dashboardul ajunge în beta publică</a>!</strong>',
                    fi: '<strong>🎄 Kalenterin viimeinen luukku: <a href="https://raidprotect.bot/fi/blog/4.0.0-dashboard-update">hallintapaneeli tulee julkiseen betaan</a>!</strong>',
                    sv: '<strong>🎄 Kalenderns sista lucka: <a href="https://raidprotect.bot/sv/blog/4.0.0-dashboard-update">dashboarden kommer i öppen beta</a>!</strong>',
                    ko: '<strong>🎄 캘린더의 마지막 칸: <a href="https://raidprotect.bot/ko/blog/4.0.0-dashboard-update">대시보드가 공개 베타로 찾아와요</a>!</strong>',
                    ru: '<strong>🎄 Последнее окошко календаря: <a href="https://raidprotect.bot/ru/blog/4.0.0-dashboard-update">дашборд выходит в публичную бету</a>!</strong>',
                    uk: '<strong>🎄 Останнє віконце календаря: <a href="https://raidprotect.bot/uk/blog/4.0.0-dashboard-update">дашборд виходить у публічну бету</a>!</strong>',
                    bg: '<strong>🎄 Последното прозорче на календара: <a href="https://raidprotect.bot/bg/blog/4.0.0-dashboard-update">дашбордът идва в публична бета</a>!</strong>',
                    el: '<strong>🎄 Το τελευταίο παράθυρο του ημερολογίου: <a href="https://raidprotect.bot/el/blog/4.0.0-dashboard-update">το dashboard έρχεται σε δημόσιο beta</a>!</strong>',
                    hi: '<strong>🎄 कैलेंडर का आख़िरी खाना: <a href="https://raidprotect.bot/hi/blog/4.0.0-dashboard-update">डैशबोर्ड पब्लिक बीटा में आ रहा है</a>!</strong>',
                    th: '<strong>🎄 ช่องสุดท้ายของปฏิทิน: <a href="https://raidprotect.bot/th/blog/4.0.0-dashboard-update">แดชบอร์ดมาแล้วในเบต้าสาธารณะ</a>!</strong>'
                }
            }
        },
        clientModules: [require.resolve('./src/clientModules/featureBadges.ts')],
        plugins: [
            commandsPlugin,
            require.resolve('./plugins/feature-catalog'),
            require.resolve('./plugins/llms-txt'),
            require.resolve('./plugins/social-preview'),
            require.resolve('./plugins/advent-teaser'),
            [
                '@docusaurus/plugin-client-redirects',
                {
                    // La liste des commandes a quitté la doc. Et l'ancienne doc bêta : chaque adresse mène à la même page de la doc.
                    createRedirects: (path: string) => path === '/commands'
                        ? ['/docs/commands', '/docs/beta/commands']
                        : /^\/docs(\/|$)/.test(path) ? [path.replace('/docs', '/docs/beta')] : undefined,
                },
            ],
            [
                'docusaurus-plugin-enhanced-local-search',
                {
                    // Documentation, commandes, FAQ, glossaire, blog et offres (Premium, Business) : les
                    // autres pages marketing et les pages légales ne sont pas indexées.
                    ignorePatterns: ['^/(?!(docs|commands|faq|facts|learn|blog|premium|business)(/|$))'],
                    // Ordre par défaut : documentation, glossaire, offres, blog. La catégorie de
                    // la page où l'on ouvre la recherche passe devant (contextualPriority).
                    categories: [
                        {id: 'docs', match: '^/(docs|commands|faq|facts)(/|$)', label: {fr: 'Documentation', en: 'Documentation', de: 'Dokumentation', es: 'Documentación', pt: 'Documentação', it: 'Documentazione', tr: 'Dokümantasyon', vi: 'Tài liệu', ja: 'ドキュメント', 'zh-CN': '文档', 'zh-TW': '文件', id: 'Dokumentasi', cs: 'Dokumentace', da: 'Dokumentation', hr: 'Dokumentacija', lt: 'Dokumentacija', hu: 'Dokumentáció', nl: 'Documentatie', no: 'Dokumentasjon', pl: 'Dokumentacja', ro: 'Documentație', fi: 'Dokumentaatio', sv: 'Dokumentation', ko: '문서', ru: 'Документация', uk: 'Документація', bg: 'Документация', el: 'Τεκμηρίωση', hi: 'दस्तावेज़ीकरण', th: 'เอกสาร'}, priority: 3},
                        {id: 'glossary', match: '^/learn(/|$)', label: {fr: 'Glossaire', en: 'Glossary', de: 'Glossar', es: 'Glosario', pt: 'Glossário', it: 'Glossario', tr: 'Sözlük', vi: 'Thuật ngữ', ja: '用語集', 'zh-CN': '术语表', 'zh-TW': '術語表', id: 'Glosarium', cs: 'Slovník', da: 'Ordliste', hr: 'Rječnik', lt: 'Žodynėlis', hu: 'Szószedet', nl: 'Woordenboek', no: 'Ordliste', pl: 'Słownik', ro: 'Glosar', fi: 'Sanasto', sv: 'Ordlista', ko: '용어집', ru: 'Глоссарий', uk: 'Глосарій', bg: 'Речник', el: 'Γλωσσάρι', hi: 'शब्दावली', th: 'อภิธานศัพท์'}, priority: 2},
                        {id: 'offers', match: '^/(premium|business)(/|$)', label: {fr: 'Offres', en: 'Plans', de: 'Angebote', es: 'Planes', pt: 'Planos', it: 'Piani', tr: 'Planlar', vi: 'Gói', ja: 'プラン', 'zh-CN': '方案', 'zh-TW': '方案', id: 'Penawaran', cs: 'Nabídky', da: 'Tilbud', hr: 'Ponude', lt: 'Pasiūlymai', hu: 'Ajánlatok', nl: 'Aanbiedingen', no: 'Tilbud', pl: 'Oferty', ro: 'Oferte', fi: 'Tarjoukset', sv: 'Erbjudanden', ko: '플랜', ru: 'Предложения', uk: 'Пропозиції', bg: 'Оферти', el: 'Προσφορές', hi: 'ऑफ़र', th: 'แพ็กเกจ'}, priority: 1},
                        {id: 'blog', match: '^/blog(/|$)', label: 'Blog', priority: 0},
                        // Sans match : regroupe les entrées manuelles, toujours en tête.
                        {id: 'quick', label: quickLinks, priority: 10},
                    ],
                    // Le changelog et la liste des commandes citent tout : la page du sujet passe devant.
                    pageBoosts: [
                        {match: '^/docs/changelog', boost: 0.5},
                        {match: '^/commands', boost: 0.8},
                    ],
                    // Une seule liste pour toutes les langues : un terme absent d'une
                    // langue n'y a simplement aucun effet.
                    synonyms: [
                        ['mp', 'dm', 'message privé', 'messages privés', 'direct message', 'private message'],
                        ['ban', 'bannissement', 'bannir', 'bann', 'baneo', 'banimento'],
                        ['kick', 'expulsion', 'expulser', 'expulsar', 'rauswurf'],
                        ['membre', 'utilisateur'],
                        ['member', 'user'],
                        ['mitglied', 'benutzer', 'nutzer'],
                        ['miembro', 'usuario'],
                        ['membro', 'usuário'],
                        ['raid', 'raidmode'],
                    ],
                    // Raccourcis mis en avant quand on tape « ajouter », « premium »…
                    customEntries: [
                        {
                            title: {fr: 'Ajouter le bot', en: 'Add the bot', de: 'Bot hinzufügen', es: 'Añadir el bot', pt: 'Adicionar o bot', it: 'Aggiungi il bot', tr: 'Botu ekle', vi: 'Thêm bot', ja: 'ボットを追加', 'zh-CN': '添加机器人', 'zh-TW': '新增機器人', id: 'Tambahkan bot', cs: 'Přidat bota', da: 'Tilføj botten', hr: 'Dodaj bota', lt: 'Pridėti botą', hu: 'Bot hozzáadása', nl: 'Bot toevoegen', no: 'Legg til boten', pl: 'Dodaj bota', ro: 'Adaugă botul', fi: 'Lisää botti', sv: 'Lägg till boten', ko: '봇 추가하기', ru: 'Добавить бота', uk: 'Додати бота', bg: 'Добави бота', el: 'Προσθήκη του bot', hi: 'बॉट जोड़ें', th: 'เพิ่มบอท'},
                            url: {
                                fr: 'https://raidprotect.bot/invite?from=site',
                                en: 'https://raidprotect.bot/en/invite?from=site',
                                de: 'https://raidprotect.bot/de/invite?from=site',
                                es: 'https://raidprotect.bot/es/invite?from=site',
                                pt: 'https://raidprotect.bot/pt/invite?from=site',
                                it: 'https://raidprotect.bot/it/invite?from=site',
                                tr: 'https://raidprotect.bot/tr/invite?from=site',
                                vi: 'https://raidprotect.bot/vi/invite?from=site',
                                ja: 'https://raidprotect.bot/ja/invite?from=site',
                                'zh-CN': 'https://raidprotect.bot/zh-CN/invite?from=site',
                                'zh-TW': 'https://raidprotect.bot/zh-TW/invite?from=site',
                                id: 'https://raidprotect.bot/id/invite?from=site',
                                cs: 'https://raidprotect.bot/cs/invite?from=site',
                                da: 'https://raidprotect.bot/da/invite?from=site',
                                hr: 'https://raidprotect.bot/hr/invite?from=site',
                                lt: 'https://raidprotect.bot/lt/invite?from=site',
                                hu: 'https://raidprotect.bot/hu/invite?from=site',
                                nl: 'https://raidprotect.bot/nl/invite?from=site',
                                no: 'https://raidprotect.bot/no/invite?from=site',
                                pl: 'https://raidprotect.bot/pl/invite?from=site',
                                ro: 'https://raidprotect.bot/ro/invite?from=site',
                                fi: 'https://raidprotect.bot/fi/invite?from=site',
                                sv: 'https://raidprotect.bot/sv/invite?from=site',
                                ko: 'https://raidprotect.bot/ko/invite?from=site',
                                ru: 'https://raidprotect.bot/ru/invite?from=site',
                                uk: 'https://raidprotect.bot/uk/invite?from=site',
                                bg: 'https://raidprotect.bot/bg/invite?from=site',
                                el: 'https://raidprotect.bot/el/invite?from=site',
                                hi: 'https://raidprotect.bot/hi/invite?from=site',
                                th: 'https://raidprotect.bot/th/invite?from=site',
                            },
                            description: {
                                fr: 'Invitez RaidProtect sur votre serveur Discord.',
                                en: 'Invite RaidProtect to your Discord server.',
                                de: 'Laden Sie RaidProtect auf Ihren Discord-Server ein.',
                                es: 'Invita a RaidProtect a tu servidor de Discord.',
                                pt: 'Convide o RaidProtect para o seu servidor do Discord.',
                                it: 'Invita RaidProtect nel tuo server Discord.',
                                tr: 'RaidProtect\'i Discord sunucuna davet et.',
                                vi: 'Mời RaidProtect vào máy chủ Discord của bạn.',
                                ja: 'RaidProtect を Discord サーバーに招待します。',
                                'zh-CN': '邀请 RaidProtect 加入你的 Discord 服务器。',
                                'zh-TW': '邀請 RaidProtect 加入你的 Discord 伺服器。',
                                id: 'Undang RaidProtect ke server Discord kamu.',
                                cs: 'Pozvěte RaidProtect na svůj server na Discordu.',
                                da: 'Inviter RaidProtect til din Discord-server.',
                                hr: 'Pozovite RaidProtect na svoj Discord poslužitelj.',
                                lt: 'Pakvieskite RaidProtect į savo Discord serverį.',
                                hu: 'Hívd meg a RaidProtectet a Discord-szerveredre.',
                                nl: 'Nodig RaidProtect uit op je Discord-server.',
                                no: 'Inviter RaidProtect til Discord-serveren din.',
                                pl: 'Zaproś RaidProtect na swój serwer Discord.',
                                ro: 'Invită RaidProtect pe serverul tău Discord.',
                                fi: 'Kutsu RaidProtect Discord-palvelimellesi.',
                                sv: 'Bjud in RaidProtect till din Discord-server.',
                                ko: 'RaidProtect를 Discord 서버에 초대하세요.',
                                ru: 'Пригласите RaidProtect на свой сервер Discord.',
                                uk: 'Запросіть RaidProtect на свій сервер Discord.',
                                bg: 'Покани RaidProtect в своя Discord сървър.',
                                el: 'Προσκαλέστε το RaidProtect στον διακομιστή σας στο Discord.',
                                hi: 'RaidProtect को अपने Discord सर्वर पर इनवाइट करें।',
                                th: 'เชิญ RaidProtect เข้าสู่เซิร์ฟเวอร์ Discord ของคุณ',
                            },
                            keywords: {
                                fr: ['inviter', 'invitation', 'installer', 'rajouter'],
                                en: ['invite', 'install'],
                                de: ['einladen', 'installieren', 'hinzufügen'],
                                es: ['invitar', 'instalar', 'agregar'],
                                pt: ['convidar', 'instalar'],
                                it: ['invita', 'installa'],
                                tr: ['davet', 'kur'],
                                vi: ['mời', 'cài đặt'],
                                ja: ['招待', '導入'],
                                'zh-CN': ['邀请', '安装'],
                                'zh-TW': ['邀請', '安裝'],
                                id: ['undang', 'undangan', 'pasang', 'instal', 'tambahkan'],
                                cs: ['pozvat', 'pozvánka', 'přidat', 'nainstalovat', 'instalace'],
                                da: ['invitere', 'invitation', 'installere', 'tilføje'],
                                hr: ['pozvati', 'pozivnica', 'instalirati', 'dodati'],
                                lt: ['kviesti', 'kvietimas', 'įdiegti', 'pridėti'],
                                hu: ['meghívás', 'meghív', 'telepítés', 'hozzáadás'],
                                nl: ['uitnodigen', 'uitnodiging', 'installeren', 'toevoegen'],
                                no: ['invitere', 'invitasjon', 'installere', 'legge til'],
                                pl: ['zaproś', 'zaproszenie', 'dodaj', 'zainstaluj', 'instalacja'],
                                ro: ['invită','invitație','instalare','adăugare'],
                                fi: ['kutsu', 'kutsua', 'asentaa', 'lisätä'],
                                sv: ['bjuda in', 'inbjudan', 'installera', 'lägga till'],
                                ko: ['초대', '초대하기', '설치', '봇 추가', 'invite'],
                                ru: ['пригласить', 'приглашение', 'установить', 'добавить'],
                                uk: ['запросити', 'запрошення', 'встановити', 'інсталювати'],
                                bg: ['покани', 'покана', 'инсталирай', 'добави'],
                                el: ['πρόσκληση', 'προσκαλώ', 'εγκατάσταση', 'προσθήκη', 'invite', 'install'],
                                hi: ['इनवाइट', 'इंस्टॉल', 'जोड़ना', 'बॉट जोड़ें'],
                                th: ['เชิญ', 'คำเชิญ', 'ติดตั้ง', 'เพิ่มบอท'],
                            },
                            category: quickLinks,
                            priority: 2,
                        },
                        // standalone : la page Premium est indexée (catégorie Offres), le
                        // raccourci reste un résultat à part, en tête.
                        {
                            title: 'Premium',
                            url: '/premium',
                            description: {
                                fr: 'Personnalisez le bot aux couleurs de votre serveur et débloquez les fonctionnalités avancées.',
                                en: "Customize the bot with your server's identity and unlock advanced features.",
                                de: 'Passen Sie den Bot an Ihren Server an und schalten Sie erweiterte Funktionen frei.',
                                es: 'Personaliza el bot con la identidad de tu servidor y desbloquea funciones avanzadas.',
                                pt: 'Personalize o bot com a identidade do seu servidor e desbloqueie recursos avançados.',
                                it: 'Personalizza il bot con l\'identità del tuo server e sblocca funzioni avanzate.',
                                tr: 'Botu sunucunuzun kimliğiyle özelleştirin ve gelişmiş özelliklerin kilidini açın.',
                                vi: 'Tùy chỉnh bot theo bản sắc máy chủ của bạn và mở khóa các tính năng nâng cao.',
                                ja: 'ボットをサーバーのアイデンティティに合わせてカスタマイズし、高度な機能を解放します。',
                                'zh-CN': '使用服务器专属形象自定义机器人，并解锁高级功能。',
                                'zh-TW': '以伺服器專屬形象自訂機器人，並解鎖進階功能。',
                                id: 'Sesuaikan bot dengan identitas server kamu dan buka fitur lanjutan.',
                                cs: 'Přizpůsobte bota podle svého serveru a odemkněte pokročilé funkce.',
                                da: 'Tilpas botten med din servers udtryk, og lås op for avancerede funktioner.',
                                hr: 'Prilagodite bota identitetu svojeg poslužitelja i otključajte napredne značajke.',
                                lt: 'Pritaikykite botą savo serverio stiliui ir atrakinkite išplėstines funkcijas.',
                                hu: "Szabd testre a botot a szervered arculatára, és oldd fel a fejlett funkciókat.",
                                nl: 'Pas de bot aan aan de uitstraling van je server en ontgrendel de geavanceerde functies.',
                                no: 'Tilpass boten med serverens farger og lås opp avanserte funksjoner.',
                                pl: 'Dopasuj bota do swojego serwera i odblokuj zaawansowane funkcje.',
                                ro: 'Personalizează botul în culorile serverului tău și deblochează funcțiile avansate.',
                                fi: 'Mukauta botti palvelimesi ilmeeseen ja avaa edistyneet ominaisuudet.',
                                sv: 'Anpassa boten efter din servers profil och lås upp avancerade funktioner.',
                                ko: '서버의 개성에 맞게 봇을 꾸미고 고급 기능을 사용해 보세요.',
                                ru: 'Оформите бота в стиле своего сервера и откройте расширенные функции.',
                                uk: 'Налаштуйте бота під стиль вашого сервера та відкрийте розширені функції.',
                                bg: 'Персонализирай бота според идентичността на сървъра си и отключи разширените функции.',
                                el: 'Προσαρμόστε το bot στα χρώματα του διακομιστή σας και ξεκλειδώστε τις προηγμένες λειτουργίες.',
                                hi: 'बॉट को अपने सर्वर की पहचान के हिसाब से कस्टमाइज़ करें और एडवांस्ड फ़ीचर खोलें।',
                                th: 'ปรับแต่งบอทให้เข้ากับเอกลักษณ์ของเซิร์ฟเวอร์ และปลดล็อกฟีเจอร์ขั้นสูง',
                            },
                            keywords: {
                                fr: ['abonnement', 'payant', 'prix', 'tarif', 'personnaliser', 'customiser', 'custom', 'avatar', 'bannière', 'pseudo', 'combien ça coûte', 'coûter', 'gratuit'],
                                en: ['subscription', 'paid', 'price', 'pricing', 'customize', 'custom', 'avatar', 'banner', 'nickname', 'how much does it cost', 'costs', 'free'],
                                de: ['abonnement', 'abo', 'preis', 'anpassen', 'custom', 'avatar', 'banner', 'wie viel kostet', 'Kosten', 'kostenlos'],
                                es: ['suscripción', 'pago', 'precio', 'personalizar', 'custom', 'avatar', 'banner', 'cuánto cuesta', 'coste', 'gratis'],
                                pt: ['assinatura', 'pago', 'preço', 'personalizar', 'custom', 'avatar', 'banner', 'quanto custa', 'custo', 'grátis'],
                                it: ['abbonamento', 'a pagamento', 'prezzo', 'prezzi', 'personalizza', 'custom', 'avatar', 'banner', 'nickname', 'quanto costa', 'costo', 'gratis'],
                                tr: ['abonelik', 'ücretli', 'fiyat', 'fiyatlandırma', 'özelleştir', 'özel', 'avatar', 'banner', 'takma ad', 'ne kadar', 'ücret', 'ücretsiz'],
                                vi: ['đăng ký', 'trả phí', 'giá', 'bảng giá', 'tùy chỉnh', 'custom', 'avatar', 'banner', 'biệt danh', 'giá bao nhiêu', 'bao nhiêu tiền', 'miễn phí'],
                                ja: ['サブスクリプション', '有料', '価格', '料金', 'カスタマイズ', 'カスタム', 'アバター', 'バナー', 'ニックネーム', 'いくら', '値段', '無料'],
                                'zh-CN': ['订阅', '付费', '价格', '定价', '自定义', '定制', '头像', '横幅', '昵称', '多少钱', '费用', '免费'],
                                'zh-TW': ['訂閱', '付費', '價格', '定價', '自訂', '客製', '頭像', '橫幅', '暱稱', '多少錢', '費用', '免費'],
                                id: ['langganan', 'berbayar', 'harga', 'tarif', 'kustomisasi', 'custom', 'avatar', 'banner', 'nama panggilan', 'berapa harga', 'biaya', 'gratis'],
                                cs: ['předplatné', 'placený', 'cena', 'tarif', 'přizpůsobit', 'úprava', 'custom', 'avatar', 'banner', 'přezdívka', 'kolik stojí', 'náklady', 'zdarma'],
                                da: ['abonnement', 'betalt', 'pris', 'priser', 'tilpasse', 'custom', 'avatar', 'banner', 'kaldenavn', 'hvad koster', 'koster', 'gratis'],
                                hr: ['pretplata', 'plaćeno', 'cijena', 'cjenik', 'prilagodba', 'prilagoditi', 'avatar', 'baner', 'nadimak', 'koliko košta', 'trošak', 'besplatno'],
                                lt: ['prenumerata', 'mokama', 'kaina', 'kainos', 'pritaikyti', 'avataras', 'reklamjuostė', 'slapyvardis', 'kiek kainuoja', 'mokestis', 'nemokamai'],
                                hu: ['előfizetés', 'fizetős', 'ár', 'árazás', 'testreszabás', 'avatar', 'banner', 'becenév', 'mennyibe kerül', 'költség', 'ingyenes'],
                                nl: ['abonnement', 'betaald', 'prijs', 'tarief', 'aanpassen', 'avatar', 'banner', 'bijnaam', 'hoeveel kost', 'kosten', 'gratis'],
                                no: ['abonnement', 'betalt', 'pris', 'priser', 'tilpasse', 'avatar', 'banner', 'kallenavn', 'hva koster', 'koster', 'gratis'],
                                pl: ['subskrypcja', 'płatny', 'cena', 'cennik', 'personalizacja', 'dostosuj', 'awatar', 'baner', 'pseudonim', 'ile kosztuje', 'koszt', 'za darmo'],
                                ro: ['abonament','preț','personalizare','custom','avatar','banner', 'cât costă', 'cost', 'gratuit'],
                                fi: ['tilaus', 'maksullinen', 'hinta', 'mukauttaa', 'avatar', 'banneri', 'paljonko maksaa', 'maksaa', 'ilmainen'],
                                sv: ['abonnemang', 'betald', 'pris', 'prislista', 'anpassa', 'custom', 'avatar', 'banner', 'smeknamn', 'vad kostar', 'kostar', 'gratis'],
                                ko: ['구독', '유료', '가격', '요금', '커스터마이징', '커스텀', '아바타', '배너', '닉네임', '가격이 얼마', '비용', '무료'],
                                ru: ['подписка', 'платный', 'цена', 'тариф', 'настроить', 'кастомизация', 'аватар', 'баннер', 'ник', 'премиум', 'сколько стоит', 'стоимость', 'бесплатно'],
                                uk: ['підписка', 'платний', 'ціна', 'тариф', 'персоналізація', 'кастомізація', 'аватар', 'банер', 'нікнейм', 'преміум', 'скільки коштує', 'вартість', 'безкоштовно'],
                                bg: ['абонамент', 'платен', 'цена', 'персонализиране', 'аватар', 'банер', 'прякор', 'премиум', 'колко струва', 'разходи', 'безплатно'],
                                el: ['συνδρομή', 'επί πληρωμή', 'τιμή', 'τιμολόγηση', 'προσαρμογή', 'custom', 'avatar', 'banner', 'ψευδώνυμο', 'πόσο κοστίζει', 'κόστος', 'δωρεάν'],
                                hi: ['सब्सक्रिप्शन', 'पेड', 'कीमत', 'प्राइसिंग', 'कस्टमाइज़', 'कस्टम', 'अवतार', 'बैनर', 'निकनेम', 'प्रीमियम', 'कीमत कितनी', 'कितने का', 'मुफ़्त'],
                                th: ['สมัครสมาชิก', 'เสียเงิน', 'ราคา', 'ปรับแต่ง', 'อวตาร', 'แบนเนอร์', 'ชื่อเล่น', 'พรีเมียม', 'ราคาเท่าไหร่', 'กี่บาท', 'ฟรี'],
                            },
                            category: quickLinks,
                            standalone: true,
                        },
                        {
                            title: 'RaidProtect Business',
                            url: '/business',
                            description: {
                                fr: 'Un bot entièrement sur mesure, une instance dédiée et un suivi humain pour les grandes communautés.',
                                en: 'A fully custom bot, a dedicated instance and human follow-up for large communities.',
                                de: 'Ein vollständig maßgeschneiderter Bot, eine eigene Instanz und persönliche Betreuung für große Communities.',
                                es: 'Un bot totalmente a medida, una instancia dedicada y seguimiento humano para grandes comunidades.',
                                pt: 'Um bot totalmente sob medida, uma instância dedicada e acompanhamento humano para grandes comunidades.',
                                it: 'Un bot completamente su misura, un\'istanza dedicata e un supporto umano per le grandi community.',
                                tr: 'Tamamen özel bir bot, ayrılmış bir örnek ve büyük topluluklar için insan desteği.',
                                vi: 'Bot hoàn toàn tùy biến, phiên bản riêng biệt và hỗ trợ trực tiếp cho các cộng đồng lớn.',
                                ja: '完全にカスタムしたボット、専用インスタンス、大規模コミュニティ向けの人によるサポート。',
                                'zh-CN': '完全定制的机器人、专属实例，以及面向大型社区的人工跟进。',
                                'zh-TW': '完全客製的機器人、專屬實例，以及針對大型社群的人工跟進。',
                                id: 'Bot yang sepenuhnya dibuat sesuai kebutuhan, instance khusus, dan pendampingan langsung oleh manusia untuk komunitas besar.',
                                cs: 'Bot na míru, vyhrazená instance a osobní péče pro velké komunity.',
                                da: 'En helt skræddersyet bot, en dedikeret instans og personlig opfølgning til store fællesskaber.',
                                hr: 'Potpuno prilagođen bot, namjenska instanca i ljudska podrška za velike zajednice.',
                                lt: 'Visiškai pagal užsakymą sukurtas botas, atskira instancija ir žmogaus palaikymas didelėms bendruomenėms.',
                                hu: 'Teljesen egyedi bot, dedikált példány és személyes kísérés nagy közösségeknek.',
                                nl: 'Een volledig op maat gemaakte bot, een eigen instantie en persoonlijke begeleiding voor grote communities.',
                                no: 'En helt skreddersydd bot, en dedikert instans og personlig oppfølging for store fellesskap.',
                                pl: 'Bot szyty na miarę, dedykowana instancja i opieka prowadzona przez ludzi dla dużych społeczności.',
                                ro: 'Un bot complet personalizat, o instanță dedicată și asistență umană pentru comunitățile mari.',
                                fi: 'Täysin räätälöity botti, oma instanssi ja henkilökohtainen seuranta suurille yhteisöille.',
                                sv: 'En helt skräddarsydd bot, en dedikerad instans och personlig uppföljning för stora communityn.',
                                ko: '대규모 커뮤니티를 위한 완전 맞춤형 봇, 전용 인스턴스, 전담 지원을 제공해요.',
                                ru: 'Полностью индивидуальный бот, выделенный экземпляр и личное сопровождение для крупных сообществ.',
                                uk: 'Бот, повністю створений на замовлення, виділений екземпляр і персональний супровід для великих спільнот.',
                                bg: 'Изцяло персонализиран бот, отделна инстанция и човешка поддръжка за големите общности.',
                                el: 'Ένα bot εξ ολοκλήρου φτιαγμένο στα μέτρα σας, μια αποκλειστική υποδομή και ανθρώπινη υποστήριξη για μεγάλες κοινότητες.',
                                hi: 'बड़ी कम्युनिटी के लिए पूरी तरह कस्टम बॉट, अलग इंस्टेंस और इंसानी सहयोग।',
                                th: 'บอทที่ออกแบบเฉพาะทั้งตัว อินสแตนซ์เฉพาะ และการดูแลโดยทีมงานจริง สำหรับชุมชนขนาดใหญ่',
                            },
                            keywords: {
                                fr: ['custom bot', 'bot personnalisé', 'bot sur mesure', 'marque blanche', 'instance dédiée', 'entreprise', 'business'],
                                en: ['custom bot', 'white label', 'dedicated instance', 'enterprise', 'company', 'business'],
                                de: ['custom bot', 'eigener bot', 'individueller bot', 'eigene instanz', 'unternehmen', 'business'],
                                es: ['custom bot', 'bot personalizado', 'bot a medida', 'instancia dedicada', 'empresa', 'business'],
                                pt: ['custom bot', 'bot personalizado', 'bot sob medida', 'instância dedicada', 'empresa', 'business'],
                                it: ['bot personalizzato', 'white label', 'istanza dedicata', 'enterprise', 'azienda', 'business'],
                                tr: ['özel bot', 'white label', 'ayrılmış örnek', 'kurumsal', 'şirket', 'business'],
                                vi: ['bot tùy chỉnh', 'white label', 'phiên bản riêng', 'doanh nghiệp', 'công ty', 'business'],
                                ja: ['カスタムボット', 'ホワイトラベル', '専用インスタンス', 'エンタープライズ', '企業', 'business'],
                                'zh-CN': ['定制机器人', '白标', '专属实例', '企业', '公司', 'business'],
                                'zh-TW': ['客製機器人', '白標', '專屬實例', '企業', '公司', 'business'],
                                id: ['custom bot', 'bot kustom', 'white label', 'instance khusus', 'perusahaan', 'business'],
                                cs: ['custom bot', 'bot na míru', 'white label', 'vlastní bot', 'vyhrazená instance', 'firma', 'business'],
                                da: ['custom bot', 'skræddersyet bot', 'white label', 'dedikeret instans', 'virksomhed', 'business'],
                                hr: ['custom bot', 'prilagođeni bot', 'bot po mjeri', 'white label', 'namjenska instanca', 'tvrtka', 'business'],
                                lt: ['pritaikytas botas', 'botas pagal užsakymą', 'baltoji etiketė', 'atskira instancija', 'įmonė', 'business'],
                                hu: ['egyedi bot', 'testreszabott bot', 'white label', 'dedikált példány', 'vállalati', 'business'],
                                nl: ['custom bot', 'bot op maat', 'white label', 'eigen instantie', 'bedrijf', 'business'],
                                no: ['custom bot', 'skreddersydd bot', 'white label', 'dedikert instans', 'bedrift', 'business'],
                                pl: ['custom bot', 'bot na zamówienie', 'bot na miarę', 'white label', 'dedykowana instancja', 'firma', 'business'],
                                ro: ['custom bot','bot personalizat','marcă albă','instanță dedicată','business'],
                                fi: ['custom bot', 'räätälöity botti', 'white label', 'oma instanssi', 'yritys', 'business'],
                                sv: ['custom bot', 'skräddarsydd bot', 'white label', 'dedikerad instans', 'företag', 'business'],
                                ko: ['맞춤형 봇', '커스텀 봇', '화이트 라벨', '전용 인스턴스', '기업', '비즈니스', 'business'],
                                ru: ['кастомный бот', 'индивидуальный бот', 'бот под заказ', 'белая метка', 'выделенный экземпляр', 'компания', 'business'],
                                uk: ['custom bot', 'бот на замовлення', 'індивідуальний бот', 'white label', 'виділений екземпляр', 'бізнес'],
                                bg: ['custom bot', 'персонализиран бот', 'бот по поръчка', 'white label', 'отделна инстанция', 'фирма', 'business'],
                                el: ['custom bot', 'προσαρμοσμένο bot', 'bot κατά παραγγελία', 'white label', 'αποκλειστική υποδομή', 'επιχείρηση', 'business'],
                                hi: ['कस्टम बॉट', 'व्हाइट लेबल', 'डेडिकेटेड इंस्टेंस', 'एंटरप्राइज़', 'कंपनी', 'बिज़नेस'],
                                th: ['custom bot', 'บอทเฉพาะ', 'บอทที่ออกแบบเฉพาะ', 'white label', 'อินสแตนซ์เฉพาะ', 'องค์กร', 'business'],
                            },
                            category: quickLinks,
                            standalone: true,
                        },
                        {
                            title: {fr: 'Serveur de support', en: 'Support server', de: 'Support-Server', es: 'Servidor de soporte', pt: 'Servidor de suporte', it: 'Server di supporto', tr: 'Destek sunucusu', vi: 'Máy chủ hỗ trợ', ja: 'サポートサーバー', 'zh-CN': '支持服务器', 'zh-TW': '支援伺服器', id: 'Server dukungan', cs: 'Server podpory', da: 'Supportserver', hr: 'Poslužitelj za podršku', lt: 'Pagalbos serveris', hu: 'Támogatási szerver', nl: 'Supportserver', no: 'Supportserver', pl: 'Serwer wsparcia', ro: 'Server de suport', fi: 'Tukipalvelin', sv: 'Supportserver', ko: '지원 서버', ru: 'Сервер поддержки', uk: 'Сервер підтримки', bg: 'Сървър за поддръжка', el: 'Διακομιστής υποστήριξης', hi: 'सपोर्ट सर्वर', th: 'เซิร์ฟเวอร์ซัพพอร์ต'},
                            url: 'https://discord.com/invite/raidprotect',
                            keywords: {
                                fr: ['aide', 'contact', 'discord'],
                                en: ['help', 'contact', 'discord'],
                                de: ['hilfe', 'kontakt', 'discord'],
                                es: ['ayuda', 'contacto', 'discord'],
                                pt: ['ajuda', 'contato', 'discord'],
                                it: ['aiuto', 'contatto', 'discord'],
                                tr: ['yardım', 'iletişim', 'discord'],
                                vi: ['trợ giúp', 'liên hệ', 'discord'],
                                ja: ['ヘルプ', '連絡', 'discord'],
                                'zh-CN': ['帮助', '联系', 'discord'],
                                'zh-TW': ['說明', '聯絡', 'discord'],
                                id: ['bantuan', 'kontak', 'discord'],
                                cs: ['pomoc', 'podpora', 'kontakt', 'discord'],
                                da: ['hjælp', 'kontakt', 'discord'],
                                hr: ['pomoć', 'kontakt', 'discord'],
                                lt: ['pagalba', 'kontaktai', 'discord'],
                                hu: ['segítség', 'kapcsolat', 'discord', 'támogatás'],
                                nl: ['hulp', 'contact', 'discord'],
                                no: ['hjelp', 'kontakt', 'discord'],
                                pl: ['pomoc', 'kontakt', 'wsparcie', 'discord'],
                                ro: ['ajutor','contact','suport','discord'],
                                fi: ['apua', 'tuki', 'yhteystiedot', 'discord'],
                                sv: ['hjälp', 'kontakt', 'discord'],
                                ko: ['도움', '도움말', '문의', '연락', '디스코드', 'discord'],
                                ru: ['помощь', 'контакты', 'поддержка', 'discord'],
                                uk: ['допомога', 'контакти', 'discord'],
                                bg: ['помощ', 'контакт', 'поддръжка', 'discord'],
                                el: ['βοήθεια', 'επικοινωνία', 'υποστήριξη', 'discord'],
                                hi: ['मदद', 'संपर्क', 'सपोर्ट', 'discord'],
                                th: ['ช่วยเหลือ', 'ติดต่อ', 'ซัพพอร์ต', 'discord'],
                            },
                            category: quickLinks,
                        },
                    ],
                    // Affichées quand le champ est vide (fenêtre ⌘K et page /search).
                    suggestions: [
                        {label: {fr: 'Installation', en: 'Installation', de: 'Installation', es: 'Instalación', pt: 'Instalação', it: 'Installazione', tr: 'Kurulum', vi: 'Cài đặt', ja: 'インストール', 'zh-CN': '安装', 'zh-TW': '安裝', id: 'Instalasi', cs: 'Instalace', da: 'Installation', hr: 'Instalacija', lt: 'Diegimas', hu: 'Telepítés', nl: 'Installatie', no: 'Installasjon', pl: 'Instalacja', ro: 'Instalare', fi: 'Asennus', sv: 'Installation', ko: '설치', ru: 'Установка', uk: 'Встановлення', bg: 'Инсталиране', el: 'Εγκατάσταση', hi: 'इंस्टॉलेशन', th: 'การติดตั้ง'}, href: '/docs/setup'},
                        {label: 'Captcha', href: '/docs/features/captcha'},
                        {label: {fr: 'Anti-spam', en: 'Anti-spam', de: 'Anti-Spam', es: 'Anti-spam', pt: 'Anti-spam', it: 'Anti-spam', tr: 'Anti-spam', vi: 'Chống spam', ja: 'スパム対策', 'zh-CN': '反垃圾信息', 'zh-TW': '防垃圾訊息', id: 'Anti-spam', cs: 'Anti-spam', da: 'Anti-spam', hr: 'Anti-spam', lt: 'Anti-spam', hu: 'Anti-spam', nl: 'Antispam', no: 'Anti-spam', pl: 'Anti-spam', ro: 'Anti-spam', fi: 'Anti-spam', sv: 'Antispam', ko: '스팸 방지', ru: 'Антиспам', uk: 'Антиспам', bg: 'Анти-спам', el: 'Anti-spam', hi: 'एंटी-स्पैम', th: 'ป้องกันสแปม'}, href: '/docs/features/anti-spam'},
                        {label: {fr: 'Mode raid', en: 'Raid mode', de: 'Raid-Modus', es: 'Modo raid', pt: 'Modo raid', it: 'Modalità raid', tr: 'Raid modu', vi: 'Chế độ raid', ja: 'レイドモード', 'zh-CN': '突袭模式', 'zh-TW': '突襲模式', id: 'Mode raid', cs: 'Režim raidu', da: 'Raid-tilstand', hr: 'RaidMode', lt: 'Raid režimas', hu: 'Raid mód', nl: 'Raidmodus', no: 'Raidmodus', pl: 'RaidMode', ro: 'Mod anti-raid', fi: 'RaidMode', sv: 'Raidläge', ko: '레이드 모드', ru: 'Режим рейда', uk: 'Режим рейду', bg: 'Режим срещу рейд', el: 'RaidMode', hi: 'रेडमोड', th: 'โหมดป้องกันเรด'}, href: '/docs/features/raid-mode'},
                        {label: {fr: 'Liste des commandes', en: 'Command list', de: 'Befehlsliste', es: 'Lista de comandos', pt: 'Lista de comandos', it: 'Elenco dei comandi', tr: 'Komut listesi', vi: 'Danh sách lệnh', ja: 'コマンド一覧', 'zh-CN': '命令列表', 'zh-TW': '指令列表', id: 'Daftar perintah', cs: 'Seznam příkazů', da: 'Liste over kommandoer', hr: 'Popis naredbi', lt: 'Komandų sąrašas', hu: 'Parancslista', nl: 'Lijst met commando’s', no: 'Kommandoliste', pl: 'Lista komend', ro: 'Lista comenzilor', fi: 'Komentoluettelo', sv: 'Kommandolista', ko: '명령어 목록', ru: 'Список команд', uk: 'Список команд', bg: 'Списък на командите', el: 'Λίστα εντολών', hi: 'कमांड की सूची', th: 'รายการคำสั่ง'}, href: '/commands'},
                    ],
                    searchPagePath: 'search',
                } satisfies Partial<SearchOptions>,
            ],
        ],
        presets: [
            [
                'classic',
                {
                    docs: {
                        routeBasePath: '/docs',
                        sidebarPath: './sidebars.ts',
                        remarkPlugins: [remarkTocIcons, remarkFaqSchema, remarkCommands, [remarkInviteSource, {from: 'docs'}]],
                        editUrl: 'https://github.com/raidprotect/docs/tree/master/',
                        admonitions: {
                            keywords: ['note', 'tip', 'info', 'warning', 'danger'],
                            extendDefaults: true
                        },
                        breadcrumbs: true,    
                        sidebarCollapsible: true,
                        sidebarCollapsed: false,
                        editLocalizedFiles: true,
                        showLastUpdateAuthor: false,
                        showLastUpdateTime: true,
                    },
                    blog: {
                        blogTitle: 'Mises à jour et actualités de RaidProtect',
                        blogSidebarCount: 10,
                        blogSidebarTitle: 'Blog',
                        routeBasePath: '/blog',
                        remarkPlugins: [[remarkInviteSource, {from: 'site'}]],
                    },
                    pages: {
                        path: 'src/pages',
                        routeBasePath: '/',
                        include: ['**/*.{js,jsx,ts,tsx,md,mdx}'],
                    },
                    sitemap: {
                        lastmod: 'date',
                        ignorePatterns: ['/tools/**', '**/tools/**'],
                        filename: 'sitemap.xml',
                        changefreq: null,
                        async createSitemapItems(params) {
                            const items = await params.defaultCreateSitemapItems(params)
                            const isHome = (url: string) => new RegExp(`^https://raidprotect\\.bot/(${localePrefixes})?/?$`).test(url)
                            return items.map(i => ({
                                ...i,
                                url: isHome(i.url) ? i.url.replace(/(?<=bot\/.+)\/$/, '') : i.url,
                                priority: isHome(i.url)
                                    ? 1.0
                                    : urlPriorities[i.url.replace(new RegExp(`https://raidprotect\\.bot/((${localePrefixes})/)?docs/`), '')] ?? 0.5
                            }))
                        },
                    },
                    theme: {
                        customCss: './src/css/custom.css',
                    },
                } satisfies Preset.Options,
            ],
        ],
        headTags: [
            {
                tagName: 'script',
                attributes: {
                    type: 'application/ld+json'
                },
                innerHTML: JSON.stringify({
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "Organization",
                            "@id": "https://raidprotect.bot/#organization",
                            "name": "RaidProtect",
                            "url": "https://raidprotect.bot/",
                            "logo": {
                                "@type": "ImageObject",
                                "url": "https://raidprotect.bot/img/logo.png",
                                "contentUrl": "https://raidprotect.bot/img/logo.png"
                            },
                            "description": "RaidProtect develops a Discord protection bot featuring captcha verification, anti-spam, raid mode and centralized moderation.",
                            "sameAs": [
                                "https://discord.com/invite/raidprotect",
                                "https://x.com/raidprotect",
                                "https://www.youtube.com/@RaidProtect",
                                "https://github.com/raidprotect"
                            ]
                        },
                        {
                            "@type": "WebSite",
                            "@id": "https://raidprotect.bot/#website",
                            "url": "https://raidprotect.bot/",
                            "name": "RaidProtect",
                            "description": "Official site of RaidProtect, the Discord protection bot.",
                            "publisher": { "@id": "https://raidprotect.bot/#organization" },
                            "inLanguage": locales,
                            "potentialAction": {
                                "@type": "SearchAction",
                                "target": {
                                    "@type": "EntryPoint",
                                    "urlTemplate": `https://raidprotect.bot${searchPrefix}/search?q={search_term_string}`
                                },
                                "query-input": "required name=search_term_string"
                            }
                        }
                    ]
                })
            }
        ],
        themeConfig: {
            metadata: [
                { name: 'theme-color', content: '#D35F5F' },
                { property: 'og:site_name', content: 'RaidProtect' },
                { property: 'og:type', content: 'website' },
                { name: 'twitter:site', content: '@raidprotect' },
                { name: 'twitter:creator', content: '@raidprotect' },
            ],
            docs: {
                versionPersistence: 'localStorage',
                sidebar: {
                    hideable: true,
                },
            },
            announcementBar: {
                id: 'advent-2026',
                content: '<strong>🎄 The calendar’s last door: <a href="https://raidprotect.bot/en/blog/4.0.0-dashboard-update">the dashboard is now in public beta</a>!</strong>',
                backgroundColor: '#BD5454',
                textColor: '#FFFFFF',
                isCloseable: false
            },
            colorMode: {
                defaultMode: 'dark',
                respectPrefersColorScheme: false,
                disableSwitch: true
            },
            navbar: {
                title: null,
                logo: {
                    alt: 'RaidProtect',
                    src: 'img/icons/extend_logo.svg',
                    href: 'main',
                    target: '_self',
                    height: '32px',
                    width: '250.81px'
                },
                items: [
                    {
                        to: 'main',
                        position: 'left',
                        label: 'Accueil',
                        target: '_self'
                    },
                    {
                        // Panneau des fonctionnalités : src/theme/NavbarItem/FeaturesMenu.
                        type: 'custom-featuresMenu',
                        position: 'left',
                        label: 'Documentation',
                    },
                    {
                        to: 'blog',
                        position: 'left',
                        label: 'Blog',
                    },
                    {
                        href: 'https://discord.com/invite/raidprotect',
                        label: 'Support',
                        className: 'navbar-no-ext',
                        position: 'left',
                        target: '_blank',
                        rel: 'noopener noreferrer',
                    },
                    {
                        type: 'localeDropdown',
                        position: 'right',
                    },
                    {
                        // Redirection du domaine vers le flux d'ajout OAuth.
                        // `to: 'invite'` est résolu par locale via customFields.urls
                        // (URLs absolues localisées : /invite, /en/invite, …) dans
                        // les swizzles Navbar/Content et MobileSidebar/PrimaryMenu.
                        to: 'invite',
                        label: 'Ajouter le bot',
                        className: 'navbar-addbot navbar-no-ext',
                        position: 'right',
                    },
                    {
                        to: '/premium',
                        label: 'Premium',
                        className: 'navbar-premium',
                        position: 'right',
                    }
                ],
            },
            footer: {
                style: 'light',
                logo: {
                    alt: 'RaidProtect',
                    src: 'img/icons/extend_logo.svg',
                    href: 'main',
                    target: '_self',
                    height: '36px',
                    width: '282.16px'
                },
                links: [
                    {
                        title: 'RaidProtect',
                        items: [
                            {
                                label: 'Fonctionnalités',
                                to: '/docs/features',
                                target: '_self'
                            },
                            {
                                label: 'Commandes',
                                to: '/commands',
                                target: '_self'
                            },
                            {
                                label: 'Premium',
                                to: '/premium',
                                target: '_self'
                            },
                            {
                                label: 'Statuts des services',
                                to: '/status',
                                target: '_self'
                            }
                        ],
                    },
                    {
                        title: 'Ressources',
                        items: [
                            {
                                label: 'Documentation',
                                to: '/docs',
                                target: '_self'
                            },
                            {
                                label: 'FAQ',
                                to: '/faq',
                                target: '_self'
                            },
                            {
                                label: 'Blog',
                                to: '/blog',
                                target: '_self'
                            },
                            {
                                label: 'Learn',
                                to: '/learn',
                                target: '_self'
                            },
                            {
                                label: 'Suggestions',
                                to: 'https://suggestions.raidprotect.bot',
                                target: '_self'
                            }
                        ],
                    },
                    {
                        title: 'Pour qui ?',
                        items: [
                            {
                                label: 'Serveurs gaming',
                                to: '/communities/games',
                                target: '_self'
                            },
                            {
                                label: 'Serveurs Minecraft',
                                to: '/communities/minecraft',
                                target: '_self'
                            },
                            {
                                label: 'Jeux Roblox',
                                to: '/communities/roblox',
                                target: '_self'
                            },
                            {
                                label: 'Streamers et créateurs',
                                to: '/communities/creators',
                                target: '_self'
                            },
                            {
                                label: 'Entreprises et professionnels',
                                to: '/business',
                                target: '_self'
                            }
                        ],
                    },
                    {
                        title: 'Information',
                        className: 'footer__legal',
                        items: [
                            {
                                label: 'Mentions légales',
                                to: '/legal',
                                target: '_self'
                            },
                            {
                                label: 'Conditions d\'utilisation',
                                to: '/terms',
                                target: '_self'
                            },
                            {
                                label: 'Politique de confidentialité',
                                to: '/privacy',
                                target: '_self'
                            },
                            {
                                label: 'Politique des cookies',
                                to: '/cookies',
                                target: '_self'
                            },
                            {
                                label: 'RaidProtect en bref',
                                to: '/facts',
                                target: '_self'
                            }
                        ],
                    },
                ],
                copyright: `© ${new Date().getFullYear()} SAS French Community Agency, RaidProtect. Tous droits réservés.`,
            },
            prism: {
                theme: prismThemes.github,
                darkTheme: prismThemes.dracula,
            },
        } satisfies Preset.ThemeConfig,
        stylesheets: []
    } satisfies Config
}