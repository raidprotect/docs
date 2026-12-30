---
title: "Signaler un message ou un compte à Discord"
heading: "Signaler un message, un compte ou un serveur à Discord"
sidebar_label: Signaler une infraction à Discord
description: "Signalez un message, un profil ou un serveur à Discord, étape par étape : où cliquer, quelles preuves garder, et ce qui se passe ensuite."
keywords: ["signaler à Discord", "contacter Discord", "Trust and Safety", "harcèlement", "menaces"]
---

import Figure from '@site/src/components/learn/visuals/Figure';
import {ReportScene} from '@site/src/components/learn/visuals/defence';

Un utilisateur harcèle vos membres, diffuse du contenu illégal ou publie des informations privées ? Le bannir protège votre serveur, mais son compte reste actif ailleurs. Signalez-le à l'équipe **Confiance & Sécurité** de Discord : si l'infraction est avérée, il risque un avertissement, et jusqu'à la suppression de son compte.

## <BotIcon name="Warning" />Quelles infractions signaler ? {#types-of-violations}

- **À signaler à Discord :** les comportements **nocifs pour la communauté** (spam, promotion de contenu illégal…) et les **atteintes graves à une personne** (doxxing, harcèlement).
- **À régler sans Discord :** pour les comportements moins graves, **bannissez** l'utilisateur de votre serveur, ou [bloquez-le](https://support.discordapp.com/hc/fr/articles/217916488-Blocage-et-param%C3%A8tres-de-confidentialit%C3%A9) sur tout Discord.
- **Si vous n'êtes pas modérateur du serveur :** prévenez aussi son équipe de modération, qui se doit d'agir.

Les règles de Discord sont décrites dans sa [Charte Communautaire](https://discord.com/guidelines). Ses [Conditions d'Utilisation](https://discord.com/terms) sont plus juridiques et moins faciles à lire.

## <BotIcon name="Report" />Signaler depuis Discord {#report-to-tns}

C'est la méthode la plus rapide : Discord reçoit directement le message, avec son auteur et sa date.

<Figure caption="Le signalement se fait depuis le menu du message.">
  <ReportScene />
</Figure>

### Un message {#report-message}

1. Faites un **clic droit** sur le message, ou un **appui long** sur mobile.
2. Choisissez “**Signaler le message**”.
3. Choisissez l'infraction, précisez-la sur l'écran suivant, puis envoyez.

:::warning
**Signalez avant de supprimer.** Une fois le message effacé, vous ne pouvez plus le signaler. Bannir son auteur en supprimant ses messages récents a le même effet.
:::

### Un profil {#report-profile}

Le pseudo, l'avatar ou la bio enfreint les règles ? Ouvrez le profil, cliquez sur les **trois points**, puis “**Signaler le profil**”. Cochez ce qui pose problème.

### Un serveur {#report-server}

Sur mobile, appuyez sur le **nom du serveur**, puis faites défiler jusqu'à “**Signaler le serveur**”. Si vous ne trouvez pas l'option, signalez plusieurs messages du serveur : ce sont eux qui montrent l'infraction.

## <BotIcon name="Search" />Garder des preuves {#evidence}

<Anchor id="recover-evidences" />Gardez le **lien** de chaque message, surtout pour des faits répétés ou une plainte : clic droit sur le message, puis “**Copier le lien du message**”. Notez aussi l'[identifiant](./id.mdx) du compte, qui reste le même quand il change de pseudo.

Une capture d'écran seule ne prouve pas grand-chose à Discord, car elle est facile à falsifier. Elle reste utile pour votre équipe.

:::danger
En cas de danger immédiat, contactez d'abord les services d'urgence de votre pays. Discord ne peut pas intervenir à leur place.
:::

## <BotIcon name="Info" />Signaler un contenu illégal dans l'Union européenne {#dsa}

Si vous vivez dans l'Union européenne, vous pouvez aussi signaler un contenu illégal avec le formulaire **[discord.com/report](https://discord.com/report)**. Il demande le lien du message.

## <BotIcon name="Time" />Et après ? {#discord-response}

- **Votre signalement est anonyme.** Discord ne dit pas à la personne qui l'a signalée.
- **Le délai dépend de la gravité.** Pour le formulaire européen, Discord vise 24 à 48 heures pour les cas graves, et environ une semaine pour les autres.
- **Vous n'avez pas toujours de réponse.** Discord peut supprimer le contenu, avertir ou suspendre le compte, sans vous donner le détail.
- **N'envoyez pas dix fois le même signalement :** les doublons ralentissent le traitement.

En attendant, protégez votre serveur : [bannissez](../features/moderation.mdx#ban) le compte, et gardez une trace avec les [logs](../features/logs.md).
