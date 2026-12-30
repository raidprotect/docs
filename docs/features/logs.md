---
title: "Logs Discord : suivre tout ce qui se passe"
heading: "Logs : savoir qui a fait quoi sur votre serveur"
sidebar_label: Logs du serveur
description: "Sachez qui a supprimé un message, créé un salon ou changé un rôle sur votre serveur Discord : les logs de RaidProtect notent chaque action et son auteur."
keywords: ["historique des messages", "message supprimé", "message modifié", "journal", "qui a supprimé", "surveiller", "salon vocal"]
---

import LogsMockup from '@site/src/components/DiscordMessage/mockups/logs';

Un message a disparu, un salon a changé de nom, un membre a perdu son rôle : qui a fait ça ? Les **logs du serveur** de RaidProtect gardent une trace de ce qui se passe sur votre serveur Discord : qui a créé un salon, changé un rôle, supprimé un message ou déconnecté un membre d'un vocal. Chaque log commence par son auteur (« @modo a créé le salon #général. ») et montre l'avant et l'après d'une modification.

<LogsMockup count={2} />

<InBrief>

- <BotIcon name="Logs" />**À quoi ça sert :** savoir qui a fait quoi, et quand, sur votre serveur.
- <BotIcon name="ChannelText" />**Comment c'est rangé :** les logs sont classés en 5 familles, et vous choisissez un salon pour chacune.
- <BotIcon name="Settings" />**Où le régler :** <SettingsPath to={['Modération', 'Logs du serveur']} />

</InBrief>

## <BotIcon name="Settings" />Configurer les logs {#config}

