import { useState } from "react";
import type { Component } from "../../types";
import { b, t, i, btn, text, sep, row, section, container, select, menu, gauge, type IconName } from "./kit";
import type { Part } from "./state";

/* Panneaux ouverts par une commande (bot 3.18.0) : /alt, /invites et /sanctions search. */

const alt = (key: string, message: string, values?: Record<string, string | number>) => b(`sanctions:messages.alt.${key}`, message, values);
const inv = (key: string, message: string, values?: Record<string, string | number>) => b(`antiraid:messages.invites.${key}`, message, values);
const san = (key: string, message: string, values?: Record<string, string | number>) => b(`sanctions:fields.${key}`, message, values);

/* --- /alt --- */

const ACCOUNTS: Record<string, string> = { Chaussette: "582749300512348171", Moufle: "731940285516472320", Bonnet: "904117362208735241" };

export function useAltPart(): Part {
  const [group, setGroup] = useState(Object.keys(ACCOUNTS));
  const [main, setMain] = useState("Chaussette");

  const state: Record<string, () => string> = {
    Chaussette: () => alt("statePresent", "Sur le serveur"),
    Moufle: () => alt("stateBanned", "Banni du serveur"),
    Bonnet: () => alt("stateAbsent", "Pas sur le serveur"),
  };
  const line = (name: string, isMain: boolean) =>
    `### @${name} \`${ACCOUNTS[name]}\`${isMain ? ` ${alt("main", "· compte principal")}` : ""}\n-# ${state[name]()}`;

  const panel = (): Component[] => {
    const linked = [main, ...group.filter((name) => name !== main)];
    return [
      container([
        text(`# ${i("iconLinks")} ${alt("title", "Comptes liés à {user}", { user: "@Chaussette" })}`),
        sep(),
        ...(linked.length > 1
          ? linked.map((name) =>
              section(
                line(name, name === main),
                menu(
                  ...(name === main ? [] : [[{ label: alt("menuSetMain", "Compte principal"), id: `alt:main:${name}` }]]),
                  [{ label: alt("menuUnlink", "Retirer du groupe"), id: `alt:unlink:${name}`, danger: true }]
                )
              )
            )
          : [text(line("Chaussette", false))]),
        sep(),
        row(
          btn({ label: b("common:navigation.back", "Retour"), emoji: "iconPreviousWhite", id: "alt:list" }),
          btn({ label: alt("groupCount", "Comptes du groupe : {count}", { count: linked.length > 1 ? linked.length : 1 }) }),
          btn({ label: alt("linkMember", "Lier un membre"), emoji: "iconPlusWhite", style: 1, id: group.length < 3 ? "alt:link" : undefined })
        ),
      ]),
    ];
  };

  const list = (): Component[] => [
    container([
      text(`## ${i("iconLinks")} ${alt("listTitle", "Comptes liés sur ce serveur ({count} groupes)", { count: 5 })}`),
      section(group.length > 1 ? [main, ...group.filter((n) => n !== main)].map((n) => `@${n}`).join(", ") : "@Chaussette", btn({ label: alt("manage", "Gérer"), emoji: "iconSettingsWhite", id: "alt:panel" })),
      ...["@Pantoufle, @Sabot", "@Mitaine, @Gant, @Bretelle", "@Casquette, @Beret", "@Cravate, @Ceinture"].map((accounts) =>
        section(accounts, btn({ label: alt("manage", "Gérer"), emoji: "iconSettingsWhite" }))
      ),
      sep(),
      row(btn({ label: alt("pairAccounts", "Lier des comptes"), emoji: "iconPlusWhite", style: 1 })),
    ]),
  ];

  const actions: Part["actions"] = { "alt:link": () => setGroup(Object.keys(ACCOUNTS)) };
  for (const name of Object.keys(ACCOUNTS)) {
    actions[`alt:main:${name}`] = () => setMain(name);
    actions[`alt:unlink:${name}`] = () => {
      const rest = group.filter((n) => n !== name);
      setGroup(rest);
      if (name === main) setMain(rest[0]);
    };
  }
  return { screens: { "alt:panel": panel, "alt:list": list }, actions };
}

