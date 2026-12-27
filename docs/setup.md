---
title: "Installer RaidProtect sur votre serveur Discord"
sidebar_label: Installation
description: "Installez RaidProtect sur votre serveur Discord en quelques minutes : l'assistant /setup active les protections conseillées, /settings règle le reste."
keywords: ["installer", "inviter le bot", "ajouter le bot", "configurer", "démarrer", "première utilisation"]
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Installer RaidProtect sur un serveur Discord","description":"Installer et configurer le bot de protection RaidProtect avec les commandes /setup et /settings.","step":[{"@type":"HowToStep","position":1,"name":"Lancer /setup","text":"Tapez /setup dans un salon où le bot est actif pour ouvrir l'assistant d'installation."},{"@type":"HowToStep","position":2,"name":"Choisir les protections","text":"Parcourez les sections Général, Arrivées, Protection et Modération. Les protections conseillées pour votre serveur sont déjà cochées : ajustez-les."},{"@type":"HowToStep","position":3,"name":"Valider le récapitulatif","text":"Le bot affiche un récapitulatif de ce qu'il va créer, modifier et régler. Cliquez sur « Installer » pour l'appliquer."},{"@type":"HowToStep","position":4,"name":"Ajuster avec /settings","text":"Utilisez /settings à tout moment : le tableau de bord regroupe les réglages en cinq onglets, Général, Arrivées, Protection, Modération et Utilitaires."}]}).replace(/</g, '\\u003c')}</script>
</Head>

