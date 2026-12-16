---
title: Příkazy ve zprávách
description: "Zapněte příkazy ve zprávách RaidProtectu jako doplněk slash příkazů, zvolte jejich prefix a uplatněte na ně oprávnění z Discordu."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

## Prefix vypnutý (výchozí) {#disabled}

RaidProtect ve výchozím stavu používá jen slash příkazy (`/`). To zaručuje intuitivní používání v souladu se standardy Discordu.

## Příkazy ve zprávách (volitelné) {#activated}

Pokud některé příkazy raději píšete do zprávy, zvolte prefix, například `?`. Tyto příkazy pak lze s ním používat:

- [`?raidmode`](../features/raid-mode.md) a [`?joinlock`](../features/join-lock.mdx)
- [`?ban`](../features/moderation.mdx#ban), [`?tempban`](../features/moderation.mdx#tempban), [`?softban`](../features/moderation.mdx#softban) a [`?unban`](../features/moderation.mdx#unban)
- [`?kick`](../features/moderation.mdx#kick)
- [`?mute` | `?timeout` | `?tempmute`](../features/moderation.mdx#timeout) a [`?unmute` | `?untimeout` | `?untempmute`](../features/moderation.mdx#untimeout)
- [`?jail`](../features/moderation.mdx#jail), [`?tempjail`](../features/moderation.mdx#tempjail) a [`?unjail`](../features/moderation.mdx#unjail)
- [`?warn`](../features/moderation.mdx#warn)
- [`?slowmode` | `?slow`](../features/moderation.mdx#slowmode)
- [`?lock`](../features/channel-lock.md#lock) a [`?unlock`](../features/channel-lock.md#unlock)
- [`?clear` | `?clean`](../features/moderation.mdx#clear)
- [`?nick` | `?nickname` | `?rename` | `?setnick`](../features/moderation.mdx#nick)
- [`?userinfo` | `?ui`](../features/utilities.mdx#userinfo), [`?serverinfo` | `?ginfo`](../features/utilities.mdx#serverinfo) a [`?inviteinfo` | `?ii`](../features/utilities.mdx#inviteinfo)

## 💬 Volba prefixu {#config}

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Na záložce „**Obecné**“ klikněte na „**Upravit**“ vedle položky „**Příkazy ve zprávách**“.
3. Vyberte prefix ze seznamu (`?`, `!`, `>` nebo `$`) nebo zadejte vlastní v poli „**Vlastní prefix**“ (nejvýše tři znaky, má přednost před seznamem). Zvolte „**Vypnuto**“, chcete-li příkazy ve zprávách vypnout.
4. Zaškrtněte „**Smazat po zadání**“, pokud chcete, aby RaidProtect smazal zprávu obsahující příkaz, jakmile ji přečte.

<SettingsModal name="prefix" />

:::note
Slash příkazy (`/`) zůstávají dostupné i s prefixem.
Vyhněte se prefixům, které už používají jiní boti, abyste předešli konfliktům příkazů.
:::

## 🔒 Uplatnění oprávnění příkazů {#permissions}

Oprávnění příkazů RaidProtectu se nastavují v Discordu: **Nastavení serveru → Integrace → RaidProtect**. Můžete tam každý příkaz povolit nebo zakázat podle role, člena nebo kanálu. Discord je uplatňuje jen na slash příkazy.

Aby se uplatnila i na příkazy ve zprávách a na sankce nabízené v nabídce „**Sankcionovat**“ (kliknutí pravým tlačítkem na člena):

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Na záložce „**Obecné**“ klikněte na „**Upravit**“ vedle položky „**Oprávnění**“.
3. Zaškrtněte „**Uplatnit oprávnění z integrací**“.

<SettingsModal name="permissions" />

Člen, který smí používat `/ban`, pak bude moci banovat z nabídky „**Sankcionovat**“, a člen, kterému je `/ban` zakázán, už nebude moci použít `?ban`. Možnost je ve výchozím stavu vypnutá.

:::warning
Nabídka **Integrace** v Discordu je dostupná jen v aplikaci pro počítač a na webu, ne na mobilu.
:::
