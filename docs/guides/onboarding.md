---
title: "Accueil Discord et captcha : les faire marcher ensemble"
sidebar_label: Processus d’accueil et Captcha
description: "Le salon de vérification est invisible pour vos nouveaux membres ? Réglez le Processus d'accueil de Discord pour qu'ils puissent passer le captcha."
keywords: ["accueil Discord", "questions d'accueil", "salons par défaut"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Le **Processus d'accueil** de Discord choisit les salons que voient vos nouveaux membres. Si `#vérification` n'en fait pas partie, ils ne trouvent pas le [captcha](../features/captcha.md) et restent bloqués à l'entrée. Dans la plupart des cas, RaidProtect corrige le problème pour vous : commencez par l'étape 1.

Le Processus d'accueil se trouve dans **Paramètres du serveur** > **Processus d'accueil**. Pour le message de bienvenue et les rôles automatiques de RaidProtect, consultez plutôt la page [Arrivées et accueil](../features/onboarding.md).

## <BotIcon name="Settings" />Étape 1 : laisser RaidProtect corriger {#auto-fix}

1. Faites la [commande `/settings`](../setup.md#settings).
2. Ouvrez l'onglet “**Arrivées**”.
3. Cliquez sur “**Configurer**” à côté de “**Captcha**”.
4. Si un encart signale que le salon de vérification **n'est pas visible par défaut**, cliquez sur :
   - “**Déplacer dans** _catégorie_” pour placer le salon dans une catégorie déjà visible des nouveaux membres ;
   - ou “**Créer une nouvelle catégorie**” pour que nous créions une catégorie « Bienvenue » ajoutée aux salons par défaut.

Le salon garde ses permissions quand il est déplacé.

<Settings start="captcha" />

Le même écran signale les **fuites** du rôle `@Non vérifié` : un rôle donné par le Processus d'accueil qui contourne la vérification, ou un salon encore visible des membres en vérification. Le bouton “**Corriger**” ferme les salons concernés. Voir les [alertes de l'écran Captcha](../features/captcha.md#alerts).

## <BotIcon name="Key" />Étape 2 : vérifier les permissions du salon {#permissions}

RaidProtect pose lui-même les permissions du salon `#vérification` et du rôle `@Non vérifié`. Si vous les avez modifiées, vérifiez-les :

1. Faites un clic droit sur le salon `#vérification`, puis cliquez sur “**Modifier le salon**”.
2. Ouvrez l'onglet “**Permissions**” et vérifiez que :
   - `@everyone` **n'a pas** la permission de voir le salon ;
   - `@Non vérifié` **a** les permissions **voir le salon** et **voir les anciens messages** ;
   - `@Non vérifié` **ne peut pas** envoyer de messages. C'est normal : la vérification se fait avec le bouton “**Vérifier**”.

## <BotIcon name="ChannelText" />Étape 3 : vérifier les salons par défaut {#default-category}

Si vous préférez corriger à la main, sans l'étape 1 :

1. Ouvrez **Paramètres du serveur** > **Processus d'accueil**.
2. Dans la section **Salons par défaut**, vérifiez que la catégorie qui contient `#vérification` est cochée.
3. Si elle ne l'est pas, cochez-la ou déplacez `#vérification` dans une catégorie cochée.
4. Sauvegardez les modifications.

![Capture d'écran vérification de la catégorie d’accueil](../assets/rp-welcome-category.webp)

## <BotIcon name="Refresh" />Étape 4 : relancer la vérification dans RaidProtect {#refresh-config}

<SettingsPath to={['Arrivées', 'Captcha']} />

Si un encart est encore affiché, cliquez sur “**Actualiser**”. Quand l'encart disparaît, le captcha fonctionne correctement.

## <BotIcon name="User" />Étape 5 : tester avec un autre compte {#test-account}

1. Rejoignez le serveur avec un autre compte Discord.
2. Vérifiez que le salon `#vérification` est visible à l'arrivée.
3. Cliquez sur “**Vérifier**”, puis résolvez le puzzle.
4. Vérifiez que le compte a maintenant accès aux autres salons.

## <BotIcon name="Warning" />Problèmes fréquents et solutions {#common-issues}

| Problème | Solution |
|---------|----------|
| Le salon `#vérification` reste invisible | Cliquez sur “**Déplacer dans** _catégorie_” sur l'écran Captcha, ou mettez le salon dans une **catégorie cochée** du Processus d'accueil. |
| Le rôle `@Non vérifié` ne peut pas écrire | C'est normal : le membre clique sur “**Vérifier**”. |
| Un membre non vérifié voit d'autres salons | Cliquez sur “**Corriger**” dans l'encart de fuite de l'écran Captcha, et retirez les rôles que le Processus d'accueil donne à l'arrivée. |
| Le captcha ne fonctionne pas après une modification | Cliquez sur “**Actualiser**” sur l'écran Captcha. |

Pour les autres problèmes de captcha, consultez les [dysfonctionnements](./malfunctions.md#captcha).
