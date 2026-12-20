---
title: Sauvegardes
description: "Les sauvegardes de RaidProtect figent la structure de votre serveur Discord (salons, rôles, permissions, réglages, emojis) et la restaurent en quelques clics après un raid ou une erreur."
---

Une **sauvegarde** fige la structure de votre serveur à un moment donné : catégories, salons, rôles, permissions des salons, réglages du serveur, emojis, stickers et sons. Après un raid, un compte de staff piraté ou une fausse manipulation, vous la restaurez depuis Discord : RaidProtect recrée ce qui manque, ou remet tout le serveur comme il était.

## ⚙️ Ouvrir les sauvegardes {#open}

1. Faites la commande `/backup`, ou la [commande `/settings`](../setup.md#settings) puis l'onglet “**Utilitaires**”.
2. Dans `/settings`, cliquez sur “**Configurer**” à côté de “**Sauvegardes**”.

Le menu liste les sauvegardes du serveur, avec pour chacune son nom, sa date, son nombre de salons et de rôles, son identifiant (comme `b_4J3`) et la personne qui l'a créée. Une icône suit le nom d'une sauvegarde quand le serveur a changé depuis. Le menu donne aussi [qui peut restaurer](#access) et l'[historique des restaurations](#history).

Créer et renommer une sauvegarde demande la permission “**Administrateur**”. La supprimer est réservé à ceux qui peuvent la [restaurer](#access).

## 💾 Créer une sauvegarde {#create}

1. Dans `/backup`, cliquez sur “**Créer**”.
2. Donnez-lui un nom, ou laissez le champ vide pour l'appeler « Sauvegarde » : sa date s'affiche toujours à côté.

Une sauvegarde est gardée jusqu'à ce que vous la supprimiez.

**Limites :** 1 sauvegarde sans Premium, 5 avec le [Premium](/premium). Une fois la limite atteinte, supprimez une sauvegarde pour en créer une autre.

| Gardé dans une sauvegarde | Pas gardé |
| --- | --- |
| Catégories et salons, avec leurs permissions (overrides) | Les messages |
| Rôles, avec leurs permissions et leur ordre | Les membres et leurs rôles |
| Réglages du serveur (nom, notifications, salons système…) | La propriété du serveur |
| Emojis, stickers et sons | Les fichiers que Discord ne garde plus |

RaidProtect ne copie pas les images : un emoji, un sticker, un son ou l'icône du serveur revient tant que Discord garde son fichier d'origine. Sinon, le résultat de la restauration le dit.

## 🔎 Le détail d'une sauvegarde {#card}

Cliquez sur “**Ouvrir**” à côté d'une sauvegarde pour voir sa date, la personne qui l'a créée et son contenu (catégories, salons, rôles).

La partie “**Depuis cette sauvegarde**” compte ce qui a changé sur le serveur depuis : salons et rôles créés, supprimés ou modifiés, réglages du serveur modifiés, ordre des salons ou des rôles changé, emojis, stickers et sons modifiés.

Trois boutons :

- “**Restaurer**” ouvre l'[aperçu de la restauration](#restore), en mode “**Recréer et rétablir**”. Un membre qui ne peut pas restaurer voit pourquoi au-dessus de la sauvegarde, et le bouton est grisé.
- “**Renommer**” change son nom.
- “**Supprimer**” la retire, après confirmation. Une sauvegarde supprimée ne se retrouve pas. Seuls ceux qui peuvent restaurer ont ce bouton.

## ♻️ Restaurer une sauvegarde {#restore}

Une restauration commence toujours par un **aperçu** : RaidProtect compare le serveur à la sauvegarde et liste ce qu'il va faire, sans rien modifier.

### Trois modes {#modes}

Choisissez le mode dans le menu “**Mode**” de l'aperçu :

| Mode | Ce que fait RaidProtect |
| --- | --- |
| **Recréer ce qui manque** | Recrée les catégories, salons, rôles, emojis, stickers et sons supprimés. Rien n'est supprimé ni renommé : ce qui a été créé depuis la sauvegarde est gardé. |
| **Recréer et rétablir** | Recrée ce qui manque et remet ce qui existe comme dans la sauvegarde : noms, permissions, ordre des salons et des rôles, réglages du serveur. Rien n'est supprimé. |
| **Remplacer le serveur** | Aligne le serveur sur la sauvegarde : recrée ce qui manque, remet comme avant ce qui a été modifié, supprime ce qui a été créé depuis et rétablit l'ordre des salons et des rôles. L'icône, la bannière et les images du serveur reviennent aussi. |

Pour remplacer le serveur, recopiez son nom, puis cliquez sur “**Confirmer**”, ou sur “**Garder le serveur tel quel**” pour renoncer.

:::danger
Un remplacement ne se défait pas. Un salon supprimé perd ses messages, et un rôle supprimé est retiré à ses membres.
:::

### Ne restaurer qu'une partie {#partial}

Dans l'aperçu, le menu “**Éléments**” limite la restauration aux rôles, salons et catégories que vous choisissez. Un salon emmène sa catégorie avec lui. Le reste du serveur n'est pas touché.

Les emojis, stickers, sons et images du serveur ne reviennent qu'avec une restauration complète.

### Ce que l'aperçu signale {#blocked}

Avant de lancer quoi que ce soit, l'aperçu dit ce qui ne pourra pas être fait :

- un rôle placé au-dessus du rôle de RaidProtect ne peut être ni recréé, ni modifié, ni supprimé. Montez le rôle de RaidProtect, puis cliquez sur “**Actualiser**” ;
- un rôle placé au-dessus de votre rôle le plus haut ne peut être ni recréé, ni modifié, ni supprimé par vous. Le propriétaire du serveur, ou un membre placé plus haut, peut le faire ;
- les rôles de RaidProtect gardent leurs permissions actuelles et ne sont jamais supprimés ;
- le rôle d'un bot, d'une intégration ou des boosts ne se recrée pas : seul Discord le crée ;
- un serveur communautaire garde toujours son salon des règles et celui des mises à jour ;
- RaidProtect ne donne pas une permission qu'il n'a pas lui-même, et ne retire pas une permission qu'il n'a pas ;
- si des salons règlent “**Gérer les permissions**” dans leurs overrides, RaidProtect a besoin de la permission “**Administrateur**” : Discord ne laisse faire cela qu'à un administrateur. Donnez-la au rôle de RaidProtect dans Paramètres du serveur > Rôles, puis relancez l'aperçu.

L'aperçu prévient aussi quand un rôle recréé ou modifié va recevoir des permissions dangereuses, et surtout quand c'est **tous les membres du serveur** (@everyone) qui les reçoivent. Ne continuez que si vous savez d'où viennent ces permissions.

Il dit aussi quand un salon recréé sera vide, et quels réglages de RaidProtect suivront ce qui est recréé.

### Les réglages de RaidProtect suivent {#rewire}

Quand un salon ou un rôle utilisé par RaidProtect est recréé, le réglage qui le visait passe sur la version recréée : rôle de jail ou rôle muet des [sanctions](./sanctions.mdx), salons des [logs](./logs.md), salon et rôle du [captcha](./captcha.md), rôles et salons ignorés par l'[anti-spam](./anti-spam.mdx) et l'[automod](./automod.md), et les autres. Le résultat dit combien de réglages ont suivi.

Si le salon du captcha avait disparu, le captcha s'est désactivé : réactivez-le dans `/settings`.

### Pendant la restauration {#progress}

RaidProtect fait environ un changement par seconde, étape par étape : rôles, catégories et salons, permissions des salons, ordre, réglages du serveur, puis emojis, stickers et sons. La restauration continue si vous fermez le message. Le résumé arrive dans le message (14 minutes au plus) et dans le salon des [logs de RaidProtect](./moderation.mdx#logs), avec le détail de ce qui a été fait : rôles et salons recréés, remis comme avant ou supprimés, ordre rétabli…

- “**Annuler la restauration**” l'arrête. Ce qui est déjà fait le reste.
- Une seule restauration à la fois par serveur.
- Les restaurations passent dans une file d'attente commune, où les serveurs Premium passent devant.
- Sans Premium, une restauration toutes les 10 minutes. Avec le [Premium](/premium), pas d'attente.

Si Discord refuse plusieurs changements de suite (une permission retirée à RaidProtect, par exemple), la restauration s'arrête. Le résultat liste les échecs et leur raison : corrigez ce qui bloque, puis relancez l'aperçu pour retrouver ce qui reste.

## 🔐 Qui peut restaurer {#access}

Une restauration recrée, modifie ou supprime des salons et des rôles. Par défaut, **seul le propriétaire du serveur** peut en lancer une.

Le propriétaire peut l'ouvrir aux administrateurs depuis “**Qui peut restaurer**”, dans `/backup` :

| Choix | Qui restaure |
| --- | --- |
| **Le propriétaire uniquement** | Personne d'autre que le propriétaire. C'est le réglage par défaut. |
| **Les administrateurs** | Le propriétaire et tous les administrateurs du serveur. |

:::warning
Un compte d'administrateur piraté pourrait remplacer le serveur par une sauvegarde. N'ouvrez la restauration qu'à des administrateurs de confiance.
:::

Ceux qui peuvent restaurer une sauvegarde sont aussi les seuls à pouvoir la supprimer.

## 📜 Historique des restaurations {#history}

Le bouton “**Historique**” de `/backup` montre les 10 dernières restaurations du serveur, de la plus récente à la plus ancienne : la sauvegarde et le mode utilisés, le nombre de changements faits et d'échecs, la personne qui l'a lancée et quand.

Chaque restauration a un identifiant (comme `r_8KQ2ZD`), repris dans la raison des changements du journal des actions de Discord.

Les [logs du serveur](./logs.md) notent chaque sauvegarde créée ou supprimée. Les restaurations vont dans le salon des [logs de RaidProtect](./moderation.mdx#logs).
