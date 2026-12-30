import React, {type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import Rich from '@site/src/components/AdventCalendar/Rich';
import LearnArticle, {type LearnContent} from '@site/src/components/learn/LearnArticle';
import Figure from '@site/src/components/learn/visuals/Figure';
import {PermissionsScene} from '@site/src/components/learn/visuals/defence';

export default function DiscordPermissionsPage(): ReactNode {
  const content: LearnContent = {
    slug: 'discord-permissions',
    kind: 'explainer',
    published: '2026-12-27',
    metaTitle: translate({id: 'learn.discord-permissions.metaTitle', message: "Permissions Discord : lesquelles sont dangereuses ?"}),
    metaDescription: translate({id: 'learn.discord-permissions.metaDescription', message: "Administrateur, Gérer les rôles, Gérer les webhooks : ce que chaque permission Discord permet vraiment, lesquelles sont à risque et à qui les donner."}),
    term: translate({id: 'learn.discord-permissions.term', message: "Permissions Discord"}),
    title: translate({id: 'learn.discord-permissions.title', message: "Les permissions Discord à risque"}),
    definition: translate({id: 'learn.discord-permissions.definition', message: "Une permission est dangereuse quand un seul compte piraté suffit à détruire le serveur ou à piéger tous ses membres. Les plus sensibles sont Administrateur, Gérer le serveur, Gérer les rôles, Gérer les salons et Gérer les webhooks."}),
    definitionText: translate({id: 'learn.discord-permissions.definition', message: "Une permission est dangereuse quand un seul compte piraté suffit à détruire le serveur ou à piéger tous ses membres. Les plus sensibles sont Administrateur, Gérer le serveur, Gérer les rôles, Gérer les salons et Gérer les webhooks."}),
    sections: [
      {
        heading: translate({id: 'learn.discord-permissions.s1.h', message: "Ce qu’un compte piraté peut faire"}),
        body: (
          <>
            <p><Rich text={translate({id: 'learn.discord-permissions.s1.1', message: "Avant de donner une permission, posez-vous une question : que se passe-t-il si ce compte est [piraté](/learn/hacked-account) demain ?"})} /></p>
            <Figure caption={translate({id: 'learn.discord-permissions.s1.2', message: "Choisissez une permission pour voir ce qu’elle permet à la mauvaise personne."})}>
              <PermissionsScene />
            </Figure>
          </>
        ),
      },
      {
        heading: translate({id: 'learn.discord-permissions.s2.h', message: "Les permissions, de la plus risquée à la plus courante"}),
        body: (
          <>
            <table>
              <thead>
                <tr><th>{translate({id: 'learn.discord-permissions.s2.1.h1', message: "Permission"})}</th><th>{translate({id: 'learn.discord-permissions.s2.1.h2', message: "Ce qu’elle permet"})}</th><th>{translate({id: 'learn.discord-permissions.s2.1.h3', message: "À qui la donner"})}</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>{translate({id: 'learn.discord-permissions.s2.1.r1.1', message: "Administrateur"})}</strong></td><td><Rich text={translate({id: 'learn.discord-permissions.s2.1.r1.2', message: "Tout, sans exception, y compris dans les salons privés"})} /></td><td><Rich text={translate({id: 'learn.discord-permissions.s2.1.r1.3', message: "Le propriétaire et une ou deux personnes"})} /></td></tr>
                <tr><td><strong>{translate({id: 'learn.discord-permissions.s2.1.r2.1', message: "Gérer le serveur"})}</strong></td><td><Rich text={translate({id: 'learn.discord-permissions.s2.1.r2.2', message: "Changer les réglages du serveur et ajouter des bots"})} /></td><td><Rich text={translate({id: 'learn.discord-permissions.s2.1.r2.3', message: "Les administrateurs"})} /></td></tr>
                <tr><td><strong>{translate({id: 'learn.discord-permissions.s2.1.r3.1', message: "Gérer les rôles"})}</strong></td><td><Rich text={translate({id: 'learn.discord-permissions.s2.1.r3.2', message: "Créer, modifier et donner les rôles placés sous le sien"})} /></td><td><Rich text={translate({id: 'learn.discord-permissions.s2.1.r3.3', message: "Les administrateurs"})} /></td></tr>
                <tr><td><strong>{translate({id: 'learn.discord-permissions.s2.1.r4.1', message: "Gérer les salons"})}</strong></td><td><Rich text={translate({id: 'learn.discord-permissions.s2.1.r4.2', message: "Créer, modifier et supprimer des salons"})} /></td><td><Rich text={translate({id: 'learn.discord-permissions.s2.1.r4.3', message: "Les administrateurs"})} /></td></tr>
                <tr><td><strong>{translate({id: 'learn.discord-permissions.s2.1.r5.1', message: "Gérer les webhooks"})}</strong></td><td><Rich text={translate({id: 'learn.discord-permissions.s2.1.r5.2', message: "Créer des [webhooks](/learn/discord-webhook), qui postent depuis l’extérieur"})} /></td><td><Rich text={translate({id: 'learn.discord-permissions.s2.1.r5.3', message: "Les administrateurs"})} /></td></tr>
                <tr><td><strong>{translate({id: 'learn.discord-permissions.s2.1.r6.1', message: "Bannir, expulser"})}</strong></td><td><Rich text={translate({id: 'learn.discord-permissions.s2.1.r6.2', message: "Sortir des membres du serveur"})} /></td><td><Rich text={translate({id: 'learn.discord-permissions.s2.1.r6.3', message: "Les modérateurs de confiance"})} /></td></tr>
                <tr><td><strong>{translate({id: 'learn.discord-permissions.s2.1.r7.1', message: "Mentionner @everyone"})}</strong></td><td><Rich text={translate({id: 'learn.discord-permissions.s2.1.r7.2', message: "Envoyer une notification à tout le serveur"})} /></td><td><Rich text={translate({id: 'learn.discord-permissions.s2.1.r7.3', message: "L’équipe qui fait les annonces"})} /></td></tr>
                <tr><td><strong>{translate({id: 'learn.discord-permissions.s2.1.r8.1', message: "Gérer les messages"})}</strong></td><td><Rich text={translate({id: 'learn.discord-permissions.s2.1.r8.2', message: "Supprimer les messages des autres"})} /></td><td><Rich text={translate({id: 'learn.discord-permissions.s2.1.r8.3', message: "Les modérateurs"})} /></td></tr>
                <tr><td><strong>{translate({id: 'learn.discord-permissions.s2.1.r9.1', message: "Exclure temporairement"})}</strong></td><td><Rich text={translate({id: 'learn.discord-permissions.s2.1.r9.2', message: "Empêcher un membre d’écrire, 28 jours au plus"})} /></td><td><Rich text={translate({id: 'learn.discord-permissions.s2.1.r9.3', message: "Tous les modérateurs"})} /></td></tr>
              </tbody>
            </table>
          </>
        ),
      },
      {
        heading: translate({id: 'learn.discord-permissions.s3.h', message: "Pourquoi Administrateur est à part"}),
        body: (
          <>
            <p><Rich text={translate({id: 'learn.discord-permissions.s3.1', message: "Cette permission donne toutes les autres et **ignore les réglages des salons**. Un rôle Administrateur voit vos salons privés, même si vous lui en refusez l’accès."})} /></p>
            <p><Rich text={translate({id: 'learn.discord-permissions.s3.2', message: "C’est aussi celle que demandent beaucoup de bots, par facilité. La plupart n’en ont pas besoin : essayez de la retirer et de ne laisser que ce que leur documentation demande."})} /></p>
            <p><Rich text={translate({id: 'learn.discord-permissions.s3.3', message: "Pour l’équipe, l’[Authentication Manager](/docs/features/authentication-manager) de RaidProtect évite de laisser ce rôle en permanence : chacun s’authentifie quand il en a besoin, et le rôle est retiré après la session."})} /></p>
          </>
        ),
      },
      {
        heading: translate({id: 'learn.discord-permissions.s4.h', message: "La hiérarchie des rôles"}),
        body: (
          <>
            <p><Rich text={translate({id: 'learn.discord-permissions.s4.1', message: "L’ordre des rôles, dans les paramètres du serveur, décide qui peut agir sur qui. Un modérateur ou un bot ne peut sanctionner que les membres dont le rôle le plus haut est **sous le sien**. Il ne peut pas non plus donner un rôle placé au-dessus."})} /></p>
            <ul>
              <li><Rich text={translate({id: 'learn.discord-permissions.s4.2.1', message: "**Placez RaidProtect en haut de la liste**, sinon il ne pourra pas sanctionner une partie des membres."})} /></li>
              <li><Rich text={translate({id: 'learn.discord-permissions.s4.2.2', message: "**Placez les rôles décoratifs en bas**, sans aucune permission."})} /></li>
              <li><Rich text={translate({id: 'learn.discord-permissions.s4.2.3', message: "**Entre deux rôles qui se contredisent dans un salon, l’autorisation gagne.** Pour bloquer un membre, retirez-lui le rôle qui l’autorise."})} /></li>
            </ul>
          </>
        ),
      },
      {
        heading: translate({id: 'learn.discord-permissions.s5.h', message: "Faire le tri dans vos permissions"}),
        body: (
          <>
            <ol>
              <li><Rich text={translate({id: 'learn.discord-permissions.s5.1.1', message: "**Commencez par @everyone.** Tous les membres ont ces permissions : aucune ne doit servir à gérer ou à modérer."})} /></li>
              <li><Rich text={translate({id: 'learn.discord-permissions.s5.1.2', message: "**Ouvrez chaque rôle de l’équipe** et retirez ce qui ne sert pas toutes les semaines."})} /></li>
              <li><Rich text={translate({id: 'learn.discord-permissions.s5.1.3', message: "**Vérifiez les rôles des bots**, surtout ceux qui ont Administrateur."})} /></li>
              <li><Rich text={translate({id: 'learn.discord-permissions.s5.1.4', message: "**Vérifiez le résultat** avec l’[audit](/docs/features/audit) de RaidProtect : il signale les permissions à risque, salon par salon."})} /></li>
            </ol>
          </>
        ),
      },
    ],
    faq: [
      {
        question: translate({id: 'learn.discord-permissions.faq.q1', message: "Quelle est la permission la plus dangereuse sur Discord ?"}),
        answer: translate({id: 'learn.discord-permissions.faq.a1', message: "Administrateur. Elle donne toutes les autres permissions et ignore les restrictions des salons. Un seul compte Administrateur piraté suffit pour détruire un serveur."}),
      },
      {
        question: translate({id: 'learn.discord-permissions.faq.q2', message: "Faut-il donner Administrateur à un bot ?"}),
        answer: translate({id: 'learn.discord-permissions.faq.a2', message: "Presque jamais. Un bot compromis pourrait tout supprimer. Donnez-lui uniquement les permissions que demandent les fonctions que vous utilisez."}),
      },
      {
        question: translate({id: 'learn.discord-permissions.faq.q3', message: "Pourquoi un modérateur ne peut-il pas sanctionner un membre ?"}),
        answer: translate({id: 'learn.discord-permissions.faq.a3', message: "Parce que le rôle le plus haut du membre est au même niveau que le sien, ou au-dessus. Remontez le rôle du modérateur dans la liste des rôles."}),
      },
      {
        question: translate({id: 'learn.discord-permissions.faq.q4', message: "Quelles permissions laisser à @everyone ?"}),
        answer: translate({id: 'learn.discord-permissions.faq.a4', message: "Lire et écrire dans les salons publics, réagir, parler en vocal. Rien qui serve à gérer, à modérer ou à mentionner tout le serveur."}),
      },
    ],
    related: [
      {label: translate({id: 'learn.discord-permissions.rel1', message: "Le principe du moindre privilège"}), to: '/learn/least-privilege'},
      {label: translate({id: 'learn.discord-permissions.rel2', message: "Sécuriser son serveur Discord"}), to: '/learn/secure-discord-server'},
      {label: translate({id: 'learn.discord-permissions.rel3', message: "Webhook Discord volé"}), to: '/learn/discord-webhook'},
      {label: translate({id: 'learn.discord-permissions.rel4', message: "Qu’est-ce qu’un nuke Discord ?"}), to: '/learn/discord-nuke'},
    ],
  };
  return <LearnArticle content={content} />;
}
