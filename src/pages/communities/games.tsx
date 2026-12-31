import React, {type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import {GAMING_SERVERS} from '@site/src/data/servers';
import CommunityWorld, {type World} from '@site/src/components/communities/World';
import Arcade from '@site/src/components/communities/games/Arcade';
import Mine from '@site/src/components/communities/minecraft/Mine';
import Experience from '@site/src/components/communities/roblox/Experience';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';
import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';
import AntiSpamMockup from '@site/src/components/DiscordMessage/mockups/anti-spam';
import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

export default function GamesCommunity(): ReactNode {
  const world: World = {
    id: 'games',
    look: 'pixel',
    Scene: Arcade,
    metaTitle: translate({id: 'communities.arcade.meta.title', message: 'Protection Discord pour serveur gaming'}),
    metaDescription: translate({id: 'communities.arcade.meta.description', message: 'Le bot Discord gratuit qui protège votre serveur de jeu : anti-raid, captcha, anti-spam et signalements. Pour FiveM, Minecraft, Roblox ou votre propre jeu.'}),
    title: translate({id: 'communities.arcade.hero.title', message: 'Vos joueurs jouent. RaidProtect protège votre Discord.'}),
    text: translate({id: 'communities.arcade.hero.text', message: 'Raids, vendeurs de cheats, faux comptes : un serveur Discord gaming attire autant d’ennuis que de joueurs. RaidProtect est le bot Discord qui les arrête, gratuitement.'}),
    serversTitle: translate({id: 'communities.arcade.servers.title', message: 'Ils protègent déjà leur Discord gaming avec RaidProtect'}),
    servers: GAMING_SERVERS,
    storyTitle: translate({id: 'communities.arcade.features.title', message: 'Quatre protections pour votre Discord gaming'}),
    storyText: translate({id: 'communities.arcade.features.text', message: 'Elles sont gratuites et tournent toutes seules pendant que vos joueurs jouent.'}),
    story: [
      {
        feature: translate({id: 'communities.world.feature.captcha', message: 'Captcha'}),
        icon: 'iconCaptchaWhite',
        tone: '#5463cf',
        title: translate({id: 'communities.arcade.features.1.title', message: 'Les joueurs entrent, les robots restent dehors'}),
        text: translate({id: 'communities.arcade.features.1.text', message: 'Chaque arrivant résout un petit puzzle avant de voir vos salons. Le [captcha](/docs/features/captcha) arrête les comptes automatiques.'}),
        Mockup: CaptchaMockup,
      },
      {
        feature: translate({id: 'communities.world.feature.raid', message: 'Anti-raid'}),
        icon: 'iconAntiraidWhite',
        tone: '#d35f5f',
        title: translate({id: 'communities.arcade.features.2.title', message: 'Une équipe adverse débarque ? L’entrée se ferme'}),
        text: translate({id: 'communities.arcade.features.2.text', message: 'L’[anti-raid](/docs/features/raid-mode) repère une vague d’arrivées, ferme l’entrée, expulse les comptes en trop, puis rouvre le serveur tout seul.'}),
        Mockup: RaidModeMockup,
      },
      {
        feature: translate({id: 'communities.world.feature.spam', message: 'Anti-spam'}),
        icon: 'iconAntispamWhite',
        tone: '#3f8f5a',
        title: translate({id: 'communities.arcade.features.3.title', message: 'Fini les pubs pour des cheats'}),
        text: translate({id: 'communities.arcade.features.3.text', message: 'Messages en rafale, faux cadeaux, mentions à répétition : l’[anti-spam](/docs/features/anti-spam) reconnaît le flood, sanctionne le compte et supprime ses messages.'}),
        Mockup: AntiSpamMockup,
      },
      {
        feature: translate({id: 'communities.world.feature.reports', message: 'Signalements'}),
        icon: 'iconReportWhite',
        tone: '#b8772c',
        title: translate({id: 'communities.arcade.features.4.title', message: 'Vos joueurs vous préviennent en deux clics'}),
        text: translate({id: 'communities.arcade.features.4.text', message: 'Un message douteux passe quand même ? N’importe quel membre peut le [signaler](/docs/features/reports). Vos modérateurs reçoivent l’alerte avec le message.'}),
        Mockup: ReportsMockup,
      },
    ],
    games: {
      title: translate({id: 'communities.arcade.games.title', message: 'Votre communauté joue à Minecraft ou à Roblox ?'}),
      list: [
        {to: '/communities/minecraft', look: 'block', Scene: Mine, name: 'Minecraft', text: translate({id: 'communities.arcade.games.minecraft', message: 'Les pubs pour d’autres serveurs, les factions rivales et les modérateurs qui cassent tout.'})},
        {to: '/communities/roblox', look: 'toy', Scene: Experience, name: 'Roblox', text: translate({id: 'communities.arcade.games.roblox', message: 'Les faux Robux, les comptes volés et les jours de grosse mise à jour.'})},
      ],
    },
    faqTitle: translate({id: 'communities.arcade.faq.title', message: 'Protéger un Discord gaming : vos questions'}),
    faq: [
      [
        translate({id: 'communities.arcade.faq.q5', message: 'Comment protéger un serveur Discord gaming ?'}),
        translate({id: 'communities.arcade.faq.a5', message: 'Filtrez d’abord les arrivées avec le [captcha](/docs/features/captcha) et l’[anti-raid](/docs/features/raid-mode). Gardez ensuite la permission Administrateur pour deux ou trois personnes, et une [sauvegarde](/docs/features/backup) de vos salons et de vos rôles. Notre [checklist en 10 points](/learn/secure-discord-server) reprend tout dans l’ordre.'}),
      ],
      [
        translate({id: 'communities.arcade.faq.q1', message: 'Quel bot pour protéger le Discord d’un serveur Minecraft ou FiveM ?'}),
        translate({id: 'communities.arcade.faq.a1', message: 'RaidProtect convient aux deux : il protège votre Discord, quel que soit le jeu. Il n’y a rien à installer du côté du jeu, il suffit d’inviter le bot et de lancer [`/setup`](/docs/setup).'}),
      ],
      [
        translate({id: 'communities.arcade.faq.q2', message: 'RaidProtect est-il gratuit pour un serveur de jeu ?'}),
        translate({id: 'communities.arcade.faq.a2', message: 'Oui. Le captcha, l’anti-raid, l’anti-spam et les signalements sont gratuits, quelle que soit la taille du serveur. Le [Premium](/premium) sert surtout à mettre le bot à votre image.'}),
      ],
      [
        translate({id: 'communities.arcade.faq.q3', message: 'Peut-il bloquer les tricheurs dans mon jeu ?'}),
        translate({id: 'communities.arcade.faq.a3', message: 'Non, il agit sur Discord. Il arrête en revanche ceux qui y font la publicité de leurs cheats, avec l’anti-spam et l’[Automod](/docs/features/automod).'}),
      ],
      [
        translate({id: 'communities.arcade.faq.q4', message: 'Que faire quand ça dérape en vocal ?'}),
        translate({id: 'communities.arcade.faq.a4', message: 'Vos membres peuvent signaler un comportement en vocal avec [`/report`](/docs/features/reports#content). L’alerte arrive dans vos logs, et votre équipe décide.'}),
      ],
    ],
    finalTitle: translate({id: 'communities.arcade.final.title', message: 'Prêt pour la prochaine partie'}),
    finalText: translate({id: 'communities.arcade.final.text', message: 'Deux minutes d’installation, et votre serveur tient tout seul pendant que vous jouez.'}),
  };

  return <CommunityWorld world={world} />;
}
