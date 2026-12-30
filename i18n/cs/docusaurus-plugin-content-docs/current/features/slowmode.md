---
title: "Automatický slowmode na Discordu: zpomalení kanálu"
heading: "Preventivní slowmode: zpomalte rozjetý kanál"
sidebar_label: Preventivní slowmode
description: "Preventivní slowmode sám nastavuje pomalý režim kanálů na Discordu: zvýší ho, když zprávy chodí příliš rychle, a v klidu ho zase sníží."
keywords: ["pomalý režim", "slowmode", "zpomalit chat", "moc zpráv", "rychlý kanál"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Oznámení, živé vysílání, příliv nových členů nebo začátek [raidu](/learn/discord-raid) a kanál ubíhá příliš rychle na čtení. **Preventivní slowmode** RaidProtectu pak automaticky upraví [pomalý režim](./moderation.mdx#slowmode) vašich kanálů na Discordu: zvýší ho, když se kanál rozjede, a sníží, když se uklidní. Vaši moderátoři ho nemusí nastavovat ručně.

<PremiumCard only />

<InBrief>

- <BotIcon name="Time" />**K čemu slouží:** udržet kanál čitelný, když chodí mnoho zpráv, a nikoho přitom nesankcionovat.
- <BotIcon name="Filter" />**Výchozí nastavení:** 30 zpráv za minutu, s pomalým režimem od 0 sekund do 2 minut.
- <BotIcon name="Settings" />**Kde ho nastavit:** <SettingsPath to={['Ochrana', 'Preventivní slowmode']} />

</InBrief>

## <BotIcon name="Time" />Jak funguje preventivní slowmode? {#working}

Pevný pomalý režim obtěžuje všechny, když je v kanálu klid, a nemusí stačit, když se kanál rozjede. RaidProtect ho proto přizpůsobuje počtu skutečně odeslaných zpráv.

1. **Nastavíte tok zpráv.** Pro každý regulovaný kanál zvolíte, kolik zpráv za minutu smí dostat (výchozí je 30).
2. **Pomalý režim se zvýší.** Jakmile kanál tento tok překročí, hned prodloužíme prodlevu mezi dvěma zprávami stejného člena.
3. **Sníží se.** Když se kanál uklidní, pomalý režim se postupně vrací k minimu.

Pomalý režim vždy zůstává mezi **minimálním** a **maximálním slowmode**, které jste pro kanál nastavili. V protokolu auditu Discordu nese každá změna důvod „Automatický slowmode“.

## <BotIcon name="Settings" />Nastavení preventivního slowmode {#config}

### Přidat regulovaný kanál {#add}

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Ochrana**“.
3. Klikněte na „**Nastavit**“ vedle položky „**Preventivní slowmode**“.
4. Klikněte na „**Přidat**“ vedle volného slotu.
5. Vyberte kanál: textový, oznamovací, hlasový nebo stage.

<Settings start="slowmode" />

Na serveru můžete regulovat **6 kanálů**. U hlasového kanálu se pomalý režim použije na jeho vestavěný textový kanál.

:::warning Požadované oprávnění
RaidProtect musí mít v každém regulovaném kanálu oprávnění `Spravovat kanály`.
:::

### Nastavit kanál {#channel}

<SettingsPath to={['Ochrana', 'Preventivní slowmode']} />

Klikněte na „**Upravit**“ vedle kanálu a zvolte „**Tok zpráv**“, „**Minimální slowmode**“ a „**Maximální slowmode**“.

<Settings start="slowmodeChannel" />

| Nastavení | Nabízené hodnoty | Výchozí |
|---|---|---|
| **Tok zpráv** | 5 až 120 zpráv za minutu | 30 zpráv / min |
| **Minimální slowmode** | 0 až 10 sekund | 0 sekund (žádné minimum) |
| **Maximální slowmode** | 5 sekund až 10 minut | 2 minuty |

Pro hodnotu, která v seznamu není, klikněte na „**Přizpůsobit**“ a zadejte vlastní hodnoty (například `40` zpráv za minutu, minimum `0s`, maximum `2m 30s`). Pomalý režim nemůže překročit 6 hodin, což je limit Discordu.

<SettingsModal name="slowmodeCustom" />

Na obrazovce kanálu můžete také:

- **vypnout nebo znovu spustit regulaci** přepínačem vpravo nahoře. Po vypnutí se pomalý režim kanálu vrátí na 0;
- **zkopírovat tato nastavení** na všechny regulované kanály tlačítkem „**Použít na všechny regulované kanály**“;
- **uvolnit místo** tlačítkem „**Smazat**“.

## <BotIcon name="ChannelText" />Ruční nastavení pomalého režimu pomocí /slowmode {#manual}

Pokud moderátor použije [příkaz `/slowmode`](./moderation.mdx#slowmode) na regulovaném kanálu, jeho hodnota se použije a **automatická regulace se pro tento kanál vypne**. Upozorní na to zpráva. Znovu ji zapnete na obrazovce kanálu v `/settings`.

## Časté otázky {#faq}

### Jak nastavit automatický slowmode na Discordu?

Na serveru [Premium](/premium) otevřete `/settings`, záložku „**Ochrana**“, pak „**Preventivní slowmode**“ a [přidejte kanál](#add). RaidProtect pak upravuje pomalý režim podle počtu zpráv za minutu.

### Je preventivní slowmode zdarma?

Ne, je vyhrazen pro servery [Premium](/premium). Netýká se ho [příkaz `/slowmode`](./moderation.mdx#slowmode), který nastavuje pomalý režim kanálu ručně.

### Jaký je maximální slowmode na Discordu?

6 hodin mezi dvěma zprávami: to je limit Discordu. U preventivního slowmode si maximum každého kanálu volíte sami, výchozí jsou 2 minuty.

### Jaký je rozdíl mezi preventivním slowmode a anti-spamem?

[Anti-spam](./anti-spam.mdx) sankcionuje členy, kteří spamují. Preventivní slowmode nesankcionuje nikoho: zpomalí celý kanál, když je celkový tok příliš vysoký, aby diskuze zůstala přehledná.

### Kolik kanálů lze regulovat?

Až 6 kanálů na server, každý s vlastním tokem zpráv, minimem a maximem.

### Co se stane, když nastavím pomalý režim ručně?

Příkaz `/slowmode` použije vaši hodnotu a automatickou regulaci tohoto kanálu vypne. Znovu ji zapnete v `/settings`, záložka „**Ochrana**“, „**Preventivní slowmode**“.
