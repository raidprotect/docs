---
title: "Changer la langue de RaidProtect"
sidebar_label: Langue
description: "Changez la langue de RaidProtect sur votre serveur Discord : 30 langues, dont le français, ou celle de votre serveur suivie automatiquement."
keywords: ["traduire", "anglais", "français", "changer de langue"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect parle toutes les langues de Discord. Vous choisissez celle que vos membres voient dans ses messages publics, ou vous le laissez suivre la langue de votre serveur.

- **Messages publics** (logs, captcha, signalements…) : ils s'affichent dans la langue choisie pour le serveur.
- **Messages privés ou temporaires** : ils s'affichent dans la langue de la personne qui utilise le bot, qu'elle peut [choisir elle-même](#me).

## <BotIcon name="Settings" />Changer la langue du bot {#change}

1. Faites la [commande `/settings`](./setup.md#settings).
2. Dans l'onglet “**Général**”, cliquez sur “**Modifier**” à côté de “**Langue**”.
3. Choisissez la langue souhaitée, puis validez. Les langues à alphabet latin sont dans la première liste, les autres dans la seconde, “**Autres langues**”.

<SettingsModal name="lang" />

Le changement est immédiat et apparaît dans les logs du serveur.

### Suivre la langue du serveur {#follow}

La première option, “**Suivre la langue du serveur**”, reprend la langue principale définie dans les paramètres Communauté de Discord. C'est le réglage par défaut.

## <BotIcon name="User" />Choisir la langue de vos réponses {#me}

<Command name="/me" />

Par défaut, RaidProtect vous répond dans la langue de votre application Discord. Pour en changer, faites `/me` et choisissez une langue dans la liste. Elle s'applique à vos réponses sur tous les serveurs, et ne change rien pour les autres membres.

Pour revenir au réglage de départ, choisissez “**Suivre la langue de Discord**”.

## <BotIcon name="Language" />Langues disponibles {#supported}

| Liste | Langues |
|---|---|
| **Alphabet latin** | Français, anglais, espagnol, allemand, portugais brésilien, italien, turc, vietnamien, indonésien, tchèque, danois, croate, lituanien, hongrois, néerlandais, norvégien, polonais, roumain, finnois, suédois |
| “**Autres langues**” | Japonais, chinois simplifié, chinois traditionnel, coréen, russe, ukrainien, bulgare, grec, hindi, thaï |

Un membre qui utilise l'anglais britannique ou l'espagnol d'Amérique latine reçoit l'anglais ou l'espagnol.

Il manque une langue ? [Suggérez-la ou votez](https://suggestions.raidprotect.bot) pour celles déjà proposées.

## Questions fréquentes {#faq}

### Comment mettre RaidProtect en français ?

Dans `/settings`, onglet “**Général**”, cliquez sur “**Modifier**” à côté de “**Langue**”, puis choisissez le français. Vous pouvez aussi choisir la langue pendant l'installation, avec `/setup`.

### Pourquoi le bot me répond-il dans une autre langue que celle du serveur ?

Les réponses privées ou temporaires s'affichent dans la langue de la personne qui utilise le bot, pas dans celle du serveur. Seuls les messages publics suivent la langue choisie dans `/settings`. Pour choisir la vôtre, faites [`/me`](#me).
