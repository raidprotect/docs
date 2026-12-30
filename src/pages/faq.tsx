import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import FaqItem from '@site/src/components/FaqItem';
import FaqSchema from '@site/src/components/FaqSchema';
import TextPage from '@site/src/components/TextPage';

interface Question {
  q: string;
  a: string;
  /** Page qui donne le détail. */
  more?: {to: string; label: string};
}

const SECTIONS = (): Array<{id: string; title: string; questions: Question[]}> => [
  {
    id: 'start',
    title: translate({id: 'faqPage.start', message: 'Débuter avec RaidProtect'}),
    questions: [
      {
        q: translate({id: 'faqPage.what.q', message: 'À quoi sert RaidProtect ?'}),
        a: translate({id: 'faqPage.what.a', message: 'RaidProtect est un bot de protection pour Discord. Il défend votre serveur contre les raids, le spam et les arnaques, et aide votre équipe à modérer.'}),
        more: {to: '/docs/features', label: translate({id: 'nav.features', message: 'Toutes les fonctionnalités'})},
      },
      {
        q: translate({id: 'faqPage.add.q', message: 'Comment ajouter RaidProtect à mon serveur ?'}),
        a: translate({id: 'faqPage.add.a', message: 'Cliquez sur « Ajouter le bot » en haut de ce site, choisissez votre serveur et accordez la permission Administrateur. Tapez ensuite /setup : l’assistant active les protections conseillées. Des copies du bot circulent sous le même nom, passez uniquement par notre site.'}),
        more: {to: '/docs/setup', label: translate({id: 'faqPage.add.more', message: 'Guide d’installation'})},
      },
      {
        q: translate({id: 'faqPage.admin.q', message: 'Pourquoi le bot demande-t-il la permission Administrateur ?'}),
        a: translate({id: 'faqPage.admin.a', message: 'Elle lui permet de modérer tous vos salons sans réglage supplémentaire. Placez aussi son rôle au niveau de celui des administrateurs : Discord ne le laisse pas sanctionner un membre dont le rôle est au-dessus du sien.'}),
      },
      {
        q: translate({id: 'faqPage.language.q', message: 'RaidProtect est-il disponible dans ma langue ?'}),
        a: translate({id: 'faqPage.language.a', message: 'Le bot parle 30 langues. Celle du serveur se choisit dans /settings, et chaque membre peut choisir la sienne avec /me.'}),
        more: {to: '/docs/language', label: translate({id: 'faqPage.language.more', message: 'Langues disponibles'})},
      },
    ],
  },
  {
    id: 'protection',
    title: translate({id: 'faqPage.protection', message: 'Protéger son serveur'}),
    questions: [
      {
        q: translate({id: 'faqPage.raid.q', message: 'Mon serveur se fait raid, que faire ?'}),
        a: translate({id: 'faqPage.raid.a', message: 'Tapez /raidmode pour arrêter les arrivées. Si des raideurs déjà entrés spamment, verrouillez les salons visés avec /lock. Une fois le calme revenu, bannissez les comptes restants et réparez les salons touchés avec /backup.'}),
        more: {to: '/docs/features/raid-mode', label: translate({id: 'faqPage.raid.more', message: 'L’anti-raid en détail'})},
      },
      {
        q: translate({id: 'faqPage.captcha.q', message: 'Le captcha est-il obligatoire ?'}),
        a: translate({id: 'faqPage.captcha.a', message: 'Non. Vous choisissez de l’activer pour chaque nouveau membre, ou seulement pendant un raid.'}),
        more: {to: '/docs/features/captcha', label: translate({id: 'faqPage.captcha.more', message: 'Le captcha en détail'})},
      },
      {
        q: translate({id: 'faqPage.scam.q', message: 'Le bot supprime-t-il les images d’arnaque ?'}),
        a: translate({id: 'faqPage.scam.a', message: 'Oui. ScamLens est actif dès l’arrivée du bot : il supprime les images d’arnaque connues et sanctionne le compte qui les poste.'}),
        more: {to: '/docs/features/scam-images', label: translate({id: 'faqPage.scam.more', message: 'ScamLens en détail'})},
      },
      {
        q: translate({id: 'faqPage.restore.q', message: 'Peut-on récupérer un salon supprimé ?'}),
        a: translate({id: 'faqPage.restore.a', message: 'Oui, avec /backup, si une sauvegarde existe : le salon est recréé avec ses permissions. Ses messages, eux, ne peuvent pas être récupérés.'}),
        more: {to: '/docs/features/backup', label: translate({id: 'faqPage.restore.more', message: 'Les sauvegardes en détail'})},
      },
    ],
  },
  {
    id: 'commands',
    title: translate({id: 'faqPage.commands', message: 'Commandes et problèmes courants'}),
    questions: [
      {
        q: translate({id: 'faqPage.list.q', message: 'Où trouver la liste des commandes ?'}),
        a: translate({id: 'faqPage.list.a', message: 'La page des commandes les regroupe par module, avec leurs options et la permission demandée. Sur Discord, tapez / dans un salon.'}),
        more: {to: '/commands', label: translate({id: 'nav.commands', message: 'Toutes les commandes'})},
      },
      {
        q: translate({id: 'faqPage.error.q', message: 'Le bot affiche une erreur ou ne sanctionne pas, que faire ?'}),
        a: translate({id: 'faqPage.error.a', message: 'Vérifiez qu’il a la permission Administrateur et que son rôle est assez haut dans la liste des rôles. Le staff est aussi ignoré par défaut par l’anti-spam : c’est souvent la raison quand vous testez avec votre propre compte.'}),
        more: {to: '/docs/guides/malfunctions', label: translate({id: 'faqPage.error.more', message: 'Tous les problèmes courants'})},
      },
      {
        q: translate({id: 'faqPage.support.q', message: 'Comment contacter le support ?'}),
        a: translate({id: 'faqPage.support.a', message: 'Rejoignez notre serveur Discord : notre équipe vous répond directement.'}),
        more: {to: 'https://raidprotect.bot/discord', label: translate({id: 'faqPage.support.more', message: 'Rejoindre le serveur de support'})},
      },
    ],
  },
  {
    id: 'premium',
    title: translate({id: 'faqPage.premium', message: 'Gratuit et Premium'}),
    questions: [
      {
        q: translate({id: 'faqPage.free.q', message: 'RaidProtect est-il gratuit ?'}),
        a: translate({id: 'faqPage.free.a', message: 'Oui. L’anti-raid, l’anti-spam, le captcha, ScamLens et la modération sont gratuits. Le Premium étend certaines limites et ajoute de la personnalisation.'}),
        more: {to: '/premium#compare', label: translate({id: 'nav.compare', message: 'Comparer gratuit et Premium'})},
      },
      {
        q: translate({id: 'premium.faq.q.activate', message: 'Comment activer le Premium ?'}),
        a: translate({id: 'premium.faq.a.activate', message: 'Tapez /settings sur votre serveur Discord et cliquez sur « Premium », ou rendez-vous directement sur la boutique de RaidProtect dans Discord. L\'activation prend quelques secondes.'}),
      },
      {
        q: translate({id: 'premium.faq.q.cancel', message: 'Puis-je annuler à tout moment ?'}),
        a: translate({id: 'premium.faq.a.cancel', message: 'Oui. L\'abonnement se gère depuis Discord et reste résiliable quand vous le souhaitez, sans engagement.'}),
      },
    ],
  },
];

export default function Faq(): ReactNode {
  const sections = SECTIONS();
  return (
    <TextPage
      title={translate({id: 'faqPage.title', message: 'Questions fréquentes'})}
      metaTitle={translate({id: 'faqPage.metaTitle', message: 'FAQ : les questions fréquentes sur RaidProtect'})}
      description={translate({id: 'faqPage.description', message: 'Installation, permissions, raids, captcha, commandes, Premium : les réponses aux questions les plus fréquentes sur RaidProtect, le bot de protection Discord.'})}
      intro={<Translate id="faqPage.intro">Les réponses aux questions qu’on nous pose le plus souvent sur RaidProtect.</Translate>}>
      <FaqSchema faq={JSON.stringify(sections.flatMap((section) => section.questions.map(({q, a}) => [q, a])))} />
      {sections.map((section) => (
        <section key={section.id}>
          <h2 id={section.id}>{section.title}</h2>
          {section.questions.map(({q, a, more}) => (
            <FaqItem key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
              {more && <p><Link to={more.to}>{more.label}</Link></p>}
            </FaqItem>
          ))}
        </section>
      ))}
    </TextPage>
  );
}
