import {translate} from '@docusaurus/Translate';

/* Registre des articles du glossaire « Learn ». Sert au hub (/learn) et, plus
 * tard, au maillage automatique entre articles. Ajouter une entrée ici quand un
 * nouvel article est publié, et sa vignette dans Thumb. Le premier article de
 * chaque groupe est mis en avant. Les libellés passent par translate() pour que les
 * cartes du hub soient traduites dans toutes les locales. */

export type LearnGroup = 'urgent' | 'protect' | 'spot';

export type LearnEntry = {
  slug: string;
  term: string;
  /** Accroche affichée sur la carte du hub. */
  teaser: string;
  group: LearnGroup;
  /** Icône du bot (BotIcon), pour les listes « À lire aussi ». */
  icon: string;
};

export const LEARN_GROUPS: Array<{id: LearnGroup; title: string; text: string}> = [
  {
    id: 'urgent',
    title: translate({id: 'learn.group.urgent', message: 'Vous avez un problème'}),
    text: translate({id: 'learn.group.urgent.text', message: 'Compte piraté, raid, spam : quoi faire tout de suite, puis comment éviter que ça recommence.'}),
  },
  {
    id: 'protect',
    title: translate({id: 'learn.group.protect', message: 'Protéger votre serveur'}),
    text: translate({id: 'learn.group.protect.text', message: 'Les réglages à faire une bonne fois, avant d’en avoir besoin.'}),
  },
  {
    id: 'spot',
    title: translate({id: 'learn.group.spot', message: 'Reconnaître les pièges'}),
    text: translate({id: 'learn.group.spot.text', message: 'Arnaques, vols de compte et idées reçues : à quoi ils ressemblent.'}),
  },
];

