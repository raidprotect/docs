import React, {type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import {MINECRAFT_SERVERS} from '@site/src/data/servers';
import CommunityWorld, {type World} from '@site/src/components/communities/World';
import Mine from '@site/src/components/communities/minecraft/Mine';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';
import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';
import BackupMockup from '@site/src/components/DiscordMessage/mockups/backup';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

const OtherServers = () => <Settings start="serverRefs" />;

export default function MinecraftCommunity(): ReactNode {
  const world: World = {
    id: 'minecraft',
    tab: 'games',
    look: 'block',
    Scene: Mine,
    metaTitle: translate({id: 'communities.minecraft.meta.title', message: 'Bot Discord pour serveur Minecraft : la protection'}),
    metaDescription: translate({id: 'communities.minecraft.meta.description', message: 'Protégez gratuitement le Discord de votre serveur Minecraft : captcha à l’entrée, anti-raid, filtre des pubs pour d’autres serveurs et sauvegarde.'}),
    title: translate({id: 'communities.minecraft.hero.title', message: 'Vous construisez. RaidProtect protège votre Discord.'}),
    text: translate({id: 'communities.minecraft.hero.text', message: 'Raids, faux comptes, pubs pour d’autres serveurs : le Discord d’un serveur Minecraft attire autant de creepers que la map. RaidProtect est le bot qui les arrête à la porte, gratuitement.'}),
    serversTitle: translate({id: 'communities.minecraft.servers.title', message: 'NationsGlory, Minecraft.fr et d’autres communautés de jeu déjà protégées'}),
    servers: MINECRAFT_SERVERS,
    storyTitle: translate({id: 'communities.minecraft.features.title', message: 'Quatre protections pour votre Discord Minecraft'}),
    storyText: translate({id: 'communities.minecraft.features.text', message: 'Gratuites, et prêtes avant la tombée de la nuit.'}),
    story: [
      {
        feature: translate({id: 'communities.world.feature.captcha', message: 'Captcha'}),
        icon: 'iconCaptchaWhite',
        tone: '#4f8a3a',
        title: translate({id: 'communities.minecraft.features.1.title', message: 'La whitelist de votre Discord, sans rien tenir à jour'}),
        text: translate({id: 'communities.minecraft.features.1.text', message: 'Chaque arrivant résout un petit puzzle avant de voir vos salons. Les vrais joueurs passent, le [captcha](/docs/features/captcha) laisse les comptes automatiques dehors.'}),
        Mockup: CaptchaMockup,
      },
      {
        feature: translate({id: 'communities.world.feature.raid', message: 'Anti-raid'}),
        icon: 'iconAntiraidWhite',
        tone: '#6f737d',
        title: translate({id: 'communities.minecraft.features.2.title', message: 'Un mur autour de votre base'}),
        text: translate({id: 'communities.minecraft.features.2.text', message: 'Une faction rivale débarque ? L’[anti-raid](/docs/features/raid-mode) repère la vague, ferme l’entrée, expulse les comptes en trop, puis rouvre le serveur tout seul.'}),
        Mockup: RaidModeMockup,
      },
      {
        feature: translate({id: 'communities.minecraft.features.3.feature', message: 'Filtre anti-pub'}),
        icon: 'iconAntispamWhite',
        tone: '#8c3434',
        title: translate({id: 'communities.minecraft.features.3.title', message: 'Fini les « rejoins mon serveur »'}),
        text: translate({id: 'communities.minecraft.features.3.text', message: 'L’[Automod](/docs/features/automod#servers) supprime les invitations vers d’autres serveurs. Vos partenaires restent les bienvenus : ajoutez-les à la liste blanche.'}),
        Mockup: OtherServers,
      },
      {
        feature: translate({id: 'communities.minecraft.features.4.feature', message: 'Sauvegarde'}),
        icon: 'iconTime',
        tone: '#6b4fa0',
        title: translate({id: 'communities.minecraft.features.4.title', message: 'Un backup, comme pour votre map'}),
        text: translate({id: 'communities.minecraft.features.4.text', message: 'Un salon supprimé, un modérateur qui casse tout ? La [sauvegarde](/docs/features/backup) remet vos salons, vos rôles et leurs permissions comme avant.'}),
        Mockup: BackupMockup,
      },
    ],
    faqTitle: translate({id: 'communities.minecraft.faq.title', message: 'Protéger un Discord Minecraft : vos questions'}),
    faq: [
      [
        translate({id: 'communities.minecraft.faq.q1', message: 'Quel bot Discord choisir pour un serveur Minecraft ?'}),
        translate({id: 'communities.minecraft.faq.a1', message: 'Pour la sécurité, RaidProtect : captcha, anti-raid, anti-spam, filtre des pubs et sauvegarde sont réunis dans un seul bot, et gratuits. Invitez-le, lancez [`/setup`](/docs/setup) et cochez ce que vous voulez.'}),
      ],
      [
        translate({id: 'communities.minecraft.faq.q2', message: 'Faut-il installer quelque chose sur mon serveur Minecraft ?'}),
        translate({id: 'communities.minecraft.faq.a2', message: 'Non. RaidProtect travaille sur Discord : rien à ajouter à votre serveur de jeu, que vous soyez sur Java ou sur Bedrock.'}),
      ],
      [
        translate({id: 'communities.minecraft.faq.q3', message: 'Comment empêcher la pub pour d’autres serveurs Minecraft ?'}),
        translate({id: 'communities.minecraft.faq.a3', message: 'Dans l’[Automod](/docs/features/automod#servers), réglez les invitations sur « Liste blanche » et ajoutez vos partenaires. Pour les adresses IP et les noms de serveurs, ajoutez-les aux [mots interdits](/docs/features/automod#rules).'}),
      ],
      [
        translate({id: 'communities.minecraft.faq.q4', message: 'Un modérateur a supprimé des salons, que faire ?'}),
        translate({id: 'communities.minecraft.faq.a4', message: 'Retirez-lui ses rôles, puis lancez [`/backup`](/docs/features/backup) : vous voyez ce qu’il a changé et vous le défaites. Les salons reviennent, mais pas leurs messages. Notre page sur les [nukes](/learn/discord-nuke) détaille chaque étape.'}),
      ],
      [
        translate({id: 'communities.minecraft.faq.q5', message: 'RaidProtect est-il gratuit pour un serveur Minecraft ?'}),
        translate({id: 'communities.minecraft.faq.a5', message: 'Oui, les quatre protections de cette page sont gratuites, quelle que soit la taille du serveur. Le [Premium](/premium) sert surtout à mettre le bot à votre image et à garder plus de sauvegardes.'}),
      ],
    ],
    finalTitle: translate({id: 'communities.minecraft.final.title', message: 'Posez la première torche'}),
    finalText: translate({id: 'communities.minecraft.final.text', message: 'Deux minutes d’installation, et votre Discord passe la nuit tranquille.'}),
    note: translate({id: 'communities.minecraft.note', message: 'Page indépendante : RaidProtect n’est ni affilié à Mojang ou Microsoft, ni approuvé par eux.'}),
  };

  return <CommunityWorld world={world} />;
}
