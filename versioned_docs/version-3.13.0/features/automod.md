---
title: Automod
description: "L'Automod de RaidProtect règle l'AutoMod de Discord (spam de mentions, spam, mots signalés, vos propres mots, regex et règles toutes prêtes) et retire automatiquement les images d'arnaque, les fichiers d'extensions refusées et les références à d'autres serveurs Discord : invitations, messages transférés, liens de salon ou d'événement et tags de serveur."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

L'**Automod** de RaidProtect regroupe les filtres qui retirent automatiquement un contenu indésirable dès qu'il est posté. Chaque filtre a sa propre sanction pour l'auteur du message.

Les filtres s'affichent dans l'ordre Images, Messages, Autres serveurs, Fichiers, puis Filtres de Discord.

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

## ✉️ Messages {#rules}

Les règles **Messages** bloquent des mots, des regex ou les [règles toutes prêtes](#rules-catalog) de RaidProtect dans les messages. Comme les [Filtres de Discord](#discord), elles passent par l'AutoMod de Discord : le message est bloqué avant d'être envoyé.

Discord n'accepte que 6 règles de mots par serveur. RaidProtect y range toutes vos règles, jusqu'à **100 règles** : “**Place chez Discord**” montre combien des 6 sont utilisées, y compris celles d'autres administrateurs ou d'autres bots.

Pour les ouvrir, cliquez sur “**Configurer**” à côté de “**Messages**” dans l'Automod.

<Settings start="contentRules" />

### Ajouter une règle {#rules-add}

Choisissez le type de règle dans le menu “**Ajouter une règle…**” :

| Type | Ce que la règle bloque |
| --- | --- |
| **Liste de mots** | Les messages qui contiennent l'un des mots. Un mot ou une expression par ligne, 60 caractères au plus chacun et 1 000 mots au plus. Les jokers de Discord sont acceptés : `mot*` bloque ce qui commence par « mot », `*mot*` tout ce qui le contient. |
| **Regex** | Les messages dans lesquels la regex trouve un passage. Elle s'écrit dans le dialecte de Discord (Rust), 260 caractères au plus, sans assertions avant ou arrière ni références arrière. Une regex que Discord refuserait est signalée avant l'enregistrement, avec le passage en cause. |
| **Mentions** | Les mentions de membres et de rôles écrites dans un message : toutes sauf celles choisies, ou seulement celles choisies (25 membres et 25 rôles au plus). Le ping d'une réponse passe toujours, et `@everyone` et `@here` ne sont pas concernés. |
| **Règle toute prête** | Voir [Règles toutes prêtes](#rules-catalog). |

Une règle de mots ou de regex demande au moins un **exemple** de message à bloquer : voir [Vérifications](#rules-checks).

### Règles toutes prêtes {#rules-catalog}

RaidProtect écrit et entretient ces règles pour vous :

| Règle | Ce qu'elle bloque |
| --- | --- |
| **Emojis natifs** | Les emojis Unicode (😀, 🎉…), drapeaux compris. Les emojis personnalisés des serveurs passent. |
| **Alphabets autorisés** | Les messages écrits dans un autre alphabet que ceux choisis (latin, cyrillique, grec, hébreu, arabe, coréen, japonais, chinois, thaï, indien). Chiffres, ponctuation et emojis passent toujours. |
| **Zalgo** | Le texte surchargé d'accents empilés, qui déborde sur les messages voisins. |
| **Caractères invisibles** | Les espaces invisibles qui servent à contourner les filtres ou à envoyer des messages vides. |
| **Liens** | Les messages qui contiennent un lien, y compris les liens masqués. Les GIF du sélecteur et les liens Discord en sont : ajoutez `*tenor.com*` ou `*discord.com/channels*` aux mots autorisés pour les laisser passer. |
| **Mise en forme** | La mise en forme choisie : gros titres, petit texte, citations, listes, blocs de code, spoilers, liens masqués. |

Quand une règle a une nouvelle version, sa ligne “**Version**” le dit. Sans Premium, cliquez sur “**Mettre à jour**”. Avec le [Premium](/premium), elle passe seule à la dernière version.

### Réglages d'une règle {#rules-settings}

Cliquez sur une règle dans “**Modifier une règle…**” pour régler :

| Réglage | Effet |
| --- | --- |
| “**Mots autorisés**” | Des mots qui ne déclenchent jamais la règle, même s'ils contiennent un mot bloqué. 100 au plus, 60 caractères au plus chacun, jokers `*` acceptés. |
| “**Exceptions**” | Les rôles (20 au plus) et les salons ou catégories (25 au plus) dont les messages passent. Une catégorie couvre tous ses salons. Discord ne sait pas exempter un membre seul : une règle qui exempte un membre n'est pas appliquée. |
| “**Nom, message et raison**” | Le nom de la règle, le message affiché à l'auteur du message bloqué à la place de celui de Discord, et la raison jointe aux sanctions. Un message propre à la règle lui coûte une des 6 règles de Discord, partagée seulement avec les règles qui ont le même message. |
| “**Sanction**” | La sanction RaidProtect posée quand la règle bloque un message. Une nouvelle règle commence par une exclusion temporaire de 10 minutes. “**Aucune, message bloqué seulement**” ne sanctionne pas. |
| “**Exemples**” | Des messages que la règle doit bloquer, et d'autres, proches, qu'elle doit laisser passer. 10 au plus dans chaque liste. |

La ligne “**Exécution**” dit où tourne la règle : “**Discord, règle « Messages »**”, ou “**Non appliquée**” avec la raison (les 6 règles de Discord sont pleines, trop d'exceptions, un membre exempté, un motif que Discord ne sait pas lire).

### Vérifications avant l'enregistrement {#rules-checks}

Avant d'enregistrer, RaidProtect teste chaque règle :

- ses exemples sont rejoués à chaque modification : elle doit bloquer les messages à bloquer et laisser passer les autres ;
- elle est essayée sur des messages et des pseudos ordinaires, dans plusieurs langues. Si elle en bloquerait une part notable, RaidProtect vous prévient avec des exemples, et refuse de l'enregistrer au-delà d'une limite ;
- une règle qui bloquerait tous les messages, ou qui existe déjà en double, est refusée.

Une règle à corriger empêche l'enregistrement : l'écran dit laquelle et pourquoi.

### Enregistrer {#rules-save}

Vos changements restent en attente jusqu'à ce que vous cliquiez sur “**Enregistrer**” : ils partent alors vers Discord en une fois. “**Abandonner les modifications**” revient à la dernière version enregistrée. L'écran de l'Automod rappelle les modifications non enregistrées, avec qui les a faites.

:::warning
RaidProtect a besoin de la permission **Gérer le serveur** pour créer ses règles AutoMod, et de **Exclure temporairement des membres** pour poser les exclusions.
:::

### Règles d'autres administrateurs {#rules-adopt}

RaidProtect ne modifie pas les règles de mots créées par un administrateur ou un autre bot. Elles sont listées dans “**Règles d'autres administrateurs**”.

Choisissez-en une dans “**Adopter une règle…**” pour la gérer depuis RaidProtect : ses mots, regex, exceptions et message sont repris, et l'originale est supprimée une fois les règles de RaidProtect créées. Ajoutez-lui un exemple de message à bloquer : il sera demandé dès que ses mots ou sa regex changeront.

## 🔗 Autres serveurs {#servers}

Le filtre **Autres serveurs** contrôle ce qui renvoie vers d'autres serveurs Discord : les **invitations**, les **messages transférés**, les **liens de salon** et les **liens d'événement**, ainsi que les **tags de serveur** affichés par vos membres. Il bloque la publicité sauvage et les serveurs concurrents ou malveillants, sans toucher à vos partenaires.

### Comment ça marche ? {#servers-working}

Trois comportements se règlent séparément, chacun sur l'un de ces modes :

- “**Désactivé**” : rien n'est filtré.
- “**Liste noire**” : les serveurs de la liste sont refusés, les autres passent.
- “**Liste blanche**” : seuls les serveurs de la liste passent, tous les autres sont refusés.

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

### Mes partenaires peuvent-ils toujours partager leur invitation ?

Oui. Ajoutez-les à la liste blanche du filtre Autres serveurs, ou laissez-les hors de la liste noire. Vous pouvez aussi [ignorer le salon](#servers-ignored) où vous publiez vos partenariats.

### Que se passe-t-il quand un membre retire le tag refusé ?

Sa quarantaine est levée automatiquement.

### Les modérateurs sont-ils filtrés ?

Non. Les membres qui ont la permission Gérer le serveur ou Gérer les messages ne sont jamais visés par le filtre Autres serveurs.
