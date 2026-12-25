import { useState } from "react";
import type { Component } from "../../types";
import { b, t, i, btn, text, sep, row, container, select, channelSelect, heading, screen, gauge, type IconName } from "./kit";
import type { Part } from "./state";

/* Assistant /setup, répliqué depuis src/services/SetupWizard.ts (bot 3.18.0) :
 * quatre sections ou la vue condensée, récapitulatif, bilan. Serveur d'exemple
 * public et communautaire de 1250 membres, sans premium. */

const w = (key: string, message: string, values?: Record<string, string | number>) => b(`setup:messages.wizard.${key}`, message, values);
const MEMBERS = 1250;

const NAMES: Record<string, () => string> = {
  prefix: () => b("settings:messages.prefix.name", "Commandes par messages"),
  antiraid: () => b("settings:messages.antiraid.name", "Auto RaidMode"),
  captcha: () => b("settings:messages.captcha.name", "Captcha"),
  minage: () => b("settings:messages.minage.name", "Âge minimum du compte"),
  welcome: () => b("settings:messages.onboarding.message.name", "Message de bienvenue"),
  antispam: () => b("settings:messages.antispam.name", "Anti-spam"),
  automod: () => b("settings:messages.automod.servers.name", "Autres serveurs"),
  honeypot: () => b("settings:messages.honeypot.name", "HoneyPot"),
  dmlock: () => b("settings:messages.dmlock.name", "Fermeture des MP"),
  report: () => b("settings:messages.report.name", "Signalements"),
  tags: () => b("settings:messages.tagrole.name", "Rôle de Tag"),
};

const EXPLAIN: Record<string, () => string> = {
  prefix: () => w("explain.prefix", "utiliser les commandes par message (`?ban`, `?warn`…) en plus des commandes slash."),
  antiraid: () => w("explain.antiraid", "passe le serveur en mode raid quand trop de comptes arrivent d'un coup."),
  captcha: () => w("explain.captcha", "les arrivants prouvent qu'ils sont humains avant de voir le serveur."),
  minage: () => w("explain.minage", "tient à l'écart les comptes Discord trop récents, souvent créés pour un raid."),
  welcome: () => w("explain.welcome", "un message accueille chaque arrivant dans le salon de votre choix."),
  antispam: () => w("explain.antispam", "sanctionne le spam de messages, de mentions, de liens et d'images."),
  automod: () => w("explain.automod", "supprime les invitations et les références vers d'autres serveurs."),
  honeypot: () => w("explain.honeypot", "un salon piège : seuls les comptes automatisés y écrivent, et sont sanctionnés."),
  dmlock: () => w("explain.dmlock", "ferme les messages privés entre membres, le canal préféré des arnaques."),
  report: () => w("explain.report", "les membres signalent un message ou un membre à votre équipe."),
  tags: () => w("explain.tags", "un rôle donné aux membres qui portent le tag du serveur."),
};

const always = () => w("reasons.always", "Conseillé pour tous les serveurs");
const isPublic = () => w("reasons.public", "Conseillé : serveur public, on y entre sans invitation");
const optional = () => w("reasons.optional", "Facultatif");
const REASON: Record<string, () => string> = {
  prefix: always,
  antiraid: always,
  captcha: isPublic,
  minage: isPublic,
  welcome: optional,
  antispam: always,
  automod: isPublic,
  honeypot: () => w("reasons.size", "Conseillé : serveur de {count} membres", { count: MEMBERS }),
  dmlock: () => w("reasons.community", "Conseillé : serveur communautaire de 1 000 membres et plus"),
  report: always,
  tags: optional,
};

const ICON: Record<string, IconName> = {
  prefix: "iconPrefix",
  antiraid: "iconAntiraid",
  captcha: "iconCaptcha",
  minage: "iconCalendar",
  welcome: "iconChannelText",
  antispam: "iconAntispam",
  automod: "iconFilter",
  honeypot: "iconHoneypot",
  dmlock: "iconDmlock",
  report: "iconReport",
  tags: "iconTag",
};

