---
title: "AutoMod Discord : filtrer liens, mots et images"
heading: "AutoMod : filtrer les liens, les mots et les images"
sidebar_label: Automod
description: "Bloquez les liens, les mots interdits, les invitations et les images d'arnaque sur votre serveur Discord, avec l'AutoMod réglé depuis RaidProtect."
keywords: ["insultes", "gros mots", "mots interdits", "injures", "filtre", "bloquer un mot", "bloquer les liens", "pub", "invitations Discord", "anti-lien"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Un lien d'[arnaque](/learn/discord-scams), une insulte ou une invitation vers un autre serveur peut être posté à toute heure, même quand aucun modérateur n'est là. L'**Automod** de RaidProtect retire ces contenus tout seul, avec ses propres filtres et ceux de l'**AutoMod de Discord**, réunis sur un même écran. Chaque filtre a sa propre sanction pour l'auteur du message.

<InBrief>

- <BotIcon name="Filter" />**À quoi ça sert :** bloquer les liens, les fichiers, les mots, les invitations et les pseudos dont vous ne voulez pas.
- <BotIcon name="ScamLens" />**Par défaut :** le filtre [Images](#images) est actif. Vous activez les autres selon vos besoins.
- <BotIcon name="Settings" />**Où le régler :** <SettingsPath to={['Protection', 'Automod']} />

</InBrief>

## <BotIcon name="Filter" />Comment fonctionne l'Automod ? {#working}

Deux outils portent presque le même nom :

- **L'AutoMod de Discord** est intégré à Discord. Il bloque le message **avant l'envoi** : personne ne le voit. RaidProtect crée et règle ses règles pour vous.
- **L'Automod de RaidProtect** est l'écran qui réunit tous les filtres. Pour ceux que Discord ne propose pas, RaidProtect lit le message et le supprime **juste après l'envoi**.

Voici les filtres, dans l'ordre où l'écran les affiche :

| Filtre | Ce qu'il vise | Qui l'applique |
| --- | --- | --- |
| [Images](#images) | Les images d'arnaque connues | RaidProtect |
| [Fichiers](#files) | Les extensions refusées, comme `.exe` | RaidProtect |
| [Liens](#links) | Tous les liens, ou seulement les dangereux | Discord pour le blocage, RaidProtect pour l'analyse |
| [Messages](#rules) | Les mots, les regex et les règles toutes prêtes | Discord, et RaidProtect avec le <PremiumTag /> |
| [Autres serveurs](#servers) | Les invitations, les messages transférés et les tags de serveur | RaidProtect, ou Discord si toutes les invitations sont refusées |
| [Profils des membres](#profile) | Les pseudos qui posent problème | Discord, et RaidProtect avec le <PremiumTag /> |
| [Filtres de Discord](#discord) | Le spam, le spam de mentions et les mots signalés | Discord |

## <BotIcon name="Settings" />Configurer l'Automod {#config}

1. Faites la [commande `/settings`](../setup.md#settings).
2. Ouvrez l'onglet “**Protection**”.
3. Cliquez sur “**Configurer**” à côté de “**Automod**”.
4. Cliquez sur “**Configurer**” à côté du filtre à régler.

<Settings start="automod" />

Tant qu'un filtre est désactivé, le bas de son écran le rappelle : “**Le filtre est désactivé** : les règles ci-dessus ne s'appliquent pas”, avec un bouton “**Activer**”. Si vous quittez l'écran d'un filtre que vous avez modifié sans l'avoir activé, RaidProtect vous propose de l'activer avant de repartir (“**Laisser désactivé**” est présélectionné).

## <BotIcon name="ScamLens" />Images d'arnaque {#images}

Le filtre **Images** est **actif par défaut**, sans rien configurer.

<FeatureCard icon="ScamLens" to="/docs/features/scam-images">

ScamLens supprime les images d'arnaque connues (arnaques crypto, faux giveaways, fausses promotions de casinos) et sanctionne leur auteur. Découvrez son fonctionnement, le choix de la sanction et le catalogue d'images.

</FeatureCard>

## <BotIcon name="Rules" />Extensions de fichiers {#files}

Le filtre **Extensions de fichiers** supprime les fichiers dont l'extension est refusée. Vous pouvez bloquer certaines extensions (liste noire) ou n'autoriser que certaines (liste blanche), sur tout le serveur ou salon par salon.

- Votre équipe (permissions **Gérer le serveur** ou **Gérer les messages**) n'est jamais visée.
- Les fichiers d'un message transféré comptent aussi.
- Un fil suit les règles de son salon.

### Configuration {#files-config}

<SettingsPath to={['Protection', 'Automod', 'Fichiers']} />

1. Activez le filtre avec l'interrupteur en haut à droite.
2. Sous “**Tout le serveur**”, choisissez un mode : “**Désactivé**”, “**Liste noire**” ou “**Liste blanche**”.
3. Cochez des **groupes** : Exécutables, Images, Vidéos, Audio, Archives, Documents.
4. Au besoin, saisissez d'autres extensions séparées par des virgules, par exemple `exe, msi`. Le point est facultatif.

Une règle accepte 50 extensions libres au plus, en plus des groupes.

<Settings start="files" />

:::warning
Une liste blanche sans extension n'accepte aucun fichier : tout fichier envoyé est supprimé.
:::

### Règles par salon et par catégorie {#files-channels}

Le sélecteur “**Ajouter, modifier ou retirer un salon**” sert à tout :

- **Ajouter une règle** : choisissez “**Ajouter un salon**”, puis un salon, un fil ou une catégorie. Une règle de catégorie vaut pour tous ses salons.
- **Modifier une règle** : choisissez un salon déjà réglé.
- **Retirer une règle** : choisissez le mode “**Supprimer**”.

Les règles s'additionnent : une extension qu'aucune règle ne nomme passe par toutes les règles. Si plusieurs règles nomment la même extension, **la plus précise** décide : salon, puis catégorie, puis serveur. Par exemple, un `.exe` autorisé dans un salon passe malgré la liste noire du serveur.

| | Gratuit | <PremiumTag /> |
|---|---|---|
| **Règles par salon** | 1 (le premier salon réglé) | 20 salons ou catégories |
| **Règle de catégorie** | Non | Oui |

Sans Premium, les règles en trop sont conservées mais inactives.

### Fichiers corrompus {#files-disguised}

Un fichier renommé pour se faire passer pour une image ou une vidéo (un `.exe` renommé en `.png`) est reconnu : Discord ne sait pas le lire comme une vraie image.

Une liste blanche le refuse toujours. L'option “**Toujours refuser les fichiers corrompus**” le supprime aussi dans tous les salons, même sans liste blanche.

### Sanction {#files-sanction}

Chaque fichier refusé est supprimé avec son message. Dans “**Sanction des messages supprimés**”, choisissez en plus une sanction pour son auteur, ou “**Message supprimé seulement**”. La sanction s'applique au plus une fois par minute et par membre.

Chaque message supprimé est noté dans vos [logs de modération](./moderation.mdx#logs), avec le fichier, le salon et l'extension en cause. Les sanctions apparaissent dans l'[historique des sanctions](./sanctions.mdx) avec le motif « Fichier d'une extension refusée ».

### Exceptions {#files-ignored}

En bas de l'écran, cliquez sur “**Modifier**” à côté de “**Exceptions**” pour choisir les rôles et les membres dont les fichiers passent toujours, 25 au plus pour chaque sélecteur. Pour un salon, donnez-lui plutôt [sa propre règle](#files-channels).

## <BotIcon name="Search" />Liens {#links}

L'écran **Liens** réunit tout ce qui touche aux liens postés dans les messages. Deux façons de faire :

- **[Bloquer les liens](#links-block)** : tous les liens sont refusés, sauf ceux que vous autorisez.
- **[Analyser les liens](#links-scan)** : les liens passent, et RaidProtect ne supprime que ceux qui posent problème.

Vous pouvez activer les deux : l'analyse vérifie alors ce que le blocage laisse passer (rôles et salons exemptés, domaines autorisés). Une seule liste de [domaines autorisés](#links-domains) vaut pour les deux.

<SettingsPath to={['Protection', 'Automod', 'Liens']} />

<Settings start="links" />

### Bloquer les liens {#links-block}

Discord refuse tout message qui contient un lien, avant l'envoi, sauf vers vos [domaines autorisés](#links-domains) et les [sites de GIF](#links-gifs).

C'est la [règle toute prête](#rules-catalog) “**Liens**” des Messages : elle a les mêmes réglages (exceptions, message à l'auteur, sanction) et part vers Discord quand vous cliquez sur “**Enregistrer**”.

#### GIF {#links-gifs}

Un GIF choisi dans Discord est en fait un lien. La règle laisse donc passer **Tenor**, **Klipy**, **Giphy** et **Imgur**. Pour bloquer l'un de ces sites, décochez-le dans “**Sites de GIF et d'images autorisés**”, puis enregistrez.

### Analyse des liens {#links-scan}

RaidProtect suit chaque lien posté jusqu'à sa destination, même raccourci ou écrit sans `https://`, et le compare à des listes de sites malveillants. Les messages modifiés sont vérifiés aussi. L'analyse est désactivée par défaut.

<SettingsPath to={['Protection', 'Automod', 'Liens', 'Analyse des liens']} />

1. Activez l'analyse avec l'interrupteur en haut à droite.
2. Dans “**Liens supprimés**”, cochez ce que RaidProtect supprime.
3. Dans “**Action**”, choisissez ce qui se passe ensuite.

<Settings start="linkScan" />

| Type de lien | Ce qu'il contient | Au départ |
| --- | --- | --- |
| **Liens dangereux** | Hameçonnage, arnaque, virus, ou IP logger, qui enregistre l'adresse IP des membres. | Supprimés |
| **Liens suspects** | Imitent un site connu ou redirigent de façon anormale. Sans preuve : le site peut être honnête. | Signalés |
| **Sites pour adultes** | Pornographie et érotisme. | Passent |
| **Sites choquants (gore)** | Violence réelle, blessures. | Passent |
| **Jeux d'argent** <PremiumTag /> | Casinos et paris en ligne. | Passent |
| **Sites de rencontres** <PremiumTag /> | Tinder, Badoo, Meetic et autres sites de rencontres. | Passent |
| **Piratage** <PremiumTag /> | Films, séries, jeux et logiciels partagés illégalement. | Passent |
| **Liens raccourcis et redirections** <PremiumTag /> | bit.ly et autres, ou lien qui mène à un autre site. | Passent |

- Un lien dangereux ou suspect que vous **décochez** reste signalé à votre équipe.
- Les sites pour adultes et les sites choquants restent permis dans les **salons 18+**.
- Un **lien raccourci** est toujours suivi : s'il mène à un site dangereux, il est traité comme un lien dangereux, sans Premium.

### Action {#links-action}

L'action vaut pour tous les liens cochés :

- “**Supprimer le message seulement**” : le message disparaît, sans sanction.
- “**Supprimer et envoyer une alerte**” : le message disparaît, et votre équipe choisit la sanction depuis l'[alerte](#links-alerts).
- **Une sanction** : le message disparaît et son auteur est sanctionné automatiquement, avec la durée de votre choix. Un membre reçoit une sanction par minute au plus.

L'auteur d'un message supprimé en est averti dans le salon par un court message, effacé après 8 secondes. Vous pouvez le couper dans “**Alertes**”.

### Alertes {#links-alerts}

Chaque alerte est un [signalement](./reports.md) : elle montre le lien, l'adresse à laquelle il mène et la raison. Votre équipe la prend en charge, puis peut :

- choisir une sanction ;
- supprimer le message avec “**Supprimer le message**” (permission **Gérer les messages**) ;
- laisser passer le site à l'avenir avec “**Autoriser ce domaine**” (permission **Gérer le serveur**).

Les alertes arrivent dans votre [salon de signalement](./reports.md#config-channel), ou dans vos logs de modération si vous n'en avez pas. Cliquez sur “**Modifier**” à côté de “**Alertes**” pour choisir un autre salon, le rôle à mentionner, ou ne mentionner personne. Une mention part toutes les 5 minutes au plus.

### Domaines autorisés {#links-domains}

La même liste vaut pour le blocage et pour l'analyse, sous-domaines compris. Écrivez les domaines comme `exemple.fr`, un par ligne ou séparés par des virgules. Chaque modification s'applique tout de suite.

L'analyse ne supprime jamais un domaine autorisé, mais elle reste attentive :

- s'il figure dans une liste de sites malveillants, vous recevez une alerte ;
- s'il redirige vers un autre site, c'est la destination qui est vérifiée.

**Limites :** 25 domaines, 100 avec le <PremiumTag />.

### Invitations {#links-invites}

Les invitations Discord se règlent dans [Autres serveurs](#servers), et l'écran Liens rappelle ce qui leur arrive. Quand “**Bloquer les liens**” est actif :

- si Autres serveurs les trie avec une liste, le blocage les laisse passer et vos listes décident ;
- sinon, elles sont bloquées comme les autres liens.

L'option “**Bloquer aussi les invitations**”, dans la règle Liens, les refuse toutes, même celles que vos listes acceptent.

### Tester un lien {#links-test}

En bas de l'écran de l'analyse, cliquez sur “**Tester un lien**” et collez l'adresse : RaidProtect la suit et vous dit ce qu'il en ferait, sans rien supprimer.

### Exceptions {#links-ignored}

Par défaut, l'analyse ne vérifie ni votre équipe (permissions **Gérer le serveur** ou **Gérer les messages**) ni les bots. Dans “**Exceptions**”, vous pouvez :

- les inclure, sauf le propriétaire du serveur ;
- choisir des salons, des rôles et des membres dont les liens passent toujours.

Un bot n'est jamais sanctionné, seul son message est supprimé.

### Réglages avancés <span className="badge-premium">Premium</span> {#links-advanced}

Avec le <PremiumTag />, chaque type de lien a sa propre action : signaler, supprimer, supprimer et alerter, ou supprimer et sanctionner. Vous choisissez aussi les thèmes permis dans les salons 18+.

## <BotIcon name="Custom" />Messages {#rules}

Les règles **Messages** bloquent des mots, des regex (des motifs de texte) ou les [règles toutes prêtes](#rules-catalog) de RaidProtect. Comme les [Filtres de Discord](#discord), elles passent par l'AutoMod de Discord : le message est bloqué avant d'être envoyé.

Discord n'accepte que **6 règles de mots par serveur**. RaidProtect y range toutes vos règles, jusqu'à **25 règles**. “**Place chez Discord**” montre combien des 6 sont utilisées, y compris celles d'autres administrateurs ou d'autres bots. Avec le <PremiumTag />, RaidProtect [applique lui-même](#rules-raidprotect) les règles qui n'y tiennent pas.

<SettingsPath to={['Protection', 'Automod', 'Messages']} />

<Settings start="contentRules" />

### Ajouter une règle {#rules-add}

Choisissez le type de règle dans le menu “**Ajouter une règle…**” :

| Type | Ce que la règle bloque |
| --- | --- |
| **Liste de mots** | Les messages qui contiennent l'un des mots ou expressions, un par ligne. |
| **Regex** | Les messages dans lesquels l'une des regex trouve un passage, une regex par ligne. Réservé aux habitués : une regex mal écrite bloque des messages ordinaires. |
| **Mentions** | Les mentions de membres et de rôles écrites dans un message : toutes sauf celles choisies, ou seulement celles choisies. |
| **Règle toute prête** | Voir [Règles toutes prêtes](#rules-catalog). |

- **Jokers :** `mot*` bloque ce qui commence par « mot », `*mot*` tout ce qui le contient.
- **Mots et regex ensemble :** une règle de mots peut aussi recevoir des regex, et inversement. Son écran a une ligne “**Mots bloqués**” et une ligne “**Regex**”, et elle bloque le message dès que l'une des deux trouve quelque chose.
- **Mentions :** le ping d'une réponse passe toujours, et `@everyone` et `@here` ne sont pas concernés.
- **Exemple :** un message à bloquer est conseillé, pour les [vérifications](#rules-checks).

Au-delà de 25 règles sur les messages, supprimez-en une pour en ajouter une autre.

<details>
<summary>Limites des règles et syntaxe des regex</summary>

| Élément | Limite |
| --- | --- |
| **Mots bloqués** | 1 000 par règle, 60 caractères au plus chacun |
| **Regex** | 10 par règle, 260 caractères au plus chacune |
| **Membres et rôles d'une règle Mentions** | 25 membres et 25 rôles |
| **Mots autorisés** | 100 par règle, 60 caractères au plus chacun |
| **Exceptions** | 25 rôles et 25 salons ou catégories |
| **Exemples** | 10 messages à bloquer et 10 à laisser passer |

Les regex s'écrivent dans le dialecte de Discord (Rust) : sans assertions avant ou arrière ni références arrière. Essayez-les d'abord sur [regex101](https://regex101.com/?flavor=rust). Une regex que Discord refuserait est signalée avant l'enregistrement, avec le passage en cause.

</details>

### Règles toutes prêtes {#rules-catalog}

RaidProtect écrit et entretient ces règles pour vous :

| Règle | Ce qu'elle bloque |
| --- | --- |
| **Emojis natifs** | Les emojis Unicode (😀, 🎉…), drapeaux compris. Les emojis personnalisés des serveurs passent, comme ceux que vous ajoutez dans “**Emojis autorisés**”. |
| **Alphabets autorisés** | Les messages écrits dans un autre alphabet que ceux choisis (latin, cyrillique, grec, hébreu, arabe, coréen, japonais, chinois, thaï, indien). Chiffres, ponctuation et emojis passent toujours. |
| **Zalgo** | Le texte surchargé d'accents empilés, qui déborde sur les messages voisins. |
| **Caractères invisibles** | Les espaces invisibles qui servent à contourner les filtres ou à envoyer des messages vides. |
| **Liens** | Les messages qui contiennent un lien, y compris les liens masqués et les liens écrits sans `https://` vers les extensions de domaine les plus utilisées par les arnaques (`.top`, `.cfd`, `.sbs`, `.xin`…). |
| **Invitations** | Toutes les invitations Discord, sauf l'adresse personnalisée de votre serveur. |
| **Mise en forme** | La mise en forme choisie : gros titres, petit texte, citations, listes, blocs de code, spoilers, liens masqués. |

Deux de ces règles s'activent aussi ailleurs dans l'Automod :

- **Liens**, depuis l'écran [Liens](#links-block). Elle suit vos [domaines autorisés](#links-domains) et laisse passer les [GIF](#links-gifs), sauf si vous décochez leur site.
- **Invitations**, avec le mode “**Toutes refusées**” d'[Autres serveurs](#servers-working).

Quand une règle a une nouvelle version, sa ligne “**Version**” le dit. Sans Premium, cliquez sur “**Mettre à jour**”. Avec le <PremiumTag />, elle passe seule à la dernière version.

### Réglages d'une règle {#rules-settings}

Cliquez sur une règle dans “**Modifier une règle…**” pour régler :

| Réglage | Effet |
| --- | --- |
| “**Mots autorisés & Exceptions**” | Les mots, les rôles et les salons que la règle laisse passer. |
| “**Nom, message et raison**” | Le nom de la règle, le message affiché à l'auteur du message bloqué à la place de celui de Discord, et la raison jointe aux sanctions. |
| “**Sanction**” | La sanction RaidProtect posée quand la règle bloque un message. Une nouvelle règle commence par une exclusion temporaire de 10 minutes. “**Aucune, message bloqué seulement**” ne sanctionne pas. |
| “**Exemples**” | Des messages que la règle doit bloquer, et d'autres, proches, qu'elle doit laisser passer. Quand un message à laisser passer est bloqué, l'écran cite le mot ou la regex en cause. |

- **Mots autorisés :** ils ne déclenchent jamais la règle, même s'ils contiennent un mot bloqué. Les jokers `*` sont acceptés. Les règles Zalgo, Caractères invisibles et Mise en forme n'en ont pas.
- **Exceptions :** choisissez des rôles et des salons ou catégories, 25 au plus de chaque. Une catégorie couvre tous ses salons. Un membre seul ne peut pas être exempté. Discord accepte 20 rôles par règle : au-delà, la règle doit être [appliquée par RaidProtect](#rules-raidprotect).
- **Message propre à une règle :** il lui coûte une des 6 règles de Discord, partagée seulement avec les règles qui ont le même message.
- **Plusieurs règles sur le même message :** la sanction la plus lourde s'applique.

### Savoir où une règle est appliquée {#rules-placement}

Sous la description de la règle, une ligne le dit :

- “**Discord, règle « Messages »**” : Discord l'applique.
- “**RaidProtect**” : RaidProtect l'applique, avec le <PremiumTag />.
- “**Non appliquée**”, avec la raison : les 6 règles de Discord sont pleines, trop d'exceptions, ou un motif que Discord ne sait pas lire.

Quand les 6 règles de Discord sont pleines, les places vont aux règles les plus anciennes. Sans Premium, la liste le signale : désactivez une règle qui peut attendre, et sa place revient à la suivante à l'enregistrement.

### Règles appliquées par RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

<PremiumCard only compact>

Une règle qui ne tient pas chez Discord est appliquée par RaidProtect, avec les mêmes mots, les mêmes exceptions et la même sanction. C'est le cas quand :

- les 6 règles de mots de Discord sont pleines ;
- la règle exempte plus de 20 rôles ;
- Discord ne sait pas lire son motif ;
- une [règle de profil](#profile-raidprotect) a ses propres exceptions, ou la règle de profil du serveur appartient à un administrateur ou à un autre bot.

Discord bloque un message avant son envoi. RaidProtect, lui, le supprime juste après, et vérifie aussi les messages modifiés. Les membres qui ont la permission **Administrateur** ou **Gérer le serveur** ne sont jamais visés, comme chez Discord.

“**Budget d'exécution**”, en haut de la liste, montre la part déjà utilisée par ces règles. Une règle qui le ferait dépasser est refusée : allégez-la, ou désactivez-en une autre. Si une règle devient trop lourde à vérifier, RaidProtect la coupe et son écran le dit : modifiez son motif pour la relancer.

Si le serveur perd le Premium, ces règles sont gardées mais ne sont plus appliquées.

</PremiumCard>

### Vérifications avant l'enregistrement {#rules-checks}

Avant d'enregistrer, RaidProtect teste chaque règle :

- **Sur vos exemples**, à chaque modification : elle doit bloquer les messages à bloquer et laisser passer les autres.
- **Sur des messages et des pseudos ordinaires**, dans plusieurs langues. Si elle en bloquerait une part notable, RaidProtect vous prévient avec des exemples, et refuse de l'enregistrer au-delà d'une limite.
- **Face aux autres règles** : une règle qui bloquerait tous les messages, ou qui existe déjà en double, est refusée.

Une règle à corriger empêche l'enregistrement : l'écran dit laquelle et pourquoi.

### Enregistrer {#rules-save}

Vos changements restent en attente jusqu'à ce que vous cliquiez sur “**Enregistrer**” : ils partent alors vers Discord en une fois. “**Annuler les modifications**” revient à la dernière version enregistrée. L'écran de l'Automod rappelle les modifications non enregistrées, avec qui les a faites.

:::warning
RaidProtect a besoin de la permission **Gérer le serveur** pour créer ses règles AutoMod, et de **Exclure temporairement des membres** pour poser les exclusions.
:::

### Règles d'autres administrateurs {#rules-adopt}

RaidProtect ne modifie pas les règles de mots créées par un administrateur ou un autre bot. Elles sont listées dans “**Règles d'autres administrateurs**”.

Choisissez-en une dans “**Adopter une règle…**” pour la gérer depuis RaidProtect : elle devient une seule règle, avec ses mots, ses regex, ses exceptions et son message, et l'originale est supprimée une fois les règles de RaidProtect créées.

Si une règle adoptée ne trouve pas de place chez Discord, l'écran prévient que l'originale sera supprimée sans être remplacée : faites-lui de la place, ou retirez-la pour garder l'originale.

## <BotIcon name="Invite" />Autres serveurs {#servers}

Le filtre **Autres serveurs** contrôle ce qui renvoie vers d'autres serveurs Discord : les **invitations**, les **messages transférés**, les **liens de salon** et les **liens d'événement**, ainsi que les **tags de serveur** affichés par vos membres. Il bloque la publicité sauvage et les serveurs concurrents ou malveillants, sans toucher à vos partenaires.

### Comment ça marche ? {#servers-working}

Trois comportements se règlent séparément :

| Comportement | Ce qui se passe s'il est refusé |
|---|---|
| **Invitation** | Le message contenant l'invitation est supprimé. |
| **Message transféré ou lien de salon** | Le message transféré depuis ce serveur, ou contenant un lien vers l'un de ses salons ou de ses événements, est supprimé. |
| **Tag de serveur affiché** | Le membre est mis en **quarantaine** avec le [rôle Jail](./sanctions.mdx#jail). Elle est levée dès qu'il retire le tag. |

Chacun suit l'un de ces modes :

| Mode | Effet |
|---|---|
| “**Désactivé**” | Rien n'est filtré. |
| “**Liste noire**” | Les serveurs de la liste sont refusés, les autres passent. |
| “**Liste blanche**” | Seuls les serveurs de la liste passent, tous les autres sont refusés. |
| “**Toutes refusées**”, pour les invitations seulement | Discord refuse toute invitation avant l'envoi, sans tenir compte de vos listes. C'est la [règle toute prête](#rules-catalog) “**Invitations**”. |

**Ce qui est lu.** Les liens d'invitation `ptb.` et `canary.` comptent aussi. Les invitations cachées dans un embed, un composant ou un message transféré sont lues, comme les messages modifiés après coup.

**Ce qui passe toujours.** Votre propre serveur, par n'importe laquelle de ses invitations, et les invitations et tags des serveurs de RaidProtect. Votre équipe (permissions **Gérer le serveur** ou **Gérer les messages**) n'est jamais visée.

### Configuration {#servers-config}

<SettingsPath to={['Protection', 'Automod', 'Autres serveurs']} />

Activez le filtre avec l'interrupteur en haut à droite, puis choisissez un mode pour chaque comportement.

<Settings start="serverRefs" />

:::tip
Pour n'autoriser que les invitations de vos partenaires, réglez “**Invitation**” sur “**Liste blanche**” et ajoutez vos partenaires à la liste blanche. Une liste blanche vide refuse toutes les invitations vers d'autres serveurs.
:::

### Listes de serveurs {#servers-lists}

<SettingsPath to={['Protection', 'Automod', 'Autres serveurs', 'Listes']} />

Cet écran réunit, de haut en bas, la liste noire et ses deux [interrupteurs](#servers-switches), la liste blanche et ses deux interrupteurs, puis les [invitations d'ami et de groupe](#servers-private). Chaque liste a son sélecteur, “**Liste noire**” et “**Liste blanche**”, avec le nombre de serveurs qu'elle contient.

1. Dans le sélecteur de la liste, choisissez “**Ajouter des serveurs**”.
2. Collez une ou plusieurs invitations encore valides (par ex. `discord.gg/exemple`), séparées par des virgules, des espaces ou des retours à la ligne.

RaidProtect y lit le nom et l'identifiant de chaque serveur. Un identifiant seul n'est pas accepté. Une invitation invalide ou expirée est signalée sans bloquer les autres. Un serveur déjà présent dans l'autre liste change de liste.

Pour retirer des serveurs, sélectionnez-les dans le sélecteur de leur liste.

**Limites :** 25 serveurs par liste, 50 par liste avec le <PremiumTag />. Un second sélecteur montre la suite de la liste au-delà de 25 serveurs. Sans Premium, il est grisé et annonce les 25 places en plus. Un serveur qui repasse en gratuit garde ses entrées.

#### Interrupteurs des listes {#servers-switches}

Quatre interrupteurs complètent les listes sans y occuper de place. Chacun se lit comme une entrée de sa liste : “**Inclure**” l'ajoute, “**Retirer**” l'enlève.

| Interrupteur | Liste | Effet sur les invitations |
|---|---|---|
| “**Serveurs 18+**” | Noire | Refuse celles vers un serveur que Discord marque 18+. |
| “**Serveurs de moins de 1 000 membres**” | Noire | Refuse celles vers les petits serveurs. |
| “**Serveurs vérifiés**” | Blanche | Accepte celles vers un serveur vérifié par Discord (marques, éditeurs, créateurs) et les serveurs officiels de Discord, comme Discord Town Hall et Discord Developers. |
| “**Serveurs de plus de 10 000 membres**” | Blanche | Accepte celles vers les grands serveurs. |

Les interrupteurs de la liste noire ne servent que si “**Invitation**” est en liste noire, et ceux de la liste blanche que s'il est en liste blanche. Un interrupteur sans effet le signale sous son nom.

Les messages transférés, liens de salon et tags ne portent que l'identifiant du serveur : les seuils de membres et le 18+ ne les concernent pas. Les serveurs vérifiés, eux, valent aussi pour les autres comportements réglés en liste blanche.

Avec le <PremiumTag />, les deux seuils de membres se personnalisent : le bouton “**Configurer**” remplace “**Inclure**” et ouvre une fenêtre où vous cochez l'interrupteur et saisissez le nombre de membres (jusqu'à 1 000 000). Laissé vide, le seuil reprend sa valeur par défaut, 1 000 pour les petits serveurs et 10 000 pour les grands.

#### Invitations d'ami et de groupe <span className="badge-premium">Premium</span> {#servers-private}

Une invitation d'ami ou de groupe privé ne mène à aucun serveur. En bas de l'écran des listes, le sélecteur “**Invitations d'ami et de groupe**” règle leur sort à part, dès que le mode “**Invitation**” n'est pas sur “**Désactivé**” :

- “**Suivre la liste**” *(par défaut)* : elles passent en liste noire, et sont supprimées en liste blanche.
- “**Toujours autorisées**” : acceptées, quelle que soit la liste.
- “**Toujours supprimées**” : supprimées, quelle que soit la liste.

Sans Premium, elles suivent toujours la liste.

### Sanction {#servers-sanction}

Chaque message refusé est supprimé. Dans “**Sanction des messages supprimés**”, choisissez en plus une sanction pour son auteur, ou “**Message supprimé seulement**”. Pour un timeout, un jail ou un bannissement, choisissez aussi sa durée.

La sanction s'applique au plus une fois par minute et par membre : un membre qui colle plusieurs invitations d'affilée n'est sanctionné qu'une fois.

Si l'[AutoMod de Discord](./anti-spam.mdx#automod) a déjà bloqué le message, il n'y a rien à supprimer : nous n'appliquons notre sanction que si elle est plus lourde que celle de Discord.

### Exceptions {#servers-ignored}

L'écran “**Exceptions**” regroupe ce que le filtre laisse toujours passer, 25 au plus pour chaque sélecteur. Les messages concernés ne sont ni supprimés ni sanctionnés :

- “**Salons et catégories ignorés**” : tous les messages de ces salons, de leurs fils et des salons de ces catégories. Par exemple, votre salon de partenariats. Les salons d'annonces et les forums peuvent aussi être choisis.
- “**Rôles ignorés**” : tous les messages d'un membre qui porte l'un de ces rôles.
- “**Membres ignorés**” : tous les messages de ces membres. Pratique pour un membre de votre équipe qui poste les invitations de vos partenaires sans avoir la permission Gérer les messages.

Le contrôle du **tag de serveur** affiché reste actif dans les salons ignorés : il vise le membre, pas le salon où il écrit.

### Logs {#servers-logs}

Chaque sanction et chaque quarantaine sont notées dans vos [logs de modération](./moderation.mdx#logs), avec le serveur et le salon concernés. Un message supprimé sans sanction (“**Message supprimé seulement**”) est aussi noté.

Les sanctions apparaissent dans l'[historique des sanctions](./sanctions.mdx), avec l'un de ces motifs :

- « Invitation vers un serveur refusé » ;
- « Invitation d'ami ou de groupe refusée » <PremiumTag /> ;
- « Message transféré ou lien de salon d'un serveur refusé » ;
- « Tag d'un serveur refusé ».

## <BotIcon name="User" />Profils des membres {#profile}

Les règles **Profils des membres** repèrent les noms qui posent problème : symboles pour remonter en haut de la liste des membres, lettres stylisées, autres alphabets, ou mots et regex de votre choix.

Le membre est **mis en quarantaine par Discord** : tant que son nom correspond, il ne peut plus écrire, réagir ni rejoindre un salon vocal. La quarantaine est levée dès qu'il change de nom.

Discord n'accepte qu'**une règle de profil par serveur**, de 10 regex et 1 000 mots au plus. RaidProtect y range toutes vos règles de profil, jusqu'à **10 règles** : “**Règle de profil de Discord**” montre la place utilisée. Avec le <PremiumTag />, RaidProtect [applique lui-même](#profile-raidprotect) celles qui n'y tiennent pas.

<SettingsPath to={['Protection', 'Automod', 'Profils des membres']} />

<Settings start="profileRules" />

### Ajouter une règle {#profile-add}

Choisissez le type de règle dans le menu “**Ajouter une règle…**” :

| Type | Ce que la règle repère |
| --- | --- |
| **Liste de mots** | Les noms qui contiennent l'un des mots. Mêmes limites et mêmes jokers que pour les [messages](#rules-add). |
| **Regex** | Les noms dans lesquels l'une des regex trouve un passage. 10 au plus, dans le dialecte de Discord. |
| **Hoisting** | Les noms qui commencent par un symbole (`!`, `.`, `(`…) pour remonter en haut de la liste des membres. |
| **Caractères spéciaux dans le nom** | Les noms en lettres stylisées (𝓐, Ⓐ, Ａ, ᴀ), qui échappent à la recherche et aux filtres. |
| **Alphabets autorisés dans le nom** | Les noms écrits dans un autre alphabet que ceux choisis (latin, cyrillique, grec, hébreu, arabe, coréen, japonais, chinois, thaï, indien). Chiffres, ponctuation et emojis passent toujours. |

Les trois dernières sont des règles toutes prêtes, entretenues par RaidProtect comme celles des [messages](#rules-catalog).

### Rôles exemptés et rôle de renommage {#profile-common}

Deux réglages valent pour toutes vos règles de profil. Ils se choisissent en haut de l'écran “**Profils des membres**” :

| Réglage | Effet |
| --- | --- |
| “**Rôles exemptés**” | Leurs membres ne sont jamais mis en quarantaine pour leur nom. 20 rôles au plus. |
| “**Rôle de renommage**” | Donné aux membres mis en quarantaine, retiré dès que leur nom est corrigé. Avec la permission **Changer le pseudo**, ils peuvent corriger leur nom eux-mêmes. “**En créer un pour moi**” crée un rôle qui n'a que cette permission. |

:::warning
Pour donner le rôle de renommage, RaidProtect a besoin de la permission **Gérer les rôles**, et son rôle doit être placé au-dessus du rôle de renommage. Un rôle qui porte des permissions de modération, ou géré par une intégration, n'est jamais donné. L'écran prévient s'il y a un problème.
:::

### Réglages d'une règle {#profile-settings}

Cliquez sur une règle dans “**Modifier une règle…**” pour régler son nom, sa raison, ses mots autorisés et, pour une règle de mots ou de regex, ses exemples.

Une règle de mots ou de regex peut aussi poser une “**Sanction en plus**” de la quarantaine, avec la raison comme motif. “**Aucune, la quarantaine seulement**” ne sanctionne pas. Les règles toutes prêtes mettent en quarantaine, sans sanction.

Les règles de profil passent par les mêmes [vérifications](#rules-checks) et le même [enregistrement](#rules-save) que les règles sur les messages.

### Renommage automatique <span className="badge-premium">Premium</span> {#profile-rename}

Avec le <PremiumTag />, RaidProtect peut corriger lui-même le pseudo d'un membre mis en quarantaine, ce qui lève la quarantaine. L'interrupteur “**Renommage automatique**” se trouve sur l'écran de chacune des trois règles toutes prêtes :

| Règle | Ce que fait RaidProtect |
| --- | --- |
| **Hoisting** | Retire les symboles au début du pseudo. |
| **Caractères spéciaux dans le nom** | Remplace les lettres stylisées par des lettres ordinaires. |
| **Alphabets autorisés dans le nom** | Retire les lettres des autres alphabets, ou reprend un autre nom du membre (son nom d'affichage ou son nom d'utilisateur). |

Un membre n'est renommé qu'une fois mis en quarantaine par la règle. Si aucun nom correct ne peut être trouvé, il reçoit le [rôle de renommage](#profile-common) à la place.

:::warning
RaidProtect a besoin de la permission **Gérer les pseudos** pour renommer un membre. Sans elle, le renommage est en pause et l'écran le dit.
:::

### Règles de profil appliquées par RaidProtect <span className="badge-premium">Premium</span> {#profile-raidprotect}

Avec le <PremiumTag />, une règle de profil peut avoir ses propres rôles exemptés, en plus de ceux de toutes les règles : cliquez sur “**Modifier**” à côté de “**Mots autorisés & Exceptions**”, sur l'écran de la règle. Discord ne sait pas le faire, donc RaidProtect applique cette règle lui-même, comme celles qui ne tiennent pas dans la règle de profil de Discord.

Le nom des membres est vérifié à leur arrivée et à chaque changement. Un nom refusé met le membre en quarantaine avec le [rôle Jail](./sanctions.mdx#jail), et elle est levée dès que son nom ne pose plus problème. Sans rôle Jail configuré, ces règles ne mettent personne en quarantaine : l'écran le signale.

### Règle de profil d'un administrateur {#profile-adopt}

Si un administrateur ou un autre bot a déjà créé la règle de profil du serveur, elle prend la seule place : vos règles n'y entrent pas tant qu'elle existe. Avec le <PremiumTag />, [RaidProtect les applique](#profile-raidprotect) quand même.

Pour la reprendre, choisissez-la dans “**Adopter la règle…**” :

- ses mots et regex deviennent vos règles ;
- ses rôles exemptés deviennent ceux de toutes vos règles de profil ;
- l'originale est supprimée à l'enregistrement, juste avant la création de celle de RaidProtect.

## <BotIcon name="Discord" />Filtres de Discord {#discord}

Les **Filtres de Discord** sont les trois filtres de l'AutoMod de Discord, réglés depuis RaidProtect. Discord les applique lui-même : le message est bloqué avant d'être envoyé, et personne ne le voit.

- **Spam de mentions** : bloque un message qui mentionne trop de membres et de rôles à la fois.
- **Spam** : bloque les messages que Discord reconnaît comme du spam. Discord décide seul de ce qui en est.
- **Mots signalés** : bloque les mots des listes que Discord tient à jour.

<SettingsPath to={['Protection', 'Automod', 'Filtres de Discord']} />

Choisissez un filtre, puis activez-le avec son interrupteur. Un filtre jamais réglé démarre désactivé. RaidProtect a besoin de la permission **Gérer le serveur** pour créer et modifier les règles AutoMod de Discord.

### Spam de mentions {#discord-mentions}

- “**Mentions par message**” : choisissez 5, 10, 15, 20, 30 ou 50 mentions par message au plus (20 par défaut), ou cliquez sur “**Personnalisé**” pour n'importe quel nombre de 1 à 50. Chaque membre et chaque rôle comptent une fois.
- “**Détection des raids de mentions**” : Discord repère aussi les mentions envoyées en rafale sur plusieurs messages. Elle est activée par défaut.

### Mots signalés {#discord-words}

- “**Listes de Discord**” : cochez les listes à bloquer, “**Grossièretés**”, “**Contenu sexuel**” et “**Insultes et injures**”. Les deux dernières sont cochées par défaut.
- “**Mots autorisés**” : des mots jamais bloqués, même s'ils sont dans une liste. Un mot par ligne ou séparés par des virgules, 60 caractères au plus par mot et 1 000 mots au plus. Les jokers `*` de Discord sont acceptés.
- “**Mots les plus bloqués**” <PremiumTag /> : les 20 mots des listes de Discord qui ont bloqué le plus de messages ces 30 derniers jours. Choisissez-les dans “**Autoriser**” pour les ajouter à vos mots autorisés. RaidProtect ne garde que le mot, jamais le message.

#### Mots autorisés par RaidProtect {#discord-allowed-words}

Les listes de Discord bloquent certains mots à tort dans la langue du serveur. L'option “**Mots autorisés par RaidProtect**” les laisse passer : en français, une liste autorise « retard » et toutes ses formes. Cochez-la dans la fenêtre des mots autorisés.

RaidProtect tient ces listes à jour : elles suivent la dernière version avec le <PremiumTag />, ou quand vous cliquez sur “**Mettre à jour les règles**” sans Premium.

### Réglages communs {#discord-common}

Chaque filtre a ses propres réglages :

| Réglage | Effet |
|---|---|
| “**Exceptions**” | Les rôles (20 au plus) et les salons ou catégories (25 au plus) que le filtre laisse passer. Une catégorie couvre tous ses salons. Discord ne permet pas d'exempter un membre seul. |
| “**Message à l'auteur**” | Le message que Discord affiche à l'auteur du message bloqué. Laissez vide pour n'en afficher aucun. |
| “**Salon d'alerte**” | Le salon où Discord poste une alerte avec le message bloqué. Sans salon, pas d'alerte. |
| “**Sanction**” | La sanction RaidProtect posée quand Discord bloque un message : avertissement, exclusion temporaire (par défaut, 10 minutes), jail, expulsion, softban ou bannissement. “**Aucune, message bloqué seulement**” ne sanctionne pas. |

Les changements partent vers Discord quand vous enregistrez.

### Règles déjà créées dans Discord {#discord-existing}

Discord n'accepte qu'un filtre de chaque type par serveur. Si vous en avez déjà réglé un dans les paramètres du serveur, RaidProtect le reprend avec ses réglages et son nom : il le modifie, il ne le remplace jamais.

## Questions fréquentes {#faq}

### Comment bloquer les liens sur mon serveur Discord ?

Dans `/settings` > Protection > Automod > Liens, activez “**Bloquer les liens**”, ajoutez vos [domaines autorisés](#links-domains) et enregistrez. Pour laisser passer les liens et ne supprimer que les dangereux, activez plutôt l'[analyse des liens](#links-scan).

### Comment interdire des mots sur Discord ?

Dans `/settings` > Protection > Automod > Messages, ajoutez une règle “**Liste de mots**”, écrivez un mot par ligne et enregistrez. Discord bloque alors le message avant l'envoi. Pour les insultes et le contenu sexuel, vous pouvez aussi activer les listes toutes faites de Discord dans les [Mots signalés](#discord-words).

### Comment bloquer les invitations vers d'autres serveurs Discord ?

Activez le filtre [Autres serveurs](#servers) et réglez “**Invitation**” sur “**Toutes refusées**” : Discord refuse alors toute invitation avant l'envoi. Pour laisser passer certains serveurs, choisissez “**Liste blanche**” et ajoutez-les à la liste.

### Quelle est la différence entre l'AutoMod de Discord et l'Automod de RaidProtect ?

L'AutoMod de Discord est intégré à Discord et bloque un message avant son envoi. L'Automod de RaidProtect règle ces filtres pour vous et y ajoute les siens : images d'arnaque, extensions de fichiers, analyse des liens et tri des invitations. RaidProtect supprime alors le message juste après l'envoi.

### Pourquoi l'AutoMod ne bloque-t-il pas un message ?

Discord ne vise jamais les membres qui ont la permission Administrateur ou Gérer le serveur : testez avec un compte sans ces permissions. Vérifiez ensuite que vous avez cliqué sur “**Enregistrer**”, que le rôle ou le salon n'est pas dans les exceptions, et que la règle n'est pas marquée “[**Non appliquée**](#rules-placement)”.

### L'Automod de RaidProtect est-il gratuit ?

Oui, tous les filtres s'utilisent gratuitement. Le [Premium](/premium) ajoute surtout des limites plus hautes (domaines, serveurs, règles par salon), d'autres types de liens à supprimer, le renommage automatique et les règles qui ne tiennent pas chez Discord.

### Mes partenaires peuvent-ils toujours partager leur invitation ?

Oui. Ajoutez-les à la liste blanche du filtre Autres serveurs, ou laissez-les hors de la liste noire. Vous pouvez aussi [ignorer le salon](#servers-ignored) où vous publiez vos partenariats.

### Que se passe-t-il quand un membre retire le tag refusé ?

Sa quarantaine est levée automatiquement.

### Les modérateurs sont-ils filtrés ?

Non. Les membres qui ont la permission Gérer le serveur ou Gérer les messages ne sont jamais visés par le filtre Autres serveurs.
