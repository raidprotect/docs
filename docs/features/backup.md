---
title: "Sauvegarde de serveur Discord : créer et restaurer"
heading: "Sauvegardes : restaurer votre serveur après un problème"
sidebar_label: Sauvegardes
description: "Sauvegardez votre serveur Discord avec RaidProtect : restaurez salons, rôles et permissions après un raid, ou défaites les changements d'un membre."
keywords: ["backup", "restaurer", "récupérer un salon supprimé", "salons supprimés", "nuke", "serveur détruit", "modérateur pirate", "copie du serveur", "annuler"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import BackupMockup from '@site/src/components/DiscordMessage/mockups/backup';

Un raid, un [compte de staff piraté](/learn/hacked-account) ou une fausse manipulation ? Avec la sauvegarde de RaidProtect, vous remettez votre serveur Discord comme avant, sans tout refaire à la main.

<BackupMockup />

<InBrief>

- <BotIcon name="Backup" />**À quoi ça sert :** retrouver vos salons, vos rôles et leurs permissions après un raid ou une erreur.
- <BotIcon name="Time" />**Par défaut :** une sauvegarde automatique vous permet de remonter à 2 jours. Elle démarre à votre premier `/backup`.
- <BotIcon name="Settings" />**Où la trouver :** `/backup`, ou <SettingsPath to={['Utilitaires', 'Sauvegardes']} />

</InBrief>

| Votre situation | Ce qu'il faut faire |
| --- | --- |
| Un membre a [tout cassé](/learn/discord-nuke), ou un salon a été supprimé par erreur | [Revenir en arrière](#undo) : seuls les changements choisis sont défaits. |
| Tout le serveur est touché | [Restaurer une sauvegarde](#restore) : le serveur reprend l'état d'un jour précis. |
| Vous préparez un gros changement | [Créer une sauvegarde](#create) avant de commencer. |

## <BotIcon name="Info" />Comment ça marche ? {#working}

RaidProtect garde deux choses pour vous :

- **L'état du serveur** d'il y a 2 jours : c'est la [sauvegarde automatique](#automatic). Elle démarre à votre premier `/backup`.
- **Chaque changement fait depuis**, avec son auteur et sa date : c'est ce qui permet de [revenir en arrière](#undo). Rien à activer.

Vous pouvez y ajouter vos propres sauvegardes. RaidProtect ne restaure jamais rien de lui-même : un **aperçu** montre ce qui va changer, et rien ne bouge tant que vous n'avez pas confirmé.

<Command name="/backup" />

Tout se passe dans cette commande. Cliquez sur les boutons pour essayer :

<Settings start="backup" />

## <BotIcon name="Backup" />Créer une sauvegarde {#create}

1. Dans `/backup`, cliquez sur “**Créer**”.
2. Donnez-lui un nom, puis envoyez.

Elle est gardée jusqu'à ce que vous la supprimiez. Vous avez droit à **1 sauvegarde**, ou **5** avec <PremiumTag />.

| Sauvegardé | Pas sauvegardé |
| --- | --- |
| Catégories, salons et leurs permissions | Les messages |
| Rôles, leurs permissions et leur ordre | Les membres et leurs rôles |
| Réglages du serveur | |
| Emojis, stickers et sons | |

### Le détail d'une sauvegarde {#card}

Cliquez sur “**Ouvrir**” pour voir ce que contient une sauvegarde, et ce qui a changé sur le serveur depuis. Le menu “**…**” permet de la renommer ou de la supprimer.

## <BotIcon name="Time" />La sauvegarde automatique {#automatic}

Il y en a une par serveur. Elle avance chaque jour, pour que vous ayez toujours un état récent sous la main, même si vous n'avez jamais créé de sauvegarde.

**Ouvrez `/backup` une fois dès maintenant** : c'est ce qui la démarre.

| | Sans Premium | <PremiumTag /> |
| --- | --- | --- |
| Vous pouvez remonter à | 2 jours | 30 jours |

- Elle ne compte pas dans votre limite de sauvegardes.
- Si RaidProtect est expulsé pendant un raid, vous la retrouvez en le réinvitant. Il faut pour cela que `/backup` ait déjà été ouvert une fois.
- Ouverte pour la première fois après un raid, elle montre quand même le serveur d'avant les changements des 2 derniers jours (30 avec le Premium).

<details>
<summary>Pourquoi le menu affiche “En préparation” ?</summary>

RaidProtect lit votre serveur, juste après la première ouverture de `/backup`. Patientez quelques instants, puis rouvrez le menu.

</details>

## <BotIcon name="Rollback" />Revenir en arrière {#undo}

Le retour en arrière défait **seulement les changements que vous choisissez**. Le reste du serveur ne bouge pas.

1. Dans `/backup`, ouvrez la “**Sauvegarde automatique**”.
2. Filtrez si besoin par membre, par période ou par type, puis cliquez sur “**Voir les changements**”.
3. Cochez les changements à défaire. Avec un filtre, ils le sont déjà.
4. Cliquez sur “**Voir l'aperçu**” pour vérifier ce qui va changer.
5. Cliquez sur “**Revenir en arrière**”.

<Settings start="backupAuto" />

### Après un compte piraté {#undo-member}

1. **Retirez ses permissions au membre, ou bannissez-le.** Sinon, il peut recommencer pendant que RaidProtect répare.
2. Dans “**Filtrer par membre**”, choisissez son compte.
3. Dans “**Filtrer par période**”, indiquez quand tout a commencé.

Tout ce qu'il a changé depuis est déjà coché : il ne reste qu'à vérifier l'aperçu.

### Les filtres {#undo-filters}

Les trois filtres se combinent. Pour une période précise, cliquez sur “**Choisir des dates…**” et écrivez par exemple `14/12 18:00`, `hier 18h` ou `il y a 3 heures`.

Un retour en arrière défait **500 changements au plus**. Au-delà, lancez-en un deuxième, ou [restaurez une sauvegarde](#restore).

### Ce qui se défait {#undo-kinds}

| Se défait | Ne se défait pas |
| --- | --- |
| Salons, catégories et rôles créés, supprimés ou modifiés | Messages supprimés |
| Réglages du serveur | Membres expulsés ou bannis |
| Emojis, stickers, sons, webhooks et événements | Bots et intégrations retirés |
| Rôles donnés ou retirés à un membre, pseudos | Invitations, fils et règles AutoMod supprimés |
| Bots, invitations, fils et règles AutoMod ajoutés | |

:::warning
Un salon recréé revient **sans ses messages**. Un [webhook](/learn/discord-webhook) recréé change d'adresse : remplacez l'ancienne partout où vous l'utilisiez.
:::

<details>
<summary>Un changement coché n'est pas dans l'aperçu ?</summary>

L'aperçu dit combien de changements sont laissés de côté, et pourquoi :

- le serveur est déjà comme avant ;
- le salon ou le rôle modifié n'existe plus : cochez aussi sa suppression pour le retrouver ;
- le rôle est au-dessus de celui de RaidProtect : montez le rôle de RaidProtect, puis cliquez sur “**Actualiser**” ;
- il manque des informations pour le défaire.

</details>

<details>
<summary>La liste des changements est vide ?</summary>

RaidProtect lit les changements dans le journal des actions de Discord : il lui faut la permission “**Voir les logs du serveur**”. Vous n'avez pas besoin d'activer les [logs](./logs.md).

</details>

## <BotIcon name="Refresh" />Restaurer une sauvegarde {#restore}

1. Dans `/backup`, cliquez sur “**Ouvrir**” à côté d'une sauvegarde, puis sur “**Restaurer**”.
2. Choisissez un [mode](#modes).
3. Lisez l'aperçu, puis confirmez.

<Settings start="backupRestore" />

### Quel mode choisir ? {#modes}

| Mode | Recrée ce qui manque | Remet ce qui a changé | Supprime ce qui est nouveau |
| --- | :---: | :---: | :---: |
| **Recréer ce qui manque** | Oui | Non | Non |
| **Recréer et rétablir** | Oui | Oui | Non |
| **Remplacer le serveur** | Oui | Oui | Oui |

En cas de doute, gardez “**Recréer et rétablir**” : rien n'est supprimé.

:::danger
“**Remplacer le serveur**” ne se défait pas. Un salon supprimé perd ses messages, et un rôle supprimé est retiré à ses membres. RaidProtect vous demande donc de recopier le nom du serveur avant de commencer.
:::

### Ne restaurer qu'une partie {#partial}

Dans l'aperçu, le menu “**Éléments**” permet de ne choisir que certains rôles, salons ou catégories. Les emojis, stickers, sons et images du serveur ne reviennent qu'avec une restauration complète.

<details>
<summary>L'aperçu dit qu'un élément ne peut pas être restauré ?</summary>

| Ce qui bloque | Que faire |
| --- | --- |
| Le rôle est au-dessus de celui de RaidProtect | Montez le rôle de RaidProtect, puis cliquez sur “**Actualiser**”. |
| Le rôle est au-dessus du vôtre | Demandez au propriétaire, ou à un membre placé plus haut. |
| RaidProtect n'a pas la permission à redonner | Donnez-la au rôle de RaidProtect. |
| Un salon règle “**Gérer les permissions**” | Donnez la permission “**Administrateur**” à RaidProtect : Discord l'exige. |
| C'est le rôle d'un bot ou des boosts | Rien : seul Discord peut le recréer. |

RaidProtect ne supprime jamais ses propres rôles, ni le salon des règles et celui des mises à jour d'un serveur communautaire.

</details>

<details>
<summary>L'aperçu parle de permissions dangereuses ?</summary>

Un rôle va recevoir des permissions sensibles, parfois même **tous les membres du serveur** (`@everyone`). Ne continuez que si vous savez d'où elles viennent.

</details>

<details>
<summary>Un emoji ou une image n'est pas revenu ?</summary>

RaidProtect ne copie pas les images. Elles reviennent tant que Discord garde le fichier d'origine. Sinon, le résultat vous le dit.

</details>

## <BotIcon name="Activity" />Pendant l'opération {#progress}

RaidProtect fait les changements un par un. Vous pouvez fermer le message : tout continue, et le résumé arrive dans les [logs de RaidProtect](./moderation.mdx#logs). Vous pouvez aussi annuler, mais ce qui est déjà fait le reste.

<details>
<summary>Pourquoi ça ne démarre pas tout de suite ?</summary>

Une seule opération tourne à la fois par serveur, et une file d'attente est partagée entre tous les serveurs. Un serveur qui a déjà fait beaucoup de changements en une heure attend aussi un peu : l'écran donne l'heure de départ, et tout démarre sans vous. Les serveurs [Premium](/premium) passent devant et vont plus vite.

</details>

<details>
<summary>Il y a des échecs dans le résultat ?</summary>

Le résultat donne la raison de chaque échec. Corrigez ce qui bloque, puis relancez l'aperçu : il ne montre que ce qui reste à faire.

</details>

### Vos réglages RaidProtect suivent {#rewire}

Un salon de logs ou un rôle de jail supprimé, puis recréé ? RaidProtect utilise la nouvelle version, sans rien à régler. Seule exception : si le salon du [captcha](./captcha.md) avait disparu, réactivez le captcha dans `/settings`.

## <BotIcon name="Key" />Qui peut restaurer ? {#access}

Par défaut, **seul le propriétaire du serveur** peut restaurer, revenir en arrière ou supprimer une sauvegarde. Il peut l'autoriser à tous les administrateurs dans `/backup` > “**Qui peut restaurer**”.

Les administrateurs peuvent toujours créer une sauvegarde et voir la liste des changements.

:::warning
Un compte d'administrateur piraté pourrait remplacer tout le serveur. N'ouvrez la restauration que si vous avez confiance en chaque administrateur.
:::

## <BotIcon name="AuditLogs" />Historique {#history}

Le bouton “**Historique**” de `/backup` montre les 10 dernières restaurations et retours en arrière : qui, quand, et le résultat. Les [logs du serveur](./logs.md) notent aussi chaque sauvegarde créée ou supprimée.

## Questions fréquentes {#faq}

### Comment récupérer un salon Discord supprimé ?

Faites `/backup` et ouvrez la “**Sauvegarde automatique**”. Cliquez sur “**Voir les changements**”, cochez la suppression du salon, vérifiez l'aperçu, puis cliquez sur “**Revenir en arrière**”. Le salon est recréé avec ses permissions, mais sans ses messages. Vous pouvez remonter à 2 jours, 30 avec le [Premium](/premium). Par défaut, [seul le propriétaire du serveur](#access) peut le faire.

### Peut-on récupérer les messages d'un salon Discord supprimé ?

Non. Une sauvegarde contient les salons, les rôles, les permissions et les réglages du serveur, jamais les messages. Un salon recréé revient vide.

### Comment faire une sauvegarde de son serveur Discord ?

Faites `/backup`, cliquez sur “**Créer**”, donnez un nom à la sauvegarde, puis envoyez. Elle est gardée jusqu'à ce que vous la supprimiez. En plus, RaidProtect met à jour une sauvegarde automatique chaque jour, dès que vous avez ouvert `/backup` une fois.

### Que faire si un compte du staff a été piraté ?

Retirez d'abord ses permissions au membre, ou bannissez-le. Dans `/backup`, ouvrez ensuite la “**Sauvegarde automatique**” et filtrez les changements sur ce membre : vous pouvez [défaire tout ce qu'il a changé](#undo-member) sans toucher au reste du serveur.

### La sauvegarde de serveur est-elle gratuite ?

Oui. Vous avez droit à 1 sauvegarde créée par vous, en plus de la sauvegarde automatique qui remonte à 2 jours. Avec le [Premium](/premium), vous passez à 5 sauvegardes et à 30 jours, et vos opérations passent devant dans la file d'attente.
