---
title: "RaidProtect sauvegarde votre serveur tout seul (X.Y.0)"
tags: [release]
authors: [zallom]
slug: backup-update
date: 2026-12-31
image: ./assets/rp-backup-update.webp
draft: true
---

{/* Brouillon à sortir avec la sauvegarde automatique et le retour en arrière : version, date et durées à vérifier avant publication. */}

import BotIcon from '@site/src/components/BotIcon';

La version X.Y.0, c'est **la Backup Update** : RaidProtect garde maintenant une **sauvegarde automatique** de votre serveur, sans rien faire, et sait **revenir en arrière** changement par changement.

![RaidProtect Backup Update (X.Y.0) blog post social card](./assets/rp-backup-update.webp)

<!--truncate-->

## <BotIcon name="Calendar" />La sauvegarde automatique {#automatic}

En plus de vos [sauvegardes manuelles](/docs/features/backup), `/backup` montre maintenant une **sauvegarde automatique**, toujours là :

- RaidProtect garde l'état du serveur d'il y a **2 jours**, et **30 jours** avec le Premium : catégories, salons, rôles, permissions, emojis, stickers et sons.
- Elle avance chaque jour toute seule, avec les changements qui sortent de l'historique.
- Elle ne compte pas dans votre limite de sauvegardes.

Elle se restaure comme les autres, avec un aperçu obligatoire et les mêmes modes : recréer ce qui manque, recréer et rétablir, ou remplacer le serveur.

---

## <BotIcon name="AuditLogs" />Revenir en arrière {#undo}

RaidProtect garde chaque changement du serveur et sait le défaire. “**Revenir en arrière**” liste les changements, du plus récent au plus ancien :

- **Un par un** : cochez ceux à défaire.
- **Par membre** : défaites d'un coup tout ce qu'un membre a changé. Pratique après un compte compromis ou un modérateur qui dérape.
- **Par type** (salons, rôles, emojis, webhooks…) ou **par période** (depuis 1 heure, 24 heures, 7 jours, ou les dates de votre choix).

Un aperçu montre ce qui sera remis comme avant. Le retour en arrière continue même si vous fermez le message, et son résumé arrive dans les logs de RaidProtect.

:::note
Discord ne rend ni une invitation supprimée, ni un fil supprimé, ni un bot retiré : l'aperçu les signale. Un salon supprimé revient sans ses messages.
:::

---

## <BotIcon name="Premium" />Avec le Premium {#premium}

- **30 jours** d'historique au lieu de 2, pour la sauvegarde automatique comme pour le retour en arrière.
- **5 sauvegardes manuelles** au lieu d'une.
- Une restauration en file d'attente passe devant celles des autres serveurs.

---

Retrouvez tout le détail sur la page [Sauvegardes](/docs/features/backup) de la documentation.
