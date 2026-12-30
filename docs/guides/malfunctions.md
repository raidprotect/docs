---
title: "RaidProtect ne fonctionne pas : que faire ?"
sidebar_label: Dysfonctionnements
description: "Erreur de commande, anti-spam qui ne réagit pas, captcha contourné : les solutions aux problèmes les plus courants de RaidProtect sur Discord."
keywords: ["ne répond pas", "ne marche pas", "ne fonctionne plus", "bug", "hors ligne", "problème", "permission manquante"]
---

RaidProtect affiche une erreur, ne sanctionne pas un spammeur ou laisse entrer des membres sans captcha ? Cette page regroupe les problèmes les plus courants sur un serveur Discord, et comment les résoudre.

Vérifiez d'abord deux choses, utiles dans la plupart des cas ci-dessous :
- RaidProtect a la permission **Administrateur** ;
- son rôle est placé au niveau de celui des administrateurs. L'écran [“**Hiérarchie**”](../setup.md#hierarchy) de `/settings` liste les rôles placés au-dessus de lui.

Si votre problème n'est pas dans cette page, ou si la solution ne suffit pas, [contactez notre support](https://raidprotect.bot/discord).

## Le bot affiche une erreur lorsque je fais une commande {#commands}

Le message d'erreur indique souvent ce qui ne va pas, mais il peut aussi être plus général. Essayez dans cet ordre :

1. **Suivez ce qui est indiqué.** Si le bot vous demande de faire quelque chose, faites-le.
2. **Vérifiez les paramètres de la commande.** Regardez dans la [liste des commandes](../commands.mdx) comment l'écrire. Les crochets (`[]`) ne sont pas à taper.
3. **Vérifiez les permissions du bot** : la permission **Administrateur**, et un rôle au niveau de celui des administrateurs.
4. **Retentez la commande.** Le problème peut être passager.

L'erreur persiste ? [Contactez notre support](https://raidprotect.bot/discord).

## Le salon de logs du bot ne s'est pas créé tout seul {#logs}

RaidProtect vous avertit de ses actions dans un salon de logs. Il le crée quand il rejoint votre serveur pour la première fois. Si le salon n'existe pas :

1. **Donnez la permission Administrateur au bot.** Ouvrez les paramètres des rôles de votre serveur et accordez-la au rôle RaidProtect.
2. **Relancez l'installation** avec la [commande `/setup`](../setup.md#install) : le salon de logs est créé avec elle.
3. **Choisissez un salon vous-même** si rien n'y fait : <SettingsPath to={['Utilitaires', 'Logs RaidProtect']} />, bouton “**Configurer**”.

Sur cet écran, vous choisissez un salon général et, si vous le souhaitez, un salon pour la modération et un autre pour le captcha. Laissés vides, ces deux-là utilisent le salon général.

## Un utilisateur a spammé, mais le bot ne l'a pas sanctionné {#anti-spam}

Commencez par une simulation. Dans l'écran “**Messages**” de l'[anti-spam](../features/anti-spam.mdx), cliquez sur “**Simuler**”. Pour un membre, un salon et un type de spam donnés, RaidProtect vous dit si l'anti-spam se déclencherait, et sinon pourquoi (module coupé, salon ou rôle ignoré, membre au-dessus du bot…). La [commande `/feedback`](../features/utilities.mdx#feedback) propose aussi ce diagnostic quand vous signalez un bug d'anti-spam.

Voici les causes possibles :

- **Le bot demande d'arrêter le spam, mais ne sanctionne pas.** Il lui manque sûrement une permission : il doit être Administrateur, avec un rôle au niveau de celui des administrateurs. L'écran [“**Hiérarchie**”](../setup.md#hierarchy) de `/settings` liste les rôles placés au-dessus de lui.
- **Le salon est ignoré.** Vérifiez les salons ignorés dans la configuration de l'anti-spam. Un salon dont le nom contient « spam » est aussi ignoré, tant que l'interrupteur “**Ignorer les salons « spam »**” est [activé](../features/anti-spam.mdx#ignore).
- **Le spammeur fait partie du staff.** Les membres qui ont Administrateur, Gérer le serveur ou Gérer les messages sont ignorés tant que vous n'avez ignoré aucun rôle ni membre vous-même. Si vous testez l'anti-spam sur votre propre serveur, il risque donc de ne pas vous détecter.
- **Le spam est trop court.** L'anti-spam réagit à un volume de messages, pas à un message isolé.
- **La sanction est désactivée.** Vérifiez celle du [déclencheur](../features/anti-spam.mdx#triggers) concerné.

Si un spam n'est toujours pas détecté, [contactez-nous sur notre serveur de support](https://raidprotect.bot/discord) avec une **capture d'écran du problème**.

## Les utilisateurs ont accès au serveur sans passer le captcha {#captcha}

La cause se trouve le plus souvent dans **la configuration de votre serveur** :

- **Le captcha est-il activé ?** C'est une fonctionnalité optionnelle. Activez-le dans <SettingsPath to={['Arrivées', 'Captcha']} />, en suivant la [page du captcha](../features/captcha.md#config).
- **Quel est son déclenchement ?** En “**Automatique**”, le captcha ne s'applique que pendant un raid ou un niveau [DISCON](../features/discon.md) élevé : le reste du temps, les arrivants entrent directement. Choisissez “**En permanence**” pour que chaque arrivant passe le captcha.
- **Un autre bot donne-t-il un rôle à l'arrivée ?** Ce rôle peut ouvrir vos salons avant le captcha. Remplacez-le par les [rôles automatiques de RaidProtect](../features/onboarding.md#autorole), donnés une fois le captcha réussi.
- **Un rôle ou un salon le contourne-t-il ?** L'écran du captcha signale les salons encore visibles par le rôle de vérification et les rôles qui donnent accès au serveur sans le passer, avec un bouton pour corriger.

Le salon de vérification n'apparaît pas pour les nouveaux membres ? Suivez le guide [Accueil Discord et captcha](./onboarding.md).

## La commande /snipe ne trouve aucun message {#snipe}

La [commande `/snipe`](../features/moderation.mdx#snipe) lit les messages que RaidProtect garde en mémoire, pendant 30 minutes (24 heures en [Premium](/premium)). Sans anti-spam ni signalements actifs, rien n'est gardé par défaut.

Activez “**Mise en cache des messages**” dans <SettingsPath to={['Utilitaires', 'Mise en cache des messages']} />. Seuls les messages supprimés après son activation peuvent être retrouvés.

## Les utilisateurs peuvent toujours parler lorsque je verrouille un salon {#lock}

La [commande `/lock`](../features/channel-lock.md#lock) **agit uniquement sur le rôle `@everyone`**. Si un autre rôle a la permission explicite d'écrire dans ce salon, ses membres peuvent toujours parler.

Dans les permissions du salon, remettez “**Envoyer des messages**” sur la barre oblique (/) pour ce rôle, au lieu de la coche verte :

![Capture d'écran configuration verrouillage de salon](../assets/lock-channel-messages-raidprotect.png)
