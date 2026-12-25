import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import DiscordMessage from "../index";
import type { Component } from "../types";
import { b, t, i, btn, text, sep, row, container, type IconName } from "./v2/kit";
import concept from "./concept.module.css";

/* Logs du serveur, répliqués depuis src/services/LogEngine/entry/render.ts :
 * un message supprimé, un message modifié et un rôle donné, dans l'un des
 * trois formats du bot. */
type Format = "default" | "embed" | "compact";

interface Entry {
  icon: IconName;
  color: number;
  title: string;
  line: string;
  mentions: string;
  fields: Array<[string, string]>;
  content?: string;
  buttons: Component[];
  avatar: string;
  id: string;
  time: string;
}

const NAMED = { zallom: "@Zallom (`@zallom`)", arthur: "@Arthur (`@arthur`)", chaussette: "@Chaussette (`@chaussette`)" };

function entries(locale: string): Entry[] {
  const general = t("backup.sample.general", "général");
  const channel = `#[${general}] (\`#${general}\`)`;
  const role = t("logs.sample.role", "Animation");
  const ago = (minutes: number) => new Intl.RelativeTimeFormat(locale).format(-minutes, "minute");
  const member = () => btn({ label: b("logs:buttons.member", "Infos membre"), emoji: "iconLogUserInfo" });

  return [
    {
      icon: "iconLogMessageDeleted",
      color: 0xe92427,
      title: b("logs:kinds.message.deleted", "Message supprimé"),
      line: b("logs:lines.message.deletedBy", "{actor} a supprimé un message de {target} dans {r1}.", { actor: NAMED.zallom, target: NAMED.chaussette, r1: channel }),
      mentions: `@Zallom @Chaussette #[${general}]`,
      fields: [[b("logs:fields.sent", "Envoyé"), ago(5)]],
      content: `> ${t("logs.sample.deleted", "Rejoignez mon serveur, on offre du Nitro !")}`,
      buttons: [btn({ label: b("logs:buttons.context", "Voir le contexte"), style: 5 }), member()],
      avatar: "/img/avatar/chaussette.webp",
      id: "582749300512348171",
      time: "21:07",
    },
    {
      icon: "iconLogMessageEdited",
      color: 0xe5b117,
      title: b("logs:kinds.message.edited", "Message modifié"),
      line: b("logs:lines.message.edited", "{target} a modifié son message dans {r1}.", { target: NAMED.arthur, r1: channel }),
      mentions: `@Arthur #[${general}]`,
      fields: [],
      content: `${i("iconLogMessageEditedOld")} **${b("logs:fields.before", "Avant")}** · ${i("iconLogMessageEditedNew")} **${b("logs:fields.after", "Après")}**\n> ${t("logs.sample.edited", "Le tournoi commence à ~~20h~~ **__21h__**, soyez là !")}`,
      buttons: [btn({ label: b("logs:buttons.message", "Voir le message"), style: 5 }), member()],
      avatar: "/img/avatar/derrios.webp",
      id: "398215407766241280",
      time: "21:12",
    },
    {
      icon: "iconLogMemberRoleAdded",
      color: 0x57f287,
      title: b("logs:kinds.member.role.added", "Rôle ajouté"),
      line: b("logs:lines.member.role.added", "{actor} a donné {related} à {target}.", { actor: NAMED.zallom, related: `@[${role}] (\`@${role}\`)`, target: NAMED.arthur }),
      mentions: `@Zallom @Arthur @[${role}]`,
      fields: [],
      buttons: [member(), btn({ label: `@${role}`, emoji: "iconRole" })],
      avatar: "/img/avatar/derrios.webp",
      id: "398215407766241280",
      time: "21:15",
    },
  ];
}

function render(entry: Entry, format: Format): Component[] {
  const { icon, color, title, line, mentions, fields, content, buttons, avatar, id, time } = entry;
  if (format === "compact") return [text([`\`${time}\` ${i(icon)} ${mentions}`, ...(content ? [content] : [])].join("\n"))];
  if (format === "default")
    return [text([`[\`${time}:42\`] ${i(icon)} ${line}`, ...fields.map(([name, value]) => `-# ${name} : ${value}`), ...(content ? [content] : [])].join("\n")), row(...buttons)];
  return [
    container(
      [
        { type: 9, components: [{ type: 10, content: `### ${i(icon)} ${title}\n${line}` }], accessory: { type: 11, media: { url: avatar } } },
        ...(fields.length || content ? [sep()] : []),
        ...(fields.length ? [text(fields.map(([name, value]) => `**${name}** : ${value}`).join("\n"))] : []),
        ...(content ? [text(content)] : []),
        text(`-# ${i("iconID")} \`${id}\` • ${time}`),
      ],
      color
    ),
    row(...buttons),
  ];
}

export default function LogsMockup({ format = "embed", count = 3 }: { format?: Format; count?: number }) {
  const { i18n } = useDocusaurusContext();
  return (
    <div className={`${concept.animWrap} ${concept.dmWrap} ${concept.cfg}`}>
      <div className={concept.tight}>
        {entries(i18n.currentLocale)
          .slice(0, count)
          .map((entry, index) => (
            <div key={entry.icon} style={index && format !== "compact" ? { marginTop: 14 } : undefined}>
              <DiscordMessage message={{ components: render(entry, format) }} />
            </div>
          ))}
      </div>
    </div>
  );
}
