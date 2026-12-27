---
title: "HoneyPot Discord : le salon-piège contre les spammeurs"
heading: "HoneyPot : un salon-piège contre les spammeurs"
sidebar_label: HoneyPot
description: "Créez un salon-piège sur votre serveur Discord : les comptes piratés et robots de spam qui y écrivent sont sanctionnés, et leurs messages supprimés."
keywords: ["salon piège", "piéger les bots", "leurre", "pot de miel"]
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Un [compte piraté](/learn/token-grabber) ou un robot de spam poste souvent le même message dans tous les salons d'un serveur Discord. Le **HoneyPot** de RaidProtect s'en sert pour l'attraper : c'est un salon-piège antispam où **[personne ne doit écrire](/learn/honeypot-warming)**. Vos vrais membres l'évitent, et ceux qui y postent quand même sont sanctionnés automatiquement.

<HoneypotMockup />

<InBrief>

- <BotIcon name="HoneyPotWhite" />**À quoi ça sert :** attraper les [comptes piratés](/learn/hacked-account) et les robots qui spamment des liens ou du texte.
- <BotIcon name="Sanctions" />**Par défaut :** une fois activé, il applique un softban immédiat.
- <BotIcon name="Settings" />**Où le régler :** <SettingsPath to={['Protection', 'HoneyPot']} />

</InBrief>

## <BotIcon name="HoneyPotWhite" />Comment fonctionne le salon-piège ? {#working}

Quand vous activez le HoneyPot, RaidProtect crée un salon textuel **tout en haut de votre serveur**, avec un nom clair tiré au hasard. Ce salon a trois caractéristiques :

- **Tout le monde peut y écrire**, y compris les membres qui n'ont pas encore validé le captcha et ceux qui ont le [rôle Jail](./sanctions.mdx#jail). C'est fait exprès : un compte piraté ou un robot ne doit pas pouvoir éviter le piège.
- **Un message d'avertissement** (« N'ENVOYEZ PAS DE MESSAGE ICI ») est posté à la création du salon, avec un bouton “**Translate**” pour que chacun puisse le lire dans sa langue.
- **Un compteur de comptes signalés** apparaît sous forme de bouton à côté de “**Translate**” dès le premier compte attrapé.

Dès qu'un membre poste dans ce salon :

1. RaidProtect applique la **sanction que vous avez choisie** (bannissement, softban, kick, timeout ou jail), sans lui envoyer de message privé.
2. Les **messages envoyés par ce membre dans les 10 dernières minutes** sont supprimés sur tout le serveur, pour stopper le spam s'il s'est déjà répandu dans d'autres salons.
3. L'action est ajoutée aux logs de modération automatique (motif : *Spam via compte utilisateur compromis*).

