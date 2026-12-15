---
title: Rôle de Tag
description: "Le Rôle de Tag de RaidProtect attribue automatiquement un rôle aux membres qui arborent le tag de votre serveur Discord, et récompense leur engagement."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

<TagRoleConceptMockup />

Le Rôle de Tag permet d’attribuer automatiquement un rôle aux membres qui ajoutent [le tag de votre serveur](https://support.discord.com/hc/fr/articles/31444248479639-Tag-du-serveur) à leur profil Discord. En attribuant un rôle à ces membres, vous valorisez leur engagement et [les encouragez à représenter activement votre serveur](https://dfr.gg/blog/2025/05/09/revolution-boosts-tags-serveur-publics#tags). C’est un moyen simple mais efficace de renforcer l’identité collective, tout en récompensant les ambassadeurs les plus fidèles de votre communauté.

## ❓ Fonctionnement du Rôle de Tag {#working}

Le fonctionnement est simple. Dès qu’un membre ajoute le tag du serveur sur son profil Discord, RaidProtect lui attribue automatiquement un rôle spécifique.
Si le membre retire le tag, le rôle lui est retiré.

Nous détectons le changement à la prochaine mise à jour du profil du membre (pseudo, avatar, bannière, rôles, tag…).

:::info
Si le Tag n'est pas activé ou que votre serveur ne dispose pas encore de la fonctionnalité, le Rôle de Tag n’aura aucun effet.
:::

## 🎖️ Configuration du Rôle de Tag {#config}

La configuration se fait en quelques clics :
1. Faites la [commande `/settings`](../setup.md#settings).
2. Ouvrez l'onglet “**Utilitaires**”.
3. Cliquez sur “**Configurer**” à côté de “**Rôle de Tag**”.
4. Sélectionnez un rôle existant via le sélecteur ou cliquez sur “**En créer un pour moi**” : nous créons un rôle `Tag` sans aucune permission.
5. Vous pouvez à tout moment désactiver le Rôle de Tag en cliquant sur le bouton “**Réinitialiser**”.

Chaque changement de configuration du Rôle de Tag est inscrit dans vos logs serveur.

<Settings start="tagrole" />

:::tip
Vos membres auront le rôle à leur prochaine modification de profil (Pseudo, Avatar, Bannière, Rôles, Tag…).
:::

### Commande /tagrole {#command}

Utilisez la commande : ```/tagrole```

Elle ouvre directement l'écran de configuration du Rôle de Tag, sans passer par `/settings`. Elle est réservée aux membres qui ont la permission “**Gérer les rôles**”.

### Paliers <span className="badge-premium">Premium</span> {#tiers}

Les paliers sont disponibles gratuitement avec des limites réduites ; le [Premium](/premium) les étend (voir [Limites](#tiers-limits)).

Sur l'écran de configuration (`/tagrole` ou `/settings` › **Utilitaires**), la ligne “**Paliers**” permet de récompenser la fidélité : plus un membre porte longtemps le tag, plus il gagne de rôles.

- **Palier 1** : le rôle du tag. Son temps de port est réglable avec “**Modifier les temps de port**”, ce qui évite qu'un membre mette le tag quelques secondes, prenne le rôle et reparte.
- **Paliers suivants** : ajoutez des rôles dans le sélecteur “**Paliers suivants**”, puis choisissez le temps de port de chacun. Retirez un rôle du sélecteur pour supprimer son palier.
- **Temps de port** : `0` donne le rôle dès que le membre affiche le tag. Sinon, écrivez une durée avec les unités `m` (minutes), `h` (heures), `d` (jours), `w` (semaines), `mo` (mois) ou `y` (année), jusqu'à 1 an (exemples : `1h`, `7d`, `1mo`).

Quand le membre retire le tag, tous les rôles de palier lui sont retirés.

#### Temps de grâce {#tiers-grace}

Le temps de grâce laisse une marge à un membre qui retire le tag par erreur. S'il le remet **avant la fin du délai**, il garde ses rôles et son ancienneté. Sinon, il perd tous ses rôles de palier et repart de zéro.

Choix possibles : Aucun, 30 secondes, 1, 5, 15 ou 30 minutes, 1 heure.

#### Limites {#tiers-limits}

| | Gratuit | Premium |
|---|---|---|
| Rôles de palier (rôle du tag compris) | 2 | 5 |
| Temps de grâce | 1 minute au plus | 1 heure au plus |

Sans Premium, au-delà de la limite, les réglages sont conservés mais ne s'appliquent pas : le palier concerné est signalé sur l'écran et reprend effet avec le Premium.

#### Membres déjà porteurs du tag {#tiers-backfill}

Un membre qui a déjà le rôle du tag au moment où vous activez les paliers reçoit **30 jours d'ancienneté prêtée** : il est considéré comme portant le tag depuis 30 jours.

#### Alertes {#tiers-warnings}

L'écran vous prévient quand un rôle de palier ne peut pas être donné, en nommant le blocage :

- le rôle a été **supprimé** sur Discord (supprimez ce palier) ;
- le rôle est **géré par une application** ou par le boost du serveur ;
- le rôle est **au-dessus du rôle de RaidProtect** ;
- la permission “**Gérer les rôles**” manque à RaidProtect.

### Rôles refusés {#refused-roles}

Le Rôle de Tag est donné automatiquement à n'importe quel membre : nous refusons donc les rôles qui pourraient poser problème.

- **Un rôle déjà utilisé par RaidProtect** : rôle de jail, rôle de mute, rôle de vérification du captcha ou rôle automatique.
- **Un rôle géré** par une application ou par le boost du serveur : Discord interdit de l'attribuer manuellement. Créez un rôle normal à la place.
- **Un rôle placé au-dessus du rôle de RaidProtect** : faites glisser le rôle de RaidProtect au-dessus dans **Paramètres du serveur > Rôles**.
- **Un rôle placé au-dessus de votre rôle le plus haut** (sauf pour le propriétaire du serveur).
- **Un rôle avec des permissions sensibles** : Administrateur, Bannir, Expulser, Gérer le serveur, les salons, les messages, les rôles, les webhooks, les expressions, les événements ou les fils.

### Encarts d'alerte {#warnings}

L'écran de configuration vous prévient quand le Rôle de Tag ne peut pas fonctionner :

- **Permission manquante** : RaidProtect a besoin de la permission “**Gérer les rôles**”. Une alerte ⚠️ s'affiche aussi à côté de “**Rôle de Tag**” dans l'onglet Utilitaires de `/settings`.
- **Tag de serveur non activé** : votre serveur n'a pas activé la fonctionnalité [Tag de Serveur](https://support.discord.com/hc/fr/articles/31444248479639-Tag-du-serveur), le Rôle de Tag n'a donc aucun effet pour le moment.

Après correction, cliquez sur “**Actualiser**” pour vérifier de nouveau.

## 🪜 Paliers {#tiers}

Les paliers récompensent les membres qui gardent le tag du serveur : après un temps de port de votre choix, ils reçoivent d'autres rôles.

Pour les régler, faites `/tagrole` (ou ouvrez le Rôle de Tag dans `/settings`), puis ouvrez la ligne “**Paliers**”.

- **Rôle du tag** : le premier palier, donné dès que le membre affiche le tag.
- **Paliers suivants** : ajoutez un rôle dans le sélecteur, puis choisissez son temps de port (`0`, `1h`, `7d`, `1mo`…, jusqu'à 1 an). Retirez un rôle du sélecteur pour supprimer son palier.
- **Paliers cumulés ou remplacés** : le membre garde chaque palier atteint, ou seulement le plus haut. Le rôle du tag reste porté dans les deux cas.
- **Temps de grâce** : si le membre remet le tag avant la fin de ce délai, il garde ses rôles et son ancienneté. Sinon, il perd tous les rôles de palier et repart de zéro.
- <span className="badge-premium">Premium</span> **Annonce des paliers** : un message dans le salon de votre choix, qui mentionne le membre quand il passe un palier. Le message se personnalise avec des variables comme `{user.mention}`, `{role.mention}` ou `{duration}`.

| | Gratuit | Premium |
|---|---|---|
| Paliers, en plus du rôle du tag | 1 | 4 |
| Temps de grâce | Jusqu'à 1 minute | Jusqu'à 1 heure |
| Annonce des paliers | ❌ | ✅ |

Les paliers au-delà de la limite gratuite sont gardés si le serveur perd le Premium, mais ils ne s'appliquent plus jusqu'à son retour.

### Ancienneté d'un membre {#seniority}

L'ancienneté compte à partir du moment où RaidProtect voit le membre avec le tag. Un membre qui quitte le serveur la perd.

Le bouton “**Ancienneté d'un membre**” règle cette ancienneté à la main : choisissez le membre et depuis combien de temps il affiche le tag (`0` le fait repartir de maintenant). Il reçoit les paliers que cette ancienneté atteint et perd les autres. Le membre doit afficher le tag du serveur.

:::info
Si RaidProtect ne peut plus donner le rôle du tag (permission “**Gérer les rôles**” retirée, rôle placé au-dessus du sien ou qui a reçu une permission de modération), le Rôle de Tag est suspendu : son réglage est gardé, l'écran et vos logs disent pourquoi, et il reprend tout seul une fois le problème corrigé. Si le rôle a été supprimé, choisissez-en un autre. Un palier supprimé reste sur les membres qui l'ont déjà : retirez le rôle depuis Discord si besoin.
:::

## Questions fréquentes {#faq}

### Pourquoi un membre avec le tag n'a-t-il pas encore le rôle ?

Nous détectons le tag à la prochaine mise à jour du profil du membre. Tant qu'il ne modifie rien (pseudo, avatar, rôles, tag…), le rôle n'est pas attribué. Le support peut lancer une synchronisation complète si besoin.

### Pourquoi mon rôle est-il refusé ?

Le Rôle de Tag ne peut pas être un rôle déjà utilisé par RaidProtect, un rôle géré par une application, un rôle placé au-dessus de RaidProtect ou de vous, ni un rôle avec des permissions sensibles. Sous l'erreur, le bouton “**Retirer ces permissions**” les retire du rôle à votre place : il faut la permission **Gérer les rôles** et un rôle plus haut que celui-ci, et vous ne pouvez pas retirer une permission que vous n'avez pas vous-même. RaidProtect doit aussi pouvoir modifier ce rôle.

### Comment fonctionnent les paliers du Rôle de Tag ?

Le rôle du tag est le premier palier. Chaque rôle suivant est donné après un temps de port du tag que vous choisissez, jusqu'à 1 an. Si un membre retire le tag puis le remet avant la fin du temps de grâce, il garde ses rôles et son ancienneté ; sinon il repart de zéro. Les serveurs gratuits ont 2 rôles de palier et 1 minute de grâce au plus, les serveurs Premium 5 rôles et 1 heure. Voir [Paliers](#tiers).

### Qui peut configurer le Rôle de Tag ?

Les administrateurs depuis `/settings`, et les membres qui ont la permission “Gérer les rôles” avec la commande `/tagrole`.
