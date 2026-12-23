---
title: Preventivní slowmode
description: "Preventivní slowmode v RaidProtectu automaticky upravuje pomalý režim kanálů vašeho serveru Discord, aby byl tok zpráv přehledný."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

**Preventivní slowmode** v RaidProtectu, vyhrazený pro servery s [Premiem](/cs/premium), automaticky upravuje [pomalý režim](./moderation.mdx#slowmode) vašich kanálů tak, aby se udržel **tok zpráv** za minutu. Když se kanál rozjede (oznámení, živý přenos, příliv nových členů, začátek [raidu](/cs/learn/discord-raid)), pomalý režim zvýšíme. Když se uklidní, zase ho snížíme. Vaši moderátoři už nemusí chat hlídat a ladit ho ručně.

<PremiumCard only />

## ❓ Jak to funguje? {#working}

- **Tok zpráv**: pro každý regulovaný kanál zvolíte, kolik zpráv za minutu může dostávat (výchozí je 30). Nad tuto hodnotu se pomalý režim zvýší sám.
- **Meze**: pomalý režim zůstává vždy mezi **minimálním slowmodem** a **maximálním slowmodem**, které jste pro kanál nastavili.
- **Průběžné upravování**: pomalý režim upravujeme podle skutečného toku a zvýší se okamžitě, když se kanál rozjede.
- **Postupné snižování**: když se kanál uklidní, pomalý režim se postupně vrací k minimu.
- **Protokol auditu**: každá změna nese důvod „Automatický slowmode“.

## 🛠️ Nastavení preventivního slowmodu {#config}

### Přidat regulovaný kanál {#add}

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Ochrana**“.
3. Klikněte na „**Nastavit**“ vedle položky „**Preventivní slowmode**“.
4. Klikněte na „**Přidat**“ vedle volného slotu.
5. Vyberte kanál (textový kanál, kanál oznámení, hlasový kanál nebo pódium: pomalý režim hlasového kanálu reguluje jeho vestavěný textový kanál).

<Settings start="slowmode" />

**Limity:** 6 regulovaných kanálů na server.

:::warning Požadovaná oprávnění
RaidProtect musí mít v každém regulovaném kanálu oprávnění `Spravovat kanály`.
:::

### Nastavit kanál {#channel}

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Ochrana**“.
3. Klikněte na „**Nastavit**“ vedle položky „**Preventivní slowmode**“.
4. Klikněte na „**Upravit**“ vedle kanálu.
5. Zvolte „**Tok zpráv**“, „**Minimální slowmode**“ a „**Maximální slowmode**“.

<Settings start="slowmodeChannel" />

| Nastavení | Nabízené hodnoty | Výchozí |
|---|---|---|
| **Tok zpráv** | 5 až 120 zpráv za minutu | 30 zpráv / min |
| **Minimální slowmode** | 0 až 10 sekund | 0 sekund (žádné minimum) |
| **Maximální slowmode** | 5 sekund až 10 minut | 2 minuty |

Pro hodnotu, která v seznamu není, klikněte na „**Přizpůsobit**“ a zadejte vlastní hodnoty (například `40` zpráv za minutu, minimum `0s`, maximum `2m 30s`). Pomalý režim nemůže překročit 6 hodin, což je limit Discordu.

<SettingsModal name="slowmodeCustom" />

Na obrazovce kanálu můžete také:
- vypnout nebo znovu zapnout regulaci přepínačem vpravo nahoře. Vypnutím regulace se pomalý režim kanálu vrátí na 0;
- kliknutím na „**Použít na všechny regulované kanály**“ zkopírovat tato nastavení do všech regulovaných kanálů;
- kliknutím na „**Smazat**“ uvolnit slot.

## 🕒 Preventivní slowmode a příkaz /slowmode {#manual}

Pokud moderátor použije [příkaz `/slowmode`](./moderation.mdx#slowmode) v regulovaném kanálu, použije se jeho ruční hodnota a **automatická regulace se pro tento kanál vypne**. Upozorní na to zpráva. Chcete-li regulaci obnovit, znovu ji zapněte na obrazovce kanálu v `/settings`.

## Časté otázky {#faq}

### Jaký je rozdíl mezi preventivním slowmodem a anti-spamem?

[Anti-spam](./anti-spam.mdx) sankcionuje členy, kteří spamují. Preventivní slowmode nesankcionuje nikoho: zpomalí celý kanál, když je celkový tok příliš vysoký, aby diskuze zůstala přehledná.

### Kolik kanálů lze regulovat?

Až 6 kanálů na server, každý s vlastním tokem zpráv a mezemi.

### Je preventivní slowmode zdarma?

Ne, je vyhrazen pro servery s Premiem.

### Co se stane, když pomalý režim nastavím ručně?

Příkaz /slowmode použije vaši hodnotu a vypne automatickou regulaci tohoto kanálu. Můžete ji znovu zapnout v /settings, na záložce Ochrana, v části Preventivní slowmode.
