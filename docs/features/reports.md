---
title: "Signalement Discord : laisser vos membres alerter"
heading: "Signalements : laisser vos membres vous alerter"
sidebar_label: Signalements
description: "Laissez vos membres signaler un message ou un profil sur votre serveur Discord. Vos modérateurs reçoivent une alerte et la traitent depuis un seul salon."
keywords: ["plainte", "dénoncer un membre", "signaler un message", "alerter les modérateurs"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

Vos modérateurs ne peuvent pas lire tous les salons de votre serveur Discord en permanence, mais vos membres voient passer les problèmes. Avec le **signalement** de RaidProtect, ils alertent votre équipe d'un message ou d'un membre suspect, par un clic droit, un bouton ou la commande `/report`. Chaque alerte arrive dans un salon où vos modérateurs peuvent la traiter et sanctionner.

<ReportsMockup />

<InBrief>

- <BotIcon name="Report" />**À quoi ça sert :** recevoir au même endroit tout ce que vos membres jugent suspect.
- <BotIcon name="ChannelText" />**Par défaut :** les alertes arrivent dans votre salon de logs général et mentionnent `@here`.
- <BotIcon name="Settings" />**Où le régler :** <SettingsPath to={['Modération', 'Signalements']} />

</InBrief>

## <BotIcon name="Report" />Comment signaler un message ou un membre ? {#working}

Une fois les signalements [activés](#config), vos membres disposent de 4 méthodes. Après un clic droit ou la commande, une fenêtre s'ouvre pour préciser la raison.

1. **Clic droit sur un message :** choisir “**Applications**”, puis “**Signaler ce message**”.
2. **Clic droit sur un profil :** choisir “**Applications**”, puis “**Signaler l'utilisateur**”.
3. **Bouton d'un panneau d'information :** si la fonctionnalité “Signalement” est activée sur un [panneau `/display public`](./display.mdx), un bouton “**Signaler un membre**” s'affiche directement sous le panneau.
4. **Commande `/report` :** elle s'utilise dans n'importe quel salon du serveur.

<Command name="/report (membre)" />

Remplacez `(membre)` par l'utilisateur souhaité.

### Ce que le membre peut signaler {#content}

Pour un membre, signalé par un clic droit sur son profil ou avec `/report`, la fenêtre demande aussi ce qui pose problème : photo de profil, nom d'utilisateur, bio, activité en vocal ou activité en messages privés.

Elle propose également “**Messages sur le serveur**”. Le fil du signalement reprend alors les derniers messages du salon, **messages supprimés compris** : ils sont marqués supprimés, et le membre signalé apparaît en gras. RaidProtect remonte aussi loin que les [messages en mémoire](./logs.md#cache) : 30 minutes, ou 24 heures sur un serveur <PremiumTag />.

:::info
Activer les signalements active aussi la [mise en cache des messages](./moderation.mdx#snipe) : c'est elle qui permet de joindre le contenu signalé à l'alerte.
:::

## <BotIcon name="Settings" />Configuration des signalements {#config}

1. Faites la [commande `/settings`](../setup.md#settings).
2. Ouvrez l'onglet “**Modération**”.
3. Cliquez sur “**Configurer**” à côté de “**Signalements**”.
4. Cliquez sur “**Activer**” à droite du titre de l'écran pour allumer le système de signalement.

Tous les réglages ci-dessous sont sur cet écran.

<Settings start="reports" />

### Configurer le salon {#config-channel}

<SettingsPath to={['Modération', 'Signalements', 'Réception des signalements']} />

Cliquez sur “**Modifier**”, puis sélectionnez le salon souhaité (_ex : #signalements ou #reports_). Vous pouvez aussi cocher “**Créer un salon pour moi**” pour que RaidProtect crée un salon privé `signalements`.

Si vous ne sélectionnez aucun salon, ou le salon de logs, les signalements suivent votre salon de logs général.

<SettingsModal name="reportChannel" />

:::warning
Le salon doit être réservé aux modérateurs et administrateurs afin d'assurer une gestion correcte des signalements.
:::

### Configurer le rôle de notification {#config-role}

<SettingsPath to={['Modération', 'Signalements', 'Rôle de notification']} />

Cliquez sur “**Modifier**”, puis sélectionnez le rôle à mentionner (_ex : @Modérateur ou @Notifs reports_), ou cochez une “**Autre mention**” : `@everyone`, `@here` ou “**Créer un rôle pour moi**” (RaidProtect crée le rôle `Nouveau signalement`).

Sans rôle configuré, c'est `@here` qui est mentionné.

<SettingsModal name="reportRole" />

### Regroupement des signalements {#group}

<SettingsPath to={['Modération', 'Signalements', 'Regroupement']} />

Quand plusieurs signalements visent le même membre, vous pouvez les recevoir ensemble ou séparément. Cliquez sur “**Activer**” ou “**Désactiver**” :

- **Activé** *(par défaut)* : ils sont regroupés dans une seule alerte. Les signalements suivants s'y ajoutent, par exemple “**3 messages & 1 profil signalé par 2 utilisateurs**”.
- **Désactivé** : chaque signalement crée sa propre alerte.

<a id="config-notify"></a>

### Notification du signaleur {#notify}

<SettingsPath to={['Modération', 'Signalements', 'Notification du signaleur']} />

Cliquez sur “**Modifier**” pour choisir ce que le membre à l'origine du signalement reçoit en MP une fois son signalement traité :

| Niveau | Effet |
|---|---|
| **Désactivé** | Les signaleurs ne reçoivent aucune notification. |
| **Traitement seul** *(par défaut)* | On indique au signaleur que son signalement a été traité. |
| **Avec l'issue** | On indique si le signalement a été accepté ou refusé. |
| **Avec le modérateur** | On indique aussi quel modérateur a traité le signalement. |

Le signaleur ne reçoit qu'un seul message par signalement, même s'il a été regroupé avec d'autres.

<SettingsModal name="reportNotify" />

<a id="config-trusted-role"></a>

### Rôle de confiance <span className="badge-premium">Premium</span> {#trusted-role}

<SettingsPath to={['Modération', 'Signalements', 'Rôle de confiance']} />

<PremiumCard only compact>

Le “**Rôle de confiance**” permet à vos membres les plus fiables d'agir immédiatement en cas d'urgence. Quand un membre qui a ce rôle fait un signalement, il peut cocher “**Action préventive**” : l'utilisateur signalé reçoit un **timeout préventif de 24 heures**, en attendant qu'un modérateur traite le signalement.

Cliquez sur “**Modifier**”, puis sélectionnez le rôle, ou cochez “**Créer un rôle pour moi**” (RaidProtect crée le rôle `Signaleur de confiance`). Laissez le champ vide pour désactiver le rôle de confiance.

Fonctionnement du timeout préventif :

- Il est **silencieux** : l'utilisateur signalé ne reçoit pas de MP tant qu'un modérateur n'a pas confirmé la sanction.
- Sa raison est “**Sanction préventive :**” suivie de la raison du signalement.
- Si le signalement porte sur un message, celui-ci est supprimé.
- L'alerte est marquée comme urgente : la mention est précédée de “**🛑 Signalement urgent**”.
- La sanction est liée au signalement : le modérateur qui le traite peut la confirmer ou l'annuler.

</PremiumCard>

### Réputation des signaleurs {#bad-reporters}

<SettingsPath to={['Modération', 'Signalements', 'Faux signaleurs']} />

Certains membres signalent à tort, encore et encore. Cliquez sur “**Modifier**” pour ouvrir la fenêtre “**Réputation des signaleurs**” et décider quoi faire quand trop de leurs signalements sont refusés :

| Réglage | Rôle | Valeurs | Par défaut |
|---|---|---|---|
| **Seuil** | Nombre de signalements refusés avant action | 3, 5, 6, 10 ou 15 | “**Désactivé**” |
| **Fenêtre** | Période de calcul | 7, 14, 30, 60 ou 90 jours | 30 jours |
| **Action** | Ce qui se passe une fois le seuil atteint | Voir ci-dessous | “**Notifier les modérateurs**” |
| **Sanction** | La sanction appliquée au faux signaleur | Avertissement, Timeout, Expulsion ou Bannissement | Avertissement |

Les actions possibles :

- “**Notifier les modérateurs**” : une alerte est envoyée avec le bouton “**Bloquer les signalements**” et un bouton de sanction (ex. : “**Avertir le signaleur**”).
- “**Bloquer automatiquement**” : le membre ne peut plus envoyer de signalements.
- “**Sanctionner automatiquement**” : la sanction configurée est appliquée.
- “**Bloquer et sanctionner**” : combine les deux actions précédentes.

<SettingsModal name="reportBad" />

Vous pouvez aussi bloquer vous-même un membre des signalements à tout moment avec la [commande `/block`](./utilities.mdx#block).

:::info
Si votre serveur a un [rôle Mute](./sanctions.mdx#mute), un timeout plus long que votre [seuil de mute](./sanctions.mdx#mute-threshold) passe par ce rôle.
:::

## <BotIcon name="Sanctions" />Gérer les signalements {#manage}

Chaque signalement arrive dans le salon configuré sous forme d'une alerte avec plusieurs actions :

- “**Prendre en charge**” indique aux autres modérateurs que vous vous occupez de ce signalement. Le bouton devient alors “**Pris en charge**”.
- “**Sanctionner ce membre…**” est un menu, disponible une fois le signalement pris en charge. Il applique directement une sanction à l'utilisateur signalé, sans quitter le salon de signalements.
- “**Résolu**” marque le signalement comme accepté, sans sanctionner l'utilisateur signalé. Utilisez-le si le signalement est valide mais que la situation est déjà réglée : rappel à l'ordre, message supprimé par son auteur…
- “**Refuser**” écarte un signalement qui n'est pas légitime. Les refus comptent pour la [réputation des signaleurs](#bad-reporters).

:::note
Assurez-vous que vos modérateurs savent utiliser ces actions, et encouragez vos membres actifs à signaler de manière responsable.
:::

## Questions fréquentes {#faq}

### Comment signaler un membre ou un message ?

Un membre peut faire un clic droit sur un message ou un profil, choisir “**Applications**” puis “**Signaler ce message**” ou “**Signaler l'utilisateur**”. Il peut aussi passer par le bouton d'un panneau d'information, ou par la commande `/report (membre)` dans n'importe quel salon : la raison se saisit ensuite dans une fenêtre.

### Comment ajouter un bouton de signalement sur un serveur Discord ?

Créez un [panneau d'information](./display.mdx) avec `/display public` et activez la fonctionnalité “Signalement”. Un bouton “**Signaler un membre**” s'affiche sous le panneau, dans le salon de votre choix.

### Où arrivent les signalements ?

Ils sont envoyés dans le salon de signalement que vous configurez, ou à défaut dans votre salon de logs général. Ce salon doit être réservé aux modérateurs et administrateurs pour assurer un traitement correct des signalements.

### Quel rôle est mentionné à chaque signalement ?

Le rôle de notification que vous configurez, ou `@everyone`. Sans réglage, RaidProtect mentionne `@here`.

### Le membre qui signale est-il prévenu de la suite ?

Oui, par défaut : il reçoit un message privé quand son signalement a été traité. Vous pouvez aussi lui indiquer l'issue et le nom du modérateur, ou ne rien envoyer, avec le réglage [Notification du signaleur](#notify).

### Peut-on voir les messages supprimés d'un membre signalé ?

Oui, si le signalement porte sur les “**Messages sur le serveur**” : le fil reprend les derniers messages du salon, y compris ceux qui ont été supprimés, dans la limite de 30 minutes (24 heures sur un serveur [Premium](/premium)).

### Comment limiter les faux signalements ?

Le réglage “**Faux signaleurs**” agit sur les membres dont les signalements sont régulièrement refusés. Vous définissez un seuil et une fenêtre de calcul, puis une action : notifier les modérateurs, bloquer les signalements, sanctionner, ou les deux. Vous pouvez aussi bloquer un membre manuellement avec la [commande `/block`](./utilities.mdx#block).

### Les signalements de RaidProtect sont-ils gratuits ?

Oui. Seuls le [rôle de confiance](#trusted-role) et la mémoire des messages portée à 24 heures sont réservés aux serveurs [Premium](/premium).
