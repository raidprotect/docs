---
title: "Anti-raid Discord : protéger son serveur"
heading: "Anti-raid : bloquer les arrivées massives"
sidebar_label: Anti-raid
description: "L'anti-raid de RaidProtect détecte les vagues de comptes sur votre serveur Discord et les bloque automatiquement. Réglages, commandes et questions fréquentes."
keywords: ["attaque", "raid", "arrivées massives", "serveur attaqué", "protection contre les raids"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

Un [raid Discord](/learn/discord-raid), c'est une vague de comptes qui rejoignent votre serveur en quelques secondes pour le spammer ou harceler vos membres. L'**anti-raid** de RaidProtect repère cette vague et l'arrête tout seul, même quand aucun modérateur n'est connecté. Vous choisissez ce que le bot fait des arrivants : bloquer les invitations, les expulser ou les envoyer au [captcha](./captcha.md).

<RaidModeMockup />

<InBrief>

- <BotIcon name="AntiraidWhite" />**À quoi ça sert :** arrêter une arrivée massive de comptes, puis rouvrir le serveur une fois la vague passée.
- <BotIcon name="Time" />**Par défaut :** il se déclenche à 10 arrivées en 10 secondes et dure 5 minutes.
- <BotIcon name="Settings" />**Où le régler :** <SettingsPath to={['Arrivées', 'Auto RaidMode']} />

</InBrief>

## <BotIcon name="AntiraidWhite" />Comment fonctionne l'anti-raid ? {#raid-mode}

<Anchor id="working" />Pendant un raid, les comptes arrivent plus vite que vos modérateurs ne peuvent les bannir. RaidProtect ne les traite donc pas un par un : il passe le serveur en **mode raid**, qui agit sur toutes les arrivées à la fois.

1. **Il détecte la vague.** L'**Auto RaidMode** compte les arrivées sur 10 secondes. Au-dessus de votre seuil, il active le mode raid.
2. **Il bloque les arrivants.** Par défaut, Discord ferme les invitations. Vous pouvez choisir [une autre action](#action).
3. **Il traite la vague.** Les comptes déjà entrés sont expulsés, ou renvoyés derrière le captcha si vous avez choisi une action captcha.
4. **Il rouvre le serveur.** Le mode raid se coupe après la [durée choisie](#duration), 24 heures au maximum.

Un message dans votre salon de logs annonce chaque activation et chaque désactivation. Le [message de bienvenue](./onboarding.md#welcome-message) est mis en pause pendant ce temps, pour ne pas remplir le salon d'accueil.

## <BotIcon name="Settings" />Configurer l'anti-raid automatique {#config}

1. Faites la [commande `/settings`](../setup.md#settings).
2. Ouvrez l'onglet “**Arrivées**”.
3. Cliquez sur “**Configurer**” à côté de “**Auto RaidMode**”.
4. Activez-le avec l'interrupteur en haut à droite.

Tous les réglages ci-dessous sont sur cet écran. RaidProtect a besoin de la permission **Gérer le serveur**.

<Settings start="antiraid" />

### Nombre d'arrivées {#threshold}

<SettingsPath to={['Arrivées', 'Auto RaidMode', 'Nombre de membres / 10 secondes']} />

Choisissez 10, 15, 20 ou 30 membres en 10 secondes, ou une “**Valeur personnalisée**”. Entre 10 et 20 convient à la plupart des serveurs. Si beaucoup de membres arrivent souvent en même temps chez vous, montez ce nombre : sinon, une simple annonce ou un partenariat peut déclencher le mode raid sans qu'il y ait de raid (un faux positif).

### Durée {#duration}

<SettingsPath to={['Arrivées', 'Auto RaidMode', 'Durée avant désactivation']} />

Choisissez 1, 2, 5 ou 10 minutes, ou une “**Valeur personnalisée**” de 10 secondes à 24 heures (par exemple `5m 30s`). Par défaut, le mode raid dure 5 minutes.

### Action pendant le raid {#action}

<SettingsPath to={['Arrivées', 'Auto RaidMode', 'Action pendant le raid']} />

| Action | Ce qui arrive aux nouveaux comptes | Disponibilité |
|---|---|---|
| “**Bloquer les invitations**” (par défaut) | Discord ferme les invitations du serveur, personne n'entre. | Gratuit, communauté requise |
| “**Expulser les arrivants**” | Chaque arrivant est expulsé, avec un message privé qui l'invite à revenir après le raid. | <PremiumTag /> |
| “**Envoyer au captcha**” | Les arrivants doivent réussir le captcha pour entrer. | Gratuit, captcha actif requis |
| “**Captcha gelé pendant le raid**” | Les arrivants attendent la fin de la vague avant de passer le captcha. | Gratuit, captcha actif requis |

:::warning
“**Bloquer les invitations**” demande les fonctions communautaires de Discord. [Vérifiez que la communauté est activée sur votre serveur.](../guides/community.md) Les autres actions fonctionnent sans.

Si vous choisissez une action captcha alors que le captcha n'est pas utilisable, RaidProtect expulse la vague puis bloque les invitations.
:::

:::tip
Avec une action captcha, réglez le [déclenchement du captcha](./captcha.md#trigger) sur **Automatique** : vos nouveaux membres ne le passent alors que pendant un raid.
:::

#### Expulser les arrivants <span className="badge-premium">Premium</span> {#kick-mode}

<PremiumCard only compact>

L'action “**Expulser les arrivants**” fonctionne sans la communauté Discord. Elle remplace l'ancien interrupteur “**Mode expulsion**”. Si le Premium expire, l'action repasse à “**Bloquer les invitations**”.

</PremiumCard>

### Fermer les MP pendant un raid {#close-dm}

<SettingsPath to={['Arrivées', 'Auto RaidMode', 'Fermer les MP']} />

Les raideurs profitent souvent de leur passage pour envoyer des [arnaques](/learn/token-grabber) et du phishing à vos membres en message privé. Avec cette option, les MP entre membres du serveur se ferment dès que l'Auto RaidMode s'active, et reprennent leur réglage précédent à la fin.

Elle ne s'applique qu'avec l'action “**Bloquer les invitations**”. Pour fermer les MP en permanence, utilisez la [Fermeture des MP](./dm-lock.mdx).

## <BotIcon name="Alert" />Activer ou arrêter le mode raid à la main {#enable}

Vous voyez un raid commencer sous le seuil, ou vous attendez une attaque ? N'attendez pas la détection.

<Command name="/raidmode [status] [duration]" />

- **Sans option**, la commande affiche l'état du mode raid, avec un bouton pour l'activer ou l'arrêter.
- <Anchor id="disable" />**`[status]`** : `True` pour l'activer, `False` pour l'arrêter.
- **`[duration]`** : par exemple `30m` ou `2h`, 24 heures au maximum. Sans durée, celle de l'Auto RaidMode s'applique.

Le mode raid manuel applique la même [action](#action) que l'Auto RaidMode. La commande est aussi [utilisable par préfixe](../guides/prefix.md).

Pour fermer le serveur aux nouveaux membres plus de 24 heures, utilisez plutôt la [Fermeture des Jointures](./join-lock.mdx) avec `/joinlock`.

## <BotIcon name="User" />Laisser entrer un membre pendant un raid {#bypass-raid}

Vous attendez quelqu'un de confiance ? Donnez-lui 10 minutes pour rejoindre le serveur sans être expulsé.

<Command name="/bypass raid [utilisateur]" />

Remplacez `[utilisateur]` par son [identifiant](../guides/id.mdx). Sans utilisateur, la commande affiche la liste des membres autorisés, 7 au plus en même temps.

:::warning
Cette commande ne sert qu'avec l'action “**Expulser les arrivants**”. Si les invitations sont bloquées, Discord ne laisse entrer personne. Avec une action captcha, utilisez le [bypass du captcha](./captcha.md#bypass).
:::

## <BotIcon name="Calendar" />Refuser les comptes trop récents {#minage}

Les raids utilisent souvent des comptes créés le jour même. Vous pouvez les refuser toute l'année, pas seulement pendant une vague.

<FeatureCard icon="Calendar" title="Âge minimum du compte" to="/docs/features/onboarding#minage">

Choisissez l'âge requis et ce qui arrive aux comptes trop jeunes : expulsion, quarantaine jusqu'à l'âge requis, ou attente derrière le captcha.

</FeatureCard>

### Autoriser un compte récent {#bypass-minage}

<Command name="/bypass minage [utilisateur]" />

Tout est expliqué dans le [bypass de l'âge minimum](./onboarding.md#bypass-minage).

## Questions fréquentes {#faq}

### Mon serveur Discord se fait raid, que faire ?

Activez tout de suite le mode raid avec `/raidmode` pour arrêter les arrivées. Si les raideurs déjà entrés spamment, verrouillez les salons visés avec [`/lock`](./channel-lock.md), ou passez le [DISCON](./discon.md) au niveau 1 pour retirer à `@everyone` le droit d'écrire. Une fois le calme revenu, bannissez les comptes restants et réparez les salons ou les rôles touchés avec les [sauvegardes](./backup.md).

### Comment protéger son serveur Discord contre les raids ?

Activez l'Auto RaidMode, exigez un [âge minimum du compte](./onboarding.md#minage) et ajoutez un [captcha](./captcha.md) à l'entrée. L'[anti-spam](./anti-spam.mdx) s'occupe des messages de ceux qui passent quand même.

### L'anti-raid de RaidProtect est-il gratuit ?

Oui. La détection automatique, la commande `/raidmode`, le blocage des invitations et les deux actions captcha sont gratuits. Seule l'action “**Expulser les arrivants**” est réservée aux serveurs [Premium](/premium).

### Le mode raid s'est activé sans raid, comment l'éviter ?

Beaucoup de membres sont arrivés en même temps, par exemple après une annonce. Arrêtez-le avec `/raidmode`, puis augmentez le [nombre d'arrivées](#threshold) dans les réglages de l'Auto RaidMode.

### Quelle est la différence entre l'anti-raid et l'anti-spam ?

L'anti-raid surveille les **arrivées** : il arrête une vague de comptes qui rejoignent le serveur. L'[anti-spam](./anti-spam.mdx) surveille les **messages** : il sanctionne un membre qui en envoie trop.

### Le mode raid s'active-t-il automatiquement ?

Oui. Par défaut, nous activons le mode raid dès que 10 utilisateurs rejoignent votre serveur en 10 secondes. Ce seuil est configurable dans les réglages de l'Auto RaidMode.

### Que fait le mode raid aux nouveaux arrivants ?

Cela dépend de l'action choisie : bloquer les invitations (par défaut), expulser les arrivants ([Premium](/premium)), les envoyer au captcha, ou les faire attendre derrière un captcha gelé jusqu'à la fin de la vague.

### Comment activer le mode raid manuellement ?

Un utilisateur disposant de la permission d'expulsion exécute la commande `/raidmode`. Un message est alors publié dans le salon de logs pour signaler l'activation, et l'action choisie s'applique aux arrivants.

### Le mode raid se désactive-t-il tout seul ?

Oui. Il se coupe après la durée choisie dans `/raidmode`, ou à défaut après la durée de l'Auto RaidMode (5 minutes par défaut, 24 heures maximum). Vous pouvez l'arrêter plus tôt avec la même commande.

### Faut-il activer la communauté Discord ?

Seulement pour l'action “**Bloquer les invitations**”, qui utilise la fermeture des invitations de Discord. Les actions “**Expulser les arrivants**”, “**Envoyer au captcha**” et “**Captcha gelé pendant le raid**” fonctionnent sans.

### Peut-on laisser un membre légitime rejoindre pendant un raid ?

Oui, avec la commande `/bypass raid [utilisateur]` quand l'action est “**Expulser les arrivants**” : le membre dispose alors de 10 minutes pour rejoindre sans être expulsé (7 utilisateurs bypass maximum en même temps). Avec les actions captcha, utilisez `/bypass captcha [utilisateur]`.
