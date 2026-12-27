export type Badge = 'verified' | 'partner' | null;

export type Server = {
  name: string;
  icon: string;
  alt: string;
  /** Absente quand l'invitation ne marche plus : la carte n'a alors pas de lien. */
  href?: string;
  /** Arrondi, relevé le 27 décembre 2026. */
  members: number;
  badge: Badge;
};

/* Tous les serveurs affichés sur le site. */
const S = {
  wankil: {
    name: 'Wankil Studio',
    icon: '/img/landing/iconWankilStudio.webp',
    alt: 'Wankil Studio Discord server icon',
    href: 'https://discord.com/invite/wankilstudio',
    members: 41000,
    badge: 'verified',
  },
  mclaren: {
    name: 'McLaren',
    icon: '/img/landing/iconMcLaren.webp',
    alt: 'McLaren Discord server icon',
    href: 'https://discord.com/invite/mclaren',
    members: 118500,
    badge: 'verified',
  },
  whiteout: {
    name: 'Whiteout Survival',
    icon: '/img/landing/iconWhiteoutSurvival.webp',
    alt: 'Whiteout Survival Discord server icon',
    href: 'https://discord.com/invite/whiteoutsurvival',
    members: 1530000,
    badge: null,
  },
  slashFr: {
    name: 'Slash FR',
    icon: '/img/landing/iconSlashFR.webp',
    alt: 'Slash FR Discord server icon',
    href: 'https://discord.com/invite/fr',
    members: 46000,
    badge: null,
  },
  zetfar: {
    name: "ZetFar's Family",
    icon: '/img/landing/iconZetFar.webp',
    alt: 'ZetFar Discord server icon',
    href: 'https://discord.com/invite/zetfar',
    members: 121000,
    badge: 'verified',
  },
  ligue1: {
    name: 'Ligue 1 McDonald’s',
    icon: '/img/landing/iconLigue1.webp',
    alt: 'Ligue 1 Discord server icon',
    href: 'https://discord.com/invite/ligue1',
    members: 14000,
    badge: 'verified',
  },
  jobless: {
    name: 'Jobless',
    icon: '/img/landing/iconJobless.webp',
    alt: 'Jobless Discord server icon',
    href: 'https://discord.com/invite/jobless',
    members: 58000,
    badge: 'partner',
  },
  bloxFruitsFr: {
    name: 'Blox Fruits FR',
    icon: '/img/landing/iconBloxFruitsFR.webp',
    alt: 'Blox Fruits FR Discord server icon',
    href: 'https://discord.com/invite/bloxfruitsfr',
    members: 145000,
    badge: null,
  },
  cyril: {
    name: 'CYRILmp4',
    icon: '/img/landing/iconCyrilmp4.webp',
    alt: 'CYRILmp4 Discord server icon',
    href: 'https://discord.com/invite/cyrilmp4',
    members: 38000,
    badge: 'partner',
  },
  fortniteHouse: {
    name: 'Fortnite House',
    icon: '/img/landing/iconFortniteHouse.webp',
    alt: 'Fortnite House Discord server icon',
    href: 'https://discord.com/invite/officiel',
    members: 80500,
    badge: 'partner',
  },
  pubgFr: {
    name: 'PUBG MOBILE FRANCE',
    icon: '/img/landing/iconPUBGMobileFrance.webp?v=2',
    alt: 'PUBG MOBILE FRANCE Discord server icon',
    href: 'https://discord.com/invite/pubgmfr',
    members: 19000,
    badge: 'verified',
  },
  nationsGlory: {
    name: 'NationsGlory',
    icon: '/img/landing/iconNationsGlory.webp',
    alt: 'NationsGlory server icon',
    href: 'https://discord.com/invite/nationsglory',
    members: 50500,
    badge: 'partner',
  },
  mastu: {
    name: 'MASTU',
    icon: '/img/landing/iconMastu.webp?v=2',
    alt: 'MASTU Discord server icon',
    href: 'https://discord.com/invite/mastu',
    members: 21500,
    badge: 'partner',
  },
  clashRoyaleFr: {
    name: 'Clash Royale FR',
    icon: '/img/landing/iconClashRoyaleFR.webp',
    alt: 'Clash Royale FR Discord server icon',
    href: 'https://discord.com/invite/clashfr',
    members: 32000,
    badge: 'partner',
  },
  vitality: {
    name: 'TEAM VITALITY',
    icon: '/img/landing/iconTeamVitality.webp',
    alt: 'TEAM VITALITY Discord server icon',
    href: 'https://discord.com/invite/teamvitality',
    members: 27500,
    badge: null,
  },
  genshinFr: {
    name: 'Genshin Impact FR',
    icon: '/img/landing/iconGenshinImpactFR.webp',
    alt: 'Genshin Impact FR Discord server icon',
    href: 'https://discord.com/invite/genshinimpactfr',
    members: 52000,
    badge: 'partner',
  },
  flexingSeal: {
    name: 'FlexingSeal',
    icon: '/img/landing/iconFlexingSeal.webp',
    alt: 'FlexingSeal Discord server icon',
    href: 'https://discord.com/invite/seal',
    members: 15500,
    badge: 'partner',
  },
  artOfWar3: {
    name: 'Art of War 3',
    icon: '/img/landing/iconArtofWar3.webp',
    alt: 'Art of War 3 Discord server icon',
    href: 'https://discord.com/invite/artofwar3',
    members: 7000,
    badge: 'verified',
  },
  theForge: {
    name: 'The Forge',
    icon: '/img/landing/iconTheForge.webp',
    alt: 'The Forge Discord server icon',
    members: 285000,
    badge: null,
  },
  chatzone: {
    name: 'Chatzone',
    icon: '/img/landing/iconChatzone.webp',
    alt: 'Chatzone Discord server icon',
    members: 272000,
    badge: null,
  },
  pubgUk: {
    name: 'PUBG MOBILE UK',
    icon: '/img/landing/iconPUBGMobileUK.webp',
    alt: 'PUBG MOBILE UK Discord server icon',
    href: 'https://discord.com/invite/pubgmuk',
    members: 20000,
    badge: 'verified',
  },
  district10: {
    name: 'District 10',
    icon: '/img/landing/iconDistrict10.webp',
    alt: 'District 10 Discord server icon',
    href: 'https://discord.com/invite/district10',
    members: 109500,
    badge: null,
  },
  rocketBaguette: {
    name: 'Rocket Baguette',
    icon: '/img/landing/iconRocketBaguette.webp',
    alt: 'Rocket Baguette Discord server icon',
    href: 'https://discord.com/invite/rocketbaguette',
    members: 22000,
    badge: 'partner',
  },
  clashGg: {
    name: 'Clash.GG',
    icon: '/img/landing/iconClashGG.webp',
    alt: 'Clash.GG Discord server icon',
    href: 'https://discord.com/invite/clashgg',
    members: 93500,
    badge: null,
  },
  weward: {
    name: 'WeWard',
    icon: '/img/landing/iconWeWard.webp',
    alt: 'WeWard Discord server icon',
    href: 'https://discord.com/invite/weward',
    members: 10500,
    badge: 'verified',
  },
  metaLock: {
    name: 'META LOCK',
    icon: '/img/landing/iconMetaLock.webp',
    alt: 'META LOCK Discord server icon',
    members: 108500,
    badge: null,
  },
  loud: {
    name: 'LOUD',
    icon: '/img/identity/loud-avatar.webp',
    alt: 'LOUD Discord server icon',
    href: 'https://discord.com/invite/loud',
    members: 713500,
    badge: 'verified',
  },
  escoteiros: {
    name: 'Comunidade Escoteiros',
    icon: '/img/landing/iconEscoteiros.webp',
    alt: 'Comunidade Escoteiros Discord server icon',
    href: 'https://discord.com/invite/escoteiros',
    members: 22000,
    badge: null,
  },
  codMobile: {
    name: 'Call of Duty: Mobile',
    icon: '/img/communities/cod-mobile.webp',
    alt: 'Call of Duty: Mobile Discord server icon',
    href: 'https://discord.com/invite/codmobile',
    members: 623500,
    badge: 'partner',
  },
  battlebit: {
    name: 'BattleBit Remastered Official',
    icon: '/img/communities/battlebit.webp',
    alt: 'BattleBit Remastered Discord server icon',
    href: 'https://discord.com/invite/battlebit',
    members: 135000,
    badge: 'verified',
  },
  darktide: {
    name: 'Darktide',
    icon: '/img/communities/darktide.webp',
    alt: 'Darktide Discord server icon',
    href: 'https://discord.com/invite/darktide',
    members: 139500,
    badge: 'verified',
  },
  driveBeyond: {
    name: 'Drive Beyond Horizons',
    icon: '/img/communities/drive-beyond.webp',
    alt: 'Drive Beyond Horizons Discord server icon',
    href: 'https://discord.com/invite/drivebeyondhorizons',
    members: 43000,
    badge: 'verified',
  },
  lordsMobileFr: {
    name: 'Lords Mobile FR',
    icon: '/img/communities/lordsmobilefr.webp',
    alt: 'Lords Mobile FR Discord server icon',
    href: 'https://discord.com/invite/lordsmobilefr',
    members: 25500,
    badge: 'verified',
  },
  minecraftFr: {
    name: 'Minecraft.fr',
    icon: '/img/communities/minecraftfr.webp',
    alt: 'Minecraft.fr Discord server icon',
    members: 19000,
    badge: null,
  },
  unchained: {
    name: 'Unchained',
    icon: '/img/communities/unchained.webp',
    alt: 'Unchained Discord server icon',
    href: 'https://discord.com/invite/unchained',
    members: 463500,
    badge: 'verified',
  },
  beone: {
    name: "BeOne Family's",
    icon: '/img/communities/beone.webp',
    alt: "BeOne Family's Discord server icon",
    href: 'https://discord.com/invite/BeOnePourcent',
    members: 159500,
    badge: null,
  },
  wazz: {
    name: 'WaZz',
    icon: '/img/communities/wazz.webp',
    alt: 'WaZz Discord server icon',
    href: 'https://discord.com/invite/wazz',
    members: 103000,
    badge: 'verified',
  },
  julienSong: {
    name: 'Julien Song',
    icon: '/img/communities/julien-song.webp',
    alt: 'Julien Song Discord server icon',
    href: 'https://discord.com/invite/juliensong',
    members: 23000,
    badge: null,
  },
  gelato: {
    name: 'GELATO',
    icon: '/img/communities/gelato.webp',
    alt: 'GELATO Discord server icon',
    href: 'https://discord.com/invite/gelato',
    members: 1100000,
    badge: null,
  },
  venge: {
    name: 'Venge',
    icon: '/img/communities/venge.webp',
    alt: 'Venge Discord server icon',
    href: 'https://discord.com/invite/venge-719544465856921692',
    members: 110500,
    badge: null,
  },
  grafa: {
    name: 'Discord Grafa',
    icon: '/img/communities/grafa.webp',
    alt: 'Discord Grafa Discord server icon',
    href: 'https://discord.com/invite/graf',
    members: 49500,
    badge: 'partner',
  },
  oskar1up: {
    name: 'Oskar1up',
    icon: '/img/communities/oskar1up.webp',
    alt: 'Oskar1up Discord server icon',
    href: 'https://discord.com/invite/oskar1up',
    members: 37500,
    badge: 'partner',
  },
  appleDen: {
    name: 'The Apple Den',
    icon: '/img/communities/apple-den.webp',
    alt: 'The Apple Den Discord server icon',
    href: 'https://discord.com/invite/appleden',
    members: 38000,
    badge: 'partner',
  },
  youyou: {
    name: 'YOUYOU',
    icon: '/img/communities/youyou.webp',
    alt: 'YOUYOU Discord server icon',
    href: 'https://discord.com/invite/youyou-624673969286545409',
    members: 36000,
    badge: null,
  },
  community715: {
    name: '715 Community',
    icon: '/img/communities/715-community.webp',
    alt: '715 Community Discord server icon',
    href: 'https://discord.com/invite/715-community-627531649525219358',
    members: 23000,
    badge: null,
  },
  attix: {
    name: 'Attix',
    icon: '/img/communities/attix.webp',
    alt: 'Attix Discord server icon',
    href: 'https://discord.com/invite/attix',
    members: 9000,
    badge: null,
  },
  fluxRp: {
    name: 'FluxRP',
    icon: '/img/communities/fluxrp.webp',
    alt: 'FluxRP Discord server icon',
    href: 'https://discord.com/invite/fluxrp',
    members: 22500,
    badge: null,
  },
  trickcal: {
    name: 'Trickcal Official',
    icon: '/img/communities/trickcal.webp',
    alt: 'Trickcal Official Discord server icon',
    href: 'https://discord.com/invite/trickcal',
    members: 54500,
    badge: null,
  },
  saturn6bar: {
    name: '土星6號酒吧',
    icon: '/img/communities/saturn6bar.webp',
    alt: '土星6號酒吧 Discord server icon',
    href: 'https://discord.com/invite/saturn6bar',
    members: 8000,
    badge: 'partner',
  },
} satisfies Record<string, Server>;

