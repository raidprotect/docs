---
title: "Komandos su prefiksu Discord"
sidebar_label: Komandos žinutėmis
description: "Rašykite ?ban ar ?mute Discord kanale: įjunkite RaidProtect komandas su prefiksu, pasirinkite prefiksą ir nustatykite leidimus."
keywords: ["šauktukas", "be slash", "senos komandos", "prefiksas"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Norite kanale rašyti `?ban`, o ne pildyti slash komandą? RaidProtect Discord serveryje palaiko ir komandas su prefiksu, nustatymuose vadinamas **komandomis žinutėmis**.

<Anchor id="disabled" />Pagal numatytuosius nustatymus jos išjungtos ir veikia tik slash komandos (`/`). Jos lieka prieinamos ir su prefiksu.

## <BotIcon name="Settings" />Prefikso pasirinkimas {#config}

1. Įvykdykite [komandą `/settings`](../setup.md#settings).
2. Skirtuke „**Bendra**“ paspauskite „**Keisti**“ šalia „**Komandos žinutėmis**“.
3. Pasirinkite prefiksą iš sąrašo (`?`, `!`, `>` arba `$`) arba įveskite savo laukelyje „**Pasirinktinis prefiksas**“ (daugiausia trys simboliai, turi pirmenybę prieš sąrašą).
4. Pažymėkite „**Trynimas iškvietus**“, jei norite, kad RaidProtect ištrintų komandą turinčią žinutę, vos ją perskaitęs.

Kad išjungtumėte komandas žinutėmis, tame pačiame sąraše pasirinkite „**Išjungta**“.

<SettingsModal name="prefix" />

:::tip
Venkite prefiksų, kuriuos jau naudoja kitas Jūsų serverio botas: jų komandos konfliktuotų.
:::

## <BotIcon name="SupportsCommand" />Komandos, veikiančios su prefiksu {#activated}

Lentelėje naudojamas prefiksas `?`: pakeiskite jį savuoju. [Rašymo taisyklės](../commands.mdx#prefix) (parinkčių tvarka, trukmė, priežastis) pateiktos komandų sąraše.

| Komanda | Kiti pavadinimai |
|---|---|
| [`?raidmode`](../features/raid-mode.md) | |
| [`?joinlock`](../features/join-lock.mdx) | |
| [`?ban`](../features/moderation.mdx#ban) | |
| [`?tempban`](../features/moderation.mdx#tempban) | |
| [`?softban`](../features/moderation.mdx#softban) | |
| [`?unban`](../features/moderation.mdx#unban) | |
| [`?kick`](../features/moderation.mdx#kick) | |
| [`?mute`](../features/moderation.mdx#timeout) | `?timeout`, `?tempmute` |
| [`?unmute`](../features/moderation.mdx#untimeout) | `?untimeout`, `?untempmute` |
| [`?jail`](../features/moderation.mdx#jail) | |
| [`?tempjail`](../features/moderation.mdx#tempjail) | |
| [`?unjail`](../features/moderation.mdx#unjail) | |
| [`?warn`](../features/moderation.mdx#warn) | |
| [`?slowmode`](../features/moderation.mdx#slowmode) | `?slow` |
| [`?lock`](../features/channel-lock.md#lock) | |
| [`?unlock`](../features/channel-lock.md#unlock) | |
| [`?clear`](../features/moderation.mdx#clear) | `?clean` |
| [`?nick`](../features/moderation.mdx#nick) | `?nickname`, `?rename`, `?setnick` |
| [`?userinfo`](../features/utilities.mdx#userinfo) | `?ui` |
| [`?serverinfo`](../features/utilities.mdx#serverinfo) | `?ginfo` |
| [`?inviteinfo`](../features/utilities.mdx#inviteinfo) | `?ii` |

## <BotIcon name="Key" />Komandų leidimų taikymas {#permissions}

Discord **Serverio nustatymai → Integracijos → RaidProtect** leidžia leisti ar drausti kiekvieną komandą pagal rolę, narį ar kanalą. Tačiau Discord šiuos leidimus taiko tik slash komandoms.

RaidProtect parinktis juos išplečia komandoms žinutėmis ir sankcijoms iš meniu „**Skirti sankciją**“ (dešinysis pelės klavišas ant nario):

<SettingsPath to={['Bendra', 'Leidimai']} />

Paspauskite „**Keisti**“, tada pažymėkite „**Taikyti integracijų leidimus**“.

<SettingsModal name="permissions" />

Narys, kuriam leidžiama naudoti `/ban`, tada galės blokuoti per meniu „**Skirti sankciją**“, o narys, kuriam `/ban` uždrausta, nebegalės naudoti `?ban`. Parinktis pagal numatytuosius nustatymus išjungta.

:::warning
Discord meniu **Integracijos** pasiekiamas tik kompiuterio programoje ir žiniatinklyje, ne mobiliajame.
:::

## Dažniausiai užduodami klausimai {#faq}

### Kaip parašyti komandą su prefiksu Discord?

Įveskite prefiksą, komandos pavadinimą, tada parinktis eilės tvarka, be jų pavadinimų. Pavyzdžiui, `?warn @narys vėl pažeidei serverio 3 taisyklę`: viskas po nario tampa priežastimi.

### Kuo skiriasi slash komanda nuo komandos su prefiksu?

Naudojant slash komandą, Discord kiekvieną parinktį pasiūlo sąsajoje: nieko įsiminti nereikia. Komanda su prefiksu rašoma įprastoje žinutėje: reikia žinoti sintaksę, bet klaviatūra ji greitesnė.

### Ar visos RaidProtect komandos veikia su prefiksu?

Ne, tik [lentelėje aukščiau](#activated) esančios. Kitos, pavyzdžiui, `/sanctions`, `/modview`, `/snipe` ar `/audit`, naudojamos tik kaip slash komandos.
