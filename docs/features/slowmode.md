---
title: "Slowmode automatique Discord : ralentir un salon"
heading: "Slowmode préventif : ralentir un salon qui s'emballe"
sidebar_label: Slowmode préventif
description: "Le slowmode préventif règle tout seul le mode lent de vos salons Discord : il monte quand les messages s'enchaînent trop vite et redescend au calme."
keywords: ["mode lent", "ralentir", "trop de messages", "salon trop rapide"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Une annonce, un live, un afflux de nouveaux membres ou un début de [raid](/learn/discord-raid), et le salon défile trop vite pour être lu. Le **slowmode préventif** de RaidProtect ajuste alors automatiquement le [mode lent](./moderation.mdx#slowmode) de vos salons Discord : il monte quand un salon s'emballe et redescend quand il se calme. Vos modérateurs n'ont plus à le régler à la main.

<PremiumCard only />

<InBrief>

- <BotIcon name="Time" />**À quoi ça sert :** garder un salon lisible quand beaucoup de messages arrivent, sans sanctionner personne.
- <BotIcon name="Filter" />**Par défaut :** 30 messages par minute, avec un mode lent entre 0 seconde et 2 minutes.
- <BotIcon name="Settings" />**Où le régler :** <SettingsPath to={['Protection', 'Slowmode préventif']} />

</InBrief>

## <BotIcon name="Time" />Comment fonctionne le slowmode préventif ? {#working}

Un mode lent fixe gêne tout le monde quand le salon est calme, et peut ne pas suffire quand il s'emballe. RaidProtect l'adapte donc au nombre de messages réellement envoyés.

1. **Vous fixez un débit.** Pour chaque salon régulé, vous choisissez combien de messages par minute il peut recevoir (30 par défaut).
2. **Le mode lent monte.** Dès que le salon dépasse ce débit, nous augmentons tout de suite le délai entre deux messages d'un même membre.
3. **Il redescend.** Quand le salon se calme, le mode lent revient peu à peu vers le minimum.

Le mode lent reste toujours entre le **slowmode minimum** et le **slowmode maximum** que vous avez fixés pour le salon. Dans le journal d'audit de Discord, chaque changement porte le motif « Slowmode automatique ».

## <BotIcon name="Settings" />Configurer le slowmode préventif {#config}

### Ajouter un salon régulé {#add}

1. Faites la [commande `/settings`](../setup.md#settings).
2. Ouvrez l'onglet “**Protection**”.
3. Cliquez sur “**Configurer**” à côté de “**Slowmode préventif**”.
4. Cliquez sur “**Ajouter**” à côté d'un emplacement libre.
5. Choisissez le salon : textuel, d'annonces, vocal ou de conférence.

<Settings start="slowmode" />

Vous pouvez réguler **6 salons** par serveur. Pour un salon vocal, le mode lent s'applique à son salon textuel intégré.

:::warning Permission requise
RaidProtect doit avoir la permission `Gérer les salons` dans chaque salon régulé.
:::

### Régler un salon {#channel}

<SettingsPath to={['Protection', 'Slowmode préventif']} />

Cliquez sur “**Modifier**” à côté du salon, puis choisissez le “**Débit de messages**”, le “**Slowmode minimum**” et le “**Slowmode maximum**”.

<Settings start="slowmodeChannel" />

| Réglage | Valeurs proposées | Par défaut |
|---|---|---|
| **Débit de messages** | de 5 à 120 messages par minute | 30 messages / min |
| **Slowmode minimum** | de 0 à 10 secondes | 0 seconde (aucun minimum) |
| **Slowmode maximum** | de 5 secondes à 10 minutes | 2 minutes |

Pour une valeur qui n'est pas dans la liste, cliquez sur “**Personnaliser**” et saisissez vos propres valeurs (par exemple `40` messages par minute, un minimum de `0s`, un maximum de `2m 30s`). Le mode lent ne peut pas dépasser 6 heures, la limite de Discord.

<SettingsModal name="slowmodeCustom" />

Depuis l'écran d'un salon, vous pouvez aussi :

- **couper ou relancer la régulation** avec l'interrupteur en haut à droite. La couper remet le mode lent du salon à 0 ;
- **recopier ces réglages** sur tous vos salons régulés avec “**Appliquer à tous les salons régulés**” ;
- **libérer l'emplacement** avec “**Supprimer**”.

## <BotIcon name="ChannelText" />Régler le mode lent à la main avec /slowmode {#manual}

Si un modérateur utilise la [commande `/slowmode`](./moderation.mdx#slowmode) sur un salon régulé, sa valeur est appliquée et la **régulation automatique est désactivée** pour ce salon. Un message le signale. Pour la relancer, réactivez-la depuis l'écran du salon dans `/settings`.

## Questions fréquentes {#faq}

### Comment mettre un slowmode automatique sur Discord ?

Avec un serveur [Premium](/premium), ouvrez `/settings`, onglet “**Protection**”, puis “**Slowmode préventif**”, et [ajoutez un salon](#add). RaidProtect ajuste ensuite le mode lent selon le nombre de messages par minute.

### Le slowmode préventif est-il gratuit ?

Non, il est réservé aux serveurs [Premium](/premium). La [commande `/slowmode`](./moderation.mdx#slowmode), qui règle le mode lent d'un salon à la main, n'est pas concernée.

### Quelle est la durée maximale du slowmode sur Discord ?

6 heures entre deux messages : c'est la limite de Discord. Avec le slowmode préventif, vous choisissez le maximum de chaque salon, 2 minutes par défaut.

### Quelle différence entre le slowmode préventif et l'anti-spam ?

L'[anti-spam](./anti-spam.mdx) sanctionne les membres qui spamment. Le slowmode préventif ne sanctionne personne : il ralentit tout un salon quand le débit global devient trop élevé, pour garder une discussion lisible.

### Combien de salons peut-on réguler ?

Jusqu'à 6 salons par serveur, avec chacun son débit de messages, son minimum et son maximum.

### Que se passe-t-il si je règle le mode lent à la main ?

La commande `/slowmode` applique votre valeur et désactive la régulation automatique de ce salon. Vous pouvez la réactiver dans `/settings`, onglet “**Protection**”, “**Slowmode préventif**”.
