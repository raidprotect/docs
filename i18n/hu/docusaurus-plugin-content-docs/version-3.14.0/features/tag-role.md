---
title: Szervercímke szerepkör
description: "A RaidProtect Szervercímke szerepköre automatikusan szerepkört ad azoknak a tagoknak, akik viselik a Discord-szervered címkéjét, és jutalmazza az elkötelezettségüket."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

<TagRoleConceptMockup />

A Szervercímke szerepkörrel automatikusan szerepkört adhatsz azoknak a tagoknak, akik hozzáadják [a szervered címkéjét](https://support.discord.com/hc/en-us/articles/31444248479639) a Discord-profiljukhoz. Ha szerepkört adsz ezeknek a tagoknak, értékeled az elkötelezettségüket, és arra ösztönzöd őket, hogy aktívan képviseljék a szervered. Egyszerű, mégis hatékony módja annak, hogy erősítsd a közösségi identitást, és jutalmazd a közösséged leghűségesebb nagyköveteit.

## ❓ A Szervercímke szerepkör működése {#working}

A működés egyszerű. Amint egy tag hozzáadja a szerver címkéjét a Discord-profiljához, a RaidProtect automatikusan egy meghatározott szerepkört ad neki.
Ha a tag eltávolítja a címkét, a szerepkört is elveszti.

A változást a tag profiljának következő frissítésekor észleljük (becenév, avatar, borító, szerepkörök, címke…).

:::info
Ha a címke nincs bekapcsolva, vagy a szervered még nem rendelkezik a funkcióval, a Szervercímke szerepkörnek nincs hatása.
:::

## 🎖️ A Szervercímke szerepkör beállítása {#config}

A beállítás néhány kattintással elvégezhető:
1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Eszközök**” lapot.
3. Kattints a „**Beállítás**” gombra a „**Szervercímke szerepkör**” mellett.
4. Válassz ki egy meglévő szerepkört a választóval, vagy kattints a „**Hozz létre egyet nekem**” gombra: egy `Tag` szerepkört hozunk létre, jogosultságok nélkül.
5. A Szervercímke szerepkört bármikor kikapcsolhatod a „**Visszaállítás**” gombra kattintva.

A Szervercímke szerepkör minden beállításváltozása bekerül a szerver naplóiba.

<Settings start="tagrole" />

:::tip
A tagok a profiljuk következő módosításakor kapják meg a szerepkört (becenév, avatar, borító, szerepkörök, címke…).
:::

### A /tagrole parancs {#command}

Használd a parancsot: ```/tagrole```

Közvetlenül megnyitja a Szervercímke szerepkör beállítási képernyőjét, a `/settings` megkerülésével. A „**Szerepkörök kezelése**” jogosultsággal rendelkező tagoknak van fenntartva.

### Elutasított szerepkörök {#refused-roles}

A Szervercímke szerepkört automatikusan megkapja bármelyik tag, ezért elutasítjuk azokat a szerepköröket, amelyek gondot okozhatnak.

- **A RaidProtect által már használt szerepkör**: jail szerepkör, némítási szerepkör, a captcha ellenőrzési szerepköre vagy automatikus szerepkör.
- **Kezelt szerepkör**, amelyet egy alkalmazás vagy a szerverboost kezel: a Discord tiltja a kézi kiosztását. Hozz létre helyette egy hagyományos szerepkört.
- **A RaidProtect szerepköre fölött lévő szerepkör**: húzd a RaidProtect szerepkörét fölé a **Szerverbeállítások > Szerepkörök** menüben.
- **A legmagasabb szerepköröd fölött lévő szerepkör** (a szerver tulajdonosát kivéve).
- **Érzékeny jogosultságokkal rendelkező szerepkör**: Adminisztrátor, Tagok kitiltása, Tagok kirúgása, Szerver kezelése, valamint a csatornák, üzenetek, szerepkörök, webhookok, kifejezések, események vagy szálak kezelése.

### Figyelmeztető keretek {#warnings}

A beállítási képernyő figyelmeztet, ha a Szervercímke szerepkör nem tud működni:

- **Hiányzó jogosultság**: a RaidProtectnek szüksége van a „**Szerepkörök kezelése**” jogosultságra. A `/settings` Eszközök lapján a „**Szervercímke szerepkör**” mellett is megjelenik egy ⚠️ figyelmeztetés.
- **A szervercímke nincs bekapcsolva**: a szervered nem kapcsolta be a [Szervercímke](https://support.discord.com/hc/en-us/articles/31444248479639) funkciót, ezért a Szervercímke szerepkörnek egyelőre nincs hatása.

A javítás után kattints a „**Frissítés**” gombra az újbóli ellenőrzéshez.

## 🪜 Szintek {#tiers}

A szintek jutalmazzák azokat a tagokat, akik megtartják a szerver címkéjét: az általad választott viselési idő után további szerepköröket kapnak.

A beállításhoz használd a `/tagrole` parancsot (vagy nyisd meg a Szervercímke szerepkört a `/settings` alatt), majd nyisd meg a „**Szintek**” sort.

- **A címke szerepköre**: az első szint, amelyet a tag a címke megjelenítésétől kezdve megkap.
- **További szintek**: adj hozzá egy szerepkört a választóban, majd válaszd ki a viselési idejét a „**Viselési idők módosítása**” gombbal. A `0` azonnal megadja a szerepkört, amint a tag kiteszi a címkét. Egyébként írj be egy időtartamot a `m` (perc), `h` (óra), `d` (nap), `w` (hét), `mo` (hónap) vagy `y` (év) egységekkel, legfeljebb 1 évig (példák: `1h`, `7d`, `1mo`). Ha egy szerepkört kiveszel a választóból, a szintje megszűnik.
- **Összeadódó vagy lecserélődő szintek**: a tag minden elért szintet megtart, vagy csak a legmagasabbat. A címke szerepkörét mindkét esetben viseli.
- **Türelmi idő**: ha a tag ennek az időnek a vége előtt visszateszi a címkét, megtartja a szerepköreit és a régiségét. Különben elveszíti az összes szintszerepkört, és előlről kezdi. Lehetséges értékek: nincs, 30 másodperc, 1, 5, 15 vagy 30 perc, 1 óra.
- <span className="badge-premium">Premium</span> **Szintek bejelentése**: egy üzenet a választott csatornában, amely megemlíti a tagot, amikor szintet lép. Az üzenet személyre szabható olyan változókkal, mint a `{user.mention}`, a `{role.mention}` vagy a `{duration}`.

| | Ingyenes | Premium |
|---|---|---|
| Szintek a címke szerepköre mellett | 1 | 4 |
| Türelmi idő | Legfeljebb 1 perc | Legfeljebb 1 óra |
| Szintek bejelentése | ❌ | ✅ |

Az ingyenes határ fölötti szinteket megtartja a rendszer, ha a szerver elveszíti a Premiumot, de a visszatértéig nem érvényesülnek: a képernyő jelzi az érintett szintet.

Az a tag, aki már rendelkezik a címke szerepkörével, amikor bekapcsolod a szinteket, **30 nap kölcsönzött régiséget** kap: úgy számítjuk, mintha 30 napja viselné a címkét.

A képernyő arra is figyelmeztet, ha egy szintszerepkört nem lehet megadni: a szerepkör a Discordon **törölve** lett (töröld ezt a szintet), **alkalmazás által kezelt** vagy a szerver boostja által kezelt szerepkör, a **RaidProtect szerepköre fölötti** szerepkör, vagy hiányzik a „**Szerepkörök kezelése**” jogosultság.

### A tag régisége {#seniority}

A régiség attól a pillanattól számít, amikor a RaidProtect a tagot a címkével látja. Aki elhagyja a szervert, elveszíti.

A „**Tag régisége**” gomb kézzel állítja be ezt a régiséget: válaszd ki a tagot, és hogy mióta jeleníti meg a címkét (a `0` újrakezdi a mostani pillanattól). Megkapja a régisége által elért szinteket, a többit pedig elveszíti. A tagnak a szerver címkéjét kell megjelenítenie.

:::info
Ha a RaidProtect már nem tudja megadni a címke szerepkörét (elvett „**Szerepkörök kezelése**” jogosultság, a sajátja fölé helyezett szerepkör, vagy olyan szerepkör, amely moderációs jogosultságot kapott), a Szervercímke szerepkör szünetel: a beállítása megmarad, a képernyő és a naplóid megmondják, miért, és a probléma megoldása után magától újraindul. Ha a szerepkört törölték, válassz másikat. A törölt szint a már birtokló tagoknál megmarad: szükség esetén vedd le a szerepkört a Discordon.
:::

## Gyakori kérdések {#faq}

### Miért nincs még szerepköre annak a tagnak, akinél ott van a címke?

A címkét a tag profiljának következő frissítésekor észleljük. Amíg nem módosít semmit (becenév, avatar, szerepkörök, címke…), a szerepkör nem kerül kiosztásra. A támogatás szükség esetén teljes szinkronizálást indíthat.

### Miért utasítják el a szerepkörömet?

A Szervercímke szerepkör nem lehet olyan szerepkör, amelyet a RaidProtect már használ, amelyet egy alkalmazás kezel, amely a RaidProtect vagy te fölötted áll, és olyan sem, amely érzékeny jogosultságokkal rendelkezik. A hibaüzenet alatt a „**Jogosultságok elvétele**” gomb elveszi őket a szerepkörtől helyetted: ehhez a **Szerepkörök kezelése** jogosultság és az ennél magasabban álló szerepkör kell, és olyan jogosultságot nem vehetsz el, amellyel te magad nem rendelkezel. A RaidProtectnek is módosítania kell tudnia ezt a szerepkört.

### Hogyan működnek a Szervercímke szerepkör szintjei?

A címke szerepköre az első szint. Minden további szerepkört a címke általad választott viselési ideje után kap meg a tag, legfeljebb 1 évig. Ha egy tag leveszi a címkét, majd a türelmi idő vége előtt visszateszi, megtartja a szerepköreit és a régiségét, különben előlről kezdi. Az ingyenes szervereken a címke szerepkörén kívül 1 szint és legfeljebb 1 perc türelmi idő van, a Premium szervereken 4 szint és 1 óra. Lásd a [Szinteket](#tiers).

### Ki állíthatja be a Szervercímke szerepkört?

Az adminisztrátorok a `/settings` parancsból, a „Szerepkörök kezelése” jogosultsággal rendelkező tagok pedig a `/tagrole` paranccsal.
