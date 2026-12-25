import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: "Calendrier de l'Avent",
    day: 'Jour {n}',
    newBadge: 'Nouvelle case',
    title: "Le calendrier de l'Avent RaidProtect",
    subtitle: 'Une nouveauté par jour, du 1er au 24 décembre.',
    close: 'Fermer',
    pick: 'Ouvrez la case du jour, ou revenez sur une case déjà ouverte.',
    locked: 'Disponible le {n} décembre',
    soon: 'Cette case ne peut pas encore être ouverte. Revenez ce soir ou demain.',
    christmas: 'Joyeux Noël ! Merci de nous avoir suivis tout le mois.',
    christmasLocked: 'Une surprise vous attend le 25 décembre.',
    changelog: 'Voir tout le changelog',
    notify: 'Être notifié',
    embedTitle: "Ouvrez les cases du calendrier",
    embedText: 'Retrouvez chaque nouveauté jour par jour, et ouvrez celle du jour.',
    embedCta: 'Ouvrir le calendrier',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: 'Des exceptions pour le filtre Autres serveurs',
      items: [
        'Le filtre [Autres serveurs](/docs/features/automod#servers) ignore maintenant des **rôles** et des **membres**, en plus des salons.',
        'Tout se règle sur le nouvel écran [Exceptions](/docs/features/automod#servers-ignored).',
        "L'écran de réglage des [sanctions](/docs/features/sanctions#config) devient plus compact.",
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: "Le captcha passe à l'interactif",
      items: [
        'Le captcha par code laisse la place au [captcha interactif](/blog/3.7.0-interactive-captcha) sur tous les serveurs.',
        "Si l'Activity ne s'ouvre pas, le membre [se vérifie dans son navigateur](/docs/features/captcha#fallback).",
        "Vous choisissez à qui l'Activity [demande son accord](/docs/features/captcha#consent).",
        'Les expulsions du [délai avant expulsion](/docs/features/captcha#timeout) tiennent même quand le bot redémarre.',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'Vos listes de serveurs, en plus grand',
      items: [
        'Les [listes de serveurs](/docs/features/automod#servers-lists) ont leur écran et passent de 25 à 50 places avec le **Premium**.',
        'De nouveaux [interrupteurs](/docs/features/automod#servers-switches) : serveurs vérifiés, gros serveurs, serveurs 18+ et petits serveurs.',
        'Chaque liste [ScamLens](/docs/features/scam-images#list-sanction) a sa propre sanction (**Premium**).',
        'Un bouton **Tester le captcha** en haut de l’écran Captcha.',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'Un message de bienvenue tout neuf',
      items: [
        'Une fenêtre [Apparence](/docs/features/onboarding#welcome-look) : embed ou nouvelle mise en page, et fond de la carte de bienvenue.',
        '[Plusieurs textes de bienvenue](/docs/features/onboarding#welcome-text), tirés au hasard à chaque arrivée.',
        'Les actions du Server Guide deviennent des [boutons en un clic](/docs/features/onboarding#welcome-buttons).',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: "Un captcha sans l'Activity",
      items: [
        "Un [captcha dans Discord](/docs/features/captcha#keypad) : le membre tape le code d'une image sur un pavé mélangé.",
        "Une nouvelle épreuve dans l'[Activity](/docs/features/captcha#activity) : relier les points dans l'ordre.",
        "Le message du captcha se reposte tout seul s'il a été supprimé.",
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: 'Tout savoir sur un rôle, un salon ou un emoji',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) montre tout d’un rôle, permissions dangereuses comprises.',
        '[`/channel info`](/docs/features/utilities#channel-info) dit qui voit un salon et signale les permissions risquées de @everyone.',
        '[`/emojis info`](/docs/features/utilities#emojis-info) et [`/emojis roles`](/docs/features/utilities#emojis-roles) détaillent un emoji et ses rôles.',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: 'Vos invitations sous contrôle',
      items: [
        '[`/invites`](/docs/features/invites) montre où vous en êtes face à la limite de 1 000 invitations de Discord.',
        'Les invitations les plus utilisées, leurs créateurs et un [graphique](/docs/features/invites#chart) sur 15 jours.',
        '[Des invitations avancées](/docs/features/invites#create) : durée, utilisations, rôles à l’arrivée, liste de personnes.',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: 'Le ménage après une sanction',
      items: [
        "L'option `delete-invites` [supprime les invitations du membre sanctionné](/docs/features/sanctions#delete-invites), automatiquement avec le **Premium**.",
        'La [limite automatique des invitations](/docs/features/invites#auto-limit) (**Premium**) fait de la place avant le plafond.',
        'Un écran [Hiérarchie](/docs/setup#hierarchy) liste les rôles que RaidProtect ne peut pas gérer.',
        "L'[anti-spam](/docs/features/anti-spam#config) devient un menu, une entrée par type de spam.",
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'La modération en équipe',
      items: [
        'Les réponses de `/sanctions` et `/modview` se [partagent dans le salon](/docs/features/sanctions#public) avec le bouton **Rendre public**.',
        "[`/sanctions clear`](/docs/features/sanctions#clear) vide le casier d'un membre, ou du serveur entier pour le propriétaire.",
        'Un [cadenas 🔒 devant le pseudo](/docs/features/sanctions#jail-nickname) des membres au jail.',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: "Des sanctions en chiffres",
      items: [
        "[`/sanctions stats`](/docs/features/sanctions#stats) : les sanctions du serveur sur 7 jours à 12 mois, en graphique.",
        "Le bouton **Transformer en jail** [lève un ban](/docs/features/sanctions#ban-to-jail) et met le membre au jail à son retour.",
        "`/sanctions search` retrouve une sanction par sa raison, et [`/sanctions clear`](/docs/features/sanctions#clear) accepte des filtres.",
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: "Retour au captcha",
      items: [
        "[`/reverify`](/docs/features/captcha#reverify) : renvoyez un membre au captcha, il retrouve ses rôles une fois vérifié.",
        "**Premium** : la [relance des non vérifiés](/docs/features/captcha#reminder) notifie ceux qui n'ont pas résolu le captcha.",
        "Le [message de bienvenue](/docs/features/onboarding#welcome-mention) se supprime si le membre repart vite.",
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "Toutes les logs de votre serveur",
      items: [
        "Les nouvelles [logs du serveur](/docs/features/logs) arrivent sur tous les serveurs : cinq familles, chacune dans son salon.",
        "Chaque log dit [qui a agi](/docs/features/logs#families) et montre l'avant et l'après d'une modification.",
        "**Premium** : logs vocales, format Compact et 24 heures de [messages en mémoire](/docs/features/logs#cache).",
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: "ScamLens plus réactif",
      items: [
        "Une image d'arnaque reconnue est [supprimée et sanctionnée](/docs/features/scam-images#sanction) sur-le-champ.",
        "Une image qui ressemble à une arnaque connue, sans certitude, est supprimée sans sanction et copiée dans les logs.",
        "Une arnaque reconnue plus de 15 minutes après l'envoi dit qui l'a postée, où et pourquoi rien n'a été appliqué, avec les boutons **Sanctionner** et **Ignorer**.",
        "Les [logs](/docs/features/logs) d'un même salon sont regroupées dans un seul message.",
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: "Des paliers pour le Rôle de Tag",
      items: [
        "Le [Rôle de Tag](/docs/features/tag-role#tiers) a des **paliers** : plus un membre garde le tag du serveur, plus il reçoit de rôles.",
        "1 palier en version gratuite en plus du rôle du tag, 4 avec le **Premium**, et une ancienneté réglable à la main pour chaque membre.",
        "Un délai de grâce garde les rôles quand le tag est retiré : 1 minute, jusqu'à 1 heure avec le **Premium**.",
        "[ScamLens](/docs/features/scam-images) : un seul log par incident d'arnaque, mis à jour à chaque message supprimé.",
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: "Un anti-spam pour les invitations",
      items: [
        "[Anti-spam](/docs/features/anti-spam) des invitations : un membre qui en crée trop d'un coup est sanctionné, et ses invitations sont supprimées.",
        "Les bots (suivi d'invitations, partenariats) sont ignorés par défaut.",
        "Plus de changements de réglages sont écrits dans les logs de RaidProtect, avec l'avant et l'après.",
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: "RaidProtect parle 30 langues",
      items: [
        "RaidProtect est disponible dans toutes les [langues](/docs/language) de Discord : 19 de plus, 30 au total.",
        "[Anti-spam](/docs/features/anti-spam) des fils : un membre qui crée trop de fils ou de posts de forum d'un coup est sanctionné, et ses fils sont supprimés.",
        "[Logs](/docs/features/logs) : plusieurs types de logs d'une famille changent de salon en une fois.",
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "Les filtres AutoMod de Discord dans RaidProtect",
      items: [
        "Les [filtres de Discord](/docs/features/automod#discord) se règlent depuis `/settings` : spam de mentions, spam et mots signalés.",
        "Pour chaque filtre : exceptions, message à l'auteur, salon d'alerte et sanction RaidProtect.",
        "Un filtre déjà réglé dans Discord est repris avec ses réglages, jamais remplacé.",
        "Le sélecteur de couleurs de Discord pour le [message de bienvenue](/docs/features/onboarding#welcome-color), et des menus « ... » dans `/display` et le détail d'une sanction.",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "Les sauvegardes du serveur avec /backup",
      items: [
        "[`/backup`](/docs/features/backup) fige les salons, rôles, permissions, réglages, emojis, stickers et sons du serveur.",
        "1 sauvegarde sans Premium, 5 avec le Premium, gardées jusqu'à leur suppression.",
        "La [restauration](/docs/features/backup#restore) recrée ce qui manque ou remplace le serveur, après un aperçu.",
        "Le propriétaire choisit [qui peut restaurer](/docs/features/backup#access) : lui seul, ou aussi les administrateurs.",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "Vos propres règles AutoMod sur les messages",
      items: [
        "Bloquez des [mots, des regex ou des règles toutes prêtes](/docs/features/automod#rules) : alphabets, zalgo, liens, emojis…",
        "Jusqu'à 100 règles, appliquées par Discord avant l'envoi, chacune avec ses exceptions, son message et sa sanction.",
        "Chaque règle est [testée avant l'enregistrement](/docs/features/automod#rules-checks) sur des exemples et des messages ordinaires.",
        "Un [log](/docs/features/logs#families) quand les salons sont réordonnés, et les membres mentionnés dans les logs affichés par leur nom.",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "L'AutoMod surveille aussi les noms",
      items: [
        "Les [règles de profil](/docs/features/automod#profile) mettent en quarantaine les noms en tête de liste, stylisés ou dans un autre alphabet.",
        "Un [rôle de renommage](/docs/features/automod#profile-common) laisse les membres en quarantaine corriger leur pseudo.",
        "Les [mots les plus bloqués](/docs/features/automod#discord-words) par les listes de Discord, à autoriser en un clic (Premium).",
        "Une règle sur les messages réunit mots et regex, et la règle Liens attrape les liens sans https://.",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "L'AutoMod est complet",
      items: [
        "Le [rôle de renommage](/docs/features/automod#profile-common) se choisit sur l'écran des profils, et RaidProtect peut le créer pour vous.",
        "Les [mots autorisés par RaidProtect](/docs/features/automod#discord-words) laissent passer ceux que Discord bloque à tort.",
        "Le [renommage automatique](/docs/features/automod#profile-rename) corrige le pseudo des membres mis en quarantaine pour leur nom (Premium).",
        "Quand les places de Discord sont pleines, RaidProtect [applique vos règles lui-même](/docs/features/automod#rules-raidprotect) (Premium).",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "RaidProtect vérifie les liens",
      items: [
        "L'[analyse des liens](/docs/features/automod#links-scan) suit chaque lien jusqu'à sa destination et le compare à des listes de sites malveillants.",
        "Liens dangereux, suspects, pour adultes ou choquants : [supprimez, alertez votre équipe ou sanctionnez](/docs/features/automod#links-action).",
        "Un doute ? Collez un lien dans [Tester un lien](/docs/features/automod#links-test) pour savoir ce que RaidProtect en ferait.",
        "Les [images d'arnaque](/docs/features/scam-images) sont aussi vérifiées en WebP, même animées.",
        "Un panneau [`/display`](/docs/features/display#plain) peut s'afficher sans conteneur, pour se fondre dans votre salon.",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "Revenez en arrière sur votre serveur",
      items: [
        "Une [sauvegarde automatique](/docs/features/backup#automatic) garde l'état du serveur d'il y a 2 jours (30 jours avec le Premium). Elle démarre à votre premier `/backup`.",
        "Avec le [retour en arrière](/docs/features/backup#undo), défaites seulement les changements que vous choisissez.",
        "Un compte piraté ? Choisissez le membre, et [tout ce qu'il a changé](/docs/features/backup#undo-member) est déjà coché.",
        "Filtrez aussi [par période ou par type](/docs/features/backup#undo-filters), comme « hier 18h » ou seulement les rôles.",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "L'escalade des sanctions",
      items: [
        "L'[escalade des sanctions](/docs/features/sanctions#escalation) applique la suivante à votre place. Exemple : 3 avertissements, timeout d'une heure, puis 5 avertissements, timeout d'un jour.",
        "Réglez [chaque palier](/docs/features/sanctions#escalation-steps) : la sanction à compter, le nombre à atteindre et ce qui se passe ensuite. 3 paliers, ou 10 avec le Premium.",
        "Le log indique le palier atteint et les sanctions qui y ont mené.",
        "La règle qui bloque les liens [laisse maintenant passer les GIF](/docs/features/automod#links-gifs) de Tenor, Klipy, Giphy et Imgur.",
      ],
    },
  },
};

export default locale;