type Lists = {default: Server[]} & Record<string, Server[]>;

/** La liste de la langue, ou la liste internationale. */
export const forLocale = (lists: Lists, locale: string): Server[] =>
  lists[locale] ?? lists.default;

/** Les serveurs de la langue d'abord, puis la liste internationale. */
const withLocal = (base: Server[], local: Record<string, Server[]>): Lists => ({
  default: base,
  ...Object.fromEntries(
    Object.entries(local).map(([locale, servers]) => [
      locale,
      [...servers, ...base.filter((s) => !servers.includes(s))],
    ]),
  ),
});

/* Accueil et page Premium. Gros serveurs et serveurs vérifiés répartis, pour
 * qu'il y en ait toujours un à l'écran. */
export const MAIN_SERVERS: Lists = {
  ...withLocal(
    [
      S.codMobile, S.mclaren, S.gelato, S.battlebit, S.whiteout, S.ligue1,
      S.loud, S.darktide, S.theForge, S.appleDen, S.chatzone, S.pubgUk,
      S.venge, S.vitality, S.district10, S.weward, S.metaLock, S.flexingSeal,
      S.clashGg, S.artOfWar3,
    ],
    {
      cs: [S.fluxRp],
      de: [S.attix],
      es: [S.oskar1up],
      ja: [S.trickcal],
      pl: [S.grafa],
      pt: [S.loud, S.escoteiros],
      vi: [S.community715],
      'zh-CN': [S.saturn6bar, S.trickcal],
      'zh-TW': [S.saturn6bar, S.trickcal],
    },
  ),
  fr: [
    S.wankil, S.mclaren, S.whiteout, S.slashFr, S.zetfar, S.ligue1,
    S.codMobile, S.jobless, S.bloxFruitsFr, S.cyril, S.unchained,
    S.fortniteHouse, S.wazz, S.pubgFr, S.nationsGlory, S.mastu,
    S.clashRoyaleFr, S.youyou, S.vitality, S.genshinFr,
  ],
};

