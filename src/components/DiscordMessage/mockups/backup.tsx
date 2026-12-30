import { useEffect, useState } from "react";
import { t } from "./v2/kit";
import { usePace } from "./pace";
import concept from "./concept.module.css";
import styles from "./backup.module.css";

/* Mockup animée de /backup : un compte piraté supprime des salons (à gauche),
 * la liste des salons se vide (à droite), puis un clic sur « Revenir en
 * arrière » les ramène. Boucle. Statique (salons revenus) si mouvement réduit.
 *
 * Étapes : 0 = calme, 1-3 = suppressions, 4 = aperçu, 5 = clic, 6 = salons revenus. */
const STEP_DURATIONS = [1500, 550, 550, 900, 2000, 350, 3800];

const Hash = () => (
  <svg className={styles.hash} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
    <path d="M10 4 8 20M16 4l-2 16M4.5 9h16M3.5 15h16" />
  </svg>
);

export default function BackupMockup() {
  const [step, setStep] = useState(0);
  const pace = usePace();

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setStep(6);
      return undefined;
    }
    const timer = setTimeout(() => setStep(step >= 6 ? 0 : step + 1), STEP_DURATIONS[step] / pace);
    return () => clearTimeout(timer);
  }, [step, pace]);

  const rules = t("backup.sample.rules", "règles");
  const wiped = [t("backup.sample.general", "général"), t("backup.sample.news", "annonces"), t("backup.sample.event", "tournoi")];
  const deleted = Math.min(step, 3);
  const restored = step >= 6;

  return (
    <div className={`${concept.animWrap} ${concept.animWrapWide}`} style={{ minHeight: 0 }}>
      <div className={`${concept.raidScene} ${styles.scene}`}>
        <div className={concept.raidFeed}>
          {wiped.slice(0, deleted).map((name) => (
            <div key={name} className={concept.joinMsg}>
              <img className={styles.logIcon} src="/img/icons/bot/iconLogChannelTextDeleted.png" alt="" />
              <span>
                {t("logs.kinds.channel.text.deleted", "Salon supprimé")} <strong>#{name}</strong>
              </span>
            </div>
          ))}
          {step >= 4 && (
            <div className={`${concept.raidAlert} ${styles.card} ${restored ? styles.done : ""}`}>
              <div className={concept.raidAlertTitle}>
                <img src={restored ? "/img/icons/iconSucceed.svg" : "/img/icons/bot/iconRollback.png"} alt="" />
                {restored ? t("backup.undo.run.doneTitle", "Retour en arrière terminé") : t("backup.undo.title", "Revenir en arrière")}
              </div>
              {!restored && <p className={styles.text}>{t("backup.undo.preview.count", "Pour remettre le serveur comme avant :")}</p>}
              <ul className={styles.list}>
                {wiped.map((name) => (
                  <li key={name}>
                    <img className={styles.logIcon} src="/img/icons/bot/iconLogChannelTextCreated.png" alt="" /> #{name}
                  </li>
                ))}
              </ul>
              {!restored && (
                <span className={`${styles.button} ${step === 5 ? styles.pressed : ""}`}>
                  {t("backup.buttons.undoConfirm", "Revenir en arrière")}
                </span>
              )}
            </div>
          )}
        </div>
        <div className={concept.memberList}>
          <div className={concept.memberHeader}>{t("backup.sample.category", "Communauté")}</div>
          <div className={styles.channel}><Hash />{rules}</div>
          {wiped.map((name, index) => (
            <div key={name} className={`${styles.channel} ${index < deleted && !restored ? styles.gone : ""} ${restored ? styles.back : ""}`} style={restored ? { transitionDelay: `${index * 140}ms` } : undefined}>
              <Hash />{name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