const SECTIONS: Array<{ icon: IconName; modules: string[]; name: () => string; desc: () => string }> = [
  {
    icon: "iconLanguage",
    modules: ["prefix"],
    name: () => w("sections.general.name", "Général"),
    desc: () => w("sections.general.description", "Commençons par la langue du serveur et les commandes. Rien n'est installé avant le récapitulatif : vous pouvez revenir en arrière à tout moment."),
  },
  {
    icon: "iconAntiraid",
    modules: ["antiraid", "captcha", "minage", "welcome"],
    name: () => w("sections.arrivals.name", "Arrivées"),
    desc: () => w("sections.arrivals.description", "Le premier rempart : qui entre, à quel rythme, et ce que voient les arrivants avant d'avoir accès au serveur."),
  },
  {
    icon: "iconAntispam",
    modules: ["antispam", "automod", "honeypot", "dmlock"],
    name: () => w("sections.protection.name", "Protection"),
    desc: () => w("sections.protection.description", "Ce qui surveille le serveur au quotidien : spam, publicités pour d'autres serveurs, comptes piratés, messages privés."),
  },
  {
    icon: "iconReport",
    modules: ["report", "tags"],
    name: () => w("sections.moderation.name", "Modération"),
    desc: () => w("sections.moderation.description", "Les outils de votre équipe : signalements des membres, journal de ce que fait RaidProtect, rôles automatiques."),
  },
];
const ALL = SECTIONS.flatMap((s) => s.modules);

