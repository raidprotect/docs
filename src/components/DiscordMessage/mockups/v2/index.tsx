import { useState } from "react";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import SettingsFlow, { ModalMockup } from "./flow";
import { useSettingsState, type Part } from "./state";
import { homePart } from "./home";
import { generalPart } from "./general";
import { arrivalsPart } from "./arrivals";
import { protectionPart } from "./protection";
import { moderationPart } from "./moderation";
import { utilitiesPart } from "./utilities";
import { useBackupPart } from "./backup";
import { useAuthPart } from "./auth";
import { extrasPart } from "./extras";
import { useSetupPart } from "./setup";
import { useAltPart, useInvitesPart, useSanctionsPart } from "./commands";

/* /settings 3.5.0 : tous les écrans dans un seul parcours. Chaque mockup de
 * la doc ouvre ce parcours sur l'écran qui l'intéresse. */

function useRegistry(): Part {
  const ctx = useSettingsState();
  const [level, setLevel] = useState(5);
  const auth = useAuthPart();
  const backup = useBackupPart();
  const { i18n } = useDocusaurusContext();
  const setup = useSetupPart(i18n.currentLocale, i18n.localeConfigs[i18n.currentLocale].label);
  const alt = useAltPart();
  const invites = useInvitesPart(i18n.currentLocale);
  const sanctions = useSanctionsPart(i18n.currentLocale);
  const parts: Part[] = [
    homePart(ctx),
    generalPart(),
    arrivalsPart(ctx),
    protectionPart(ctx, { level, setLevel }),
    moderationPart(ctx),
    utilitiesPart(ctx),
    backup,
    auth,
    extrasPart(),
    setup,
    alt,
    invites,
    sanctions,
  ];
  return {
    screens: Object.assign({}, ...parts.map((p) => p.screens)),
    modals: Object.assign({}, ...parts.map((p) => p.modals ?? {})),
    actions: Object.assign({}, ...parts.map((p) => p.actions ?? {})),
  };
}

export function Settings({ start = "home:general" }: { start?: string }) {
  const { screens, modals, actions } = useRegistry();
  // Les écrans de /backup et ceux de l'escalade s'ouvrent les uns les autres : chaque mockup donne accès à tous.
  const group = ["backup", "policies", "setup:", "alt:"].find((name) => start.startsWith(name));
  const open = group ? Object.keys(screens).filter((id) => id.startsWith(group)) : undefined;
  return <SettingsFlow start={start} screens={screens} modals={modals} actions={actions} open={open} />;
}

export function SettingsModal({ name }: { name: string }) {
  const { modals } = useRegistry();
  return modals?.[name] ? <ModalMockup modal={modals[name]} /> : null;
}

export default Settings;
