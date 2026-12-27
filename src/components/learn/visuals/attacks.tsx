import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import {translate} from '@docusaurus/Translate';
import {AppBadge, Mark, Message, Toggle, Stack, defaultAvatar} from './parts';
import useSteps from './useSteps';
import styles from './styles.module.css';

/** Nuke : un compte de l'équipe, piraté, supprime les salons un par un. */
export function NukeScene(): ReactNode {
  const {step, ref} = useSteps([1400, 380, 380, 380, 700, 3800]);
  const channels = [
    translate({id: 'learn.visual.nuke.c1', message: 'annonces'}),
    translate({id: 'learn.visual.nuke.c2', message: 'général'}),
    translate({id: 'learn.visual.nuke.c3', message: 'entraide'}),
    translate({id: 'learn.visual.nuke.c4', message: 'médias'}),
  ];
  return (
    <div className={styles.split} ref={ref}>
      <div>
        {channels.map((channel, i) => (
          <div key={channel} className={clsx(styles.channel, styles.reveal, step > i && styles.removed)}>
            <span className={styles.muted}>#</span>
            {channel}
          </div>
        ))}
        {[1, 2].map((n) => (
          <div key={n} className={clsx(styles.channel, styles.reveal, styles.danger, step < 5 && styles.hidden)}>
            <span>#</span>
            {translate({id: 'learn.visual.nuke.spam', message: 'serveur-détruit'})}-{n}
          </div>
        ))}
      </div>
      <div className={styles.card}>
        <div className={styles.cardTitle}>
          <img className={styles.icon} src="/img/icons/iconAuditLogs.svg" alt="" />
          {translate({id: 'learn.visual.nuke.log', message: 'Logs du serveur'})}
        </div>
        <div className={styles.rows}>
          {channels.map((channel, i) => (
            <div key={channel} className={clsx(styles.row, styles.reveal, step <= i && styles.hidden)}>
              <img className={styles.icon} src="/img/avatar/chaussette.webp" alt="" style={{borderRadius: '50%'}} />
              <span className={styles.grow}>
                <span className={styles.strong}>Chaussette</span>{' '}
                {translate({id: 'learn.visual.nuke.deleted', message: 'a supprimé #{channel}'}, {channel})}
              </span>
              <span className={styles.time}>03:12</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Token grabber : un fichier piégé, le token lu, le compte pris. */
export function TokenScene(): ReactNode {
  const {step, ref} = useSteps([1500, 1100, 1100, 3600]);
  const stages = [
    {icon: 'iconWarning', text: translate({id: 'learn.visual.token.1', message: 'Vous ouvrez le fichier. Rien ne semble se passer.'})},
    {icon: 'iconKey', text: translate({id: 'learn.visual.token.2', message: 'Il copie votre token, enregistré sur votre ordinateur.'})},
    {icon: 'iconUser', text: translate({id: 'learn.visual.token.3', message: 'L’attaquant utilise votre compte, sans mot de passe.'})},
  ];
  return (
    <div ref={ref}>
      <Message name="Mika" avatar={defaultAvatar(2)} time="21:04">
        {translate({id: 'learn.visual.token.msg', message: 'salut ! j’ai fini mon jeu, tu peux le tester et me dire ce que t’en penses ? 🙏'})}
        <FileCard name="MonJeu.exe" size="68 MB" />
      </Message>
      <div className={styles.flow}>
        {stages.map(({icon, text}, i) => (
          <div key={icon} className={clsx(styles.card, styles.reveal, step <= i && styles.hidden)}>
            <div className={styles.cardTitle}>
              <img className={styles.icon} src={`/img/icons/${icon}.svg`} alt="" />
              {i + 1}
            </div>
            {text}
          </div>
        ))}
      </div>
    </div>
  );
}

export function FileCard({name, size}: {name: string; size: string}): ReactNode {
  return (
    <span className={styles.file}>
      <svg className={styles.fileIcon} viewBox="0 0 26 32" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path d="M2 3a2 2 0 0 1 2-2h13l8 8v20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zM17 1v8h8" strokeLinejoin="round" />
      </svg>
      <span>
        <span className={styles.link}>{name}</span>
        <br />
        <span className={clsx(styles.muted, styles.small)}>{size}</span>
      </span>
    </span>
  );
}

/** Self-bot : à côté d'un bot officiel, un compte que rien ne distingue d'un membre. */
export function SelfBotScene(): ReactNode {
  const {step, ref} = useSteps([1200, 420, 420, 3600]);
  const spam = translate({id: 'learn.visual.selfbot.spam', message: 'Rejoins ce serveur, Nitro offert !'});
  return (
    <div className={styles.cards2} ref={ref}>
      <div className={styles.card}>
        <div className={styles.cardTitle}>
          <img className={styles.avatar} src="/img/logo.png" alt="" />
          RaidProtect <AppBadge />
        </div>
        <div className={styles.rows}>
          <div className={styles.row}><Mark ok />{translate({id: 'learn.visual.selfbot.ok1', message: 'Badge « APP » à côté du nom'})}</div>
          <div className={styles.row}><Mark ok />{translate({id: 'learn.visual.selfbot.ok2', message: 'Ajouté par un admin du serveur'})}</div>
          <div className={styles.row}><Mark ok />{translate({id: 'learn.visual.selfbot.ok3', message: 'Permissions choisies par vous'})}</div>
        </div>
      </div>
      <div className={styles.card}>
        <div className={styles.cardTitle}>
          <img className={styles.avatar} src={defaultAvatar(4)} alt="" />
          mika_74
        </div>
        <div className={styles.rows}>
          {[
            translate({id: 'learn.visual.nuke.c2', message: 'général'}),
            translate({id: 'learn.visual.nuke.c3', message: 'entraide'}),
            translate({id: 'learn.visual.nuke.c4', message: 'médias'}),
          ].map((channel, i) => (
            <div key={channel} className={clsx(styles.row, styles.rowTop, styles.reveal, step <= i && styles.hidden)}>
              <span className={styles.muted}>#{channel}</span>
              <span className={styles.grow}>{spam}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Applications externes : la même commande, avec puis sans la permission. */
export function ExternalAppsScene(): ReactNode {
  const {step, ref} = useSteps([2600, 3600]);
  return (
    <div ref={ref}>
      <div className={styles.row}>
        <span className={clsx(styles.grow, styles.strong)}>
          {translate({id: 'learn.visual.apps.permission', message: 'Utiliser les applications externes'})}
          <br />
          <span className={clsx(styles.muted, styles.small)}>{translate({id: 'learn.visual.apps.role', message: 'Rôle @everyone'})}</span>
        </span>
        <Toggle on={step === 0} />
      </div>
      <hr className={styles.divider} />
      <Stack active={step}>
        <Message name="App" app avatar={defaultAvatar(1)} time="21:04" pinged>
          {translate({id: 'learn.visual.apps.spam', message: 'Rejoins ce serveur, Nitro offert !'})}
          <br />
          <span className={clsx(styles.small, styles.danger)}>{translate({id: 'learn.visual.apps.public', message: 'Tout le salon voit le message.'})}</span>
        </Message>
        <Message name="App" app avatar={defaultAvatar(1)} time="21:04">
          {translate({id: 'learn.visual.apps.spam', message: 'Rejoins ce serveur, Nitro offert !'})}
          <br />
          <span className={clsx(styles.small, styles.good)}>{translate({id: 'learn.visual.apps.private', message: 'Seul celui qui a lancé la commande voit le message.'})}</span>
        </Message>
      </Stack>
    </div>
  );
}

/** Webhook volé : le faux message, puis la suppression du webhook. */
export function WebhookScene(): ReactNode {
  const {step, ref} = useSteps([1800, 1900, 700, 3800]);
  const name = translate({id: 'learn.visual.webhook.name', message: 'Annonces'});
  return (
    <div ref={ref}>
      <Message name={name} app avatar={defaultAvatar(0)} time="18:00">
        {translate({id: 'learn.visual.webhook.normal', message: 'La nouvelle vidéo est en ligne !'})}
      </Message>
      <Message name={name} app avatar={defaultAvatar(0)} time="03:12" pinged hidden={step < 1}>
        <span className={styles.mention}>@everyone</span>{' '}
        {translate({id: 'learn.visual.webhook.scam', message: 'Nitro offert aux 100 premiers :'})}{' '}
        <span className={styles.link}>nitro-offert.example</span>
      </Message>
      <hr className={styles.divider} />
      <div className={styles.row}>
        <img className={styles.avatar} src={defaultAvatar(0)} alt="" />
        <span className={styles.grow}>
          <span className={styles.strong}>{name}</span>
          <br />
          <Stack active={step === 3 ? 1 : 0}>
            <span className={clsx(styles.muted, styles.small)}>{translate({id: 'learn.visual.webhook.active', message: 'Webhook du salon #annonces'})}</span>
            <span className={clsx(styles.good, styles.small)}>{translate({id: 'learn.visual.webhook.dead', message: 'Supprimé : son adresse ne marche plus, pour personne.'})}</span>
          </Stack>
        </span>
        <span className={clsx(styles.button, styles.buttonDanger, styles.reveal, step === 2 && styles.pressed, step === 3 && styles.hidden)}>
          {translate({id: 'learn.visual.webhook.delete', message: 'Supprimer'})}
        </span>
      </div>
    </div>
  );
}

/** HoneyPot « animé » : le même bot a écrit tous les messages. */
export function FakeActivityScene(): ReactNode {
  const {step, ref} = useSteps([900, 900, 900, 3600]);
  const lines = [
    translate({id: 'learn.visual.fake.1', message: 'salut tout le monde'}),
    translate({id: 'learn.visual.fake.2', message: 'quelqu’un pour jouer ce soir ?'}),
    translate({id: 'learn.visual.fake.3', message: 'haha trop vrai'}),
  ];
  return (
    <div ref={ref}>
      {lines.map((line, i) => (
        <Message key={line} name={translate({id: 'learn.visual.fake.bot', message: 'Bot ambiance'})} app avatar={defaultAvatar(3)} time={`21:0${i + 2}`} hidden={step < i}>
          {line}
        </Message>
      ))}
      <hr className={styles.divider} />
      <div className={clsx(styles.row, styles.reveal, step < 3 && styles.hidden)}>
        <Mark ok={false} />
        {translate({id: 'learn.visual.fake.result', message: '3 messages, 1 seul auteur, et c’est un bot.'})}
      </div>
    </div>
  );
}
