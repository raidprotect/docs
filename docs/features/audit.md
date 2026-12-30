---
title: "Audit de sécurité Discord : vérifier son serveur"
heading: "Audit de sécurité : trouver les failles de votre serveur"
sidebar_label: Audit de sécurité
description: "Vérifiez la sécurité de votre serveur Discord avec /audit : un score sur 100, la liste des failles et un bouton pour corriger la plupart."
keywords: ["serveur bien sécurisé", "vérifier la sécurité", "permissions dangereuses", "failles", "diagnostic"]
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

Une permission de trop sur `@everyone` ou un [rôle administrateur non protégé](/learn/least-privilege) suffit à mettre un serveur Discord en danger, et ces failles passent facilement inaperçues. L'**audit de sécurité** de RaidProtect analyse la configuration de votre serveur, liste les failles et vous propose de corriger la plupart en un clic.

<AuditMockup />

<InBrief>

- <BotIcon name="Search" />**À quoi ça sert :** repérer les réglages dangereux de votre serveur et les corriger.
- <BotIcon name="TrendingUp" />**Résultat :** un score sur 100 et un grade, de S à E.
- <BotIcon name="SupportsCommand" />**Commande :** `/audit`

</InBrief>

## <BotIcon name="Search" />Lancer l'audit de sécurité {#working}

<Command name="/audit" />

Vous seul voyez le rapport (réponse éphémère). RaidProtect y attribue à votre serveur un **score global sur 100**, accompagné d'un grade (de **S** à **E**) et d'une appréciation :

| Score | Appréciation |
|---|---|
| 90 et plus | **Excellent** |
| 70 et plus | **Bon** |
| 40 et plus | **À améliorer** |
| Moins de 40 | **Critique** |

Le rapport est découpé en trois catégories, chacune avec son propre score : **Configuration du serveur**, **Rôles** et **Salons**.

- “**Détails**” affiche le résultat de chaque vérification d'une catégorie.
- “**Retour**” revient au rapport.
- “**Actualiser**” relance l'analyse après vos modifications.

### Vérifications effectuées {#checks}

Les vérifications **indicatives** apparaissent dans le rapport, mais n'influencent pas le score.

| Catégorie | Comptent dans le score | Indicatives |
|---|---|---|
| **Configuration du serveur** | Niveau de vérification, filtre de contenu explicite, double authentification (2FA) pour la modération, notifications par défaut, alertes de raid | DM Lock (serveur public), nombre de bots |
| **Rôles** | Permissions de `@everyone`, rôles auto-attribuables, rôles octroyés par des invitations, rôles administrateurs | Bots administrateurs |
| **Salons** | Permissions de salon pour `@everyone`, permissions de salon redondantes | Accords d'expression des rôles d'équipe, [webhooks](/learn/discord-webhook) anciens |

Quelques précisions sur ces vérifications :

- **DM Lock (serveur public)** : n'apparaît que sur les serveurs communautaires ou publics.
- **Rôles auto-attribuables** : ce sont les rôles qu'un membre obtient sans modérateur. Le rapport indique leur source : accueil de Discord, [rôle automatique](./onboarding.md#autorole) de RaidProtect, boost, abonnement, intégration ou rôle lié.
- **Accords d'expression des rôles d'équipe** : un rôle qui porte une permission de modération et qui a, sur certains salons, des accords d'expression (écrire, parler…) déjà couverts ailleurs. Nous les gardons, car ils laissent la parole à l'équipe pendant un [`/lock`](./channel-lock.md) ou au niveau 1 de [DISCON](./discon.md). Vérifiez que chaque rôle listé est bien un rôle d'équipe : sinon, il échappe aux verrouillages.

### Quand l'audit ne voit pas tout {#incomplete}

- **Permission manquante :** si des permissions manquent à RaidProtect pour fonctionner correctement, un avertissement s'affiche en plus du score. Une vérification qui demande une permission absente (par exemple Gérer les webhooks) est signalée comme non évaluée.
- **Salon invisible :** si RaidProtect ne voit pas certains salons, le rapport affiche un encart “**Analyse incomplète**”. Ces salons ne sont pas analysés et le score ne porte que sur le reste.

## <BotIcon name="Custom" />Corriger les failles en un clic {#fix}

Les vérifications qui peuvent être corrigées automatiquement affichent un bouton “**Corriger**” :

| Vérification | Correction appliquée |
|---|---|
| Niveau de vérification | Passe le niveau de vérification du serveur à **Moyen** (“Moyen” ou plus est validé, “Faible” donne un avertissement, “Aucune” un échec) |
| Filtre de contenu explicite | Active le filtre pour **tous les membres** |
| Notifications par défaut | Passe les notifications par défaut à **@mentions uniquement** |
| Permissions de `@everyone` | Retire les permissions sensibles du rôle `@everyone` |
| Permissions de salon redondantes | Ouvre la liste des salons à nettoyer, puis “**Tout corriger**” |

