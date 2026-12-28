import React, {type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import {ROBLOX_SERVERS} from '@site/src/data/servers';
import CommunityWorld, {type World} from '@site/src/components/communities/World';
import Experience from '@site/src/components/communities/roblox/Experience';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';
import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';
import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';

export default function RobloxCommunity(): ReactNode {
  const world: World = {
    id: 'roblox',
    tab: 'games',
    look: 'toy',
    Scene: Experience,
    metaTitle: translate({id: 'communities.roblox.meta.title', message: 'Bot Discord pour serveur Roblox : anti-raid et arnaques'}),
    metaDescription: translate({id: 'communities.roblox.meta.description', message: 'Faux Robux, comptes volés, raids : protégez gratuitement le serveur Discord de votre jeu Roblox avec RaidProtect.'}),
    title: translate({id: 'communities.roblox.hero.title', message: 'Votre jeu Roblox cartonne. Gardez son Discord debout.'}),
    text: translate({id: 'communities.roblox.hero.text', message: 'Faux Robux, comptes volés, vagues de bots : plus un serveur Roblox grandit, plus il en attire. RaidProtect monte la garde, gratuitement.'}),
    serversTitle: translate({id: 'communities.roblox.servers.title', message: 'Jeux, créateurs et communautés Roblox déjà protégés'}),
    servers: ROBLOX_SERVERS,
    storyTitle: translate({id: 'communities.roblox.features.title', message: 'Quatre protections pour votre Discord Roblox'}),
    storyText: translate({id: 'communities.roblox.features.text', message: 'Elles sont gratuites et se règlent directement dans Discord.'}),
    story: [
      {
        feature: translate({id: 'communities.world.feature.captcha', message: 'Captcha'}),
        icon: 'iconCaptchaWhite',
        tone: '#2f8f86',
        title: translate({id: 'communities.roblox.features.1.title', message: 'Vos joueurs entrent, les robots restent dehors'}),
        text: translate({id: 'communities.roblox.features.1.text', message: 'Chaque arrivant résout un petit puzzle avant de voir vos salons. Le [captcha](/docs/features/captcha) arrête les comptes automatiques, même un jour de grosse mise à jour.'}),
        Mockup: CaptchaMockup,
      },
      {
        feature: translate({id: 'communities.world.feature.raid', message: 'Anti-raid'}),
        icon: 'iconAntiraidWhite',
        tone: '#d35f5f',
        title: translate({id: 'communities.roblox.features.2.title', message: 'Un jeu rival envoie du monde ? L’entrée se ferme'}),
        text: translate({id: 'communities.roblox.features.2.text', message: 'L’[anti-raid](/docs/features/raid-mode) repère une vague d’arrivées, ferme l’entrée, expulse les comptes en trop, puis rouvre le serveur tout seul.'}),
        Mockup: RaidModeMockup,
      },
      {
        feature: translate({id: 'communities.world.feature.honeypot', message: 'HoneyPot'}),
        icon: 'iconHoneyPotWhite',
        tone: '#a561a3',
        title: translate({id: 'communities.roblox.features.3.title', message: 'Un compte volé se dénonce tout seul'}),
        text: translate({id: 'communities.roblox.features.3.text', message: 'Le [HoneyPot](/docs/features/honeypot) est un salon-piège où personne n’écrit. Le compte qui y poste ses faux Robux est sanctionné et ses messages disparaissent.'}),
        Mockup: HoneypotMockup,
      },
      {
        feature: translate({id: 'communities.world.feature.scamlens', message: 'ScamLens'}),
        icon: 'iconScamLens',
        tone: '#335fff',
        title: translate({id: 'communities.roblox.features.4.title', message: 'Les images d’arnaque disparaissent'}),
        text: translate({id: 'communities.roblox.features.4.text', message: '[ScamLens](/docs/features/scam-images) reconnaît les images d’arnaque et les supprime. Il est actif dès que RaidProtect est sur le serveur.'}),
        Mockup: AntiScamMockup,
      },
    ],
    faqTitle: translate({id: 'communities.roblox.faq.title', message: 'Protéger un Discord Roblox : vos questions'}),
    faq: [
      [
        translate({id: 'communities.roblox.faq.q1', message: 'RaidProtect est-il gratuit pour un serveur Roblox ?'}),
        translate({id: 'communities.roblox.faq.a1', message: 'Oui. Le captcha, l’anti-raid, l’anti-spam, le HoneyPot et ScamLens sont gratuits, quelle que soit la taille du serveur. Le [Premium](/premium) sert surtout à mettre le bot à votre image.'}),
    ],
      [
        translate({id: 'communities.roblox.faq.q2', message: 'Faut-il installer quelque chose dans mon jeu ?'}),
        translate({id: 'communities.roblox.faq.a2', message: 'Non. RaidProtect protège votre serveur Discord : il suffit de l’inviter et de lancer [`/setup`](/docs/setup).'}),
    ],
      [
        translate({id: 'communities.roblox.faq.q3', message: 'Un membre s’est fait voler son compte Roblox, que faire ?'}),
        translate({id: 'communities.roblox.faq.a3', message: 'Il doit changer son mot de passe Roblox, déconnecter toutes ses sessions dans les paramètres de sécurité, puis écrire au support de Roblox. Si son compte Discord poste aussi des liens, suivez notre page [compte Discord piraté](/learn/hacked-account).'}),
    ],
      [
        translate({id: 'communities.roblox.faq.q4', message: 'Comment empêcher les faux Robux sur mon Discord ?'}),
        translate({id: 'communities.roblox.faq.a4', message: 'Activez l’anti-spam et le HoneyPot, fermez les messages privés entre membres et bloquez les liens inconnus avec l’[Automod](/docs/features/automod#links). Montrez aussi à vos membres à quoi ressemblent [les arnaques](/learn/discord-scams).'}),
    ],
    ],
    finalTitle: translate({id: 'communities.roblox.final.title', message: 'Prêt pour la prochaine mise à jour'}),
    note: translate({id: 'communities.roblox.note', message: 'Page indépendante : RaidProtect n’est ni affilié à Roblox Corporation, ni approuvé par elle.'}),
    finalText: translate({id: 'communities.roblox.final.text', message: 'Deux minutes d’installation, et le serveur de votre jeu est gardé jour et nuit.'}),
  };

  return <CommunityWorld world={world} />;
}
