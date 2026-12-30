---
title: "Příkazy s prefixem na Discordu"
sidebar_label: Příkazy ve zprávách
description: "Napište ?ban nebo ?mute do kanálu Discordu: zapněte příkazy s prefixem v RaidProtectu, zvolte prefix a nastavte oprávnění."
keywords: ["vykřičník", "bez lomítka", "staré příkazy", "prefix"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Radši napíšete `?ban` do kanálu, než vyplňovat slash příkaz? RaidProtect na Discordu přijímá i příkazy s prefixem, které se v jeho nastavení nazývají **příkazy ve zprávách**.

<Anchor id="disabled" />Ve výchozím stavu jsou vypnuté a fungují jen slash příkazy (`/`). Ty zůstávají dostupné i s prefixem.

## <BotIcon name="Settings" />Výběr prefixu {#config}

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Na záložce „**Obecné**“ klikněte na „**Upravit**“ vedle položky „**Příkazy ve zprávách**“.
3. Vyberte prefix ze seznamu (`?`, `!`, `>` nebo `$`) nebo napište vlastní do pole „**Vlastní prefix**“ (nejvýše tři znaky, má přednost před seznamem).
4. Zaškrtněte „**Smazat po zadání**“, pokud chcete, aby RaidProtect smazal zprávu obsahující příkaz, jakmile ji přečte.

Chcete-li příkazy ve zprávách vypnout, zvolte ve stejném seznamu „**Vypnuto**“.

<SettingsModal name="prefix" />

:::tip
Nepoužívejte prefix, který už používá jiný bot na vašem serveru: jejich příkazy by se dostaly do konfliktu.
:::

## <BotIcon name="SupportsCommand" />Příkazy dostupné s prefixem {#activated}

Tabulka používá prefix `?`: nahraďte ho svým. [Pravidla zápisu](../commands.mdx#prefix) (pořadí možností, doba, důvod) najdete v seznamu příkazů.

| Příkaz | Další názvy |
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

## <BotIcon name="Key" />Uplatnění oprávnění příkazů {#permissions}

V Discordu vám **Nastavení serveru → Integrace → RaidProtect** umožňuje povolit nebo zakázat každý příkaz podle role, člena nebo kanálu. Discord však tato oprávnění uplatňuje jen na slash příkazy.

Možnost v RaidProtectu je rozšiřuje na příkazy ve zprávách a na sankce z nabídky „**Sankcionovat**“ (pravé tlačítko na členovi):

<SettingsPath to={['Obecné', 'Oprávnění']} />

Klikněte na „**Upravit**“ a zaškrtněte „**Uplatnit oprávnění z integrací**“.

<SettingsModal name="permissions" />

Člen, který smí používat `/ban`, pak bude moci banovat z nabídky „**Sankcionovat**“, a člen, kterému je `/ban` zakázán, už nebude moci použít `?ban`. Možnost je ve výchozím stavu vypnutá.

:::warning
Nabídka **Integrace** v Discordu je dostupná jen v aplikaci pro počítač a na webu, ne na mobilu.
:::

## Časté otázky {#faq}

### Jak napsat příkaz s prefixem na Discordu?

Napište prefix, název příkazu a pak jeho možnosti ve správném pořadí, bez jejich názvů. Například `?warn @člen znovu jsi porušil pravidlo 3 serveru`: vše za členem se stane důvodem.

### Jaký je rozdíl mezi slash příkazem a příkazem s prefixem?

U slash příkazu vám Discord nabídne každou možnost v rozhraní: nemusíte si nic pamatovat. Příkaz s prefixem se píše do běžné zprávy: musíte znát syntaxi, ale na klávesnici je rychlejší.

### Fungují s prefixem všechny příkazy RaidProtectu?

Ne, jen ty z [tabulky výše](#activated). Ostatní, například `/sanctions`, `/modview`, `/snipe` nebo `/audit`, se používají jen jako slash příkazy.
