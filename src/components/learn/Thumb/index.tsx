import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import {translate} from '@docusaurus/Translate';
import {LEARN_ARTICLES} from '../registry';
import {defaultAvatar} from '../visuals/parts';
import styles from './styles.module.css';

/* Vignette d'un article : un petit bout de Discord, dessiné en `em` pour garder les mêmes proportions à toutes les tailles. Décorative. */

const CHAUSSETTE = '/img/avatar/chaussette.webp';
const RAIDPROTECT = '/img/logo.png';

const Icon = ({name, className}: {name: string; className?: string}) => (
  <img className={clsx(styles.icon, className)} src={name.includes('/') ? name : `/img/icons/${name}.svg`} alt="" loading="lazy" />
);
const Line = ({w, dim}: {w: number; dim?: boolean}) => <span className={clsx(styles.line, dim && styles.dim)} style={{width: `${w}em`}} />;
const Toggle = ({on}: {on?: boolean}) => <span className={clsx(styles.toggle, on && styles.on)} />;
const Check = ({ok = true}: {ok?: boolean}) => (
  <svg className={clsx(styles.check, !ok && styles.bad)} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
    <path d={ok ? 'M3.5 9.5l3.5 3.5 7.5-8' : 'M4.5 4.5l9 9m0-9l-9 9'} />
  </svg>
);
const Msg = ({name, avatar, app, dim, children}: {name: string; avatar: string; app?: boolean; dim?: boolean; children: ReactNode}) => (
  <div className={clsx(styles.msg, dim && styles.dim)}>
    <img className={styles.avatar} src={avatar} alt="" loading="lazy" />
    <div>
      <div className={styles.name}>{name}{app && <span className={styles.app}>APP</span>}</div>
      <div>{children}</div>
    </div>
  </div>
);

const channels = () => [
  translate({id: 'learn.visual.nuke.c1', message: 'annonces'}),
  translate({id: 'learn.visual.nuke.c2', message: 'général'}),
  translate({id: 'learn.visual.nuke.c3', message: 'entraide'}),
  translate({id: 'learn.visual.nuke.c4', message: 'médias'}),
];

