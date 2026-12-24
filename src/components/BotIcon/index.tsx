import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import TierBadge from '@site/src/components/TierBadge';
import styles from './styles.module.css';

// Icônes dont on n'a que le PNG du bot (static/img/icons/bot).
const PNG = new Set(['Backup', 'Changelog', 'ChevronRight', 'Emoji', 'Gambling', 'Gore', 'LogChannelCategoryCreated', 'LogChannelCategoryDeleted', 'LogChannelTextCreated', 'LogChannelTextDeleted', 'LogChannelTextEdited', 'LogEmojiCreated', 'LogEmojiDeleted', 'LogEmojiEdited', 'LogInviteCreated', 'LogMemberRoleAdded', 'LogRoleEdited', 'LogUserInfo', 'LogWebhookEdited', 'NSFW', 'Piracy', 'PlusWhite', 'Refresh', 'Rollback', 'RollbackWhite', 'Rules', 'ServerOwner', 'SanctionsMUTE', 'SanctionsQUARANTINE', 'Sticker', 'TrendingUp', 'Unchecking']);

/* Icône du bot (static/img/icons/icon<Name>.svg), à la place d'un emoji dans un titre ou un texte. */
export default function BotIcon({name}: {name: string}) {
  const src = useBaseUrl(PNG.has(name) ? `/img/icons/bot/icon${name}.png` : `/img/icons/icon${name}.svg`);
  // Le Premium a son badge, le même que sur la page Premium.
  if (name === 'Premium') return <TierBadge tier="founder" className={styles.botIcon} />;
  return <img src={src} alt="" className={styles.botIcon} width={128} height={128} draggable={false} />;
}
