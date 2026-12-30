---
title: "Invitations Discord : suivi, limite et nettoyage"
heading: "Invitations : les suivre, les créer et faire le tri"
sidebar_label: Invitations
description: "Voyez qui invite sur votre serveur Discord, créez des invitations sur mesure et restez sous la limite de 1 000 avec la commande /invites."
keywords: ["qui a invité", "liens d'invitation", "créateur d'une invitation", "compteur d'invitations"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Un serveur Discord ne peut pas avoir plus de **1 000 invitations** : une fois ce nombre atteint, plus personne ne peut en créer, ni vos membres ni vos partenaires. La commande `/invites` de RaidProtect vous montre où en est votre serveur, qui crée les invitations et lesquelles servent vraiment. Elle crée aussi des invitations avec des réglages que Discord ne propose pas dans son interface.

<InBrief>

- <BotIcon name="Invite" />**À quoi ça sert :** suivre les invitations du serveur, en créer sur mesure et supprimer celles qui ne servent plus.
- <BotIcon name="Settings" />**La commande :** `/invites`

</InBrief>

<Command name="/invites" />

Vous seul voyez la réponse, et personne n'y est mentionné. RaidProtect a lui aussi besoin de la permission **Gérer le serveur** pour lire les invitations.

## <BotIcon name="Activity" />Statistiques des invitations {#stats}

Le panneau “**Invitations du serveur**” affiche le nombre d'invitations du serveur sur 1 000. Quand le serveur approche de la limite, ou l'a atteinte, un encart le signale et rappelle de supprimer les invitations inutiles dans Paramètres du serveur > Invitations.

<Settings start="invites" />

En dessous, la section “**Statistiques**” détaille :

| Statistique | Ce qu'elle montre |
|---|---|
| “**Expiration**” | La part des invitations sans expiration, en jauge, le nombre d'invitations avec et sans expiration, et combien expirent d'ici 24 heures. |
| “**Utilisations**” | La part des invitations déjà utilisées, en jauge, le total des utilisations et le nombre d'invitations jamais utilisées. |
| “**Les plus utilisées**” | Les 3 invitations les plus utilisées, avec leur nombre d'utilisations et leur créateur. L'URL personnalisée y figure dès qu'elle a servi au moins une fois. |
| “**Principaux créateurs**” | Les 3 membres qui ont fait venir le plus de monde. Chaque ligne donne les deux chiffres : en gras celui du classement, entre parenthèses l'autre. Le bouton à côté du titre classe soit “**Par personnes invitées**” *(par défaut, la somme des utilisations de leurs invitations)*, soit “**Par invitations**” créées. |

### Graphique sur 15 jours {#chart}

Un graphique montre les invitations créées chaque jour sur les 15 derniers jours, avec le total, la période et le jour du pic. Il est lu dans le journal d'audit de Discord, donc les invitations supprimées depuis comptent aussi. Sans la permission **Voir les logs du serveur**, RaidProtect ne voit que les invitations encore actives, et le graphique l'indique.

:::tip
Beaucoup d'invitations sans expiration et jamais utilisées ? Ce sont elles qui remplissent la limite. Supprimez-les dans Paramètres du serveur > Invitations, et créez plutôt des invitations qui expirent. La [limite automatique](#auto-limit) <PremiumTag /> s'en charge pour vous.
:::

## <BotIcon name="Invite" />Créer une invitation {#create}

Le bouton “**Créer une invitation**”, à côté du titre du panneau, ouvre un éditeur. Réglez l'invitation avec ses menus, puis cliquez sur “**Créer**”. Le bouton est grisé quand le serveur a atteint 1 000 invitations.

Il vous faut la permission **Créer une invitation** dans le salon choisi, et RaidProtect en a besoin aussi.

| Réglage | Choix |
|---|---|
| “**Salon**” | Le salon où arrivent les invités : textuel, d'annonces, vocal, de conférence, forum ou média. |
| “**Expiration**” | 30 minutes, 1 heure, 6 heures, 12 heures, 1 jour, 7 jours *(par défaut)* ou Jamais, ou “**Personnalisé**” : une durée de 1 minute à 7 jours, par exemple `2h30m` ou `3d`. |
| “**Nombre d'utilisations max**” | Pas de limite *(par défaut)*, 1, 5, 10, 25, 50 ou 100 utilisations, ou “**Personnalisé**” : un nombre de 1 à 100. |
| “**Rôles donnés à l'arrivée**” | Les rôles que reçoit un membre qui rejoint par cette invitation. |
| “**Adhésion temporaire**” | Activée, un membre arrivé par cette invitation est expulsé quand il se déconnecte, sauf s'il a reçu un rôle entre-temps. |
| “**Liste des utilisateurs**” | Facultative : seuls ces utilisateurs pourront utiliser l'invitation. Elle se remplit en cliquant sur “**Créer**”. |

**Liste des utilisateurs :** dans la fenêtre qui s'ouvre à la création, collez des [identifiants](../guides/id.mdx) séparés par des virgules, ou joignez un fichier `.csv` ou `.txt` avec un identifiant par ligne, même pour des utilisateurs absents du serveur. Laissez vide pour que tout le monde puisse l'utiliser. Discord applique la liste en arrière-plan : elle peut mettre quelques instants à prendre effet.

Une fois l'invitation créée, RaidProtect récapitule ses réglages : salon, expiration, utilisations, rôles et liste d'utilisateurs.

:::warning Rôles refusés
Une invitation ne donne jamais un rôle qui porte une [permission sensible](/learn/discord-permissions) (administrateur, gestion, modération…), même si c'est le propriétaire qui la crée : l'[audit de sécurité](./audit.md) signalerait aussitôt une telle invitation. L'éditeur refuse le rôle et nomme les permissions en cause.
:::

## <BotIcon name="Filter" />Limite automatique <span className="badge-premium">Premium</span> {#auto-limit}

<PremiumCard only compact>

La limite automatique garde le serveur sous les 1 000 invitations de Discord. Le membre qui veut faire venir un ami dans son salon vocal, votre équipe ou vos partenaires peuvent toujours créer une invitation, sans que personne ait à faire le ménage.

Dans le panneau de `/invites`, choisissez la limite dans le sélecteur de la section “**Limite automatique**” : “**Désactivée**” *(par défaut)*, 999, 990 ou 950 invitations au plus.

Au-delà de la limite, chaque nouvelle invitation en supprime une ancienne, qu'elle ait été créée avec `/invites`, depuis Discord ou par un autre bot :

- **Les plus anciennes et les moins utilisées partent d'abord.** Une invitation vieille de 300 jours et jamais utilisée part bien avant une invitation du même âge utilisée 50 fois.
- **Ne sont jamais supprimées** : l'URL personnalisée, une invitation de moins d'un jour, l'invitation de RaidProtect pour votre serveur, et celle qui vient d'être créée.

Chaque suppression est consignée dans le journal d'audit de Discord. Si vous avez un salon de [logs](./logs.md) du serveur, RaidProtect y résume chaque passage : les invitations supprimées, et combien restent au-dessus de la limite faute d'invitations assez anciennes.

Le serveur dépasse déjà la limite choisie ? Le panneau l'indique : à la prochaine création, RaidProtect supprimera les plus anciennes et les moins utilisées pour y revenir. Sans la permission **Gérer le serveur**, il ne peut supprimer aucune invitation, et le panneau le signale.

</PremiumCard>

## <BotIcon name="AntispamWhite" />Anti-spam des invitations {#antispam}

Un membre crée beaucoup d'invitations en peu de temps ? L'anti-spam peut s'en charger. Le réglage s'ouvre depuis `/invites` ou depuis l'anti-spam de `/settings`.

<FeatureCard icon="AntispamWhite" to="/docs/features/anti-spam#invites">

Un membre qui crée trop d'invitations en peu de temps est sanctionné, et les invitations qu'il vient de créer à la suite sont supprimées.

</FeatureCard>

## <BotIcon name="Trash" />Prune des invitations <span className="badge-experiment">Expérimentation</span> {#prune}

Le prune est un grand nettoyage des invitations. Il est en test sur quelques serveurs. Le bouton “**Prune**”, sous le panneau, supprime en une fois les invitations qui remplissent **toutes** les conditions choisies :

| Condition | Ce qu'elle retient |
|---|---|
| “**Créateur de l'invitation**” | “**A quitté le serveur**”, “**Sans aucun rôle**”, ou “**Sans aucun rôle d'une liste**” : choisissez alors les rôles. Par défaut, “**Peu importe le créateur**”. |
| “**Salon de l'invitation**” | Seulement les invitations vers ce salon. |
| “**Jamais utilisée**” | Les invitations qui n'ont jamais servi. |
| “**Sans expiration**” | Les invitations qui n'expirent jamais. |
| “**Temporaire**” | Les invitations à adhésion temporaire. |
| “**Ancienneté et usages**” | Les invitations plus vieilles qu'un nombre de jours, ou utilisées plus d'un nombre de fois. |

“**Aperçu**” compte les invitations concernées et en montre quelques-unes, avec leur créateur, leurs utilisations et leur salon. Rien n'est supprimé avant le clic sur “**Supprimer N invitations**”. La suppression continue même si vous fermez le message : le résumé arrive dans le message et dans les logs du serveur. L'URL personnalisée n'est jamais supprimée.

| | Gratuit | <PremiumTag /> |
|---|---|---|
| Fréquence | Un prune par semaine | Un prune par jour |
| Invitations par prune | 100 au plus : les moins utilisées, puis les plus anciennes | Sans limite |

## Questions fréquentes {#faq}

### Combien d'invitations un serveur Discord peut-il avoir ?

1 000 au maximum. Faites `/invites` pour voir combien votre serveur en a déjà, et combien n'ont jamais servi.

### Comment savoir qui invite le plus de monde sur un serveur Discord ?

Faites `/invites` et regardez “**Principaux créateurs**” : la section montre les 3 membres qui ont fait venir le plus de monde. Vous pouvez aussi les classer par nombre d'invitations créées.

### Comment créer une invitation Discord qui donne un rôle ?

Dans `/invites`, cliquez sur “**Créer une invitation**”, choisissez les rôles dans “**Rôles donnés à l'arrivée**”, puis cliquez sur “**Créer**”. Les rôles qui portent une permission sensible sont refusés.

### Comment supprimer les invitations Discord inutiles ?

À la main, dans Paramètres du serveur > Invitations. Avec le [Premium](/premium), la [limite automatique](#auto-limit) supprime les plus anciennes et les moins utilisées quand le serveur dépasse le nombre choisi.

### Que se passe-t-il quand un serveur atteint 1 000 invitations ?

Discord refuse toute nouvelle invitation : ni vos membres, ni votre équipe, ni vos partenaires ne peuvent plus en créer tant que vous n'en avez pas supprimé. `/invites` vous prévient à l'approche de la limite. Supprimez les invitations inutiles dans Paramètres du serveur > Invitations, ou activez la [limite automatique](#auto-limit) pour ne plus jamais l'atteindre.

### Pourquoi le graphique ne montre-t-il pas les invitations supprimées ?

RaidProtect les lit dans le journal d'audit de Discord, ce qui demande la permission **Voir les logs du serveur**. Sans elle, seules les invitations encore actives sont comptées.

### Peut-on réserver une invitation à certaines personnes ?

Oui : à la création, remplissez la liste des utilisateurs avec leurs identifiants, ou joignez un fichier. Seuls ces utilisateurs pourront rejoindre avec cette invitation.

### Les invitations d'un membre banni restent-elles actives ?

Oui, tant que personne ne les supprime : elles continuent de faire venir du monde. RaidProtect peut [supprimer les invitations d'un membre sanctionné](./sanctions.mdx#delete-invites), sur demande ou, en Premium, après chaque sanction de votre choix.

### Comment vérifier une invitation d'un autre serveur ?

Utilisez [`/inviteinfo`](./utilities.mdx#inviteinfo) : la commande analyse une invitation avant que vous ne cliquiez dessus.
