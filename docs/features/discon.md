---
title: "DISCON : le niveau d'alerte de votre serveur Discord"
heading: "DISCON : le niveau d'alerte de votre serveur"
sidebar_label: DISCON
description: "Réglez le niveau de danger de votre serveur Discord en un clic : le DISCON a 5 niveaux qui durcissent les protections pendant un raid, puis les retirent."
keywords: ["niveau d'alerte", "urgence", "serveur attaqué", "mode panique", "danger"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Pendant un [raid](/learn/discord-raid), votre équipe n'a pas le temps d'ouvrir `/settings` pour changer la vérification Discord, activer le captcha et fermer les MP un par un. Le **DISCON** est le niveau de danger de votre serveur Discord, sur le modèle du DEFCON : un clic sur son panneau, et RaidProtect applique d'un coup toutes les protections du niveau choisi. Un second clic pour redescendre, et il défait ce qu'il avait activé.

<InBrief>

- <BotIcon name="Alert" />**À quoi ça sert :** durcir toutes les protections du serveur en un clic, puis revenir à la normale.
- <BotIcon name="Time" />**Par défaut :** le serveur est au niveau 5, « Tout va bien ».
- <BotIcon name="Settings" />**Où le régler :** <SettingsPath to={['Protection', 'DISCON']} />

</InBrief>

## <BotIcon name="Activity" />Comment ça marche ? {#working}

- **Cinq niveaux** : du niveau 5 (calme) au niveau 1 (catastrophe). Plus le niveau est bas, plus la protection est stricte.
- **Un panneau pour l'équipe** : un message dans un salon réservé au staff, avec un bouton par niveau. Un clic change le niveau.
- **Des effets calculés pour votre serveur** : ce que fait un niveau dépend de votre configuration (captcha configuré ou non, mode Communauté, action de l'Auto RaidMode). Le barème affiché dans la configuration et sur le panneau décrit exactement ce qui se passera chez vous.
- **Un retour à l'état d'avant** : en redescendant, nous ne coupons que ce que le DISCON a lui-même activé. Un captcha, une Fermeture des MP ou un mode raid que vous aviez activés à la main restent en place.
- **Un changement toujours manuel** : le niveau ne bouge jamais tout seul, c'est votre équipe qui décide.

## <BotIcon name="Alert" />Les cinq niveaux {#levels}

| Niveau | Nom | Ce que nous appliquons |
|---|---|---|
| 🔵 **DISCON 5** | Tout va bien | Vérification Discord moyenne, rien d'autre. C'est le niveau par défaut. |
| 🟢 **DISCON 4** | Vigilance | [Captcha](./captcha.md) activé s'il est configuré (salon et rôle). Sans captcha, vérification Discord élevée à la place. |
| 🟡 **DISCON 3** | Alerte | Vérification Discord maximale, captcha activé s'il est configuré, [Fermeture des MP](./dm-lock.mdx). Le captcha s'applique à **tous** les arrivants. |
| 🔴 **DISCON 2** | Critique | Tout le niveau 3, plus le **captcha gelé** : personne n'entre. Sans captcha, nous activons le [mode raid](./raid-mode.md) à la place. |
| ⚪ **DISCON 1** | Catastrophe | Tout le niveau 2, plus le **verrouillage** : `@everyone` ne peut plus écrire, réagir, parler en vocal ni utiliser de commandes. |

### Vérification Discord {#verification}

Chaque niveau fixe le niveau de vérification Discord de votre serveur : moyenne aux niveaux 5 et 4 (élevée au niveau 4 si le captcha n'est pas configuré), maximale du niveau 3 au niveau 1.

### Captcha à l'entrée et captcha gelé {#captcha}

- **Niveau 4** : nous activons le captcha s'il est configuré, même si vous l'aviez désactivé, sans toucher à son salon ni à son rôle. Il suit alors votre réglage de [déclenchement](./captcha.md#trigger) : en **Automatique**, il ne s'impose encore à personne en dehors d'un raid.
- **Niveau 3** : le captcha s'impose à tous les arrivants, quel que soit son déclenchement (voir [priorité sur les déclencheurs](#priority)).
- **Niveaux 2 et 1** : nous activons le captcha et le **gelons**. Les arrivants reçoivent le rôle de vérification et attendent : ils ne peuvent pas résoudre l'épreuve tant que le serveur reste au niveau 2 ou 1. Une fois l'alerte levée, ils passent le captcha normalement, sans avoir à rejoindre de nouveau. En redescendant, nous rendons au captcha l'état qu'il avait avant.

### Fermeture des MP {#dm-lock}

À partir du niveau 3, nous activons la [Fermeture des MP](./dm-lock.mdx) : c'est par les MP que passent les arnaques quand le serveur se ferme. Elle demande le [mode Communauté](../guides/community.md) et la permission “**Gérer le serveur**” pour RaidProtect. Sans ces prérequis, le niveau s'applique quand même et un avertissement vous indique que le blocage des MP n'a pas pu être activé.

### Verrouillage du niveau 1 {#lockdown}

Au niveau 1, nous retirons au rôle `@everyone` les permissions d'expression : envoyer des messages (y compris dans les fils), ajouter des réactions, créer des fils, envoyer des messages vocaux, joindre des fichiers, parler en vocal et utiliser les commandes d'application. Elles sont rétablies à l'identique en redescendant.

## <BotIcon name="Captcha" />Prérequis des niveaux 2 et 1 {#requirements}

Pour que les niveaux 2 et 1 retiennent vraiment les arrivants à l'entrée, l'une de ces deux conditions doit être remplie :

- **Un captcha configuré** (salon et rôle de vérification) : c'est la solution recommandée. Le captcha gelé retient tout le monde, puis laisse entrer les membres légitimes une fois le calme revenu. [Configurez le captcha](./captcha.md#config).
- **Sinon, l'action de l'Auto RaidMode sur “Expulser les arrivants”** <PremiumTag /> : sans captcha, nous activons le mode raid, et c'est son action qui décide du sort des arrivants. Avec l'action “**Bloquer les invitations**” (réglage par défaut), le mode raid ouvert par le DISCON n'expulse personne. Réglez-la dans la [configuration de l'Auto RaidMode](./raid-mode.md#config).

Le verrouillage du niveau 1 demande aussi que RaidProtect puisse modifier le rôle `@everyone` (permission “**Gérer les rôles**”). S'il n'y parvient pas, un avertissement vous le signale.

## <BotIcon name="Locking" />Ce que le niveau 1 ne verrouille pas {#lockdown-leaks}

Le verrouillage ne touche que le rôle `@everyone`. Un membre garde donc la parole si une autre source la lui donne :

- **Un rôle obtenu sans modérateur** qui porte lui-même ces permissions : rôles des questions du Processus d'accueil de Discord, [rôles automatiques](./onboarding.md#autorole) de RaidProtect.
- **Un accord de salon** posé pour l'un de ces rôles.
- **Un accord `@everyone` posé sur un salon** (par exemple “Envoyer des messages” autorisé dans `#général`).

La configuration DISCON vous liste ces accès dans un encart orange. Pour les neutraliser, retirez ces permissions aux rôles concernés et laissez-les à `@everyone` au niveau du serveur : la permission du serveur suffit, l'accord sur le salon devient inutile.

:::tip
Les rôles de votre équipe peuvent garder leurs propres accords de salon : c'est ce qui leur permet de continuer à modérer pendant le verrouillage.
:::

## <BotIcon name="Filter" />Priorité sur les déclencheurs automatiques {#priority}

Le [captcha](./captcha.md#trigger) a un réglage de déclenchement (Automatique, Intelligent, En permanence). À partir du **niveau 3**, le DISCON passe avant ce réglage : le captcha s'applique à **tous** les arrivants, sans évaluation au cas par cas. Le DISCON est une décision de votre équipe : elle l'emporte sur un déclencheur automatique.

Pour cela, le captcha doit être [configuré](./captcha.md#config), avec son salon et son rôle. S'il est seulement désactivé, nous l'activons pour la durée de l'alerte. S'il n'a jamais été configuré, le DISCON ne peut pas l'imposer : la vérification Discord est renforcée et, aux niveaux 2 et 1, le [mode raid](./raid-mode.md) prend le relais.

## <BotIcon name="Settings" />Configurer le DISCON {#config}

1. Faites la [commande `/settings`](../setup.md#settings).
2. Ouvrez l'onglet “**Protection**”.
3. Cliquez sur “**Configurer**” à côté de “**DISCON**”.
4. Choisissez le salon du panneau (textuel ou vocal) dans le sélecteur, ou cliquez sur “**Créer le salon du panneau**”.
5. En option ([Premium](/premium)), choisissez un salon vocal de statut, ou cliquez sur “**Créer le salon de statut**”.

Sous la configuration, vous retrouvez le niveau actuel, les cinq boutons de niveau et le **barème des niveaux**, qui décrit ce que chaque niveau fera sur votre serveur.

<Settings start="discon" />

### Salon du panneau {#panel-channel}

Les boutons du panneau ne demandent aucune permission : **c'est l'accès au salon qui fait office de contrôle**. Choisissez donc un salon réservé à votre équipe.

- Un salon visible par tout le serveur est refusé : n'importe quel membre pourrait y changer le niveau.
- Un salon vocal convient aussi : le panneau est alors posté dans son salon textuel intégré.
- “**Créer le salon du panneau**” crée un salon `#discon` invisible pour `@everyone`. Ouvrez-le ensuite aux rôles de votre équipe.

### Salon vocal de statut <span className="badge-premium">Premium</span> {#voice}

<PremiumCard only compact>

Un salon vocal dont le nom affiche le niveau en cours, visible d'un coup d'œil dans la liste des salons : `🔵 DISCON 5`, `🟢 DISCON 4`, `🟡 DISCON 3`, `🔴 DISCON 2`, `⚪ DISCON 1`. Personne ne peut s'y connecter. “**Créer le salon de statut**” le crée à côté du salon du panneau, avec les mêmes permissions.

Discord limite le renommage d'un salon à environ 2 fois toutes les 10 minutes. Si vous changez de niveau plus vite, le nom du salon vocal peut prendre du retard : fiez-vous alors au panneau.

</PremiumCard>

## <BotIcon name="Display" />Le panneau DISCON {#panel}

Le panneau est un message posté dans le salon choisi. Il affiche le niveau actuel, la légende des cinq niveaux avec leurs effets sur votre serveur, et cinq boutons de niveau. Sa couleur suit le niveau en cours.

Pour changer de niveau, cliquez sur le bouton correspondant. Si le niveau ne peut être appliqué qu'en partie (captcha non configuré, mode Communauté absent, permission manquante), un avertissement, visible par vous seul, vous l'indique.

Le panneau DISCON est aussi l'[emplacement réservé du `/display staff`](./display.mdx#staff) : vous pouvez y ajouter des blocs depuis `/display staff`, mais son salon se règle uniquement depuis la configuration DISCON.

## <BotIcon name="Logs" />Logs du DISCON {#logs}

Chaque changement de niveau est inscrit dans vos [logs serveur](./moderation.mdx#logs), avec le membre qui l'a fait :

- « Le **niveau de danger** est monté de 5 à 3 par @Modérateur. »
- « Le **niveau de danger** est redescendu de 3 à 5 par @Modérateur. »

## Questions fréquentes {#faq}

### Comment verrouiller tout un serveur Discord pendant un raid ?

Passez le DISCON au niveau 1 depuis son panneau ou depuis `/settings`. `@everyone` ne peut plus écrire, réagir, parler en vocal ni utiliser de commandes, et les permissions sont rétablies à l'identique en redescendant. Pour ne fermer que certains salons, utilisez [`/lock`](./channel-lock.md).

### Quel niveau DISCON choisir ?

Restez au niveau 5 quand tout va bien et passez au niveau 4 par vigilance. Au niveau 3, tous les arrivants passent le captcha et les MP sont fermés. Au niveau 2, plus personne n'entre, si le captcha est configuré. Le niveau 1 empêche en plus `@everyone` d'écrire.

### Le DISCON est-il gratuit ?

Oui, le panneau et les cinq niveaux sont gratuits. Le salon vocal de statut est réservé au [Premium](/premium), tout comme l'action “**Expulser les arrivants**” de l'Auto RaidMode, utile aux niveaux 2 et 1 si vous n'avez pas de captcha.

### Qui peut changer le niveau DISCON ?

Toute personne qui voit le salon du panneau. Les boutons ne vérifient aucune permission : c'est le salon, réservé à l'équipe, qui sert de filtre. Les administrateurs peuvent aussi changer de niveau depuis `/settings`.

### Le niveau DISCON change-t-il automatiquement pendant un raid ?

Non. Le DISCON est toujours piloté par votre équipe. L'[Auto RaidMode](./raid-mode.md) reste la protection automatique contre les vagues d'arrivées.

### Que se passe-t-il quand on redescend au niveau 5 ?

Nous remettons la vérification moyenne et défaisons ce que le DISCON avait activé : captcha, mode du captcha, Fermeture des MP, mode raid et verrouillage. Ce que vous aviez activé vous-même avant de monter reste en place.

### Le niveau 2 fonctionne-t-il sans captcha ?

Oui, mais il active alors le mode raid, qui n'expulse les arrivants que si l'action de l'Auto RaidMode est “Expulser les arrivants”. Pour que le niveau 2 retienne tout le monde, configurez le captcha.

### Pourquoi certains membres peuvent encore écrire au niveau 1 ?

Le verrouillage ne retire la parole qu'au rôle `@everyone`. Un rôle d'arrivée ou un accord de salon qui donne la permission d'écrire la rend malgré tout. La configuration DISCON liste ces accès pour que vous puissiez les retirer.

### Le salon vocal de statut est-il obligatoire ?

Non, il est optionnel et réservé au Premium. Le panneau suffit à piloter et à afficher le niveau.
