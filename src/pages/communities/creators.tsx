import React, {type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import {CREATOR_SERVERS} from '@site/src/data/servers';
import CommunityWorld, {type World} from '@site/src/components/communities/World';
import Live from '@site/src/components/communities/creators/Live';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';
import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';
import DmLockMockup from '@site/src/components/DiscordMessage/mockups/dm-lock';
import AntiSpamMockup from '@site/src/components/DiscordMessage/mockups/anti-spam';

export default function CreatorsCommunity(): ReactNode {
  const world: World = {
    id: 'creators',
    look: 'video',
    Scene: Live,
    metaTitle: translate({id: 'communities.live.meta.title', message: 'Protection Discord pour streamers et créateurs'}),
    metaDescription: translate({id: 'communities.live.meta.description', message: 'Le bot Discord gratuit qui protège votre communauté : captcha, anti-raid, anti-spam et Fermeture des MP. Pour les streamers Twitch et les créateurs YouTube.'}),
    title: translate({id: 'communities.live.hero.title', message: 'Vous êtes en live. Votre Discord est protégé.'}),
    text: translate({id: 'communities.live.hero.text', message: 'Une vidéo qui perce, et des centaines de personnes arrivent d’un coup sur votre serveur Discord, trolls et faux comptes compris. RaidProtect est le bot qui fait le tri à l’entrée, gratuitement.'}),
    serversTitle: translate({id: 'communities.live.servers.title', message: 'Ces créateurs protègent déjà leur Discord avec RaidProtect'}),
    servers: CREATOR_SERVERS,
    storyTitle: translate({id: 'communities.live.features.title', message: 'Quatre protections pour votre Discord de créateur'}),
    storyText: translate({id: 'communities.live.features.text', message: 'Vous animez, RaidProtect surveille : fini de modérer d’un œil pendant vos lives. Et c’est gratuit.'}),
    story: [
      {
        feature: translate({id: 'communities.world.feature.captcha', message: 'Captcha'}),
        icon: 'iconCaptchaWhite',
        tone: '#a04fa6',
        title: translate({id: 'communities.live.features.1.title', message: 'Votre public passe, les robots restent dehors'}),
        text: translate({id: 'communities.live.features.1.text', message: 'Quand votre lien Discord circule, des comptes automatiques le suivent. Le [captcha](/docs/features/captcha) demande un petit puzzle avant d’ouvrir vos salons.'}),
        Mockup: CaptchaMockup,
      },
      {
        feature: translate({id: 'communities.world.feature.raid', message: 'Anti-raid'}),
        icon: 'iconAntiraidWhite',
        tone: '#d35f5f',
        title: translate({id: 'communities.live.features.2.title', message: 'Les trolls trouvent porte close'}),
        text: translate({id: 'communities.live.features.2.text', message: 'L’[anti-raid](/docs/features/raid-mode) repère une vague d’arrivées, ferme l’entrée, expulse les comptes en trop, puis rouvre le serveur tout seul.'}),
        Mockup: RaidModeMockup,
      },
      {
        feature: translate({id: 'communities.world.feature.dm', message: 'Fermeture des MP'}),
        icon: 'iconDmlockWhite',
        tone: '#5f6fd3',
        title: translate({id: 'communities.live.features.3.title', message: 'Personne n’écrit à vos abonnés à votre place'}),
        text: translate({id: 'communities.live.features.3.text', message: '« Tu as gagné le concours, clique ici » : la [Fermeture des MP](/docs/features/dm-lock) empêche les inconnus du serveur d’écrire à vos abonnés en privé.'}),
        Mockup: DmLockMockup,
      },
      {
        feature: translate({id: 'communities.world.feature.spam', message: 'Anti-spam'}),
        icon: 'iconAntispamWhite',
        tone: '#3f7d78',
        title: translate({id: 'communities.live.features.4.title', message: 'Vos salons restent lisibles'}),
        text: translate({id: 'communities.live.features.4.text', message: 'Un compte inonde la discussion ? L’[anti-spam](/docs/features/anti-spam) le sanctionne et supprime ses messages, même quand le live est fini.'}),
        Mockup: AntiSpamMockup,
      },
    ],
    faqTitle: translate({id: 'communities.live.faq.title', message: 'Protéger un Discord de streamer : vos questions'}),
    faq: [
      [
        translate({id: 'communities.live.faq.q5', message: 'Comment protéger son Discord quand on est streamer ?'}),
        translate({id: 'communities.live.faq.a5', message: 'Avant de montrer votre invitation en live, activez le [captcha](/docs/features/captcha) et l’[anti-raid](/docs/features/raid-mode). [Fermez les MP](/docs/features/dm-lock) pour éviter les faux concours, et demandez la double authentification à vos modérateurs. Notre [checklist en 10 points](/learn/secure-discord-server) reprend tout dans l’ordre.'}),
      ],
      [
        translate({id: 'communities.live.faq.q1', message: 'Un raid Twitch peut-il déclencher l’anti-raid ?'}),
        translate({id: 'communities.live.faq.a1', message: 'Pas à lui seul : l’anti-raid compte les arrivées sur votre serveur Discord, pas les spectateurs de votre live. Si vous montrez votre invitation à l’écran et que beaucoup de monde arrive en même temps, montez d’abord le [nombre d’arrivées](/docs/features/raid-mode#threshold) qui le déclenche.'}),
      ],
      [
        translate({id: 'communities.live.faq.q2', message: 'RaidProtect est-il gratuit pour un créateur ?'}),
        translate({id: 'communities.live.faq.a2', message: 'Oui. Le captcha, l’anti-raid, l’anti-spam et la Fermeture des MP sont gratuits, quelle que soit la taille de votre communauté. Le [Premium](/premium) sert surtout à mettre le bot à votre image.'}),
      ],
      [
        translate({id: 'communities.live.faq.q3', message: 'RaidProtect modère-t-il aussi le chat de mon live ?'}),
        translate({id: 'communities.live.faq.a3', message: 'Non, il protège votre serveur Discord. Pour le chat de Twitch ou de YouTube, gardez les outils de la plateforme.'}),
      ],
      [
        translate({id: 'communities.live.faq.q4', message: 'Comment montrer à ma communauté que le serveur est modéré ?'}),
        translate({id: 'communities.live.faq.a4', message: 'Activez la [Transparence](/docs/features/transparency) : RaidProtect publie un résumé régulier des sanctions dans le salon de votre choix.'}),
      ],
    ],
    finalTitle: translate({id: 'communities.live.final.title', message: 'Prêt avant le prochain live'}),
    finalText: translate({id: 'communities.live.final.text', message: 'Deux minutes d’installation, et vous pouvez partager votre invitation l’esprit tranquille.'}),
  };

  return <CommunityWorld world={world} />;
}