/* Le serveur d'exemple parle la langue de la page. */
export function useSetupPart(locale: string, language: string): Part {
  const [picked, setPicked] = useState(ALL.filter((m) => m !== "welcome" && m !== "tags"));

  const has = (module: string) => picked.includes(module);
  const channel = () => t("backup.sample.general", "général");
  const profile = () =>
    `-# ${[w("profile.members", "{count} membres", { count: MEMBERS }), w("profile.public", "Serveur public"), w("profile.community", "Communautaire")].join(" · ")}`;
  const line = (icon: IconName, name: string, value: string) => `${i(icon)} ${w("explainLine", "**{name}** : {text}", { name, text: value })}`;

  const modulesSelect = (modules: string[]) =>
    select(
      w("modules.placeholder", "Choisir les protections"),
      modules.map((m) => ({ label: NAMES[m](), description: REASON[m](), emoji: ICON[m], value: m, default: has(m) })),
      false,
      Math.max(modules.length, 2),
      `setup:pick:${modules.join("+")}`
    );
  const picker = (modules: string[]): Component[] =>
    modules.includes("welcome") && has("welcome")
      ? [heading("iconChannelText", w("welcome.field", "Salon du message de bienvenue")), channelSelect(w("welcome.placeholder", "Choisir le salon"), [`#${channel()}`])]
      : [];

  const section = (index: number) => (): Component[] => {
    const { icon, modules, name, desc } = SECTIONS[index];
    const last = index === SECTIONS.length - 1;
    const infos = [
      ...(index === 2
        ? [
            line("iconDISCON", "DISCON", w("explain.discon", "toujours actif, sans rien installer. Le niveau de danger se change avec {command}, qui pose aussi le panneau pour l'équipe.", { command: "</discon>" })),
            line("iconSlowmode", b("settings:messages.slowmode.name", "Slowmode préventif"), w("explain.slowmodePremium", "réservé au premium.")),
          ]
        : []),
      ...(last ? [line("iconLogs", w("apply.steps.logs", "Salon de logs"), w("explain.logs", "créé à l'installation : RaidProtect y rend compte de tout ce qu'il fait."))] : []),
    ];
    return screen({
      command: true,
      docs: "setup",
      icon,
      title: `${name()} · ${w("step", "étape {current}/{total}", { current: index + 1, total: SECTIONS.length })}`,
      desc: [...(index === 0 ? [profile()] : []), desc()].join("\n"),
      body: [
        ...(index === 0
          ? [
              heading("iconLanguage", b("settings:messages.lang.field", "Langue sélectionnée"), w("lang.hint", "Les messages publics de RaidProtect (bienvenue, captcha, logs) suivent cette langue. Elle s'applique tout de suite.")),
              select("", [{ label: `${b("settings:messages.lang.followServer", "Suivre la langue du serveur")} (${language})`, emoji: "iconLanguage", default: true }]),
              sep(),
            ]
          : []),
        text([...modules.map((m) => line(ICON[m], NAMES[m](), EXPLAIN[m]())), ...infos].join("\n")),
        heading(icon, w("modules.field", "À installer")),
        modulesSelect(modules),
        ...picker(modules),
      ],
      rows: [
        row(
          btn({ emoji: "iconPreviousWhite", id: index ? `setup:${index - 1}` : undefined, disabled: !index }),
          last
            ? btn({ label: w("continue", "Continuer"), emoji: "iconNextWhite", style: 1, id: "setup:recap", disabled: !picked.length })
            : btn({ label: w("nextStep", "Suivant"), emoji: "iconNextWhite", style: 1, id: `setup:${index + 1}` }),
          btn({ label: w("views.condensed", "Vue condensée"), emoji: "iconViewWhite", id: "setup:all" })
        ),
      ],
    });
  };

  const condensed = (): Component[] =>
    screen({
      command: true,
      docs: "setup",
      icon: "iconSetup",
      title: w("title", "Installation"),
      desc: `${profile()}\n${w("description", "RaidProtect a préparé les protections adaptées à ce serveur. Cochez ou décochez, puis continuez : rien n'est créé avant votre confirmation.")}`,
      body: [heading("iconSetup", w("modules.field", "À installer")), modulesSelect(ALL), ...picker(ALL)],
      rows: [
        row(
          btn({ emoji: "iconPreviousWhite", disabled: true }),
          btn({ label: w("continue", "Continuer"), emoji: "iconNextWhite", style: 1, id: "setup:recap", disabled: !picked.length }),
          btn({ label: w("views.guided", "Vue guidée"), emoji: "iconBookOpenWhite", id: "setup:0" })
        ),
      ],
    });

  const recap = (): Component[] => {
    const r = (key: string, message: string, values?: Record<string, string | number>) => w(`recap.${key}`, message, values);
    const captchaChannel = b("settings:messages.captcha.channel.default", "vérification");
    const created = [
      r("logsChannel", "Salon {channel}, visible des administrateurs et de vous", { channel: `\`#${b("settings:messages.logs.MISC.defaultChannel", "raidprotect-logs")}\`` }),
      ...(has("captcha")
        ? [
            r("captchaRole", "Rôle {role}, donné aux arrivants jusqu'à leur vérification", { role: `\`@${b("settings:messages.captcha.role.default", "Non vérifié")}\`` }),
            r("captchaChannel", "Salon {channel}, où les arrivants se vérifient", { channel: `\`#${captchaChannel}\`` }),
          ]
        : []),
      ...(has("honeypot") ? [r("honeypotChannel", "Un salon piège : qui y écrit est sanctionné")] : []),
      ...(has("tags") ? [r("tagRole", "Rôle {role}, donné aux membres qui portent le tag du serveur", { role: `\`@${b("settings:messages.tagrole.default", "Tag")}\`` })] : []),
    ];
    const changed = has("captcha")
      ? [r("captchaHideBoth", "{categories} catégorie(s) et {count} salon(s) masqués aux arrivants non vérifiés", { categories: 5, count: 24 })]
      : [];
    const settled = [
      r("lang", "Langue des messages : {lang}", { lang: `${b("settings:messages.lang.followServer", "Suivre la langue du serveur")} (${language})` }),
      ...(has("prefix") ? [r("prefix", "Commandes par messages avec le préfixe `{prefix}`", { prefix: "?" })] : []),
      ...(has("antiraid") ? [r("antiraid", "Antiraid : mode raid à partir de {count} arrivées en 10 secondes", { count: 10 })] : []),
      ...(has("minage") ? [r("minage", "Âge minimum du compte : {duration}", { duration: new Intl.NumberFormat(locale, { style: "unit", unit: "hour", unitDisplay: "long" }).format(6) })] : []),
      ...(has("welcome") ? [r("welcome", "Message de bienvenue dans {channel}", { channel: `#[${channel()}]` })] : []),
      ...(has("antispam") ? [r("antispam", "Anti-spam activé")] : []),
      ...(has("automod") ? [r("automod", "AutoMod : les invitations vers d'autres serveurs sont supprimées")] : []),
      ...(has("dmlock") ? [r("dmlock", "Messages privés entre membres fermés")] : []),
      ...(has("report") ? [r("report", "Signalements activés")] : []),
    ];
    const block = (title: string, icon: IconName, lines: string[]) => (lines.length ? [`### ${i(icon)} ${title}`, ...lines.map((l) => `• ${l}`)] : []);
    return screen({
      command: true,
      docs: "setup",
      icon: "iconSetup",
      title: r("title", "Récapitulatif"),
      desc: r("description", "Voici ce que RaidProtect va faire sur ce serveur."),
      body: [
        text(
          [
            ...block(r("created", "Créé"), "iconCreate", created),
            ...block(r("changed", "Modifié"), "iconWarning", changed),
            ...block(r("configured", "Réglé"), "iconSuccess", settled),
          ].join("\n")
        ),
      ],
      rows: [row(btn({ emoji: "iconPreviousWhite", id: "setup:0" }), btn({ label: r("confirm", "Installer"), emoji: "iconEnableWhite", style: 3, id: "setup:done" }))],
    });
  };

  const done = (): Component[] =>
    screen({
      command: true,
      docs: "setup",
      icon: "iconSuccess",
      title: w("apply.done", "Bien joué !"),
      desc: w("next.description", "Votre serveur est protégé. Pour aller plus loin, l'audit ci-dessous relève ce qui peut encore être amélioré."),
      body: [text([w("apply.steps.logs", "Salon de logs"), ...ALL.filter(has).map((m) => NAMES[m]())].map((name) => `${i("iconSuccess")} ${name}`).join("\n"))],
      rows: [
        row(
          ...(has("captcha") ? [btn({ label: w("next.captcha", "Tester le captcha"), emoji: "iconCaptchaWhite" })] : []),
          ...(has("welcome") ? [btn({ label: w("next.welcome", "Personnaliser le bienvenue"), emoji: "iconChannelTextWhite" })] : []),
          btn({ label: w("next.settings", "Tous les réglages"), emoji: "iconSettingsWhite", style: 1 })
        ),
      ],
      below: [
        container([
          text(
            [
              `### ${i("iconAuditLogs")} ${w("audit.title", "Sécurité du serveur")}`,
              `${i("securityRankB")} **${b("security:scoreGlobal", "Score global")} : \`75/100\`** · ${b("security:scoreLabel.good", "Bon")}`,
              gauge(75),
            ].join("\n")
          ),
          sep(),
          text(
            [
              w("audit.findings", "**À améliorer en priorité**"),
              `${i("iconFail")} ${b("security:checks.mfa.title", "Double authentification (2FA) pour la modération")}`,
              `${i("iconWarning")} ${b("security:checks.notifications.title", "Notifications par défaut")}`,
            ].join("\n")
          ),
          row(btn({ label: w("audit.open", "Voir l'audit complet"), emoji: "iconAuditLogsWhite" })),
        ]),
      ],
    });

  const pick = (modules: string[]) => (values?: string[]) => setPicked([...picked.filter((m) => !modules.includes(m)), ...(values ?? [])]);

  return {
    screens: {
      ...Object.fromEntries(SECTIONS.map((_, index) => [`setup:${index}`, section(index)])),
      "setup:all": condensed,
      "setup:recap": recap,
      "setup:done": done,
    },
    actions: Object.fromEntries([...SECTIONS.map((s) => s.modules), ALL].map((modules) => [`setup:pick:${modules.join("+")}`, pick(modules)])),
  };
}
