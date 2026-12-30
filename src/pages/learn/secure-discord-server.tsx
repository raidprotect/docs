import React, {type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import Rich from '@site/src/components/AdventCalendar/Rich';
import LearnArticle, {type LearnContent} from '@site/src/components/learn/LearnArticle';
import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';
import Figure from '@site/src/components/learn/visuals/Figure';
import {Checklist} from '@site/src/components/learn/visuals/defence';

export default function SecureServerPage(): ReactNode {
  const content: LearnContent = {
    slug: 'secure-discord-server',
    kind: 'explainer',
    published: '2026-12-27',
    metaTitle: translate({id: 'learn.secure-discord-server.metaTitle', message: "Sécuriser son serveur Discord : la checklist en 10 points"}),
    metaDescription: translate({id: 'learn.secure-discord-server.metaDescription', message: "Permissions, niveau de vérification, bots, captcha, logs, sauvegarde : 10 réglages pour sécuriser votre serveur Discord, à cocher un par un."}),
    term: translate({id: 'learn.secure-discord-server.term', message: "Sécuriser son serveur Discord"}),
    title: translate({id: 'learn.secure-discord-server.title', message: "Sécuriser son serveur Discord en 10 points"}),
    definition: translate({id: 'learn.secure-discord-server.definition', message: "Pour sécuriser un serveur Discord, commencez par les comptes de l’équipe : double authentification et permission Administrateur limitée à très peu de personnes. Réglez ensuite l’entrée du serveur, puis préparez de quoi réparer en cas de problème."}),
    definitionText: translate({id: 'learn.secure-discord-server.definition', message: "Pour sécuriser un serveur Discord, commencez par les comptes de l’équipe : double authentification et permission Administrateur limitée à très peu de personnes. Réglez ensuite l’entrée du serveur, puis préparez de quoi réparer en cas de problème."}),
    sections: [
      {
        heading: translate({id: 'learn.secure-discord-server.s1.h', message: "La checklist"}),
        body: (
          <>
            <p><Rich text={translate({id: 'learn.secure-discord-server.s1.1', message: "Cochez au fur et à mesure : votre progression reste enregistrée sur cet appareil."})} /></p>
            <Figure caption={translate({id: 'learn.secure-discord-server.s1.2', message: "Les trois premiers points protègent contre les pires dégâts. Si vous n’avez que dix minutes, commencez par eux."})}>
              <Checklist
                items={[
                  {id: '2fa', title: translate({id: 'learn.secure-discord-server.check.2fa', message: "Activer la double authentification sur votre compte"}), text: translate({id: 'learn.secure-discord-server.check.2fa.text', message: "C’est votre compte qui possède le serveur. S’il est [piraté](/learn/hacked-account), le reste ne protège plus rien."})},
                  {id: 'team2fa', title: translate({id: 'learn.secure-discord-server.check.team2fa', message: "L’exiger pour toute l’équipe"}), text: translate({id: 'learn.secure-discord-server.check.team2fa.text', message: "Le propriétaire du serveur peut imposer la double authentification à tous ceux qui modèrent."})},
                  {id: 'admin', title: translate({id: 'learn.secure-discord-server.check.admin', message: "Limiter Administrateur à très peu de personnes"}), text: translate({id: 'learn.secure-discord-server.check.admin.text', message: "Deux ou trois comptes suffisent. Les autres reçoivent [seulement ce dont ils ont besoin](/learn/least-privilege)."})},
                  {id: 'everyone', title: translate({id: 'learn.secure-discord-server.check.everyone', message: "Retirer les permissions sensibles de @everyone"}), text: translate({id: 'learn.secure-discord-server.check.everyone.text', message: "Mentionner tout le monde, gérer les messages, créer des webhooks : [la liste des permissions à risque](/learn/discord-permissions)."})},
                  {id: 'bots', title: translate({id: 'learn.secure-discord-server.check.bots', message: "Faire le tri dans les bots"}), text: translate({id: 'learn.secure-discord-server.check.bots.text', message: "Retirez ceux qui ne servent plus, et Administrateur à ceux qui n’en ont pas besoin."})},
                  {id: 'level', title: translate({id: 'learn.secure-discord-server.check.level', message: "Choisir un niveau de vérification Moyen ou plus"}), text: translate({id: 'learn.secure-discord-server.check.level.text', message: "Il écarte les comptes créés il y a quelques minutes, sans gêner les autres."})},
                  {id: 'captcha', title: translate({id: 'learn.secure-discord-server.check.captcha', message: "Vérifier les nouveaux membres"}), text: translate({id: 'learn.secure-discord-server.check.captcha.text', message: "Un [captcha](/learn/captcha-discord) arrête les comptes automatisés avant qu’ils voient vos salons."})},
                  {id: 'spam', title: translate({id: 'learn.secure-discord-server.check.spam', message: "Filtrer le spam et les arnaques"}), text: translate({id: 'learn.secure-discord-server.check.spam.text', message: "L’[anti-spam](/docs/features/anti-spam) et [ScamLens](/docs/features/scam-images) agissent même quand personne n’est connecté."})},
                  {id: 'logs', title: translate({id: 'learn.secure-discord-server.check.logs', message: "Activer les logs"}), text: translate({id: 'learn.secure-discord-server.check.logs.text', message: "Sans [logs](/docs/features/logs), impossible de savoir qui a supprimé un salon ou changé un rôle."})},
                  {id: 'backup', title: translate({id: 'learn.secure-discord-server.check.backup', message: "Garder une sauvegarde"}), text: translate({id: 'learn.secure-discord-server.check.backup.text', message: "Avec une [sauvegarde](/docs/features/backup), un salon ou un rôle supprimé se recrée en quelques clics."})},
                ]}
              />
            </Figure>
          </>
        ),
      },
      {
        heading: translate({id: 'learn.secure-discord-server.s2.h', message: "Quel niveau de vérification choisir ?"}),
        body: (
          <>
            <p><Rich text={translate({id: 'learn.secure-discord-server.s2.1', message: "Ce réglage de Discord décide qui peut écrire dès son arrivée. Il se trouve dans les paramètres du serveur, avec les autres réglages de sécurité."})} /></p>
            <table>
              <thead>
                <tr><th>{translate({id: 'learn.secure-discord-server.s2.2.h1', message: "Niveau"})}</th><th>{translate({id: 'learn.secure-discord-server.s2.2.h2', message: "Ce qu’il faut pour écrire"})}</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>{translate({id: 'learn.secure-discord-server.s2.2.r1.1', message: "Aucun"})}</strong></td><td><Rich text={translate({id: 'learn.secure-discord-server.s2.2.r1.2', message: "Rien"})} /></td></tr>
                <tr><td><strong>{translate({id: 'learn.secure-discord-server.s2.2.r2.1', message: "Faible"})}</strong></td><td><Rich text={translate({id: 'learn.secure-discord-server.s2.2.r2.2', message: "Une adresse e-mail vérifiée"})} /></td></tr>
                <tr><td><strong>{translate({id: 'learn.secure-discord-server.s2.2.r3.1', message: "Moyen"})}</strong></td><td><Rich text={translate({id: 'learn.secure-discord-server.s2.2.r3.2', message: "En plus, un compte créé depuis plus de 5 minutes"})} /></td></tr>
                <tr><td><strong>{translate({id: 'learn.secure-discord-server.s2.2.r4.1', message: "Élevé"})}</strong></td><td><Rich text={translate({id: 'learn.secure-discord-server.s2.2.r4.2', message: "En plus, être membre du serveur depuis plus de 10 minutes"})} /></td></tr>
                <tr><td><strong>{translate({id: 'learn.secure-discord-server.s2.2.r5.1', message: "Maximum"})}</strong></td><td><Rich text={translate({id: 'learn.secure-discord-server.s2.2.r5.2', message: "Un numéro de téléphone vérifié"})} /></td></tr>
              </tbody>
            </table>
            <p><Rich text={translate({id: 'learn.secure-discord-server.s2.3', message: "**Moyen convient à la plupart des serveurs.** Montez à Élevé pendant un [raid](/learn/discord-raid). Le niveau Maximum écarte aussi de vrais membres, qui ne veulent pas donner leur numéro."})} /></p>
            <p><Rich text={translate({id: 'learn.secure-discord-server.s2.4', message: "Tous les serveurs n’attirent pas les mêmes ennuis : voyez ce qu’on conseille pour un [serveur gaming](/communities/games), pour le [Discord d’un créateur](/communities/creators) ou pour [celui d’une entreprise](/business)."})} /></p>
          </>
        ),
      },
      {
        heading: translate({id: 'learn.secure-discord-server.s3.h', message: "Vérifier votre serveur en une commande"}),
        body: (
          <>
            <p><Rich text={translate({id: 'learn.secure-discord-server.s3.1', message: "L’[audit de sécurité](/docs/features/audit) de RaidProtect contrôle une bonne partie de cette liste à votre place. Tapez `/audit` : vous obtenez un score sur 100, la liste des failles et un bouton pour corriger la plupart."})} /></p>
            <Figure plain caption={translate({id: 'learn.secure-discord-server.s3.2', message: "L’audit passe votre serveur en revue et propose de corriger la plupart des failles en un clic."})}>
              <AuditMockup />
            </Figure>
          </>
        ),
      },
      {
        heading: translate({id: 'learn.secure-discord-server.s4.h', message: "Que faire en cas d’attaque ?"}),
        body: (
          <>
            <ul>
              <li><Rich text={translate({id: 'learn.secure-discord-server.s4.1.1', message: "**Des dizaines de comptes arrivent d’un coup :** c’est un [raid](/learn/discord-raid). Fermez les invitations, le mode anti-raid de RaidProtect le fait tout seul."})} /></li>
              <li><Rich text={translate({id: 'learn.secure-discord-server.s4.1.2', message: "**Des salons disparaissent :** c’est un [nuke](/learn/discord-nuke). Retirez tout de suite les rôles du compte responsable, puis [récupérez votre serveur](/learn/discord-nuke#recover) : c’est possible même si vous ajoutez RaidProtect après l’attaque."})} /></li>
              <li><Rich text={translate({id: 'learn.secure-discord-server.s4.1.3', message: "**Un membre poste des arnaques partout :** son compte est [piraté](/learn/hacked-account). Un jail l’arrête sans le punir, et un softban efface aussi ses messages récents."})} /></li>
            </ul>
          </>
        ),
      },
    ],
    faq: [
      {
        question: translate({id: 'learn.secure-discord-server.faq.q1', message: "Par quoi commencer pour sécuriser un serveur Discord ?"}),
        answer: translate({id: 'learn.secure-discord-server.faq.a1', message: "Par les comptes de l’équipe. Activez la double authentification, puis retirez la permission Administrateur à tous ceux qui peuvent s’en passer. La plupart des serveurs détruits l’ont été par un compte qui avait trop de droits."}),
      },
      {
        question: translate({id: 'learn.secure-discord-server.faq.q2', message: "Un petit serveur a-t-il besoin d’être sécurisé ?"}),
        answer: translate({id: 'learn.secure-discord-server.faq.a2', message: "Oui, mais pas autant. Les comptes piratés postent leurs arnaques partout, quelle que soit la taille du serveur. Les cinq premiers points de la checklist suffisent pour un serveur entre amis."}),
      },
      {
        question: translate({id: 'learn.secure-discord-server.faq.q3', message: "Faut-il un bot pour sécuriser son serveur Discord ?"}),
        answer: translate({id: 'learn.secure-discord-server.faq.a3', message: "Les permissions, la double authentification et le niveau de vérification se règlent dans Discord. Un bot ajoute ce que Discord ne fait pas : captcha, détection des images d’arnaque, logs détaillés et sauvegarde."}),
      },
      {
        question: translate({id: 'learn.secure-discord-server.faq.q4', message: "À quelle fréquence revoir ces réglages ?"}),
        answer: translate({id: 'learn.secure-discord-server.faq.a4', message: "À chaque changement dans l’équipe ou ajout de bot, et tous les deux ou trois mois sinon. Un rôle oublié est l’une des failles les plus fréquentes."}),
      },
    ],
    related: [
      {label: translate({id: 'learn.secure-discord-server.rel1', message: "Les permissions Discord à risque"}), to: '/learn/discord-permissions'},
      {label: translate({id: 'learn.secure-discord-server.rel2', message: "Le principe du moindre privilège"}), to: '/learn/least-privilege'},
      {label: translate({id: 'learn.secure-discord-server.rel3', message: "L’audit de sécurité"}), to: '/docs/features/audit'},
      {label: translate({id: 'learn.secure-discord-server.rel4', message: "Compte Discord piraté : que faire ?"}), to: '/learn/hacked-account'},
    ],
  };
  return <LearnArticle content={content} />;
}