export const LEARN_ARTICLES: LearnEntry[] = [
  {
    slug: 'hacked-account',
    group: 'urgent',
    icon: 'User',
    term: translate({id: 'learn.hacked-account.cardTerm', message: "Compte Discord piraté"}),
    teaser: translate({id: 'learn.hacked-account.cardTeaser', message: "Un compte qui poste tout seul, un e-mail changé : comment reprendre la main, et quoi faire quand c’est un membre de votre serveur."}),
  },
  {
    slug: 'discord-nuke',
    group: 'urgent',
    icon: 'Trash',
    term: translate({
      id: 'learn.discord-nuke.cardTerm',
      message: 'Nuke Discord',
      description: 'Learn hub card term: discord-nuke',
    }),
    teaser: translate({
      id: 'learn.discord-nuke.cardTeaser',
      message:
        "La destruction d'un serveur de l'intérieur par abus de permissions. Différence avec un raid, et comment l'éviter.",
      description: 'Learn hub card teaser: discord-nuke',
    }),
  },
  {
    slug: 'discord-raid',
    group: 'urgent',
    icon: 'Block',
    term: translate({
      id: 'learn.discord-raid.cardTerm',
      message: 'Raid Discord',
      description: 'Learn hub card term: discord-raid',
    }),
    teaser: translate({
      id: 'learn.discord-raid.cardTeaser',
      message:
        "L'arrivée coordonnée de comptes pour saturer un serveur : définition, différence avec un nuke, et comment le bloquer.",
      description: 'Learn hub card teaser: discord-raid',
    }),
  },
  {
    slug: 'spam-discord',
    group: 'urgent',
    icon: 'ChannelText',
    term: translate({
      id: 'learn.spam-discord.cardTerm',
      message: 'Spam Discord',
      description: 'Learn hub card term: spam-discord',
    }),
    teaser: translate({
      id: 'learn.spam-discord.cardTeaser',
      message:
        "Les messages non sollicités et répétitifs qui noient un serveur : ses formes, pourquoi c'est un problème, et comment l'arrêter.",
      description: 'Learn hub card teaser: spam-discord',
    }),
  },
  {
    slug: 'discord-webhook',
    group: 'urgent',
    icon: 'Invite',
    term: translate({id: 'learn.discord-webhook.cardTerm', message: "Webhook Discord"}),
    teaser: translate({id: 'learn.discord-webhook.cardTeaser', message: "Une adresse qui permet de poster dans un salon sans compte. Pourquoi elle fuite, et comment arrêter le spam."}),
  },
  {
    slug: 'secure-discord-server',
    group: 'protect',
    icon: 'Success',
    term: translate({id: 'learn.secure-discord-server.cardTerm', message: "Sécuriser son serveur Discord"}),
    teaser: translate({id: 'learn.secure-discord-server.cardTeaser', message: "Permissions, bots, vérification, logs : dix réglages à cocher un par un, du plus important au plus confortable."}),
  },
  {
    slug: 'discord-permissions',
    group: 'protect',
    icon: 'Role',
    term: translate({id: 'learn.discord-permissions.cardTerm', message: "Permissions Discord"}),
    teaser: translate({id: 'learn.discord-permissions.cardTeaser', message: "Administrateur, Gérer les rôles, Gérer les webhooks : ce que chacune permet vraiment, et à qui la donner."}),
  },
  {
    slug: 'least-privilege',
    group: 'protect',
    icon: 'Key',
    term: translate({
      id: 'learn.least-privilege.cardTerm',
      message: 'Le moindre privilège',
      description: 'Learn hub card term: least-privilege',
    }),
    teaser: translate({
      id: 'learn.least-privilege.cardTeaser',
      message:
        "Ne donner à chacun que les permissions nécessaires : votre meilleure défense anti-nuke, jusqu'à l'Authentification Manager.",
      description: 'Learn hub card teaser: least-privilege',
    }),
  },
  {
    slug: 'captcha-discord',
    group: 'protect',
    icon: 'Captcha',
    term: translate({
      id: 'learn.captcha-discord.cardTerm',
      message: 'Captcha et vérification',
      description: 'Learn hub card term: captcha-discord',
    }),
    teaser: translate({
      id: 'learn.captcha-discord.cardTeaser',
      message:
        "Dans Discord ou sur un site externe : ce que chaque vérification récupère, et comment repérer les doubles comptes sans adresse IP.",
      description: 'Learn hub card teaser: captcha-discord',
    }),
  },
  {
    slug: 'discord-sanctions',
    group: 'protect',
    icon: 'Sanctions',
    term: translate({
      id: 'learn.discord-sanctions.cardTerm',
      message: 'Les sanctions Discord',
      description: 'Learn hub card term: discord-sanctions',
    }),
    teaser: translate({
      id: 'learn.discord-sanctions.cardTeaser',
      message:
        "Ban, softban, kick, timeout, mute, jail : ce que fait vraiment chaque sanction, et laquelle choisir.",
      description: 'Learn hub card teaser: discord-sanctions',
    }),
  },
  {
    slug: 'discord-scams',
    group: 'spot',
    icon: 'ScamLens',
    term: translate({id: 'learn.discord-scams.cardTerm', message: "Arnaques Discord"}),
    teaser: translate({id: 'learn.discord-scams.cardTeaser', message: "Faux Nitro, casino, « teste mon jeu », faux support : à quoi elles ressemblent, et les détails qui les trahissent."}),
  },
  {
    slug: 'token-grabber',
    group: 'spot',
    icon: 'Locking',
    term: translate({
      id: 'learn.token-grabber.cardTerm',
      message: 'Token grabber',
      description: 'Learn hub card term: token-grabber',
    }),
    teaser: translate({
      id: 'learn.token-grabber.cardTeaser',
      message:
        "Le vol du token qui authentifie un compte Discord. Comment ça marche et comment s'en protéger.",
      description: 'Learn hub card teaser: token-grabber',
    }),
  },
  {
    slug: 'self-bot',
    group: 'spot',
    icon: 'Bots',
    term: translate({
      id: 'learn.self-bot.cardTerm',
      message: 'Self-bot',
      description: 'Learn hub card term: self-bot',
    }),
    teaser: translate({
      id: 'learn.self-bot.cardTeaser',
      message:
        "Un compte utilisateur automatisé, interdit par Discord. Comment il alimente raids et spam, et comment le bloquer.",
      description: 'Learn hub card teaser: self-bot',
    }),
  },
  {
    slug: 'honeypot-warming',
    group: 'spot',
    icon: 'HoneyPot',
    term: translate({
      id: 'learn.honeypot-warming.cardTerm',
      message: 'Faut-il animer un HoneyPot ?',
      description: 'Learn hub card term: honeypot-warming',
    }),
    teaser: translate({
      id: 'learn.honeypot-warming.cardTeaser',
      message:
        "Le mythe du salon « chaud » : pourquoi un bot qui poste pour animer un HoneyPot est inutile, voire contre-productif.",
      description: 'Learn hub card teaser: honeypot-warming',
    }),
  },
  {
    slug: 'server-raidable',
    group: 'spot',
    icon: 'Warning',
    term: translate({
      id: 'learn.server-raidable.cardTerm',
      message: '« This server is raidable »',
      description: 'Learn hub card term: server-raidable',
    }),
    teaser: translate({
      id: 'learn.server-raidable.cardTeaser',
      message:
        "Ce que veut vraiment dire ce message (bots type Jalapeno), pourquoi le test est trompeur, et les deux façons de corriger.",
      description: 'Learn hub card teaser: server-raidable',
    }),
  },
];