Vous venez d'ajouter RaidProtect à votre serveur Discord ? Deux commandes suffisent pour le configurer : [`/setup`](#install) installe en une fois les protections conseillées, et [`/settings`](#settings) vous permet de tout régler ensuite, quand vous le voulez. Le bot n'est pas encore sur votre serveur ? [Invitez-le](https://raidprotect.bot/invite) d'abord.

## <BotIcon name="Info" />Par où commencer {#etapes}

Pour un serveur qui part de zéro, suivez cet ordre :

1. **Vérifiez la place du bot.** RaidProtect a besoin de la permission **Administrateur** et d'un rôle au niveau de celui des administrateurs : il ne peut pas sanctionner les membres [placés au-dessus de lui](#hierarchy).
2. **Lancez [`/setup`](#install)** et choisissez les protections à installer. RaidProtect crée le salon de logs, les salons et les rôles nécessaires, après vous avoir montré un récapitulatif.
3. **Réglez les arrivées** dans l'onglet “**Arrivées**” de [`/settings`](#settings) : le [captcha](./features/captcha.md), l'[Auto RaidMode](./features/raid-mode.md) et l'[accueil des nouveaux membres](./features/onboarding.md).
4. **Réglez les sanctions** dans l'onglet “**Modération**” : les [rôles de jail et de mute](./features/sanctions.mdx). Le [salon de logs](./features/moderation.mdx#logs) de RaidProtect se vérifie dans l'onglet “**Utilitaires**”.
5. **Réglez l'[anti-spam](./features/anti-spam.mdx)** dans l'onglet “**Protection**” : un préréglage suffit pour démarrer.

:::info Communauté Discord
Seuls quelques réglages demandent le [mode Communauté](./guides/community.md) de Discord, comme le blocage des invitations de l'Auto RaidMode et la [fermeture des MP](./features/dm-lock.mdx). Le captcha fonctionne sans.
:::

## <BotIcon name="Succeed" />Installer les protections avec /setup {#install}

<Command name="/setup" />

L'assistant vous guide section par section. Rien n'est créé ni modifié avant le récapitulatif final, sauf la langue, qui s'applique dès que vous la choisissez.

### Suivre l'assistant {#recommended}

<Settings start="setup:0" />

1. <Anchor id="wizard" />Faites la commande `/setup`. S'il manque des permissions à RaidProtect, ou si des rôles sont placés au-dessus du sien, l'assistant vous le signale. Quand un bouton “**Revérifier**” s'affiche, corrigez puis cliquez dessus.
2. Parcourez les sections **Général**, **Arrivées**, **Protection** et **Modération** avec “**Suivant**”. Dans chacune, cochez les protections voulues. Pour tout voir sur un seul écran, cliquez sur “**Vue condensée**”.
3. Cliquez sur “**Continuer**” pour afficher le récapitulatif de ce qui sera créé, modifié ou réglé.
4. Cliquez sur “**Installer**” pour l'appliquer.

L'assistant coche déjà les protections conseillées pour votre serveur, selon sa taille, s'il est public, communautaire ou s'il a un tag, et vous dit pourquoi. Voici ce que chaque section propose, et avec quel réglage de départ :

| Section | Protection | Réglage de départ |
|---|---|---|
| **Général** | [Langue](./language.md) du serveur | Celle de votre serveur Discord |
| | [Commandes par messages](./guides/prefix.md) | Préfixe `?` |
| **Arrivées** | [Auto RaidMode](./features/raid-mode.md) | 10 membres en 10 secondes |
| | [Captcha](./features/captcha.md) | Salon `#vérification` et rôle `@Non vérifié` |
| | [Âge minimum du compte](./features/onboarding.md#minage) | 6 heures |
| | [Message de bienvenue](./features/onboarding.md#welcome-message) | Dans le salon de votre choix |
| **Protection** | [Anti-spam](./features/anti-spam.mdx) | Activé |
| | [Autres serveurs](./features/automod.md#servers) | Supprime les invitations vers d'autres serveurs |
| | [HoneyPot](./features/honeypot.md) | Un salon piège |
| | [Slowmode préventif](./features/slowmode.md) <PremiumTag /> | Sur le salon de votre choix |
| | [Fermeture des MP](./features/dm-lock.mdx) | Activée |
| **Modération** | [Signalements](./features/reports.md) | Activés |
| | [Rôle de Tag](./features/tag-role.md) | Rôle `@Tag` |

Le [DISCON](./features/discon.md) est aussi expliqué dans l'assistant : il est toujours actif, il n'y a rien à installer. Les [rôles automatiques](./features/onboarding.md#autorole), eux, n'y sont pas : réglez-les dans l'onglet “**Arrivées**” de `/settings`.

### Ce que RaidProtect change sur votre serveur {#changes}

En plus des protections choisies, l'installation :

- **crée le salon `#raidprotect-logs`** s'il n'existe pas, visible des administrateurs et de la personne qui a ajouté le bot ;
- **retire à `@everyone` les [permissions dangereuses](/learn/discord-permissions)** : Administrateur, Bannir, Expulser, Gérer le serveur, les salons, les rôles, les messages, les webhooks et les fils, Mentionner `@everyone`, Exclure temporairement.

À la fin, un aperçu de l'[audit de sécurité](./features/audit.md) vous montre ce qui peut encore être amélioré. Des raccourcis vous permettent de tester le captcha, de personnaliser le message de bienvenue ou d'ouvrir tous les réglages.

### Relancer /setup plus tard {#rerun}

Vous pouvez relancer `/setup` sur un serveur déjà configuré, ou pour reprendre une étape en échec. Les protections actives sont déjà cochées et ne sont pas refaites : le panneau du captcha en place et la fermeture des MP déjà active sont conservés.

:::warning Désactiver une protection
Décocher une protection dans `/setup` ne la désactive pas. Pour la couper, passez par [`/settings`](#settings).
:::

## <BotIcon name="Settings" />Modifier la configuration avec /settings {#settings}

<Command name="/settings" />

Cette commande ouvre le tableau de bord de RaidProtect, dans un message temporaire visible de vous seul.

### Le tableau de bord {#menu}

Explorez-le ci-dessous, les boutons sont cliquables :

<Settings start="home:arrivals" />

Chaque ligne affiche la valeur actuelle du réglage et un bouton : “**Configurer**” ouvre un écran dédié, “**Modifier**” ouvre une fenêtre de saisie. Tout changement s'applique immédiatement.

| Onglet | Ce que vous y réglez |
|---|---|
| **Général** | [Langue](./language.md), [commandes par messages](./guides/prefix.md), [permissions](./guides/prefix.md#permissions), [fuseau horaire](#timezone) du serveur et [hiérarchie des rôles](#hierarchy) |
| **Arrivées** | [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [âge minimum du compte](./features/onboarding.md#minage), [rôles automatiques](./features/onboarding.md#autorole) et [message de bienvenue](./features/onboarding.md#welcome-message) |
| **Protection** | [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [Automod](./features/automod.md) ([filtre d'images](./features/scam-images.md), [liens](./features/automod.md#links), [autres serveurs](./features/automod.md#servers) et [extensions de fichiers](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [slowmode préventif](./features/slowmode.md), [Authentification Manager](./features/authentication-manager.mdx) et [fermeture des MP](./features/dm-lock.mdx) |
| **Modération** | [Sanctions](./features/sanctions.mdx), [politiques de modération](./features/sanctions.mdx#escalation), [doubles comptes](./features/alt-accounts.md) (Identity Update, expérimentation réservée aux serveurs Premium), [logs du serveur](./features/logs.md), [signalements](./features/reports.md) et [transparence](./features/transparency.md) |
| **Utilitaires** | [Sauvegardes](./features/backup.md), [rôle de tag](./features/tag-role.md), [verrouillage de salon](./features/channel-lock.md), [rôle en service](./features/moderation.mdx#onduty), [logs RaidProtect](./features/moderation.mdx#logs) et mise en cache des messages |

Les écrans réservés au [Premium](/premium) restent consultables. Après une mise à jour, une pastille **Nouveau** signale pendant deux semaines les réglages qui viennent d'arriver, ainsi que leur onglet tant que vous ne l'avez pas ouvert.

<details>
<summary>Un bouton est grisé ou une action est refusée</summary>

`/settings` s'ouvre même si RaidProtect n'a pas les permissions **Gérer les salons** ou **Gérer les rôles**. Chaque action qui en a besoin (“**En créer un pour moi**”, activer le captcha ou choisir son salon, salon du HoneyPot, du jail, des signalements) refuse alors en nommant les permissions manquantes.

Sur l'écran du captcha, le sélecteur de salon et les boutons “**Créer**” et “**Activer**” sont grisés tant que RaidProtect n'a pas **Expulser des membres** et **Gérer les rôles**.

</details>

### Hiérarchie des rôles {#hierarchy}

Discord ne laisse un bot gérer que les rôles placés sous son plus haut rôle. Si un rôle est au-dessus de RaidProtect, le bot ne peut ni le donner, ni le retirer, ni sanctionner un membre qui le porte. L'écran “**Hiérarchie**” vous montre les rôles concernés :

<SettingsPath to={['Général', 'Hiérarchie']} />

Cliquez sur “**Vérifier**”.

<Settings start="hierarchy" />

L'écran donne la place du plus haut rôle de RaidProtect, puis :

- **Réglages qui ne peuvent pas fonctionner** : les rôles au-dessus de RaidProtect qu'il doit pourtant donner ou retirer, comme le rôle de jail ou un rôle automatique, avec le réglage qui s'en sert.
- **Rôles au-dessus de RaidProtect** : chacun avec son nombre de membres. RaidProtect ne peut pas sanctionner ces membres.
- **Rôles gérés par une intégration** : ceux d'un bot, des boosts ou d'un abonnement. Personne ne les donne à la main ; au-dessus de RaidProtect, ils l'empêchent seulement de sanctionner les membres qui les portent.

**Pour corriger**, ouvrez Paramètres du serveur > Rôles et faites glisser le rôle de RaidProtect au-dessus des rôles qu'il doit gérer. Cliquez ensuite sur “**Revérifier**”. “**Comment remonter RaidProtect**” rappelle ces étapes.

:::info
Vous ne pouvez déplacer un rôle qu'en dessous de votre propre plus haut rôle, sauf si vous êtes propriétaire du serveur.
:::

### Fuseau horaire {#timezone}

<SettingsPath to={['Général', 'Fuseau horaire']} />

Il sert à tout ce que RaidProtect publie à heure fixe, comme les [récapitulatifs de transparence](./features/transparency.md#recaps). Cliquez sur “**Modifier**”, puis choisissez votre décalage UTC, ou saisissez un identifiant de fuseau comme `Europe/Paris` pour que l'heure d'été soit gérée automatiquement. Sans réglage, le serveur est en UTC.

### Réinitialiser un paramètre {#reset}

Ouvrez le réglage dans `/settings`, puis cliquez sur “**Réinitialiser**”. Il est réinitialisé tout de suite, sans confirmation. Seules les actions destructrices, comme la suppression du captcha, vous demandent de confirmer.

### Personnaliser le bot <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

Le bouton “**Personnaliser**”, en bas du tableau de bord, change l'apparence de RaidProtect sur votre serveur : pseudo, avatar, bannière, police, effet et couleurs du pseudo.

Les images acceptées sont en PNG, JPEG, GIF ou WebP, jusqu'à 10 Mo. Si le Premium prend fin, l'avatar, la bannière et le style du pseudo reviennent à ceux de RaidProtect ; le pseudo est conservé.

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />Quelle config pour votre serveur ? {#quelle-config}

L'assistant `/setup` couvre déjà l'essentiel. Pour aller plus loin, ou pour préparer votre installation avec une IA, partez de ce qui vous inquiète :

| Votre problème | Ce qu'il faut régler |
|---|---|
| Des [raids](/learn/discord-raid) : des vagues de comptes qui débarquent d'un coup | L'[Auto RaidMode](./features/raid-mode.md) bloque ou filtre les arrivées le temps de l'attaque. Le [DISCON](./features/discon.md) vous permet de durcir tout le serveur en un clic. |
| Du [spam](/learn/spam-discord), de la pub, des liens d'arnaque | L'[anti-spam](./features/anti-spam.mdx) sanctionne automatiquement. Le [HoneyPot](./features/honeypot.md) piège les comptes de spam. |
| Des [bots](/learn/self-bot) qui rejoignent en masse | Le [captcha](./features/captcha.md) fait prouver à chaque arrivant qu'il est humain. L'[âge minimum du compte](./features/onboarding.md#minage) écarte les comptes créés la veille. |
| Des arnaques en image ([faux giveaways, phishing](/learn/discord-scams)) | Le [filtre d'images](./features/scam-images.md) les détecte et les supprime. |
| Un risque de [nuke](/learn/discord-nuke) ou des comptes du staff piratés | Appliquez le [moindre privilège](/learn/least-privilege) et utilisez l'[Authentification Manager](./features/authentication-manager.mdx). |
| Une communauté qui peut vous aider à modérer | Activez les [signalements](./features/reports.md). |

Ajustez ensuite les [sanctions](./features/sanctions.mdx) (expulsion, timeout, bannissement, jail) à votre serveur.

Un problème de configuration ? Consultez les [dysfonctionnements](./guides/malfunctions.md) ou rejoignez notre [serveur de support](https://raidprotect.bot/discord).

## Questions fréquentes {#faq}

### Comment ajouter RaidProtect à un serveur Discord ?

[Invitez RaidProtect](https://raidprotect.bot/invite) depuis notre site officiel, accordez-lui la permission Administrateur, puis lancez `/setup`. Des copies du bot circulent sous le même nom : ne passez pas par un autre lien.

### Qui peut utiliser /setup et /settings ?

Les deux commandes sont réservées aux administrateurs du serveur.

### Pourquoi RaidProtect a-t-il besoin de la permission Administrateur ?

Elle lui permet de modérer automatiquement tous vos salons. Placez aussi son rôle au niveau de celui des administrateurs : Discord ne le laisse pas sanctionner un membre dont le rôle est au-dessus du sien.

### Comment désactiver une fonctionnalité de RaidProtect ?

Ouvrez `/settings`, allez dans l'onglet de la fonctionnalité et désactivez-la. Relancer `/setup` et décocher la protection ne suffit pas.