export const GAMING_SERVERS: Lists = {
  ...withLocal(
    [
      S.whiteout, S.codMobile, S.gelato, S.darktide, S.theForge, S.battlebit,
      S.venge, S.driveBeyond, S.clashGg, S.pubgUk, S.metaLock, S.vitality,
      S.artOfWar3, S.ligue1,
    ],
    {
      cs: [S.fluxRp],
      de: [S.attix],
      es: [S.oskar1up],
      ja: [S.trickcal],
      pt: [S.loud],
      vi: [S.community715],
      'zh-CN': [S.saturn6bar, S.trickcal],
      'zh-TW': [S.saturn6bar, S.trickcal],
    },
  ),
  fr: [
    S.whiteout, S.fortniteHouse, S.minecraftFr, S.codMobile, S.genshinFr,
    S.gelato, S.nationsGlory, S.lordsMobileFr, S.battlebit, S.clashRoyaleFr,
    S.darktide, S.driveBeyond, S.bloxFruitsFr, S.theForge, S.venge,
    S.vitality, S.metaLock, S.pubgFr, S.rocketBaguette, S.ligue1,
  ],
};

export const CREATOR_SERVERS: Lists = {
  ...withLocal(
    [
      S.appleDen, S.loud, S.oskar1up, S.unchained, S.grafa, S.zetfar,
     , S.beone, S.community715, S.wazz, S.wankil,
    ],
    {
      de: [S.attix],
      es: [S.oskar1up],
      pl: [S.grafa],
      pt: [S.loud],
      vi: [S.community715],
    },
  ),
  fr: [
    S.unchained, S.jobless, S.beone, S.wankil, S.zetfar, S.cyril, S.wazz,
    S.julienSong, S.youyou, S.mastu,
  ],
};
