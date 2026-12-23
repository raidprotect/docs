---
title: Comptes signalés par Discord
description: "RaidProtect sanctionne les comptes que Discord signale comme spammeurs ou à l'activité MP inhabituelle : quarantaine, expulsion ou bannissement, dès l'arrivée du compte."
---

Discord signale certains comptes comme spammeurs, mais il les laisse rejoindre les serveurs. La fonctionnalité **Comptes signalés par Discord** de RaidProtect, réservée aux serveurs [Premium](/premium), applique une sanction à ces comptes : à leur arrivée, et dès qu'un membre déjà présent est signalé.

<PremiumCard only />

## ❓ Fonctionnement {#working}

RaidProtect lit les signalements que Discord rend visibles, sans requête supplémentaire. Deux signalements existent, avec chacun sa sanction :

| Signalement | Ce que c'est | Durée |
|---|---|---|
| “**Compte signalé comme spammeur**” | Discord masque les messages du compte derrière un avertissement. | Le signalement reste jusqu'à ce que Discord le retire. |
| “**Activité MP inhabituelle**” | Le compte envoie des messages privés en masse. | Discord le retire de lui-même, souvent en quelques heures. |

:::info Bêta uniquement
Le signalement “**Activité MP inhabituelle**” n'est disponible que sur la version bêta de RaidProtect.
:::

## 🛠️ Configuration {#config}

1. Faites la [commande `/settings`](../setup.md#settings).
2. Ouvrez l'onglet “**Arrivées**”.
3. Cliquez sur “**Configurer**” à côté de “**Comptes signalés par Discord**”.
4. Activez la fonctionnalité, puis choisissez la sanction de chaque signalement.

Agir sur les comptes signalés est réservé aux serveurs Premium : sans Premium, l'écran reste consultable, mais aucune sanction n'est appliquée.

### Les sanctions {#actions}

| Sanction | Effet |
|---|---|
| “**Ne rien faire**” | Le signalement est ignoré. |
| “**Quarantaine**”, par défaut | Le membre reçoit le [rôle de jail](./sanctions.mdx#jail). La quarantaine est levée quand Discord retire le signalement. |
| “**Expulsion**” | Le membre est expulsé, et de nouveau à son retour s'il est encore signalé. |
| “**Bannissement**” | Définitif pour le signalement de compte spammeur ; pour l'activité MP, jusqu'à la fin du signalement. |

- **La quarantaine demande un rôle de jail** configuré dans l'onglet “**Modération**” > “**Sanctions**”. Sans lui, RaidProtect refuse de l'activer et vous le dit.
- **`/unjail` ne lève pas la quarantaine** : elle prend fin quand Discord retire le signalement, ou quand vous désactivez la fonctionnalité.
- **Deux signalements en même temps** : la sanction la plus lourde des deux s'applique.

Les sanctions apparaissent dans [`/sanctions`](./sanctions.mdx#search) avec le modérateur “**Signalement Discord**”.

### Qui n'est jamais visé {#exempt}

- les **bots** ;
- l'**équipe** : les membres qui ont la permission “**Gérer le serveur**” ou “**Gérer les messages**” (les administrateurs sont aussi couverts).

Le rôle de RaidProtect doit être **au-dessus** du rôle le plus haut du membre, et RaidProtect doit avoir la permission correspondante (“**Gérer les rôles**”, “**Expulser des membres**” ou “**Bannir des membres**”). Sinon, la sanction n'est pas appliquée.

## Questions fréquentes {#faq}

### Pourquoi un membre signalé n'est-il pas sanctionné ?

Vérifiez que la fonctionnalité est activée, que le serveur est Premium, que la sanction n'est pas “**Ne rien faire**”, et que le membre n'est ni un bot ni dans l'équipe. Le rôle de RaidProtect doit aussi être au-dessus du sien.

### Un membre est en quarantaine, comment le libérer ?

Pas avec `/unjail` : la quarantaine se lève quand Discord retire le signalement. Si vous pensez à une erreur, désactivez la fonctionnalité ou passez la sanction du signalement sur “**Ne rien faire**”.

### Que se passe-t-il si mon serveur perd le Premium ?

Plus aucune sanction n'est appliquée, et les quarantaines en cours sont levées au prochain message ou à la prochaine mise à jour du membre.