Si vous avez choisi un [délai avant sanction](#grace), le membre a d'abord une chance de dire que c'était une erreur.

## <BotIcon name="Settings" />Mettre en place le HoneyPot {#config}

1. Faites la [commande `/settings`](../setup.md#settings).
2. Ouvrez l'onglet “**Protection**”.
3. Cliquez sur “**Configurer**” à côté de “**HoneyPot**”.
4. Cliquez sur “**Activer**” en haut à droite : RaidProtect crée le salon, règle les permissions et poste le message d'avertissement.

<Settings start="honeypot" />

Une fois le salon créé, vous pouvez :

- **Régénérer le salon** (bouton à côté de “**Salon HoneyPot**”) : supprime l'ancien salon et en crée un nouveau, avec un nouveau nom. Utile si vous pensez qu'un membre a partagé le nom du salon-piège pour aider d'autres comptes à l'éviter.
- **Désactiver** (interrupteur en haut à droite) : supprime le salon et arrête la fonctionnalité.

:::warning Permissions requises
RaidProtect a besoin des permissions `Gérer les salons` et `Bannir des membres`. Sans elles, un encart d'erreur s'affiche et les boutons restent grisés.
:::

### Ouvrir l'écran avec /honeypot {#command}

La commande `/honeypot` ouvre directement cet écran, sans passer par `/settings`.

<Command name="/honeypot" />

### Choisir la sanction {#sanction}

<SettingsPath to={['Protection', 'HoneyPot', 'Sanction appliquée']} />

Par défaut, le HoneyPot applique un **Softban**. C'est un bon compromis : il nettoie les messages et expulse le compte piraté, mais son propriétaire légitime peut revenir une fois le compte sécurisé. D'autres [sanctions](/learn/discord-sanctions) sont disponibles :

| Sanction | Effet | Durées proposées | Disponibilité |
|---|---|---|---|
| **Bannissement** | Exclut le membre du serveur et supprime ses messages récents. Temporaire (1 jour par défaut). | Permanent, 1 jour, 7 jours, 30 jours | Gratuit |
| **Softban** | Bannit puis débannit : supprime les messages, mais le membre peut revenir | Aucune | Gratuit |
| **Expulsion (Kick)** | Exclut le membre, qui peut revenir librement | Aucune | <PremiumTag /> |
| **Timeout** | Empêche le membre de parler pendant un temps choisi (28 jours au plus sans rôle Mute) | 5 minutes, 1 heure, 1 jour, 28 jours | <PremiumTag /> |
| **Jail** | Donne le [rôle Jail](./sanctions.mdx#jail) configuré sur votre serveur | Permanent, 1 heure, 1 jour, 7 jours | <PremiumTag /> |

Pour les sanctions à durée, choisissez-la dans le sélecteur “**Durée**” (1 jour par défaut), ou “**Valeur personnalisée**” pour saisir la vôtre (par exemple `5m`, `1h`, `2d` ; minimum 1 minute). Le sélecteur est grisé pour le Softban et l'Expulsion.

Un Bannissement ou un Jail **permanent** ne se lève pas de lui-même. Si vous changez de sanction, la durée choisie est conservée quand elle reste possible (un permanent ne passe pas à un Timeout).

Seuls le **Bannissement** et le **Softban** permettent à Discord de supprimer nativement les messages du compte piraté **partout sur le serveur** d'un seul coup.

<PremiumCard only>

Pour les autres sanctions (Kick, Timeout, Jail), RaidProtect supprime lui-même les messages.

</PremiumCard>

:::info Quand la sanction change
- Un **Jail** sans rôle configuré devient un **Timeout**. Le sélecteur l'indique sous la sanction.
- Si votre serveur a un [rôle Mute](./sanctions.mdx#mute), un timeout plus long que votre [seuil de mute](./sanctions.mdx#mute-threshold) passe par ce rôle.
- Si votre serveur perd le Premium, une sanction Premium repasse automatiquement en **Softban** au prochain déclenchement.
:::

### Délai avant sanction {#grace}

<SettingsPath to={['Protection', 'HoneyPot', 'Délai avant sanction']} />

Un membre de bonne foi peut écrire dans le HoneyPot par erreur. Le **délai avant sanction** lui laisse le temps de le signaler avant d'être sanctionné. Choisissez “**Sanction immédiate**” (par défaut) ou “**Demander d'abord, sanction après**” 30 secondes, 1 minute, 2 minutes ou 5 minutes.

Avec un délai :

- le message est **retiré** et le membre est **mentionné** dans le salon-piège, avec le bouton “**C'était une erreur**” ;
- seul ce membre peut cliquer sur le bouton. S'il clique à temps, aucune sanction n'est appliquée ;
- sans clic avant la fin du délai, la sanction tombe.

:::info
Un robot de spam poste généralement le même texte partout. Un compte qui poste le **même message** ailleurs est sanctionné **tout de suite**, sans attendre.
:::

### Membres ignorés {#ignore}

<SettingsPath to={['Protection', 'HoneyPot', 'Membres ignorés']} />

Choisissez **qui n'est pas sanctionné** en cas de message dans le HoneyPot :

- “**Personne (sauf membres non modérables)**” *(par défaut)* : tout le monde est sanctionné, même le staff. Seuls les membres que le bot ne peut pas modérer (rôle plus haut que celui de RaidProtect) sont automatiquement épargnés.
- “**Staff (Admin / Gérer le serveur / Gérer les salons)**” : les membres avec la permission `Administrateur`, `Gérer le serveur` ou `Gérer les salons` ne sont pas sanctionnés.
- “**Membres ignorés par l'Antispam**” : RaidProtect réutilise les rôles et membres ignorés de l'[Anti-spam](./anti-spam.mdx#ignore). Si cette liste est vide, ce sont les membres avec la permission `Administrateur`, `Gérer le serveur` ou `Gérer les messages` qui sont ignorés.

Dans tous les cas, RaidProtect **ne sanctionne jamais lui-même ni les autres bots** : les bots ne déclenchent pas le HoneyPot.

## <BotIcon name="ScamLens" />HoneyPot et ScamLens : qui fait quoi ? {#scamlens-combo}

**[ScamLens](./scam-images.md)** est l'anti-arnaque de RaidProtect. Il est actif par défaut sur votre serveur, sans aucune configuration : il analyse les images, supprime celles qui sont des arnaques connues (crypto, faux giveaways, fausses promos de casinos) et sanctionne le compte compromis, avec une très grande fiabilité.

Pour les arnaques par image, ScamLens suffit donc largement. Le HoneyPot le complète si vous voulez une sécurité maximale et bloquer les **autres types de spam**. Quand les deux sont actifs :

- **ScamLens passe en premier.** Si l'image postée dans le HoneyPot est déjà connue, c'est ScamLens qui supprime le message et sanctionne le compte compromis ; la sanction du HoneyPot ne s'applique pas en plus. Si ScamLens supprime le message sans sanctionner, le HoneyPot sanctionne aussitôt, sans [délai](#grace).
- **Le HoneyPot prend le relais** sur tout le reste : nouvelles images pas encore connues, spam de liens, mentions massives, raids texte, robots.
- **Chaque nouvelle image attrapée par un HoneyPot vient enrichir ScamLens**, qui pourra ensuite la bloquer sur tous les serveurs protégés.
- **ScamLens suit votre HoneyPot** : tant que vous ne lui donnez pas de réglage propre, il applique la [sanction et la durée](./scam-images.md#config) de votre HoneyPot.

## Questions fréquentes {#faq}

### Comment bloquer les bots de spam sur Discord ?

Activez le HoneyPot dans `/settings`, onglet Protection : un robot qui poste dans tous les salons écrit aussi dans le salon-piège, et il est sanctionné automatiquement. L'[anti-spam](./anti-spam.mdx) s'occupe des membres qui envoient trop de messages dans les autres salons, et [ScamLens](./scam-images.md) des images d'arnaque.

### Comment créer un salon HoneyPot sur Discord ?

Vous n'avez pas à créer le salon vous-même. Faites la commande `/honeypot`, puis cliquez sur “**Activer**” : RaidProtect crée le salon-piège en haut du serveur, règle ses permissions et y poste le message d'avertissement.

### Le HoneyPot est-il gratuit ?

Oui. Le salon-piège est gratuit, avec le Softban ou le Bannissement comme sanction. L'Expulsion, le Timeout et le Jail sont réservés aux serveurs [Premium](/premium).

### Le HoneyPot est-il utile si j'ai déjà ScamLens ?

Pour les arnaques par image, ScamLens suffit largement : il est actif par défaut et les détecte, supprime et sanctionne tout seul. Le HoneyPot est surtout utile pour bloquer les autres types de spam, comme le spam de liens, les raids texte et les robots.

### Quelle sanction le HoneyPot applique-t-il ?

Par défaut, un Softban. Vous pouvez choisir une autre sanction : Bannissement et Softban sont gratuits, tandis que Kick, Timeout et Jail sont réservés aux serveurs Premium. Le Bannissement du HoneyPot dure 1 jour par défaut, une durée que vous pouvez modifier.

### Un membre a écrit dans le HoneyPot par erreur, que faire ?

Activez le délai avant sanction : le message est retiré, le membre est mentionné et dispose de 30 secondes à 5 minutes pour cliquer sur “**C'était une erreur**”. S'il clique à temps, il n'est pas sanctionné. Un compte qui a posté le même message ailleurs est en revanche sanctionné tout de suite.

### Les membres du staff sont-ils sanctionnés s'ils écrivent dans le HoneyPot ?

Cela dépend de l'option “**Membres ignorés**”. Par défaut, tout le monde est sanctionné, même le staff. RaidProtect ne se sanctionne jamais lui-même, et les bots ne déclenchent jamais le piège.

### Que deviennent les messages d'un compte attrapé par le HoneyPot ?

En plus de la sanction, les messages envoyés par ce membre dans les 10 dernières minutes sont supprimés sur tout le serveur, pour stopper le spam s'il s'est déjà répandu dans d'autres salons.
