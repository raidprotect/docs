---
title: "Anti-scam Discord : bloquer les images d'arnaque"
heading: "Bloquer les images d'arnaque avec ScamLens"
sidebar_label: Images d'arnaque
description: "ScamLens, l'anti-scam de RaidProtect, supprime les images d'arnaque de votre serveur Discord et sanctionne les comptes piratés. Actif par défaut."
keywords: ["arnaque", "scam", "fausse image", "faux giveaway", "MrBeast", "crypto", "casino", "phishing", "photo"]
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Un membre de votre serveur Discord poste soudain un faux giveaway ou une promotion de casino : c'est souvent un [compte piraté](/learn/token-grabber) qui diffuse une arnaque. **ScamLens**, l'anti-scam de RaidProtect, analyse les images postées, supprime les **images d'arnaque** connues et sanctionne le compte qui les a envoyées.

<AntiScamMockup />

<InBrief>

- <BotIcon name="ScamLens" />**À quoi ça sert :** retirer les images d'[arnaque](/learn/discord-scams) (crypto, faux giveaways, fausses promotions de casinos) avant qu'un membre ne se fasse piéger.
- <BotIcon name="Time" />**Par défaut :** actif dès que RaidProtect arrive sur votre serveur, sans rien configurer.
- <BotIcon name="Settings" />**Où le régler :** <SettingsPath to={['Protection', 'Automod', 'Images']} />

</InBrief>

## <BotIcon name="ScamLens" />Comment ça marche ? {#working}

ScamLens compare chaque image postée aux arnaques connues. Les images ajoutées à un message en le modifiant sont analysées comme celles d'un nouveau message.

La suite dépend du résultat :

