import { useState } from "react";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import type { Component } from "../../types";
import type { ModalData } from "../../Modal";
import {
  t, i, btn, text, sep, row, section, container, setting, select, menu, edit, docsUrl,
  COLORS, SUPPORT_URL, type IconName, type Opt,
} from "./kit";
import { textField } from "./general";
import type { Part } from "./state";

/* /backup (bot 3.17.0), répliqué depuis src/commands/backup.ts. Les ids `backup.*` reprennent les clés des
 * traductions du bot ; le serveur d'exemple n'a pas le Premium. */

const SERVER = "Les Explorateurs";
const DAY = Date.UTC(2026, 11, 23);
const AUTO_ID = "b_7QK";
const MANUAL_ID = "b_4J3";
/* Éléments gardés par la sauvegarde : 6 catégories, 42 salons, 18 rôles, 8 emojis. */
const SAVED = 74;

type Actor = "Lucas" | "Alice";
type Group = "server" | "channels" | "roles" | "expressions" | "integrations" | "members" | "invites";
type Mode = "add" | "edit" | "replace";
type Origin = "auto" | "manual";
/* Ligne d'aperçu d'un changement ; « direct » : défait tel quel, hors structure. */
type Line = "categoriesCreated" | "channelsCreated" | "emojisCreated" | "channelsEdited" | "rolesEdited" | "channelsDeleted" | "direct";

interface Change {
  id: string;
  icon: IconName;
  kind: () => string;
  target: () => string;
  field?: () => string;
  actor: Actor;
  /* Minutes écoulées. */
  ago: number;
  group: Group;
  undo: Line;
  /* Absent : une restauration n'y touche pas (rôles des membres). */
  restore?: Exclude<Line, "direct">;
  pick?: { icon: IconName; description: () => string; children?: string[] };
}

const CATEGORY = () => t("backup.sample.category", "Communauté");

/* Lucas est le compte piraté, Alice la propriétaire. Du plus récent au plus ancien. */
const CHANGES: Change[] = [
  { id: "member", icon: "iconLogMemberRoleAdded", kind: () => t("logs.kinds.member.role.added", "Rôle ajouté"), target: () => "Hugo", actor: "Lucas", ago: 12, group: "members", undo: "direct" },
  { id: "emoji", icon: "iconLogEmojiDeleted", kind: () => t("logs.kinds.emoji.deleted", "Emoji supprimé"), target: () => "logo", actor: "Lucas", ago: 13, group: "expressions", undo: "direct", restore: "emojisCreated" },
  {
    id: "category", icon: "iconLogChannelCategoryDeleted", kind: () => t("logs.kinds.channel.category.deleted", "Catégorie supprimée"), target: CATEGORY, actor: "Lucas", ago: 14, group: "channels", undo: "categoriesCreated", restore: "categoriesCreated",
    pick: { icon: "iconLogChannelCategoryCreated", description: () => t("backup.preview.pick.options.categoryWith.create", "Catégorie à recréer, avec 2 salons"), children: ["general", "news"] },
  },
  {
    id: "general", icon: "iconLogChannelTextDeleted", kind: () => t("logs.kinds.channel.text.deleted", "Salon supprimé"), target: () => t("backup.sample.general", "général"), actor: "Lucas", ago: 14, group: "channels", undo: "channelsCreated", restore: "channelsCreated",
    pick: { icon: "iconLogChannelTextCreated", description: () => t("backup.preview.pick.options.channelIn.create", "Salon à recréer dans {category}").replace("{category}", CATEGORY()) },
  },
  {
    id: "news", icon: "iconLogChannelTextDeleted", kind: () => t("logs.kinds.channel.text.deleted", "Salon supprimé"), target: () => t("backup.sample.news", "annonces"), actor: "Lucas", ago: 15, group: "channels", undo: "channelsCreated", restore: "channelsCreated",
    pick: { icon: "iconLogChannelTextCreated", description: () => t("backup.preview.pick.options.channelIn.create", "Salon à recréer dans {category}").replace("{category}", CATEGORY()) },
  },
  {
    id: "role", icon: "iconLogRoleEdited", kind: () => t("logs.kinds.role.edited", "Rôle modifié"), target: () => t("backup.sample.role", "Membre"), field: () => t("logs.fields.permissions", "Permissions"), actor: "Lucas", ago: 16, group: "roles", undo: "rolesEdited", restore: "rolesEdited",
    pick: { icon: "iconLogRoleEdited", description: () => t("backup.preview.pick.options.role.edit", "Rôle à remettre comme avant") },
  },
  {
    id: "event", icon: "iconLogChannelTextCreated", kind: () => t("logs.kinds.channel.text.created", "Salon créé"), target: () => t("backup.sample.event", "tournoi"), actor: "Alice", ago: 180, group: "channels", undo: "channelsDeleted", restore: "channelsDeleted",
    pick: { icon: "iconLogChannelTextDeleted", description: () => t("backup.preview.pick.options.channel.delete", "Salon à supprimer") },
  },
  {
    id: "rules", icon: "iconLogChannelTextEdited", kind: () => t("logs.kinds.channel.text.edited", "Salon modifié"), target: () => t("backup.sample.rules", "règles"), field: () => t("logs.fields.permissions", "Permissions"), actor: "Alice", ago: 1560, group: "channels", undo: "channelsEdited", restore: "channelsEdited",
    pick: { icon: "iconLogChannelTextEdited", description: () => t("backup.preview.pick.options.channel.edit", "Salon à remettre comme avant") },
  },
];

/* Ordre et icône des lignes d'un aperçu. */
const LINES: Array<[Exclude<Line, "direct">, IconName]> = [
  ["categoriesCreated", "iconLogChannelCategoryCreated"],
  ["channelsCreated", "iconLogChannelTextCreated"],
  ["emojisCreated", "iconLogEmojiCreated"],
  ["channelsEdited", "iconLogChannelTextEdited"],
  ["rolesEdited", "iconLogRoleEdited"],
  ["channelsDeleted", "iconLogChannelTextDeleted"],
];

const PERIODS: Record<string, number> = { "1h": 60, "6h": 360, "1d": 1440, range: 1440 };

