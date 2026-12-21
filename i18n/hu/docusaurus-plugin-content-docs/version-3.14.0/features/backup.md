---
title: Mentések
description: "A RaidProtect mentései rögzítik a Discord-szervered szerkezetét (csatornák, szerepkörök, jogosultságok, beállítások, emojik), és egy raid vagy egy tévedés után néhány kattintással visszaállítják."
---

A **mentés** egy adott pillanatban rögzíti a szervered szerkezetét: kategóriák, csatornák, szerepkörök, csatornajogosultságok, szerverbeállítások, emojik, matricák és hangok. Egy raid, egy meghackelt staff-fiók vagy egy elrontott művelet után a Discordból állítod vissza: a RaidProtect újra létrehozza, ami hiányzik, vagy az egész szervert úgy állítja vissza, ahogy volt.

## ⚙️ A mentések megnyitása {#open}

1. Add ki a `/backup` parancsot, vagy a [`/settings` parancsot](../setup.md#settings), majd nyisd meg az „**Eszközök**” lapot.
2. A `/settings` parancsban kattints a „**Beállítás**” gombra a „**Mentések**” mellett.

A menü felsorolja a szerver mentéseit, mindegyiknél a nevével, a dátumával, a csatornák és szerepkörök számával, az azonosítójával (például `b_4J3`) és a létrehozójával. Egy ikon követi a mentés nevét, ha a szerver azóta megváltozott. A menü azt is megmutatja, [ki állíthat vissza](#access), és a [visszaállítások előzményeit](#history).

Mentés létrehozásához és átnevezéséhez az „**Adminisztrátor**” jogosultság kell. Törölni csak azok tudják, akik [vissza is állíthatják](#access).

## 💾 Mentés létrehozása {#create}

1. A `/backup` parancsban kattints a „**Létrehozás**” gombra.
2. Adj neki nevet, vagy hagyd üresen a mezőt, hogy „Mentés” legyen a neve: a dátuma mindig megjelenik mellette.

A mentés addig megmarad, amíg nem törlöd.

**Korlátok:** 1 mentés Prémium nélkül, 5 a [Prémiummal](/hu/premium). A korlát elérése után törölj egy mentést, hogy újat hozhass létre.

| Mentésben megőrzött | Nem őrzött |
| --- | --- |
| Kategóriák és csatornák a jogosultságaikkal (overrides) | Az üzenetek |
| Szerepkörök a jogosultságaikkal és a sorrendjükkel | A tagok és a szerepköreik |
| Szerverbeállítások (név, értesítések, rendszercsatornák…) | A szerver tulajdonjoga |
| Emojik, matricák és hangok | Azok a fájlok, amelyeket a Discord már nem őriz |

A RaidProtect nem másolja le a képeket: egy emoji, egy matrica, egy hang vagy a szerver ikonja addig tér vissza, amíg a Discord megőrzi az eredeti fájlt. Ha nem, a visszaállítás eredménye jelzi.

## 🔎 Egy mentés részletei {#card}

Kattints a „**Megnyitás**” gombra egy mentés mellett, hogy lásd a dátumát, a létrehozóját és a tartalmát (kategóriák, csatornák, szerepkörök).

Az „**Ebből a mentésből**” rész összeszámolja, mi változott azóta a szerveren: létrehozott, törölt vagy módosított csatornák és szerepkörök, módosított szerverbeállítások, megváltozott csatorna- vagy szerepkör-sorrend, módosított emojik, matricák és hangok.

Három gomb van:

- A „**Visszaállítás**” megnyitja a [visszaállítás előnézetét](#restore), „**Újralétrehozás és helyreállítás**” módban. Az a tag, aki nem állíthat vissza, a mentés fölött látja ennek okát, és a gomb szürke.
- Az „**Átnevezés**” megváltoztatja a nevét.
- A „**Törlés**” megerősítés után eltávolítja. A törölt mentés nem hozható vissza. Ez a gomb csak azoknak jelenik meg, akik visszaállíthatnak.

## ♻️ Mentés visszaállítása {#restore}

A visszaállítás mindig egy **előnézettel** kezdődik: a RaidProtect összeveti a szervert a mentéssel, és felsorolja, mit fog tenni, anélkül, hogy bármit módosítana.

### Három mód {#modes}

Válaszd ki a módot az előnézet „**Mód**” menüjében:

| Mód | Mit csinál a RaidProtect |
| --- | --- |
| **A hiányzó újralétrehozása** | Újra létrehozza a törölt kategóriákat, csatornákat, szerepköröket, emojikat, matricákat és hangokat. Semmit nem töröl és nem nevez át: ami a mentés óta létrejött, megmarad. |
| **Újralétrehozás és helyreállítás** | Újra létrehozza, ami hiányzik, és a meglévőket a mentés szerinti állapotba hozza: nevek, jogosultságok, a csatornák és szerepkörök sorrendje, szerverbeállítások. Semmit nem töröl. |
| **A szerver cseréje** | A szervert a mentéshez igazítja: újra létrehozza, ami hiányzik, visszaállítja, ami módosult, törli, ami azóta jött létre, és helyreállítja a csatornák és szerepkörök sorrendjét. A szerver ikonja, bannere és képei is visszatérnek. |

A szerver cseréjéhez másold be a szerver nevét, majd kattints a „**Megerősítés**” gombra, vagy „**A szerver maradjon, ahogy van**” gombra, ha meggondoltad magad.

:::danger
A csere nem vonható vissza. A törölt csatorna elveszíti az üzeneteit, a törölt szerepkör pedig lekerül a tagjairól.
:::

### Csak egy rész visszaállítása {#partial}

Az előnézetben az „**Elemek**” menü a visszaállítást az általad választott szerepkörökre, csatornákra és kategóriákra korlátozza. Egy csatorna magával viszi a kategóriáját. A szerver többi része érintetlen marad.

Az emojik, matricák, hangok és a szerver képei csak teljes visszaállítással térnek vissza.

### Amit az előnézet jelez {#blocked}

Mielőtt bármit elindítanál, az előnézet megmondja, mit nem lehet megtenni:

- a RaidProtect szerepköre fölött lévő szerepkört nem lehet sem újra létrehozni, sem módosítani, sem törölni. Told följebb a RaidProtect szerepkörét, majd kattints a „**Frissítés**” gombra;
- a legmagasabb szerepköröd fölött lévő szerepkört te nem tudod sem újra létrehozni, sem módosítani, sem törölni. A szerver tulajdonosa vagy egy feljebb álló tag megteheti;
- a RaidProtect szerepkörei megtartják a jelenlegi jogosultságaikat, és soha nem törlődnek;
- egy bot, egy integráció vagy a boostok szerepköre nem hozható létre újra: azt csak a Discord hozza létre;
- egy közösségi szerver mindig megtartja a szabályok és a frissítések csatornáját;
- a RaidProtect nem ad olyan jogosultságot, amellyel ő maga nem rendelkezik, és nem vesz el olyat, amellyel nem rendelkezik;
- ha egyes csatornák az overrides-aikban az „**Engedélyek kezelése**” jogosultságot állítják, a RaidProtectnek „**Adminisztrátor**” jogosultság kell: ezt a Discord csak adminisztrátornak engedi. Add meg a RaidProtect szerepkörének a Szerverbeállítások > Szerepkörök részen, majd indítsd újra az előnézetet.

Az előnézet azt is jelzi, ha egy újra létrehozott vagy módosított szerepkör veszélyes jogosultságokat kap, és főleg akkor, ha **a szerver összes tagja** (@everyone) kapja meg őket. Csak akkor folytasd, ha tudod, honnan származnak ezek a jogosultságok.

Azt is jelzi, ha egy újra létrehozott csatorna üres lesz, és hogy a RaidProtect mely beállításai követik az újra létrehozottakat.

### A RaidProtect beállításai követik {#rewire}

Ha egy, a RaidProtect által használt csatornát vagy szerepkört újra létrehoz, az őt célzó beállítás az újra létrehozott változatra vált át: a [szankciók](./sanctions.mdx) jail-szerepköre vagy némítási szerepköre, a [naplók](./logs.md) csatornái, a [captcha](./captcha.md) csatornája és szerepköre, az [anti-spam](./anti-spam.mdx) és az [automod](./automod.md) által figyelmen kívül hagyott szerepkörök és csatornák, és a többi. Az eredmény megmondja, hány beállítás követte.

Ha a captcha csatornája eltűnt, a captcha kikapcsolt: kapcsold be újra a `/settings` parancsban.

### A visszaállítás alatt {#progress}

A RaidProtect körülbelül másodpercenként egy módosítást végez, lépésenként: szerepkörök, kategóriák és csatornák, csatornajogosultságok, sorrend, szerverbeállítások, majd emojik, matricák és hangok. A visszaállítás akkor is folytatódik, ha bezárod az üzenetet. Az összefoglaló az üzenetben (legfeljebb 14 perc múlva) és a [RaidProtect-naplók](./moderation.mdx#logs) csatornájában érkezik, annak részleteivel, mi történt: újra létrehozott, visszaállított vagy törölt szerepkörök és csatornák, helyreállított sorrend…

- A „**Visszaállítás megszakítása**” leállítja. Ami már megtörtént, az megmarad.
- Szerverenként egyszerre csak egy visszaállítás futhat.
- A visszaállítások egy közös várakozási sorba kerülnek, ahol a Prémium szerverek előresorolnak.
- Prémium nélkül 10 percenként egy visszaállítás lehetséges. A [Prémiummal](/hu/premium) nincs várakozás.

Ha a Discord több módosítást egymás után elutasít (például mert a RaidProtect egy jogosultságát elvették), a visszaállítás leáll. Az eredmény felsorolja a hibákat és az okukat: javítsd ki, ami akadályoz, majd indítsd újra az előnézetet, hogy megtaláld, ami még hátravan.

## 🔐 Ki állíthat vissza {#access}

A visszaállítás csatornákat és szerepköröket hoz létre újra, módosít vagy töröl. Alapértelmezés szerint **csak a szerver tulajdonosa** indíthat ilyet.

A tulajdonos megnyithatja az adminisztrátorok előtt a „**Ki állíthat vissza**” menüpontból, a `/backup` parancsban:

| Választás | Ki állíthat vissza |
| --- | --- |
| **Csak a tulajdonos** | A tulajdonoson kívül senki. Ez az alapértelmezett beállítás. |
| **Az adminisztrátorok** | A tulajdonos és a szerver összes adminisztrátora. |

:::warning
Egy meghackelt adminisztrátori fiók a szervert egy mentéssel cserélhetné le. Csak megbízható adminisztrátorok előtt nyisd meg a visszaállítást.
:::

Akik visszaállíthatnak egy mentést, egyedül ők is törölhetik.

## 📜 A visszaállítások előzményei {#history}

A `/backup` „**Előzmények**” gombja a szerver utolsó 10 visszaállítását mutatja, a legutóbbitól a legrégebbiig: a használt mentést és módot, a végrehajtott módosítások és a hibák számát, az indító személyt és az időpontot.

Minden visszaállításnak van azonosítója (például `r_8KQ2ZD`), amely a Discord auditnaplójában a módosítások indoklásaként szerepel.

A [szerver naplói](./logs.md) rögzítenek minden létrehozott vagy törölt mentést. A visszaállítások a [RaidProtect-naplók](./moderation.mdx#logs) csatornájába kerülnek.
