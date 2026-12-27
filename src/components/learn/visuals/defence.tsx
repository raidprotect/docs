import React, {useEffect, useState, type ReactNode} from 'react';
import clsx from 'clsx';
import {translate} from '@docusaurus/Translate';
import Rich from '@site/src/components/AdventCalendar/Rich';
import {Mark, Message, Stack, Toggle, defaultAvatar} from './parts';
import {FileCard} from './attacks';
import useSteps from './useSteps';
import styles from './styles.module.css';

/** Les trois façons de vérifier un membre, et qui voit son adresse IP. */
export function CaptchaWays(): ReactNode {
  const ways = [
    {
      icon: 'iconChannelText',
      name: translate({id: 'learn.visual.captcha.w1', message: 'Dans un message'}),
      text: translate({id: 'learn.visual.captcha.w1.text', message: 'Le membre recopie un code ou clique sur un bouton.'}),
      ip: false,
    },
    {
      icon: 'iconSearch',
      name: translate({id: 'learn.visual.captcha.w2', message: 'Sur un site externe'}),
      text: translate({id: 'learn.visual.captcha.w2.text', message: 'Un bouton ouvre une page dans son navigateur.'}),
      ip: true,
    },
    {
      icon: 'iconActivity',
      name: translate({id: 'learn.visual.captcha.w3', message: 'Dans une Activity'}),
      text: translate({id: 'learn.visual.captcha.w3.text', message: 'L’épreuve s’ouvre dans Discord, comme un jeu.'}),
      ip: false,
    },
  ];
  return (
    <div className={styles.cards3}>
      {ways.map(({icon, name, text, ip}) => (
        <div key={icon} className={styles.card}>
          <div className={styles.cardTitle}>
            <img className={styles.icon} src={`/img/icons/${icon}.svg`} alt="" />
            {name}
          </div>
          <p>{text}</p>
          <hr className={styles.divider} />
          <div className={styles.row}>
            <Mark ok={!ip} />
            {ip
              ? translate({id: 'learn.visual.captcha.ipSeen', message: 'Le site voit son adresse IP'})
              : translate({id: 'learn.visual.captcha.ipHidden', message: 'Son adresse IP reste cachée'})}
          </div>
        </div>
      ))}
    </div>
  );
}

type SanctionKey = 'WARN' | 'TIMEOUT' | 'MUTE' | 'JAIL' | 'KICK' | 'SOFTBAN' | 'BAN';

