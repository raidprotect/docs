---
title: Komandos žinutėmis
description: "Įjunkite RaidProtect komandas žinutėmis kaip Slash komandų papildymą, pasirinkite jų prefiksą ir taikykite joms Discord leidimus."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

## Prefiksas išjungtas (numatytasis) {#disabled}

Pagal numatytuosius nustatymus RaidProtect naudoja tik Slash komandas (`/`). Taip užtikrinamas intuityvus naudojimas, atitinkantis Discord standartus.

## Komandos žinutėmis (neprivaloma) {#activated}

Jei norite kai kurias komandas rašyti žinutėje, pasirinkite prefiksą, pavyzdžiui, `?`. Tada šias komandas galima naudoti su juo:

- [`?raidmode`](../features/raid-mode.md) ir [`?joinlock`](../features/join-lock.mdx)
- [`?ban`](../features/moderation.mdx#ban), [`?tempban`](../features/moderation.mdx#tempban), [`?softban`](../features/moderation.mdx#softban) ir [`?unban`](../features/moderation.mdx#unban)
- [`?kick`](../features/moderation.mdx#kick)
- [`?mute` | `?timeout` | `?tempmute`](../features/moderation.mdx#timeout) ir [`?unmute` | `?untimeout` | `?untempmute`](../features/moderation.mdx#untimeout)
- [`?jail`](../features/moderation.mdx#jail), [`?tempjail`](../features/moderation.mdx#tempjail) ir [`?unjail`](../features/moderation.mdx#unjail)
- [`?warn`](../features/moderation.mdx#warn)
- [`?slowmode` | `?slow`](../features/moderation.mdx#slowmode)
- [`?lock`](../features/channel-lock.md#lock) ir [`?unlock`](../features/channel-lock.md#unlock)
- [`?clear` | `?clean`](../features/moderation.mdx#clear)
- [`?nick` | `?nickname` | `?rename` | `?setnick`](../features/moderation.mdx#nick)
- [`?userinfo` | `?ui`](../features/utilities.mdx#userinfo), [`?serverinfo` | `?ginfo`](../features/utilities.mdx#serverinfo) ir [`?inviteinfo` | `?ii`](../features/utilities.mdx#inviteinfo)

## 💬 Prefikso pasirinkimas {#config}

1. Įvykdykite [komandą `/settings`](../setup.md#settings).
2. Skirtuke „**Bendra**“ paspauskite „**Keisti**“ šalia „**Komandos žinutėmis**“.
3. Pasirinkite prefiksą iš sąrašo (`?`, `!`, `>` arba `$`) arba įveskite savo laukelyje „**Pasirinktinis prefiksas**“ (daugiausia trys simboliai, turi pirmenybę prieš sąrašą). Pasirinkite „**Išjungta**“, kad komandos žinutėmis būtų išjungtos.
4. Pažymėkite „**Trynimas iškvietus**“, jei norite, kad RaidProtect ištrintų komandą turinčią žinutę, vos ją perskaitęs.

<SettingsModal name="prefix" />

:::note
Slash komandos (`/`) lieka prieinamos ir su prefiksu.
Venkite prefiksų, kuriuos jau naudoja kiti botai, kad išvengtumėte komandų konfliktų.
:::

## 🔒 Komandų leidimų taikymas {#permissions}

RaidProtect komandų leidimai nustatomi Discord: **Serverio nustatymai → Integracijos → RaidProtect**. Ten galite leisti arba uždrausti kiekvieną komandą pagal rolę, narį ar kanalą. Discord juos taiko tik Slash komandoms.

Kad jie būtų taikomi ir komandoms žinutėmis bei sankcijoms, siūlomoms meniu „**Skirti sankciją**“ (dešinysis pelės klavišas ant nario):

1. Įvykdykite [komandą `/settings`](../setup.md#settings).
2. Skirtuke „**Bendra**“ paspauskite „**Keisti**“ šalia „**Leidimai**“.
3. Pažymėkite „**Taikyti integracijų leidimus**“.

<SettingsModal name="permissions" />

Narys, kuriam leidžiama naudoti `/ban`, tada galės blokuoti per meniu „**Skirti sankciją**“, o narys, kuriam `/ban` uždrausta, nebegalės naudoti `?ban`. Parinktis pagal numatytuosius nustatymus išjungta.

:::warning
Discord meniu **Integracijos** pasiekiamas tik kompiuterio programoje ir žiniatinklyje, ne mobiliajame.
:::
