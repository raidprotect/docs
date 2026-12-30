---
title: "Rôle de tag Discord : récompenser qui porte votre tag"
heading: "Rôle de tag : récompenser ceux qui portent votre tag"
sidebar_label: Rôle de Tag
description: "Donnez automatiquement un rôle aux membres qui portent le tag de votre serveur Discord, puis d'autres rôles à ceux qui le gardent longtemps."
keywords: ["tag du serveur", "badge du serveur", "porter le tag", "récompense"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

Un membre qui affiche [le tag de votre serveur](https://support.discord.com/hc/fr/articles/31444248479639-Tag-du-serveur) sur son profil Discord représente votre communauté. Le **Rôle de Tag** de RaidProtect lui donne automatiquement un rôle en échange. Vous remerciez ainsi vos membres les plus fidèles, et [encouragez les autres à faire de même](https://dfr.gg/blog/2025/05/09/revolution-boosts-tags-serveur-publics#tags).

<TagRoleConceptMockup />

<InBrief>

- <BotIcon name="TagWhite" />**À quoi ça sert :** donner un rôle aux membres qui portent le tag du serveur, et le retirer à ceux qui l'enlèvent.
- <BotIcon name="Settings" />**Où le régler :** `/tagrole`, ou <SettingsPath to={['Utilitaires', 'Rôle de Tag']} />

</InBrief>

## <BotIcon name="TagWhite" />Comment fonctionne le Rôle de Tag ? {#working}

Quand un membre ajoute le tag du serveur à son profil Discord, RaidProtect lui donne le rôle que vous avez choisi. S'il retire le tag, le rôle lui est retiré.

Nous voyons le changement à la prochaine mise à jour du profil du membre : pseudo, avatar, bannière, rôles, tag… Un membre qui portait déjà le tag avant votre réglage reçoit donc le rôle à sa prochaine modification de profil.

Le Rôle de Tag n'a aucun effet si votre serveur n'a pas encore la fonctionnalité Tag de Discord, ou si elle n'est pas activée.

## <BotIcon name="Settings" />Configurer le Rôle de Tag {#config}

1. Faites la [commande `/settings`](../setup.md#settings).
2. Ouvrez l'onglet “**Utilitaires**”.
3. Cliquez sur “**Configurer**” à côté de “**Rôle de Tag**”.
4. Sélectionnez un rôle existant via le sélecteur ou cliquez sur “**En créer un pour moi**” : nous créons un rôle `Tag` sans aucune permission.

Pour désactiver le Rôle de Tag, cliquez sur “**Réinitialiser**”. Chaque changement de configuration est inscrit dans vos logs serveur.

<Settings start="tagrole" />

### Commande /tagrole {#command}

<Command name="/tagrole" />

Elle ouvre directement l'écran de configuration du Rôle de Tag, sans passer par `/settings`.

### Rôles refusés {#refused-roles}

Le Rôle de Tag est donné automatiquement à n'importe quel membre : nous refusons donc les rôles qui pourraient poser problème.

- **Un rôle déjà utilisé par RaidProtect** : rôle de jail, rôle de mute, rôle de vérification du captcha ou rôle automatique.
- **Un rôle géré** par une application ou par le boost du serveur : Discord interdit de l'attribuer manuellement. Créez un rôle normal à la place.
- **Un rôle placé au-dessus du rôle de RaidProtect** : faites glisser le rôle de RaidProtect au-dessus dans **Paramètres du serveur > Rôles**.
- **Un rôle placé au-dessus de votre rôle le plus haut** (sauf pour le propriétaire du serveur).
- **Un rôle avec des [permissions sensibles](/learn/discord-permissions)** : Administrateur, Bannir, Expulser, Gérer le serveur, les salons, les messages, les rôles, les webhooks, les expressions, les événements ou les fils. Le bouton “**Retirer ces permissions**”, sous l'erreur, les retire à votre place.

### Encarts d'alerte {#warnings}

L'écran de configuration vous prévient quand le Rôle de Tag ne peut pas fonctionner :

- **Permission manquante** : RaidProtect a besoin de la permission “**Gérer les rôles**”. Une alerte ⚠️ s'affiche aussi à côté de “**Rôle de Tag**” dans l'onglet Utilitaires de `/settings`.
- **Tag de serveur non activé** : votre serveur n'a pas activé la fonctionnalité [Tag de Serveur](https://support.discord.com/hc/fr/articles/31444248479639-Tag-du-serveur), le Rôle de Tag n'a donc aucun effet pour le moment.

Après correction, cliquez sur “**Actualiser**” pour vérifier de nouveau.

### Quand le Rôle de Tag est suspendu {#suspended}

Si RaidProtect ne peut plus donner le rôle du tag (permission “**Gérer les rôles**” retirée, rôle placé au-dessus du sien ou qui a reçu une permission de modération), le Rôle de Tag est suspendu. Son réglage est gardé, l'écran et vos logs disent pourquoi, et il reprend tout seul une fois le problème corrigé. Si le rôle a été supprimé, choisissez-en un autre.

## <BotIcon name="TrendingUp" />Paliers {#tiers}

Les paliers récompensent les membres qui gardent le tag du serveur : après un temps de port de votre choix, ils reçoivent d'autres rôles.

Pour les régler, faites `/tagrole` (ou ouvrez le Rôle de Tag dans `/settings`), puis ouvrez la ligne “**Paliers**”.

- **Rôle du tag** : le premier palier, donné dès que le membre affiche le tag.
- **Paliers suivants** : ajoutez un rôle dans le sélecteur, puis choisissez son temps de port avec “**Modifier les temps de port**”. `0` donne le rôle dès que le membre affiche le tag. Sinon, écrivez une durée avec les unités `m` (minutes), `h` (heures), `d` (jours), `w` (semaines), `mo` (mois) ou `y` (année), jusqu'à 1 an (exemples : `1h`, `7d`, `1mo`). Retirez un rôle du sélecteur pour supprimer son palier.
- **Paliers cumulés ou remplacés** : le membre garde chaque palier atteint, ou seulement le plus haut. Le rôle du tag reste porté dans les deux cas.
- **Temps de grâce** : si le membre remet le tag avant la fin de ce délai, il garde ses rôles et son ancienneté. Sinon, il perd tous les rôles de palier et repart de zéro. Choix possibles : aucun, 30 secondes, 1, 5, 15 ou 30 minutes, 1 heure.
- **Annonce des paliers** <PremiumTag /> : un message dans le salon de votre choix, qui mentionne le membre quand il passe un palier. Le message se personnalise avec des variables comme `{user.mention}`, `{role.mention}` ou `{duration}`.

| | Gratuit | <PremiumTag /> |
|---|---|---|
| Paliers, en plus du rôle du tag | 1 | 4 |
| Temps de grâce | Jusqu'à 1 minute | Jusqu'à 1 heure |
| Annonce des paliers | Non | Oui |

Les paliers au-delà de la limite gratuite sont gardés si le serveur perd le Premium, mais ils ne s'appliquent plus jusqu'à son retour : l'écran signale le palier concerné.

Un palier supprimé reste sur les membres qui l'ont déjà : retirez le rôle depuis Discord si besoin.

Un membre qui a déjà le rôle du tag au moment où vous activez les paliers reçoit **30 jours d'ancienneté prêtée** : il est considéré comme portant le tag depuis 30 jours.

L'écran vous prévient aussi quand un rôle de palier ne peut pas être donné : rôle **supprimé** sur Discord (supprimez ce palier), rôle **géré par une application** ou par le boost du serveur, rôle **au-dessus du rôle de RaidProtect**, ou permission “**Gérer les rôles**” manquante.

### Ancienneté d'un membre {#seniority}

L'ancienneté compte à partir du moment où RaidProtect voit le membre avec le tag. Un membre qui quitte le serveur la perd.

Le bouton “**Ancienneté d'un membre**” règle cette ancienneté à la main : choisissez le membre et depuis combien de temps il affiche le tag (`0` le fait repartir de maintenant). Il reçoit les paliers que cette ancienneté atteint et perd les autres. Le membre doit afficher le tag du serveur.

## Questions fréquentes {#faq}

### Comment donner un rôle aux membres qui portent le tag de mon serveur Discord ?

Faites `/tagrole`, puis choisissez un rôle existant ou cliquez sur “**En créer un pour moi**”. RaidProtect donne ensuite ce rôle à chaque membre qui affiche le tag du serveur, et le retire à ceux qui l'enlèvent.

### Que se passe-t-il si un membre retire le tag ?

Il perd le rôle. Avec un temps de grâce, il garde ses rôles et son ancienneté s'il remet le tag avant la fin du délai. Sinon, il repart de zéro.

### Le Rôle de Tag est-il gratuit ?

Oui, avec 1 palier en plus du rôle du tag et jusqu'à 1 minute de temps de grâce. Le [Premium](/premium) passe à 4 paliers et 1 heure, et ajoute l'annonce des paliers dans un salon.

### Pourquoi un membre avec le tag n'a-t-il pas encore le rôle ?

Nous détectons le tag à la prochaine mise à jour du profil du membre. Tant qu'il ne modifie rien (pseudo, avatar, rôles, tag…), le rôle n'est pas attribué. Le support peut lancer une synchronisation complète si besoin.

### Pourquoi mon rôle est-il refusé ?

Le Rôle de Tag ne peut pas être un rôle déjà utilisé par RaidProtect, un rôle géré par une application, un rôle placé au-dessus de RaidProtect ou de vous, ni un rôle avec des permissions sensibles. Sous l'erreur, le bouton “**Retirer ces permissions**” les retire du rôle à votre place : il vous faut la permission **Gérer les rôles** et un rôle plus haut que celui-ci, et vous ne pouvez pas retirer une permission que vous n'avez pas vous-même. RaidProtect doit aussi pouvoir modifier ce rôle.

### Comment fonctionnent les paliers du Rôle de Tag ?

Le rôle du tag est le premier palier. Chaque rôle suivant est donné après un temps de port du tag que vous choisissez, jusqu'à 1 an. Si un membre retire le tag puis le remet avant la fin du temps de grâce, il garde ses rôles et son ancienneté ; sinon il repart de zéro. Les serveurs gratuits ont 1 palier en plus du rôle du tag et 1 minute de grâce au plus, les serveurs Premium 4 paliers et 1 heure. Voir [Paliers](#tiers).

### Qui peut configurer le Rôle de Tag ?

Les administrateurs depuis `/settings`, et les membres qui ont la permission “Gérer les rôles” avec la commande `/tagrole`.
