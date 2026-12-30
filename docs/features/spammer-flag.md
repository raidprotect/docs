---
title: "Comptes spammeurs Discord : les bloquer à l'arrivée"
heading: "Bloquer les comptes signalés par Discord"
sidebar_label: Comptes signalés par Discord
description: "Mettez en quarantaine, expulsez ou bannissez les comptes que Discord signale comme spammeurs, dès qu'ils rejoignent votre serveur Discord."
keywords: ["compte suspect", "spammeur", "badge spammeur", "compte signalé"]
---

Discord signale certains comptes comme spammeurs, mais il les laisse rejoindre les serveurs. Avec la fonctionnalité **Comptes signalés par Discord**, RaidProtect applique une sanction à ces comptes : à leur arrivée, et dès qu'un membre déjà présent est signalé.

<PremiumCard only />

<InBrief>

- <BotIcon name="Warning" />**À quoi ça sert :** écarter les comptes spammeurs déjà connus de Discord avant qu'ils ne gênent vos membres.
- <BotIcon name="Sanctions" />**Par défaut :** une fois la fonctionnalité activée, un compte signalé est mis en quarantaine.
- <BotIcon name="Settings" />**Où le régler :** <SettingsPath to={['Arrivées', 'Comptes signalés par Discord']} />

</InBrief>

## <BotIcon name="Warning" />Comment RaidProtect repère-t-il les comptes signalés ? {#working}

Discord place lui-même un signalement sur ces comptes. RaidProtect lit les signalements que Discord rend visibles, sans requête supplémentaire. Il en existe deux, et vous choisissez une sanction pour chacun :

| Signalement | Ce que c'est | Durée |
|---|---|---|
| “**Compte signalé comme spammeur**” | Discord masque les messages du compte derrière un avertissement. | Le signalement reste jusqu'à ce que Discord le retire. |
| “**Activité MP inhabituelle**” | Le compte envoie des messages privés en masse. | Discord le retire de lui-même, souvent en quelques heures. |

<ExperimentCard title="Activité MP inhabituelle">

Ce signalement est une expérimentation, disponible uniquement sur la version bêta de RaidProtect.

</ExperimentCard>

## <BotIcon name="Settings" />Configurer les sanctions {#config}

1. Faites la [commande `/settings`](../setup.md#settings).
2. Ouvrez l'onglet “**Arrivées**”.
3. Cliquez sur “**Configurer**” à côté de “**Comptes signalés par Discord**”.
4. Activez la fonctionnalité, puis choisissez la sanction de chaque signalement.

Sans Premium, l'écran reste consultable, mais aucune sanction n'est appliquée.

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

### Permissions nécessaires {#permissions}

Le rôle de RaidProtect doit être **au-dessus** du rôle le plus haut du membre, et RaidProtect doit avoir la permission qui correspond à la sanction. Sinon, la sanction n'est pas appliquée.

| Sanction | Permission de RaidProtect |
|---|---|
| Quarantaine | “**Gérer les rôles**” |
| Expulsion | “**Expulser des membres**” |
| Bannissement | “**Bannir des membres**” |

## Questions fréquentes {#faq}

### Comment bloquer les comptes spammeurs sur Discord ?

Avec un serveur [Premium](/premium), activez “**Comptes signalés par Discord**” dans l'onglet “**Arrivées**” de `/settings`, puis choisissez la quarantaine, l'expulsion ou le bannissement. La sanction s'applique dès l'arrivée du compte. Pour les membres qui spamment sans être signalés par Discord, utilisez l'[anti-spam](./anti-spam.mdx).

### Pourquoi Discord signale-t-il un compte comme spammeur ?

C'est Discord qui le décide, pas RaidProtect. Un compte signalé comme spammeur voit ses messages masqués derrière un avertissement. Le signalement “**Activité MP inhabituelle**” vise les comptes qui envoient des messages privés en masse.

### RaidProtect peut-il retirer un signalement de spam ?

Non, seul Discord peut le retirer. RaidProtect lève la quarantaine quand le signalement disparaît.

### Pourquoi un membre signalé n'est-il pas sanctionné ?

Vérifiez que la fonctionnalité est activée, que le serveur est Premium, que la sanction n'est pas “**Ne rien faire**”, et que le membre n'est ni un bot ni dans l'équipe. Le rôle de RaidProtect doit aussi être au-dessus du sien.

### Un membre est en quarantaine, comment le libérer ?

Pas avec `/unjail` : la quarantaine se lève quand Discord retire le signalement. Si vous pensez à une erreur, désactivez la fonctionnalité ou passez la sanction du signalement sur “**Ne rien faire**”.

### Que se passe-t-il si mon serveur perd le Premium ?

Plus aucune sanction n'est appliquée, et les quarantaines en cours sont levées au prochain message ou à la prochaine mise à jour du membre.
