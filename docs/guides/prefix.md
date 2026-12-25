---
title: "Commandes par préfixe sur Discord"
sidebar_label: Commandes par messages
description: "Tapez ?ban ou ?mute dans un salon Discord : activez les commandes par préfixe de RaidProtect, choisissez le préfixe et réglez les permissions."
keywords: ["point d'exclamation", "sans slash", "anciennes commandes", "préfixe"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Vous préférez taper `?ban` dans un salon plutôt que de remplir une commande slash ? RaidProtect accepte aussi les commandes par préfixe sur Discord, appelées **commandes par messages** dans ses réglages.

<Anchor id="disabled" />Par défaut, elles sont désactivées et seules les commandes slash (`/`) fonctionnent. Celles-ci restent disponibles même avec un préfixe.

## <BotIcon name="Settings" />Choisir le préfixe {#config}

1. Faites la [commande `/settings`](../setup.md#settings).
2. Dans l'onglet “**Général**”, cliquez sur “**Modifier**” à côté de “**Commandes par messages**”.
3. Choisissez un préfixe dans la liste (`?`, `!`, `>` ou `$`), ou saisissez le vôtre dans “**Préfixe personnalisé**” (trois caractères au plus, prioritaire sur la liste).
4. Cochez “**Suppression à l'invocation**” si vous voulez que RaidProtect supprime le message qui contient la commande dès qu'il l'a lue.

Pour couper les commandes par messages, choisissez “**Désactivé**” dans la même liste.

<SettingsModal name="prefix" />

:::tip
Évitez un préfixe déjà utilisé par un autre bot de votre serveur : leurs commandes entreraient en conflit.
:::

## <BotIcon name="SupportsCommand" />Commandes disponibles avec un préfixe {#activated}

Le tableau utilise le préfixe `?` : remplacez-le par le vôtre. Les [règles d'écriture](../commands.mdx#prefix) (ordre des options, durée, raison) sont dans la liste des commandes.

| Commande | Autres noms |
|---|---|
| [`?raidmode`](../features/raid-mode.md) | |
| [`?joinlock`](../features/join-lock.mdx) | |
| [`?ban`](../features/moderation.mdx#ban) | |
| [`?tempban`](../features/moderation.mdx#tempban) | |
| [`?softban`](../features/moderation.mdx#softban) | |
| [`?unban`](../features/moderation.mdx#unban) | |
| [`?kick`](../features/moderation.mdx#kick) | |
| [`?mute`](../features/moderation.mdx#timeout) | `?timeout`, `?tempmute` |
| [`?unmute`](../features/moderation.mdx#untimeout) | `?untimeout`, `?untempmute` |
| [`?jail`](../features/moderation.mdx#jail) | |
| [`?tempjail`](../features/moderation.mdx#tempjail) | |
| [`?unjail`](../features/moderation.mdx#unjail) | |
| [`?warn`](../features/moderation.mdx#warn) | |
| [`?slowmode`](../features/moderation.mdx#slowmode) | `?slow` |
| [`?lock`](../features/channel-lock.md#lock) | |
| [`?unlock`](../features/channel-lock.md#unlock) | |
| [`?clear`](../features/moderation.mdx#clear) | `?clean` |
| [`?nick`](../features/moderation.mdx#nick) | `?nickname`, `?rename`, `?setnick` |
| [`?userinfo`](../features/utilities.mdx#userinfo) | `?ui` |
| [`?serverinfo`](../features/utilities.mdx#serverinfo) | `?ginfo` |
| [`?inviteinfo`](../features/utilities.mdx#inviteinfo) | `?ii` |

## <BotIcon name="Key" />Appliquer les permissions de commandes {#permissions}

Dans Discord, **Paramètres du serveur → Intégrations → RaidProtect** vous permet d'autoriser ou d'interdire chaque commande par rôle, membre ou salon. Mais Discord n'applique ces permissions qu'aux commandes slash.

Une option de RaidProtect les étend aux commandes par messages et aux sanctions du menu “**Sanctionner**” (clic droit sur un membre) :

<SettingsPath to={['Général', 'Permissions']} />

Cliquez sur “**Modifier**”, puis cochez “**Appliquer les permissions des intégrations**”.

<SettingsModal name="permissions" />

Un membre autorisé à utiliser `/ban` pourra alors bannir depuis le menu “**Sanctionner**”, et un membre à qui `/ban` est interdit ne pourra plus utiliser `?ban`. L'option est désactivée par défaut.

:::warning
Le menu **Intégrations** de Discord n'est disponible que sur l'application PC et Web, pas sur mobile.
:::

## Questions fréquentes {#faq}

### Comment écrire une commande avec un préfixe sur Discord ?

Tapez le préfixe, le nom de la commande, puis ses options dans l'ordre, sans leur nom. Par exemple, `?warn @membre tu as encore enfreint la règle 3 du serveur` : tout ce qui suit le membre devient la raison.

### Quelle est la différence entre une commande slash et une commande par préfixe ?

Avec une commande slash, Discord vous propose chaque option dans une interface : vous n'avez rien à mémoriser. Une commande par préfixe s'écrit dans un message classique : il faut connaître la syntaxe, mais elle est plus rapide au clavier.

### Toutes les commandes de RaidProtect marchent-elles avec un préfixe ?

Non, seulement celles du [tableau ci-dessus](#activated). Les autres, comme `/sanctions`, `/modview`, `/snipe` ou `/audit`, ne s'utilisent qu'en slash.