1. Faites la [commande `/settings`](../setup.md#settings).
2. Ouvrez l'onglet “**Modération**”.
3. Cliquez sur “**Configurer**” à côté de “**Logs du serveur**”.
4. Choisissez un salon pour chaque famille. Le [format des logs](#format) se règle en haut du même écran.

Chaque famille regroupe plusieurs types de logs. Ouvrez une famille pour les régler un par un, avec deux listes :

- **Types envoyés** : décochez un type pour ne plus l'envoyer nulle part.
- **Types dans un autre salon** : donnez un salon à part à un type. Un type sans salon à part suit le salon de sa famille.

Vous pouvez utiliser **3 salons de logs différents**, ou **15** avec <PremiumTag />. Sans Premium, seuls les 3 premiers salons reçoivent les logs : les autres sont mis en pause et leurs réglages sont gardés.

Les logs de RaidProtect lui-même (salons “**Général**”, “**Moderation**” et “**Captcha**”) se règlent à part, dans <SettingsPath to={['Utilitaires', 'Logs RaidProtect']} />. Ils sont expliqués avec les [logs de modération](./moderation.mdx#logs).

## <BotIcon name="Filter" />Familles de logs {#families}

| Famille | Ce qui est enregistré |
| --- | --- |
| **Technique (serveur, salons et rôles)** | **Serveur :** ses modifications.<br />**Salons :** catégories, salons, salons vocaux et fils créés, modifiés ou supprimés, permissions comprises. Fils rejoints, quittés ou dont un membre est retiré. Nouvel ordre des salons, avec les salons déplacés (15 au plus).<br />**Rôles et webhooks :** leurs changements, et le nouvel ordre des rôles.<br />**Bots et intégrations :** bots ajoutés ou retirés avec leur rôle, intégrations.<br />**AutoMod de Discord :** ses règles, avec les mots et expressions ajoutés ou retirés.<br />**Événements programmés :** leurs changements, et les membres intéressés <PremiumTag />. |
| **Membres** | Arrivées (avec l'âge du compte) et départs (avec la date d'arrivée et les rôles), invitations créées ou supprimées, règlement accepté, rôles ajoutés ou retirés, pseudos, avatars, membres inactifs retirés et boosts. |
| **Messages** | Messages supprimés, avec qui les a supprimés, messages modifiés, suppressions en masse, messages épinglés ou désépinglés. |
| **Vocal** <PremiumTag /> | Arrivées, départs avec la durée de la session, changements de salon, micro, son, caméra et partage d'écran. Les actions du staff (rendre muet, mettre en sourdine, déplacer, déconnecter) sont à part, avec leur auteur. Conférences lancées, modifiées ou terminées, et membres qui prennent la parole ou lèvent la main. |
| **Emojis et réactions** | Emojis, stickers et sons du soundboard créés, modifiés ou supprimés. L'image de l'emoji s'affiche à côté du log quand il est créé ou modifié. Les réactions ajoutées ou retirées <PremiumTag /> sont décochées par défaut. |

### Ce que montre un log {#content}

Un message modifié montre l'avant et l'après. Pour un long message, seules les lignes changées sont affichées.

Les membres mentionnés dans un log s'affichent avec leur nom, même s'ils ne voient pas le salon des logs ou viennent de quitter le serveur. Ils ne sont jamais notifiés. Les invitations s'affichent en code, pas en lien cliquable.

Quand l'auteur d'une action a donné une **raison** (visible dans le journal d'audit de Discord), elle apparaît dans le log.

### Messages supprimés par RaidProtect {#raidprotect-deletions}

Les messages supprimés par RaidProtect lui-même (anti-spam, HoneyPot, anti-arnaque, `/clear`) restent dans les logs du module concerné, sans doublon. Quand RaidProtect supprime un message sans sanction, pendant le [délai avant sanction du HoneyPot](./honeypot.md#grace) par exemple, le log du message supprimé se termine par la cause : `Honeypot (délai de grâce avant la sanction)`.

## <BotIcon name="Custom" />Format des logs {#format}

Choisissez le format dans “**Format des logs**”, en haut de l'écran des logs du serveur.

| Format | Affichage |
| --- | --- |
| **Défaut** | L'heure, l'icône, les mentions avec leur nom, puis le détail. |
| **Encadré** | Un encart coloré par log, avec son titre et le détail. |
| **Compact** <PremiumTag /> | Une ligne par log : l'heure, l'icône et les mentions. |

<LogsMockup format="default" count={1} />

<LogsMockup format="compact" />

Un serveur qui perd le Premium repasse au format Défaut. Son choix est gardé pour son retour.

## <BotIcon name="Search" />Boutons des logs {#buttons}

Selon le type de log, des boutons s'affichent dessous :

| Bouton | Ce qu'il fait |
| --- | --- |
| “**Voir le salon**”, “**Voir le message**”, “**Voir l'événement**”, “**Voir l'emoji**” | Un lien vers l'élément concerné. |
| “**Rôle**” | Ouvre la fiche [`/roleinfo`](./utilities.mdx#roleinfo) du rôle. |
| “**Salon**” | Ouvre la fiche [`/channel info`](./utilities.mdx#channel-info) du salon ou du fil. |
| “**Emoji**” | Ouvre la fiche [`/emojis info`](./utilities.mdx#emojis-info) de l'emoji. |
| “**Infos membre**” | Ouvre la fiche de modération du membre ([`/modview`](./moderation.mdx)) dans une fenêtre. Il faut avoir accès à la commande `/modview`. |

La fenêtre “**Infos membre**” reprend les textes de la fiche. Pour recevoir la fiche entière dans le chat, avec ses boutons, cochez “**M'envoyer la fiche complète, avec ses actions**” en bas de la fenêtre.

## <BotIcon name="Time" />Messages en mémoire {#cache}

Pour retrouver le contenu d'un message supprimé, RaidProtect garde les messages récents en mémoire : **30 minutes** en version gratuite, **24 heures** avec le [Premium](/premium). Activez pour cela la [mise en cache des messages](./utilities.mdx#message-cache) dans l'onglet “**Utilitaires**”. Elle l'est déjà si l'[anti-spam](./anti-spam.mdx) ou les [signalements](./reports.md) sont actifs. Au-delà, le log indique que le contenu n'a pas été conservé. La même durée vaut pour [`/snipe`](./moderation.mdx#snipe), la partie snipe de `/modview` et la case “**Messages sur le serveur**” des [signalements](./reports.md).

Avec <PremiumTag />, les pièces jointes des messages supprimés sont aussi copiées dans le log : 10 Mo par fichier, 100 Mo par serveur. Les plus anciennes sont remplacées en premier.

## Questions fréquentes {#faq}

### Comment savoir qui a supprimé un message sur Discord ?

Dans les [logs du serveur](#config), choisissez un salon pour la famille “**Messages**”. Chaque message supprimé y est noté, avec la personne qui l'a supprimé. Son contenu est affiché si la [mise en cache des messages](#cache) est active et si le message date de moins de 30 minutes, ou de moins de 24 heures avec le [Premium](/premium).

### Comment activer les logs sur un serveur Discord ?

Faites `/settings`, ouvrez l'onglet “**Modération**”, puis cliquez sur “**Configurer**” à côté de “**Logs du serveur**”. Choisissez ensuite un salon pour chaque famille de logs.

### Pourquoi le contenu d'un message supprimé n'apparaît-il pas dans les logs ?

Soit la [mise en cache des messages](#cache) était désactivée, soit le message était trop ancien : RaidProtect les garde 30 minutes, ou 24 heures avec le [Premium](/premium). Le log indique alors que son contenu n'a pas été conservé.

### Comment savoir qui a déconnecté un membre d'un salon vocal ?

La famille “**Vocal**”, réservée au [Premium](/premium), note les actions du staff avec leur auteur : rendre muet, mettre en sourdine, déplacer ou déconnecter un membre.

### Les logs Discord de RaidProtect sont-ils gratuits ?

Oui, avec 3 salons de logs différents et 30 minutes de messages en mémoire. Le [Premium](/premium) passe à 15 salons et 24 heures, et ajoute les logs vocaux, les réactions, le format Compact et la copie des pièces jointes supprimées.
