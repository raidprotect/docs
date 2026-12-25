---
title: "Activer la communauté sur un serveur Discord"
sidebar_label: Activer la communauté
description: "Activez la communauté sur votre serveur Discord en quatre étapes, pour débloquer la fermeture des MP et le blocage des invitations de RaidProtect."
keywords: ["serveur communautaire", "activer la communauté"]
---

La communauté est un mode de Discord qui débloque des réglages de sécurité supplémentaires sur votre serveur. Certaines protections de RaidProtect s'appuient dessus. Ce guide vous montre comment l'activer.

La communauté est nécessaire pour :
- la [Fermeture des MP](../features/dm-lock.mdx) ;
- le [mode raid](../features/raid-mode.md) et la [Fermeture des Jointures](../features/join-lock.mdx), **seulement** avec l'action pendant le raid “**Bloquer les invitations**” (le réglage par défaut).

Le [captcha](../features/captcha.md) et les autres actions du mode raid (“**Expulser les arrivants**”, “**Envoyer au captcha**”, “**Captcha gelé pendant le raid**”) fonctionnent sans la communauté.

## <BotIcon name="ServerOwner" />Avant de commencer {#requirement}

Vous devez être administrateur du serveur Discord.

## <BotIcon name="Succeed" />Activer la communauté {#steps}

1. **Ouvrez les paramètres de votre serveur.** Cliquez sur le nom du serveur en haut à gauche, puis sur “**Paramètres du serveur**”.

2. **Ouvrez l'onglet “Activer la communauté”**, dans la barre latérale, puis cliquez sur “**Commencer**”. Si l'onglet s'appelle “**Vue d'ensemble de la communauté**”, elle est déjà activée : vous n'avez rien à faire.

   ![Capture d'écran activation de la communauté Discord](../assets/rp-enable-community.webp)

3. **Suivez l'assistant de Discord** :
   - activez la vérification par e-mail pour tous les membres ;
   - activez le filtre du contenu explicite ;
   - choisissez un salon de règles et un salon d'annonces ;
   - acceptez la charte d'utilisation des serveurs de communauté.

4. **Cliquez sur “Terminer la configuration”.** Le badge “Communauté” s'affiche alors sur votre serveur.

## <BotIcon name="Settings" />Activer les protections de RaidProtect {#use}

La communauté est active ? Réglez maintenant les protections qui en avaient besoin, avec la [commande `/settings`](../setup.md#settings) :

- **[Fermeture des MP](../features/dm-lock.mdx)** : <SettingsPath to={['Protection', 'Fermeture des MP']} />, bouton “**Modifier**”.
- **[Mode raid](../features/raid-mode.md#config)** : <SettingsPath to={['Arrivées', 'Auto RaidMode']} />, bouton “**Configurer**”.

Si un encart vous demandait d'activer la communauté, cliquez sur “**Actualiser**” : il disparaît une fois la communauté activée.

## Questions fréquentes {#faq}

### Activer la communauté rend-il le serveur Discord public ?

Non. Discord le précise sur la page d'activation : la communauté ne rend pas votre serveur visible dans les recherches de la Découverte de serveurs.

### Peut-on utiliser RaidProtect sans activer la communauté ?

Oui. Le [captcha](../features/captcha.md) fonctionne sans, et le [mode raid](../features/raid-mode.md#action) aussi, si vous choisissez une autre action que “**Bloquer les invitations**”. La [Fermeture des MP](../features/dm-lock.mdx), elle, demande toujours la communauté.
