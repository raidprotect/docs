import { translate } from '@docusaurus/Translate'

type Value = string | boolean

export type CompareRow =
    | { type: 'category'; label: string }
    | { type: 'feature'; label: string; values: [free: Value, founder: Value, business: Value]; /** Rang dans le tableau court de /premium. */ key?: number }

/** Comparatif des offres, pour /premium et /facts : `true` inclus, `false` non inclus, sinon la limite. */
export function compareRows(): CompareRow[] {
    const custom = translate({ id: 'premium.compare.custom', message: 'Sur mesure' })

    return [
        { type: 'category', label: translate({ id: 'premium.compare.cat.essential', message: 'Protection & modération' }) },
        { type: 'feature', label: translate({ id: 'premium.compare.row.antispam', message: 'Anti-spam adaptatif' }), values: [true, true, true] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.captcha', message: 'Captcha & vérification' }), values: [true, true, true] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.antiraid', message: 'Anti-raid automatique' }), values: [true, true, true] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.antiscam', message: 'Anti-Scam & ScamLens' }), values: [true, true, true] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.moderation', message: 'Modération complète (ban, kick, mute, jail…)' }), values: [true, true, true] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.kickMode', message: 'Arrivants expulsés avec un message privé (raid ou jointures fermées)' }), values: [false, true, true] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.preventiveSlowmode', message: 'Slowmode préventif (jusqu\'à 6 salons)' }), values: [false, true, true], key: 2 },
        { type: 'feature', label: translate({ id: 'premium.compare.row.disconVoice', message: 'Niveau DISCON affiché dans un salon vocal' }), values: [false, true, true] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.autoDeleteInvites', message: 'Suppression automatique des invitations d\'un membre sanctionné' }), values: [false, true, true] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.inviteAutoLimit', message: 'Limite automatique des invitations (999, 990 ou 950)' }), values: [false, true, true] },

        { type: 'category', label: translate({ id: 'premium.compare.cat.automod', message: 'Automod' }) },
        { type: 'feature', label: translate({ id: 'premium.compare.row.imageCatalog', message: 'Vos propres listes d\'images à bloquer (ScamLens)' }), values: [false, '2', custom], key: 3 },
        { type: 'feature', label: translate({ id: 'premium.compare.row.imageListSanction', message: 'Une sanction différente par liste d\'images' }), values: [false, true, true] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.linkDomains', message: 'Sites toujours autorisés dans les liens' }), values: ['25', '100', custom] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.linkThemes', message: 'Suppression des liens raccourcis et des sites de jeux d\'argent, de rencontres ou de piratage' }), values: [false, true, true] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.linkActions', message: 'Une action différente par type de lien' }), values: [false, true, true] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.serverLists', message: 'Serveurs Discord par liste (filtre des invitations)' }), values: ['25', '50', custom] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.serverListThresholds', message: 'Taille des petits et grands serveurs à votre choix (filtre des invitations)' }), values: [false, true, true] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.fileRules', message: 'Règles d\'extensions de fichiers par salon' }), values: ['1', '20', custom] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.fileCategories', message: 'Règles d\'extensions par catégorie' }), values: [false, true, true] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.privateInvites', message: 'Invitations d\'ami et de groupe réglées à part' }), values: [false, true, true] },

        { type: 'category', label: translate({ id: 'premium.compare.cat.arrivals', message: 'Arrivées' }) },
        { type: 'feature', label: translate({ id: 'premium.compare.row.autoroles', message: 'Rôles automatiques' }), values: ['3', '10', custom], key: 4 },
        { type: 'feature', label: translate({ id: 'premium.compare.row.botRoles', message: 'Rôles des bots' }), values: ['1', '15', custom] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.welcomeButtons', message: 'Boutons du message de bienvenue' }), values: ['2', '4', custom] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.welcomeColor', message: 'Couleur du message de bienvenue' }), values: [false, true, true] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.welcomeTexts', message: 'Textes de bienvenue tirés au hasard' }), values: ['2', '4', custom] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.welcomeCardColor', message: 'Fond de la carte de bienvenue à votre couleur' }), values: [false, true, true] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.captchaIcon', message: 'Captcha à l\'image de votre serveur' }), values: [false, true, true], key: 6 },

        { type: 'category', label: translate({ id: 'premium.compare.cat.reports', message: 'Signalements' }) },
        { type: 'feature', label: translate({ id: 'premium.compare.row.trustedRole', message: 'Rôle de confiance (timeout préventif)' }), values: [false, true, true] },

        { type: 'category', label: translate({ id: 'premium.compare.cat.authManager', message: 'Authentication Manager' }) },
        { type: 'feature', label: translate({ id: 'premium.compare.row.protectedRoles', message: 'Rôles protégés' }), values: ['3', '10', custom], key: 5 },
        { type: 'feature', label: translate({ id: 'premium.compare.row.authorizedUsers', message: 'Utilisateurs autorisés' }), values: ['20', '50', custom] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.sessionDuration', message: 'Durée de session' }), values: ['8 h', '24 h', custom] },

        { type: 'category', label: translate({ id: 'premium.compare.cat.display', message: 'Panneaux' }) },
        { type: 'feature', label: translate({ id: 'premium.compare.row.panels', message: 'Panneaux d\'information' }), values: [
            translate({ id: 'premium.compare.row.panels.free', message: '2 + 1 Jail' }),
            translate({ id: 'premium.compare.row.panels.founder', message: '4 + 1 Jail' }),
            custom,
        ] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.staffPanels', message: 'Panneaux réservés au staff' }), values: [
            translate({ id: 'premium.compare.row.staffPanels.free', message: '1 + DISCON' }),
            translate({ id: 'premium.compare.row.staffPanels.founder', message: '4 + DISCON' }),
            custom,
        ] },

        { type: 'category', label: translate({ id: 'premium.compare.cat.honeypot', message: 'HoneyPot' }) },
        { type: 'feature', label: translate({ id: 'premium.compare.row.banSoftban', message: 'Bannissement & softban' }), values: [true, true, true] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.kickTimeout', message: 'Kick, Timeout, Jail, Mute' }), values: [false, true, true] },

        { type: 'category', label: translate({ id: 'premium.compare.cat.transparency', message: 'Transparence' }) },
        { type: 'feature', label: translate({ id: 'premium.compare.row.recapCount', message: 'Récapitulatifs simultanés' }), values: ['1', '5', custom] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.recapWindow', message: 'Fenêtre de publication des récaps' }), values: [
            translate({ id: 'premium.compare.row.recapWindow.free', message: '12 h' }),
            translate({ id: 'premium.compare.row.recapWindow.premium', message: '≈ 2 h' }),
            translate({ id: 'premium.compare.row.recapWindow.business', message: '≈ 1 min' }),
        ] },

        { type: 'category', label: translate({ id: 'premium.compare.cat.customization', message: 'Personnalisation' }) },
        { type: 'feature', label: translate({ id: 'premium.compare.row.botIdentity', message: 'Pseudo, avatar et bannière du bot' }), values: [false, true, true], key: 1 },
        { type: 'feature', label: translate({ id: 'premium.compare.row.publicMessage', message: 'Message public de sanction masquable' }), values: [false, true, true] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.nameStyle', message: 'Style d\'écriture du nom (8 polices, 4 effets)' }), values: [false, true, true] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.customSanctions', message: 'Noms de sanctions personnalisés' }), values: [false, true, true], key: 7 },
        { type: 'feature', label: translate({ id: 'premium.compare.row.bio', message: 'Bio personnalisable' }), values: [false, false, true] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.dedicatedInstance', message: 'Instance dédiée et isolée' }), values: [false, false, true], key: 9 },

        { type: 'category', label: translate({ id: 'premium.compare.cat.support', message: 'Accompagnement' }) },
        { type: 'feature', label: translate({ id: 'premium.compare.row.communitySupport', message: 'Support communautaire' }), values: [true, true, true] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.betaAccess', message: 'Accès aux fonctionnalités en bêta publique' }), values: [false, true, true], key: 8 },
        { type: 'feature', label: translate({ id: 'premium.compare.row.exclusiveRole', message: 'Rôle exclusif sur le serveur RaidProtect' }), values: [false, true, true] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.prioritySupport', message: 'Support prioritaire' }), values: [false, false, true], key: 10 },
        { type: 'feature', label: translate({ id: 'premium.compare.row.audit', message: 'Audit initial du serveur' }), values: [false, false, true], key: 11 },
        { type: 'feature', label: translate({ id: 'premium.compare.row.customIntegration', message: 'Intégration sur mesure' }), values: [false, false, true] },
        { type: 'feature', label: translate({ id: 'premium.compare.row.expertFollowup', message: 'Suivi régulier avec un expert' }), values: [false, false, true] },
    ]
}
