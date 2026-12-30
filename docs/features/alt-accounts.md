---
title: "Doubles comptes Discord : repérer et sanctionner"
heading: "Doubles comptes : les repérer et les sanctionner"
sidebar_label: Doubles comptes
description: "Repérez les doubles comptes sur votre serveur Discord, liez-les avec /alt et empêchez un membre banni de revenir avec un second compte."
keywords: ["multi-compte", "second compte", "autre compte", "compte secondaire", "contourner un ban", "banni revient", "évasion de ban"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Vous bannissez un membre de votre serveur Discord, et il revient le lendemain avec un second compte. Les **doubles comptes** de RaidProtect permettent à votre équipe de déclarer que plusieurs comptes appartiennent à une même personne. Les [sanctions](./sanctions.mdx) de l'un s'étendent alors aux autres.

<ExperimentCard title="Identity Update">

L'**Identity Update** est une expérimentation réservée aux serveurs <PremiumTag />.

</ExperimentCard>

<InBrief>

- <BotIcon name="User" />**À quoi ça sert :** lier les comptes d'une même personne, pour qu'elle ne contourne pas ses sanctions.
- <BotIcon name="Alert" />**Par défaut :** au captcha, un double compte probable alerte votre équipe ; le bot ne lie seul que les comptes à la confiance “**Fort**”.
- <BotIcon name="Settings" />**Où le régler :** <SettingsPath to={['Modération', 'Doubles comptes']} />

</InBrief>

## <BotIcon name="User" />Comment fonctionnent les doubles comptes ? {#working}

Un **groupe** rassemble les comptes que votre équipe considère comme une même personne. Les groupes sont propres à votre serveur : rien n'est partagé avec d'autres serveurs. Un compte rejoint un groupe de deux façons :

- **Par votre équipe**, avec la [commande `/alt`](#alt).
- **Par le captcha** : l'[Activity du captcha](./captcha.md#activity-alts) peut lier d'elle-même deux comptes sûrs d'être la même personne, ou [alerter votre équipe](#alerts) d'un lien probable. Elle s'appuie sur l'appareil, [jamais sur l'adresse IP](#ip).

Une fois les comptes liés :

- **Sanctions partagées** <PremiumTag /> : le bannissement, l'expulsion, le mute, l'emprisonnement et le timeout s'étendent aux autres comptes du groupe, selon le [mode](#modes) que vous choisissez pour chaque sanction. La sanction reste au nom du compte visé, les autres en reçoivent le statut. Les timeouts et mutes posés par l'AutoMod de Discord s'étendent aussi.
- **Levée commune** : lever la sanction de l'un des comptes, quel qu'il soit, la lève pour tous.
- **Recherche groupée** : [rechercher les sanctions](./sanctions.mdx#search) d'un compte montre aussi celles des autres comptes du groupe.
- **Logs** : les liens, les retraits et les changements de compte principal sont enregistrés dans les [logs de modération](./moderation.mdx#logs). Le log d'une sanction cite les comptes liés avec leur nom d'utilisateur et, au format embed, porte un bouton “**Comptes liés**” qui ouvre le panneau `/alt` du membre sanctionné.

Une sanction ne s'étend **jamais** aux comptes qui modèrent le serveur (administration, gestion du serveur, bannissement, expulsion ou exclusion des membres), au propriétaire ni aux bots.

**Limites :** aucune sur le nombre de comptes par groupe ni sur le nombre de groupes. Une sanction s'étend à **10 comptes liés** d'un coup : les suivants sont sanctionnés à leur prochain message ou à leur arrivée, et le bouton sous la sanction les sanctionne tout de suite.

## <BotIcon name="Invite" />Lier des comptes avec /alt {#alt}

<Command name="/alt [membre] [autre]" />

<Settings start="alt:panel" />

- **Sans option**, la commande affiche la liste des groupes de comptes liés du serveur. Le bouton “**Lier des comptes**” y lie deux membres du serveur, ou deux comptes absents par leurs identifiants.
- **Avec `[membre]`**, elle affiche le groupe de ce compte, ou ce compte seul s'il n'est lié à aucun autre. Chaque compte y apparaît avec son état (banni du serveur, sur le serveur, pas sur le serveur, en quarantaine), le compte principal en tête.
- **Avec `[membre]` et `[autre]`**, elle lie directement les deux comptes, déclarés comme la même personne.

Remplacez `[membre]` et `[autre]` par la mention ou l'[identifiant](../guides/id.mdx) des comptes souhaités. Les bots ne peuvent pas être liés. Les boutons de `/alt` demandent la même permission que la commande.

Si l'un des comptes du groupe est déjà banni, les comptes liés partagent un même ban <PremiumTag />. RaidProtect vous propose de “**Bannir aussi**” les autres comptes, de “**Lever le ban**” du compte banni pour tous, ou de décider “**Plus tard**”.

### Gérer un groupe {#manage-group}

Depuis le panneau d'un groupe, “**Lier un membre**” ajoute un compte : un membre du serveur, ou l'identifiant Discord d'un compte absent du serveur. Chaque compte a aussi son menu « ... » :

- “**Compte principal**” en fait le compte qui reste quand [Un seul compte par personne](#single-account) est actif.
- “**Ouvrir son /alt**” affiche son panneau.
- “**Retirer du groupe**” casse le lien. Un compte retiré n'est plus traité comme la même personne, mais s'il a été banni avec le groupe, il le reste.

Vous retrouvez aussi les comptes liés d'un membre dans la [vue de modération `/modview`](./moderation.mdx#modview), avec le bouton “**Gérer**”.

## <BotIcon name="Settings" />Configuration des doubles comptes {#config}

1. Faites la [commande `/settings`](../setup.md#settings).
2. Ouvrez l'onglet “**Modération**”.
3. Cliquez sur “**Configurer**” à côté de “**Doubles comptes**”.

<Settings start="alts" />

L'écran s'ouvre sur le réglage [Un seul compte par personne](#single-account), puis viennent les sanctions des comptes liés.

### Sanctions des comptes liés <span className="badge-premium">Premium</span> {#modes}

<SettingsPath to={['Modération', 'Doubles comptes', 'Sanctions des comptes liés']} />

<PremiumCard only compact>

Pour chaque sanction, choisissez comment elle s'étend au groupe : cliquez sur “**Modifier**”, puis choisissez un mode pour chacune. Le sélecteur “**Tout régler sur…**” de l'écran applique le même mode à toutes les sanctions d'un coup.

</PremiumCard>

<SettingsModal name="altsModes" />

| Mode | Effet | Sanctions concernées |
|---|---|---|
| “**Tout de suite**” *(par défaut)* | Bannissement : tous les comptes liés sont bannis aussitôt, présents ou non. Expulsion : les comptes liés présents sur le serveur sont expulsés aussi. Mute, emprisonnement et timeout : les comptes présents sont sanctionnés tout de suite, les autres à leur arrivée. | Toutes |
| “**Présents tout de suite, les autres à l'arrivée**” | Les comptes présents sont bannis aussitôt, les comptes absents le sont s'ils rejoignent le serveur pendant le ban. | Bannissement |
| “**Piège**” | Seul le compte visé est sanctionné. Un autre compte du groupe qui arrive ou écrit pendant la sanction est pris pour contournement et reçoit la [sanction de contournement](#evasion). | Toutes sauf l'expulsion |
| “**Désactivé**” | La sanction ne vise que le compte choisi. | Toutes |

### Sanction de groupe {#group-sanction}

Quand une sanction s'étend à plusieurs comptes, l'historique ([`/sanctions`](./sanctions.mdx#search), `/modview`) affiche **une seule sanction de groupe**, par exemple “**Bannissement de groupe**”. Elle liste les comptes concernés (“**Comptes**”) avec l'état de chacun.

- Annuler, supprimer ou modifier (raison, durée) la sanction de groupe agit sur tous les comptes à la fois.
- Chaque compte garde sa propre ligne, marquée “Fait partie de la sanction de groupe”. C'est la seule qu'il voit dans `/mes-sanctions`.

### Sanction de contournement {#evasion}

<SettingsPath to={['Modération', 'Doubles comptes', 'Sanction de contournement']} />

Elle s'applique à un compte lié pris en mode “**Piège**” : il arrive sur le serveur ou y écrit pendant la sanction de son groupe. Cliquez sur “**Modifier**”, puis choisissez la “**Sanction**” et, si besoin, sa “**Durée**” :

- “**Reste de la sanction**” *(par défaut)* : le compte partage la sanction du groupe jusqu'à sa fin, sans sanction à son nom.
- **Une sanction** (Bannissement, Expulsion, Mute, Emprisonnement ou Timeout) : elle est posée à son nom, avec sa propre durée, et vaut ensuite pour tout le groupe. Un mute ou un emprisonnement revient si le compte quitte le serveur puis le rejoint. Laissez la durée vide pour une sanction définitive (ex. : `1h`, `3j`, `2w`).

<SettingsModal name="altsEvasion" />

:::info
Un timeout demande toujours une durée, de 28 jours au plus. Le mute et l'emprisonnement demandent que leur [rôle](./sanctions.mdx#config) soit configuré.
:::

### Un seul compte par personne {#single-account}

<SettingsPath to={['Modération', 'Doubles comptes', 'Un seul compte par personne']} />

Cliquez sur “**Activer**” pour que seul le **compte principal** de chaque groupe circule sur le serveur. Les autres comptes sont mis en **quarantaine** avec le [rôle de jail](./sanctions.mdx#jail) (sanction “**Quarantaine**” dans l'historique). Ils en sortent d'eux-mêmes s'ils deviennent le compte principal ou s'ils sont retirés du groupe.

:::info
Ce réglage demande un [rôle Jail](./sanctions.mdx#jail). S'il n'y en a pas, une fenêtre vous propose “**Activer et configurer le jail**” : le réglage est activé, et les comptes secondaires sont mis en quarantaine dès que le rôle existe.
:::

Pour changer le compte principal d'un groupe, utilisez `/alt` avec l'un des comptes, puis le sélecteur “**Modifier un compte du groupe**”.

RaidProtect retient si un lien vient de votre équipe ou du bot (le [captcha](./captcha.md#activity-alts)). Confirmer à la main un lien posé par le bot en fait un lien de votre équipe, et un lien posé par votre équipe ne redevient jamais un lien du bot.

### Alertes de double compte {#alerts}

<SettingsPath to={['Modération', 'Doubles comptes', 'Alertes de double compte']} />

Votre équipe est alertée dans deux cas :

- **Au captcha**, quand un arrivant est probablement lié à un membre de votre serveur. Votre équipe choisit de lier ou non. Un lien posé d'office n'alerte pas.
- **À une sanction**, quand RaidProtect connaît des doubles comptes probables du membre sanctionné. Ils vous sont signalés dans la confirmation de la sanction ou par une alerte “**Double compte probable : … (membre sanctionné)**”.

Cliquez sur “**Seuils**” ou “**Salon et rôle**” pour régler ces alertes. Le récapitulatif de la ligne décrit chaque seuil et nomme le salon et le rôle.

**Seuils :**

| Réglage | Valeurs | Par défaut |
|---|---|---|
| “**Seuil d'alerte**” | “**Jamais**” (les doutes restent dans les logs du captcha), “**Faible**”, “**Probable**” ou “**Fort**” : la confiance dès laquelle l'équipe est alertée | Probable |
| “**Seuil de lien automatique**” | “**Probable**”, “**Fort**” ou “**Jamais d'office**” : la confiance dès laquelle le captcha lie seul. L'équipe et les groupes déjà formés ne sont jamais liés d'office | Fort |

Le seuil d'alerte reste strictement inférieur au seuil de lien automatique.

**Salon et rôle :**

- “**Salon d'alerte**” : facultatif. Sans salon choisi, les alertes vont dans le salon des [signalements](./reports.md), puis dans les logs du captcha, sans mention.
- “**Mention**” : un rôle, `@everyone` ou `@here`. Le rôle est prévenu au premier suspect, puis toutes les 5 alertes ou toutes les heures.
- “**Créer le salon**” et “**Créer le rôle**” : RaidProtect crée un salon #alertes-doubles-comptes, fermé à `@everyone`, et un rôle “Alertes doubles comptes”. Une case cochée l'emporte sur le salon ou le rôle sélectionné.

**Traiter une alerte :** chaque compte probable a sa ligne et son menu « ... ». Choisissez “**Lier**” ou “**Gardé non lié**” pour un doute, “**Délier**” ou “**Gardé lié**” pour un lien posé d'office. Un choix remplace le menu par l'issue et le nom de qui a tranché ; l'alerte est traitée quand toutes ses lignes le sont.

## Questions fréquentes {#faq}

### Comment savoir si un membre a un double compte sur Discord ?

Avec le [captcha](./captcha.md#activity-alts) de RaidProtect, un arrivant probablement tenu par la même personne qu'un membre de votre serveur est signalé à votre équipe. Pour voir les comptes déjà liés à un membre, utilisez `/alt` avec sa mention ou son [identifiant](../guides/id.mdx).

### Comment empêcher un membre banni de revenir avec un autre compte ?

Liez ses comptes avec `/alt`. En mode “**Tout de suite**”, bannir l'un bannit aussi tous les autres, même ceux qui ne sont pas sur le serveur. L'extension des sanctions est réservée aux serveurs [Premium](/premium).

### Comment interdire les doubles comptes sur un serveur Discord ?

Activez [Un seul compte par personne](#single-account) : seul le compte principal de chaque groupe garde accès au serveur, les autres sont mis en quarantaine avec le rôle Jail. Le réglage agit sur les comptes liés, par votre équipe ou par le captcha.

### Les doubles comptes sont-ils partagés entre serveurs ?

Non. Les groupes sont propres à votre serveur et rien n'est partagé avec d'autres serveurs.

### RaidProtect utilise-t-il l'adresse IP pour repérer les doubles comptes ? {#ip}

Non. Nous ne récupérons jamais l'adresse IP : le bot ne la reçoit pas de Discord, et l'[Activity du captcha](./captcha.md#privacy) passe par le proxy de Discord, qui ne la transmet pas. Les doubles comptes sont liés par votre équipe avec `/alt`, ou repérés par la vérification de l'appareil, faite avec l'accord du membre. Un lien qui ne repose que sur l'appareil n'est jamais appliqué d'office : il est proposé à votre équipe. Pour en savoir plus, lisez notre article sur [le captcha et la vérification sur Discord](/learn/captcha-discord#alts).

### Que se passe-t-il quand je débannis l'un des comptes ?

Lever la sanction de l'un des comptes la lève pour tous les comptes du groupe.

### Puis-je lier un compte qui n'est pas sur mon serveur ?

Oui. Dans le panneau `/alt`, cliquez sur “**Lier un membre**” et saisissez son identifiant Discord.

### Qui peut utiliser /alt ?

Les membres qui ont la permission **Bannir des membres**.
