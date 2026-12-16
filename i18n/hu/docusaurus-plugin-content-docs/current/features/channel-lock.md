---
title: Csatorna zárolása
description: "A RaidProtect /lock parancsa egy pillanat alatt lezár egy csatornát, hogy ne lehessen üzenetet küldeni, ideiglenesen vagy a feloldásig."
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : egyelőre elrejtve */}

Néha szükség van arra, hogy ideiglenesen lezárj egy csatornát, hogy a felhasználók ne küldhessenek benne üzeneteket. A zárolási paranccsal ez gyerekjáték!

## 🔒 Csatorna zárolása {#lock}

Használd a parancsot: ```/lock [#channel] [duration] [reason] [--silent]```

Ez a parancs elveszi az **@everyone** szerepkörtől az üzenetküldés és a szálakban való üzenetküldés jogosultságát az érintett csatornában, így senki sem tud írni benne.

- Cseréld le a `[#channel]` részt a zárolandó csatorna megemlítésére vagy [azonosítójára](../guides/id.mdx). Csatorna nélkül azt a csatornát zároljuk, ahol a parancsot kiadod. Szöveges, hírcsatorna, hang-, fórum-, média- és színpadi csatornák, valamint kategóriák adhatók meg; a szálak nem.
- Cseréld le a `[reason]` részt annak megadására, hogy miért van zárolva a csatorna (pl. *chat takarítása*, *fontos bejelentés* stb.).
- Add hozzá a `--silent` kapcsolót, ha nem akarsz semmit bejelenteni a csatornában: csak te kapod meg a visszaigazolást.

:::info
Ugyanazt a csatornát csak 10 percenként egyszer lehet zárolni.
:::

### Kategória zárolása {#lock-category}

Egy kategória zárolása egyszerre zárolja az összes látható csatornáját is (a szálak kivételével), és a kategórián kiadott `/unlock` együtt oldja fel őket. Az a csatorna, amely már le van zárva az írás elől (szabályok, hírek), úgy marad, ahogy van, zároláskor és feloldáskor is. Amikor egy kategória ideiglenes zárolása lejár, egyetlen naplósor nevezi meg a kategóriát és a feloldott csatornák számát.

### Ideiglenes zárolás {#lock-duration}

A `[duration]` paraméterrel a **csatorna automatikusan feloldódik** a megadott idő után (pl. `15m`, `1h`, `2d`). Hasznos egy gyors lecsendesítéshez, anélkül, hogy emlékezned kellene a csatorna kézi feloldására. Az időtartam legfeljebb a szankciók maximális időtartama lehet.

## 🔓 Csatorna feloldása {#unlock}

Használd a parancsot: ```/unlock [#channel] [reason] [--silent]```

Ez a parancs visszaállítja az **@everyone** szerepkör üzenetküldési jogosultságait a zárolás előtti állapotra, így a felhasználók újra írhatnak. Cseréld le a `[reason]` részt annak megadására, hogy miért van feloldva a csatorna (pl. *a beszélgetés újranyílt*, *a bejelentés véget ért* stb.). A `--silent` kapcsolóval semmit sem jelentünk be a csatornában.

:::warning
Ahhoz, hogy a zárolás megfelelően működjön, egyetlen mindenki számára nyitott szerepkörnek sem lehet kifejezett jogosultsága az írásra ebben a csatornában. Ellenkező esetben az ilyen szerepkörű tagok továbbra is beszélgethetnek. A csapatod szerepköreihez beállított engedélyek viszont hasznosak: megőrzik a csapat szólásjogát egy `/lock` alatt, és az [audit](./audit.md) már nem jelzi őket feleslegesként.
:::
:::info
A `lock` és az `unlock` parancs [előtaggal is használható](../guides/prefix.md). Az „**Üzenetek kezelése**” jogosultságot igénylik. A RaidProtectnek a „**Csatornák kezelése**” és a „**Szerepkörök kezelése**” jogosultságra van szüksége a csatorna jogosultságainak módosításához.
:::

## ✏️ A lakat beállítása {#config}

Kiválaszthatod, hogy a zárolt csatornák nevébe kerüljön-e lakat: a `/lock` ilyenkor átnevezi a csatornát `🔒-csatorna-neve` alakra, az `/unlock` pedig eltávolítja az előtagot. Így a csatorna állapota közvetlenül a csatornalistában látszik. Ez a beállítás **alapértelmezés szerint ki van kapcsolva**.

A lakat be- vagy kikapcsolása:
1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Eszközök**” lapot.
3. Kattints a „**Bekapcsolás**” (vagy „**Kikapcsolás**”) gombra a „**Csatorna zárolása**” mellett. A gomb kapcsolóként működik, egyetlen kattintás elég.

<Settings start="home:utilities" />

:::info
Az átnevezéshez a „**Csatornák kezelése**” jogosultság szükséges.
:::

## Gyakori kérdések {#faq}

### Zárolhatok más csatornát is, mint amelyikben vagyok?

Igen, add meg a csatornát első argumentumként: `/lock #általános 30m Raid folyamatban`.

### Miért írhatnak még egyes tagok egy zárolt csatornában?

A zárolás csak az @everyone szerepkörtől veszi el a szót. Az a szerepkör, amelynek kifejezett jogosultsága van az íráshoz ebben a csatornában, megtartja azt.

### Hogyan adhatok lakatot a zárolt csatornák nevéhez?

A `/settings` Eszközök lapján kapcsold be a „Csatorna zárolása” beállítást. A beállítás alapértelmezés szerint ki van kapcsolva.
