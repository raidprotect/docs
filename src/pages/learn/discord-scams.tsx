import React, {type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import Rich from '@site/src/components/AdventCalendar/Rich';
import LearnArticle, {type LearnContent} from '@site/src/components/learn/LearnArticle';
import Figure from '@site/src/components/learn/visuals/Figure';
import {ScamExample} from '@site/src/components/learn/visuals/defence';

export default function DiscordScamsPage(): ReactNode {
  const content: LearnContent = {
    slug: 'discord-scams',
    kind: 'explainer',
    published: '2026-12-27',
    metaTitle: translate({id: 'learn.discord-scams.metaTitle', message: "Arnaques Discord : les reconnaître et protéger ses membres"}),
    metaDescription: translate({id: 'learn.discord-scams.metaDescription', message: "Faux Nitro, casino MrBeast, « teste mon jeu », faux support et QR code : les arnaques Discord les plus courantes, en images, et comment les repérer."}),
    term: translate({id: 'learn.discord-scams.term', message: "Arnaques Discord"}),
    title: translate({id: 'learn.discord-scams.title', message: "Les arnaques Discord les plus courantes"}),
    definition: translate({id: 'learn.discord-scams.definition', message: "La plupart des arnaques Discord cherchent à voler votre compte, puis s’en servent pour piéger vos amis. Elles arrivent souvent depuis le compte piraté de quelqu’un que vous connaissez, avec un cadeau, une urgence ou un service à rendre."}),
    definitionText: translate({id: 'learn.discord-scams.definition', message: "La plupart des arnaques Discord cherchent à voler votre compte, puis s’en servent pour piéger vos amis. Elles arrivent souvent depuis le compte piraté de quelqu’un que vous connaissez, avec un cadeau, une urgence ou un service à rendre."}),
    sections: [
      {
        heading: translate({id: 'learn.discord-scams.s1.h', message: "Le faux Nitro gratuit"}),
        body: (
          <>
            <p><Rich text={translate({id: 'learn.discord-scams.s1.1', message: "Un message vous offre du Nitro, avec un lien à ouvrir vite. La page imite celle de Discord et vous demande de vous connecter : votre mot de passe part directement chez l’arnaqueur."})} /></p>
            <Figure caption={translate({id: 'learn.discord-scams.s1.2', message: "Un faux cadeau Nitro. Regardez l’adresse lettre par lettre : c’est là que l’arnaque se voit."})}>
              <ScamExample kind="nitro" />
            </Figure>
            <p><Rich text={translate({id: 'learn.discord-scams.s1.3', message: "Un vrai cadeau s’ouvre dans Discord et ne vous demande jamais de vous reconnecter."})} /></p>
          </>
        ),
      },
      {
        heading: translate({id: 'learn.discord-scams.s2.h', message: "Le casino et la crypto, en images"}),
        body: (
          <>
            <p><Rich text={translate({id: 'learn.discord-scams.s2.1', message: "Quatre captures d’écran, presque pas de texte : une célébrité comme MrBeast offrirait de l’argent sur un site de casino. Pour retirer vos « gains », il faut d’abord payer. L’argent n’existe pas."})} /></p>
            <Figure caption={translate({id: 'learn.discord-scams.s2.2', message: "L’arnaque la plus répandue en ce moment : des images, postées dans tous les salons par un compte piraté."})}>
              <ScamExample kind="casino" />
            </Figure>
            <p><Rich text={translate({id: 'learn.discord-scams.s2.3', message: "C’est cette arnaque que vise [ScamLens](/docs/features/scam-images), actif par défaut sur les serveurs qui utilisent RaidProtect : [260 000 images supprimées](/blog/scamlens-1-month-recap) rien que pendant son premier mois."})} /></p>
          </>
        ),
      },
      {
        heading: translate({id: 'learn.discord-scams.s3.h', message: "« Tu peux tester mon jeu ? »"}),
        body: (
          <>
            <p><Rich text={translate({id: 'learn.discord-scams.s3.1', message: "Un ami, ou un inconnu sympathique, vous demande un avis sur le jeu qu’il développe. Le fichier contient un [token grabber](/learn/token-grabber), qui vole votre compte sans avoir besoin de votre mot de passe."})} /></p>
            <Figure caption={translate({id: 'learn.discord-scams.s3.2', message: "Le fichier s’ouvre, rien ne se passe, et votre compte est déjà volé."})}>
              <ScamExample kind="game" />
            </Figure>
          </>
        ),
      },
      {
        heading: translate({id: 'learn.discord-scams.s4.h', message: "Le faux support Discord et le QR code"}),
        body: (
          <>
            <p><Rich text={translate({id: 'learn.discord-scams.s4.1', message: "On vous annonce un signalement, un compte bientôt supprimé ou une vérification obligatoire. Il faudrait scanner un code, donner un mot de passe ou parler à un « agent »."})} /></p>
            <Figure caption={translate({id: 'learn.discord-scams.s4.2', message: "Un nom et un logo ne prouvent rien : tout le monde peut les copier."})}>
              <ScamExample kind="support" />
            </Figure>
            <p><Rich text={translate({id: 'learn.discord-scams.s4.3', message: "Une variante très répandue : « j’ai signalé ton compte par erreur, contacte cet admin pour l’annuler ». Il n’y a ni signalement, ni admin."})} /></p>
          </>
        ),
      },
      {
        heading: translate({id: 'learn.discord-scams.s5.h', message: "Les réflexes qui suffisent presque toujours"}),
        body: (
          <>
            <ul>
              <li><Rich text={translate({id: 'learn.discord-scams.s5.1.1', message: "**Vérifiez par un autre moyen.** Un ami vous envoie un lien inhabituel ? Appelez-le ou écrivez-lui ailleurs avant de cliquer."})} /></li>
              <li><Rich text={translate({id: 'learn.discord-scams.s5.1.2', message: "**Lisez l’adresse du site en entier**, surtout la fin, juste avant le premier « / »."})} /></li>
              <li><Rich text={translate({id: 'learn.discord-scams.s5.1.3', message: "**Méfiez-vous de l’urgence.** Un vrai cadeau et un vrai support peuvent attendre une heure."})} /></li>
              <li><Rich text={translate({id: 'learn.discord-scams.s5.1.4', message: "**Ne donnez jamais** un mot de passe, un code reçu par SMS ou un code de secours."})} /></li>
            </ul>
            <p><Rich text={translate({id: 'learn.discord-scams.s5.2', message: "Vous avez déjà cliqué ? Suivez les étapes de notre page [compte Discord piraté](/learn/hacked-account)."})} /></p>
          </>
        ),
      },
      {
        heading: translate({id: 'learn.discord-scams.s6.h', message: "Comment protéger votre serveur"}),
        body: (
          <>
            <ul>
              <li><Rich text={translate({id: 'learn.discord-scams.s6.1.1', message: "**Filtrez les images d’arnaque** avec [ScamLens](/docs/features/scam-images) : rien à régler."})} /></li>
              <li><Rich text={translate({id: 'learn.discord-scams.s6.1.2', message: "**Filtrez les liens** avec l’[Automod](/docs/features/automod#links) de RaidProtect."})} /></li>
              <li><Rich text={translate({id: 'learn.discord-scams.s6.1.3', message: "**Fermez les messages privés** entre membres avec la [Fermeture des MP](/docs/features/dm-lock) : beaucoup d’arnaques passent par là."})} /></li>
              <li><Rich text={translate({id: 'learn.discord-scams.s6.1.4', message: "**Vérifiez les arrivants** avec un [captcha](/docs/features/captcha), pour arrêter les comptes automatisés."})} /></li>
              <li><Rich text={translate({id: 'learn.discord-scams.s6.1.5', message: "**Prévenez vos membres.** Une annonce avec deux exemples vaut mieux qu’un long règlement."})} /></li>
            </ul>
          </>
        ),
      },
    ],
    faq: [
      {
        question: translate({id: 'learn.discord-scams.faq.q1', message: "Comment savoir si un cadeau Nitro est vrai ?"}),
        answer: translate({id: 'learn.discord-scams.faq.a1', message: "Un vrai cadeau s’affiche et s’accepte directement dans Discord. Si on vous envoie sur une page qui demande votre mot de passe, un QR code ou une carte bancaire, c’est une arnaque."}),
      },
      {
        question: translate({id: 'learn.discord-scams.faq.q2', message: "Pourquoi un ami m’envoie-t-il une arnaque ?"}),
        answer: translate({id: 'learn.discord-scams.faq.a2', message: "Parce que son compte a été piraté. L’arnaqueur écrit à tous ses contacts, qui lui font confiance. Prévenez votre ami par un autre moyen que Discord."}),
      },
      {
        question: translate({id: 'learn.discord-scams.faq.q3', message: "J’ai scanné un QR code sur Discord, que faire ?"}),
        answer: translate({id: 'learn.discord-scams.faq.a3', message: "Changez tout de suite votre mot de passe : cela déconnecte tous les appareils, y compris celui de l’arnaqueur. Activez ensuite la double authentification."}),
      },
      {
        question: translate({id: 'learn.discord-scams.faq.q4', message: "MrBeast fait-il vraiment des cadeaux sur Discord ?"}),
        answer: translate({id: 'learn.discord-scams.faq.a4', message: "Pas par des captures d’écran postées par un inconnu ou un ami, ni sur un site de casino. Ces images sont des montages."}),
      },
    ],
    related: [
      {label: translate({id: 'learn.discord-scams.rel1', message: "Compte Discord piraté : que faire ?"}), to: '/learn/hacked-account'},
      {label: translate({id: 'learn.discord-scams.rel2', message: "Qu’est-ce qu’un token grabber ?"}), to: '/learn/token-grabber'},
      {label: translate({id: 'learn.discord-scams.rel3', message: "Les images d’arnaque et ScamLens"}), to: '/docs/features/scam-images'},
      {label: translate({id: 'learn.discord-scams.rel4', message: "Signaler un message ou un compte à Discord"}), to: '/docs/guides/report-violation-to-discord'},
    ],
  };
  return <LearnArticle content={content} />;
}
