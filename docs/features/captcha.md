---
title: "Captcha Discord : vérifier les nouveaux membres"
heading: "Captcha : vérifier les nouveaux membres"
sidebar_label: Captcha (Vérification)
description: "Ajoutez un captcha à l'entrée de votre serveur Discord : chaque nouveau membre prouve qu'il est humain, et les raids et les selfbots restent dehors."
keywords: ["vérification", "humain ou robot", "bots à l'arrivée", "valider les membres", "selfbots"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

Les [raids](/learn/discord-raid) et les [selfbots](/learn/self-bot) font entrer des comptes automatiques sur votre serveur Discord. Le **captcha** de RaidProtect les arrête à l'entrée : chaque nouveau membre doit résoudre un petit puzzle avant d'accéder à vos salons. Il est optionnel, et vous choisissez quand l'imposer : à chaque arrivée, seulement pendant un raid, ou aussi pour les comptes suspects.

<CaptchaMockup />

<InBrief>

- <BotIcon name="CaptchaWhite" />**À quoi ça sert :** laisser entrer les humains et bloquer les comptes automatiques avant leur premier message.
- <BotIcon name="Time" />**Par défaut :** une fois activé, il s'applique à chaque arrivée, avec 3 essais et 30 secondes pour résoudre le puzzle.
- <BotIcon name="Settings" />**Où le régler :** <SettingsPath to={['Arrivées', 'Captcha']} />

</InBrief>

## <BotIcon name="CaptchaWhite" />Comment fonctionne le captcha ? {#working}

Un raid repose presque toujours sur des comptes jetables, créés en série et qui rejoignent tous en quelques secondes. Un humain résout un petit puzzle sans effort ; un script n'y arrive pas, ou se fait repérer. Le captcha arrête donc ces comptes **avant** qu'ils puissent écrire un seul message.

Il repose sur un rôle **@Non vérifié** et un salon **#vérification**. Quand un utilisateur rejoint votre serveur :

1. **Il attend à l'entrée.** Nous lui donnons le rôle **@Non vérifié**, qui limite son accès au seul salon **#vérification**. Il y est mentionné, puis la mention est supprimée : il retrouve ainsi le salon.
2. **Il passe l'épreuve.** Il clique sur le bouton “**Vérifier**” du message “**Système de vérification**” et résout un puzzle dans l'[Activity RaidProtect](#activity), sans quitter Discord. Si vous avez choisi le [pavé dans Discord](#keypad), il tape à la place un code affiché dans une image.
3. **S'il réussit, il entre.** Le rôle **@Non vérifié** est retiré et le membre accède au serveur. Il reçoit à ce moment-là ses [rôles automatiques](./onboarding.md#autorole) et son [message de bienvenue](./onboarding.md#welcome-message).
4. **S'il épuise ses essais, il est sanctionné.** Selon [votre réglage](#difficulty), il est expulsé, mis au jail ou bloqué quelques minutes avant de pouvoir réessayer. Un [deuxième échec en moins de 24 h](#lock) verrouille le captcha pendant 24 h.

**Un membre qui ne tente pas le captcha n'est pas expulsé par défaut.** Il reste sur le serveur, sans accès, jusqu'à sa vérification. Vous pouvez régler un [délai avant expulsion](#timeout).

**Le message “Système de vérification”** est le même pour tous les arrivants, et personne ne peut écrire dans **#vérification**. Son bouton “**Translate**” le traduit dans la langue du membre. Si le message est supprimé, RaidProtect le reposte de lui-même à la prochaine arrivée, à l'ouverture de l'écran Captcha ou avec `/display`.

**Dans les logs**, chaque arrivée est notée avec la date de création du compte, ainsi que les réussites, les échecs et les délais expirés. Le log d'une réussite indique l'épreuve passée (“**Puzzle de l'Activity**”, “**Pavé dans Discord**” ou “**Code saisi**”) et le temps mis.

:::warning
RaidProtect configure lui-même les permissions du rôle **@Non vérifié**. Vous pouvez renommer le rôle et le salon, mais ne les supprimez pas. RaidProtect a besoin des permissions `KICK_MEMBERS` et `MANAGE_ROLES`, et doit être placé au-dessus du rôle **@Non vérifié**.
:::

### Le puzzle dans l'Activity {#activity}

Le bouton “**Vérifier**” ouvre l'**Activity RaidProtect** : le membre résout un petit puzzle directement dans Discord, sur ordinateur comme sur mobile, aux couleurs de votre serveur et avec les liens de salon de votre [Processus d'accueil](../guides/onboarding.md). Sur un serveur [Premium](/premium) qui a une icône, elle s'affiche à la place du logo RaidProtect. Une fois vérifié, il y découvre sa [carte de bienvenue](./onboarding.md#welcome-message).

L'Activity tire au hasard l'une de ses deux épreuves, parmi celles cochées dans la [Difficulté](#difficulty) :

- **Glisser la pièce :** le membre fait glisser le logo (ou l'icône de votre serveur) jusqu'à son emplacement.
- **Relier les points :** le membre trace un trait qui relie les points dans l'ordre (de 1 à 4, par exemple), sans lever le doigt.

Pendant un raid, ou pour un membre qui vient d'échouer, l'Activity peut servir une épreuve plus exigeante. Chaque épreuve vérifie aussi le geste du membre : un tracé trop parfait, rejoué ou produit par un script est repéré, même quand la pièce arrive au bon endroit.

<details>
<summary>Tous les cas : puzzle raté, robot, revue par l'équipe, accord refusé</summary>

- **Puzzle raté :** chaque échec consomme un essai, et la sanction prévue tombe quand les essais sont épuisés. L'Activity annonce d'abord l'issue au membre, puis la sanction est appliquée.
- **Réussite :** le membre est vérifié quand il quitte l'écran de réussite. S'il clique sur “**Vérifier**” entre-temps, sa validation s'applique tout de suite au lieu de relancer l'Activity.
- **Robot :** un captcha résolu par un automate est sanctionné tout de suite, comme à l'épuisement des essais : expulsion, jail ou blocage selon votre réglage.
- **Revue par votre équipe :** en cas de doute, le membre reste bloqué à l'entrée, sans délai qui court, et votre équipe reçoit un rapport automatique du captcha. Il arrive dans le salon des [signalements](./reports.md), à défaut dans les [logs du captcha](#logs), à défaut dans les logs du serveur. Une fois le rapport pris en charge, il propose “**Laisser entrer**”, “**Lier à un autre membre**” (avec l'[Identity Update](#activity-alts)) et “**Refuser**”, qui applique votre action d'échec du captcha (expulsion, jail ou blocage) : le menu des sanctions n'y figure pas.
- **Jail après des essais épuisés :** ce jail n'a pas de durée et ouvre aussi un rapport de revue. “**Laisser entrer**” lève le jail et valide le membre ; sinon sanctionnez-le.
- **Accord refusé :** si l'étape de [consentement](#consent) est affichée et que le membre refuse que son appareil soit vérifié, il subit l'action d'échec comme après des essais épuisés (expulsion, jail ou blocage).

</details>

### Si l'Activity ne s'ouvre pas {#fallback}

Sur certains appareils, l'Activity ne se lance pas. Au bout de quelques secondes, le membre reçoit alors un bouton “**Vérifier dans le navigateur**” : la même vérification s'ouvre dans son navigateur, où il se connecte avec Discord. Le lien passe par le proxy de Discord, donc RaidProtect n'y voit pas davantage son adresse IP. Si la page ne s'ouvre pas non plus, un nouveau clic sur “**Vérifier**” renvoie le même lien.

### Le pavé dans Discord {#keypad}

Certains membres hésitent à ouvrir une Activity, qu'ils prennent pour une arnaque. Vous pouvez leur proposer à la place un code à taper sur un pavé, dans un message Discord : dans le sélecteur “**[État](#display-mode)**”, choisissez “**Pavé dans Discord (déconseillé)**”.

- Le bouton “**Vérifier**” envoie au membre, en message éphémère, une image avec un code de 5 caractères (chiffres et lettres de A à F) et un pavé de 16 touches, mélangées à chaque captcha. “**Effacer**” reprend la saisie.
- Le code est jugé une fois complet. Un code faux coûte un essai, avec les mêmes [essais et la même action d'échec](#difficulty) que le puzzle.
- En cas de réussite, le membre voit dans combien de temps il accède au serveur (une quinzaine de secondes) et peut cliquer sur “**Recevoir les notifications de sanctions**” pour ajouter RaidProtect à son compte : il sera prévenu d'une sanction même après avoir quitté le serveur.
- Le message “**Système de vérification**” reste le même, et le [test de l'équipe](#test-mode) sert le pavé : seul le résultat s'affiche, rien n'est appliqué.

:::warning Pourquoi déconseillé ?
Le pavé ne repère pas les doubles comptes, et un robot le résout plus facilement que l'Activity. L'écran Captcha le rappelle sous l'état. Gardez l'Activity, sauf si vos membres la refusent vraiment.
:::

Passer de l'Activity au pavé, ou l'inverse, garde le message du captcha en place. Le [consentement de l'Activity](#consent) ne s'applique pas au pavé : son sélecteur disparaît de l'écran.

### Vie privée : pas d'adresse IP {#privacy}

RaidProtect ne récupère pas l'adresse IP des membres qui passent le captcha, et l'Activity l'affiche elle-même au membre.

Pour repérer les automates et les doubles comptes, l'Activity vérifie l'appareil du membre. Ce que nous relevons sert à reconnaître un appareil déjà vu, pas à savoir qui l'utilise. L'étape qui informe le membre et lui demande son accord se règle avec le [consentement](#consent).

<details>
<summary>Ce que RaidProtect relève, et ce qu'il ne relève pas</summary>

- **Dans Discord, sans site externe :** l'Activity s'ouvre dans Discord, et ses échanges passent par le proxy de Discord, qui ne nous transmet pas l'adresse IP du membre. Nous ne la voyons jamais, donc nous ne pouvons ni la garder ni la comparer. C'est vrai aussi de la [vérification dans le navigateur](#fallback). Le bot lui-même ne la reçoit pas non plus : Discord ne la donne à aucun bot.
- **Votre équipe ne voit que le résultat :** réussite, échec, revue ou lien de doubles comptes, jamais les caractéristiques de l'appareil.

</details>

Un membre peut demander l'effacement de ses données de vérification à [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Il repasse alors le captcha, et ses sanctions restent.

Pour comprendre les différentes façons de vérifier les membres, lisez notre article sur [le captcha et la vérification sur Discord](/learn/captcha-discord).

### Doubles comptes repérés par le captcha <span className="badge-experiment">Expérimentation</span> {#activity-alts}

Avec l'[Identity Update](./alt-accounts.md), l'Activity repère aussi les arrivants probablement tenus par la même personne qu'un membre de votre serveur :

<details>
<summary>Lien sûr, lien probable, lien non appliqué : ce qui se passe dans chaque cas</summary>

- **Lien sûr :** les comptes sont liés automatiquement dans [`/alt`](./alt-accounts.md#alt). Les logs du captcha le signalent, avec “**Délier**” et “**Gardé lié**” dans le menu « ... » du compte. Si le groupe est sanctionné, ou si [Un seul compte par personne](./alt-accounts.md#single-account) retient ses comptes secondaires, l'arrivant reçoit la sanction du groupe ou passe en quarantaine.
- **Lien probable :** si [Un seul compte par personne](./alt-accounts.md#single-account) est actif, le membre passe en revue. “**Lier à un autre membre**” les lie dans `/alt` et le laisse entrer ; si aucun compte n'a été repéré, une fenêtre vous demande de choisir le membre (“**Compte déjà sur le serveur**”). Sinon, le membre entre, et votre équipe reçoit une [alerte de double compte](./alt-accounts.md#alerts) : chaque compte probable y a sa ligne, avec “**Lier**” et “**Gardé non lié**” dans son menu « ... ». Un choix tranche la ligne et nomme qui l'a fait ; l'alerte est traitée quand toutes ses lignes le sont.
- **Lien sûr non appliqué :** rien n'est lié d'office si un compte du groupe fait partie de l'équipe du serveur, si l'arrivant est lié à plusieurs groupes `/alt`, ou si les deux comptes ont déjà chacun leur groupe (deux groupes ne sont jamais fusionnés d'office). Le lien vous est alors proposé de la même façon.

</details>

Seuls les comptes de votre serveur vous sont montrés : rien n'est dit des autres serveurs. La confiance à partir de laquelle l'équipe est alertée, et celle à partir de laquelle le captcha lie seul, se règlent dans les [alertes de double compte](./alt-accounts.md#alerts).

<ExperimentCard title="Identity Update">

L'**Identity Update** est une expérimentation réservée aux serveurs <PremiumTag />.

</ExperimentCard>

## <BotIcon name="Settings" />Comment configurer le captcha ? {#config}

1. Faites la [commande `/settings`](../setup.md#settings).
2. Ouvrez l'onglet “**Arrivées**”.
3. Cliquez sur “**Configurer**” à côté de “**Captcha**”.
4. Choisissez le salon dans lequel les captchas seront réalisés, ou utilisez le bouton “**En créer un pour moi**”.
5. Cliquez sur “**Activer**”. Le rôle **@Non vérifié** est créé et ses permissions sont posées dans tous les salons.

Le captcha démarre déclenché **En permanence**, avec 3 essais, 30 secondes pour résoudre le puzzle et sans délai avant expulsion. Vous changez ensuite chaque réglage sur ce même écran. Les sections ci-dessous le suivent de haut en bas.

<Settings start="captcha" />

### État {#display-mode}

<SettingsPath to={['Arrivées', 'Captcha', 'État']} />

Le sélecteur “**État**” allume ou éteint le captcha :

| Choix | Effet |
|---|---|
| “**Activé**” | Le message “**Système de vérification**” est posté dans le salon, et les arrivants passent le captcha selon son [déclenchement](#trigger). |
| “**Pavé dans Discord (déconseillé)**” | Comme “**Activé**”, mais l'épreuve est un code à taper sur un [pavé dans Discord](#keypad), sans Activity. |
| “**Désactivé**” | Plus aucune vérification : les arrivants accèdent directement au serveur. Votre configuration est gardée. |
| “**Supprimer**” | Efface la configuration et le rôle de vérification. RaidProtect vous demande une confirmation. |

:::tip
Pour que le captcha se fasse discret hors des raids, réglez plutôt son [déclenchement](#trigger) sur **Automatique** que de le désactiver.
:::

### Déclenchement {#trigger}

<SettingsPath to={['Arrivées', 'Captcha', 'Déclenchement']} />

Le sélecteur “**Déclenchement**” choisit quand les arrivants passent le captcha :

| Déclenchement | Quand le captcha s'applique |
|---|---|
| **En permanence**, par défaut | À chaque arrivée, sans condition. |
| **Automatique** | Seulement pendant un raid ou un niveau DISCON élevé. Les autres arrivants entrent directement. |
| **Intelligent** | Comme Automatique, plus les comptes qui semblent suspects. |

Avec **Automatique**, le captcha s'impose pendant un raid seulement si l'[Auto RaidMode](./raid-mode.md#action) est réglé sur “**Envoyer au captcha**” ou “**Captcha gelé pendant le raid**”, et pendant une alerte [DISCON](./discon.md) à partir du niveau 3.

Le déclenchement **Intelligent** évalue le profil de chaque arrivant. Un membre approuvé à la main par votre équipe n'est jamais considéré comme suspect.

### Salon et rôle {#channel}

- **Salon de vérification :** le bouton “**Modifier**” change le salon où le message “**Système de vérification**” est posté. Une icône d'alerte s'y affiche quand le salon pose problème, voir les [alertes de l'écran](#alerts). Le même écran choisit aussi le salon des [logs du captcha](#logs).
- **Rôle des membres en vérification :** le rôle **@Non vérifié**, créé à l'activation. Il ne se change pas depuis l'écran, mais vous pouvez le renommer dans les paramètres du serveur.

### Difficulté {#difficulty}

<SettingsPath to={['Arrivées', 'Captcha', 'Difficulté']} />

Cliquez sur “**Modifier**” à côté de la ligne “**Difficulté**”, qui résume ces réglages, pour les changer dans une fenêtre.

<SettingsModal name="captchaDifficulty" />

| Réglage | Valeurs | Par défaut |
|---|---|---|
| “**Essais**” | de 1 à 10 essais | 3 essais |
| “**Essais épuisés**” | “**Essais épuisés : Expulser**”, “**Essais épuisés : Jail**” ou “**Essais épuisés : Bloquer 10 min**” | Expulser |
| “**Temps de résolution**” | Désactivé, 15, 30 ou 45 secondes, 1, 2, 3 ou 5 minutes : le temps laissé pour résoudre le puzzle, compté dès la première épreuve | 30 secondes |
| “**Épreuves proposées**” | “**Puzzle**” (glisser la pièce jusqu'à son emplacement) et “**Relier les points**”, au moins une : chaque nouvelle épreuve est tirée au hasard parmi celles cochées. Seulement avec l'Activity | Les deux |

Quand les essais sont épuisés :

- “**Essais épuisés : Expulser**” fait sortir le membre du serveur.
- “**Essais épuisés : Jail**” place le membre au [jail](./sanctions.mdx#jail). Il faut pour cela un Rôle de Jail, configuré dans l'onglet “**Modération**” > “**Sanctions**”.
- “**Essais épuisés : Bloquer 10 min**” garde le membre sur le serveur : il attend 10 minutes, puis recommence avec des essais neufs.

Dans les trois cas, un deuxième cycle d'essais épuisé en moins de 24 h déclenche le [verrou de 24 h](#lock).

:::tip Exemple de réglage
Pour un serveur communautaire ouvert à tous, gardez le déclenchement **En permanence**, 3 essais et 30 secondes, avec “**Essais épuisés : Bloquer 10 min**” : un vrai membre qui se trompe réessaie vite, alors qu'un script perd son temps. Pour un serveur plus fermé, où l'on entre surtout sur invitation, préférez le déclenchement **Automatique** : le captcha ne s'impose que pendant un raid ou une alerte DISCON élevée, selon l'[Auto RaidMode](./raid-mode.md#action).
:::

### Relance des non vérifiés <span className="badge-premium">Premium</span> {#reminder}

<PremiumCard only compact>

Un membre qui n'a pas résolu le captcha l'oublie souvent. RaidProtect le relance : les jours choisis, il mentionne le rôle **@Non vérifié** dans le salon du captcha, puis supprime son message une à deux secondes après. Chaque membre qui ne l'a pas résolu reçoit une notification qui le ramène au captcha, sans que le salon garde de trace.

Dans <SettingsPath to={['Arrivées', 'Captcha', 'Relance des non vérifiés']} />, cliquez sur “**Relance**” pour la régler dans une fenêtre :

| Réglage | Valeurs |
|---|---|
| “**Fréquence**” | “**Tous les jours**”, ou un jour sur 2 à 7 |
| “**Créneau, dans le fuseau du serveur**” | une plage de 3 heures, de “**Entre 0 h et 3 h**” à “**Entre 21 h et 0 h**” |
| “**Sauf ces jours**” | les jours de la semaine où la relance ne part pas, par exemple le week-end |

L'heure d'envoi change chaque jour à l'intérieur du créneau, selon le [fuseau horaire du serveur](./transparency.md#recap-schedule). Rien n'est envoyé si aucun membre n'a le rôle **@Non vérifié**. Si RaidProtect ne peut pas écrire dans le salon du captcha, la ligne “**Relance des non vérifiés**” affiche une alerte et nomme les permissions qui manquent.

</PremiumCard>

### Verrou de 24 h au deuxième échec {#lock}

Chaque cycle d'essais épuisé est noté sur le membre, même s'il quitte le serveur ensuite ; un membre qui part après un essai raté est compté aussi. Un **deuxième échec en moins de 24 h** verrouille le captcha pendant 24 h : le membre ne peut plus retenter, même en quittant puis en revenant sur le serveur.

- Avec l'action “**Bloquer**”, le blocage est prolongé jusqu'à la fin du verrou, et le log d'échec l'indique.
- Une réussite au captcha efface le verrou.
- Aucun réglage à faire : le verrou s'applique à chaque serveur qui utilise le captcha, et ne concerne que ce serveur.

### Délai avant expulsion {#timeout}

<SettingsPath to={['Arrivées', 'Captcha', 'Délai avant expulsion']} />

Ce délai est compté dès l'arrivée du membre : s'il n'est pas vérifié à temps, il subit votre action d'échec (expulsion, jail ou blocage). L'échéance est gardée même si le bot redémarre.

Choisissez “**Désactivé**” (par défaut), 5, 15 ou 30 minutes, 1 heure, ou une “**Valeur personnalisée**” de 30 secondes à 1 heure, jusqu'à 24 heures avec le <PremiumTag />. Un délai de 15 à 30 minutes laisse le temps à un vrai membre de revenir sur Discord et de passer le captcha, et fait sortir les comptes qui ne reviendront jamais.

:::warning
Avec le délai désactivé, les comptes non vérifiés restent sur le serveur et peuvent écrire en MP à vos membres. Mettez un délai, ou fermez les MP avec la [Fermeture des MP](./dm-lock.mdx). Au-delà de 15 minutes, l'écran vous demande aussi d'activer la Fermeture des MP : pendant tout ce délai, les comptes non vérifiés restent sur le serveur.
:::

### Consentement de l'Activity {#consent}

<SettingsPath to={['Arrivées', 'Captcha', "Consentement de l'Activity"]} />

Avant le puzzle, l'Activity peut afficher une étape qui informe le membre sur les données relevées et lui demande son accord. Le sélecteur “**Consentement de l'Activity**” choisit à qui elle s'affiche :

| Choix | À qui l'étape s'affiche |
|---|---|
| “**Membres de l'EEE**”, par défaut | Aux membres de l'Espace économique européen, et à ceux dont le pays est inconnu, traités comme des membres de l'EEE. |
| “**Tout le monde**” | À tous les membres, quel que soit leur pays. |

Un membre qui refuse subit votre action d'échec, comme après des essais épuisés.

### Logs {#logs}

Si votre serveur est populaire, les logs du captcha peuvent encombrer votre salon de logs principal. Pour les envoyer dans un autre salon, ouvrez <SettingsPath to={['Arrivées', 'Captcha', 'Salon de vérification']} />, cliquez sur “**Modifier**”, puis choisissez-en un dans “**Logs du captcha**”, sous le salon de vérification. Sans salon choisi, ils vont dans le salon des logs du serveur. Vous retrouvez aussi ce réglage dans l'onglet “**Utilitaires**” > “**Logs RaidProtect**”, à la ligne “**Captcha**”.

Le salon du captcha ne peut pas recevoir de logs, car les membres non vérifiés y ont accès : RaidProtect refuse de le choisir comme salon de logs, et refuse un salon qui reçoit des logs comme salon du captcha.

### Alertes de l'écran Captcha {#alerts}

RaidProtect repère seul les problèmes de permissions, un salon de vérification invisible dans le [Processus d'accueil](../guides/onboarding.md) de Discord et les fuites du rôle **@Non vérifié**. L'écran Captcha les affiche dans des encarts et propose de les corriger :

<details>
<summary>Les quatre alertes possibles et comment les régler</summary>

- **Salon invisible à l'arrivée :** le salon de vérification n'est dans aucun salon par défaut du Processus d'accueil Discord. Cliquez sur “**Déplacer dans** _catégorie_” ou “**Créer une nouvelle catégorie**” pour que nous le corrigions, ou suivez le [guide du Processus d'accueil](../guides/onboarding.md).
- **Fuites du rôle @Non vérifié :** des rôles donnés par le Processus d'accueil Discord en même temps que **@Non vérifié** contournent la vérification, le rôle **@Non vérifié** porte des permissions, `@everyone` a la permission `ADMINISTRATOR`, ou des salons restent visibles aux membres en vérification (ou au jail). Le bouton “**Corriger**” ferme les salons concernés. Si c'est voulu, “**Marquer comme OK**” garde l'alerte éteinte, comme les exceptions de l'[audit](./audit.md#ignore).
- **Niveau de vérification Élevé :** ce niveau Discord fait attendre 10 minutes avant de pouvoir écrire. Le captcha filtre déjà l'entrée : le niveau conseillé avec le captcha est **Moyen**.
- **Permissions manquantes :** RaidProtect a besoin de `KICK_MEMBERS` et `MANAGE_ROLES`.

</details>

Une fois le problème réglé, cliquez sur “**Actualiser**”.

### Tester le captcha {#test-mode}

Il n'y a rien à activer : un membre de votre équipe déjà vérifié (le propriétaire, ou un membre avec la permission **Administrateur** ou **Gérer le serveur**) peut toujours cliquer sur “**Vérifier**” pour refaire le captcha. Les essais et le temps de résolution s'appliquent comme pour un arrivant. Rien n'est appliqué : le log du captcha (“**Test de l'équipe**”) dit ce qui aurait été fait.

Le bouton “**Tester le captcha**”, en haut de l'écran Captcha, ouvre aussi l'Activity de la même façon (même permission requise), y compris avant d'avoir choisi un salon de vérification.

## <BotIcon name="Role" />Donner un rôle après le captcha {#autorole}

<Anchor id="additional-features" />Quand le captcha est actif, les [rôles automatiques](./onboarding.md#autorole) sont donnés après sa réussite. Ils se règlent dans <SettingsPath to={['Arrivées', 'Rôles automatiques']} /> et non plus dans le captcha. Vous pouvez en choisir plusieurs, et votre ancien réglage y a été repris automatiquement.

Mettez-y le rôle qui ouvre vos salons. Si vos salons sont réservés à ce rôle, un compte qui n'a pas été vérifié ne les voit pas.

## <BotIcon name="User" />Renvoyer un membre au captcha {#reverify}

Un compte vous semble suspect après son arrivée, ou est entré avant que vous n'activiez le captcha ? Renvoyez-le au captcha :

<Command name="/reverify (membre) [raison]" />

Vous pouvez aussi faire un clic droit sur le membre : **Applications** → **Envoyer au captcha**.

Le membre perd ses rôles, reçoit **@Non vérifié** et refait la vérification comme un arrivant. S'il la réussit, ses rôles lui sont rendus. S'il échoue, votre règle d'échec s'applique (expulsion, jail ou blocage), ainsi que le [délai avant expulsion](#timeout). Le renvoi est enregistré dans son casier comme une sanction “**Renvoi au captcha**”.

RaidProtect a besoin des permissions **Gérer les rôles** et **Expulser des membres**. Le renvoi est refusé pour :

- le propriétaire du serveur ;
- un membre dont le rôle le plus haut est au niveau du vôtre ou au-dessus ;
- un membre déjà en vérification ;
- un membre au jail : levez d'abord son jail, sinon réussir le captcha lui rendrait l'accès que le jail lui retire.

## <BotIcon name="Key" />Laisser entrer un membre sans captcha {#bypass}

Un partenaire, un invité ou un modérateur que vous venez de recruter doit entrer sans attendre ? Dispensez-le du captcha :

<Command name="/bypass captcha [utilisateur]" />

Remplacez `[utilisateur]` par son [identifiant](../guides/id.mdx). Il a 10 minutes pour rejoindre le serveur sans résoudre le captcha : prévenez-le. S'il est déjà présent, le captcha est résolu automatiquement. Sans utilisateur, la commande affiche la liste des utilisateurs dispensés en ce moment.

## <BotIcon name="AntiraidWhite" />Utiliser le captcha avec l'anti-raid {#raid}

Le captcha travaille avec les autres protections des arrivées :
- **[Auto RaidMode](./raid-mode.md#action) :** avec l'action “**Envoyer au captcha**”, les arrivants d'une vague passent le captcha au lieu d'être expulsés. Avec “**Captcha gelé pendant le raid**”, ils attendent derrière le captcha et le passent après la vague.
- **[Âge minimum du compte](./onboarding.md#minage) :** l'action “**Retenir à l'entrée**” bloque un compte trop récent sur un captcha qu'il ne pourra résoudre qu'une fois l'âge atteint.
- **[DISCON](./discon.md#captcha) :** dès le niveau 4, le captcha est activé s'il est configuré, même si vous l'aviez désactivé. À partir du niveau 3, il s'impose à tous les arrivants, quel que soit son déclenchement.

## Questions fréquentes {#faq}

### Comment mettre un captcha sur son serveur Discord ?

Ajoutez RaidProtect à votre serveur, puis faites `/settings`, ouvrez l'onglet “**Arrivées**” et cliquez sur “**Configurer**” à côté de “**Captcha**”. Choisissez un salon de vérification, ou laissez RaidProtect en créer un, puis cliquez sur “**Activer**”. Le rôle **@Non vérifié** et ses permissions sont créés pour vous.

### Le captcha de RaidProtect est-il gratuit ?

Oui. Le [Premium](/premium) ajoute des options : la [relance des non vérifiés](#reminder), un [délai avant expulsion](#timeout) jusqu'à 24 heures et l'icône de votre serveur dans l'Activity.

### Pourquoi les nouveaux membres ne voient-ils pas le salon de vérification ?

Vérifiez que le salon fait partie des salons par défaut du Processus d'accueil de Discord. Si ce n'est pas le cas, l'écran Captcha affiche une [alerte](#alerts) et vous propose de le déplacer dans une catégorie ou d'en créer une. Vous pouvez aussi suivre le [guide du Processus d'accueil](../guides/onboarding.md).

### Le captcha récupère-t-il l'adresse IP des membres ?

Non. L'Activity s'ouvre dans Discord et passe par son proxy, qui ne nous transmet pas l'adresse IP. C'est vrai aussi de la vérification dans le navigateur. Voir [Vie privée](#privacy).

### Comment faire passer le captcha à un membre déjà présent ?

Utilisez `/reverify (membre)`, ou un clic droit sur le membre puis **Applications** → **Envoyer au captcha**. Il perd ses rôles le temps de la vérification et les retrouve s'il la réussit.

### Combien de temps a-t-on pour résoudre le captcha ?

Le membre a 3 essais par défaut (1 à 10) et 30 secondes par défaut pour résoudre le puzzle (désactivable, jusqu'à 5 minutes), compté dès la première épreuve. Aucun délai d'expulsion n'est appliqué par défaut, mais vous pouvez en régler un jusqu'à 1 heure (24 heures avec le [Premium](/premium)).

### Que se passe-t-il si un membre échoue le captcha ?

Quand il épuise ses essais, il est expulsé du serveur, ou mis au jail ou bloqué 10 minutes avant de pouvoir réessayer si vous l'avez choisi. S'il échoue une deuxième fois en moins de 24 h, le captcha est verrouillé 24 h et il ne peut plus retenter, même en quittant puis en revenant. Une réussite efface le verrou. Voir le [verrou de 24 h](#lock).

### Les membres non vérifiés sont-ils expulsés automatiquement ?

Pas sur un captcha neuf : le délai avant expulsion est désactivé par défaut. Les membres non vérifiés restent sur le serveur sans accès aux salons. Réglez un délai avant expulsion, ou fermez les MP du serveur, pour éviter qu'ils écrivent à vos membres en privé. Avec le Premium, la [relance des non vérifiés](#reminder) leur rappelle de se vérifier.

### Et si un membre ne peut pas ouvrir l'Activity ?

Il reçoit un lien pour faire la même vérification dans son navigateur, en se connectant avec Discord. Voir [Si l'Activity ne s'ouvre pas](#fallback).

### Mes membres refusent d'ouvrir l'Activity, que faire ?

Passez l'état du captcha sur “**Pavé dans Discord (déconseillé)**” : l'épreuve devient un code à taper sur un pavé, sans quitter Discord. Le pavé est moins sûr que l'Activity et ne repère pas les doubles comptes. Voir [Le pavé dans Discord](#keypad).

### Peut-on n'activer le captcha que pendant un raid ?

Oui. Réglez son déclenchement sur **Automatique** et l'action de l'Auto RaidMode sur “**Envoyer au captcha**” ou “**Captcha gelé pendant le raid**”. Le reste du temps, les arrivants entrent directement.

### Faut-il activer la communauté Discord pour utiliser le captcha ?

Non, le captcha fonctionne sans la communauté. Si elle est activée, vérifiez que le salon de vérification fait partie des salons par défaut du [Processus d'accueil](../guides/onboarding.md).

### Peut-on exempter un membre du captcha ?

Oui, avec la commande `/bypass captcha [utilisateur]`. Le membre dispose de 10 minutes pour rejoindre sans résoudre le captcha, et s'il est déjà présent, le captcha est résolu automatiquement.

### Peut-on renommer le rôle @Non vérifié et le salon #vérification ?

Oui, vous pouvez les renommer librement. Ne les supprimez pas, car RaidProtect en a besoin pour faire fonctionner le captcha et configure leurs permissions automatiquement.
