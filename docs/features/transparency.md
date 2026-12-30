---
title: "Transparence de la modération sur Discord"
heading: "Transparence : montrer votre modération à vos membres"
sidebar_label: Transparence
description: "Montrez à vos membres comment votre serveur Discord est modéré : résumés réguliers, sanctions publiées dans un salon et commande /transparency."
keywords: ["sanctions publiques", "annoncer les bans", "montrer les sanctions"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

Sur un serveur Discord, vos membres ne voient pas ce que fait votre équipe de modération. La **Transparence** de RaidProtect le leur montre, sans que vous ayez à écrire de compte rendu.

<TransparencyMockup />

<InBrief>

- <BotIcon name="Search" />**À quoi ça sert :** montrer à vos membres combien de sanctions sont prises, lesquelles, et par qui si vous le souhaitez.
- <BotIcon name="Settings" />**Où le régler :** <SettingsPath to={['Modération', 'Transparence']} />

</InBrief>

## <BotIcon name="Info" />Comment fonctionne la Transparence ? {#working}

Elle a trois parties, que vous pouvez combiner :

| Partie | Ce que voient vos membres |
|---|---|
| [Récaps périodiques](#recaps) | Un résumé chiffré de la modération, publié à intervalle régulier dans un salon. |
| [Modlog public](#modlog) | Chaque action de modération, une par une, dans un salon. |
| [Commande `/transparency`](#command) | Le dernier rapport, affiché à la demande. |

## <BotIcon name="Settings" />Configurer la Transparence {#config}

1. Faites la [commande `/settings`](../setup.md#settings).
2. Ouvrez l'onglet “**Modération**”.
3. Cliquez sur “**Configurer**” à côté de “**Transparence**”.

L'écran vous donne accès aux “**Récaps périodiques**”, au “**Modlog public**” et à la bascule de la “**Commande /transparency**”.

<Settings start="transparency" />

## <BotIcon name="Calendar" />Récaps périodiques {#recaps}

Un récap est un résumé chiffré des actions de modération, publié automatiquement dans un salon à la fréquence choisie. Il contient :

- le **nombre total d'actions de modération** sur la période ;
- le détail par type de sanction (bannissements, softbans, expulsions, timeouts, mutes, emprisonnements, avertissements et autres actions) ;
- le nombre d'**arnaques bloquées par [ScamLens](./scam-images.md)** ;
- la répartition entre actions **automatiques** et actions **de l'équipe**.

### Créer un récap {#create-recap}

<SettingsPath to={['Modération', 'Transparence', 'Récaps périodiques']} />

1. Cliquez sur “**Ajouter**” à côté d'un emplacement libre.
2. L'écran du nouveau récap s'ouvre : réglez sa **fréquence**, son **salon** de publication, éventuellement un rôle à **mentionner**, puis cliquez sur “**Activer**” à droite du titre.

Pour revenir plus tard sur un récap, cliquez sur “**Modifier**” à côté de lui dans la liste.

<Settings start="recaps" />

Un nouveau récap est créé désactivé. Par défaut, il est hebdomadaire et publié vers 08:00 dans le salon du modlog public.

Les fréquences disponibles sont : **Hebdomadaire**, **Toutes les deux semaines**, **Mensuel**, **Trimestriel** et **Annuel**. Deux récaps de même fréquence ne peuvent pas être publiés dans le même salon.

Depuis l'écran d'un récap, vous pouvez aussi :

- “**Renommer**” le récap (laissez le champ vide pour reprendre le nom de la fréquence) ;
- régler son “**Horaire**” de publication (voir ci-dessous) ;
- cliquer sur “**Alimenter /transparency**” pour en faire la source de la [commande `/transparency`](#command) ;
- le “**Supprimer**”.

Vous avez droit à **1 récap**, ou **5** avec <PremiumTag /> (par exemple un récap hebdomadaire pour l'équipe et un récap mensuel public).

### Horaire de publication {#recap-schedule}

1. Sur l'écran d'un récap, cliquez sur “**Horaire**”.
2. Dans la fenêtre, choisissez l'“**Heure de publication**” (heure locale, de `00:00` à `23:00`).

<SettingsModal name="recapSchedule" />

| Version | Moment de publication |
|---|---|
| Gratuite | Dans une plage de 12 h à partir de l'heure choisie |
| <PremiumTag /> | Vers l'heure choisie, à 1 h près |

L'heure choisie suit le **fuseau horaire du serveur**, rappelé sous la ligne “**Horaire**”. Il se règle une seule fois pour tout le serveur :

<SettingsPath to={['Général', 'Fuseau horaire']} />

Cliquez sur “**Modifier**”, puis choisissez votre décalage dans “**Fuseau (UTC)**”, ou saisissez une “**Timezone personnalisée**” comme `Europe/Paris`, qui est prioritaire et gère l'heure d'été automatiquement.

<SettingsModal name="timezone" />

## <BotIcon name="Logs" />Modlog public {#modlog}

Le modlog public publie **chaque action de modération** dans un salon visible par vos membres, avec uniquement les informations que vous choisissez d'afficher.

<SettingsPath to={['Modération', 'Transparence', 'Modlog public']} />

1. Sélectionnez un salon, ou cliquez sur “**En créer un pour moi**” (RaidProtect crée le salon `public-modlog`, en lecture seule pour `@everyone`).
2. Dans “**Informations affichées**”, choisissez : “**Raison**”, “**Modérateur**”, “**Durée**”, “**Membre sanctionné**” (par défaut : Raison et Durée).
3. Dans “**Sanctions publiées**”, choisissez : “**Manuelles (équipe)**” et/ou “**Automatiques (RaidProtect)**” (par défaut : les deux).
4. Cliquez sur “**Activer**” à droite du titre de l'écran.

<Settings start="modlog" />

Lorsque l'action est automatique et que l'affichage du modérateur est activé, le modlog indique “RaidProtect” à la place du nom du modérateur.

Les messages du modlog ne notifient personne : ni le membre sanctionné ni le modérateur ne reçoivent de mention.

## <BotIcon name="Search" />La commande `/transparency` {#command}

<Command name="/transparency" />

N'importe quel membre peut l'utiliser pour consulter le **dernier rapport de transparence**, celui de la dernière période terminée. Il est seul à voir la réponse.

- La commande doit être activée avec la bascule “**Commande /transparency**” de l'écran Transparence.
- Si vous avez plusieurs récaps, le bouton “**Alimenter /transparency**” sur un récap le désigne comme la source utilisée par la commande. Ce récap est marqué d'une ⭐ dans la liste.

## Questions fréquentes {#faq}

### Comment montrer les sanctions à ses membres sur Discord ?

Activez le [modlog public](#modlog) : RaidProtect publie chaque action de modération dans le salon de votre choix, avec les informations que vous cochez. Pour ne montrer que des chiffres, programmez plutôt un [récap périodique](#recaps).

### La Transparence est-elle gratuite ?

Oui. La version gratuite comprend 1 récap, publié dans une plage de 12 heures. Le [Premium](/premium) permet d'en programmer 5, publiés à une heure près.

### Le membre sanctionné reçoit-il une notification du modlog public ?

Non. Les messages du modlog ne mentionnent ni le membre sanctionné ni le modérateur.

### Combien de récaps puis-je programmer ?

Un seul en version gratuite, jusqu'à cinq avec le [Premium](/premium).

### À quelle heure le récap est-il publié ?

À l'heure que vous choisissez, dans le fuseau horaire du serveur réglé dans l'onglet “**Général**” de `/settings`. En version gratuite, la publication a lieu dans une plage de 12 heures à partir de cette heure ; avec le Premium, à une heure près.

### Mes membres voient-ils qui les a sanctionnés ?

Seulement si vous cochez “**Modérateur**” dans les informations affichées du modlog public. Pour une action automatique, le modlog indique alors RaidProtect.
