---
title: "Verrouiller un salon Discord : /lock et /unlock"
heading: "Verrouiller un salon ou une catégorie"
sidebar_label: Verrouillage de salons
description: "Verrouillez un salon Discord ou une catégorie entière avec /lock : plus personne n'y écrit, le temps que vous choisissez ou jusqu'à /unlock."
keywords: ["interdire d'écrire", "bloquer un salon", "fermer un salon", "lock", "unlock", "verrouiller"]
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : masquée pour le moment */}

Une dispute qui s'envenime, du spam, une annonce à laisser visible ? Avec `/lock`, vous verrouillez un salon Discord : les membres peuvent toujours le lire, mais plus y écrire. Il se rouvre avec `/unlock`, ou tout seul après la durée de votre choix.

<InBrief>

- <BotIcon name="Locking" />**À quoi ça sert :** empêcher les membres d'écrire dans un salon ou une catégorie, le temps de ramener le calme.
- <BotIcon name="Time" />**Par défaut :** le salon reste verrouillé jusqu'à `/unlock`, sauf si vous donnez une durée.
- <BotIcon name="SupportsCommand" />**Les commandes :** `/lock` et `/unlock`

</InBrief>

## <BotIcon name="Locking" />Verrouiller un salon {#lock}

<Command name="/lock [#salon] [durée] [raison] [--silent]" />

RaidProtect retire au rôle `@everyone` la permission d'envoyer des messages dans le salon et dans ses fils.

- **`[#salon]`** : la mention ou l'[identifiant](../guides/id.mdx) du salon. Sans salon, nous verrouillons celui où vous faites la commande.
- **`[durée]`** : le salon se [déverrouille tout seul](#lock-duration) après ce délai.
- **`[raison]`** : pourquoi le salon est verrouillé (*nettoyage du chat*, *annonce importante*…).
- **`--silent`** : rien n'est annoncé dans le salon, vous seul recevez la confirmation.

La commande accepte les salons textuels, d'annonces, vocaux, forums, médias, de conférence et les catégories, mais pas les fils. Un même salon ne peut être verrouillé qu'une fois toutes les 10 minutes.

:::warning
`/lock` n'agit que sur `@everyone`. Si un rôle que tout le monde possède a la permission explicite d'écrire dans ce salon, ses membres pourront toujours discuter : retirez-lui cette permission.

Pour les rôles de votre équipe, au contraire, cette permission est utile : le staff garde la parole pendant un `/lock`. L'[audit](./audit.md) ne la signale plus comme redondante.
:::

### Verrouillage temporaire {#lock-duration}

Ajoutez une `[durée]`, par exemple `15m`, `1h` ou `2d`, et RaidProtect **déverrouille le salon automatiquement**. Vous n'avez pas à y penser. La durée ne peut pas dépasser la durée maximale d'une sanction.

### Verrouiller une catégorie {#lock-category}

Donnez une catégorie à la place du salon : tous ses salons visibles (hors fils) sont verrouillés en une fois, et `/unlock` sur la catégorie les déverrouille ensemble.

Un salon déjà fermé à l'écriture (règles, annonces) est laissé tel quel, au verrouillage comme au déverrouillage. Quand un verrouillage temporaire de catégorie expire, une seule ligne de log nomme la catégorie et le nombre de salons déverrouillés.

## <BotIcon name="Key" />Déverrouiller un salon {#unlock}

<Command name="/unlock [#salon] [raison] [--silent]" />

RaidProtect rend à `@everyone` les permissions d'envoyer des messages telles qu'elles étaient avant le verrouillage. Vous pouvez donner une `[raison]` (*discussion rouverte*, *annonce terminée*…). Avec `--silent`, rien n'est annoncé dans le salon.

`/lock` et `/unlock` sont aussi [utilisables par préfixe](../guides/prefix.md). Pour modifier les permissions du salon, RaidProtect a besoin de “**Gérer les salons**” et “**Gérer les rôles**”.

## <BotIcon name="Settings" />Afficher un cadenas dans le nom du salon {#config}

Avec cette option, `/lock` renomme le salon en `🔒-nom-du-salon` et `/unlock` retire le cadenas. Vos membres voient l'état du salon directement dans la liste. Elle est **désactivée par défaut**.

1. Faites la [commande `/settings`](../setup.md#settings).
2. Ouvrez l'onglet “**Utilitaires**”.
3. Cliquez sur “**Activer**” (ou “**Désactiver**”) à côté de “**Verrouillage de salon**”.

<Settings start="home:utilities" />

Le renommage demande la permission “**Gérer les salons**”.

## Questions fréquentes {#faq}

### Comment verrouiller un salon sur Discord ?

Tapez `/lock` dans le salon à fermer, ou `/lock #salon` depuis un autre salon. Les membres ne peuvent plus y écrire jusqu'à ce que vous fassiez `/unlock`. Il faut la permission “**Gérer les messages**”.

### Comment verrouiller un salon Discord temporairement ?

Ajoutez une durée à la commande, par exemple `/lock #général 1h`. RaidProtect déverrouille le salon tout seul à la fin.

### Peut-on verrouiller un autre salon que celui où l'on se trouve ?

Oui, indiquez le salon en premier argument : `/lock #général 30m Raid en cours`.

### Comment verrouiller plusieurs salons à la fois ?

Rangez-les dans une catégorie et verrouillez la catégorie avec `/lock` : tous ses salons visibles sont verrouillés en une fois. Pour couper la parole sur tout le serveur pendant une attaque, passez plutôt le [DISCON](./discon.md) au niveau 1.

### Pourquoi certains membres peuvent-ils encore écrire dans un salon verrouillé ?

Le verrouillage ne retire la parole qu'au rôle `@everyone`. Un rôle qui a une permission explicite d'écrire dans ce salon la garde.

### Comment ajouter un cadenas au nom des salons verrouillés ?

Dans `/settings`, onglet Utilitaires, activez “Verrouillage de salon”. L'option est désactivée par défaut.