/* --- /invites --- */

const CREATIONS = [4, 6, 3, 9, 5, 7, 12, 8, 6, 5, 14, 27, 19, 11, 8];
const INVITERS = [
  { user: "@Zallom (`@zallom`)", count: 38, uses: 845 },
  { user: "@Arthur (`@arthur`)", count: 56, uses: 612 },
  { user: "@Pantoufle (`@pantoufle`)", count: 17, uses: 98 },
];

export function useInvitesPart(locale: string): Part {
  const [sort, setSort] = useState<"invited" | "created">("invited");
  const stat = (key: string, message: string, values?: Record<string, string | number>) => inv(`panel.stats.${key}`, message, values);
  const percent = (value: number) => new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 }).format(value / 100);
  const day = (index: number) =>
    new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", timeZone: "UTC" }).format(Date.UTC(2026, 11, 18 - (CREATIONS.length - 1 - index)));

  const panel = (): Component[] => {
    const peak = Math.max(...CREATIONS);
    const chart = [3, 2, 1].map((level) => CREATIONS.map((n) => i(n >= Math.round((peak / 3) * level) ? "iconBarFilled" : "iconBarEmpty")).join(""));
    const inviters = [...INVITERS].sort((x, y) => (sort === "invited" ? y.uses - x.uses : y.count - x.count));
    const other = sort === "invited" ? "created" : "invited";
    return [
      container([
        section(inv("panel.title", "## {icon} Invitations du serveur", { icon: i("iconInvite") }), btn({ label: inv("panel.buttons.create", "Créer une invitation"), emoji: "iconCreateWhite", style: 1 })),
        text(
          [
            inv("panel.count", "**{count}** / {max} invitations", { count: 412, max: 1000 }),
            gauge(41),
            inv("panel.limit", "-# Discord n'accepte pas plus de {max} invitations par serveur : une fois ce nombre atteint, plus personne ne peut en créer.", { max: 1000 }),
          ].join("\n")
        ),
      ]),
      container([
        text(stat("title", "### {icon} Statistiques", { icon: i("iconStats") })),
        text(
          [
            stat("expiryTitle", "**Expiration**"),
            `${gauge(65)} ${stat("expiryGauge", "{percent} sans expiration", { percent: percent(65) })}`,
            `-# ${stat("expiryDetail", "**{permanent}** sans expiration · **{expiring}** avec expiration", { permanent: 268, expiring: 144 })} · ${stat("expiringSoon", "**{count}** expirent d'ici 24 heures", { count: 12 })}`,
            stat("usesTitle", "**Utilisations**"),
            `${gauge(58)} ${stat("usesGauge", "{percent} déjà utilisées", { percent: percent(58) })}`,
            `-# ${stat("usesDetail", "**{uses}** utilisations au total · **{unused}** jamais utilisées", { uses: 1867, unused: 175 })}`,
          ].join("\n")
        ),
        sep(),
        text(
          [
            stat("topUsedTitle", "{icon} **Les plus utilisées**", { icon: i("iconTrendingUp") }),
            stat("topUsed", "{rank}. `{code}` · **{uses}** utilisations · {user}", { rank: 1, code: "kX7mPq2", uses: 508, user: INVITERS[0].user }),
            stat("topUsed", "{rank}. `{code}` · **{uses}** utilisations · {user}", { rank: 2, code: "vB3nRt9", uses: 376, user: INVITERS[1].user }),
            stat("topUsedVanity", "{rank}. `{code}` · **{uses}** utilisations · URL personnalisée", { rank: 3, code: "explorateurs", uses: 215 }),
          ].join("\n")
        ),
        section(
          [
            sort === "invited"
              ? stat("topInvitersTitle.invited", "{icon} **Principaux créateurs** · par personnes invitées", { icon: i("iconAward") })
              : stat("topInvitersTitle.created", "{icon} **Principaux créateurs** · par invitations créées", { icon: i("iconAward") }),
            ...inviters.map(({ user, count, uses }, n) =>
              sort === "invited"
                ? stat("inviter.invited", "{rank}. {user} · **{uses}** personnes invitées ({count} invitations)", { rank: n + 1, user, count, uses })
                : stat("inviter.created", "{rank}. {user} · **{count}** invitations ({uses} personnes invitées)", { rank: n + 1, user, count, uses })
            ),
          ].join("\n"),
          btn({
            label: other === "invited" ? stat("sortBy.invited", "Par personnes invitées") : stat("sortBy.created", "Par invitations"),
            emoji: other === "invited" ? "iconMembers" : "iconInvite",
            id: "invites:sort",
          })
        ),
        sep(),
        text(
          [
            inv("panel.chart.title", "**Créations sur {days} jours** · {count} invitations", { days: CREATIONS.length, count: CREATIONS.reduce((sum, n) => sum + n, 0) }),
            ...chart,
            `-# ${inv("panel.chart.legend", "Du {from} au {to} · pic le {peak} ({count})", { from: day(0), to: day(CREATIONS.length - 1), peak: day(CREATIONS.indexOf(peak)), count: peak })}`,
            `-# ${inv("panel.chart.sourceAudit", "Invitations actives et supprimées : le journal d'audit de Discord couvre toute la période.")}`,
          ].join("\n")
        ),
      ]),
    ];
  };

  return { screens: { invites: panel }, actions: { "invites:sort": () => setSort(sort === "invited" ? "created" : "invited") } };
}

