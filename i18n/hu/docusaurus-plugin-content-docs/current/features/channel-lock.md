---
title: "Discord csatorna zárolása: /lock és /unlock parancs"
heading: "Csatorna vagy kategória zárolása"
sidebar_label: Csatornazárolás
description: "Zárolj egy Discord csatornát vagy egy egész kategóriát a /lock paranccsal: senki sem írhat, a megadott ideig vagy az /unlock-ig."
keywords: ["írás letiltása", "csatorna lezárása", "csatorna bezárása", "lock", "unlock", "zárolás"]
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : egyelőre elrejtve */}

Elfajuló vita, spam, egy bejelentés, amelynek láthatónak kell maradnia? A `/lock` paranccsal zárolhatsz egy Discord csatornát: a tagok továbbra is olvashatják, de írni már nem tudnak. Az `/unlock` paranccsal nyílik újra, vagy magától, a megadott idő után.

<InBrief>

- <BotIcon name="Locking" />**Mire jó:** megakadályozza, hogy a tagok írjanak egy csatornában vagy kategóriában, amíg helyreáll a nyugalom.
- <BotIcon name="Time" />**Alapértelmezés:** a csatorna az `/unlock`-ig zárolva marad, hacsak nem adsz meg időtartamot.
- <BotIcon name="SupportsCommand" />**A parancsok:** `/lock` és `/unlock`

</InBrief>

## <BotIcon name="Locking" />Csatorna zárolása {#lock}

<Command name="/lock [#channel] [duration] [reason] [--silent]" />

A RaidProtect elveszi az `@everyone` szerepkörtől az üzenetküldés jogát a csatornában és a szálaiban.

- **`[#channel]`**: a csatorna megemlítése vagy [azonosítója](../guides/id.mdx). Csatorna nélkül azt zároljuk, ahol a parancsot kiadod.
- **`[duration]`**: a csatorna ennyi idő után [magától feloldódik](#lock-duration).
- **`[reason]`**: miért van zárolva a csatorna (*csevegés takarítása*, *fontos bejelentés*…).
- **`--silent`**: a csatornában semmit sem jelentünk be, a visszaigazolást csak te kapod meg.

A parancs elfogad szöveges, hirdetési, hang-, fórum-, média- és színpadi csatornákat, valamint kategóriákat, de szálakat nem. Ugyanazt a csatornát csak 10 percenként egyszer lehet zárolni.

:::warning
A `/lock` csak az `@everyone` szerepkörre hat. Ha egy olyan szerepkör, amellyel mindenki rendelkezik, kifejezetten írhat ebben a csatornában, a tagjai továbbra is beszélgethetnek: vedd el tőle ezt a jogosultságot.

A csapatod szerepköreinél viszont ez a jogosultság hasznos: a csapat a `/lock` alatt is megtartja a szót. Az [audit](./audit.md) már nem jelzi feleslegesként.
:::

### Ideiglenes zárolás {#lock-duration}

Adj meg egy `[duration]` értéket, például `15m`, `1h` vagy `2d`, és a RaidProtect **automatikusan feloldja a csatornát**. Nem kell rá gondolnod. Az időtartam nem haladhatja meg a szankciók maximális időtartamát.

### Kategória zárolása {#lock-category}

Add meg a csatorna helyett egy kategóriát: az összes látható csatornája (a szálak kivételével) egyszerre zárolódik, és a kategórián kiadott `/unlock` együtt oldja fel őket.

Az írásra már zárt csatornát (szabályok, bejelentések) békén hagyjuk, zároláskor és feloldáskor is. Amikor egy kategória ideiglenes zárolása lejár, egyetlen naplósor nevezi meg a kategóriát és a feloldott csatornák számát.

## <BotIcon name="Key" />Csatorna feloldása {#unlock}

<Command name="/unlock [#channel] [reason] [--silent]" />

A RaidProtect visszaadja az `@everyone` szerepkörnek az üzenetküldési jogosultságokat úgy, ahogy a zárolás előtt voltak. Megadhatsz egy `[reason]` értéket (*beszélgetés újranyitva*, *bejelentés lezárult*…). A `--silent` kapcsolóval a csatornában semmit sem jelentünk be.

A `/lock` és az `/unlock` [előtaggal is használható](../guides/prefix.md). A csatorna jogosultságainak módosításához a RaidProtectnek a „**Csatornák kezelése**” és a „**Szerepkörök kezelése**” jogosultságra van szüksége.

## <BotIcon name="Settings" />Lakat megjelenítése a csatorna nevében {#config}

Ezzel a beállítással a `/lock` átnevezi a csatornát `🔒-csatorna-neve` névre, az `/unlock` pedig leveszi a lakatot. A tagjaid közvetlenül a listában látják a csatorna állapotát. **Alapértelmezés szerint ki van kapcsolva**.

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Eszközök**” lapot.
3. Kattints a „**Bekapcsolás**” (vagy a „**Kikapcsolás**”) gombra a „**Csatorna zárolása**” mellett.

<Settings start="home:utilities" />

Az átnevezéshez a „**Csatornák kezelése**” jogosultság szükséges.

## Gyakori kérdések {#faq}

### Hogyan zárolhatok le egy csatornát a Discordon?

Írd be a `/lock` parancsot a zárolandó csatornába, vagy a `/lock #csatorna` parancsot egy másik csatornából. A tagok addig nem írhatnak benne, amíg ki nem adod az `/unlock` parancsot. Az „**Üzenetek kezelése**” jogosultság szükséges hozzá.

### Hogyan zárolhatok egy Discord csatornát ideiglenesen?

Adj időtartamot a parancshoz, például `/lock #általános 1h`. A RaidProtect a végén magától feloldja a csatornát.

### Zárolhatok más csatornát is, nem csak azt, ahol éppen vagyok?

Igen, add meg a csatornát első argumentumként: `/lock #általános 30m Raid folyamatban`.

### Hogyan zárolhatok egyszerre több csatornát?

Tedd őket egy kategóriába, és zároljd a kategóriát a `/lock` paranccsal: az összes látható csatornája egyszerre zárolódik. Ha egy támadás alatt az egész szerveren el akarod vágni a szót, inkább állítsd a [DISCON](./discon.md) 1. szintre.

### Miért írhatnak még egyes tagok egy zárolt csatornában?

A zárolás csak az `@everyone` szerepkörtől veszi el a szót. Az a szerepkör, amelynek kifejezett jogosultsága van az íráshoz ebben a csatornában, megtartja azt.

### Hogyan tehetek lakatot a zárolt csatornák nevébe?

A `/settings` Eszközök lapján kapcsold be a „Csatorna zárolása” beállítást. A beállítás alapértelmezés szerint ki van kapcsolva.
