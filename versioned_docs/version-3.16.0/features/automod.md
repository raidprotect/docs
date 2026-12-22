---
title: Automod
description: "L'Automod de RaidProtect règle l'AutoMod de Discord (spam de mentions, spam, mots signalés, vos propres mots, regex et règles toutes prêtes, noms des membres), analyse les liens et retire automatiquement les images d'arnaque, les fichiers d'extensions refusées et les références à d'autres serveurs Discord : invitations, messages transférés, liens de salon ou d'événement et tags de serveur."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

L'**Automod** de RaidProtect regroupe les filtres qui retirent automatiquement un contenu indésirable dès qu'il est posté. Chaque filtre a sa propre sanction pour l'auteur du message.

Les filtres s'affichent dans l'ordre Images, Fichiers, Liens, Messages, Autres serveurs, Profils des membres, puis Filtres de Discord.

Pour l'ouvrir :

1. Faites la [commande `/settings`](../setup.md#settings).
2. Ouvrez l'onglet “**Protection**”.
3. Cliquez sur “**Configurer**” à côté de “**Automod**”.

<Settings start="automod" />

:::tip
Tant qu'un filtre est désactivé, le bas de son écran le rappelle : “**Le filtre est désactivé** : les règles ci-dessus ne s'appliquent pas”, avec un bouton “**Activer**”.
:::

## 🖼️ Images d'arnaque {#images}

Le filtre **Images** supprime les images d'arnaque connues (arnaques crypto, faux giveaways, fausses promotions de casinos) et sanctionne leur auteur. Il est **actif par défaut**, sans rien configurer.

Tout le détail, la sanction et le catalogue d'images sont sur la page [Images d'arnaque](./scam-images.md).

## 📎 Extensions de fichiers {#files}

Le filtre **Extensions de fichiers** supprime les fichiers dont l'extension est refusée. Vous pouvez bloquer certaines extensions (liste noire) ou n'autoriser que certaines (liste blanche), sur tout le serveur ou salon par salon. Votre équipe (permissions **Gérer le serveur** ou **Gérer les messages**) n'est jamais visée.

Les fichiers d'un message transféré comptent aussi, et un fil suit les règles de son salon.

### Configuration {#files-config}

1. Dans l'Automod, cliquez sur “**Configurer**” à côté de “**Fichiers**” (le filtre Extensions de fichiers).
2. Activez le filtre avec l'interrupteur en haut à droite.
3. Sous “**Tout le serveur**”, choisissez un mode : “**Désactivé**”, “**Liste noire**” ou “**Liste blanche**”.
4. Cochez des **groupes** (Exécutables, Images, Vidéos, Audio, Archives, Documents) et/ou saisissez d'autres extensions séparées par des virgules, par exemple `exe, msi`. Le point est facultatif. Une règle accepte 50 extensions libres au plus, en plus des groupes.

<Settings start="files" />

:::warning
Une liste blanche sans extension n'accepte aucun fichier : tout fichier envoyé est supprimé.
:::

### Règles par salon et par catégorie {#files-channels}

Dans le sélecteur “**Ajouter, modifier ou retirer un salon**”, choisissez “**Ajouter un salon**” pour donner une règle à un salon, un fil ou une catégorie, ou un salon déjà réglé pour changer sa règle. Pour retirer une règle, choisissez le mode “**Supprimer**”. Une règle de catégorie vaut pour tous ses salons.

Les règles s'additionnent, sauf pour une extension nommée par plusieurs règles : la règle **la plus précise** décide (salon, puis catégorie, puis serveur). Par exemple, un `.exe` autorisé dans un salon passe malgré la liste noire du serveur. Une extension qu'aucune règle ne nomme passe par toutes les règles.

| | Gratuit | <span className="badge-premium">Premium</span> |
|---|---|---|
| **Règles par salon** | 1 (le premier salon réglé) | 20 salons ou catégories |
| **Règle de catégorie** | Non | Oui |

Sans Premium, les règles en trop sont conservées mais inactives.

### Fichiers corrompus {#files-disguised}

Un fichier renommé pour se faire passer pour une image ou une vidéo (un `.exe` renommé en `.png`) est reconnu : Discord ne sait pas le lire comme une vraie image. Une liste blanche le refuse toujours. L'option “**Toujours refuser les fichiers corrompus**” le supprime aussi dans tous les salons, même sans liste blanche.

### Sanction {#files-sanction}

Chaque fichier refusé est supprimé avec son message. Dans “**Sanction des messages supprimés**”, choisissez en plus une sanction pour son auteur, ou “**Message supprimé seulement**”. La sanction s'applique au plus une fois par minute et par membre.

