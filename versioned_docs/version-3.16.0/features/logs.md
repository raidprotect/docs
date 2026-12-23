---
title: Logs du serveur
description: "Les logs de RaidProtect suivent tout ce qui se passe sur votre serveur Discord : salons, rôles, membres, messages, vocal, emojis et réactions, avec l'auteur de chaque action."
---

Les **logs du serveur** gardent une trace de ce qui se passe sur votre serveur : qui a créé un salon, changé un rôle, supprimé un message ou déconnecté un membre d'un vocal. Chaque log commence par son auteur (« @modo a créé le salon #général. ») et montre l'avant et l'après d'une modification.

## ⚙️ Configurer les logs {#config}

1. Faites la [commande `/settings`](../setup.md#settings).
2. Ouvrez l'onglet “**Modération**”.
3. Cliquez sur “**Configurer**” à côté de “**Logs du serveur**”.
4. Choisissez un salon pour chaque famille. Le [format des logs](#format) se règle en haut du même écran.

Ouvrez une famille pour régler ses types, avec deux listes :

- **Types envoyés** : décochez un type pour ne plus l'envoyer nulle part.
- **Types dans un autre salon** : donnez un salon à part à un type. Un type sans salon à part suit le salon de sa famille.

**Limites :** 3 salons de logs différents en version gratuite, 15 avec le [Premium](/premium). Sans Premium, seuls les 3 premiers salons reçoivent les logs : les autres sont mis en pause et leurs réglages sont gardés.

Les logs de RaidProtect lui-même (salons “**Général**”, “**Moderation**” et “**Captcha**”) se règlent à part, dans l'onglet “**Utilitaires**” > “**Logs RaidProtect**” : voir les [logs de modération](./moderation.mdx#logs).

## 📚 Familles de logs {#families}

| Famille | Ce qui est enregistré |
| --- | --- |
| **Technique (serveur, salons et rôles)** | Modifications du serveur. Catégories, salons, salons vocaux et fils créés, modifiés, supprimés, rejoints, quittés ou dont un membre est retiré, permissions comprises, et nouvel ordre des salons (avec les salons déplacés, 15 au plus). Rôles (et leur nouvel ordre) et webhooks. Bots ajoutés ou retirés avec leur rôle, intégrations, règles AutoMod de Discord (avec les mots et expressions ajoutés ou retirés) et événements programmés. Les membres intéressés par un événement sont réservés au [Premium](/premium). |
| **Membres** | Arrivées (avec l'âge du compte) et départs (avec la date d'arrivée et les rôles), invitations créées ou supprimées, règlement accepté, rôles ajoutés ou retirés, pseudos, avatars, membres inactifs retirés et boosts. |
| **Messages** | Messages supprimés, avec qui les a supprimés, messages modifiés, suppressions en masse, messages épinglés ou désépinglés. |
| **Vocal** <span className="badge-premium">Premium</span> | Arrivées, départs avec la durée de la session, changements de salon, micro, son, caméra et partage d'écran. Les actions du staff (rendre muet, mettre en sourdine, déplacer, déconnecter) sont à part, avec leur auteur. Conférences lancées, modifiées ou terminées, et membres qui prennent la parole ou lèvent la main. |
| **Emojis et réactions** | Emojis, stickers et sons du soundboard créés, modifiés ou supprimés. L'image de l'emoji s'affiche à côté du log quand il est créé ou modifié. Les réactions ajoutées ou retirées sont réservées au [Premium](/premium) et décochées par défaut. |

Un message modifié montre l'avant et l'après. Pour un long message, seules les lignes changées sont affichées.

Les membres mentionnés dans un log s'affichent avec leur nom, même s'ils ne voient pas le salon des logs ou viennent de quitter le serveur. Ils ne sont jamais notifiés. Les invitations s'affichent en code, pas en lien cliquable.

Quand l'auteur d'une action a donné une **raison** (visible dans le journal d'audit de Discord), elle apparaît dans le log. Les logs liées à un rôle ont un bouton “**Rôle**” qui ouvre sa fiche [`/roleinfo`](./utilities.mdx#roleinfo), celles liées à un salon ou à un fil un bouton “**Salon**” vers [`/channel info`](./utilities.mdx#channel-info), et celles liées à un emoji un bouton “**Emoji**” vers [`/emojis info`](./utilities.mdx#emojis-info).

Les messages supprimés par RaidProtect lui-même (anti-spam, HoneyPot, anti-arnaque, `/clear`) restent dans les logs du module concerné, sans doublon. Quand RaidProtect supprime un message sans sanction, pendant le [délai avant sanction du HoneyPot](./honeypot.md#grace) par exemple, le log du message supprimé se termine par la cause : `Honeypot (délai de grâce avant la sanction)`.

## 🎨 Format des logs {#format}

Choisissez le format dans “**Format des logs**”, en haut de l'écran des logs du serveur.

| Format | Affichage |
| --- | --- |
| **Défaut** | L'heure, l'icône, les mentions avec leur nom, puis le détail. |
| **Encadré** | Un encart coloré par log, avec son titre et le détail. |
| **Compact** <span className="badge-premium">Premium</span> | Une ligne par log : l'heure, l'icône et les mentions. |

Un serveur qui perd le Premium repasse au format Défaut. Son choix est gardé pour son retour.

## 🔘 Boutons des logs {#buttons}

Selon le type de log, des boutons sont joints : “**Voir le salon**”, “**Voir le message**”, “**Voir l'événement**”, “**Voir l'emoji**” (liens), et “**Infos membre**”. “**Infos membre**” ouvre la fiche de modération du membre ([`/modview`](./moderation.mdx)) dans une fenêtre qui reprend ses textes ; la case “**M'envoyer la fiche complète, avec ses actions**”, en bas de la fenêtre, renvoie la fiche entière dans le chat, avec ses boutons. Il faut avoir accès à la commande `/modview`.

## 💾 Messages en mémoire {#cache}

Pour retrouver le contenu d'un message supprimé, RaidProtect garde les messages récents en mémoire : **30 minutes** en version gratuite, **24 heures** avec le [Premium](/premium). Au-delà, le log indique que le contenu n'a pas été conservé. La même fenêtre vaut pour [`/snipe`](./moderation.mdx#snipe), la partie snipe de `/modview` et la case “**Messages sur le serveur**” des [signalements](./reports.md).

Avec le Premium, les pièces jointes des messages supprimés sont aussi copiées dans le log (10 Mo par fichier, 100 Mo par serveur, les plus anciennes sont remplacées en premier).