/* --- /sanctions search --- */

export function useSanctionsPart(locale: string): Part {
  const [shown, setShown] = useState<string | null>(null);
  const ago = (value: number, unit: Intl.RelativeTimeFormatUnit) => new Intl.RelativeTimeFormat(locale).format(value, unit);
  const capital = (word: string) => word.charAt(0).toLocaleUpperCase(locale) + word.slice(1);

  const sanctions: Array<{ id: string; icon: IconName; verb: string; at: string; until?: string; duration?: string; reason: string; mod: "zallom" | "arthur" | "bot" }> = [
    { id: "K4R7TX", icon: "iconSanctionsTIMEOUT", verb: san("TIMEOUT.verb", "timeout"), at: ago(-2, "hour"), until: ago(22, "hour"), duration: "1d", reason: t("sanctions.sample.ads", "Publicité répétée dans le salon général"), mod: "zallom" },
    { id: "9WQ2MB", icon: "iconSanctionsSOFTBAN", verb: san("SOFTBAN.verb", "softban"), at: ago(-6, "day"), reason: san("reasons.mention", "Spam de mentions"), mod: "bot" },
    { id: "H8D3ZC", icon: "iconSanctionsWARN", verb: san("WARN.verb", "averti"), at: ago(-7, "month"), reason: t("sanctions.sample.insults", "Insultes envers un autre membre"), mod: "arthur" },
  ];
  type Sanction = (typeof sanctions)[number];

  const sentence = ({ icon, verb, at, until, duration }: Sanction) => {
    const values = { emoji: i(icon), user: "", verb: capital(verb), createdAt: at };
    return (
      until && duration
        ? san("rowUntil", "{emoji} {user} {verb} {createdAt} jusqu'à {expireAt} (`{duration}`).", { ...values, expireAt: until, duration })
        : san("row", "{emoji} {user} {verb} {createdAt}.", values)
    ).replace(/ {2,}/g, " ");
  };
  const MOD = { zallom: "@Zallom", arthur: "@Arthur", bot: "@RaidProtect (Antispam)" };
  const person = (title: string, name: string, tag: string, id: string, avatar: string): Component => ({
    type: 9,
    components: [{ type: 10, content: `## ${title}\n@${name} (\`${tag}\`)\n${i("iconID")} \`${id}\`` }],
    accessory: { type: 11, media: { url: avatar } },
  });
  const publish = (id: string) => row(btn({ label: b("common:publish.button", "Rendre public"), emoji: "iconViewWhite", id }));

  const search = (): Component[] => {
    const open = sanctions.find((s) => s.id === shown);
    return [
      container([
        {
          type: 9,
          components: [
            { type: 10, content: `## ${i("iconSearch")} ${b("sanctions:name", "Sanctions")} (${capital(b("common:fields.user", "utilisateur"))})` },
            { type: 10, content: `@Chaussette\n-# ${i("iconSucceed")} ${b("common:fields.memberInGuild", "Membre du serveur")}` },
          ],
          accessory: { type: 11, media: { url: "/img/avatar/chaussette.webp" } },
        },
        section(`### ${san("filters.apply", "Appliquer des filtres")}`, btn({ emoji: "iconFilterWhite", style: 1 })),
        sep(),
        text(`\`3\` ${san("title", "Sanctions")} (\`3\` ${san("status.ACTIVE", "Active")})\n\`1\` ${san("TIMEOUT.title", "Timeout")} • \`1\` ${san("SOFTBAN.title", "Softban")} • \`1\` ${san("WARN.title", "Avertissement")}`),
        sep(),
        ...sanctions.flatMap((s) => [
          section(
            `${sentence(s)}\n> ${s.reason}\n-# ${i("iconID")} \`${s.id}\` ${i("iconSanctionStatusACTIVE")} • Mod : ${MOD[s.mod]}`,
            btn({ emoji: "iconViewWhite", id: `sanctions:${s.id}` })
          ),
          sep(),
        ]),
        row(
          btn({ emoji: "iconButtonFirst", disabled: true }),
          btn({ emoji: "iconButtonPrevious", disabled: true }),
          btn({ label: "1/1", style: 1, disabled: true }),
          btn({ emoji: "iconButtonNext", disabled: true }),
          btn({ emoji: "iconButtonLast", disabled: true })
        ),
      ]),
      ...(open ? [info(open)] : []),
    ];
  };

  const info = (s: Sanction): Component =>
    container([
      s.mod === "bot"
        ? section(`## ${san("hardTitleStatus", "Sanction `{id}` {status}", { id: s.id, status: i("iconSanctionStatusACTIVE") })}`, btn({ emoji: "iconTrashWhite", style: 4 }))
        : section(
            `## ${san("hardTitleStatus", "Sanction `{id}` {status}", { id: s.id, status: i("iconSanctionStatusACTIVE") })}`,
            menu(
              [{ label: b("common:actions.edit", "Modifier"), id: "sanctions:edit", emoji: "iconCustom" }],
              [{ label: b("common:actions.delete", "Supprimer"), id: "sanctions:delete", emoji: "iconTrash", danger: true }]
            )
          ),
      sep(),
      person(san("user", "Utilisateur :"), "Chaussette", "chaussette", ACCOUNTS.Chaussette, "/img/avatar/chaussette.webp"),
      sep(),
      text(`### ${sentence(s)}\n\`\`\`${s.reason}\`\`\``),
      sep(),
      s.mod === "bot"
        ? { type: 9, components: [{ type: 10, content: `## ${san("moderator", "Modérateur :")}\n${MOD.bot}` }], accessory: { type: 11, media: { url: "/img/logo.png" } } }
        : s.mod === "zallom"
          ? person(san("moderator", "Modérateur :"), "Zallom", "zallom", "214798000185426442", "/img/avatar/zallom.webp")
          : person(san("moderator", "Modérateur :"), "Arthur", "arthur", "398215407766241280", "/img/avatar/derrios.webp"),
      publish("sanctions:publish"),
    ]);

  return {
    screens: { "sanctions:search": search, "sanctions:info": () => [info(sanctions[0])] },
    actions: Object.fromEntries(sanctions.map((s) => [`sanctions:${s.id}`, () => setShown(shown === s.id ? null : s.id)])),
  };
}