| Résultat | Message | Auteur |
|---|---|---|
| **Correspondance certaine** | Supprimé immédiatement | Sanctionné. Le log de sanction précise le salon touché. |
| **Correspondance incertaine** | Supprimé par précaution | Pas de sanction immédiate : [votre équipe tranche](#incident). |
| **Arnaque confirmée plus tard** | Supprimé à ce moment-là | Pas de sanction automatique : [votre équipe tranche](#confirmed-later). |

Le motif de sanction est « Arnaque (Images Crypto) détectée ». Sur un serveur <PremiumTag />, le membre sanctionné reçoit aussi un message privé.

Le texte des messages ne sert pas à reconnaître une arnaque. Il sert seulement à retrouver les copies d'un message d'arnaque modifié : le même texte posté par le même auteur dans d'autres salons est supprimé avec lui.

ScamLens ne s'occupe que des **images**. Les autres types de spam sont gérés par l'[Anti-spam](./anti-spam.mdx) et le [HoneyPot](./honeypot.md).

### Correspondance incertaine {#incident}

Les messages supprimés par précaution d'un même membre forment un **incident**, décrit dans un seul log de modération. Il part une minute après le premier message, sauf si le membre a été sanctionné entre-temps. Il se complète ensuite à chaque nouveau message : salons touchés, images masquées en spoiler.

Les boutons “**Sanctionner**” et “**Ignorer**” du log laissent votre équipe trancher, avec la permission `Exclure temporairement`. Si ScamLens confirme l'arnaque dans les 15 minutes qui suivent le dernier message, la sanction est appliquée d'elle-même et notée dans le log.

### Arnaque confirmée plus tard {#confirmed-later}

RaidProtect supprime le message mais ne sanctionne pas de lui-même. Une carte dans vos logs de modération indique la sanction prévue, avec les boutons “**Sanctionner**” et “**Ignorer**”. Il faut la permission `Exclure temporairement` pour trancher. Passé 24 heures après l'envoi, aucune carte n'est envoyée.

## <BotIcon name="Settings" />Configurer ScamLens {#config}

ScamLens est l'un des filtres de l'[Automod](./automod.md). Il se règle sur l'écran “**Filtre d'images**”.

1. Faites la [commande `/settings`](../setup.md#settings).
2. Ouvrez l'onglet “**Protection**”.
3. Cliquez sur “**Configurer**” à côté de “**Automod**”.
4. Cliquez sur “**Configurer**” à côté de “**Images**”.

<Settings start="imageFilter" />

### Activer ou désactiver ScamLens {#toggle}

Sur l'écran “**Filtre d'images**”, cliquez sur “**Désactiver**” (ou “**Activer**”) en haut à droite. Chaque changement est consigné dans vos logs.

### Choisir la sanction et sa durée {#sanction}

| Sélecteur | Choix possibles | “**Par défaut**” |
|---|---|---|
| “**Sanction appliquée**” | Bannissement, Softban, Jail, Expulsion, Timeout ou Avertissement | La sanction de votre [HoneyPot](./honeypot.md#sanction) s'il est actif, sinon une exclusion temporaire (Timeout) |
| “**Durée de la sanction**” | 5 minutes, 1 heure, 1 jour ou “**Valeur personnalisée**” (par exemple `30m`, `2h`, `7d`) | La durée de votre HoneyPot s'il est actif, sinon **1 jour** |

Une durée choisie ici est propre à ScamLens, indépendante de l'Anti-spam et du HoneyPot. Elle s'applique aussi aux sanctions arrivées plus tard.

- Un **Jail** sans rôle configuré devient un **Timeout**.
- Si votre serveur a un [rôle Mute](./sanctions.mdx#mute), un timeout plus long que votre [seuil de mute](./sanctions.mdx#mute-threshold) passe par ce rôle.
- Le message public qui annonce la sanction suit le réglage “**Message public de sanction**” de l'[Anti-spam](./anti-spam.mdx#public-message), désactivable en <PremiumTag />.

## <BotIcon name="Custom" />Catalogue d'images <span className="badge-premium">Premium</span> {#catalog}

Le catalogue global « Crypto Scam », géré par nos soins, est appliqué sur tous les serveurs.

<PremiumCard only compact>

En plus de ce catalogue, vous pouvez bloquer **vos propres images**, quel que soit leur contenu : captures de faux Nitro, visuels d'un scam qui cible votre communauté, images interdites sur votre serveur…

**Limites :** 2 listes par serveur, 10 images par envoi.

</PremiumCard>

### Créer une liste {#lists}

<SettingsPath to={['Protection', 'Automod', 'Images', "Catalogue d'images"]} />

1. Cliquez sur “**Créer une liste**” et donnez-lui un nom.
2. Choisissez le “**Salon de vérification**” de la liste.
3. Cliquez sur “**Ajouter des images**” et envoyez jusqu'à 10 images. Le résultat indique les images ajoutées, les variantes rattachées, les doublons ignorés et les images refusées.

Les images d'une liste sont supprimées dès qu'elles réapparaissent sur votre serveur, et leur auteur reçoit la [sanction du filtre](#sanction), ou [celle de la liste](#list-sanction) si vous lui en avez donné une. Le motif de la sanction nomme la liste (« Image de la liste « _nom_ » »). Sans sanction, la suppression est notée dans vos logs de modération, avec le salon et la liste.

### Sanction d'une liste {#list-sanction}

Chaque liste a son propre écran. Cliquez sur “**Régler**” à côté de la liste, puis choisissez “**Sanction de cette liste**” et, si besoin, sa durée. “**Comme le filtre**” (par défaut) garde la sanction du filtre Images.

### Supprimer une liste {#delete-list}

Sur l'écran de la liste, “**Supprimer la liste**” l'efface après confirmation. C'est définitif : ses images de référence ne sont plus détectées et sa sanction propre disparaît. Les sanctions déjà posées restent. Une liste créée en Premium se supprime même une fois l'abonnement terminé.

### Salon de vérification {#review}

Quand une image ressemble à une image de votre liste sans correspondance certaine, nous la signalons dans le **salon de vérification** de la liste (« Vérification requise : liste … »), avec deux boutons :

- “**Confirmer, c'est interdit**” : l'image rejoint le catalogue, le message est supprimé et son auteur sanctionné.
- “**Écarter, c'est sain**” : cette image ne déclenchera plus de vérification.

Il faut la permission `Gérer le serveur` pour trancher. Sans salon de vérification, vous n'êtes pas prévenu des correspondances incertaines.

## <BotIcon name="Activity" />Transparence {#reports}

Chaque arnaque bloquée par ScamLens :

- apparaît dans les [récaps de Transparence](./transparency.md#recaps) de votre serveur (« X arnaques bloquées par ScamLens ») ;
- est comptée dans le compteur de comptes signalés du [HoneyPot](./honeypot.md) ;
- renforce la protection de **tous les serveurs** qui utilisent RaidProtect.

### Nos rapports mensuels {#recaps}

Chaque mois, nous publions la **[Météo des menaces](/blog/tags/threats)**, un bilan public de l'activité de ScamLens. Chiffres cumulés depuis le [lancement le 14 février 2026](/blog/scamlens-early-activation), sur l'ensemble des serveurs protégés par RaidProtect :

| Rapport | Images d'arnaque supprimées | Comptes piratés identifiés |
|---|---|---|
| [Bilan à 1 mois](/blog/scamlens-1-month-recap) *(mars 2026)* | 260 000 | 15 000 |
| [Avril 2026](/blog/threat-weather-april-2026) | 1 400 000 | 40 000 |
| [Mai 2026](/blog/threat-weather-may-2026) | 2 300 000 | 80 000 |
| [Juin 2026](/blog/threat-weather-june-2026) | 4 000 000 | 160 000 |

## Questions fréquentes {#faq}

### Comment bloquer les images d'arnaque sur Discord ?

Ajoutez RaidProtect à votre serveur : ScamLens est activé dès son arrivée. Il supprime les images d'arnaque connues et sanctionne le compte qui les poste, sans rien configurer.

### Pourquoi un membre de mon serveur poste-t-il des images de casino ou de crypto ?

Son compte est souvent [piraté](/learn/token-grabber) : quelqu'un d'autre l'utilise pour diffuser l'arnaque. ScamLens supprime ces images et [sanctionne le compte](#sanction).

### ScamLens est-il gratuit ?

Oui. La détection des images d'arnaque connues, la suppression et la sanction sont gratuites et actives par défaut. Seul le [catalogue d'images](#catalog), pour bloquer vos propres images, est réservé aux serveurs [Premium](/premium).

### Comment bloquer une image précise sur mon serveur Discord ?

Avec le [Premium](/premium), créez une [liste d'images](#lists) et ajoutez-y l'image. Elle est supprimée dès qu'elle réapparaît sur votre serveur, et son auteur reçoit la sanction de votre choix.

### Faut-il configurer ScamLens ?

Non. ScamLens est activé par défaut dès que RaidProtect arrive sur votre serveur. Vous êtes protégé immédiatement, sans rien configurer.

### ScamLens bloque-t-il autre chose que les images ?

Non, ScamLens ne s'occupe que des images. Par défaut, il bloque les images d'arnaque connues. Les serveurs Premium peuvent aussi y ajouter leurs propres images grâce au catalogue d'images. Les autres types de spam sont gérés par l'[Anti-spam](./anti-spam.mdx) et le [HoneyPot](./honeypot.md).

### Quelle sanction est appliquée à une image d'arnaque ?

Par défaut, ScamLens applique la sanction et la durée de votre [HoneyPot](./honeypot.md#sanction), ou un Timeout d'un jour si le HoneyPot n'est pas activé. Vous pouvez choisir une autre sanction et une autre durée dans `/settings`, onglet Protection, module Automod, écran Filtre d'images.

### Comment désactiver ScamLens ?

Dans `/settings`, onglet Protection, cliquez sur “**Configurer**” à côté d'Automod, puis à côté d'Images, et utilisez l'interrupteur en haut à droite de l'écran Filtre d'images.