/** Ce qu'un membre peut encore faire après chaque sanction. */
export function SanctionsScene(): ReactNode {
  const {step, ref, pick} = useSteps(Array(7).fill(2600));
  const stays = translate({id: 'learn.visual.sanctions.stays', message: 'Reste sur le serveur'});
  const reads = translate({id: 'learn.visual.sanctions.reads', message: 'Lit les salons'});
  const writes = translate({id: 'learn.visual.sanctions.writes', message: 'Écrit dans les salons'});
  const keeps = translate({id: 'learn.visual.sanctions.keeps', message: 'Garde ses messages récents'});
  const returns = translate({id: 'learn.visual.sanctions.returns', message: 'Peut revenir avec une invitation'});
  const inside = (r: boolean, w: boolean): Array<[string, boolean]> => [[stays, true], [reads, r], [writes, w], [keeps, true]];
  const outside = (k: boolean, back: boolean): Array<[string, boolean]> => [[stays, false], [reads, false], [keeps, k], [returns, back]];
  const sanctions: Array<{key: SanctionKey; name: string; note: string; rights: Array<[string, boolean]>}> = [
    {key: 'WARN', name: translate({id: 'learn.visual.sanctions.warn', message: 'Avertissement'}), note: translate({id: 'learn.visual.sanctions.warn.note', message: 'Rien ne change pour lui, mais la trace reste dans son historique.'}), rights: inside(true, true)},
    {key: 'TIMEOUT', name: translate({id: 'learn.visual.sanctions.timeout', message: 'Timeout'}), note: translate({id: 'learn.visual.sanctions.timeout.note', message: '28 jours au plus. Il ne peut plus réagir ni parler en vocal non plus.'}), rights: inside(true, false)},
    {key: 'MUTE', name: translate({id: 'learn.visual.sanctions.mute', message: 'Mute'}), note: translate({id: 'learn.visual.sanctions.mute.note', message: 'Un rôle lui retire le droit d’écrire, aussi longtemps que vous le voulez.'}), rights: inside(true, false)},
    {key: 'JAIL', name: translate({id: 'learn.visual.sanctions.jail', message: 'Jail'}), note: translate({id: 'learn.visual.sanctions.jail.note', message: 'Il ne voit plus qu’un salon d’informations. Utile pour un compte piraté : on lui rend ses accès ensuite.'}), rights: inside(false, false)},
    {key: 'KICK', name: translate({id: 'learn.visual.sanctions.kick', message: 'Expulsion'}), note: translate({id: 'learn.visual.sanctions.kick.note', message: 'Il sort, mais ses messages restent.'}), rights: outside(true, true)},
    {key: 'SOFTBAN', name: translate({id: 'learn.visual.sanctions.softban', message: 'Softban'}), note: translate({id: 'learn.visual.sanctions.softban.note', message: 'Il sort et ses messages récents disparaissent. À préférer si un compte piraté a déjà spammé partout.'}), rights: outside(false, true)},
    {key: 'BAN', name: translate({id: 'learn.visual.sanctions.ban', message: 'Bannissement'}), note: translate({id: 'learn.visual.sanctions.ban.note', message: 'Il ne revient pas tant que le ban tient. Ici, ses messages récents ont aussi été supprimés.'}), rights: outside(false, false)},
  ];
  return (
    <div ref={ref}>
      <div className={styles.choices}>
        {sanctions.map(({key, name}, i) => (
          <button key={key} type="button" className={clsx(styles.choice, i === step && styles.choiceActive)} aria-pressed={i === step} onClick={() => pick(i)}>
            <img src={key === 'MUTE' ? '/img/icons/bot/iconSanctionsMUTE.png' : `/img/icons/Sanctions${key}.svg`} alt="" />
            {name}
          </button>
        ))}
      </div>
      <Stack active={step}>
        {sanctions.map(({key, note, rights}) => (
          <div key={key} className={styles.card}>
            <div className={styles.cards2}>
              {rights.map(([label, ok]) => (
                <div key={label} className={styles.row}><Mark ok={ok} />{label}</div>
              ))}
            </div>
            <hr className={styles.divider} />
            <p>{note}</p>
          </div>
        ))}
      </Stack>
    </div>
  );
}

/** Moindre privilège : le rôle Modérateur, avec puis sans Administrateur. */
export function RoleScene(): ReactNode {
  const {step, ref} = useSteps([2600, 700, 500, 500, 3600]);
  const rows: Array<[string, boolean]> = [
    [translate({id: 'learn.visual.role.admin', message: 'Administrateur'}), step === 0],
    [translate({id: 'learn.visual.role.timeout', message: 'Exclure temporairement des membres'}), step >= 2],
    [translate({id: 'learn.visual.role.messages', message: 'Gérer les messages'}), step >= 3],
    [translate({id: 'learn.visual.role.kick', message: 'Expulser des membres'}), step >= 4],
  ];
  return (
    <div ref={ref}>
      <div className={styles.cardTitle}>
        <img className={styles.icon} src="/img/icons/iconRole.svg" alt="" />
        {translate({id: 'learn.visual.role.title', message: 'Rôle Modérateur'})}
      </div>
      <div className={styles.rows}>
        {rows.map(([label, on]) => (
          <div key={label} className={styles.row}><span className={styles.grow}>{label}</span><Toggle on={on} /></div>
        ))}
      </div>
      <hr className={styles.divider} />
      <Stack active={step === 0 ? 0 : 1}>
        <div className={styles.row}><Mark ok={false} />{translate({id: 'learn.visual.role.before', message: 'Compte piraté : il peut supprimer tous les salons et tous les rôles.'})}</div>
        <div className={styles.row}><Mark ok />{translate({id: 'learn.visual.role.after', message: 'Compte piraté : les salons et les rôles sont hors de sa portée.'})}</div>
      </Stack>
    </div>
  );
}