const NO_FILTER = { member: "", since: "", kind: "" };

export function useBackupPart(): Part {
  const locale = useDocusaurusContext().i18n.currentLocale;
  const [filter, setFilter] = useState(NO_FILTER);
  const [picked, setPicked] = useState<string[]>([]);
  const [undone, setUndone] = useState<string[]>([]);
  const [lastUndo, setLastUndo] = useState<string[]>([]);
  const [mode, setMode] = useState<Mode>("edit");
  const [targets, setTargets] = useState<string[]>([]);
  const [access, setAccess] = useState<"OWNER" | "ADMINS">("OWNER");
  const [accessSaved, setAccessSaved] = useState(false);
  const [manual, setManual] = useState(true);
  const [note, setNote] = useState("");

  /* --- Nombres et dates --- */

  /* Phrase accordée : `<id>.one`, `<id>.few`, `<id>.other`… selon la langue. */
  const n = (id: string, count: number, one: string, other: string) => {
    const form = new Intl.PluralRules(locale).select(count);
    return t(`${id}.${form}`, form === "one" ? one : other).replace("{count}", String(count));
  };
  const format = (ms: number, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, { timeZone: "UTC", ...options }).format(ms).replace(/[\u202f\u00a0]/g, " ");
  const date = (daysAgo: number) => format(DAY - daysAgo * 864e5, { day: "2-digit", month: "2-digit", year: "numeric" });
  const longDate = (daysAgo: number, hours: number, minutes: number) =>
    format(DAY - daysAgo * 864e5 + hours * 36e5 + minutes * 6e4, { dateStyle: "long", timeStyle: "short" });
  const ago = (minutes: number) => {
    const [value, unit] = minutes < 60 ? [minutes, "minute" as const] : minutes < 1440 ? [Math.round(minutes / 60), "hour" as const] : [Math.round(minutes / 1440), "day" as const];
    return new Intl.RelativeTimeFormat(locale).format(-value, unit).replace(/[\u202f\u00a0]/g, " ");
  };

  /* --- Changements --- */

  const open = CHANGES.filter((c) => !undone.includes(c.id));
  const matches = (c: Change) =>
    (!filter.member || c.actor === filter.member) && (!filter.since || c.ago <= PERIODS[filter.since]) && (!filter.kind || c.group === filter.kind);
  const filtered = !!(filter.member || filter.since || filter.kind);
  const listed = CHANGES.filter(matches);
  const found = open.filter(matches);
  const ticked = open.filter((c) => picked.includes(c.id));

  const planLines = (changes: Change[], key: "undo" | "restore") => [
    ...LINES.flatMap(([line, icon]) => {
      const count = changes.filter((c) => c[key] === line).length;
      return count ? [`${i(icon)} ${planLine(line, count)}`] : [];
    }),
    ...changes
      .filter((c) => c[key] === "direct")
      .map((c) => `${i(c.icon)} ${t("backup.undo.preview.direct", "`1` × **{kind}** à défaire").replace("{kind}", c.kind())}`),
  ];
  const planLine = (line: Exclude<Line, "direct">, count: number) => {
    const id = `backup.preview.lines.${line}`;
    switch (line) {
      case "categoriesCreated": return n(id, count, "`{count}` **catégorie** à recréer", "`{count}` **catégories** à recréer");
      case "channelsCreated": return n(id, count, "`{count}` **salon** à recréer", "`{count}` **salons** à recréer");
      case "emojisCreated": return n(id, count, "`{count}` **emoji** à recréer", "`{count}` **emojis** à recréer");
      case "channelsEdited": return n(id, count, "`{count}` **salon** à remettre comme avant", "`{count}` **salons** à remettre comme avant");
      case "rolesEdited": return n(id, count, "`{count}` **rôle** à remettre comme avant", "`{count}` **rôles** à remettre comme avant");
      case "channelsDeleted": return n(id, count, "`{count}` **salon** à supprimer", "`{count}` **salons** à supprimer");
    }
  };
  const strictLines = (changes: Change[], key: "undo" | "restore") => {
    const labels: Record<Exclude<Line, "direct">, string> = {
      channelsDeleted: t("backup.strict.lines.channelsDeleted", "- Salons supprimés : `{count}`"),
      categoriesCreated: t("backup.strict.lines.categoriesCreated", "- Catégories recréées : `{count}`"),
      channelsCreated: t("backup.strict.lines.channelsCreated", "- Salons recréés : `{count}`"),
      emojisCreated: t("backup.strict.lines.emojisCreated", "- Emojis recréés : `{count}`"),
      channelsEdited: t("backup.strict.lines.channelsEdited", "- Salons remis comme avant : `{count}`"),
      rolesEdited: t("backup.strict.lines.rolesEdited", "- Rôles remis comme avant : `{count}`"),
    };
    return [
      ...LINES.flatMap(([line]) => {
        const count = changes.filter((c) => c[key] === line).length;
        return count ? [labels[line].replace("{count}", String(count))] : [];
      }),
      ...changes.filter((c) => c[key] === "direct").map((c) => t("backup.strict.direct", "- Défaire « {kind} » : `1`").replace("{kind}", c.kind())),
    ];
  };
  const info = (message: string) => `-# ${i("iconInfo")} ${message}`;
  const planNotes = (changes: Change[], key: "undo" | "restore") => [
    ...(changes.some((c) => c[key] === "channelsCreated") ? [info(t("backup.preview.notes.empty", "Un salon recréé est vide : les messages ne sont pas gardés."))] : []),
    ...(changes.some((c) => c[key] === "channelsCreated" || c[key] === "categoriesCreated")
      ? [info(t("backup.preview.notes.pointers", "Les réglages RaidProtect qui visaient un salon ou un rôle recréé le suivront."))]
      : []),
    ...(changes.some((c) => c.id === "emoji") ? [info(t("backup.preview.notes.files", "Une image ou un son revient tant que Discord garde son fichier. Sinon, le résultat le dit."))] : []),
  ];

  /* --- Morceaux communs --- */

  const heading = (icon: IconName, title: string) => `### ${i(icon)} ${title}`;
  const back = (id: string) => btn({ emoji: "iconPreviousWhite", id });
  const openButton = (id: string) => btn({ label: t("backup.buttons.open", "Ouvrir"), emoji: "iconViewWhite", id });
  const refreshButton = () => btn({ label: t("refresh", "Actualiser"), emoji: "iconRefreshWhite" });
  const manualName = () => t("backup.sample.name", "Avant l'événement");
  const changedIcon = open.some((c) => c.restore) ? ` ${i("iconChangelog")}` : "";
  const changesCount = (count: number) => n("backup.undo.actorOption", count, "{count} changement", "{count} changements");

  /* Les trois filtres, partagés par la carte automatique et la liste. */
  const memberFilter = () => {
    const members = (["Lucas", "Alice"] as Actor[]).flatMap((name): Opt[] => {
      const count = open.filter((c) => c.actor === name).length;
      return count || filter.member === name ? [{ label: `@${name}`, value: name, description: changesCount(count), emoji: "iconUser", default: filter.member === name }] : [];
    });
    return members.length ? [select(t("backup.undo.byPlaceholder", "Filtrer par membre"), members, false, undefined, "backup:by")] : [];
  };
  const rangeFrom = () => t("backup.undo.range.from", "Depuis le {from}");
  const periodFilter = () =>
    select(
      t("backup.undo.sincePlaceholder", "Filtrer par période"),
      [
        { label: t("backup.undo.since.1h", "Depuis 1 heure"), value: "1h", emoji: "iconTime", default: filter.since === "1h" },
        { label: t("backup.undo.since.6h", "Depuis 6 heures"), value: "6h", emoji: "iconTime", default: filter.since === "6h" },
        { label: t("backup.undo.since.1d", "Depuis 24 heures"), value: "1d", emoji: "iconTime", default: filter.since === "1d" },
        ...(filter.since === "range" ? [{ label: rangeFrom().replace("{from}", `${date(1)} 18:00`), value: "range", emoji: "iconCalendar" as IconName, default: true }] : []),
        { label: t("backup.undo.datesOption", "Choisir des dates…"), value: "modal:backupDates", emoji: "iconCalendar" },
      ],
      false,
      undefined,
      "backup:since"
    );
  const rangeLine = () => (filter.since === "range" ? `-# ${rangeFrom().replace("{from}", longDate(1, 18, 0))}` : "");
  const kindFilter = () => {
    const kinds: Array<[Group, string, IconName]> = [
      ["server", t("backup.undo.kind.server", "Serveur"), "iconSettings"],
      ["channels", t("backup.undo.kind.channels", "Salons et fils"), "iconLogChannelTextEdited"],
      ["roles", t("backup.undo.kind.roles", "Rôles"), "iconLogRoleEdited"],
      ["expressions", t("backup.undo.kind.expressions", "Emojis, stickers et sons"), "iconLogEmojiEdited"],
      ["integrations", t("backup.undo.kind.integrations", "Webhooks, AutoMod et bots"), "iconLogWebhookEdited"],
      ["members", t("backup.undo.kind.members", "Membres"), "iconLogUserInfo"],
      ["invites", t("backup.undo.kind.invites", "Invitations et événements"), "iconLogInviteCreated"],
    ];
    return select(t("backup.undo.kindPlaceholder", "Filtrer par type"), kinds.map(([value, label, emoji]) => ({ value, label, emoji, default: filter.kind === value })), false, undefined, "backup:kind");
  };

  /* --- Écrans --- */

  const home = (): Component[] => [
    container([
      section(
        `## ${i("iconBackup")} ${t("backup.menu.title", "Sauvegardes")}\n${t(
          "backup.menu.description",
          "Une sauvegarde fige la structure du serveur à un moment donné : catégories, salons, rôles, overrides, réglages, emojis, stickers et sons. Vous pouvez la restaurer en recréant ce qui manque, ou en remplaçant le serveur."
        )}`,
        btn({ label: t("backup.buttons.history", "Historique"), emoji: "iconLogsWhite", id: "backupHistory" })
      ),
      sep(),
      setting(
        "iconBackup",
        t("backup.menu.manual.name", "Sauvegardes manuelles"),
        manual ? t("backup.menu.manual.value.one", "`1` **sauvegarde** sur 1") : t("backup.menu.manual.value.zero", "`0` **sauvegarde** sur 1"),
        btn({ label: t("backup.buttons.create", "Créer"), style: 1, emoji: "iconCreateWhite", disabled: manual, id: "modal:backupCreate" }),
        t("backup.menu.manual.hintFree", "Sans premium, une sauvegarde. {premium} Avec premium, cinq.").replace("{premium}", i("iconPremium"))
      ),
      ...(manual
        ? [
            section(
              `**${manualName()}${changedIcon}**\n${date(9)} · ${t("backup.menu.item.counts", "`42` **salons** · `18` **rôles**")}\n-# ${i("iconID")} \`${MANUAL_ID}\` · @Alice`,
              openButton("backupManual")
            ),
          ]
        : []),
      sep(),
      setting(
        "iconTime",
        `${t("backup.menu.auto.name", "Sauvegarde automatique")}${changedIcon}`,
        [
          t("backup.menu.auto.value", "État du serveur au {date}").replace("{date}", date(2)),
          open.length
            ? n("backup.menu.undo.value", open.length, "`{count}` **changement** à défaire", "`{count}` **changements** à défaire")
            : t("backup.menu.undo.none", "Aucun changement repéré ces 2 derniers jours"),
        ],
        openButton("backupAuto"),
        t(
          "backup.menu.auto.hintUndoFree",
          "Toujours là sans rien faire : RaidProtect garde l'état du serveur d'il y a 2 jours, puis chaque changement fait depuis, qu'il sait défaire un par un ou membre par membre. {premium} Avec premium, 30 jours."
        ).replace("{premium}", i("iconPremium"))
      ),
      sep(),
      setting(
        "iconServerOwner",
        t("backup.menu.access.name", "Qui peut restaurer"),
        access === "OWNER"
          ? t("backup.menu.access.value.OWNER", "Le propriétaire uniquement, {owner}").replace("{owner}", "@Alice")
          : t("backup.menu.access.value.ADMINS", "Le propriétaire et les administrateurs"),
        edit("backupAccess")
      ),
      ...(note ? [text(`-# ${note}`)] : []),
      sep(),
      row(
        btn({ label: t("support", "Serveur Support"), style: 5, emoji: "iconSupportWhite", url: SUPPORT_URL }),
        btn({ label: "Documentation", style: 5, emoji: "iconDocsWhite", url: docsUrl("features/backup") })
      ),
    ]),
  ];

  /* « Depuis cette sauvegarde » : ce qui a changé sur le serveur, et Restaurer. */
  const sinceSection = (target: string) => {
    const has = (...ids: string[]) => open.filter((c) => ids.includes(c.id)).length;
    const line = (icon: IconName, count: number, id: string, one: string, other: string) => (count ? [`${i(icon)} ${n(`backup.card.since.${id}`, count, one, other)}`] : []);
    const lines = [
      ...line("iconLogChannelTextCreated", has("event"), "channelsCreated", "`{count}` **salon créé**", "`{count}` **salons créés**"),
      ...line("iconLogChannelTextDeleted", has("category", "general", "news"), "channelsDeleted", "`{count}` **salon supprimé**", "`{count}` **salons supprimés**"),
      ...line("iconLogChannelTextEdited", has("rules"), "channelsEdited", "`{count}` **salon modifié**", "`{count}` **salons modifiés**"),
      ...line("iconLogRoleEdited", has("role"), "rolesEdited", "`{count}` **rôle modifié**", "`{count}` **rôles modifiés**"),
      ...line("iconEmoji", has("emoji"), "expressions", "`{count}` **emoji, sticker ou son a changé**", "`{count}` **emojis, stickers ou sons ont changé**"),
    ];
    return section(
      `${heading("iconChangelog", t("backup.card.sinceTitle", "Depuis cette sauvegarde"))}\n${lines.length ? lines.join("\n") : `${i("iconSucceed")} ${t("backup.card.none", "Aucun changement")}`}`,
      btn({ label: t("backup.buttons.restore", "Restaurer"), style: 1, emoji: "iconRollbackWhite", id: target, disabled: !lines.length })
    );
  };
  const contents = () => t("backup.card.contents", "**Contenu** `6` **catégories** · `42` **salons**\n`18` **rôles** · `57` **overrides**");

  const auto = (): Component[] => {
    const actors = filter.member
      ? []
      : (["Lucas", "Alice"] as Actor[]).flatMap((name) => {
          const theirs = found.filter((c) => c.actor === name);
          return theirs.length
            ? [`@${name} · ${n("backup.card.undo.actor", theirs.length, "`{count}` **changement** · le dernier {time}", "`{count}` **changements** · le dernier {time}").replace("{time}", ago(theirs[0].ago))}`]
            : [];
        });
    const count = filtered
      ? found.length
        ? n("backup.card.undo.matching", found.length, "`{count}` **changement correspond** à vos filtres.", "`{count}` **changements correspondent** à vos filtres.")
        : t("backup.undo.emptyFiltered", "Aucun changement repéré avec ces filtres.")
      : found.length
        ? n(
            "backup.card.undo.found",
            found.length,
            "`{count}` **changement repéré**. Choisissez un membre, une période, un type de changement, ou les trois à la fois.",
            "`{count}` **changements repérés**. Choisissez un membre, une période, un type de changement, ou les trois à la fois."
          )
        : t("backup.card.undo.none", "Aucun changement repéré ces 2 derniers jours.");
    return [
      container([
        section(`## ${i("iconTime")} ${t("backup.auto.backupName", "Sauvegarde automatique")}`, refreshButton()),
        sep(),
        section(
          [heading("iconRollback", t("backup.card.undo.title", "Revenir en arrière")), count, rangeLine(), ...actors].filter(Boolean).join("\n"),
          btn({ label: t("backup.buttons.viewChanges", "Voir les changements"), style: 1, emoji: "iconSearchWhite", id: filtered ? "backupChangesAll" : "backupChanges", disabled: !found.length })
        ),
        ...(found.length || filtered ? [...memberFilter(), periodFilter(), kindFilter()] : []),
        sep(),
        text(`${t("backup.card.stateAuto", "**État du serveur au** {date}").replace("{date}", `${date(2)} (${ago(2880)})`)}\n${contents()}`),
        sinceSection("backupRestore"),
        sep(),
        section(
          `-# ${i("iconID")} \`${AUTO_ID}\`\n-# ${t("backup.card.automatic", "RaidProtect la fait avancer chaque jour avec les changements qui sortent de l'historique. Elle ne compte pas dans votre limite.")}`,
          back("backup")
        ),
      ]),
    ];
  };

  const manualCard = (): Component[] => [
    container([
      section(
        `## ${i("iconBackup")} ${manualName()}`,
        menu(
          [{ label: t("refresh", "Actualiser"), emoji: "iconRefresh", id: "backup:refresh" }],
          [{ label: t("backup.buttons.rename", "Renommer"), emoji: "iconCustom", id: "modal:backupRename" }],
          [{ label: t("backup.buttons.delete", "Supprimer"), emoji: "iconTrash", danger: true, id: "backupDelete" }]
        )
      ),
      text(
        `${t("backup.card.created", "**Création** {date}\n**Créée par** {creator}").replace("{date}", `${date(9)} (${ago(12960)})`).replace("{creator}", "@Alice")}\n${contents()}`
      ),
      sep(),
      sinceSection("backupManualRestore"),
      sep(),
      section(`-# ${i("iconID")} \`${MANUAL_ID}\``, back("backup")),
    ]),
  ];

  const deleteCard = (): Component[] => [
    container(
      [
        text(heading("iconTrash", t("backup.delete.title", "Supprimer la sauvegarde « {name} »").replace("{name}", manualName()))),
        text(t("backup.delete.text", "Créée {date} par {creator}, elle garde `42` **salons** et `18` **rôles**.").replace("{date}", date(9)).replace("{creator}", "@Alice")),
        text(`-# ${t("backup.delete.warning", "Une sauvegarde supprimée ne se retrouve pas.")}`),
        row(
          btn({ label: t("backup.buttons.delete", "Supprimer"), style: 4, emoji: "iconTrashWhite", id: "backupDeleted" }),
          btn({ label: t("backup.buttons.keep", "Garder la sauvegarde"), emoji: "iconPreviousWhite", id: "backupManual" })
        ),
      ],
      COLORS.warn
    ),
  ];

  const changes = (): Component[] => {
    const line = (c: Change) => {
      const parts = [`${i(c.icon)} **${c.kind()}** \`${c.target()}\``, ...(c.field ? [c.field()] : []), `@${c.actor}`, ago(c.ago)].join(" · ");
      if (undone.includes(c.id)) return `-# ${parts} · ${i("iconSucceed")} ${t("backup.undo.undoneBy", "Défait par {member}").replace("{member}", "@Alice")}`;
      return `${i(picked.includes(c.id) ? "iconChecking" : "iconUnchecking")} ${parts}`;
    };
    const empty = filter.member
      ? t("backup.undo.emptyMemberFiltered", "Aucun changement de {member} repéré avec ces filtres.").replace("{member}", `@${filter.member}`)
      : t("backup.undo.emptyFiltered", "Aucun changement repéré avec ces filtres.");
    return [
      container([
        text(
          `## ${i("iconRollback")} ${t("backup.undo.title", "Revenir en arrière")}\n${t(
            "backup.undo.description",
            "Chaque changement du serveur est listé ici, du plus récent au plus ancien. Cochez ceux à défaire : RaidProtect remet le serveur comme avant eux."
          )}\n-# ${t("backup.undo.keptFree", "Sans premium : 2 jours d'historique. {premium} Avec premium : 30 jours.").replace("{premium}", i("iconPremium"))}`
        ),
        sep(),
        text(listed.length ? listed.map(line).join("\n") : empty),
        ...(found.length
          ? [
              select(
                t("backup.undo.pickPlaceholder", "Cocher les changements à défaire"),
                found.map((c) => ({ label: c.target(), value: c.id, description: `${c.kind()} · @${c.actor}`, emoji: c.icon, default: picked.includes(c.id) })),
                false,
                Math.max(2, found.length),
                "backup:pick"
              ),
            ]
          : []),
        kindFilter(),
        ...memberFilter(),
        periodFilter(),
        ...(rangeLine() ? [text(rangeLine())] : []),
        ...(listed.length || ticked.length
          ? [
              sep(),
              section(
                ticked.length
                  ? n("backup.undo.picked", ticked.length, "`{count}` **changement coché**.", "`{count}` **changements cochés**.")
                  : t("backup.undo.pickedNone", "Aucun changement coché."),
                menu([
                  ...(listed.length ? [{ label: t("backup.buttons.undoAll", "Tout cocher"), emoji: "iconChecking" as IconName, id: "backup:all" }] : []),
                  ...(ticked.length ? [{ label: t("backup.buttons.undoNone", "Tout décocher"), emoji: "iconUnchecking" as IconName, id: "backup:none" }] : []),
                ])
              ),
            ]
          : []),
        sep(),
        row(
          back("backupAuto"),
          btn({ label: t("backup.buttons.undoPreview", "Voir l'aperçu"), style: 1, emoji: "iconSearchWhite", id: "backupUndoPreview", disabled: !ticked.length })
        ),
      ]),
    ];
  };

  const deletes = (list: Change[], key: "undo" | "restore") => list.some((c) => c[key] === "channelsDeleted");

  const undoPreview = (): Component[] => [
    container(
      [
        text(
          `## ${i("iconSearch")} ${t("backup.preview.title", "Aperçu")}\n${n("backup.undo.preview.source", ticked.length, "- retour en arrière sur `{count}` changement", "- retour en arrière sur `{count}` changements")}`
        ),
        sep(),
        text([t("backup.undo.preview.count", "Pour remettre le serveur comme avant :"), ...planLines(ticked, "undo")].join("\n")),
        ...(planNotes(ticked, "undo").length ? [sep(), text(planNotes(ticked, "undo").join("\n"))] : []),
        sep(),
        row(
          back("backupChanges"),
          btn({
            label: t("backup.buttons.undoConfirm", "Revenir en arrière"),
            style: deletes(ticked, "undo") ? 4 : 1,
            emoji: "iconRollbackWhite",
            id: deletes(ticked, "undo") ? "backupUndoStrict" : "backupUndoDone",
          }),
          refreshButton()
        ),
      ],
      COLORS.warn
    ),
  ];

  /* Confirmation de ce qui supprime : le nom du serveur est à recopier. */
  const strict = (title: string, body: string[], warning: string, previewId: string, modalId: string): Component[] => [
    container(
      [
        text(heading("iconWarning", title)),
        ...body.map((b) => text(b)),
        text(`-# ${warning}`),
        row(
          btn({ label: t("backup.buttons.keepServer", "Garder le serveur tel quel"), emoji: "iconPreviousWhite", id: previewId }),
          btn({ label: t("backup.strict.confirm", "Confirmer"), style: 4, id: `modal:${modalId}` })
        ),
      ],
      COLORS.warn
    ),
  ];

  const undoStrict = () =>
    strict(
      t("backup.strict.titleUndo", "Revenir en arrière"),
      [[t("backup.strict.countUndo", "Pour remettre le serveur comme avant :"), ...strictLines(ticked, "undo")].join("\n")],
      t("backup.strict.warningUndo", "Un salon supprimé perd ses messages, et un rôle supprimé est retiré à ses membres : cela ne se retrouve pas."),
      "backupUndoPreview",
      "backupUndoStrict"
    );

  const result = (title: string, summary: string, exit: Component): Component[] => [
    container([section(`${heading("iconSuccess", title)}\n${summary}`, exit)], COLORS.success),
  ];

  const undoDone = () => {
    const done = CHANGES.filter((c) => lastUndo.includes(c.id));
    return result(
      t("backup.undo.run.doneTitle", "Retour en arrière terminé"),
      n("backup.undo.run.summary", done.length, "`{count}` **changement défait** sur `{picked}`.", "`{count}` **changements défaits** sur `{picked}`.").replace("{picked}", String(done.length)),
      btn({ label: t("backup.buttons.viewChanges", "Voir les changements"), emoji: "iconViewWhite", id: "backupChanges" })
    );
  };

  /* --- Restauration --- */

  const whole = open.filter((c) => c.restore && (mode === "replace" || (mode === "edit" ? c.restore !== "channelsDeleted" : c.restore.endsWith("Created"))));
  const pickable = whole.filter((c) => c.pick);
  const chosen = pickable.filter((c) => targets.includes(c.id));
  const partial = chosen.length > 0;
  const plan = partial ? whole.filter((c) => chosen.some((target) => target.id === c.id || target.pick?.children?.includes(c.id))) : whole;

  const modeTexts: Record<Mode, { label: string; description: string; hint: string; all: string; emoji: IconName }> = {
    add: {
      label: t("backup.preview.mode.add.label", "Recréer ce qui manque"),
      description: t("backup.preview.mode.add.description", "Rien n'est supprimé ni renommé."),
      hint: t("backup.preview.mode.add.hint", "Recrée ce qui manque et ne touche à rien d'autre."),
      all: t("backup.preview.pick.allAdd", "Tout ce qui manque est recréé. Choisissez un rôle, un salon ou une catégorie pour ne restaurer que cela."),
      emoji: "iconCreate",
    },
    edit: {
      label: t("backup.preview.mode.edit.label", "Recréer et rétablir"),
      description: t("backup.preview.mode.edit.description", "Renomme et réordonne, ne supprime rien."),
      hint: t("backup.preview.mode.edit.hint", "Recrée ce qui manque et remet ce qui existe comme dans la sauvegarde (noms, permissions, ordre, réglages du serveur), sans rien supprimer."),
      all: t("backup.preview.pick.allEdit", "Tout ce qui manque est recréé et tout ce qui a changé est rétabli. Choisissez un rôle, un salon ou une catégorie pour ne restaurer que cela."),
      emoji: "iconReset",
    },
    replace: {
      label: t("backup.preview.mode.replace.label", "Remplacer le serveur"),
      description: t("backup.preview.mode.replace.description", "Supprime, renomme et réordonne."),
      hint: t("backup.preview.mode.replace.hint", "Aligne le serveur sur la sauvegarde : supprime, renomme et réordonne."),
      all: t("backup.preview.pick.allReplace", "Tout le serveur est aligné. Choisissez un rôle, un salon ou une catégorie pour ne restaurer que cela."),
      emoji: "iconWarning",
    },
  };

  const planCount = () => {
    const all = String(whole.length);
    const saved = String(SAVED);
    if (partial)
      return {
        add: n("backup.preview.countAddPartial", plan.length, "`{count}` **élément** à recréer, sur les `{all}` qui manquent.", "`{count}` **éléments** à recréer, sur les `{all}` qui manquent."),
        edit: n("backup.preview.countEditPartial", plan.length, "`{count}` **changement**, sur les `{all}` qui rétabliraient tout le serveur.", "`{count}` **changements**, sur les `{all}` qui rétabliraient tout le serveur."),
        replace: n("backup.preview.countReplacePartial", plan.length, "`{count}` **changement**, sur les `{all}` qui aligneraient tout le serveur.", "`{count}` **changements**, sur les `{all}` qui aligneraient tout le serveur."),
      }[mode].replace("{all}", all);
    return {
      add: n("backup.preview.countAdd", plan.length, "`{count}` **élément** à recréer sur `{saved}` sauvegardés.", "`{count}` **éléments** à recréer sur `{saved}` sauvegardés."),
      edit: n("backup.preview.countEdit", plan.length, "`{count}` **changement** pour rétablir le serveur sur ses `{saved}` éléments sauvegardés, sans rien supprimer.", "`{count}` **changements** pour rétablir le serveur sur ses `{saved}` éléments sauvegardés, sans rien supprimer."),
      replace: n("backup.preview.countReplace", plan.length, "`{count}` **changement** pour aligner le serveur sur ses `{saved}` éléments sauvegardés.", "`{count}` **changements** pour aligner le serveur sur ses `{saved}` éléments sauvegardés."),
    }[mode].replace("{saved}", saved);
  };

  const restoreIds = (origin: Origin) => (origin === "auto" ? { card: "backupAuto", preview: "backupRestore" } : { card: "backupManual", preview: "backupManualRestore" });

  const restorePreview = (origin: Origin) => (): Component[] => {
    const ids = restoreIds(origin);
    const source =
      origin === "auto"
        ? t("backup.preview.sourceAuto", "- **sauvegarde automatique** (`{id}`)").replace("{id}", AUTO_ID)
        : t("backup.preview.source", "- sauvegarde **{name}** du {date} (`{id}`)").replace("{name}", manualName()).replace("{date}", date(9)).replace("{id}", MANUAL_ID);
    const untouched = SAVED - whole.filter((c) => c.restore !== "channelsDeleted").length;
    const kept = mode !== "replace" && open.some((c) => c.id === "event");
    const notes = [
      ...(partial ? [] : [info(t("backup.preview.notes.untouched", "`{count}` éléments sont déjà en place.").replace("{count}", String(untouched)))]),
      ...(kept && !partial ? [info(t("backup.preview.notes.kept", "Ce qui a été créé depuis la sauvegarde est gardé : `1` salon, `0` rôle."))] : []),
      ...planNotes(plan, "restore"),
    ];
    const label =
      mode === "add"
        ? n("backup.buttons.recreate", plan.length, "Recréer {count} élément", "Recréer {count} éléments")
        : mode === "replace" && !partial
          ? t("backup.buttons.replace", "Remplacer le serveur")
          : n("backup.buttons.apply", plan.length, "Appliquer {count} changement", "Appliquer {count} changements");
    return [
      container(
        [
          text(`## ${i("iconSearch")} ${t("backup.preview.title", "Aperçu")}\n${source}`),
          sep(),
          text(`${heading("iconSettings", t("backup.preview.modeTitle", "Mode"))}\n-# ${modeTexts[mode].hint}`),
          select(
            t("backup.preview.modeTitle", "Mode"),
            (["add", "edit", "replace"] as Mode[]).map((m) => ({ label: modeTexts[m].label, description: modeTexts[m].description, emoji: modeTexts[m].emoji, value: m, default: m === mode })),
            false,
            undefined,
            "backup:mode"
          ),
          ...(pickable.length > 1
            ? [
                sep(),
                text(
                  `${heading("iconFilter", t("backup.preview.pick.title", "Éléments"))}\n-# ${
                    partial
                      ? n("backup.preview.pick.some", chosen.length, "`{count}` élément choisi sur `{all}` : le reste du serveur n'est pas touché.", "`{count}` éléments choisis sur `{all}` : le reste du serveur n'est pas touché.").replace("{all}", String(pickable.length))
                      : modeTexts[mode].all
                  }`
                ),
                select(
                  t("backup.preview.pick.placeholder", "Choisir ce qui est restauré"),
                  pickable.map((c) => ({ label: c.target(), value: c.id, description: c.pick!.description(), emoji: c.pick!.icon, default: targets.includes(c.id) })),
                  false,
                  pickable.length,
                  "backup:targets"
                ),
              ]
            : []),
          sep(),
          text([planCount(), ...planLines(plan, "restore")].join("\n")),
          ...(notes.length ? [sep(), text(notes.join("\n"))] : []),
          sep(),
          row(
            back(ids.card),
            btn({ label, style: deletes(plan, "restore") ? 4 : 1, emoji: "iconRollbackWhite", id: mode === "replace" ? `${ids.preview}Strict` : `${ids.preview}Done` }),
            refreshButton(),
            ...(partial ? [btn({ label: t("backup.buttons.pickAll", "Tout restaurer"), emoji: "iconResetWhite", id: "backup:pickAll" })] : [])
          ),
        ],
        COLORS.warn
      ),
    ];
  };

  const restoreStrict = (origin: Origin) => () => {
    const title = {
      auto: [t("backup.strict.titleAuto", "Remplacer le serveur par la sauvegarde automatique"), t("backup.strict.titlePartialAuto", "Restaurer une partie de la sauvegarde automatique")],
      manual: [t("backup.strict.title", "Remplacer le serveur par « {name} »"), t("backup.strict.titlePartial", "Restaurer une partie de « {name} »")],
    }[origin][partial ? 1 : 0].replace("{name}", manualName());
    const untouched = SAVED - whole.filter((c) => c.restore !== "channelsDeleted").length;
    return strict(
      title,
      [
        [n("backup.strict.count", plan.length, "`{count}` **changement** :", "`{count}` **changements** :"), ...strictLines(plan, "restore")].join("\n"),
        ...(partial ? [] : [t("backup.strict.untouched", "`{count}` éléments sont déjà identiques à la sauvegarde et ne seront pas touchés.").replace("{count}", String(untouched))]),
      ],
      t("backup.strict.warning", "Un salon supprimé perd ses messages, et un rôle supprimé est retiré à ses membres. Ce remplacement ne se défait pas."),
      restoreIds(origin).preview,
      `${restoreIds(origin).preview}Strict`
    );
  };

  const restoreDone = () =>
    result(
      t("backup.restore.doneTitle", "Restauration terminée"),
      n("backup.restore.summary", plan.length, "`{count}` **changement fait**.", "`{count}` **changements faits**."),
      btn({ label: t("backup.buttons.backups", "Sauvegardes"), emoji: "iconViewWhite", id: "backup" })
    );

  const history = (): Component[] => {
    const foot = (id: string, when: string) => `-# ${i("iconID")} \`${id}\` · @Alice · ${when}`;
    const done = (count: number) => n("backup.history.status.DONE", count, "`{count}` **changement fait**.", "`{count}` **changements faits**.");
    return [
      container([
        text(
          `## ${i("iconLogs")} ${t("backup.history.title", "Restaurations")}\n${t("backup.history.description", "Les dernières restaurations de ce serveur, de la plus récente à la plus ancienne. RaidProtect garde les 10 dernières.")}`
        ),
        sep(),
        text(`${i("iconSuccess")} **${t("backup.history.source.logs", "Retour en arrière")}**\n${done(4)}\n${foot("r_2MV7QA", longDate(3, 21, 4))}`),
        section(
          `${i("iconWarning")} **${manualName()}** · ${t("backup.history.mode.edit", "recréer et rétablir")}\n${t("backup.history.status.FAILED", "`11` **changements faits**, `1` **échec**.")}\n${foot("r_9TJ4HC", longDate(5, 18, 32))}`,
          btn({ label: t("backup.buttons.preview", "Relancer l'aperçu"), emoji: "iconSearchWhite", id: "backupManualRestore" })
        ),
        text(
          `${i("iconSuccess")} **${t("backup.history.source.automatic", "Sauvegarde automatique")}** · ${t("backup.history.mode.addPartial", "recréer ce qui manque, en partie")}\n${done(2)}\n${foot("r_6WB3NE", longDate(6, 14, 11))}`
        ),
        sep(),
        row(back("backup")),
      ]),
    ];
  };

  const accessScreen = (): Component[] => [
    container([
      text(
        `## ${i("iconServerOwner")} ${t("backup.access.title", "Qui peut restaurer")}\n${t(
          "backup.access.description",
          "Une restauration recrée, modifie ou supprime des salons et des rôles. Choisissez qui peut en lancer une : ce choix vous revient, en tant que propriétaire du serveur. Créer, renommer et supprimer une sauvegarde reste ouvert à qui peut utiliser {backup} ou {settings} : les administrateurs par défaut, ou les membres choisis dans Paramètres du serveur > Intégrations."
        )
          .replace("{backup}", "</backup>")
          .replace("{settings}", "</settings>")}`
      ),
      select(
        t("backup.access.placeholder", "Qui peut restaurer"),
        [
          { label: t("backup.access.options.OWNER.label", "Le propriétaire uniquement"), description: t("backup.access.options.OWNER.description", "Personne d'autre que vous ne restaure."), emoji: "iconServerOwner", value: "OWNER", default: access === "OWNER" },
          { label: t("backup.access.options.ADMINS.label", "Les administrateurs"), description: t("backup.access.options.ADMINS.description", "Tout administrateur du serveur peut restaurer."), emoji: "iconMembers", value: "ADMINS", default: access === "ADMINS" },
        ],
        false,
        undefined,
        "backup:access"
      ),
      text(
        `${
          access === "OWNER"
            ? info(t("backup.access.hints.OWNER", "Personne d'autre que vous ne peut restaurer une sauvegarde sur ce serveur."))
            : `-# ${i("iconWarning")} ${t("backup.access.hints.ADMINS", "Un compte d'administrateur piraté pourrait remplacer le serveur par une sauvegarde.")}`
        }${accessSaved ? `\n-# ${i("iconSucceed")} ${t("backup.access.saved", "Choix enregistré.")}` : ""}`
      ),
      sep(),
      row(back("backup")),
    ]),
  ];

  /* --- Fenêtres --- */

  const strictModal = (title: string, submit: string) => (): ModalData => ({
    title,
    items: [
      { type: "text", content: t("backup.strict.modalText", "Pour confirmer, recopiez le nom du serveur : **{name}**").replace("{name}", SERVER) },
      { ...textField(t("backup.strict.modalLabel", "Nom du serveur"), undefined, SERVER), required: true } as ModalData["items"][number],
    ],
    submit,
  });
  const replaceTitle = partial ? t("backup.strict.modalTitlePartial", "Restaurer une partie du serveur") : t("backup.strict.modalTitle", "Remplacer le serveur");

  const applyUndo = () => {
    const ids = ticked.map((c) => c.id);
    setLastUndo(ids);
    setUndone([...undone, ...ids]);
    setPicked([]);
  };
  const tickAll = () => setPicked([...new Set([...picked, ...found.map((c) => c.id)])]);
  const setFilterKey = (key: keyof typeof NO_FILTER) => (values?: string[]) => setFilter({ ...filter, [key]: values?.[0] ?? "" });

  return {
    screens: {
      backup: home,
      backupAuto: auto,
      backupManual: manualCard,
      backupDelete: deleteCard,
      backupDeleted: home,
      backupChanges: changes,
      /* Avec un filtre, la liste s'ouvre avec tout ce qui correspond déjà coché. */
      backupChangesAll: changes,
      backupUndoPreview: undoPreview,
      backupUndoStrict: undoStrict,
      backupUndoDone: undoDone,
      backupRestore: restorePreview("auto"),
      backupRestoreStrict: restoreStrict("auto"),
      backupRestoreDone: restoreDone,
      backupManualRestore: restorePreview("manual"),
      backupManualRestoreStrict: restoreStrict("manual"),
      backupManualRestoreDone: restoreDone,
      backupHistory: history,
      backupAccess: accessScreen,
    },
    modals: {
      backupCreate: () => ({
        title: t("backup.create.modalTitle", "Créer une sauvegarde"),
        items: [
          {
            type: "text",
            content: t(
              "backup.create.modalText",
              "La sauvegarde garde les catégories, les salons, les rôles, les overrides, les réglages, les emojis, les stickers et les sons du serveur. Elle ne garde ni les messages, ni les membres."
            ),
          },
          textField(t("backup.create.nameLabel", "Nom"), undefined, manualName(), t("backup.create.nameHelp", "Laissez vide pour l'appeler « Sauvegarde » : sa date s'affiche toujours à côté.")),
        ],
        submit: "backup:create",
      }),
      backupRename: () => ({
        title: t("backup.rename.modalTitle", "Renommer la sauvegarde"),
        items: [{ ...textField(t("backup.rename.nameLabel", "Nom"), undefined, manualName()), required: true } as ModalData["items"][number]],
      }),
      backupDates: () => ({
        title: t("backup.undo.dates.modalTitle", "Choisir des dates"),
        items: [
          { type: "text", content: t("backup.undo.dates.modalText", "Les dates se lisent à l'heure du serveur : **{zone}**. Elle se règle dans {command}.").replace("{zone}", "Europe/Paris").replace("{command}", "</settings>") },
          textField(t("backup.undo.dates.fromLabel", "Du"), undefined, t("backup.sample.from", "hier 18h"), t("backup.undo.dates.fromHelp", "Ex. 14/12 18:00, hier 18h, il y a 3 heures. Vide : depuis le début de l'historique.")),
          textField(t("backup.undo.dates.toLabel", "Au"), undefined, undefined, t("backup.undo.dates.toHelp", "Vide : jusqu'à maintenant.")),
        ],
        submit: "backup:range",
      }),
      backupUndoStrict: strictModal(t("backup.strict.modalTitleUndo", "Revenir en arrière"), "backupUndoDone"),
      backupRestoreStrict: strictModal(replaceTitle, "backupRestoreDone"),
      backupManualRestoreStrict: strictModal(replaceTitle, "backupManualRestoreDone"),
    },
    actions: {
      "backup:by": setFilterKey("member"),
      "backup:since": setFilterKey("since"),
      "backup:kind": setFilterKey("kind"),
      "backup:range": () => setFilter({ ...filter, since: "range" }),
      "backup:pick": (values) => setPicked([...picked.filter((id) => !found.some((c) => c.id === id)), ...(values ?? [])]),
      "backup:all": tickAll,
      "backup:none": () => setPicked([]),
      "backup:refresh": () => undefined,
      "backup:mode": (values) => {
        if (values?.[0]) setMode(values[0] as Mode);
        setTargets([]);
      },
      "backup:targets": (values) => setTargets(values ?? []),
      "backup:pickAll": () => setTargets([]),
      "backup:access": (values) => {
        if (!values?.[0]) return;
        setAccess(values[0] as typeof access);
        setAccessSaved(true);
      },
      "backup:create": () => {
        setManual(true);
        setNote(`${i("iconSucceed")} ${t("backup.menu.created", "Sauvegarde `{id}` créée.").replace("{id}", MANUAL_ID)}`);
      },
      backupChangesAll: tickAll,
      backupUndoDone: applyUndo,
      backupDeleted: () => {
        setManual(false);
        setNote(`${i("iconSucceed")} ${t("backup.menu.deleted", "Sauvegarde `{id}` supprimée.").replace("{id}", MANUAL_ID)}`);
      },
    },
  };
}
