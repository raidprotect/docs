import React, {type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import Rich from '@site/src/components/AdventCalendar/Rich';
import LearnArticle, {type LearnContent} from '@site/src/components/learn/LearnArticle';
import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Figure from '@site/src/components/learn/visuals/Figure';
import {DevicesScene} from '@site/src/components/learn/visuals/defence';

export default function HackedAccountPage(): ReactNode {
  const content: LearnContent = {
    slug: 'hacked-account',
    kind: 'explainer',
    published: '2026-12-27',
    metaTitle: translate({id: 'learn.hacked-account.metaTitle', message: "Compte Discord piraté : que faire pour le récupérer ?"}),
    metaDescription: translate({id: 'learn.hacked-account.metaDescription', message: "Votre compte Discord est piraté ou envoie des messages tout seul ? Comment le récupérer, même si l’e-mail a été changé, et protéger vos serveurs."}),
    term: translate({id: 'learn.hacked-account.term', message: "Compte Discord piraté"}),
    title: translate({id: 'learn.hacked-account.title', message: "Compte Discord piraté : que faire ?"}),
    definition: translate({id: 'learn.hacked-account.definition', message: "Si vous avez encore accès à votre compte, changez votre mot de passe depuis un appareil sûr : cela déconnecte aussi le pirate. Si votre e-mail a été changé, ouvrez le message de Discord reçu sur votre ancienne adresse : son lien annule le changement pendant 48 heures."}),
    definitionText: translate({id: 'learn.hacked-account.definition', message: "Si vous avez encore accès à votre compte, changez votre mot de passe depuis un appareil sûr : cela déconnecte aussi le pirate. Si votre e-mail a été changé, ouvrez le message de Discord reçu sur votre ancienne adresse : son lien annule le changement pendant 48 heures."}),
    sections: [
      {
        heading: translate({id: 'learn.hacked-account.s1.h', message: "Comment savoir si votre compte est piraté"}),
        body: (
          <>
            <p><Rich text={translate({id: 'learn.hacked-account.s1.1', message: "Le plus souvent, ce sont les autres qui s’en rendent compte avant vous. Les signes qui ne trompent pas :"})} /></p>
            <ul>
              <li><Rich text={translate({id: 'learn.hacked-account.s1.2.1', message: "**Des messages que vous n’avez pas écrits**, souvent des images de casino ou de crypto postées partout en quelques secondes."})} /></li>
              <li><Rich text={translate({id: 'learn.hacked-account.s1.2.2', message: "**Un e-mail de Discord** qui annonce un changement d’adresse ou de mot de passe que vous n’avez pas demandé."})} /></li>
              <li><Rich text={translate({id: 'learn.hacked-account.s1.2.3', message: "**Un appareil inconnu** dans la liste de vos connexions."})} /></li>
              <li><Rich text={translate({id: 'learn.hacked-account.s1.2.4', message: "**Des serveurs que vous ne connaissez pas**, ou un bannissement que vous ne comprenez pas."})} /></li>
            </ul>
          </>
        ),
      },
      {
        heading: translate({id: 'learn.hacked-account.s2.h', message: "Vous avez encore accès à votre compte"}),
        body: (
          <>
            <p><Rich text={translate({id: 'learn.hacked-account.s2.1', message: "Faites-le dans cet ordre, si possible depuis un autre appareil que celui que vous utilisiez : si un programme malveillant y tourne encore, il volerait aussi vos nouveaux accès."})} /></p>
            <ol>
              <li><Rich text={translate({id: 'learn.hacked-account.s2.2.1', message: "**Changez votre mot de passe.** Toutes les connexions en cours sont coupées, celle du pirate comprise, et le [token](/learn/token-grabber) volé ne marche plus."})} /></li>
              <li><Rich text={translate({id: 'learn.hacked-account.s2.2.2', message: "**Vérifiez vos appareils.** Dans vos paramètres Discord, la page « Appareils » liste les connexions à votre compte. Déconnectez tout ce que vous ne reconnaissez pas."})} /></li>
              <li><Rich text={translate({id: 'learn.hacked-account.s2.2.3', message: "**Activez la double authentification**, et gardez vos codes de secours ailleurs que sur Discord."})} /></li>
              <li><Rich text={translate({id: 'learn.hacked-account.s2.2.4', message: "**Retirez les applications inconnues**, dans la page « Applications autorisées » de vos paramètres."})} /></li>
              <li><Rich text={translate({id: 'learn.hacked-account.s2.2.5', message: "**Changez aussi le mot de passe de votre boîte mail**, surtout si c’était le même."})} /></li>
              <li><Rich text={translate({id: 'learn.hacked-account.s2.2.6', message: "**Nettoyez l’ordinateur touché** : supprimez le fichier suspect et lancez une analyse antivirus."})} /></li>
            </ol>
            <Figure caption={translate({id: 'learn.hacked-account.s2.3', message: "La page « Appareils » montre qui est connecté à votre compte. Un appareil inconnu, c’est le pirate."})}>
              <DevicesScene />
            </Figure>
          </>
        ),
      },
      {
        heading: translate({id: 'learn.hacked-account.s3.h', message: "Le pirate a changé votre e-mail ou votre mot de passe"}),
        body: (
          <>
            <p><Rich text={translate({id: 'learn.hacked-account.s3.1', message: "Cherchez dans votre **ancienne boîte mail** le message que Discord envoie à chaque changement d’adresse, y compris dans les indésirables. Il contient un lien qui annule le changement et vous rend votre compte."})} /></p>
            <p><Rich text={translate({id: 'learn.hacked-account.s3.2', message: "**Ce lien ne marche que 48 heures**, et Discord ne peut pas vous en renvoyer un. S’il a expiré, faites une demande sur [dis.gd/hackedaccount](https://dis.gd/hackedaccount), la page de Discord pour les comptes piratés."})} /></p>
            <p><Rich text={translate({id: 'learn.hacked-account.s3.3', message: "Discord ne vous répondra jamais en message privé dans l’application. Quelqu’un qui vous propose de « récupérer votre compte », contre de l’argent ou un code, est un autre arnaqueur."})} /></p>
          </>
        ),
      },
      {
        heading: translate({id: 'learn.hacked-account.s4.h', message: "Un membre de votre serveur est piraté"}),
        body: (
          <>
            <p><Rich text={translate({id: 'learn.hacked-account.s4.1', message: "La personne n’y est pour rien, mais son compte est dangereux tant qu’elle ne l’a pas repris. L’objectif : arrêter les dégâts sans la punir."})} /></p>
            <ol>
              <li><Rich text={translate({id: 'learn.hacked-account.s4.2.1', message: "**Coupez l’accès avec un [jail](/docs/features/moderation#jail).** Le compte ne voit plus vos salons et ne peut plus rien y poster. La personne reste sur le serveur et retrouve ses accès avec `/unjail`, une fois son compte récupéré. Il faut avoir configuré le [rôle Jail](/docs/features/sanctions#jail). **Il a déjà spammé partout ?** Préférez un [softban](/docs/features/moderation#softban) : ses messages récents disparaissent, et la personne revient avec une invitation."})} /></li>
              <li><Rich text={translate({id: 'learn.hacked-account.s4.2.2', message: "**S’il fait partie de l’équipe, retirez-lui d’abord ses rôles.** Un compte avec des permissions peut [nuke le serveur](/learn/discord-nuke) en quelques secondes."})} /></li>
              <li><Rich text={translate({id: 'learn.hacked-account.s4.2.3', message: "**Cherchez ce qu’il a changé** dans les [logs](/docs/features/logs) : salons, rôles, bots ajoutés et [webhooks](/learn/discord-webhook)."})} /></li>
              <li><Rich text={translate({id: 'learn.hacked-account.s4.2.4', message: "**Prévenez la personne** par un autre moyen que Discord, et envoyez-lui cette page."})} /></li>
            </ol>
            <Figure plain caption={translate({id: 'learn.hacked-account.s4.3', message: "ScamLens repère une image d’arnaque, la supprime et sanctionne le compte piraté avant que vos membres ne cliquent."})}>
              <AntiScamMockup />
            </Figure>
            <p><Rich text={translate({id: 'learn.hacked-account.s4.4', message: "RaidProtect s’en charge en grande partie : [ScamLens](/docs/features/scam-images) supprime les images d’arnaque, l’[anti-spam](/docs/features/anti-spam) arrête les messages postés en rafale, et la [sauvegarde](/docs/features/backup#undo-member) permet de défaire tout ce qu’un membre piraté a changé."})} /></p>
          </>
        ),
      },
      {
        heading: translate({id: 'learn.hacked-account.s5.h', message: "Comment éviter que ça recommence"}),
        body: (
          <>
            <ul>
              <li><Rich text={translate({id: 'learn.hacked-account.s5.1.1', message: "**N’ouvrez pas les fichiers reçus en message privé**, même d’un ami : c’est peut-être son compte qui est piraté."})} /></li>
              <li><Rich text={translate({id: 'learn.hacked-account.s5.1.2', message: "**Ne scannez pas de QR code** qu’on vous envoie : celui de Discord sert à connecter un appareil à votre compte."})} /></li>
              <li><Rich text={translate({id: 'learn.hacked-account.s5.1.3', message: "**Utilisez un mot de passe différent** pour Discord et pour votre boîte mail."})} /></li>
              <li><Rich text={translate({id: 'learn.hacked-account.s5.1.4', message: "**Apprenez à reconnaître** les [arnaques les plus courantes](/learn/discord-scams)."})} /></li>
            </ul>
          </>
        ),
      },
    ],
    faq: [
      {
        question: translate({id: 'learn.hacked-account.faq.q1', message: "Comment mon compte a-t-il été piraté malgré la double authentification ?"}),
        answer: translate({id: 'learn.hacked-account.faq.a1', message: "La double authentification protège la connexion. Un programme malveillant, lui, vole le token d’un compte déjà connecté, et un QR code scanné valide la connexion à votre place. Dans les deux cas, aucun code n’est demandé au pirate."}),
      },
      {
        question: translate({id: 'learn.hacked-account.faq.q2', message: "Pourquoi mon compte Discord envoie-t-il des messages tout seul ?"}),
        answer: translate({id: 'learn.hacked-account.faq.a2', message: "Parce que quelqu’un d’autre l’utilise, en général avec un script qui poste une arnaque dans tous vos serveurs. Changez votre mot de passe tout de suite : cela coupe son accès."}),
      },
      {
        question: translate({id: 'learn.hacked-account.faq.q3', message: "Combien de temps ai-je pour annuler un changement d’e-mail ?"}),
        answer: translate({id: 'learn.hacked-account.faq.a3', message: "48 heures. Le lien se trouve dans le message que Discord envoie à votre ancienne adresse au moment du changement."}),
      },
      {
        question: translate({id: 'learn.hacked-account.faq.q4', message: "Faut-il bannir un membre dont le compte est piraté ?"}),
        answer: translate({id: 'learn.hacked-account.faq.a4', message: "Non, mieux vaut un jail : le compte ne peut plus rien poster, et vous rendez ses accès à la personne une fois qu’elle l’a récupéré. S’il a déjà spammé dans plusieurs salons, un softban efface aussi ses messages récents et la laisse revenir."}),
      },
    ],
    related: [
      {label: translate({id: 'learn.hacked-account.rel1', message: "Les arnaques Discord les plus courantes"}), to: '/learn/discord-scams'},
      {label: translate({id: 'learn.hacked-account.rel2', message: "Qu’est-ce qu’un token grabber ?"}), to: '/learn/token-grabber'},
      {label: translate({id: 'learn.hacked-account.rel3', message: "Sécuriser son serveur Discord"}), to: '/learn/secure-discord-server'},
      {label: translate({id: 'learn.hacked-account.rel4', message: "Les sanctions Discord expliquées"}), to: '/learn/discord-sanctions'},
    ],
  };
  return <LearnArticle content={content} />;
}