/** Permissions : ce que chacune permet à un compte piraté. */
export function PermissionsScene(): ReactNode {
  const {step, ref, pick} = useSteps(Array(6).fill(3000));
  const permissions = [
    [translate({id: 'learn.visual.perm.admin', message: 'Administrateur'}), translate({id: 'learn.visual.perm.admin.text', message: 'Tout faire, partout, même dans les salons qui lui sont fermés. Aucun réglage de salon ne l’arrête.'})],
    [translate({id: 'learn.visual.perm.roles', message: 'Gérer les rôles'}), translate({id: 'learn.visual.perm.roles.text', message: 'Donner à un complice les rôles placés sous le sien, ou les retirer à votre équipe.'})],
    [translate({id: 'learn.visual.perm.channels', message: 'Gérer les salons'}), translate({id: 'learn.visual.perm.channels.text', message: 'Supprimer les salons et leurs messages, puis en créer d’autres pour spammer.'})],
    [translate({id: 'learn.visual.perm.webhooks', message: 'Gérer les webhooks'}), translate({id: 'learn.visual.perm.webhooks.text', message: 'Créer un webhook et poster depuis l’extérieur, même après la perte de son rôle.'})],
    [translate({id: 'learn.visual.perm.ban', message: 'Bannir des membres'}), translate({id: 'learn.visual.perm.ban.text', message: 'Bannir tous les membres placés sous son rôle, avec leurs messages récents.'})],
    [translate({id: 'learn.visual.perm.everyone', message: 'Mentionner @everyone'}), translate({id: 'learn.visual.perm.everyone.text', message: 'Envoyer un lien d’arnaque avec une notification à tout le serveur.'})],
  ];
  return (
    <div className={styles.split} ref={ref}>
      <div className={styles.choicesColumn}>
        {permissions.map(([name], i) => (
          <button key={name} type="button" className={clsx(styles.choice, i === step && styles.choiceActive)} aria-pressed={i === step} onClick={() => pick(i)}>
            {name}
          </button>
        ))}
      </div>
      <div className={styles.card}>
        <div className={styles.cardTitle}>
          <img className={styles.icon} src="/img/icons/iconWarning.svg" alt="" />
          {translate({id: 'learn.visual.perm.title', message: 'Un compte piraté peut :'})}
        </div>
        <Stack active={step}>
          {permissions.map(([name, text]) => (
            <p key={name}><span className={styles.strong}>{name}</span><br />{text}</p>
          ))}
        </Stack>
      </div>
    </div>
  );
}

/** Compte piraté : la page Appareils, avec la session de l'attaquant. */
export function DevicesScene(): ReactNode {
  const {step, ref} = useSteps([2600, 700, 3800]);
  return (
    <div ref={ref}>
      <div className={styles.cardTitle}>
        <img className={styles.icon} src="/img/icons/iconSettings.svg" alt="" />
        {translate({id: 'learn.visual.devices.title', message: 'Appareils'})}
      </div>
      <div className={styles.rows}>
        <div className={clsx(styles.card, styles.row)}>
          <Mark ok />
          <span className={styles.grow}>
            <span className={styles.strong}>Windows · Discord</span><br />
            <span className={styles.muted}>{translate({id: 'learn.visual.devices.current', message: 'Lyon, France · cet appareil'})}</span>
          </span>
        </div>
        <div className={clsx(styles.card, styles.row, styles.reveal, step === 2 && styles.removed)}>
          <Mark ok={false} />
          <span className={styles.grow}>
            <span className={styles.strong}>Linux · Chrome</span><br />
            <span className={styles.danger}>{translate({id: 'learn.visual.devices.unknown', message: 'Ville inconnue · il y a 4 minutes'})}</span>
          </span>
        </div>
      </div>
      <hr className={styles.divider} />
      <Stack active={step === 2 ? 1 : 0}>
        <span className={clsx(styles.button, styles.buttonDanger, step === 1 && styles.pressed)}>
          {translate({id: 'learn.visual.devices.logout', message: 'Déconnecter tous les appareils'})}
        </span>
        <div className={styles.row}><Mark ok />{translate({id: 'learn.visual.devices.done', message: 'L’inconnu est déconnecté. Changez votre mot de passe maintenant.'})}</div>
      </Stack>
    </div>
  );
}

