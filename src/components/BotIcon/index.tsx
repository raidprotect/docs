import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import TierBadge from '@site/src/components/TierBadge';
import styles from './styles.module.css';

// Icônes dont on n'a que le PNG du bot (static/img/icons/bot).
const PNG = new Set(['Backup', 'Changelog', 'ChevronRight', 'Emoji', 'Gambling', 'Gore', 'LogChannelCategoryCreated', 'LogChannelCategoryDeleted', 'LogChannelTextCreated', 'LogChannelTextDeleted', 'LogChannelTextEdited', 'LogEmojiCreated', 'LogEmojiDeleted', 'LogEmojiEdited', 'LogInviteCreated', 'LogMemberRoleAdded', 'LogRoleEdited', 'LogUserInfo', 'LogWebhookEdited', 'NSFW', 'Piracy', 'PlusWhite', 'Refresh', 'Rollback', 'RollbackWhite', 'Rules', 'ServerOwner', 'SanctionsMUTE', 'SanctionsQUARANTINE', 'Sticker', 'TrendingUp', 'Unchecking']);

/* `mono` : une seule couleur, celle de l'accent, pour les listes d'icônes côte à côte. */
function MonoIcon({src}: {src: string}) {
  return <span className={`${styles.botIcon} ${styles.mono}`} style={{'--icon': `url("${src}")`} as React.CSSProperties} aria-hidden="true" />;
}

/* Icône du bot (static/img/icons/icon<Name>.svg), à la place d'un emoji dans un titre ou un texte. */
export default function BotIcon({name, mono}: {name: string; mono?: boolean}) {
  const src = useBaseUrl(PNG.has(name) ? `/img/icons/bot/icon${name}.png` : `/img/icons/icon${name}.svg`);
  if (mono) return <MonoIcon src={src} />;
  // Le Premium a son badge, le même que sur la page Premium.
  if (name === 'Premium') return <TierBadge tier="founder" className={styles.botIcon} />;
  return <img src={src} alt="" className={styles.botIcon} width={128} height={128} draggable={false} />;
}