Pour les **rôles administrateurs**, il n'existe pas de correction automatique : l'audit vous propose de les protéger avec les boutons “**Intégrer**” ou “**Tout intégrer**”, qui les ajoutent à l'[Authentication Manager](./authentication-manager.mdx).

:::warning
Pour appliquer les corrections, RaidProtect doit disposer des permissions `Gérer le serveur` et `Gérer les rôles`.
:::

### Permissions de salon redondantes {#redundant}

Une permission de salon est **redondante** quand elle ne change rien : elle est déjà accordée au niveau du serveur, déjà accordée par la permission `@everyone` du salon, ou c'est un refus sans effet. Le jour où vous voulez la changer, il faut la modifier à plusieurs endroits pour que cela agisse réellement, et il est facile d'en oublier un.

La liste détaille, salon par salon, chaque permission et la raison pour laquelle elle est redondante :

- Le bouton “**Ignorer**” d'un salon le retire de la liste, du score et de “**Tout corriger**”. Vous pouvez le rétablir depuis les “**Éléments ignorés**”.
- Corriger une catégorie corrige aussi les salons qui lui sont synchronisés.
- Les permissions d'un rôle **Administrateur** sont listées à part, dans “**Sans effet sur un rôle Administrateur**” : Discord les ignore, et nous ne les retirons jamais, car elles s'appliqueront si ce rôle perd Administrateur.

L'analyse tient compte des verrouillages en cours, par [`/lock`](./channel-lock.md) ou par le [DISCON](./discon.md).

## <BotIcon name="Success" />Écarter une alerte volontaire {#ignore}

Certaines alertes correspondent à des choix assumés : un rôle administrateur de confiance, une permission laissée à `@everyone` en connaissance de cause, etc.

1. Ouvrez les “**Détails**” de la catégorie.
2. Cliquez sur “**Marquer comme OK**”.
3. Choisissez l'élément, puis “**Ignorer**”.

Une alerte ignorée disparaît du rapport et ne pèse plus sur votre score. Le bouton “**Éléments ignorés**” en affiche la liste à tout moment : “**Rétablir**” en remet un dans l'analyse, “**Tout rétablir**” les remet tous.

## Questions fréquentes {#faq}

### Comment savoir si mon serveur Discord est bien sécurisé ?

Lancez la commande `/audit` de RaidProtect. Elle vérifie la configuration du serveur, les rôles et les salons, puis donne un score sur 100 : à partir de 90 il est excellent, en dessous de 40 il est critique. Il faut la permission `Administrateur`.

### Comment sécuriser son serveur Discord ?

Commencez par [les réglages essentiels](/learn/secure-discord-server), que l'audit vérifie en partie : un niveau de vérification “**Moyen**” ou plus, le filtre de contenu explicite actif pour tous les membres, la double authentification exigée pour la modération et aucune permission sensible sur `@everyone`. Protégez ensuite vos rôles administrateurs avec l'[Authentication Manager](./authentication-manager.mdx).

### Quelles permissions retirer à `@everyone` sur Discord ?

Toutes celles qui servent à gérer ou à modérer, car chaque membre du serveur en profite : Administrateur, Gérer le serveur, Gérer les rôles, Gérer les salons, Gérer les webhooks, Gérer les messages, Gérer les fils, Gérer les pseudos, Gérer les expressions, Gérer les événements, Bannir des membres, Expulser des membres, Exclure temporairement, Voir les logs d'audit et Mentionner `@everyone`. C'est le principe du [moindre privilège](/learn/least-privilege). L'audit les repère dans la vérification “**Permissions de `@everyone`**”, et le bouton “**Corriger**” les retire. Il vérifie aussi les permissions données à `@everyone` salon par salon.

### Pourquoi l'audit affiche-t-il « Analyse incomplète » ?

RaidProtect ne voit pas certains salons de votre serveur. Ils ne sont pas analysés et le score ne porte que sur le reste. Donnez à RaidProtect l'accès à ces salons, puis cliquez sur “**Actualiser**”.

### Pourquoi le niveau de vérification « Moyen » suffit-il ?

Le niveau « Moyen » écarte déjà les comptes créés il y a moins de 5 minutes, ce qui bloque la plupart des comptes jetables. C'est donc le niveau que le bouton “**Corriger**” applique.

### Pourquoi l'audit ne retire-t-il pas les permissions de salon de mes rôles administrateurs ?

Discord ignore les permissions de salon d'un rôle qui a Administrateur. Nous les listons à part sans les retirer : elles reprendront effet si ce rôle perd Administrateur.

### Puis-je exclure un salon de l'analyse des permissions redondantes ?

Oui : cliquez sur “**Ignorer**” à côté du salon dans la liste des permissions redondantes. Il ne compte plus dans le score et vous pouvez le rétablir depuis les éléments ignorés.