const QR = 'M0 0h7v7H0zM1 1v5h5V1zM2 2h3v3H2zM14 0h7v7h-7zM15 1v5h5V1zM16 2h3v3h-3zM0 14h7v7H0zM1 15v5h5v-5zM2 16h3v3H2zM9 0h2v2H9zM12 1h1v3h-1zM9 4h1v3H9zM11 6h2v2h-2zM0 9h3v1H0zM4 8h2v2H4zM7 9h3v2H7zM12 9h2v1h-2zM16 8h1v3h-1zM18 9h3v2h-3zM2 11h2v2H2zM9 12h2v3H9zM12 12h3v1h-3zM17 12h2v2h-2zM20 13h1v3h-1zM13 15h2v2h-2zM16 16h2v1h-2zM9 17h3v1H9zM11 19h2v2h-2zM15 18h1v3h-1zM18 18h3v1h-3zM18 20h2v1h-2z';

function Clues({items}: {items: string[]}): ReactNode {
  return (
    <div className={styles.clues}>
      <div className={styles.rows}>
        {items.map((item) => (
          <div key={item} className={clsx(styles.row, styles.rowTop)}>
            <img className={styles.mark} src="/img/icons/iconWarning.svg" alt="" loading="lazy" />
            <span className={styles.grow}>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Quatre arnaques courantes, avec les indices qui les trahissent. */
export function ScamExample({kind}: {kind: 'nitro' | 'casino' | 'game' | 'support'}): ReactNode {
  if (kind === 'nitro') {
    return (
      <>
        <Message name="Léo" avatar={defaultAvatar(3)} time="21:04">
          {translate({id: 'learn.visual.scam.nitro', message: 'Cadeau ! 1 an de Nitro offert, valable encore 10 minutes 🎁'})}<br />
          <span className={styles.link}>dlscord-nitro.example/cadeau</span>
        </Message>
        <Clues items={[
          translate({id: 'learn.visual.scam.nitro.c1', message: 'L’adresse imite Discord, avec un « l » à la place du « i ».'}),
          translate({id: 'learn.visual.scam.nitro.c2', message: 'Le compte à rebours vous pousse à cliquer sans réfléchir.'}),
        ]} />
      </>
    );
  }
  if (kind === 'casino') {
    return (
      <>
        <Message name="Chaussette" avatar="/img/avatar/chaussette.webp" time="21:04">
          bro
          <span className={styles.images}>
            {[1, 2, 3, 4].map((n) => <img key={n} src={`/img/mockup/scam${n}.png`} alt="" loading="lazy" />)}
          </span>
        </Message>
        <Clues items={[
          translate({id: 'learn.visual.scam.casino.c1', message: 'Un ami qui n’écrit jamais comme ça : son compte est sans doute piraté.'}),
          translate({id: 'learn.visual.scam.casino.c2', message: 'Tout est dans les images, pour échapper aux filtres de texte.'}),
          translate({id: 'learn.visual.scam.casino.c3', message: 'Une célébrité « offre » de l’argent sur un site de casino ou de crypto.'}),
        ]} />
      </>
    );
  }
  if (kind === 'game') {
    return (
      <>
        <Message name="Mika" avatar={defaultAvatar(2)} time="21:04">
          {translate({id: 'learn.visual.scam.game', message: 'hey, tu peux tester mon jeu ? j’ai besoin d’avis avant de le sortir'})}
          <FileCard name="MonJeu.exe" size="68 MB" />
        </Message>
        <Clues items={[
          translate({id: 'learn.visual.scam.game.c1', message: 'Un programme à lancer, envoyé en message privé.'}),
          translate({id: 'learn.visual.scam.game.c2', message: 'Pas de page Steam ou itch.io, juste un fichier ou un site inconnu.'}),
        ]} />
      </>
    );
  }
  return (
    <>
      <Message name="Discord Support" avatar={defaultAvatar(0)} time="21:04">
        {translate({id: 'learn.visual.scam.support', message: 'Votre compte a été signalé et sera supprimé dans 24 h. Scannez ce code pour prouver votre identité.'})}
        <svg className={styles.qr} viewBox="0 0 21 21" fill="currentColor" fillRule="evenodd" aria-hidden="true" style={{display: 'block'}}><path d={QR} /></svg>
      </Message>
      <Clues items={[
        translate({id: 'learn.visual.scam.support.c1', message: 'L’équipe de Discord ne vous demande jamais votre mot de passe, ni par e-mail ni en message privé.'}),
        translate({id: 'learn.visual.scam.support.c2', message: 'Ce QR code connecte l’arnaqueur à votre compte.'}),
        translate({id: 'learn.visual.scam.support.c3', message: 'N’importe qui peut s’appeler « Discord Support ».'}),
      ]} />
    </>
  );
}

const STORAGE_KEY = 'rp-learn-checklist';

/** Checklist à cocher, gardée sur l'appareil du visiteur. */
export function Checklist({items}: {items: Array<{id: string; title: string; text: string}>}): ReactNode {
  const [done, setDone] = useState<string[]>([]);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
      if (Array.isArray(saved)) setDone(saved.filter((id) => items.some((item) => item.id === id)));
    } catch {}
  }, []);
  const toggle = (id: string) => {
    const next = done.includes(id) ? done.filter((d) => d !== id) : [...done, id];
    setDone(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  };
  return (
    <>
      <div className={styles.cardTitle} aria-live="polite">
        {translate({id: 'learn.visual.checklist.count', message: '{done} points sur {total}'}, {done: done.length, total: items.length})}
      </div>
      <div className={styles.progress}><span style={{width: `${(done.length / items.length) * 100}%`}} /></div>
      {items.map(({id, title, text}) => (
        <div key={id} className={styles.check}>
          <input type="checkbox" id={`check-${id}`} checked={done.includes(id)} onChange={() => toggle(id)} />
          <div className={styles.grow}>
            <label htmlFor={`check-${id}`} className={styles.strong} style={{cursor: 'pointer'}}>{title}</label>
            <br />
            <Rich text={text} />
          </div>
        </div>
      ))}
    </>
  );
}

/** Signaler un message à Discord, depuis le menu du message. */
export function ReportScene(): ReactNode {
  const {step, ref} = useSteps([1600, 900, 3600]);
  return (
    <div className={styles.menuScene} ref={ref}>
      <div>
        <Message name="mika_74" avatar={defaultAvatar(4)} time="21:04" pinged={step > 0}>
          {translate({id: 'learn.visual.report.msg', message: 'je sais où tu habites, je vais publier ton adresse'})}
        </Message>
        <div className={clsx(styles.card, styles.reveal, step < 2 && styles.hidden)} style={{marginTop: 12}}>
          <div className={styles.cardTitle}>{translate({id: 'learn.visual.report.title', message: 'Signaler le message'})}</div>
          <p>{translate({id: 'learn.visual.report.text', message: 'Choisissez l’infraction, précisez-la, puis envoyez.'})}</p>
        </div>
      </div>
      <div className={styles.menu}>
        <div className={styles.menuItem}>{translate({id: 'learn.visual.report.reply', message: 'Répondre'})}</div>
        <div className={styles.menuItem}>{translate({id: 'learn.visual.report.copy', message: 'Copier le lien du message'})}</div>
        <div className={clsx(styles.menuItem, styles.menuReport, step > 0 && styles.menuActive)}>{translate({id: 'learn.visual.report.title', message: 'Signaler le message'})}</div>
      </div>
    </div>
  );
}