const SCENES: Record<string, () => ReactNode> = {
  'hacked-account': () => (
    <>
      <div className={styles.row}><Check /><span className={styles.grow}><b>Windows · Discord</b></span></div>
      <div className={clsx(styles.row, styles.alert)}><Check ok={false} /><span className={styles.grow}><b>Linux · Chrome</b></span><Icon name="iconWarning" /></div>
      <div className={styles.rule} />
      <Msg name="lucas4821" avatar={defaultAvatar(2)}><span className={styles.ping}>@everyone</span> <span className={styles.link}>nitro-offert.example</span></Msg>
    </>
  ),
  'discord-nuke': () => {
    const spam = translate({id: 'learn.visual.nuke.spam', message: 'serveur-détruit'});
    return (
      <>
        {channels().slice(0, 3).map((c) => <div key={c} className={clsx(styles.channel, styles.gone)}><i>#</i>{c}</div>)}
        {[1, 2, 3].map((n) => <div key={n} className={clsx(styles.channel, styles.red)}><i>#</i>{spam}-{n}</div>)}
      </>
    );
  },
  'discord-raid': () => (
    <>
      {['FreeNitro77', 'xX_Nitro_Xx', 'user28471', 'Nitro4You', 'gift-bot-01', 'user28472'].map((n, i) => (
        <div key={n} className={styles.row}><span className={styles.arrow}>→</span><img className={styles.tiny} src={defaultAvatar(i % 5)} alt="" loading="lazy" /><b>{n}</b><Line w={7 - (i % 3)} dim /></div>
      ))}
    </>
  ),
  'spam-discord': () => (
    <>
      {[0, 1, 2, 3].map((n) => <Msg key={n} name="user28471" avatar={defaultAvatar(4)}><span className={styles.link}>free-nitro.example</span> <Line w={6} /></Msg>)}
    </>
  ),
  'discord-webhook': () => (
    <>
      <div className={styles.field}><Icon name="/img/icons/bot/iconLogWebhookEdited.png" />discord.com/api/webhooks/•••</div>
      <Msg name="Webhook" avatar={defaultAvatar(0)} app><span className={styles.ping}>@everyone</span> <span className={styles.link}>nitro-offert.example</span></Msg>
      <Msg name="Webhook" avatar={defaultAvatar(0)} app><span className={styles.ping}>@everyone</span> <span className={styles.link}>nitro-offert.example</span></Msg>
    </>
  ),
  'secure-discord-server': () => (
    <>
      <div className={styles.row}><Icon name="iconSearch" /><span className={styles.grow}><b>/audit</b></span><b className={styles.score}>92/100</b></div>
      <div className={styles.meter}><span style={{width: '92%'}} /></div>
      {['iconRole', 'iconBots', 'iconCaptcha', 'iconLogs'].map((icon, i) => (
        <div key={icon} className={styles.row}><Icon name={icon} /><span className={styles.grow}><Line w={[12, 9, 13, 8][i]} /></span><Check ok={i !== 3} /></div>
      ))}
    </>
  ),
  'discord-permissions': () => (
    <>
      {[
        [translate({id: 'learn.visual.perm.admin', message: 'Administrateur'}), false],
        [translate({id: 'learn.visual.perm.roles', message: 'Gérer les rôles'}), false],
        [translate({id: 'learn.visual.perm.channels', message: 'Gérer les salons'}), true],
        [translate({id: 'learn.visual.perm.webhooks', message: 'Gérer les webhooks'}), false],
        [translate({id: 'learn.visual.perm.ban', message: 'Bannir des membres'}), true],
      ].map(([label, on]) => <div key={String(label)} className={styles.row}><span className={styles.grow}>{label}</span><Toggle on={Boolean(on)} /></div>)}
    </>
  ),
  'least-privilege': () => (
    <>
      {([['Zallom', '/img/avatar/zallom.webp', ['iconKey', 'iconSettings', 'iconRole', 'iconSanctions']], ['Arthur', '/img/avatar/derrios.webp', ['iconSanctions']], ['Chaussette', CHAUSSETTE, ['iconChannelText']]] as const).map(([name, avatar, icons]) => (
        <div key={name} className={clsx(styles.row, styles.person)}><img className={styles.avatar} src={avatar} alt="" loading="lazy" /><b className={styles.grow}>{name}</b>{icons.map((icon) => <span key={icon} className={styles.tile}><Icon name={icon} /></span>)}</div>
      ))}
    </>
  ),
  'captcha-discord': () => (
    <>
      <div className={styles.captcha}>{'K7RXP'.split('').map((c, i) => <span key={i}>{c}</span>)}</div>
      <div className={styles.field}>K7RX<span className={styles.caret} /></div>
      <div className={clsx(styles.row, styles.center)}><Icon name={RAIDPROTECT} /><Line w={9} /><Check /></div>
    </>
  ),
  'discord-sanctions': () => (
    <div className={styles.grid}>
      {['SanctionsWARN', 'SanctionsTIMEOUT', 'SanctionsJAIL', 'SanctionsKICK', 'SanctionsSOFTBAN', 'SanctionsBAN'].map((icon) => <span key={icon}><Icon name={icon} /></span>)}
    </div>
  ),
  'discord-scams': () => (
    <Msg name="nathan7305" avatar={defaultAvatar(0)}>
      bro
      <span className={styles.images}>{[1, 2, 3, 4].map((n) => <img key={n} src={`/img/mockup/scam${n}.png`} alt="" loading="lazy" />)}</span>
    </Msg>
  ),
  'token-grabber': () => (
    <>
      <Msg name="Mika" avatar={defaultAvatar(2)}><span className={styles.file}><b className={styles.link}>MonJeu.exe</b>68 MB</span></Msg>
      <div className={styles.rule} />
      <div className={styles.field}><Icon name="iconKey" />MTA4NzY1.G•••••.x•••••••</div>
    </>
  ),
  'self-bot': () => (
    <>
      <div className={styles.code}><span>while</span> (true) {'{'}<br />&nbsp;&nbsp;send(<em>"free nitro"</em>)<br />{'}'}</div>
      <Msg name="mika_74" avatar={defaultAvatar(4)}>free nitro</Msg>
      <Msg name="mika_74" avatar={defaultAvatar(4)}>free nitro</Msg>
    </>
  ),
  'honeypot-warming': () => (
    <>
      <div className={styles.row}><Icon name="iconHoneyPot" className={styles.big} /><b># honeypot</b></div>
      <div className={styles.rule} />
      <Msg name="Bot" avatar={defaultAvatar(3)} app>hello 👋</Msg>
      <Msg name="Bot" avatar={defaultAvatar(3)} app>lol</Msg>
    </>
  ),
  'server-raidable': () => (
    <>
      <Msg name="Jalapeno" avatar={defaultAvatar(1)} app><b>This server is raidable</b></Msg>
      <div className={styles.rule} />
      <div className={styles.row}><Icon name={RAIDPROTECT} /><span className={styles.grow}><Line w={12} /></span><Toggle /></div>
    </>
  ),
};

export default function Thumb({slug, className}: {slug: string; className?: string}): ReactNode {
  const scene = SCENES[slug];
  const group = LEARN_ARTICLES.find((a) => a.slug === slug)?.group;
  if (!scene) return null;
  return (
    <div className={clsx(styles.thumb, group && styles[group], className)} aria-hidden="true" data-search-ignore>
      <div className={styles.panel}>{scene()}</div>
    </div>
  );
}