Chaque message supprimé est noté dans vos [logs de modération](./moderation.mdx#logs), avec le fichier, le salon et l'extension en cause. Les sanctions apparaissent dans l'[historique des sanctions](./sanctions.mdx) avec le motif « Fichier d'une extension refusée ».

### Exceptions {#files-ignored}

En bas de l'écran, cliquez sur “**Modifier**” à côté de “**Exceptions**” pour choisir les rôles et les membres dont les fichiers passent toujours, 25 au plus pour chaque sélecteur. Pour un salon, donnez-lui plutôt [sa propre règle](#files-channels).

## 🌐 Liens {#links}

L'écran **Liens** réunit tout ce qui touche aux liens postés dans les messages : les bloquer, les analyser, trier les invitations, et une seule liste de domaines autorisés.

Deux façons de faire :

- **[Bloquer les liens](#links-block)** : tous les liens sont refusés, sauf ceux que vous autorisez.
- **[Analyser les liens](#links-scan)** : les liens passent, et RaidProtect ne supprime que ceux qui posent problème.

Vous pouvez activer les deux : l'analyse vérifie alors ce que le blocage laisse passer (rôles et salons exemptés, domaines autorisés).

Pour l'ouvrir, cliquez sur “**Configurer**” à côté de “**Liens**” dans l'Automod.

<Settings start="links" />

### Bloquer les liens {#links-block}

Discord refuse tout message qui contient un lien, avant l'envoi, sauf vers vos [domaines autorisés](#links-domains). C'est la [règle toute prête](#rules-catalog) “**Liens**” des Messages : elle a les mêmes réglages (exceptions, message à l'auteur, sanction) et part vers Discord quand vous cliquez sur “**Enregistrer**”.

Un GIF du sélecteur de Discord compte comme un lien. Ajoutez `tenor.com` aux domaines autorisés pour laisser passer les GIF.

### Analyse des liens {#links-scan}

RaidProtect suit chaque lien posté jusqu'à sa destination, même raccourci ou écrit sans `https://`, et le compare à des listes de sites malveillants. Les messages modifiés sont vérifiés aussi. L'analyse est désactivée par défaut :

1. Dans l'écran Liens, cliquez sur “**Configurer**” à côté de “**Analyse des liens**”.
2. Activez-la avec l'interrupteur en haut à droite.
3. Dans “**Liens supprimés**”, cochez ce que RaidProtect supprime.
4. Dans “**Action**”, choisissez ce qui se passe ensuite.

<Settings start="linkScan" />

| Type de lien | Ce qu'il contient | Au départ |
| --- | --- | --- |
| **Liens dangereux** | Hameçonnage, arnaque, virus, ou IP logger, qui enregistre l'adresse IP des membres. | Supprimés |
| **Liens suspects** | Imitent un site connu ou redirigent de façon anormale. Sans preuve : le site peut être honnête. | Signalés |
| **Sites pour adultes** | Pornographie et érotisme. | Passent |
| **Sites choquants (gore)** | Violence réelle, blessures. | Passent |
| **Jeux d'argent** <span className="badge-premium">Premium</span> | Casinos et paris en ligne. | Passent |
| **Sites de rencontres** <span className="badge-premium">Premium</span> | Tinder, Badoo, Meetic et autres sites de rencontres. | Passent |
| **Piratage** <span className="badge-premium">Premium</span> | Films, séries, jeux et logiciels partagés illégalement. | Passent |
| **Liens raccourcis et redirections** <span className="badge-premium">Premium</span> | bit.ly et autres, ou lien qui mène à un autre site. | Passent |

Un lien dangereux ou suspect que vous décochez reste signalé à votre équipe. Les sites pour adultes et les sites choquants restent permis dans les salons 18+. Un lien raccourci est toujours suivi : s'il mène à un site dangereux, il est traité comme un lien dangereux, sans Premium.

### Action {#links-action}

L'action vaut pour tous les liens cochés :

- “**Supprimer le message seulement**” : le message disparaît, sans sanction.
- “**Supprimer et envoyer une alerte**” : le message disparaît, et votre équipe choisit la sanction depuis l'[alerte](#links-alerts).
- **Une sanction** : le message disparaît et son auteur est sanctionné automatiquement, avec la durée de votre choix. Un membre reçoit une sanction par minute au plus.

L'auteur d'un message supprimé en est averti dans le salon par un court message, effacé après 8 secondes. Vous pouvez le couper dans “**Alertes**”.

### Alertes {#links-alerts}

Chaque alerte est un [signalement](./reports.md) : elle montre le lien, l'adresse à laquelle il mène et la raison. Votre équipe la prend en charge, choisit une sanction, supprime le message avec “**Supprimer le message**”, ou laisse passer le site à l'avenir avec “**Autoriser ce domaine**”.

Supprimer le message demande la permission **Gérer les messages**, autoriser un domaine demande **Gérer le serveur**.

Les alertes arrivent dans votre [salon de signalement](./reports.md#config-channel), ou dans vos logs de modération si vous n'en avez pas. Cliquez sur “**Modifier**” à côté de “**Alertes**” pour choisir un autre salon, le rôle à mentionner, ou ne mentionner personne. Une mention part toutes les 5 minutes au plus.

### Domaines autorisés {#links-domains}

Une seule liste vaut pour le blocage et pour l'analyse, sous-domaines compris. Écrivez les domaines comme `exemple.fr`, un par ligne ou séparés par des virgules. Chaque modification s'applique tout de suite.

Un domaine autorisé n'est jamais supprimé par l'analyse. S'il figure dans une liste de sites malveillants, vous recevez une alerte. S'il redirige vers un autre site, c'est la destination qui est vérifiée.

**Limites :** 25 domaines, 100 avec le [Premium](/premium).

### Invitations {#links-invites}

Les invitations Discord se règlent dans [Autres serveurs](#servers), et l'écran Liens rappelle ce qui leur arrive. Quand “**Bloquer les liens**” est actif :

- si Autres serveurs les trie avec une liste, le blocage les laisse passer et vos listes décident ;
- sinon, elles sont bloquées comme les autres liens.

L'option “**Bloquer aussi les invitations**”, dans la règle Liens, les refuse toutes, même celles que vos listes acceptent.

### Tester un lien {#links-test}

En bas de l'écran de l'analyse, cliquez sur “**Tester un lien**” et collez l'adresse : RaidProtect la suit et vous dit ce qu'il en ferait, sans rien supprimer.

### Exceptions {#links-ignored}

Par défaut, l'analyse ne vérifie ni votre équipe (permissions **Gérer le serveur** ou **Gérer les messages**) ni les bots. Dans “**Exceptions**”, vous pouvez les inclure, sauf le propriétaire du serveur, et choisir des salons, des rôles et des membres dont les liens passent toujours. Un bot n'est jamais sanctionné, seul son message est supprimé.

### Réglages avancés <span className="badge-premium">Premium</span> {#links-advanced}

Avec le [Premium](/premium), chaque type de lien a sa propre action : signaler, supprimer, supprimer et alerter, ou supprimer et sanctionner. Vous choisissez aussi les thèmes permis dans les salons 18+.

## ✉️ Messages {#rules}

Les règles **Messages** bloquent des mots, des regex ou les [règles toutes prêtes](#rules-catalog) de RaidProtect dans les messages. Comme les [Filtres de Discord](#discord), elles passent par l'AutoMod de Discord : le message est bloqué avant d'être envoyé.

Discord n'accepte que 6 règles de mots par serveur. RaidProtect y range toutes vos règles, jusqu'à **25 règles** : “**Place chez Discord**” montre combien des 6 sont utilisées, y compris celles d'autres administrateurs ou d'autres bots. Avec le [Premium](/premium), RaidProtect [applique lui-même](#rules-raidprotect) les règles qui n'y tiennent pas.

Pour les ouvrir, cliquez sur “**Configurer**” à côté de “**Messages**” dans l'Automod.

<Settings start="contentRules" />

### Ajouter une règle {#rules-add}

Choisissez le type de règle dans le menu “**Ajouter une règle…**” :

| Type | Ce que la règle bloque |
| --- | --- |
| **Liste de mots** | Les messages qui contiennent l'un des mots. Un mot ou une expression par ligne, 60 caractères au plus chacun et 1 000 mots au plus. Les jokers de Discord sont acceptés : `mot*` bloque ce qui commence par « mot », `*mot*` tout ce qui le contient. |
| **Regex** | Les messages dans lesquels l'une des regex trouve un passage. Une regex par ligne, 10 au plus, 260 caractères au plus chacune, dans le dialecte de Discord (Rust) : sans assertions avant ou arrière ni références arrière. Une regex que Discord refuserait est signalée avant l'enregistrement, avec le passage en cause. Réservé aux habitués : une regex mal écrite bloque des messages ordinaires. Essayez-la d'abord sur [regex101](https://regex101.com/?flavor=rust). |
| **Mentions** | Les mentions de membres et de rôles écrites dans un message : toutes sauf celles choisies, ou seulement celles choisies (25 membres et 25 rôles au plus). Le ping d'une réponse passe toujours, et `@everyone` et `@here` ne sont pas concernés. |
| **Règle toute prête** | Voir [Règles toutes prêtes](#rules-catalog). |

Une règle de mots peut aussi recevoir des regex, et inversement : son écran a une ligne “**Mots bloqués**” et une ligne “**Regex**”, et elle bloque le message dès que l'une des deux trouve quelque chose. Un **exemple** de message à bloquer est conseillé : voir [Vérifications](#rules-checks).

Un serveur a 25 règles sur les messages au plus. Pour en ajouter une au-delà, supprimez-en une autre.

### Règles toutes prêtes {#rules-catalog}

RaidProtect écrit et entretient ces règles pour vous :

| Règle | Ce qu'elle bloque |
| --- | --- |
| **Emojis natifs** | Les emojis Unicode (😀, 🎉…), drapeaux compris. Les emojis personnalisés des serveurs passent, comme ceux que vous ajoutez dans “**Emojis autorisés**”. |
| **Alphabets autorisés** | Les messages écrits dans un autre alphabet que ceux choisis (latin, cyrillique, grec, hébreu, arabe, coréen, japonais, chinois, thaï, indien). Chiffres, ponctuation et emojis passent toujours. |
| **Zalgo** | Le texte surchargé d'accents empilés, qui déborde sur les messages voisins. |
| **Caractères invisibles** | Les espaces invisibles qui servent à contourner les filtres ou à envoyer des messages vides. |
| **Liens** | Les messages qui contiennent un lien, y compris les liens masqués et les liens écrits sans `https://` vers les extensions de domaine les plus utilisées par les arnaques (`.top`, `.cfd`, `.sbs`, `.xin`…). Elle s'active aussi depuis l'écran [Liens](#links-block) et suit vos [domaines autorisés](#links-domains). |
| **Invitations** | Toutes les invitations Discord, sauf l'adresse personnalisée de votre serveur. Elle s'active aussi avec le mode “**Toutes refusées**” d'[Autres serveurs](#servers-working). |
| **Mise en forme** | La mise en forme choisie : gros titres, petit texte, citations, listes, blocs de code, spoilers, liens masqués. |

Quand une règle a une nouvelle version, sa ligne “**Version**” le dit. Sans Premium, cliquez sur “**Mettre à jour**”. Avec le [Premium](/premium), elle passe seule à la dernière version.

### Réglages d'une règle {#rules-settings}

Cliquez sur une règle dans “**Modifier une règle…**” pour régler :

| Réglage | Effet |
| --- | --- |
| “**Mots autorisés & Exceptions**” | Les mots autorisés ne déclenchent jamais la règle, même s'ils contiennent un mot bloqué : 100 au plus, 60 caractères au plus chacun, jokers `*` acceptés. Les règles Zalgo, Caractères invisibles et Mise en forme n'en ont pas. Les exceptions sont les rôles et les salons ou catégories (25 au plus de chaque) dont les messages passent. Une catégorie couvre tous ses salons. Discord accepte 20 rôles par règle : au-delà, la règle doit être [appliquée par RaidProtect](#rules-raidprotect). Un membre seul ne peut pas être exempté. |
| “**Nom, message et raison**” | Le nom de la règle, le message affiché à l'auteur du message bloqué à la place de celui de Discord, et la raison jointe aux sanctions. Un message propre à la règle lui coûte une des 6 règles de Discord, partagée seulement avec les règles qui ont le même message. |
| “**Sanction**” | La sanction RaidProtect posée quand la règle bloque un message. Une nouvelle règle commence par une exclusion temporaire de 10 minutes. “**Aucune, message bloqué seulement**” ne sanctionne pas. Si plusieurs règles bloquent le même message, la sanction la plus lourde s'applique. |
| “**Exemples**” | Des messages que la règle doit bloquer, et d'autres, proches, qu'elle doit laisser passer. 10 au plus dans chaque liste. Quand un message à laisser passer est bloqué, l'écran cite le mot ou la regex en cause. |

Sous la description de la règle, une ligne dit où elle tourne : “**Discord, règle « Messages »**”, “**RaidProtect**” avec le Premium, ou “**Non appliquée**” avec la raison (les 6 règles de Discord sont pleines, trop d'exceptions, un motif que Discord ne sait pas lire).

Quand les 6 règles de Discord sont pleines, les places vont aux règles les plus anciennes. Sans Premium, la liste le signale : désactivez une règle qui peut attendre, et sa place revient à la suivante à l'enregistrement. Si une règle adoptée ne trouve pas de place, l'écran prévient que l'originale sera supprimée de Discord sans être remplacée : faites-lui de la place, ou retirez-la pour garder l'originale.

### Règles appliquées par RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

Avec le [Premium](/premium), une règle qui ne tient pas chez Discord est appliquée par RaidProtect, avec les mêmes mots, les mêmes exceptions et la même sanction. C'est le cas quand :

- les 6 règles de mots de Discord sont pleines ;
- la règle exempte plus de 20 rôles ;
- Discord ne sait pas lire son motif ;
- une [règle de profil](#profile-raidprotect) a ses propres exceptions, ou la règle de profil du serveur appartient à un administrateur ou à un autre bot.

Discord bloque un message avant son envoi. RaidProtect, lui, le supprime juste après, et vérifie aussi les messages modifiés. Les membres qui ont la permission **Administrateur** ou **Gérer le serveur** ne sont jamais visés, comme chez Discord.

“**Budget d'exécution**”, en haut de la liste, montre la part déjà utilisée par ces règles. Une règle qui le ferait dépasser est refusée : allégez-la, ou désactivez-en une autre. Si une règle devient trop lourde à vérifier, RaidProtect la coupe et son écran le dit : modifiez son motif pour la relancer.

Si le serveur perd le Premium, ces règles sont gardées mais ne sont plus appliquées.

### Vérifications avant l'enregistrement {#rules-checks}

Avant d'enregistrer, RaidProtect teste chaque règle :

- ses exemples sont rejoués à chaque modification : elle doit bloquer les messages à bloquer et laisser passer les autres ;
- elle est essayée sur des messages et des pseudos ordinaires, dans plusieurs langues. Si elle en bloquerait une part notable, RaidProtect vous prévient avec des exemples, et refuse de l'enregistrer au-delà d'une limite ;
- une règle qui bloquerait tous les messages, ou qui existe déjà en double, est refusée.

Une règle à corriger empêche l'enregistrement : l'écran dit laquelle et pourquoi.

### Enregistrer {#rules-save}

Vos changements restent en attente jusqu'à ce que vous cliquiez sur “**Enregistrer**” : ils partent alors vers Discord en une fois. “**Annuler les modifications**” revient à la dernière version enregistrée. L'écran de l'Automod rappelle les modifications non enregistrées, avec qui les a faites.

:::warning
RaidProtect a besoin de la permission **Gérer le serveur** pour créer ses règles AutoMod, et de **Exclure temporairement des membres** pour poser les exclusions.
:::

### Règles d'autres administrateurs {#rules-adopt}

RaidProtect ne modifie pas les règles de mots créées par un administrateur ou un autre bot. Elles sont listées dans “**Règles d'autres administrateurs**”.

Choisissez-en une dans “**Adopter une règle…**” pour la gérer depuis RaidProtect : elle devient une seule règle, avec ses mots, ses regex, ses exceptions et son message, et l'originale est supprimée une fois les règles de RaidProtect créées.

## 🔗 Autres serveurs {#servers}

Le filtre **Autres serveurs** contrôle ce qui renvoie vers d'autres serveurs Discord : les **invitations**, les **messages transférés**, les **liens de salon** et les **liens d'événement**, ainsi que les **tags de serveur** affichés par vos membres. Il bloque la publicité sauvage et les serveurs concurrents ou malveillants, sans toucher à vos partenaires.

### Comment ça marche ? {#servers-working}

Trois comportements se règlent séparément, chacun sur l'un de ces modes :

- “**Désactivé**” : rien n'est filtré.
- “**Liste noire**” : les serveurs de la liste sont refusés, les autres passent.
- “**Liste blanche**” : seuls les serveurs de la liste passent, tous les autres sont refusés.
- “**Toutes refusées**”, pour les invitations seulement : Discord refuse toute invitation avant l'envoi, sans tenir compte de vos listes. C'est la [règle toute prête](#rules-catalog) “**Invitations**”.

| Comportement | Ce qui se passe s'il est refusé |
|---|---|
| **Invitation** | Le message contenant l'invitation est supprimé. Les liens `ptb.` et `canary.` comptent aussi, et les invitations cachées dans un embed, un composant ou un message transféré sont lues, comme les messages modifiés après coup. |
| **Message transféré ou lien de salon** | Le message transféré depuis ce serveur, ou contenant un lien vers l'un de ses salons ou de ses événements, est supprimé. |
| **Tag de serveur affiché** | Le membre est mis en **quarantaine** avec le [rôle Jail](./sanctions.mdx#jail). Elle est levée dès qu'il retire le tag. |

Votre propre serveur passe toujours, par n'importe laquelle de ses invitations, et votre équipe (permissions **Gérer le serveur** ou **Gérer les messages**) n'est jamais visée. Les invitations et tags des serveurs de RaidProtect passent aussi toujours.

### Configuration {#servers-config}

1. Dans l'Automod, cliquez sur “**Configurer**” à côté de “**Autres serveurs**”.
2. Activez le filtre avec l'interrupteur en haut à droite, puis choisissez un mode pour chaque comportement.

<Settings start="serverRefs" />

#### Invitations d'ami et de groupe <span className="badge-premium">Premium</span> {#servers-private}

Une invitation d'ami ou de groupe privé ne mène à aucun serveur. En bas de l'écran des [listes](#servers-lists), le sélecteur “**Invitations d'ami et de groupe**” règle leur sort à part, dès que le mode “**Invitation**” n'est pas sur “**Désactivé**” :

- “**Suivre la liste**” *(par défaut)* : elles passent en liste noire, et sont supprimées en liste blanche.
- “**Toujours autorisées**” : acceptées, quelle que soit la liste.
- “**Toujours supprimées**” : supprimées, quelle que soit la liste.

Sans Premium, elles suivent toujours la liste.

:::tip
Si vous quittez l'écran d'un filtre que vous avez modifié sans l'avoir activé, RaidProtect vous propose de l'activer avant de repartir (“**Laisser désactivé**” est présélectionné).
:::

### Sanction {#servers-sanction}

Chaque message refusé est supprimé. Dans “**Sanction des messages supprimés**”, choisissez en plus une sanction pour son auteur, ou “**Message supprimé seulement**”. Pour un timeout, un mute, un jail ou un bannissement, choisissez aussi sa durée.

La sanction s'applique au plus une fois par minute et par membre : un membre qui colle plusieurs invitations d'affilée n'est sanctionné qu'une fois.

Si l'[AutoMod de Discord](./anti-spam.mdx#automod) a déjà bloqué le message, il n'y a rien à supprimer : nous n'appliquons notre sanction que si elle est plus lourde que celle de Discord.

### Exceptions {#servers-ignored}

L'écran “**Exceptions**” regroupe ce que le filtre laisse toujours passer, 25 au plus pour chaque sélecteur :

- “**Salons et catégories ignorés**” : par exemple votre salon de partenariats. Aucun message de ces salons, de leurs fils ni des salons de ces catégories n'est supprimé ni sanctionné. Les salons d'annonces et les forums peuvent aussi être choisis.
- “**Rôles ignorés**” : aucun message d'un membre qui porte l'un de ces rôles n'est supprimé ni sanctionné.
- “**Membres ignorés**” : aucun message de ces membres n'est supprimé ni sanctionné. Pratique pour un membre de votre équipe qui poste les invitations de vos partenaires sans avoir la permission Gérer les messages.

Le contrôle du **tag de serveur** affiché reste actif dans les salons ignorés : il vise le membre, pas le salon où il écrit.

### Listes de serveurs {#servers-lists}

Les listes ont leur propre écran : dans l'écran du filtre, cliquez sur “**Configurer**” à côté de “**Listes**”. Il réunit, de haut en bas, la liste noire et ses deux interrupteurs, la liste blanche et ses deux interrupteurs, puis les [invitations d'ami et de groupe](#servers-private).

Chaque liste a son sélecteur, “**Liste noire**” et “**Liste blanche**”, avec le nombre de serveurs qu'elle contient. Un second sélecteur montre la suite de la liste au-delà de 25 serveurs.

1. Dans le sélecteur de la liste, choisissez “**Ajouter des serveurs**”.
2. Collez une ou plusieurs invitations encore valides (par ex. `discord.gg/exemple`), séparées par des virgules, des espaces ou des retours à la ligne : le nom et l'identifiant de chaque serveur en sont lus. Un identifiant seul n'est pas accepté. Une invitation invalide ou expirée est signalée sans bloquer les autres.

Un serveur déjà présent change simplement de liste. Pour retirer des serveurs, sélectionnez-les dans le sélecteur de leur liste.

**Limites :** 25 serveurs par liste, 50 par liste avec le [Premium](/premium). Sans Premium, le second sélecteur est grisé et annonce les 25 places en plus ; un serveur qui repasse en gratuit garde ses entrées.

#### Interrupteurs des listes {#servers-switches}

Quatre interrupteurs complètent les listes sans y occuper de place. Chacun se lit comme une entrée de sa liste : “**Inclure**” l'ajoute, “**Retirer**” l'enlève. Sous la liste noire :

- “**Serveurs 18+**” : refuse les invitations vers un serveur que Discord marque 18+.
- “**Serveurs de moins de 1 000 membres**” : refuse les invitations vers les petits serveurs.

Sous la liste blanche :

- “**Serveurs vérifiés**” : accepte les invitations vers un serveur vérifié par Discord (marques, éditeurs, créateurs) et les serveurs officiels de Discord, comme Discord Town Hall et Discord Developers.
- “**Serveurs de plus de 10 000 membres**” : accepte les invitations vers les grands serveurs.

Les interrupteurs de la liste noire ne servent que si “**Invitation**” est en liste noire, et ceux de la liste blanche que s'il est en liste blanche (les serveurs vérifiés valent aussi pour les autres comportements réglés en liste blanche). Un interrupteur sans effet le signale sous son nom. Les messages transférés, liens de salon et tags ne portent que l'identifiant du serveur : les seuils de membres et le 18+ ne les concernent pas. Votre serveur et ceux de RaidProtect passent toujours.

Avec le [Premium](/premium), les deux seuils de membres se personnalisent : le bouton “**Configurer**” remplace “**Inclure**” et ouvre une fenêtre où vous cochez l'interrupteur et saisissez le nombre de membres (jusqu'à 1 000 000). Laissé vide, le seuil reprend sa valeur par défaut, 1 000 pour les petits serveurs et 10 000 pour les grands.

:::tip
Pour n'autoriser que les invitations de vos partenaires, réglez “**Invitation**” sur “**Liste blanche**” et ajoutez vos partenaires à la liste blanche. Une liste blanche vide refuse toutes les invitations vers d'autres serveurs.
:::

### Logs {#servers-logs}

Chaque sanction et chaque quarantaine sont notées dans vos [logs de modération](./moderation.mdx#logs), avec le serveur et le salon concernés. Un message supprimé sans sanction (“**Message supprimé seulement**”) est aussi noté. Les sanctions apparaissent dans l'[historique des sanctions](./sanctions.mdx), avec les motifs « Invitation vers un serveur refusé », « Invitation d'ami ou de groupe refusée » (Premium), « Message transféré ou lien de salon d'un serveur refusé » ou « Tag d'un serveur refusé ».

## 👤 Profils des membres {#profile}

Les règles **Profils des membres** repèrent les noms qui posent problème : symboles pour remonter en haut de la liste des membres, lettres stylisées, autres alphabets, ou mots et regex de votre choix. Le membre est **mis en quarantaine par Discord** : tant que son nom correspond, il ne peut plus écrire, réagir ni rejoindre un salon vocal. La quarantaine est levée dès qu'il change de nom.

Discord n'accepte qu'**une règle de profil par serveur**, de 10 regex et 1 000 mots au plus. RaidProtect y range toutes vos règles de profil, jusqu'à **10 règles** : “**Règle de profil de Discord**” montre la place utilisée. Avec le [Premium](/premium), RaidProtect [applique lui-même](#profile-raidprotect) celles qui n'y tiennent pas.

Pour les ouvrir, cliquez sur “**Configurer**” à côté de “**Profils des membres**” dans l'Automod.

<Settings start="profileRules" />

### Ajouter une règle {#profile-add}

Choisissez le type de règle dans le menu “**Ajouter une règle…**” :

| Type | Ce que la règle repère |
| --- | --- |
| **Liste de mots** | Les noms qui contiennent l'un des mots. Mêmes limites et mêmes jokers que pour les [messages](#rules-add). |
| **Regex** | Les noms dans lesquels l'une des regex trouve un passage. 10 au plus, dans le dialecte de Discord. |
| **Hoisting** | Les noms qui commencent par un symbole (`!`, `.`, `(`…) pour remonter en haut de la liste des membres. |
| **Caractères spéciaux dans le nom** | Les noms en lettres stylisées (𝓐, Ⓐ, Ａ, ᴀ), qui échappent à la recherche et aux filtres. |
| **Alphabets autorisés dans le nom** | Les noms écrits dans un autre alphabet que ceux choisis (latin, cyrillique, grec, hébreu, arabe, coréen, japonais, chinois, thaï, indien). Chiffres, ponctuation et emojis passent toujours. |

Les trois dernières sont des règles toutes prêtes, entretenues par RaidProtect comme celles des [messages](#rules-catalog).

### Rôles exemptés et rôle de renommage {#profile-common}

Deux réglages valent pour toutes vos règles de profil. Ils se choisissent en haut de l'écran “**Profils des membres**” :

| Réglage | Effet |
| --- | --- |
| “**Rôles exemptés**” | Leurs membres ne sont jamais mis en quarantaine pour leur nom. 20 rôles au plus. |
| “**Rôle de renommage**” | Donné aux membres mis en quarantaine, retiré dès que leur nom est corrigé. Avec la permission **Changer le pseudo**, ils peuvent corriger leur nom eux-mêmes. “**En créer un pour moi**” crée un rôle qui n'a que cette permission. |

:::warning
Pour donner le rôle de renommage, RaidProtect a besoin de la permission **Gérer les rôles**, et son rôle doit être placé au-dessus du rôle de renommage. Un rôle qui porte des permissions de modération, ou géré par une intégration, n'est jamais donné. L'écran prévient s'il y a un problème.
:::

### Réglages d'une règle {#profile-settings}

Cliquez sur une règle dans “**Modifier une règle…**” pour régler son nom, sa raison, ses mots autorisés et, pour une règle de mots ou de regex, ses exemples. Une règle de mots ou de regex peut aussi poser une “**Sanction en plus**” de la quarantaine, avec la raison comme motif. “**Aucune, la quarantaine seulement**” ne sanctionne pas. Les règles toutes prêtes mettent en quarantaine, sans sanction.

Les règles de profil passent par les mêmes [vérifications](#rules-checks) et le même [enregistrement](#rules-save) que les règles sur les messages.

### Renommage automatique <span className="badge-premium">Premium</span> {#profile-rename}

Avec le [Premium](/premium), RaidProtect peut corriger lui-même le pseudo d'un membre mis en quarantaine, ce qui lève la quarantaine. L'interrupteur “**Renommage automatique**” se trouve sur l'écran de chacune des trois règles toutes prêtes :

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

Avec le [Premium](/premium), une règle de profil peut avoir ses propres rôles exemptés, en plus de ceux de toutes les règles : cliquez sur “**Modifier**” à côté de “**Mots autorisés & Exceptions**”, sur l'écran de la règle. Discord ne sait pas le faire, donc RaidProtect applique cette règle lui-même, comme celles qui ne tiennent pas dans la règle de profil de Discord.

Le nom des membres est vérifié à leur arrivée et à chaque changement. Un nom refusé met le membre en quarantaine avec le [rôle Jail](./sanctions.mdx#jail), et elle est levée dès que son nom ne pose plus problème. Sans rôle Jail configuré, ces règles ne mettent personne en quarantaine : l'écran le signale.

### Règle de profil d'un administrateur {#profile-adopt}

Si un administrateur ou un autre bot a déjà créé la règle de profil du serveur, elle prend la seule place : vos règles n'y entrent pas tant qu'elle existe (avec le Premium, [RaidProtect les applique](#profile-raidprotect)). Choisissez-la dans “**Adopter la règle…**” : ses mots et regex deviennent vos règles, ses rôles exemptés deviennent ceux de toutes vos règles de profil, et l'originale est supprimée à l'enregistrement, juste avant la création de celle de RaidProtect.

## 🛡️ Filtres de Discord {#discord}

Les **Filtres de Discord** sont les trois filtres de l'AutoMod de Discord, réglés depuis RaidProtect. Discord les applique lui-même : le message est bloqué avant d'être envoyé, et personne ne le voit.

- **Spam de mentions** : bloque un message qui mentionne trop de membres et de rôles à la fois.
- **Spam** : bloque les messages que Discord reconnaît comme du spam. Discord décide seul de ce qui en est.
- **Mots signalés** : bloque les mots des listes que Discord tient à jour.

Pour les ouvrir, cliquez sur “**Configurer**” à côté de “**Filtres de Discord**” dans l'Automod, puis choisissez un filtre. Chaque filtre s'active avec son interrupteur. Un filtre jamais réglé démarre désactivé.

:::warning
RaidProtect a besoin de la permission **Gérer le serveur** pour créer et modifier les règles AutoMod de Discord.
:::

### Spam de mentions {#discord-mentions}

- “**Mentions par message**” : choisissez 5, 10, 15, 20, 30 ou 50 mentions par message au plus (20 par défaut), ou cliquez sur “**Personnalisé**” pour n'importe quel nombre de 1 à 50. Chaque membre et chaque rôle comptent une fois.
- “**Détection des raids de mentions**” : Discord repère aussi les mentions envoyées en rafale sur plusieurs messages. Elle est activée par défaut.

### Mots signalés {#discord-words}

- “**Listes de Discord**” : cochez les listes à bloquer, “**Grossièretés**”, “**Contenu sexuel**” et “**Insultes et injures**”. Les deux dernières sont cochées par défaut.
- “**Mots autorisés**” : des mots jamais bloqués, même s'ils sont dans une liste. Un mot par ligne ou séparés par des virgules, 60 caractères au plus par mot et 1 000 mots au plus. Les jokers `*` de Discord sont acceptés.
- “**Mots autorisés par RaidProtect**” : des mots que les listes de Discord bloquent à tort dans la langue du serveur. En français, une liste autorise « retard » et toutes ses formes. Cochez-la dans la fenêtre des mots autorisés. RaidProtect tient ces listes à jour : elles suivent la dernière version avec le [Premium](/premium), ou quand vous cliquez sur “**Mettre à jour les règles**” sans Premium.
- “**Mots les plus bloqués**” <span className="badge-premium">Premium</span> : les 20 mots des listes de Discord qui ont bloqué le plus de messages ces 30 derniers jours. Choisissez-les dans “**Autoriser**” pour les ajouter à vos mots autorisés. RaidProtect ne garde que le mot, jamais le message.

### Réglages communs {#discord-common}

Chaque filtre a ses propres réglages :

| Réglage | Effet |
|---|---|
| “**Exceptions**” | Les rôles (20 au plus) et les salons ou catégories (25 au plus) que le filtre laisse passer. Une catégorie couvre tous ses salons. Discord ne permet pas d'exempter un membre seul. |
| “**Message à l'auteur**” | Le message que Discord affiche à l'auteur du message bloqué. Laissez vide pour n'en afficher aucun. |
| “**Salon d'alerte**” | Le salon où Discord poste une alerte avec le message bloqué. Sans salon, pas d'alerte. |
| “**Sanction**” | La sanction RaidProtect posée quand Discord bloque un message : avertissement, exclusion temporaire (par défaut, 10 minutes), mute, jail, expulsion, softban ou bannissement. “**Aucune, message bloqué seulement**” ne sanctionne pas. |

Les changements partent vers Discord quand vous enregistrez.

### Règles déjà créées dans Discord {#discord-existing}

Discord n'accepte qu'un filtre de chaque type par serveur. Si vous en avez déjà réglé un dans les paramètres du serveur, RaidProtect le reprend avec ses réglages et son nom : il le modifie, il ne le remplace jamais.

## Questions fréquentes {#faq}

### Comment bloquer les liens sur mon serveur Discord ?

Dans `/settings` > Protection > Automod > Liens, activez “**Bloquer les liens**”, ajoutez vos [domaines autorisés](#links-domains) et enregistrez. Pour laisser passer les liens et ne supprimer que les dangereux, activez plutôt l'[analyse des liens](#links-scan).

### Mes partenaires peuvent-ils toujours partager leur invitation ?

Oui. Ajoutez-les à la liste blanche du filtre Autres serveurs, ou laissez-les hors de la liste noire. Vous pouvez aussi [ignorer le salon](#servers-ignored) où vous publiez vos partenariats.

### Que se passe-t-il quand un membre retire le tag refusé ?

Sa quarantaine est levée automatiquement.

### Les modérateurs sont-ils filtrés ?

Non. Les membres qui ont la permission Gérer le serveur ou Gérer les messages ne sont jamais visés par le filtre Autres serveurs.
