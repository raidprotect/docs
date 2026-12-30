import type { Component } from "../../types";
import type { ModalData } from "../../Modal";
import { t, i, btn, text, sep, row, container, select, COLORS } from "./kit";
import type { Part } from "./state";

/* Personnaliser (pied de /settings, premium). */

export function extrasPart(): Part {
  const customize = (): Component[] => [
    container([text(`${i("iconPremium")} ${t("customize.notice", "La personnalisation du bot nécessite le premium.")}`)], COLORS.warn),
    container([
      { type: 9, components: [{ type: 10, content: `## RaidProtect\n-# ${t("customize.bio1", "Des fonctionnalités de modération et de sécurité avancées,")}\n-# ${t("customize.bio2", "propulsées par RaidProtect.")}` }], accessory: { type: 11, media: { url: "/img/logo.png" } } },
      row(
        btn({ label: t("customize.edit", "Éditer"), style: 1, emoji: "iconCreateWhite", id: "modal:customize" }),
        btn({ label: t("customize.reset", "Remettre à Zéro"), style: 4, emoji: "iconResetWhite" })
      ),
      sep(),
      text(`## ${t("customize.displayName", "Nom affiché")}`),
      select("", [
        { label: "gg sans (Default)", emoji: "fontGGsans", default: true },
        { label: "Tempo", emoji: "fontTempo" },
        { label: "Sakura", emoji: "fontSakura" },
        { label: "Jellybean", emoji: "fontJellybean" },
        { label: "Modern", emoji: "fontModern" },
        { label: "Medieval", emoji: "fontMedieval" },
        { label: "8Bit", emoji: "font8Bit" },
        { label: "Vampyre", emoji: "fontVampyre" },
      ]),
      select("", [
        { label: "Solid (Default)", emoji: "effectSolid", default: true },
        { label: "Neon", emoji: "effectNeon" },
        { label: "Toon", emoji: "effectToon" },
        { label: "Pop", emoji: "effectPop" },
      ]),
      select(t("customize.colors", "Couleurs"), [
        { label: t("customize.default", "Défaut"), emoji: "iconReset" },
        { label: t("color.red", "Rouge"), emoji: "colorRedProtect" },
        { label: t("color.orange", "Orange"), emoji: "colorOrangeProtect" },
        { label: t("color.yellow", "Jaune"), emoji: "colorYellowProtect" },
        { label: t("color.green", "Vert"), emoji: "colorGreenProtect" },
        { label: t("color.blue", "Bleu"), emoji: "colorBlueProtect" },
        { label: "Indigo", emoji: "colorIndigoProtect" },
        { label: t("color.purple", "Violet"), emoji: "colorPurpleProtect" },
      ]),
      row(
        btn({ label: t("customize.save", "Sauvegarder"), style: 3, emoji: "iconSucceed", disabled: true }),
        btn({ label: t("customize.reset", "Remettre à Zéro"), style: 4, emoji: "iconResetWhite", disabled: true })
      ),
      sep(),
      row(btn({ label: t("back", "Retour"), emoji: "iconPreviousWhite", id: "home:general" })),
    ]),
  ];

  const modals: Record<string, () => ModalData> = {
    customize: () => ({
      title: t("customize.modalTitle", "Personnaliser le bot"),
      items: [
        { type: "field", label: t("customize.nick", "Pseudo du bot"), input: { kind: "text", value: "RaidProtect" } },
        { type: "field", label: t("customize.avatar", "Avatar du bot"), input: { kind: "file", max: 1 } },
        { type: "field", label: t("customize.banner", "Bannière du bot"), input: { kind: "file", max: 1 } },
      ],
    }),
  };

  return { screens: { customize }, modals };
}

