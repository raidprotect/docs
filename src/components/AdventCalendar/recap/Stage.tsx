import React from 'react';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';
import LogsMockup from '@site/src/components/DiscordMessage/mockups/logs';
import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import BackupMockup from '@site/src/components/DiscordMessage/mockups/backup';
import {Pace} from '@site/src/components/DiscordMessage/mockups/pace';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import type {ChapterId} from './texts';
import styles from './styles.module.css';

function Languages() {
  const {i18n} = useDocusaurusContext();
  return (
    <ul className={styles.flags}>
      {i18n.locales.map((l, i) => (
        <li key={l} style={{animationDelay: `${i * 45}ms`}}>
          <img src={`/img/lang/${l}.svg`} alt="" width={48} height={32} />
          <span lang={l}>{i18n.localeConfigs[l].label}</span>
        </li>
      ))}
    </ul>
  );
}

/* Les démos trop longues pour leur chapitre vont un peu plus vite que dans la doc. */
export const STAGE_PACE: Partial<Record<ChapterId, number>> = {captcha: 1.25, scams: 1.1, backup: 1.4};

/* Les écrans de la doc, tels quels : ils restent cliquables. */
export default function Stage({id, speed}: {id: ChapterId; speed: number}) {
  return (
    <Pace.Provider value={speed * (STAGE_PACE[id] ?? 1)}>
      <Screen id={id} />
    </Pace.Provider>
  );
}

function Screen({id}: {id: ChapterId}) {
  switch (id) {
    case 'captcha': return <CaptchaMockup />;
    case 'welcome': return <Settings start="welcome" />;
    case 'invites': return <Settings start="invites" />;
    case 'sanctions': return <Settings start="policies" />;
    case 'logs': return <LogsMockup count={2} />;
    case 'languages': return <Languages />;
    case 'automod': return <Settings start="contentRules" />;
    case 'scams': return <AntiScamMockup />;
    case 'backup': return <BackupMockup />;
  }
}
