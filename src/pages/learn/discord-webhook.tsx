import React, {type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import Rich from '@site/src/components/AdventCalendar/Rich';
import LearnArticle, {type LearnContent} from '@site/src/components/learn/LearnArticle';
import Figure from '@site/src/components/learn/visuals/Figure';
import {WebhookScene} from '@site/src/components/learn/visuals/attacks';

export default function DiscordWebhookPage(): ReactNode {
  const content: LearnContent = {
    slug: 'discord-webhook',
    kind: 'explainer',
    published: '2026-12-27',
    metaTitle: translate({id: 'learn.discord-webhook.metaTitle', message: "Webhook Discord volé ou qui spamme : que faire ?"}),
    metaDescription: translate({id: 'learn.discord-webhook.metaDescription', message: "Un webhook poste des arnaques sur votre serveur Discord ? Comment le supprimer, trouver d’où vient la fuite et éviter que ça recommence."}),
    term: translate({id: 'learn.discord-webhook.term', message: "Webhook Discord"}),
    title: translate({id: 'learn.discord-webhook.title', message: "Webhook Discord : l’arrêter quand il spamme"}),
    definition: translate({id: 'learn.discord-webhook.definition', message: "Un webhook est une adresse web qui permet de publier dans un salon Discord sans compte ni bot. Quiconque possède cette adresse peut poster. S’il spamme, supprimez-le : son adresse cesse aussitôt de marcher."}),
    definitionText: translate({id: 'learn.discord-webhook.definition', message: "Un webhook est une adresse web qui permet de publier dans un salon Discord sans compte ni bot. Quiconque possède cette adresse peut poster. S’il spamme, supprimez-le : son adresse cesse aussitôt de marcher."}),
    sections: [
      {
        heading: translate({id: 'learn.discord-webhook.s1.h', message: "À quoi sert un webhook ?"}),
        body: (
          <>
            <p><Rich text={translate({id: 'learn.discord-webhook.s1.1', message: "Il relie un service extérieur à un salon : une nouvelle vidéo, une mise à jour, une vente en boutique. Le service envoie son message à l’adresse du webhook, et Discord l’affiche avec le nom et l’image de votre choix."})} /></p>
            <p><Rich text={translate({id: 'learn.discord-webhook.s1.2', message: "**Cette adresse est un mot de passe.** Discord ne vérifie pas qui l’utilise. En revanche, elle ne permet que de publier : elle ne donne accès ni à vos membres, ni aux autres messages."})} /></p>
          </>
        ),
      },
      {
        heading: translate({id: 'learn.discord-webhook.s2.h', message: "Arrêter un webhook qui spamme"}),
        body: (
          <>
            <ol>
              <li><Rich text={translate({id: 'learn.discord-webhook.s2.1.1', message: "**Ouvrez les paramètres du serveur**, puis « Intégrations » et « Webhooks »."})} /></li>
              <li><Rich text={translate({id: 'learn.discord-webhook.s2.1.2', message: "**Trouvez celui qui poste.** Méfiez-vous du nom affiché sur les messages : il peut être changé à chaque envoi. Fiez-vous au salon."})} /></li>
              <li><Rich text={translate({id: 'learn.discord-webhook.s2.1.3', message: "**Supprimez-le.** Changer son nom ou son salon ne sert à rien, l’adresse resterait valable."})} /></li>
              <li><Rich text={translate({id: 'learn.discord-webhook.s2.1.4', message: "**Supprimez les messages** et prévenez vos membres de ne pas cliquer."})} /></li>
            </ol>
            <Figure caption={translate({id: 'learn.discord-webhook.s2.2', message: "Une fois le webhook supprimé, l’adresse volée ne sert plus à rien."})}>
              <WebhookScene />
            </Figure>
            <p><Rich text={translate({id: 'learn.discord-webhook.s2.3', message: "**Bannir ne marche pas**, puisqu’il n’y a pas de compte derrière. L’AutoMod de Discord n’aide pas non plus : il ne contrôle ni les bots, ni les webhooks."})} /></p>
          </>
        ),
      },
      {
        heading: translate({id: 'learn.discord-webhook.s3.h', message: "D’où vient la fuite ?"}),
        body: (
          <>
            <ul>
              <li><Rich text={translate({id: 'learn.discord-webhook.s3.1.1', message: "**L’adresse a été partagée** : une capture d’écran, un message, un projet publié sur GitHub."})} /></li>
              <li><Rich text={translate({id: 'learn.discord-webhook.s3.1.2', message: "**Le service relié a été piraté**, ou sa configuration était visible."})} /></li>
              <li><Rich text={translate({id: 'learn.discord-webhook.s3.1.3', message: "**Un compte de l’équipe est piraté** et a créé le webhook lui-même. C’est le cas le plus grave : vérifiez [ce qu’il a changé d’autre](/learn/hacked-account)."})} /></li>
            </ul>
            <p><Rich text={translate({id: 'learn.discord-webhook.s3.2', message: "Pour savoir qui a créé le webhook, regardez les logs du serveur : les vôtres dans Discord, ou ceux de [RaidProtect](/docs/features/logs)."})} /></p>
          </>
        ),
      },
      {
        heading: translate({id: 'learn.discord-webhook.s4.h', message: "Éviter que ça recommence"}),
        body: (
          <>
            <ul>
              <li><Rich text={translate({id: 'learn.discord-webhook.s4.1.1', message: "**Réservez la permission « Gérer les webhooks »** aux administrateurs : elle permet de voir les adresses et d’en créer. C’est l’une des [permissions à risque](/learn/discord-permissions)."})} /></li>
              <li><Rich text={translate({id: 'learn.discord-webhook.s4.1.2', message: "**Créez un webhook par service**, avec un nom clair. En cas de fuite, vous n’en supprimez qu’un."})} /></li>
              <li><Rich text={translate({id: 'learn.discord-webhook.s4.1.3', message: "**Supprimez ceux qui ne servent plus.** L’[audit](/docs/features/audit) de RaidProtect signale les webhooks anciens."})} /></li>
              <li><Rich text={translate({id: 'learn.discord-webhook.s4.1.4', message: "**Ne publiez jamais une adresse de webhook**, même dans un salon privé."})} /></li>
            </ul>
          </>
        ),
      },
    ],
    faq: [
      {
        question: translate({id: 'learn.discord-webhook.faq.q1', message: "Peut-on savoir qui utilise un webhook ?"}),
        answer: translate({id: 'learn.discord-webhook.faq.a1', message: "Non. Discord n’affiche pas qui envoie le message. Les logs du serveur montrent seulement qui a créé, modifié ou supprimé le webhook."}),
      },
      {
        question: translate({id: 'learn.discord-webhook.faq.q2', message: "Un webhook volé peut-il pirater mon serveur ?"}),
        answer: translate({id: 'learn.discord-webhook.faq.a2', message: "Non, il ne permet que de publier dans son salon. Le danger vient des liens d’arnaque qu’il poste, car vos membres croient lire une annonce officielle."}),
      },
      {
        question: translate({id: 'learn.discord-webhook.faq.q3', message: "Un webhook peut-il mentionner @everyone ?"}),
        answer: translate({id: 'learn.discord-webhook.faq.a3', message: "Oui, c’est ce qui rend un webhook volé si gênant. Supprimez-le en premier, avant de nettoyer les messages."}),
      },
      {
        question: translate({id: 'learn.discord-webhook.faq.q4', message: "Comment changer l’adresse d’un webhook ?"}),
        answer: translate({id: 'learn.discord-webhook.faq.a4', message: "Créez-en un nouveau, mettez sa nouvelle adresse dans le service relié, puis supprimez l’ancien."}),
      },
    ],
    related: [
      {label: translate({id: 'learn.discord-webhook.rel1', message: "Les permissions Discord à risque"}), to: '/learn/discord-permissions'},
      {label: translate({id: 'learn.discord-webhook.rel2', message: "Compte Discord piraté : que faire ?"}), to: '/learn/hacked-account'},
      {label: translate({id: 'learn.discord-webhook.rel3', message: "Qu’est-ce que le spam Discord ?"}), to: '/learn/spam-discord'},
      {label: translate({id: 'learn.discord-webhook.rel4', message: "Sécuriser son serveur Discord"}), to: '/learn/secure-discord-server'},
    ],
  };
  return <LearnArticle content={content} />;
}
